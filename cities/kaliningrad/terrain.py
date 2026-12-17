"""Local bake adjustments for the Pregolya. Keep the shared oven unchanged."""
from pathlib import Path
src=Path('tools/bake/bake.py').read_text()
# Simplifying after clipping can move a coastline vertex off a tile edge.
# Preserve the full water boundary even on distant tiles.
for old,new,num in [
    # Schematic clearance above the two arms. Apply before mesh generation,
    # including verges and sidewalks, so decoded routes share the same height.
    ('    return s, p, np.maximum(z + 0.6, z + arch)', '''    deck=np.maximum(z + 0.6,z + arch)
    x,n=g.centroid.x,g.centroid.y
    if abs(x-1017)<3 and abs(n+25)<3 and 36<ll<39:
        deck=z+0.6+2.55*np.sin(u*math.pi)
    if abs(x-522)<3 and abs(n-159)<3 and 44<ll<50:
        deck+=.62*np.sin(u*math.pi)
    if 520<x<660 and -120<n<300 and ll>240 and abs(p[-1,0]-p[0,0])>60:
        # Keep a gently rising viaduct across the island and over both channels.
        deck=np.maximum(deck,np.interp(p[:,1],[-185,-25,220,400],[1.8,7.3,7.85,7.65]))
    # Four road fragments on the old lift bridge share one level above the water.
    if -575<x<-520 and -100<n<50 and ll<140 and abs(p[-1,1]-p[0,1])>ll*.89:
        deck=np.interp(p[:,1],[-91,-71,13,41],[2.25,4.25,4.25,2.25])
    return s,p,deck''',1),
    ('min(16, max(4,','min(7, max(4,',1),
    ("W_ITEMS.append((p, lvl,", "W_ITEMS.append((p, 0.12 if n=='Преголя' else lvl,",1),
    ('q.simplify(5).buffer(0)','q.buffer(0)',1),
    ("if c == 7: w = 5.0","if c == 7: w = 5.0\n    if name=='Медовый мост': w=7.0",1),
    ('land_water(bx, 6)','land_water(bx)',1),
    ('height, 7, MAT[\'seawall\']','height, 65, MAT[\'seawall\']',2),
    ('if cl > 4: continue','if cl > 5: continue',1),
    ("'park': 28.0","'park': 13.0, 'residential': 32.0",1),
    ("if ROADS[k][1] <= 5]","if ROADS[k][1] <= 9]",1)
]:
    assert src.count(old)==num, old
    src=src.replace(old,new)
exec(compile(src,'tools/bake/bake.py','exec'))
