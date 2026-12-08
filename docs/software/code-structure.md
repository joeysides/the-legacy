# Code Structure

We use WPILib's **command-based** framework. It organizes code the way the robot is built: each mechanism is a **subsystem**, each action is a **command**, and the controller buttons are **bound** to commands. Several programmers can work at once without stepping on each other.

## Project layout

A new project made from WPILib VS Code's command-based template looks like this:

```text
robot-code/
├── src/main/java/frc/robot/
│   ├── Main.java            # starts the robot (don't edit)
│   ├── Robot.java           # runs the command scheduler every 20 ms
│   ├── RobotContainer.java  # creates subsystems and binds buttons to commands
│   ├── Constants.java       # CAN IDs, gains, setpoints, dimensions
│   ├── subsystems/          # one class per mechanism (Drivetrain, Intake, Elevator...)
│   └── commands/            # larger commands and autonomous routines
├── src/main/deploy/         # files copied to the robot (paths, settings)
├── vendordeps/              # vendor libraries (Phoenix 6, REVLib...)
└── build.gradle
```

## Subsystems

A subsystem extends `SubsystemBase`. It should:

- **Own its hardware.** Only the `Intake` class touches the intake motor.
- **Offer commands for its actions**, like `intake()` or `toHeight(HIGH)`, not raw motor outputs.
- **Report its state** (position, has a game piece, at the target).

```java
public class Intake extends SubsystemBase {
    private final TalonFX roller = new TalonFX(Constants.Intake.ROLLER_ID);
    private final VoltageOut voltage = new VoltageOut(0);

    /** Spins the roller in while the command runs, then stops it. */
    public Command intake() {
        return startEnd(
            () -> roller.setControl(voltage.withOutput(Constants.Intake.IN_VOLTS)),
            () -> roller.setControl(voltage.withOutput(0)));
    }

    /** Spins the roller out while the command runs, then stops it. */
    public Command eject() {
        return startEnd(
            () -> roller.setControl(voltage.withOutput(-Constants.Intake.IN_VOLTS)),
            () -> roller.setControl(voltage.withOutput(0)));
    }
}
```

`TalonFX` and `VoltageOut` come from Phoenix 6 (our Krakens). REV's `SparkMax` is controlled the same way through REVLib.

## Commands and bindings

Commands describe *what* the robot should do; the **scheduler** decides *when*, and makes sure two commands never use the same subsystem at once. Build commands from the subsystem's own factories and WPILib's `Commands` helpers, then bind them to buttons in `RobotContainer`:

```java
public class RobotContainer {
    private final CommandXboxController operator = new CommandXboxController(1);
    private final Intake intake = new Intake();
    private final Elevator elevator = new Elevator();

    public RobotContainer() {
        // Hold a bumper to run the intake; let go to stop
        operator.rightBumper().whileTrue(intake.intake());
        operator.leftBumper().whileTrue(intake.eject());
        // Press A to send the elevator to the scoring height
        operator.a().onTrue(elevator.toHeight(Constants.Elevator.HIGH));
    }

    /** A simple autonomous: raise the elevator, then score for half a second. */
    public Command getAutonomousCommand() {
        return Commands.sequence(
            elevator.toHeight(Constants.Elevator.HIGH),
            intake.eject().withTimeout(0.5));
    }
}
```

## Constants

Keep every number in `Constants.java`, grouped by subsystem:

```java
public final class Constants {
    public static final class Intake {
        public static final int ROLLER_ID = 61;          // matches the CAN ID map
        public static final double IN_VOLTS = 8.0;
    }
    public static final class Elevator {
        public static final double HIGH = 1.1;           // meters
    }
}
```

CAN IDs should match the Electrical crew's [CAN ID map](../electrical/index.md).

!!! todo "Needs team input"
    Link to the team's actual repo, and note any other libraries we use (for example, for autonomous paths or logging).
