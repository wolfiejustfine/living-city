"""Extend the pinned upstream reader without altering it for any other city."""
from pathlib import Path
src=Path('tools/bake/osm_extract.py').read_text()
needle='    if o.is_way():'
assert src.count(needle)==1
src=src.replace(needle,needle+'''
        if t.get('natural')=='coastline':
            try: line=wkb.loads(fab.create_linestring(o),hex=True)
            except Exception: continue
            if line.intersects(shapely.box(W-.04,S-.04,E+.04,N+.04)):
                L.setdefault("coast",[]).append(to_local(line))
        if t.get('man_made') in ('bridge','tower') and 'name' in t:
            try: line=wkb.loads(fab.create_linestring(o),hex=True)
            except Exception: continue
            if inb(*line.coords[0]): L.setdefault('special',[]).append((to_local(line),dict(o.tags)))
''')
exec(compile(src,'tools/bake/osm_extract.py','exec'))
