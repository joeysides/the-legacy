"""Build the blank, downloadable templates linked from the site.

Usage: python3 tools/templates/make_templates.py   (needs reportlab)
Writes docs/assets/downloads/templates/: a printable PDF and a CSV for each table template,
plus copies of the text and page templates. Edit TEMPLATES below and rerun.
"""
import csv, pathlib, shutil
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "docs/assets/downloads/templates"
BLUE = colors.HexColor("#00078F")

# name: (title, intro, header fields, columns, relative widths, first-column rows (or blank row count))
TEMPLATES = {
    "priority-list": ("Priority List", "Rank what the robot must do after reading the game manual. Hand the finished list to the Design crew.",
                      ["Season / game", "Date"], ["Priority", "Robot capability", "Points / est. time", "Why it matters"], [1.3, 3, 1.6, 3.5],
                      ["Must have"] * 4 + ["Should have"] * 3 + ["Nice to have"] * 3 + ["Skip"] * 3),
    "test-log": ("Test Log", "Log every test in the same format, including failures.", [],
                 ["Date", "Subsystem", "Onshape version", "What we tested", "Trials", "Result", "Pass?", "Notes"], [0.8, 1.1, 1.2, 2.4, 0.7, 1.2, 0.6, 2.2], 16),
    "practice-log": ("Drive Team Practice Log", "Record every timed run so improvement is easy to see.", [],
                     ["Date", "Drive team", "Drill", "Result", "Notes"], [0.9, 1.4, 1.8, 1.4, 4], 15),
    "tryout-rubric": ("Drive Team Tryout Rubric", "Record objective drills as measurements; score judgment calls from 1 (needs work) to 5 (excellent).",
                      ["Candidate", "Date", "Scored by"], ["Criteria", "Measured in", "Result / score", "Notes"], [3.2, 1.8, 1.4, 3.2],
                      [("Obstacle course time (best of 3 runs)", "Seconds"), ("Scoring cycles in a 2-minute run", "Cycles"),
                       ("Precision stop on a target mark", "Feet from the mark"), ("Consistency (fastest vs. slowest course run)", "Seconds of difference"),
                       ("Responds to coach calls", "1-5"), ("Recovery from mistakes", "1-5"), ("Communication", "1-5"), ("Robot knowledge", "1-5")]),
    "tool-sign-off": ("Tool Sign-off", "List each shop tool, the training required to use it, and who signs students off.", [],
                      ["Tool", "Training required", "Sign-off by"], [2, 4.5, 2.5], 16),
    "outreach-log": ("Outreach Log", "Log every outreach event right away, with photos.", [],
                     ["Event", "Date", "Who went", "Hours", "Notes"], [2.2, 1, 2.2, 0.8, 3.3], 15),
    "drivetrain-history": ("Drivetrain History", "One row per season: what we used, what worked, and what we'd change.", [],
                           ["Season", "Drivetrain", "What worked", "What we'd change"], [0.9, 2, 3.3, 3.3], 12),
}

def prefill(r, n):
    r = list(r) if isinstance(r, tuple) else [r]
    return r + [""] * (n - len(r))

def pdf(name, title, intro, fields, cols, widths, rows):
    doc = SimpleDocTemplate(str(OUT / f"{name}.pdf"), pagesize=landscape(letter), leftMargin=0.5*inch, rightMargin=0.5*inch,
                            topMargin=0.5*inch, bottomMargin=0.5*inch, title=f"{title} (blank template)", author="Lutheran Roboteers, FRC Team 4329")
    usable = landscape(letter)[0] - inch
    h = ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=18, leading=22, textColor=BLUE, spaceAfter=4)
    sub = ParagraphStyle("s", fontName="Helvetica", fontSize=9, textColor=colors.HexColor("#4E4E4E"), spaceAfter=10)
    story = [Paragraph(f"Lutheran Roboteers · FRC Team 4329", sub), Paragraph(title, h), Paragraph(intro, sub)]
    if fields:
        ft = Table([[f"{f}:" for f in fields]], colWidths=[usable / len(fields)] * len(fields), rowHeights=[0.35*inch])
        ft.setStyle(TableStyle([("FONT", (0, 0), (-1, -1), "Helvetica-Bold", 10), ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
                                ("LINEBELOW", (0, 0), (-1, -1), 0.6, colors.HexColor("#8A8A8A")), ("RIGHTPADDING", (0, 0), (-1, -1), 18)]))
        story += [ft, Spacer(1, 12)]
    body = [prefill(r, len(cols)) for r in rows] if isinstance(rows, list) else [[""] * len(cols) for _ in range(rows)]
    cw = [usable * w / sum(widths) for w in widths]
    t = Table([cols] + body, colWidths=cw, rowHeights=[0.32*inch] + [0.36*inch] * len(body), repeatRows=1)
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, 0), BLUE), ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                           ("FONT", (0, 0), (-1, 0), "Helvetica-Bold", 9.5), ("FONT", (0, 1), (-1, -1), "Helvetica", 9),
                           ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#AFAFAF")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                           ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F4F5FA")])]))
    story.append(t)
    doc.build(story)

def csvfile(name, cols, rows):
    with open(OUT / f"{name}.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(cols)
        for r in (rows if isinstance(rows, list) else [""] * rows):
            w.writerow(prefill(r, len(cols)))

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (title, intro, fields, cols, widths, rows) in TEMPLATES.items():
        pdf(name, title, intro, fields, cols, widths, rows)
        csvfile(name, cols, rows)
    for page in ("season", "subsystem", "how-to"):
        shutil.copy(ROOT / f"templates/{page}.md", OUT / f"{page}-template.txt")  # .txt so MkDocs serves it as a file, not a page
    (OUT / "design-change-summary.txt").write_text(
        "DESIGN CHANGE: <subsystem>: <one-line summary>\n"
        "What changed: \n"
        "Why: \n"
        "Affects: <subsystems / people you already talked to>\n"
        "Status: proposed | approved | built | tested\n"
        "Links: <CAD, photos, test data>\n")
    print(sorted(p.name for p in OUT.iterdir()))

if __name__ == "__main__":
    main()
