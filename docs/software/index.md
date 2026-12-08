# :material-code-braces:{ .rb-title-icon } Software { .rb-grid-title }

!!! todo "Not yet reviewed"
    This category hasn't been reviewed yet, so a significant amount of information is still missing from its pages.

The **Software crew** turns a pile of motors and sensors into a robot. FRC robots are programmed with **[WPILib](https://docs.wpilib.org/)**, the official library for FRC, and this section follows WPILib's way of doing things. Code examples are in **Java**.

| Page | What's in it |
|---|---|
| [Code Structure](code-structure.md) | WPILib's command-based layout: subsystems, commands and button bindings |
| [PID Control](pid-control.md) | Driving mechanisms precisely to a target, with an interactive elevator demo |
| [Motion Profiling](motion-profiling.md) | Moving smoothly to a target instead of jumping, with a demo |
| [Driver Input](driver-input.md) | Deadband, response curves and slew rate limiting, with a demo that uses a real controller |
| [Swerve Drive](swerve-drive.md) | How swerve kinematics and field-relative driving work, with a drivable demo |
| [Git & Version Control](version-control.md) | How we share and track code |

## Getting set up

1. **Install WPILib** with the official installer from the [WPILib docs](https://docs.wpilib.org/). It includes WPILib VS Code, Java and the FRC tools.
2. **Install the FRC Game Tools** (Driver Station) on the driver station laptop.
3. **Add the vendor libraries** our devices need, from WPILib VS Code's vendor dependencies: **Phoenix 6** (CTR Electronics: Kraken, CANcoder, Pigeon) and **REVLib** (REV: SPARK MAX, NEO).
4. Install **[Phoenix Tuner X and REV Hardware Client](../electrical/motor-tools.md)** to set CAN IDs, update firmware and test motors.

!!! todo "Needs team input"
    Link to the team's code repository, and confirm the language and vendor libraries the team uses.

!!! warning "WPILib for 2027"
    2027 is the first season on **Systemcore**, and WPILib changes with it. From WPILib's 2027 previews: Java packages move from `edu.wpi.first` to `org.wpilib`, `robotInit()` is removed (use the `Robot` constructor instead), motor controller `set()` becomes `setThrottle()`, Test mode is renamed Utility mode, and there's a new version of the command framework. Projects from 2026 have to be imported into the 2027 WPILib, and vendor libraries reinstalled. The examples here use the 2026 release; check them against the [WPILib docs](https://docs.wpilib.org/) after Kickoff (Jan 9, 2027). See also [Systemcore (2027)](../electrical/systemcore-2027.md).

## Principles

- **Robot code must be reliable.** A crash during a match is worse than a missing feature.
- **Test on the bench before the field.** Prop the robot up so wheels spin freely the first time new drive code runs.
- **Name things clearly.** `elevatorMotor` beats `motor3`.
- **Constants in one place.** CAN IDs, gains and positions belong in `Constants.java`, not scattered through the code.
- **Commit often** with meaningful messages.
