#!/bin/sh
# Shrinks a GLB exported from Onshape so it loads quickly in The Legacy's 3D viewer,
# and fixes its colors. Usage (from the repo root):
#   sh tools/models/prepare_model.sh path/to/export.glb docs/assets/models/part-name.glb
# Needs Node.js. First time only: cd tools/models && npm install
set -e
IN="$1"; OUT="$2"; ERR="${3:-0.0002}"; T=$(mktemp -d)   # optional 3rd argument: simplify error (higher = smaller file, less detail)
BIN="$(dirname "$0")/node_modules/.bin/gltf-transform"
"$BIN" dedup "$IN" "$T/a.glb"
"$BIN" flatten "$T/a.glb" "$T/b.glb"
"$BIN" join "$T/b.glb" "$T/c.glb"          # one draw call per color instead of one per face
"$BIN" weld "$T/c.glb" "$T/d.glb"
"$BIN" prune "$T/d.glb" "$T/e.glb"          # drops unused data (texture coordinates)
"$BIN" simplify "$T/e.glb" "$T/f.glb" --ratio 0 --error "$ERR"   # removes triangles you can't see the difference of
# No quantize/Draco/Meshopt step: plain GLB is the most compatible (a quantized
# Kraken failed to load in Chrome on iPhone).
node "$(dirname "$0")/fix_colors.mjs" "$T/f.glb" "$OUT"
rm -rf "$T"
ls -l "$OUT"
