#!/usr/bin/env bash
# Rebuild from the included regional subset in a separate clean copy of this project.
set -eu
export CITY=anapa DATA_DIR="$PWD/data/anapa" TILES_DIR="$PWD/.geo/tiles/anapa"
export PYTHONPATH="$PWD/tools/bake" OPENBLAS_NUM_THREADS=1
P=.geo/venv-world/bin/python
C=cities/anapa
G=.geo/anapa
if [ -e "$G" ] || [ -e "$TILES_DIR/city" ]; then echo "Use a fresh extraction of this archive"; exit 1; fi
if [ ! -x "$P" ]; then uv venv --python 3.12 .geo/venv-world; fi
uv pip install --python "$P" -r "$C/requirements-lock.txt"
mkdir -p "$G/osm" "$G/ras" "$DATA_DIR"
cp inputs/anapa/dtm10f.npy "$G/ras/"
"$P" "$C/collect.py" inputs/anapa/local.osm.pbf "$G/osm/layers.pkl"
npm run bake
"$P" "$C/geography.py"
node "$C/offline/export.mjs" --pages release-rebuilt/anapa
node "$C/offline/export.mjs" release-rebuilt/Anapa.html
