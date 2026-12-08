"""claude.ai preview only (not for GitHub Pages): the preview can't serve .glb
files and blocks the viewer from fetching data: URLs, so this wraps each model in
assets/models/ as a .glb.mjs module holding the data, and makes the preview's
models.js hand those bytes to the viewer directly (no network request).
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
new = (
    'import(new URL(model.src + ".mjs", document.baseURI).href).then(function (m) {'
    ' var url = new URL(model.src, document.baseURI).href;'
    ' var raw = atob(m.default.slice(m.default.indexOf(",") + 1)), bytes = new Uint8Array(raw.length);'
    ' for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);'
    ' var map = window.RB_PREVIEW_MODELS = window.RB_PREVIEW_MODELS || {};'
    ' if (!window.RB_PREVIEW_FETCH) { var real = window.fetch; window.RB_PREVIEW_FETCH = true;'
    '   window.fetch = function (input) { var u = new URL(typeof input === "string" ? input : input.url, document.baseURI).href;'
    '     if (map[u]) return Promise.resolve(new Response(map[u], { headers: { "Content-Type": "model/gltf-binary" } }));'
    '     return real.apply(this, arguments); }; }'
    ' map[url] = bytes; mv.setAttribute("src", url); });'
)
assert old in s
js.write_text(s.replace(old, new))
print("models wrapped for the preview")
