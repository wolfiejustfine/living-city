"""Plan-view checks against the local, trusted OSM bake. Run from repository root."""
import json, pickle, subprocess, math
from pathlib import Path
import shapely as sh
from shapely.affinity import rotate,translate
from shapely.ops import unary_union
C=Path('cities/kaliningrad')
G=Path('.geo/kaliningrad')
L=pickle.load(open(G/'render/osm/layers.pkl','rb'))
sea=sh.from_wkb((G/'sea.wkb').read_bytes())
sites=json.loads((C/'landmarks/sites.json').read_text())
walks=json.loads((C/'people/routes.json').read_text())
script="""
import {exchange,lighthouse,houses} from './cities/kaliningrad/landmarks/waterfront.js'
import {shed,yards} from './cities/kaliningrad/landmarks/industrial.js'
const shapes={exchange:exchange(),lighthouse:lighthouse(),cold:shed(true),shed:shed(false)};
for(const name of ['north','gable','terminal','skipper','hotel'])shapes[name]=houses(name);
for(const [k,g] of Object.entries(shapes)){
 const a=g.attributes.position,pts=[];
 for(let i=0;i<a.count;i++)if(a.getY(i)<1.9)pts.push([a.getX(i),-a.getZ(i)])
 shapes[k]=pts;
}
console.log(JSON.stringify({yards,shapes}))
"""
obj=json.loads(subprocess.check_output(['node','--import','tsx','--input-type=module','-e',script]))
cranes=json.loads((C/'cranes.json').read_text())
zone=sh.box(-1820,-660,-1050,-210)
obs=[sh.Point(x,-z).buffer(6.6) for x,z,*_ in cranes]+[sea]+[g.buffer(w)for k,w in [('rail',2.45),('road',4.4),('osm_building',1.8)]for g,*_ in L[k] if g.intersects(zone)]
tree=sh.STRtree(obs)
pads=[]
for x,z,angle in obj['yards']:
    p=translate(rotate(sh.box(-9.8,-3.05,9.8,3.05),angle,use_radians=True),x,-z)
    assert not len(tree.query(p,predicate='intersects')) and all(p.disjoint(q)for q in pads)
    pads.append(p)
print(len(pads),'clear storage pads')
paths=unary_union([sh.LineString([(x,-z)for x,z in coords])for coords in walks.values()])
for name,pts in obj['shapes'].items():
    x,z,a,_=sites[name]
    origin=sh.Point(x,-z)
    shape,=[g for g,*_ in L['osm_building'] if g.centroid.distance(origin)<.2]
    actual=translate(rotate(sh.MultiPoint(pts),a,origin=(0,0),use_radians=True),x,-z)
    delta=sh.distance(sh.get_parts(actual),shape).max()
    print(name,'max offset from footprint',round(delta,2),'m, nearest path',round(sh.concave_hull(actual, ratio=0.1).distance(paths),2),'m')
    assert delta<1 and sh.concave_hull(actual, ratio=0.1).distance(paths)>1
