#!/bin/sh
set -eu
cd "$ROOT"
C=cities/anapa
P="$ROOT/.geo/venv-world/bin/python"
mkdir -p "$G/osm" "$G/ras" "$G/overture" "$OUT"
if [ ! -x "$P" ]; then
  uv venv --python 3.12 "$ROOT/.geo/venv-world"
  uv pip install --python "$P" -r tools/bake/requirements.txt
fi
if [ ! -s "$G/osm/layers.pkl" ]; then
  pbf="$G/osm/verified.osm.pbf"
  if [ ! -s "$pbf" ]; then
    url=$("$P" -c 'import json;print(json.load(open("cities/anapa/bake.json"))["osm"])')
    curl -fsSL --retry 3 "$url" -o "$pbf.part"
    curl -fsSL --retry 3 "$url.md5" -o "$pbf.md5"
    "$P" -c 'from pathlib import Path; import sys,hashlib; p=Path(sys.argv[1]); assert hashlib.file_digest(open(str(p)+".part","rb"),"md5").hexdigest()==Path(str(p)+".md5").read_text().split()[0]' "$pbf"
    mv "$pbf.part" "$pbf"
  fi
  if command -v osmium >/dev/null 2>&1; then
    osmium extract -b 37.134,44.79,37.504,45.075 -s complete_ways "$pbf" -o "$G/osm/local.osm.pbf" --overwrite
    pbf="$G/osm/local.osm.pbf"
  fi
  "$P" "$C/collect.py" "$pbf" "$G/osm/layers.pkl"
fi
"$P" "$C/prepare.py" "$G"
[ -s "$G/ras/dtm10f.npy" ] || "$P" tools/bake/fill_dtm.py "$G/ras"
"$P" "$C/terrain.py" "$G/render" "$OUT"
for part in shore shapes; do "$P" "tools/bake/$part.py" "$G/render" "$OUT"; done
"$P" tools/bake/codec.py "$OUT"
mkdir -p "$OUT/tours"
cp "$C/tours.json" "$OUT/tours/tours.json"
