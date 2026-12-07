# Troubleshooting

Robot wiring rarely works perfectly the first time and stays that way all season. Good wiring prevents most problems, but something will still come up, often at a competition. Electrical problems come in three types, each with its own signs and fixes:

| Type | What's wrong |
|---|---|
| **Component fault** | A device itself has failed |
| **Power fault** | A problem in the power wiring |
| **Signal fault** | A problem in the CAN wiring |

## Quick checks

| Symptom | Likely cause |
|---|---|
| Robot randomly disables or reboots | Loose battery or power connection, or low battery (brownout) |
| One motor doesn't run | Loose connector, wrong port in code, or a tripped breaker |
| Sensor reads garbage intermittently | Loose signal wire or connector |

## Component faults

Usually the easiest to find. Every device on the robot has **status lights**.

1. With the robot on, look for a device with **no lights at all**.
2. Check that it's **plugged in properly**, power and CAN.
3. If it still has no lights, the device has failed. **Swap it for a new one.**

To read what a device's lights mean, use WPILib's [Status Light Quick Reference](https://docs.wpilib.org/en/stable/docs/hardware/hardware-basics/status-lights-ref.html) or the device's own documentation (linked on [Components](components.md)).

## Signal (CAN) faults

- **Find the break by halving the bus.** Disconnect the bus partway along and terminate it there with a **120 Ω resistor** (held in a WAGO connector). If the devices before that point start working, the problem is past it; if not, it's before it. Keep moving the split until you find the bad connection or device.
- **Check the device list** in Phoenix Tuner X or REV Hardware Client 2. A missing or duplicated device stands out right away. See [Tuner X & REV Hardware Client](motor-tools.md), including its step-by-step [motor troubleshooting](motor-tools.md#simple-motor-troubleshooting), and [CAN Bus](can-bus.md).

## Brownouts

If the robot stutters or briefly loses power under heavy load, it's probably browning out. See [Brownouts](batteries.md#brownouts).

!!! todo "Needs team input"
    How the team diagnoses **power faults** (this section of the Electrical Handbook was never written).
