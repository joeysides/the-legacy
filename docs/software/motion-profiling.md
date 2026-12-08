# Motion Profiling

Plain [PID](pid-control.md) jumps the target to its new value all at once, so the motor slams to full power, the mechanism jolts and the game piece can go flying. A **motion profile** plans the move instead: speed up, cruise, slow down, arrive. The controller then follows that moving **setpoint** a little at a time.

## The idea

A **trapezoidal profile** has two limits you choose:

- **Max velocity:** the top speed it will ask for.
- **Max acceleration:** how quickly it speeds up and slows down.

Graph the speed over time and you get a trapezoid: a ramp up, a flat top and a ramp down. (A short move may never reach top speed, so it's a triangle.)

Every 20 ms the profile gives a new setpoint with a **position** and a **velocity**. Feedforward supplies most of the voltage for that velocity, and PID corrects the small error between where the mechanism is and where the profile says it should be.

## Try it: profile vs. jump

Both lines move the same elevator to the same target. Gray is a plain PID jump, blue follows a motion profile, and the dotted orange line is the profile's setpoint. Watch the **voltage**: the dashed red lines are the battery's 12 V limit.

<div class="rb-pid rb-prof" data-profile>
<p><em>The interactive demo needs JavaScript.</em></p>
</div>

!!! note "About the demo"
    Same made-up elevator as the [PID demo](pid-control.md#try-it-elevator-demo), with a feedforward that matches it exactly. On a real robot, measure the feedforward gains (WPILib's SysId tool does this) and pick limits the mechanism can really achieve.

## Choosing the limits

- **Start gentle**, then raise the limits until the mechanism is as fast as it needs to be.
- If the voltage sits at 12 V or the mechanism falls behind the setpoint, the limits are more than the motor can do. Lower them.
- Slower acceleration is kinder to the mechanism, the belts and chain, and whatever game piece it's holding.

## In WPILib

WPILib's `TrapezoidProfile` makes the setpoints. Each loop, step the setpoint toward the goal, then feed its velocity to the feedforward and its position to the PID:

```java
public class Elevator extends SubsystemBase {
    private final TalonFX motor = new TalonFX(Constants.Elevator.MOTOR_ID);
    private final VoltageOut voltage = new VoltageOut(0);
    private final PIDController pid = new PIDController(40, 0, 2);
    private final ElevatorFeedforward feedforward = new ElevatorFeedforward(0, 1.8, 1.2, 0.6); // kS, kG, kV, kA
    private final TrapezoidProfile profile =
        new TrapezoidProfile(new TrapezoidProfile.Constraints(1.0, 3.0)); // max m/s, max m/s²
    private TrapezoidProfile.State goal = new TrapezoidProfile.State();
    private TrapezoidProfile.State setpoint = new TrapezoidProfile.State();

    public Command toHeight(double meters) {
        return runOnce(() -> goal = new TrapezoidProfile.State(meters, 0));
    }

    @Override
    public void periodic() {  // runs every 20 ms
        setpoint = profile.calculate(0.02, setpoint, goal);
        double volts = feedforward.calculate(setpoint.velocity)
                     + pid.calculate(getHeightMeters(), setpoint.position);
        motor.setControl(voltage.withOutput(volts));
    }
}
```

Other ways to do the same thing:

- **`ProfiledPIDController`** combines a `PIDController` and a `TrapezoidProfile` in one class.
- **Motion Magic** (Phoenix 6, on our Krakens) runs the profile and PID on the motor controller itself.
