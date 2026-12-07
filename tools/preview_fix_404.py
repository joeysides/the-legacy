"""Make 404.html work in the claude.ai preview (or any copy served from a sub-folder).

MkDocs builds 404.html with root-absolute links ("/assets/...") so it works from any
missing path on the real site. The preview isn't served from the site root, so those
links break. 404.html sits at the top of the site, so making its links relative fixes it.
Run after building the preview: python3 tools/preview_fix_404.py <preview folder>
Don't run it on the GitHub Pages build.
"""
import re, sys, pathlib
p = pathlib.Path(sys.argv[1]) / "404.html"
s = p.read_text()
s = re.sub(r'(href|src)="/(?!/)', r'\1="', s)
s = s.replace('"base": "/"', '"base": "."')
p.write_text(s)
print("fixed", p)
