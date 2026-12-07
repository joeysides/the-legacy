# Elevators & Arms

Elevators and arms move game pieces to scoring positions. They are often the heaviest, most failure-prone and most important mechanisms on the robot.

## Common types

| Type | Motion | Pros | Cons |
|---|---|---|---|
| **Linear slides / elevator** | Straight up (or out) | Precise, predictable height | Rigging and string tension need care |
| **Pivoting arm** | Rotates around a joint | Simple, long reach | Torque needed grows with length and load; harder to hold position |
| **Four-bar linkage** | Keeps the end effector level as it rises | Very stable orientation | Limited range; more parts |
| **Telescoping arm** | Pivot plus extension | Huge range | Complex to build and program |

## Design tips

- **Calculate torque before choosing a motor.** Torque = force × distance from the pivot. Long arms need a lot of reduction.
- Use **counterbalancing** (springs, surgical tubing, gas springs) to offset gravity so the motor isn't fighting it full time.
- Add **hard stops** and **limit switches** so the mechanism can't destroy itself.
- Keep the robot's **center of gravity low** when the elevator is raised. Tipping is a real risk.
- Plan cable routing for anything that moves.

## Programming notes

- Use encoders and [PID](../software/pid-control.md) to hold preset positions.
- Add a **feedforward** term to counter gravity on arms.
- **Zero (home) the mechanism** at the start of a match using a limit switch.
- Use **soft limits** in code as a second line of defense.

## Our history

!!! todo "Needs team input"
    Past elevator/arm designs, what failed at competition and how it was fixed.
