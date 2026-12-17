#!/usr/bin/env bash
# Run in Bash from the root of a fresh source archive after npm ci.
set -euo pipefail
export CITY=anapa DATA_DIR="$PWD/data/anapa"
out=$(mktemp -d)
export TILES_DIR="$out/tiles"
C=cities/anapa
node "$C/pages/restore.mjs" release/anapa
node --import tsx "$C/motion/extract.mjs" --check
node --import tsx --test "$C"/{pages,i18n,landmarks,lighting,motion,tour}/*.test.mjs
npm test
npm run build
node "$C/offline/export.mjs" --pages "$out/site/anapa"
node "$C/offline/export.mjs" "$out/Living-Anapa-Stage6.html"
diff -qr release/anapa "$out/site/anapa"
python3 "$C/pages/audit_city.py" "$PWD" anapa --tiles-dir "$TILES_DIR" --pages "$out/site/anapa" \
 --site-url https://wolfiejustfine.github.io/living-city/anapa/ \
 --land 44.891 37.321 --land 44.8875 37.308 --sea 44.901 37.293 --sea 44.882 37.284 \
 --land 44.905257 37.320697 --land 45.026079 37.242486 --sea 44.900685 37.301898
echo "$out/Living-Anapa-Stage6.html"
