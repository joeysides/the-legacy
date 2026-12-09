# Editor Guide

This page is for The Legacy's approved **editors**, who publish changes. Have a change in mind? [Suggest a change](contributing.md).

## How publishing works

Publishing is controlled on GitHub:

- Changes are published by members of the **editors** group on The Legacy's GitHub repository.
- Every change goes through a **pull request**, and **another editor must approve it** before it's published.
- Once a pull request is merged, the site updates automatically within a few minutes.

Whenever the list of approved editors changes, update the GitHub editors group at the same time.

!!! todo "Needs team input"
    Add the list of editors (names and roles) once they're confirmed.

## Handling suggestions

Suggestions from the form collect in its **responses spreadsheet**, which is the **suggestion queue**. It's shared with the approved editors.

<div class="rb-suggest-queue" markdown>
</div>

New suggestions appear in the spreadsheet once it's opened, so open it to check.

- Check the queue (and suggestions passed on by crew members) **at least weekly**. Filter the **Status** column to **New** (or blank) to see what still needs attention.
- Whoever knows the topic best handles each one.
- Once the change is published, set its **Status** to **Implemented**. If the team decides against it, set it to **Rejected**.
- If the person left their name, let them know what happened.

Keep handled rows instead of deleting them: they're a record of what was suggested and what was done.

## Setting up the suggestion form

Do this once, with a Microsoft account the team controls. Make it a **group form** owned by the team's Microsoft group, so the form and its responses don't disappear when one person's account is closed.

1. Create a form called **Suggest a change to The Legacy** with these questions, in this order:

    | # | Question | Type | Required |
    |---|---|---|---|
    | 1 | Which page? | Text | No |
    | 2 | What kind of change? | Choice: Fix a mistake / Add something missing / Remove something out of date / Other | Yes |
    | 3 | Your suggestion | Long text | Yes |
    | 4 | Your crew | Choice: Mechanical / Electrical / Software / Design / Strategy / Marketing / Drive Team / Not on a crew | No |
    | 5 | First name | Text | No |

2. In the form's settings, set **Anyone can respond**, and turn off recording names (the form asks for a first name instead).
3. In the form's **Responses** tab, choose **Open in Excel**. In the workbook, add a **Status** column right after the last response column, and make it a dropdown (**Data → Data Validation → List**: `New,Implemented,Rejected`). Share the workbook **only with the editors**.
4. From the **…** menu choose **Get pre-filled URL**, turn on pre-filled answers, type `PAGE` as the answer to **Which page?**, and copy the link.
5. In `mkdocs.yml`, paste that link into `extra.suggestions.form`, and the workbook's link (**Share → Copy link**) into `extra.suggestions.responses`. Publish the change. The "Open the suggestion queue" button above then opens the workbook.

The **Suggest a change to this page** link on every page then opens the form in a pop-up with the page filled in, and the form also appears on the [Suggest a Change](contributing.md) page. The offline copy keeps a plain link to the Suggest a Change page.

## Every kickoff

Update the game manual link to the new season's manual. Search the `docs/` folder for `GameManual` and replace every link with the new season's manual, so "current season's game manual" always points to the right year. This catches the PDF links and the link to the online manual's Question Box section (Drive Team → Match Procedures), whose `#_Toc…` section anchor also changes each year.

## Every season

Once the team's events are announced, update `extra.season` near the top of `mkdocs.yml`: the season year, the game name, the link to the team's page on *FIRST*'s event site, and the list of events (kickoff first). The home page builds its countdown and the **This season's events** table from this list, so nothing else needs editing. The comments in `mkdocs.yml` explain each field.

## Editing a page

1. Open the page's file in the repository on GitHub (pages live under `docs/`, one folder per category).
2. Click the **pencil icon** to edit in GitHub's editor.
3. Choose **"Create a new branch and start a pull request"** and describe what you changed and why.
4. Another editor reviews and approves it, then merges it.

## Adding a new page

1. Copy a template from the `templates/` folder in the repo:
    - `subsystem.md` for a mechanism ([download](../assets/downloads/templates/subsystem-template.txt){ download }; for an example, see [Drivetrain](../design/drivetrain.md))
    - `how-to.md` for step-by-step instructions ([download](../assets/downloads/templates/how-to-template.txt){ download })
    - `season.md` for a season recap ([download](../assets/downloads/templates/season-template.txt){ download })
2. Save it (as a `.md` file, if you downloaded it) in the right folder under `docs/`, using lowercase-with-dashes names, e.g. `docs/mechanical/climber.md`. Each category has its own folder: `new-to-the-team`, `parents`, `mechanical`, `electrical`, `software`, `design`, `strategy`, `drive-team`, `marketing`, `team-operations`, `the-legacy`.
3. Add it to the `nav:` section of `mkdocs.yml` so it appears in the menu.
4. Open a pull request.

