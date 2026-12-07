# Tuner X & REV Hardware Client

**Phoenix Tuner X** (for CTR Electronics devices) and **REV Hardware Client 2** (for REV devices) are the manufacturers' apps for setting up and testing motor controllers and sensors. They're the fastest way to find out whether a problem is **electrical, mechanical or in the code**.

!!! warning "Before you spin anything"
    Make sure the mechanism is **clear of hands and free to move** (or the wheels are off the ground) before running a motor from either app. Start at a **low output**.

## Phoenix Tuner X

Use it for: Kraken X60 and X44, Falcon 500, Talon FXS, CANcoder, WCP ThroughBore and Pigeon 2.0. It runs on Windows, Android, macOS and iOS.

| Feature | What it's for |
|---|---|
| **Device list** | Shows every CTR Electronics device it can see on the CAN bus. A missing device, or two with the same ID, stands out right away. |
| **Blink** | Flashes a device's lights so you can find it on the robot. |
| **Name and ID** | Set the device's CAN ID and give it a name. |
| **Firmware** | Updates one device, or many at once. Choose Phoenix 6 firmware. |
| **Self Test Snapshot** | Shows the device's current state and any **faults**, with units. Start here when something's wrong. |
| **Clear Faults** | Clears saved faults so you can see whether they come back. |
| **Control** | Spins a motor directly from the app, without robot code. |
| **Pigeon 2.0 mount calibration** | Calibrates the Pigeon once its mounting spot is final. |

Documentation: [Phoenix Tuner X](https://v6.docs.ctr-electronics.com/en/stable/docs/tuner/index.html).

## REV Hardware Client 2

Use it for: SPARK MAX (with NEO and NEO 550 motors) and the PDH. REVLib 2026 and newer **require Hardware Client 2**; the original REV Hardware Client is a separate app for older firmware.

- **Connect** a SPARK MAX to the computer with a USB-C cable. Other REV devices on the same CAN bus show up through it.
- **Identify** blinks the controller's light so you can find it.
- **CAN ID:** set it, then **save (persist) the settings**. A SPARK with CAN ID 0 won't run.
- **Update** firmware from the Update tab.
- **Run** spins the motor at a setpoint you choose. For safety, it **won't run while the robot controller is controlling the bus**: unplug the robot controller's CAN connection and power-cycle the SPARK MAXes first.

Documentation: [REV Hardware Client 2](https://docs.revrobotics.com/rev-hardware-client-2).

## Simple motor troubleshooting

When a motor won't run, work through these in order. Each step rules out one part of the system.

1. **Does the controller have lights?** No lights means no power: check the breaker, the wiring and the PDH channel (see [Component faults](troubleshooting.md#component-faults)).
2. **Does the app see the device?** If not, it's a **CAN** problem: check the CAN wiring and the ID (see [CAN Bus](can-bus.md)).
3. **Does it show faults?** Read the Self Test (Tuner X) or the fault list (Hardware Client). Note the fault, clear it and see if it comes back.
4. **Does it spin from the app?** If it spins from the app but not from the robot code, the hardware is fine: **tell the Software crew**. If it won't spin from the app either, check for a **jammed mechanism**, then swap the motor or controller.

Write down what you found and what you changed, so the next person doesn't start from scratch.
