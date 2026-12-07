# The Legacy

*All for one, and one for all.*

The Legacy is the knowledgebase of FIRST Team 4329 Lutheran Roboteers, built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

## Folder layout

```text
docs/            the pages (Markdown). Folder = section of the site
docs/assets/     CSS theme, images, fonts
templates/       copy these to start a new page
mkdocs.yml       site settings and the navigation menu
.github/         automatic publishing to GitHub Pages
```

## Preview locally

```bash
pip install -r requirements.txt
mkdocs serve
```

Open http://127.0.0.1:8000.

## Publishing (one-time setup)

1. Create a **public** GitHub repository (for example `the-legacy`) and push this folder to its `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` rebuilds and publishes the site automatically (watch it under the **Actions** tab). The site appears at `https://<account>.github.io/<repository>/`.

The site's address (`site_url`) and repository link (`repo_url`) are filled in automatically by `.github/workflows/deploy.yml` from whichever account hosts the repository, so nothing needs editing when the repository moves (for example from a personal account to the team's organization: **Settings → General → Transfer ownership**, then repeat step 2 there).

## Who can publish

Only approved **editors** can publish changes. Everyone else sends suggestions through the suggestion form on the site (Microsoft Forms, no account needed) or their crew lead. See `docs/the-legacy/contributing.md` (Suggest a Change) and `docs/the-legacy/editors.md` (Editor Guide).

### One-time GitHub setup for editor-only publishing

1. **Create a free GitHub organization** for the team and put this repository in it. Keep the repository **public**: on GitHub's free plan, approval rules and GitHub Pages hosting only work on public repositories.
2. **Create a team** in the organization called `legacy-editors` and add the approved editors. Give that team **Write** access to this repository. Nobody else needs access to read the site or submit suggestions.
3. **Turn on code owners:** in `.github/CODEOWNERS`, replace the placeholder with `* @<your-org>/legacy-editors` and remove the `#`.
4. **Protect the `main` branch** (Settings → Rules → Rulesets, or Settings → Branches) with these rules:
    - Require a pull request before merging
    - Require 1 approval, and require review from Code Owners
    - Block force pushes and deletions
5. **Set up the suggestion form** (Microsoft Forms) and paste its links into `extra.suggestions` in `mkdocs.yml`. Steps are in the Editor Guide (`docs/the-legacy/editors.md`, "Setting up the suggestion form").
6. Whenever the list of approved editors changes, update the `legacy-editors` team and the editor list in the Editor Guide.

Top-level sections match the team's crews: `new-to-the-team`, `mechanical`, `electrical`, `software`, `design`, `strategy`, `drive-team`, `marketing`, `team-operations`.

## Branding

Logos live in `docs/assets/images/` (web sizes) and `docs/assets/downloads/` (full resolution).
The Revamped font is `docs/assets/fonts/Revamped.woff2`, used for titles only (see `docs/assets/css/roboteers.css`).
