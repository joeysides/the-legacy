# Driver Input

What the driver does with the sticks isn't what the robot should get directly. Raw stick values are a little noisy, never rest exactly at zero, and are hard to control at low speed. Robot code shapes them first, in three steps:

1. **Deadband:** treat values very close to center as zero, so a resting stick doesn't creep the robot.
2. **Response curve:** square (or cube) the value, keeping its sign, for finer control at low speed and full power at the edge.
3. **Slew rate limit:** cap how fast the output can change, so the robot doesn't lurch or tip when the stick snaps.

## Try it: shape a stick

Plug an Xbox-style controller into this computer and press a button: the demo reads its **left stick** live. No controller? Drag the on-screen stick, or click it and use the up and down arrow keys.

<div class="rb-pid rb-input" data-input>
<p><em>The interactive demo needs JavaScript.</em></p>
</div>

Things to try:

- Tick **Simulate stick drift** and set the deadband to 0: the robot gets a small output even though nobody is touching the stick. Raise the deadband until it stops.
- Switch between **Linear**, **Squared** and **Cubed**, and move the stick slowly near center. Squared gives finer control at low speed.
- Flick the stick from one end to the other with the slew rate off, then at 3. The blue line can't jump anymore; it ramps.

## In WPILib

```java
private final CommandXboxController driver = new CommandXboxController(0);
private final SlewRateLimiter forwardLimiter = new SlewRateLimiter(3.0); // max change per second

double getForward() {
    double forward = -driver.getLeftY();                 // pushing up gives a negative value, so flip it
    forward = MathUtil.applyDeadband(forward, 0.1);      // 1. deadband
    forward = Math.copySign(forward * forward, forward); // 2. squared, keeping the sign
    return forwardLimiter.calculate(forward);            // 3. slew rate limit
}
```

- Use **one `SlewRateLimiter` per axis**, created once (not every loop), because it remembers the last value.
- The same steps apply to the strafe (`getLeftX()`) and turn (`getRightX()`) axes. Turning usually needs a lighter touch than driving.
- Keep the deadband, curve and limits in `Constants.java` and tune them **with the drivers**: they're the ones who feel the difference. See the Drive Team's [Controls](../drive-team/controls.md).
