#!/bin/sh
set -eu
cd "$ROOT"
C=cities/kaliningrad
P=${BAKE_PYTHON:-"$ROOT/.geo/venv-world/bin/python"}
mkdir -p "$G/osm" "$G/ras" "$G/overture" "$OUT"
if [ ! -x "$P" ]; then
  uv venv --python 3.12 "$ROOT/.geo/venv-world"
  uv pip install --python "$P" -r "$C/requirements-lock.txt"
fi
if [ ! -s "$G/osm/layers.pkl" ]; then
  pbf="$G/osm/verified.osm.pbf"
  if [ ! -s "$pbf" ]; then
    url=$("$P" -c 'import json;print(json.load(open("cities/kaliningrad/bake.json"))["osm"])')
    curl -fsSL --retry 3 "$url" -o "$pbf.part"
    curl -fsSL --retry 3 "$url.md5" -o "$pbf.md5"
    "$P" -c 'from pathlib import Path; import sys,hashlib; p=Path(sys.argv[1]); assert hashlib.file_digest(open(str(p)+".part","rb"),"md5").hexdigest()==Path(str(p)+".md5").read_text().split()[0]' "$pbf"
    mv "$pbf.part" "$pbf"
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
