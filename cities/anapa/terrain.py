"""Local bake adjustments for the Black Sea coast. Keep the shared oven unchanged."""
from pathlib import Path
src=Path('tools/bake/bake.py').read_text()
# Simplifying after clipping can move a coastline vertex off a tile edge.
# Preserve the full water boundary even on distant tiles.
for old,new,num in [
    ('land_water(bx, 6)','land_water(bx)',1),
    ('height, 7, MAT[\'seawall\']','height, 65, MAT[\'seawall\']',2),
    ('if cl > 4: continue','if cl > 5: continue',1),
    ("'park': 28.0","'park': 13.0, 'residential': 32.0",1),
    ("if ROADS[k][1] <= 5]","if ROADS[k][1] <= 9]",1)
]:
    assert src.count(old)==num, old
    src=src.replace(old,new)
exec(compile(src,'tools/bake/bake.py','exec'))
