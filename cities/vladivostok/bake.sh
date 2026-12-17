#!/bin/sh
set -eu
cd "$ROOT"
C=cities/vladivostok
P="$ROOT/.geo/venv-world/bin/python"
mkdir -p "$G/osm" "$G/ras" "$G/overture" "$OUT"
if [ ! -x "$P" ]; then
  uv venv --python 3.12 "$ROOT/.geo/venv-world"
  uv pip install --python "$P" -r tools/bake/requirements.txt
fi
if [ ! -s "$G/osm/layers.pkl" ]; then
  pbf="$G/osm/verified.pbf"
  if [ ! -s "$pbf" ]; then
    url=$("$P" -c 'import json;print(json.load(open("cities/vladivostok/bake.json"))["osm"])')
    curl -fsSL --retry 3 "$url" -o "$pbf.part"
    mv "$pbf.part" "$pbf"
  fi
  "$P" "$C/collect.py" "$pbf" "$G/osm/layers.pkl"
fi
"$P" "$C/prepare.py" "$G"
[ -s "$G/ras/dtm10f.npy" ] || "$P" tools/bake/fill_dtm.py "$G/ras"
for part in bake shore shapes; do "$P" "tools/bake/$part.py" "$G/render" "$OUT"; done
"$P" tools/bake/codec.py "$OUT"
mkdir -p "$OUT/tours"
cp "$C/tours.json" "$OUT/tours/tours.json"
