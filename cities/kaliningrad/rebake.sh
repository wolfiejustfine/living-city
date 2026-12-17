#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/../.."
export CITY=kaliningrad DATA_DIR="$PWD/data/kaliningrad" TILES_DIR="$PWD/.geo/tiles/kaliningrad"
export PYTHONPATH="$PWD/tools/bake"
C=cities/kaliningrad
G=.geo/kaliningrad
if [ -e "$G" ] || [ -e "$TILES_DIR/city" ]; then
 echo "Use a fresh extraction. Existing geographic data kept intact." >&2
 exit 1
fi
(cd inputs/kaliningrad && sha256sum -c SHA256SUMS)
mkdir -p "$G/osm" "$G/ras"
cp inputs/kaliningrad/verified.osm.pbf "$G/osm/"
cp inputs/kaliningrad/dtm10f.npy "$G/ras/"
npm run bake
P=${BAKE_PYTHON:-"$PWD/.geo/venv-world/bin/python"}
"$P" "$C/geography.py"
"$P" "$C/cranes.py" "$G/osm/verified.osm.pbf"
node --import tsx "$C/motion/extract.mjs" --check
"$P" "$C/motion/geocheck.py"
"$P" "$C/landmarks/verify.py"
