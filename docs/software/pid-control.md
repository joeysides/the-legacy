# PID Control

A **PID controller** drives a mechanism to a target (an elevator height, an arm angle, a drive distance) and holds it there, by continuously correcting based on the **error**: how far the mechanism is from the target.

```text
error  = target - current
output = kP * error  +  kI * (sum of error over time)  +  kD * (rate of change of error)
```

## The three terms

| Term | What it does | Too low | Too high |
|---|---|---|---|
| **P (Proportional)** | Pushes harder the farther away you are | Slow, stops short of the target | Overshoots and oscillates |
| **I (Integral)** | Builds up over time to remove a small leftover error | Stops just short of the target | Slow, growing oscillations ("windup") |
| **D (Derivative)** | Brakes as you approach the target | Overshoot | Jittery, noisy motion |

## Tuning steps

1. Set kI and kD to **0**.
2. Raise **kP** until the mechanism reaches the target quickly and oscillates slightly.
3. Add **kD** until the oscillation damps out.
4. Only add **kI** if there's a steady leftover error. Keep it small and cap (clamp) the integral sum.
5. Re-test with a **fully charged and a partly drained battery**.

## Feedforward

For mechanisms fighting gravity (arms, elevators), add a **feedforward** term: a constant or calculated output that holds the mechanism up on its own. PID then only has to correct small errors, which makes tuning much easier.

WPILib has feedforward classes for this: `ElevatorFeedforward` (kS, kG, kV, kA) and `ArmFeedforward`, which accounts for gravity changing with the arm's angle. The [demo](#try-it-elevator-demo) below shows why it matters.

## Try it: elevator demo

Tune a simulated elevator yourself. Work through the numbered examples in order, then try your own settings: drag the sliders, drag the target up or down, and tick **Drained battery** to see why tuning should be checked on a weaker battery. The faint gray line is your previous run, for comparison.

<div class="rb-pid" data-pid>
<p><em>The interactive demo needs JavaScript.</em></p>
</div>

!!! note "About the demo"
    The elevator here is a simple made-up model, not our robot, and the gains are in volts, the same units as WPILib's feedforward classes. Real gains depend on the gearing, weight and motor, so tune on the real mechanism.

## In WPILib

WPILib's `PIDController` does the PID math; add the feedforward and send the total to the motor as **volts**. Using volts (not percent output) means the same gains work whether the battery is fresh or tired.

```java
public class Elevator extends SubsystemBase {
    private final TalonFX motor = new TalonFX(Constants.Elevator.MOTOR_ID);
    private final VoltageOut voltage = new VoltageOut(0);
    private final PIDController pid = new PIDController(40, 0, 6);        // kP, kI, kD
    private final ElevatorFeedforward feedforward = new ElevatorFeedforward(0, 1.8, 1.2); // kS, kG, kV
    private double targetMeters = 0;

    public Command toHeight(double meters) {
        return runOnce(() -> targetMeters = meters);
    }

    public double getHeightMeters() {
        return motor.getPosition().getValueAsDouble() * Constants.Elevator.METERS_PER_ROTATION;
    }

    @Override
    public void periodic() {  // runs every 20 ms
        double volts = pid.calculate(getHeightMeters(), targetMeters) + feedforward.calculate(0);
        motor.setControl(voltage.withOutput(volts));
    }
}
```

- To limit integral windup, use `pid.setIZone(...)` or `pid.setIntegratorRange(...)`.
- For an arm, use `ArmFeedforward` and pass the arm's angle (in radians, 0 = horizontal).
- Motor controllers like the Kraken (Phoenix 6) and SPARK MAX can also run PID **on the motor controller itself**, which updates faster than robot code. The tuning ideas on this page are the same either way.
- Moving to a new height in one jump is harsh on the mechanism; see [Motion Profiling](motion-profiling.md) for the smooth way.

!!! tip
    Record final gains in `Constants.java`, with a comment saying what they were tuned on (date, battery, robot weight).
