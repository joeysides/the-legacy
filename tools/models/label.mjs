// Puts a label image on a flat part of a GLB (planar mapping from above, +z).
// Usage: node label.mjs in.glb out.glb label.jpg <material-name-prefix> [flipU] [flipV]
// The image is stretched over the part's x/y extent; use flipU/flipV (1) if it lands mirrored.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import fs from 'fs';
const [inp, out, img, prefix, fu = '0', fv = '0'] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(inp);
const tex = doc.createTexture('label').setImage(fs.readFileSync(img)).setMimeType(img.endsWith('.png') ? 'image/png' : 'image/jpeg');
const buffer = doc.getRoot().listBuffers()[0];
for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) {
  const mat = p.getMaterial();
  if (!mat || !mat.getName().startsWith(prefix)) continue;
  const pos = p.getAttribute('POSITION'), n = pos.getCount(), v = [0, 0, 0];
  const mn = [1e9, 1e9], mx = [-1e9, -1e9];
  for (let i = 0; i < n; i++) { pos.getElement(i, v); for (let k = 0; k < 2; k++) { mn[k] = Math.min(mn[k], v[k]); mx[k] = Math.max(mx[k], v[k]); } }
  const uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    pos.getElement(i, v);
    let u = (v[0] - mn[0]) / (mx[0] - mn[0]), w = 1 - (v[1] - mn[1]) / (mx[1] - mn[1]);
    if (fu === '1') u = 1 - u; if (fv === '1') w = 1 - w;
    uv[i * 2] = u; uv[i * 2 + 1] = w;
  }
  p.setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(uv).setBuffer(buffer));
  const m2 = mat.clone().setName(mat.getName() + '_label').setBaseColorFactor([1, 1, 1, 1]).setBaseColorTexture(tex);
  p.setMaterial(m2);
  console.log('labeled', mat.getName().slice(0, 12), n, 'vertices');
}
await io.write(out, doc);
