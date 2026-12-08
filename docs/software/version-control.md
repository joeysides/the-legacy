# Git & Version Control

Git tracks every change to the code, so you can see what changed, who changed it and roll back when something breaks right before a match.

## Daily workflow

```bash
git pull                         # get the latest code before you start
git checkout -b intake-sensor    # make a branch for your feature
# ...write and test code...
git add .
git commit -m "Stop intake automatically when piece detected"
git push -u origin intake-sensor
# then open a Pull Request on GitHub for review
```

## Rules

- **Keep the WPILib `.gitignore`.** New WPILib projects come with one that leaves out build files (the `build/` and `.gradle/` folders). Don't commit those.

- **`main` always works.** Never push untested code directly to `main`.
- **One branch per feature or fix.** Keep branches short-lived.
- **Write useful commit messages.** Say what changed and why: "Lower elevator kP to stop oscillation", not "fix".
- **Pull before you start** and before you push.
- **Tag the code that ran at each competition**, e.g. `git tag regional-qual-1`, so you can always get back to a known-good version.

## When things go wrong

| Problem | Fix |
|---|---|
| "Your branch is behind" | `git pull`, then push again |
| Merge conflict | Open the file, keep the right lines, remove the `<<<<` `====` `>>>>` markers, commit |
| Need the competition version back | `git checkout <tag-name>` |
| Committed something by mistake (not pushed) | `git reset --soft HEAD~1` |

!!! todo "Needs team input"
    Link to the team's GitHub organization and code repositories.
