# :material-lightning-bolt:{ .rb-title-icon } Electrical { .rb-grid-title }

The **Electrical crew** powers the robot and connects everything: batteries, power distribution, motors, motor controllers, sensors and the robot controller. Most "mysterious" robot failures are electrical, so careful work here wins matches.

| Page | What's in it |
|---|---|
| [Components](components.md) | Interactive guide to every component we use, with photos, documentation links and breaker sizes |
| [Wiring](wiring.md) | Power and CAN wiring, wire sizes and colors, labeling, making connections and cable management |
| [CAN Bus](can-bus.md) | Setting up CAN devices: IDs, firmware and keeping the bus healthy |
| [Connectors](connectors.md) | The connectors we use and how to assemble them |
| [Tools](tools.md) | What each electrical tool is for |
| [Tuner X & REV Hardware Client](motor-tools.md) | Using the manufacturers' apps, and simple motor troubleshooting |
| [Troubleshooting](troubleshooting.md) | Finding and fixing electrical problems |
| [Batteries](batteries.md) | Charging, care, brownouts and safety |
| [Inspection Checklist](inspection-checklist.md) | Printable list of the electrical items inspectors check |
| [Systemcore (2027)](systemcore-2027.md) | What changes when Systemcore replaces the roboRIO |

## The core rules

- **Disconnect the battery** before working on wiring.
- **The [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf) is the authority** on wire gauges, breakers, fuses and allowed electronics. These rules change and are inspected.
- **Label everything.** Wires, ports and batteries.
- **Write down the power port map and the CAN IDs.** Which device is powered from which channel, and which ID each device has. The Software crew needs them.

## Power port map example

Write down which device is powered from which channel of the Power Distribution Hub, and keep it with the robot. Here's what one looks like for a robot like ours (the channels and devices are examples; breaker sizes follow [the breaker table](components.md#breakers-and-fuses), and the [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf) sets the actual rules):

| Channel | Device | Breaker / fuse | Notes |
|---|---|---|---|
| 0 | Front left drive motor (Kraken) | 40 A | Swerve module 1 |
| 1 | Front left steer motor (Kraken) | 40 A | Swerve module 1 |
| 2 | Front right drive motor (Kraken) | 40 A | Swerve module 2 |
| 3 | Front right steer motor (Kraken) | 40 A | Swerve module 2 |
| 4 | Back left drive motor (Kraken) | 40 A | Swerve module 3 |
| 5 | Back left steer motor (Kraken) | 40 A | Swerve module 3 |
| 6 | Back right drive motor (Kraken) | 40 A | Swerve module 4 |
| 7 | Back right steer motor (Kraken) | 40 A | Swerve module 4 |
| 8 | Elevator motor, left (Kraken) | 40 A | |
| 9 | Elevator motor, right (Kraken) | 40 A | Follows the left motor |
| 10 | Intake motor (Kraken) | 40 A | |
| 11 | CANcoders | 10 A | All four swerve encoders |
| 20 | roboRIO | 10 A | Its own dedicated circuit |
| 21 | Radio | 10 A | |
| 22 | VRM | 10 A | Low-current channel; also powers the Pigeon 2.0 |
| 23 | Limelight | 10 A | Low-current channel, never the VRM |

## CAN ID example

Every device on the CAN bus needs an ID that no other device of the same kind is using. Set each ID before the device goes on the robot, label the device with it, and give the list to the Software crew, since the code addresses devices by these numbers. An example:

| CAN ID | Device | Notes |
|---|---|---|
| 1 | Power distribution hub | |
| 2 | Gyro | |
| 11 | Front left drive motor | Module 1: drive ends in 1 |
| 12 | Front left steer motor | Module 1: steer ends in 2 |
| 13 | Front left steering encoder | Module 1: encoder ends in 3 |
| 21 | Front right drive motor | Module 2 |
| 22 | Front right steer motor | Module 2 |
| 23 | Front right steering encoder | Module 2 |
| 31–33 | Back left drive, steer, encoder | Module 3 |
| 41–43 | Back right drive, steer, encoder | Module 4 |
| 51 | Elevator motor (left) | |
| 52 | Elevator motor (right) | |
| 61 | Intake motor | |

A numbering pattern like this (tens digit for the mechanism, ones digit for the part) makes IDs easy to remember and hard to duplicate.

## Works closely with

- **Software:** port assignments, sensor wiring and diagnosing "is it code or is it wiring?"
- **Mechanical:** mounting electronics and routing wires around moving parts.
