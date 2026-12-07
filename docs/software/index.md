# :material-code-braces:{ .rb-title-icon } Software { .rb-grid-title }

!!! todo "Not yet reviewed"
    This category hasn't been reviewed yet, so a significant amount of information is still missing from its pages.

The **Software crew** turns a pile of motors and sensors into a robot. This section covers how our code is organized, the control techniques we use and how we collaborate with Git.

| Page | What's in it |
|---|---|
| [Code Structure](code-structure.md) | How the robot code is organized |
| [PID Control](pid-control.md) | Driving mechanisms precisely to a target |
| [Git & Version Control](version-control.md) | How we share and track code |

## Getting set up

!!! todo "Needs team input"
    Document the team's setup: language (Java for most FTC/[FRC](https://www.firstinspires.org/programs/frc/) teams), IDE (Android Studio for FTC, WPILib VS Code for [FRC](https://www.firstinspires.org/programs/frc/)), libraries used, and where the code repo lives.

## Principles

- **Robot code must be reliable.** A crash during a match is worse than a missing feature.
- **Test on the bench before the field.** Prop the robot up so wheels spin freely the first time new drive code runs.
- **Name things clearly.** `elevatorMotor` beats `motor3`.
- **Constants in one place.** Motor ports, PID gains and positions belong in a constants file, not scattered through the code.
- **Commit often** with meaningful messages.
