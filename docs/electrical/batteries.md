# Batteries

A weak or damaged battery makes a good robot look broken. Battery care is one of the cheapest ways to win more matches.

!!! danger "Safety"
    Never short the terminals. Don't use or charge a battery that is swollen, cracked, leaking or has damaged leads. **Leave it where you found it** and report it to a mentor right away. Charge only on the team's chargers, in the designated charging area.

## Label every battery

- Give each battery a **number or name** on a label.
- If one battery keeps causing brownouts or weak matches, **retire it from competition use**.

## Charging

- Charge batteries **as soon as they come off the robot**.
- Let a hot battery **cool down** before charging it.
- Check each battery with the **Battery Beak** before a match. A "full" battery that reads low may be worn out.
- Rotate batteries evenly so they wear at the same rate.

## At competition

- Bring **more batteries than you think you need**, plus enough chargers to keep them cycling.
- Put a **fresh battery in before every match**. Never "it's probably fine."
- **Secure the battery in the robot using the intended mounting hardware or straps.** A battery that shifts can unplug itself or damage the robot.
- During match prep, **zip-tie the two halves of the SB50 battery connector together** so they can't pull apart during a match.

## Brownouts

A **brownout** is when the battery voltage drops so low that the robot controller shuts off motor outputs to protect itself and the radio. On the field it looks like the robot **stuttering, stopping for a moment or losing power** right when it's working hardest. It's one of the most common reasons a working robot loses a match.

### Why it happens

Every motor that speeds up or pushes against something pulls a lot of current, and the more current flows, the more the battery's voltage sags. When the voltage falls past a set point, the roboRIO steps in:

| Voltage | What the roboRIO does |
|---|---|
| Below **6.75 V** (roboRIO 2.0 default) | Brownout: motor outputs are disabled until the voltage recovers. The Software crew can change this level in code. |
| Below about **4.5 V** | The roboRIO may black out and reboot, which can cost the rest of the match. |

(The older roboRIO 1.0 browns out at a fixed 6.3 V.) Systemcore replaces the roboRIO in 2027; check the 2027 WPILib documentation for its brownout behavior once it's published.

### How to tell it happened

- The roboRIO's **power light turns amber**.
- On the Driver Station, the **voltage display turns red** and the mode shows **brownout**.
- The Driver Station's **CAN/Power tab** counts **12 V faults**, and the brownout is recorded in the **Driver Station log**. Check the log after any match where the robot "died for a second."

### Preventing brownouts (electrical side)

- **Start every match with a healthy, fully charged battery.** Check it with the Battery Beak and retire batteries that keep sagging (see [Label every battery](#label-every-battery)).
- **Check every high-current connection:** battery lugs, the SB50 connector crimps, the main breaker terminals and the PDH's main power terminals. A loose or poorly crimped connection acts like a weak battery.
- **Use the right wire size** for each circuit (see [Wire sizes and colors](wiring.md#wire-sizes-and-colors)). Thin or extra-long wire wastes voltage.
- **Watch for mechanisms that bind or stall.** A jammed mechanism pulls huge current until something gives.

### Preventing brownouts (software side)

The biggest fix is usually **current limits**, which the Software crew sets in code. They cap how much current each motor can draw, so the motors can't pull the battery down all at once. CTR Electronics recommends starting with **stator current limits** (which cap the motor's own current and also protect against wheel slip and overheating) and adding **supply current limits** only where needed, for example on heavy flywheels. See CTR Electronics' guide to [current limits](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/improving-performance-with-current-limits.html) and WPILib's [brownout guide](https://docs.wpilib.org/en/stable/docs/software/roborio-info/roborio-brownouts.html).

## Storage

- Store batteries in a cool, dry place.
- Don't leave batteries fully drained for long periods; it damages them.
- Follow the battery manufacturer's guidance for off-season storage.
