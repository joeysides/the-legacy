# Connectors

Most electrical failures happen at a connection, not in the middle of a wire. Use the right connector for the job, assemble it with the right [tool](tools.md), and **tug-test every connection** you make.

The [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf) is the authority on which connectors and wire gauges are allowed where.

## Connectors we use

| | Connector | Used for | Tips |
|---|---|---|---|
| ![Anderson SB50 connector](../assets/images/electrical/conn-anderson-sb.jpg){ .rb-thumb loading=lazy } | **Anderson SB** | The standard battery connector (the SB50 between the battery and the robot) | Carries the robot's full current, so check it every match: fully seated, no damage, no discoloration. Crimp the contacts with the **large crimper**, the one used only for battery terminals. |
| ![Anderson Powerpole connector](../assets/images/electrical/conn-powerpole.jpg){ .rb-thumb loading=lazy } | **Anderson Powerpole** | Our go-to for larger wires: power to motors, motor controllers and other mid-current connections | Crimp the contact with the ratcheting crimper, then push it into the housing until it clicks; this can take some force. Assemble every pair the same way so all connectors on the robot mate. We have locks to keep pairs from pulling apart. |
| ![WAGO lever-lock connector](../assets/images/electrical/conn-wago.jpg){ .rb-thumb loading=lazy } | **WAGO lever-lock** | Our go-to for joining small wires quickly, without soldering | Strip to the length marked on the side, **don't twist the strands**, open the lever, insert the wire fully and close the lever. Tug-test. Bare wire only: **never put a ferrule in a WAGO**. |
| ![Ferrule](../assets/images/electrical/conn-ferrule.jpg){ .rb-thumb loading=lazy } | **Ferrule** | Ends of stranded wires going into Weidmuller terminals | Keeps strands from fraying and makes the wire easier to plug and unplug. Crimp with the circular ferrule crimper. Bare stripped wire also works in Weidmuller terminals, but ferrules are preferred. |
| ![Molex SL connector](../assets/images/electrical/conn-molex-sl.jpg){ .rb-thumb loading=lazy } | **Molex SL** | Small latching connectors for low-current signal wiring | **Avoid for now:** we don't have the right crimper for Molex SL pins. The ratcheting crimper only sort of works, so don't rely on it. |
| ![RJ45 connector](../assets/images/electrical/conn-rj45.jpg){ .rb-thumb loading=lazy } | **RJ45** | Ethernet, such as the radio-to-roboRIO connection | Crimp with the RJ45 crimper and keep the wire order consistent on both ends. Strain-relieve the cable so a tug can't unplug it mid-match. |

Which connector goes where, and how that changes for competition, is on [Wiring → Making connections](wiring.md#making-connections).

!!! todo "Needs team input"
    FIRST's 2027 Kickoff Kit includes **Molex SL cables and parts** for Systemcore ([FIRST's announcement](https://www.firstinspires.org/community-blog/2026-systemcore-pricing-and-availability)). Decide whether the team will get the proper Molex SL crimper, then update the Molex SL row.

## Good habits

- **Tug-test** every crimp and every terminal before it goes on the robot.
- **Keep spare connectors, contacts and ferrules** in the pit kit.
- **Re-make a connection that looks or feels wrong** rather than hoping it holds.
