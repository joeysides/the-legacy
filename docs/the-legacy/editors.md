# Editor Guide

This page is for The Legacy's approved **editors**: the people who can publish changes. Everyone else should [suggest a change](contributing.md) instead.

## Who can publish

Publishing is controlled on GitHub:

- Only members of the **editors** group on The Legacy's GitHub repository can change it.
- Every change goes through a **pull request**, and **another editor must approve it** before it's published.
- Once a pull request is merged, the site updates automatically within a few minutes.

Whenever the list of approved editors changes, update the GitHub editors group at the same time.

!!! todo "Needs team input"
    Add the list of editors (names and roles) once they're confirmed.

## Handling suggestions

Suggestions from the form collect in its **responses spreadsheet**, which is the **suggestion queue**. Only editors it's shared with can open it.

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
    - `subsystem.md` for a mechanism ([download](../assets/downloads/templates/subsystem-template.txt){ download }; for an example, see [Drivetrain](../mechanical/drivetrain.md))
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
| **Suggest a change to this page** link | Automatic. Once the suggestion form is set up (see [Setting up the suggestion form](#setting-up-the-suggestion-form)), it opens the form in a pop-up with the page already filled in. |
| **Print checklist** button | Add `printable: true` to the page's front matter. Printing hides the menus and turns checkboxes into empty boxes to tick by hand. |
| **Hover definitions** | Add a line to `includes/abbreviations.md`, like `*[PID]: A control loop that drives a mechanism to a target.` The word then shows that definition anywhere it appears. Keep these in step with the [Glossary](../new-to-the-team/glossary.md). |
| **Offline copy** | Automatic. Every time a change is published, a fresh offline copy is built and linked from [Competition Day](../team-operations/competition-day.md#offline-copy-of-the-legacy). |

Example front matter:

```yaml
---
owner: Drive Team Mentors
printable: true
---
```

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
