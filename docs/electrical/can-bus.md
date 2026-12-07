# CAN Bus

The **CAN bus** is the network that carries commands from the robot controller to the motor controllers and sensors, and carries their data back. When CAN has a problem, whole groups of motors stop at once, so it's worth setting up carefully. How it's wired is on the [Wiring](wiring.md#signal-the-can-bus) page; this page covers setting it up and keeping it healthy.

## Wiring rules (quick reference)

- **Yellow is CAN-High, green is CAN-Low.** Keep yellow to yellow and green to green at every connection.
- Wire it as **one chain (a daisy chain)**: into each device and out to the next. No branches.
- **Both ends must be terminated** with a 120 Ω resistor. The robot controller and the PDH have this built in, which is why our bus **starts at the robot controller and ends at the PDH**.
- Secure every CAN connection. One loose connector can take down every device after it.

## Setting up devices

1. **Give every device a unique ID.** Two devices of the same type with the same ID will fight each other. Follow our [CAN ID scheme](index.md#can-id-example).
2. **Set the ID with the manufacturer's tool:** Phoenix Tuner X for CTR Electronics devices (Krakens, CANcoders, Pigeon 2.0, Talon FXS) and REV Hardware Client 2 for REV devices (SPARK MAX, PDH). See [Tuner X & REV Hardware Client](motor-tools.md).
3. **Label the device with its ID** where you can read it on the robot.
4. **Update the firmware** on every device (next section).
5. **Write the ID into the CAN ID list** and tell the Software crew. The code finds each device by its ID.

## Firmware

- Update the firmware on **every CAN device at the start of the season** and **again before each competition**.
- The firmware has to match the software the code uses. For CTR Electronics devices, use **Phoenix 6 firmware** with the Phoenix 6 software. For REV devices, REVLib 2026 and newer need **REV Hardware Client 2**.
- Update one batch at a time and **don't unplug or power off a device while it's updating**.

## Keeping the bus healthy

- **Bus utilization** is how busy the bus is. A very busy bus drops messages, so devices respond late or not at all. The Software crew can reduce traffic by slowing down data a device doesn't need to send often.
- After any change to the bus, open Phoenix Tuner X or REV Hardware Client 2 and **check that every device shows up**. A device that's missing, or that appears twice, points to a wiring or ID problem.
- If devices drop out, follow [Signal (CAN) faults](troubleshooting.md#signal-can-faults) on the Troubleshooting page.

## More CAN buses (2027)

The roboRIO has one built-in CAN bus. **Systemcore has several**, and for 2027 FIRST also allows CTR Electronics' CANivore to add more. Splitting devices across buses keeps each one less busy. See [Systemcore (2027)](systemcore-2027.md).

!!! todo "Needs team input"
    How the team will split devices across Systemcore's CAN buses (for example, drivetrain on one bus and mechanisms on another), once the 2027 robot is planned.
