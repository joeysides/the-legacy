#!/bin/sh
# Shrinks a GLB exported from Onshape so it loads quickly in The Legacy's 3D viewer,
# and fixes its colors. Usage (from the repo root):
#   sh tools/models/prepare_model.sh path/to/export.glb docs/assets/models/part-name.glb
# Needs Node.js. First time only: cd tools/models && npm install
set -e
IN="$1"; OUT="$2"; T=$(mktemp -d)
BIN="$(dirname "$0")/node_modules/.bin/gltf-transform"
"$BIN" dedup "$IN" "$T/a.glb"
"$BIN" flatten "$T/a.glb" "$T/b.glb"
"$BIN" join "$T/b.glb" "$T/c.glb"          # one draw call per color instead of one per face
"$BIN" weld "$T/c.glb" "$T/d.glb"
"$BIN" prune "$T/d.glb" "$T/e.glb"          # drops unused data (texture coordinates)
"$BIN" simplify "$T/e.glb" "$T/f.glb" --ratio 0 --error 0.0002   # removes triangles you can't see the difference of
"$BIN" quantize "$T/f.glb" "$T/g.glb"       # smaller numbers, no decoder needed
node "$(dirname "$0")/fix_colors.mjs" "$T/g.glb" "$OUT"
rm -rf "$T"
ls -l "$OUT"
