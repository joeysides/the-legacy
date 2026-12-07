# Design Reviews & Changes

Design changes ripple. A new intake can change the robot's weight, wiring, code and drive strategy. This page covers how we communicate changes so nobody is surprised.

## The rule

1. **Tell the affected subsystems directly.** As soon as a change is decided, talk to the leads of every crew it touches (Mechanical, Electrical, Software, Design). Don't wait for the end of the meeting.
2. **Summarize it in the Design Slack channel.** Post a short summary so there is a written record everyone can find later.

Crew leads hear about a change directly from the design crew. The Slack summaries keep a written record of every change and give anyone who missed a meeting one place to look for what changed.

## Example design change summary

Post a summary like this in the **Design** Slack channel:

```text
DESIGN CHANGE: Intake: rollers widened by 2 in to grab game pieces off-center
What changed: Roller shafts lengthened from 16 in to 18 in; side plates moved out
Why: Testing showed 3 of 10 pickups missed when the piece was off-center
Affects: Mechanical (new shafts), Electrical (motor mount moves 1 in), Software (no change)
Status: approved
Links: Onshape "Intake v3", test log for Jan 24
```

:material-download: **Blank template:** [Text file](../assets/downloads/templates/design-change-summary.txt){ download }: copy it into Slack and fill in each line.

## Checklist before making a change

- [ ] Does it still fit the robot's size, weight and rules limits? (Check the [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf).)
- [ ] Have the affected subsystems agreed?
- [ ] Is CAD updated?
- [ ] Does code need to change? Has the Software crew been told?
- [ ] Is it summarized in the Design channel?
