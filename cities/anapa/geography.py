"""Geometry regression checks. Run after prepare.py with the same PYTHONPATH as the bake."""
import pickle, shapely as sh
from pathlib import Path
from geo import fwd
d=Path('.geo/anapa')
L=pickle.load(open(d/'osm/layers.pkl','rb'))
sea=sh.from_wkb((d/'sea.wkb').read_bytes())
for n in ('Анапка','Витязевский лиман'):
    waters=[g for g,_,name,*_ in L['water'] if name==n]
    assert waters,n
    w=sh.union_all(waters)
    assert w.intersection(sea).area < 1,n
    if n=='Анапка': assert w.distance(sea)<1
    else: assert w.distance(sea)>100
    print(n, 'distance to sea', round(w.distance(sea),2))
for a,b,wet in [(44.901,37.293,True),(44.882,37.284,True),(44.891,37.321,False),(44.8875,37.308,False),
                (44.900685,37.301898,True),(44.897536,37.305281,False),(44.905257,37.320697,False),(45.026079,37.242486,False)]:
    assert sea.contains(sh.Point(*fwd(b,a)))==wet,(a,b,wet)
print('Verified all 8 coastal and inland points')