## Page extras

These are set at the top of a page's file, between `---` lines (called front matter), or in a shared file:

| What | How |
|---|---|
| **Owner tag** ("Owned by the Electrical crew") | Pages in the six crew categories get this automatically. To set or change it, add `owner: Drive Team Mentors` (or any name) to the page's front matter. |
| **Last updated** date | Automatic, from the page's change history on GitHub. |
| **Last reviewed** date | Set by hand. When the crew that owns a page checks it from top to bottom and confirms it's still accurate, add `reviewed:` with that day's date to the page's front matter, like `reviewed: 2026-12-09`. Until then it shows a dash. Update it every time the page is reviewed, even if nothing changed. |
| **Suggest a change to this page** link | Automatic. Once the suggestion form is set up (see [Setting up the suggestion form](#setting-up-the-suggestion-form)), it opens the form in a pop-up with the page already filled in. |
| **Print checklist** button | Add `printable: true` to the page's front matter. Printing hides the menus and turns checkboxes into empty boxes to tick by hand. |
| **Hover definitions** | Add a line to `includes/abbreviations.md`, like `*[PID]: A control loop that drives a mechanism to a target.` The word then shows that definition anywhere it appears. Keep these in step with the [Glossary](../new-to-the-team/glossary.md). |
| **Offline copy** | Automatic. Every time a change is published, a fresh offline copy is built and linked from [Competition Day](../team-operations/competition-day.md#offline-copy-of-the-legacy). |

Example front matter:

```yaml
---
owner: Drive Team Mentors
printable: true
reviewed: 2026-12-09
---
```

## Adding a 3D model

Parts with a 3D model are clickable where their name appears in reading text (marked with a dotted underline and a small cube). Clicking one opens a viewer where you can rotate and zoom the part. The rule:

- **Clickable** in paragraphs, lists, tables and callout boxes.
- **Never** in page titles, headings or box titles, and never inside something that's already clickable: links, buttons, the home page cards, tabs, or the Components picture and its name chips.
- On the Components page, a part's card gets a **View in 3D** button instead.

1. **Export the part from Onshape:** right-click it, choose **Export…**, and pick **GLTF** as the format. (A vendor's STEP file works too: import it into Onshape first, then export it.)
2. **Shrink it and fix its colors.** Onshape's exports are large, and their colors come out washed out. From the repository folder, run:
   `sh tools/models/prepare_model.sh path/to/export.glb docs/assets/models/part-name.glb`
   (Needs Node.js. The first time only, run `npm install` inside `tools/models`.) Aim for a file of a few megabytes at most, so it opens quickly on phones.
3. **List it in `mkdocs.yml`** under `extra.models`, using the exact name as it's written on the site:
   ```yaml
   models:
     - name: Kraken X60
       file: assets/models/kraken-x60.glb
   ```
   The name must match the part's card title on the Components page. If the part goes by other words in page text, list them under `match` (for example `match: [PDH, Power Distribution Hub]`); `match: []` gives it only the View in 3D button.
   If a part comes out the wrong color (Onshape's default light gray means no color was set in CAD), recolor it: `node tools/models/recolor.mjs in.glb out.glb 0.910000=#1e1e1e` changes every material named after that gray to the color you give. `tools/models/label.mjs` can put a label image on a flat part (used for the Pigeon 2.0).
   If the file is still several megabytes, add a third number to the shrink command (for example `0.001`, or `0.003` for very detailed parts) to simplify it more.
4. Check a page that mentions the part: the name should have the dotted underline, and clicking it should show the model.

Browsers won't open 3D files from a folder, so part names aren't clickable in the offline copy.

## Previewing locally (optional)

```bash
pip install -r requirements.txt
mkdocs serve
```

Then open <http://127.0.0.1:8000>. The page reloads as you edit.

## Markdown cheat sheet

| You type | You get |
|---|---|
| `# Title` | Page title |
| `## Section` | Section heading |
| `**bold**` | **bold** |
| `[link text](../mechanical/build-practices.md)` | A link to another page |
| `![photo](../assets/images/intake.jpg)` | An image |
| `- item` | Bullet list |
| `- [ ] task` | Checkbox |

Callout boxes:

```markdown
!!! tip
    Helpful hint.

!!! warning
    Something that can break things or hurt someone.

!!! todo "Needs team input"
    Something still to fill in.
```

See also: [Writing Style](style-guide.md).
