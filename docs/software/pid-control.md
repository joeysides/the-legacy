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

```java
double output = kP * error + kD * derivative + kG; // kG = power needed to hold against gravity
```

For arms, gravity's effect changes with angle, so use `kG * Math.cos(armAngle)`.

## Simple Java example

```java
public class PID {
    private final double kP, kI, kD;
    private double integral = 0, lastError = 0;

    public PID(double kP, double kI, double kD) {
        this.kP = kP; this.kI = kI; this.kD = kD;
    }

    public double calculate(double target, double current, double dtSeconds) {
        double error = target - current;
        integral += error * dtSeconds;
        integral = Math.max(-1, Math.min(1, integral)); // clamp to prevent windup
        double derivative = (error - lastError) / dtSeconds;
        lastError = error;
        return kP * error + kI * integral + kD * derivative;
    }

    public void reset() { integral = 0; lastError = 0; }
}
```

!!! tip
    Record final gains in `Constants`, with a comment saying what they were tuned on (date, battery, robot weight).
