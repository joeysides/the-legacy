# Systemcore (2027)

Starting with the 2027 season, **Systemcore** replaces the roboRIO as the robot controller. FIRST requires it at every official 2027 event, and **every team gets one** in the 2027 Kickoff Kit. This page covers what changes for the Electrical crew.

!!! warning "Still changing"
    Much of this comes from FIRST's previews and the WPILib 2027 documentation, and the final rules come out at Kickoff on **January 9, 2027**. Check the [2027 WPILib documentation](https://docs.wpilib.org/en/2027/docs/software/systemcore-info/systemcore-introduction.html) and the 2027 game manual, then update this page.

## What Systemcore is

- Made by Limelight, built around a **Raspberry Pi Compute Module 5**, with a separate chip for the configurable inputs and outputs.
- **Built-in ports** for CAN, I2C, USB and Ethernet, plus configurable ports that can be set up for PWM, digital I/O or analog inputs.
- A built-in **IMU** (gyro), status lights and a small display.

See the [Systemcore card](components.md#comp-systemcore) on the Components page for photos.

## What changes for us

| Area | roboRIO (through 2026) | Systemcore (2027) |
|---|---|---|
| **CAN buses** | One built-in bus | **Several built-in buses**, so devices can be split up to keep each bus less busy |
| **Extra CAN buses** | CANivore allowed | CANivore still allowed in 2027 to add buses. FIRST says that from 2028, every bus must start at Systemcore's own buses (a CANivore can still sit on one). |
| **Software** | WPILib 2026 | **WPILib 2027** and a new **WPILib Driver Station** |
| **Setup** | roboRIO Imaging Tool | New imaging and setup steps: see [Imaging your Systemcore](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/imaging-your-systemcore.html) |
| **Motors** | No overall motor limit | FIRST plans a **motor limit** for 2027; details come with the manual |

## What stays the same

- The **battery, main breaker and PDH** wiring.
- **CAN wiring rules:** yellow and green twisted pair, daisy chain, terminated at both ends (see [CAN Bus](can-bus.md)).
- Our motors, motor controllers and sensors still connect over CAN.
- The controller still needs **its own 10 A circuit** from the PDH under the 2026 rules; confirm this in the 2027 manual.

## Before the first 2027 robot

- [ ] Read the 2027 manual's electrical rules and update the [Inspection Checklist](inspection-checklist.md), [breaker table](components.md#breakers-and-fuses) and [Wiring](wiring.md) page.
- [ ] Image the Systemcore and update all device firmware.
- [ ] Decide how to split devices across the CAN buses (see [CAN Bus](can-bus.md#more-can-buses-2027)).
- [ ] Decide on the connectors and crimper for Systemcore's Molex SL cables (see [Connectors](connectors.md)).
- [ ] Update the [power port map](index.md#power-port-map-example) and the [Wiring](wiring.md) diagrams for Systemcore.
