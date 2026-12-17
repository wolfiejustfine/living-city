"""Run from the root after a full Anapa rebake using that bake's Python."""
import json, pickle, subprocess, sys
from pathlib import Path
import shapely as sh
C=Path("cities/anapa")
G=Path(sys.argv[1]) if len(sys.argv)>1 else Path('.geo/anapa')
layers=pickle.load(open(G/'osm/layers.pkl','rb'))
land=json.loads((C/'people/routes.json').read_text())
for name in ['avenue','rails']:
    land[name]=json.loads((C/f'motion/{name}.json').read_text())
sea=sh.from_wkb((G/'sea.wkb').read_bytes())
water=sh.union_all([g for g,_,n,*_ in layers['water'] if n=='Анапка'])
buildings=[g for g,k,*_ in layers['osm_building'] if k not in ('roof','bridge','carport') and g.is_valid]
tree=sh.STRtree(buildings)
for name,points in land.items():
    line=sh.LineString([(x,-z) for x,*_,z in points])
    hits=tree.query(line,predicate='intersects')
    assert not len(hits) and line.disjoint(sea),name
    cross=line.intersection(water)
    if name=='avenue':
        assert 0<cross.length<25 and sh.box(253,-2991,265,-2965).contains(cross)
    else:
        assert cross.is_empty,name
    print(name,'length',round(line.length),'metres, inland water',round(cross.length,1))
extract="""import {seaLine} from './cities/anapa/motion/sea.js';
console.log(JSON.stringify({launch:seaLine('launch').path,sail:seaLine('sail').path}))"""
courses=json.loads(subprocess.check_output(['node','--input-type=module','-e',extract]))
for name,points in courses.items():
    line=sh.LineString([(x,-z) for x,y,z,d in points])
    assert line.is_simple and sea.contains(line) and line.distance(sea.boundary)>100
    print(name,'coast clearance',round(line.distance(sea.boundary),1),'metres')
