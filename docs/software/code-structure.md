# Code Structure

Organizing code by **subsystem** mirrors how the robot is built and lets several programmers work at once without stepping on each other.

## Recommended layout

```text
robot-code/
├── subsystems/        # one class per subsystem (Drivetrain, Intake, Elevator...)
├── commands/          # actions that use subsystems (IntakeUntilFull, ScoreHigh...)
├── autonomous/        # auto routines built from commands
├── teleop/            # driver-controlled mode and control mapping
├── util/              # math helpers, PID, logging
└── Constants.java     # ports, gains, setpoints, dimensions
```

## Subsystem classes

Each subsystem class should:

- **Own its hardware.** Only the `Elevator` class touches the elevator motor.
- **Expose simple actions** like `setHeight(HIGH)` or `startIntake()`, not raw motor powers.
- **Report its state** (position, is it holding a piece, is it at the target).

```java
public class Intake {
    private final DcMotor roller;

    public Intake(HardwareMap hw) {
        roller = hw.get(DcMotor.class, Constants.INTAKE_MOTOR);
    }

    public void run()     { roller.setPower(Constants.INTAKE_POWER); }
    public void reverse() { roller.setPower(-Constants.INTAKE_POWER); }
    public void stop()    { roller.setPower(0); }
}
```

*(Example uses the FTC SDK. [FRC](https://www.firstinspires.org/programs/frc/)/WPILib code follows the same idea with `SubsystemBase`.)*

## Command-based programming

[FRC](https://www.firstinspires.org/programs/frc/)'s WPILib has a built-in **command-based** framework, and FTC teams often use libraries that offer the same pattern. Commands describe *what* the robot should do ("drive 2 m, then score") and the scheduler handles *when*. This makes complex autonomous routines much easier to write and read.

!!! todo "Needs team input"
    Link to the team's actual repo and note any framework or library used.
