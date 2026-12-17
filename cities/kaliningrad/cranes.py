"""Reproduce the port crane coordinates and a schematic heading toward the nearest quay."""
import osmium as o,json,sys,math,shapely as s
from pathlib import Path
from geo import fwd
sea=s.from_wkb(Path('.geo/kaliningrad/sea.wkb').read_bytes())
from shapely.ops import nearest_points
out=[]
for node in o.FileProcessor(sys.argv[1],o.osm.NODE):
 if node.tags.get('man_made')!='crane': continue
 x,n=fwd(node.location.lon,node.location.lat)
 if -2000<x<-750 and -800<n<0:
  pt=s.Point(x,n);q=nearest_points(pt,sea.boundary)[1]
  assert not sea.contains(pt)
  out.append([round(x,2),round(-n,2),round(math.atan2(q.y-n,q.x-x),3),node.id])
Path(__file__).with_name('cranes.json').write_text(json.dumps(out))
print(len(out),'quay cranes')
