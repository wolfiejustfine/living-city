#!/bin/sh
# Called by tools/bake.sh with CITY, OUT, ROOT and G exported.
set -eu
sh "$ROOT/tools/bake/world.sh"
mkdir -p "$OUT/tours"
cp "$ROOT/cities/$CITY/tours.json" "$OUT/tours/tours.json"
