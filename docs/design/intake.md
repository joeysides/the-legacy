# Intake

The intake gets game pieces into the robot. The best intakes are **"touch it, own it"**: if the intake touches a game piece, the robot gets it.

## Common types

| Type | Good for | Notes |
|---|---|---|
| **Roller intake** | Balls, cubes, most shapes | Compliant (squishy) wheels or flex-wheels add grip and forgiveness |
| **Claw / gripper** | Precise placement of a single piece | Slower to grab; needs good driver alignment |
| **Conveyor / belt** | Moving pieces deep into the robot | Often paired with a roller intake |
| **Active vs. passive** | | Active (motorized) is faster; passive (funnels, flaps) is simpler and lighter |

## Design tips

- Make it **wide**. A wider intake needs less driver precision.
- Add **compliance**. Surgical tubing, flex-wheels or foam help with pieces that vary in size or position.
- Prototype with cardboard and a drill motor before CADing anything.
- Consider how a piece gets **from the intake to the scorer** (the "handoff"). It's a common failure point.
- Protect the intake from collisions; it usually sticks out the most.

## Sensing

A sensor (beam break, distance or color sensor) that detects when a piece is held lets the code stop the intake automatically and tell the driver.

## Our history

!!! todo "Needs team input"
    Past intake designs, cycle-time test results and lessons learned.
