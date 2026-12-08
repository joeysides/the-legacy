# Swerve Drive

A swerve drive has four **modules**. Each one can both **steer** (point its wheel any direction) and **drive** (spin the wheel). That lets the robot move in any direction while facing any direction.

The driver asks for a **chassis speed**: how fast to move forward, how fast to move sideways and how fast to turn. **Kinematics** works out the angle and speed each module needs to make that happen.

## Try it: drive a swerve robot

Plug in an Xbox-style controller (left stick drives, right stick turns), drag the on-screen sticks, or click the field and use **W A S D** to drive and **Q / E** to turn. The orange arrows show each wheel's direction and speed, and the table shows what each module is told.

<div class="rb-pid rb-swerve" data-swerve>
<p><em>The interactive demo needs JavaScript.</em></p>
</div>

Things to try:

- **Spin while driving.** Hold the drive stick up and turn at the same time: the robot keeps traveling the same way on the field while it rotates. Watch every wheel keep adjusting.
- **Field-relative vs. robot-relative.** Turn the robot sideways, then push the drive stick up in each mode.
- **Reverse direction.** Drive up, then quickly pull down. Instead of spinning each wheel halfway around, the modules spin their wheels backward (the speed turns red in the table). That's **module optimization**.
- **Full speed plus turning.** Some wheels would need to go faster than the maximum, so all of them are scaled down together to keep the robot's path right. That's **desaturating**.

## The steps in code

Every 20 ms, swerve code does the same steps as the demo:

1. **Read the sticks** and shape them (see [Driver Input](driver-input.md)).
2. **Field-relative:** use the gyro's heading to turn the driver's request into the robot's own frame.
3. **Inverse kinematics:** convert the chassis speed into a state (angle and speed) for each module.
4. **Desaturate:** scale the wheel speeds down together if any is over the maximum.
5. **Optimize** each module so it never turns more than 90°, and **cosine-scale** it so a wheel that's still turning doesn't push the wrong way.
6. **Send** each state to its module's steer and drive motors.

```java
private final SwerveDriveKinematics kinematics = new SwerveDriveKinematics(
    new Translation2d(0.3, 0.3),    // front left  (+x is forward, +y is left, meters from center)
    new Translation2d(0.3, -0.3),   // front right
    new Translation2d(-0.3, 0.3),   // back left
    new Translation2d(-0.3, -0.3)); // back right

public void drive(double xMetersPerSec, double yMetersPerSec, double radiansPerSec, boolean fieldRelative) {
    ChassisSpeeds speeds = fieldRelative
        ? ChassisSpeeds.fromFieldRelativeSpeeds(xMetersPerSec, yMetersPerSec, radiansPerSec, gyro.getRotation2d())
        : new ChassisSpeeds(xMetersPerSec, yMetersPerSec, radiansPerSec);
    SwerveModuleState[] states = kinematics.toSwerveModuleStates(speeds);
    SwerveDriveKinematics.desaturateWheelSpeeds(states, Constants.Drive.MAX_SPEED);
    for (int i = 0; i < 4; i++) {
        Rotation2d current = modules[i].getAngle();
        states[i].optimize(current);
        states[i].cosineScale(current);
        modules[i].setDesiredState(states[i]);
    }
}
```

`gyro` is our Pigeon 2.0 and `modules` are the four swerve module objects. Teams using Krakens often start from the swerve project that **Phoenix Tuner X** can generate, which handles these steps for you; it's still worth knowing what's happening inside.

!!! tip "Which way is forward?"
    In WPILib, **+x is forward, +y is left and counterclockwise is positive**. Pushing a stick up gives a negative value, so drive code flips the signs: forward is `-getLeftY()`, left is `-getLeftX()`, and counterclockwise is `-getRightX()`. When driving field-relative from the red alliance, the field's directions are flipped too, so the code has to account for which alliance we're on.
