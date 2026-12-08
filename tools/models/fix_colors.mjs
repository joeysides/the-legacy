// Onshape writes part colors as sRGB, but glTF expects linear values, so models
// look washed out (a black Kraken shows up light gray). This converts them.
// Usage: node fix_colors.mjs in.glb out.glb
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(process.argv[2]);
const lin = c => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
for (const m of doc.getRoot().listMaterials()) {
  const f = m.getBaseColorFactor();
  m.setBaseColorFactor([lin(f[0]), lin(f[1]), lin(f[2]), f[3]]);
}
await io.write(process.argv[3], doc);
