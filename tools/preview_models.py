"""claude.ai preview only (not for GitHub Pages): the preview can't serve .glb
files, so this wraps each model in assets/models/ as a .glb.mjs module holding a
data URL and makes models.js load that instead.
Usage: python3 tools/preview_models.py <preview folder>"""
import base64, pathlib, sys
root = pathlib.Path(sys.argv[1])
for glb in (root / "assets/models").glob("*.glb"):
    data = base64.b64encode(glb.read_bytes()).decode()
    (root / "assets/models" / (glb.name + ".mjs")).write_text('export default "data:model/gltf-binary;base64,' + data + '";\n')
    glb.unlink()
js = root / "assets/js/models.js"
s = js.read_text()
old = 'mv.setAttribute("src", new URL(model.src, document.baseURI).href);'
new = 'import(new URL(model.src + ".mjs", document.baseURI).href).then(function (m) { mv.setAttribute("src", m.default); });'
assert old in s
js.write_text(s.replace(old, new))
print("models wrapped for the preview")
