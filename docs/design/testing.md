# Testing & Test Data

A design is only as good as the evidence that it works. **The design crew owns test data**: they plan tests, collect results and keep them organized.

## How to run a good test

1. **State what you're testing** and the requirement it checks (e.g. "intake cycle time < 1 s").
2. **Change one thing at a time** so you know what caused the result.
3. **Repeat it.** One success isn't proof. Aim for at least 5–10 trials.
4. **Record everything**, including failures, in the same format every time.
5. **Decide and document**: pass, fail, or needs another iteration, and what's next.

## Example test log

Log every test in the same format. Here's what a few entries look like:

| Date | Subsystem | Onshape version | What we tested | Trials | Result | Pass? | Notes |
|---|---|---|---|---|---|---|---|
| Jan 24 | Intake | Intake v2 | Game piece pickup from the floor | 10 | 9 of 10 | Yes | Missed one picked up at an angle |
| Jan 24 | Intake | Intake v2 | Time from touch to fully held (goal < 1 s) | 10 | 0.8 s average | Yes | Battery at 12.6 V |
| Jan 31 | Elevator | Elevator v3 | Full extension time (goal < 1.5 s) | 8 | 1.9 s average | No | Try a lower gear ratio; retest |

:material-download: **Blank template:** [Printable PDF](../assets/downloads/templates/test-log.pdf){ download } · [Spreadsheet (CSV)](../assets/downloads/templates/test-log.csv){ download }

!!! todo "Needs team input"
    Link to where the design crew stores test data (spreadsheet, shared drive folder, etc.).

## Tips

- Photograph or video every test. Slow-motion video is great for diagnosing mechanisms.
- Log battery voltage for anything motor-related. A low battery makes everything look worse.
- Test on surfaces like the real field (tile, carpet) whenever possible.
