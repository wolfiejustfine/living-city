"""Run from the root after a full Kaliningrad rebake using that bake's Python."""
import json, pickle, subprocess, sys
from pathlib import Path
import shapely as sh
C=Path("cities/kaliningrad")
G=Path(sys.argv[1]) if len(sys.argv)>1 else Path('.geo/kaliningrad')
layers=pickle.load(open(G/'render/osm/layers.pkl','rb'))
land=json.loads((C/'people/routes.json').read_text())
for name in ['avenue','rails']:
    land[name]=json.loads((C/f'motion/{name}.json').read_text())
sea=sh.from_wkb((G/'sea.wkb').read_bytes())
water=sh.union_all([g for g,_,n,*_ in layers['water'] if n=='Преголя'])
buildings=[g for g,k,*_ in layers['osm_building'] if k not in ('roof','bridge','carport') and g.is_valid]
tree=sh.STRtree(buildings)
for name,points in land.items():
    line=sh.LineString([(x,-z) for x,*_,z in points])
    hits=tree.query(line,predicate='intersects')
    assert not len(hits) and line.disjoint(sea),name
    if name=='avenue':
        cross=line.intersection(water)
        assert len(cross.geoms)==2 and 80<cross.length<85
    else:assert line.disjoint(water),name
    print(name,round(line.length),len(hits),line.intersection(sea).length,line.intersection(water).length)
import numpy as np
geo=json.loads(subprocess.check_output(['node','--import','tsx',C/'motion/inspect.mjs']))
for name,samples in geo['paths'].items():
    x,y,a,b=np.array(samples).T
    polys=sh.polygons(np.stack([np.column_stack((x+u*a-v*b,y+u*b+v*a)) for u,v in [(8.3,2.2),(-8.3,2.2),(-8.3,-2.2),(8.3,-2.2)]],axis=1))
    wet=water if name=='launch' else sea
    sh.prepare(wet)
    assert sh.contains(wet,polys).all(),name
    print(name,len(polys),'hull positions checked')
    if name=='launch':
        footprint=sh.union_all(polys)
        spans={}
        for tri in geo['tris']:
            f=sh.Polygon(tri)
            if not f.intersects(footprint):continue
            x0,y0=tri[0][:2]
            key='Honey' if x0>920 else 'Philosophers' if x0<550 and y0>90 else 'North' if y0>90 else 'South'
            spans.setdefault(key,[]).append((min(p[2] for p in tri),tri))
        assert set(spans)=={'Honey','Philosophers','North','South'}
        for k,t in spans.items():
            clearance=min(t)[0]-(.125+.035+2.45)
            print(k,len(t),'faces, lower bound on clearance in metres',round(clearance,4))
            assert clearance>.90,k
