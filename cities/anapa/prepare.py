"""Use the same OSM snapshot for ocean, buildings and streets. Local metric frame."""
import pickle, sys, shapely as sh, numpy as np
from pathlib import Path
from geo import *
from shapely.ops import polygonize
d=Path(sys.argv[1])
L=pickle.load(open(d/'osm/layers.pkl','rb'))
frame=sh.box(GX0-400,GN0-400,(TX1+1)*1000+400,(TY1+1)*1000+400)
lines=[seg.intersection(frame) for seg in L['coast'] if seg.intersects(frame)]
regions=list(polygonize(sh.union_all([frame.boundary,*lines])))
# OSM coastlines have the sea on the right. Sample that side of every clipped segment.
samples=[]
for part in sh.get_parts(lines):
    if part.geom_type!='LineString' or not part.length: continue
    pts=sh.get_coordinates(part)
    delta=np.diff(pts,axis=0)
    i=np.argmax(np.linalg.norm(delta,axis=1))
    u,v=delta[i]/np.linalg.norm(delta[i])
    samples.append((pts[i]+pts[i+1])/2+[v*.12,-u*.12])
sidx=sh.STRtree(sh.points(samples))
ocean=sh.union_all([a for a in regions if len(sidx.query(a,predicate='contains'))])
print(len(lines),'lines',len(regions),'regions',round(ocean.area/1e6,2),'km² water incl. padding')
assert ocean.is_valid and 0.22 < ocean.area/frame.area < .65
for lat,lon,wet in [(44.901,37.293,True),(44.882,37.284,True),(44.891,37.321,False),(44.8875,37.308,False)]:
    x,n=fwd(lon,lat)
    assert ocean.contains(sh.Point(x,n))==wet,(lat,lon)
(d/'sea.wkb').write_bytes(ocean.wkb)
# Only shore.py requires a Parquet input, in geographic coordinates.
import duckdb
db=duckdb.connect()
db.execute("create table coast as select 'ocean' as subtype, 'ocean' as class, 'Black Sea' as name, true as is_salt, ?::BLOB as wkb",[sh.transform(ocean,lambda x:np.column_stack(inv(x[:,0],x[:,1]))).wkb])
db.execute("copy coast to ? (format parquet)",[str(d/'overture/water.parquet')])
db.close()
# Convert OSM footprints to the columns the standard world oven expects.
# Height/levels/type are recovered from the same OSM layers by bake.py.
B=[t for t in L['osm_building'] if frame.intersects(t[0])]
# Omit the single tower from all building LODs, retain the original in the OSM layer.
towers=[r for r in B if r[2]=="Анапский маяк" and r[0].contains(sh.Point(-1567.3,-4890.3))]
assert len(towers)==1, "Verify lighthouse footprint"
B=[r for r in B if r is not towers[0]]
globe=sh.transform([t[0] for t in B],lambda x:np.column_stack(inv(x[:,0],x[:,1])))
db=duckdb.connect()
db.execute("""create table houses as select NULL::double height, NULL::int num_floors,
  NULL::double min_height, NULL::varchar roof_shape, 'building' subtype,
  unnest(?::VARCHAR[]) as class, false has_parts,unnest(?::VARCHAR[]) as name,unnest(?::BLOB[]) as wkb""",
  [[t[1] for t in B],[t[2] for t in B],sh.to_wkb(globe).tolist()])
db.execute("copy houses to ? (format parquet)",[str(d/'overture/building.parquet')])
print(len(B),'OSM footprints with padding')
db.close()
(d/'render/osm').mkdir(parents=True,exist_ok=True)
pickle.dump(L,open(d/'render/osm/layers.pkl','wb'),protocol=5)
for key in ['ras','overture','misc']:
    p=d/'render'/key
    if not p.is_symlink(): p.symlink_to('../'+key,target_is_directory=True)
