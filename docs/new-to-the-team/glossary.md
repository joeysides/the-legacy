# Glossary

Common terms you'll hear around the shop. Many of them also show their definition when you hover over (or tap) them anywhere in The Legacy. Add new ones in alphabetical order.

| Term | Meaning |
|---|---|
| **A-Stop** | Autonomous stop: a button at each driver station that stops the robot during the autonomous period only. The robot can run again once TeleOp starts. The E-Stop is the button that disables it for the whole match. |
| **Absolute encoder** | An encoder that knows the exact angle as soon as it powers on, so a mechanism doesn't have to be zeroed first. The [CANcoder](../electrical/components.md#comp-cancoder) is one. |
| **AdvantageScope** | A free program for viewing robot logs and live data as graphs, field views and 3D robot models. It comes with WPILib. |
| **Alliance** | The three teams playing together in a match, red or blue. In qualification matches alliances are assigned by the schedule; in the playoffs they're chosen at Alliance Selection. |
| **Alliance captain** | One of the top-ranked teams after qualification matches, who picks partners at Alliance Selection. |
| **Alliance Selection** | After qualification matches, the top-ranked teams become alliance captains and pick partners for the playoffs. Our [Scouting](../strategy/scouting.md) data shapes who we pick. |
| **AprilTag** | A printed square marker, like a simple QR code, placed at known spots on the field. Cameras such as the Limelight read them to work out where the robot is. |
| **Arm** | A mechanism that swings around a pivot to move an end effector up, down or out. See [Elevators & Arms](../mechanical/elevators-and-arms.md). |
| **Autonomous (Auto)** | The opening period of a match where the robot runs pre-programmed code with no driver input. |
| **Battery Beak** | A handheld tester that plugs into a battery's connector and shows its voltage and health. See [Batteries](../electrical/batteries.md). |
| **Bearing** | A part that lets a shaft spin smoothly with little friction where it passes through a plate or tube. |
| **Belt and pulley** | A toothed rubber belt running between toothed pulleys to carry motion from one shaft to another. Quieter and lighter than chain. |
| **The Blue Alliance** | A website with match results, rankings, videos and data for every FRC team and event. |
| **Box tube** | Hollow rectangular aluminum tubing (often 2 × 1 inch) used for most of a robot's frame and structure. |
| **Brake mode / Coast mode** | Settings for what a motor does with no power applied: brake mode resists turning so the mechanism stops quickly; coast mode lets it spin freely. |
| **Breaker** | A resettable switch that cuts power to a circuit if it draws too much current. See [Breakers and fuses](../electrical/components.md#breakers-and-fuses). |
| **Brownout** | When the battery voltage drops so low that the robot controller cuts power to motors to protect itself, so the robot slows or stops for a moment. See [Brownouts](../electrical/batteries.md#brownouts). |
| **Brushless motor** | A motor with no brushes inside, controlled electronically. More power and efficiency than brushed motors; the Kraken X60 and NEO are brushless. |
| **Bumpers** | Padded frame protection. They have strict size and marking rules; check the [game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf). |
| **Bypass** | When the field won't enable a robot for a match, for example because it isn't there or can't connect in time. The team is still in the match on paper, but the robot doesn't play. |
| **CAD** | Computer-Aided Design: 3D modeling of the robot before building it. |
| **CAN** | Controller Area Network: the wiring that lets the roboRIO, motor controllers and sensors talk to each other. Each device needs its own CAN ID (see the [CAN ID example](../electrical/index.md#can-id-example)). |
| **Chain and sprocket** | Roller chain running between toothed sprockets to carry motion between shafts. Strong and simple, but needs the right tension. |
| **Chassis / Drivebase** | The robot's base frame plus the wheels and motors that move it. |
| **Chief Delphi** | The main online forum for the FRC community, where teams share designs, code and advice. |
| **Climber** | A mechanism that lifts the robot off the ground, usually to score in the endgame. |
| **Command-based programming** | A WPILib way of organizing robot code into subsystems (mechanisms) and commands (actions they perform). See [Code Structure](../software/code-structure.md). |
| **Coopertition** | *FIRST*'s word for competing hard while still helping and learning from other teams. See [Team Culture](culture.md). |
| **COTS** | Commercial Off-The-Shelf: parts you buy rather than make. |
| **Crew** | One of the team's six student groups. See [Crews](new-members.md#crews). |
| **Current limit** | A cap set in a motor controller on how much current a motor can draw. It protects motors and helps prevent [brownouts](../electrical/batteries.md#brownouts). |
| **Cycle** | One full trip of picking up a game piece and scoring it. Cycle time (how long one takes) is a key number in [Game Analysis](../strategy/game-analysis.md) and scouting. |
| **Deadband** | A small range around a joystick's center that the code ignores, so the robot doesn't creep when the stick isn't touched. |
| **Dean's List Award** | An award recognizing individual students for leadership and dedication to *FIRST*. Teams nominate up to two students each season. |
| **Defense** | Using your robot to slow down the other alliance (blocking or pushing) instead of scoring, within the rules of the [game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf). |
| **Disabled** | When a robot is switched off for the rest of a match, by the field or a referee, or because it lost its connection. |
| **Division** | One of the groups the *FIRST* Championship is split into. Each division runs its own matches and playoffs, and the winners meet on Einstein. |
| **Drive coach** | The drive team member who watches the whole field and calls strategy during a match. |
| **Driver Station** | The laptop or device and controllers the drive team uses to operate the robot. |
| **E-Stop** | Emergency stop: the button at each driver station that disables the robot for the rest of the match. Used when the robot is unsafe or out of control. |
| **Einstein** | The final playoff round at the [*FIRST*](https://www.firstinspires.org/) Championship, where the division winners play each other. |
| **Elevator** | A mechanism that moves something straight up and down on sliding stages. See [Elevators & Arms](../mechanical/elevators-and-arms.md). |
| **Encoder** | A sensor that measures rotation (how far or fast a motor or wheel has turned). |
| **End effector** | The part of a mechanism that actually touches the game piece (claw, roller, etc.). |
| **Endgame** | The last part of a match, often with special scoring tasks (like climbing). It frequently decides close matches. |
| **Feedforward** | Control that predicts how much power a mechanism needs (for example, to hold an elevator up against gravity) instead of only reacting to error like [PID](../software/pid-control.md). The two are often used together. |
| **Ferrule** | A small metal sleeve crimped onto the end of stranded wire so it clamps cleanly into a terminal. See [Connectors](../electrical/connectors.md). |
| **Field Management System (FMS)** | The system that runs every match: it connects to each robot, starts and stops the periods, and keeps the score. |
| **Field Technical Advisor (FTA)** | The volunteer in charge of the field's technical side. The person to talk to about connection or field problems. |
| **Firmware** | The software built into a device such as a motor controller or sensor. Keep it up to date with the vendor's tool. See [Tuner X & REV Hardware Client](../electrical/motor-tools.md). |
| ***FIRST* Championship** | The season-ending world championship. Teams qualify at regionals. |
| **Foul** | A rule violation during a match. It gives points to the other alliance; serious or repeated ones can bring a yellow or red card. The [game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf) lists them. |
| **Frame perimeter** | The outline of the robot's frame, not counting bumpers. Size limits and extension rules are measured from it. |
| **FRC** | [*FIRST* Robotics Competition](https://www.firstinspires.org/programs/frc/), the program the Lutheran Roboteers compete in. |
| **Free speed** | How fast a motor spins with nothing attached. Real mechanisms run slower because of the load. |
| **Game Manual** | The official rules for the season. Always the final authority. |
| **Game piece** | The object robots pick up and score in that season's game. |
| **Gear ratio / Reduction** | How much a gearbox slows a motor down (and multiplies its torque). |
| **Gearbox** | A set of gears that changes a motor's speed and torque. See also Gear ratio. |
| **Gracious Professionalism** | *FIRST*'s core value: compete fiercely while treating everyone with kindness and respect. See [Team Culture](culture.md). |
| **Gyro** | A sensor that measures which way the robot is facing and how fast it's turning. Ours is the Pigeon 2.0. |
| **Hex shaft** | A shaft with a six-sided cross section, so gears, pulleys and wheels can slide on and turn with it without keys or set screws. |
| **Human player** | The drive team member who handles game pieces off the field, for example feeding them in at a station. See [Drive Team](../drive-team/index.md). |
| **Impact Award** | *FIRST*'s top team award, for a team's long-term impact on its school and community. (Formerly the Chairman's Award.) |
| **Inspection** | The check every robot must pass at an event before playing, to confirm it meets the rules. See the [Inspection Checklist](../electrical/inspection-checklist.md). |
| **Intake** | The mechanism that picks game pieces up off the floor or from a station. See [Intake](../mechanical/intake.md). |
| **Kickoff** | The day in early January when the season's game is revealed. |
| **Kit of Parts (KoP)** | The set of parts and vouchers *FIRST* gives teams at Kickoff to help build the robot. |
| **Limit switch** | A simple switch that tells the code when a mechanism has reached the end of its travel. |
| **Main breaker** | The large breaker between the battery and the rest of the robot. It's also the robot's main on/off switch. |
| **Mentor** | An adult who guides and teaches the team. Students do the work; mentors help them learn how. |
| **Motion profile** | A planned path for a mechanism's speed over time (speed up, cruise, slow down) so it moves smoothly instead of jerking to its target. |
| **Motor controller** | The device between the power distribution and a motor that sets how fast it spins, based on commands from the robot code. Some motors, like the Kraken X60, have it built in. |
| **Odometry** | Tracking the robot's position on the field using sensors. |
| **Onshape** | The web-based CAD program the team uses. See [Onshape CAD Habits](../design/onshape-habits.md). |
| **Pick list** | The ranked list of teams the Strategy crew brings to Alliance Selection, built from [Scouting](../strategy/scouting.md) data. |
| **PID** | A control loop that drives a mechanism to a target. See [PID Control](../software/pid-control.md). |
| **Pit** | The team's work area at a competition. |
| **Playoffs** | The elimination rounds after Alliance Selection. An alliance has to lose twice to be knocked out (double elimination). |
| **Polycarbonate (Polycarb)** | A tough clear plastic that bends without cracking. Used for guards, intake parts and covers. |
| **Pose** | The robot's position on the field plus the direction it's facing. Odometry and AprilTags are used to estimate it. |
| **Power Distribution Hub (PDH)** | The board that takes battery power and splits it into protected circuits for each device, each with its own breaker or fuse. |
| **Practice match** | A match played before qualification matches at an event. It doesn't count toward rankings, so it's a chance to test the robot on the real field. |
| **Prototype** | A quick, rough version of a mechanism built to test an idea before committing to the final design. See [Testing & Test Data](../design/testing.md). |
| **Qualification match** | The matches before the playoffs, with randomly assigned alliance partners. Their results set the rankings. |
| **Question Box** | The area near the field where a drive team member can ask the head referee about a call. See [Match Procedures](../drive-team/match-procedures.md). |
| **Radio** | The device on the robot that connects it to the driver station, through the field at events. |
| **Ranking Points (RP)** | Points earned in qualification matches that decide a team's ranking. Teams earn them for winning and for completing bonus tasks set by the [game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf). |
| **Regional** | A competition event where teams play matches and can qualify for the [*FIRST*](https://www.firstinspires.org/) Championship. We usually attend two per season. |
| **Rivet** | A fastener set with a rivet gun that permanently joins parts, like gussets to tube. Quick and light, but drilled out to remove. |
| **roboRIO** | The robot controller (main computer) used through the 2026 season. It's replaced by Systemcore in 2027. |
| **Robot Signal Light (RSL)** | The orange light every robot must have. It's solid when the robot is on and blinks when the robot is enabled. |
| **Scouting** | Collecting data on other teams' robots to plan strategy and alliance picks. |
| **Shooter** | A mechanism that launches game pieces, usually with fast-spinning wheels. |
| **Stall** | When a motor is powered but can't turn. It draws its highest current and heats up fast, so avoid holding a mechanism stalled. |
| **Swerve** | A drivetrain where each wheel can both spin and steer independently. |
| **Systemcore** | The new robot controller required starting in 2027. See [Systemcore (2027)](../electrical/systemcore-2027.md). |
| **Tank drive** | A drivetrain driven like a tank: left side and right side controlled separately. |
| **TeleOp** | The driver-controlled period of a match. |
| **WPILib** | The official software library for programming FRC robots in Java, C++ or Python. |
| **Yellow card / Red card** | Penalties for serious rule violations. A yellow card is a warning; a second one becomes a red card, which disqualifies the team from that match. |
