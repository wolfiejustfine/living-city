"""Test raw and prepared OSM, independently of the 25 m estuary texture."""
import pickle, shapely as sh,json
from pathlib import Path
from geo import fwd,inv
d=Path('.geo/kaliningrad')
L=pickle.load(open(d/'render/osm/layers.pkl','rb'))
sea=sh.from_wkb((d/'sea.wkb').read_bytes())
river=sh.union_all([g for g,w,n,*_ in L['water'] if n=='Преголя'])
assert river.distance(sea)<.01 and river.intersection(sea).area<1
assert all(w!='estuary' for g,w,*_ in L['water'])
for x,z,name,layer in [(905,-49,'Cathedral',0),(700,-122,'Kneiphof',0),(597,97,'Exchange',0),(1100,120,'Fishing Village',0),(700,71,'Old Pregolya',1),(700,-250,'New Pregolya',1),(1017,25,'Honey Bridge',1),(1070,398,'Jubilee',1),(1070,-138,'Wooden Bridge',1),(0,-5,'Museum quay channel',1),(-1300,166,'Port channel',2),(-1500,452,'Basin',2),(-1500,275,'Quay',0),(-1429,239,'Crane',0)]:
 p=sh.Point(x,-z)
 assert (river.contains(p),sea.contains(p))==(layer==1,layer==2),name
 print(name, *(round(float(a),6) for a in inv(x,-z)[::-1]),layer)
island,=[sh.Polygon(r) for g in sh.get_parts(river) for r in g.interiors if sh.Polygon(r).contains(sh.Point(905,49))]
assert 70000<island.area<160000
print('Kant island',round(island.area),'m²')
for name in ['Медовый мост','Юбилейный мост']:
 g,=[g for g,_,_,br,_,_,n,*_ in L['road'] if n==name and br]
 assert g.intersection(river).length>20
 print(name,round(g.length,2),'m, above water',round(g.intersection(river).length,2))
for x,z,*_ in json.loads(Path(__file__).with_name('cranes.json').read_text()):assert not sea.contains(sh.Point(x,-z))
