# Drivetrain

The drivetrain is the foundation of the robot. If it's unreliable, nothing else matters, so it should be the first subsystem finished and the most tested.

## Common types

| Type | How it moves | Pros | Cons |
|---|---|---|---|
| **Tank / West Coast** | Left and right sides driven independently | Simple, robust, strong pushing power | Can't strafe sideways |
| **Mecanum** | Angled rollers on each wheel let it strafe | Moves in any direction; common in FTC | Less pushing power and traction; sensitive to uneven weight |
| **Swerve** | Each wheel steers and drives independently | Fastest, most maneuverable | Complex, expensive, harder to program |
| **X-drive / H-drive** | Omni wheels at angles or a sideways center wheel | Holonomic movement | Weaker pushing; X-drive is hard to mount well |

## Key design decisions

- **Gear ratio.** Trade top speed for acceleration and pushing power. Robots rarely reach top speed in short sprints, so don't over-gear for speed.
- **Wheel size and type.** Bigger wheels are faster per rotation; traction wheels push better; omni wheels turn more easily.
- **Weight distribution.** Keep the center of gravity low and centered, especially for mecanum.
- **Serviceability.** Can you swap a motor or wheel in under 10 minutes in the pit?

## Programming notes

- Use encoders for repeatable autonomous driving.
- Field-centric control (driving relative to the field, not the robot) is easier for drivers on holonomic drivetrains. It needs a gyro/IMU.
- See [PID Control](../software/pid-control.md) for driving to exact distances and headings.

## Our history

!!! todo "Needs team input"
    What drivetrains has the team used each season? What worked, and what broke? Link to CAD and photos.

**Example drivetrain history:**

| Season | Drivetrain | What worked | What we'd change |
|---|---|---|---|
| Year A | 6-wheel tank drive | Simple, durable, easy to repair at events | Too slow to turn around defenders |
| Year B | Swerve (4 modules) | Fast and agile; easy to line up for scoring | Modules needed frequent maintenance; keep spares |

:material-download: **Blank template:** [Printable PDF](../assets/downloads/templates/drivetrain-history.pdf){ download } · [Spreadsheet (CSV)](../assets/downloads/templates/drivetrain-history.csv){ download }
