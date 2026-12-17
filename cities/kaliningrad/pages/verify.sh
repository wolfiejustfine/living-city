#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/../../.."
C=cities/kaliningrad
export CITY=kaliningrad DATA_DIR="$PWD/data/kaliningrad"
OUT=$(mktemp -d)
export TILES_DIR="$OUT/tiles"
node "$C/pages/restore.mjs" release/kaliningrad
node --import tsx "$C/motion/extract.mjs" --check
node --import tsx --test "$C"/{i18n,pages,landmarks,lighting,motion,tour}/*.test.mjs
node "$C/offline/export.mjs" --pages "$OUT/site/kaliningrad"
node "$C/offline/export.mjs" "$OUT/Living-Kaliningrad-Stage6.html"
python3 "$C/pages/audit_city.py" "$PWD" "$CITY" --tiles-dir "$TILES_DIR" --pages "$OUT/site/kaliningrad" \
 --point 54.7064 20.512 --land 54.7064 20.512 --land 54.7209 20.503 --sea 54.7045 20.4778 --sea 54.702 20.475
diff -qr release/kaliningrad "$OUT/site/kaliningrad"
echo "$OUT"
