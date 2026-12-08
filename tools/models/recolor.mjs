// Changes part colors in a GLB. Onshape names each material after its color
// (e.g. "0.910000_0.910000_0.910000_..." is Onshape's default light gray).
// Usage: node recolor.mjs in.glb out.glb 0.910000=#1c1c1c [0.156863=#ffffff ...]
// Each rule matches materials whose name starts with the left side and sets the
// right side (an sRGB hex color, like a color picker gives) as the new color.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const [inp, out, ...rules] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(inp);
const lin = c => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
for (const rule of rules) {
  const [prefix, hex] = rule.split('=');
  const rgb = [1, 3, 5].map(i => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
  let n = 0;
  for (const m of doc.getRoot().listMaterials()) {
    if (m.getName().startsWith(prefix)) { m.setBaseColorFactor([...rgb, m.getBaseColorFactor()[3]]); n++; }
  }
  console.log(`${prefix} -> ${hex}: ${n} material(s)`);
}
await io.write(out, doc);
