---
printable: true
---

# Wiring

Most "mechanical" failures at competitions are actually electrical: a loose connector, a pinched wire or a brownout. Clean wiring prevents them.

## Rules

- **Disconnect the battery** before working on wiring.
- **Follow the [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf)** for required wire gauges, colors, breakers and fuses. These rules are strict and inspected.
- **Red = live (positive), black = ground (negative)**, everywhere.
- **Strain-relieve every connection.** Zip-tie wires so a tug pulls on the tie, not the connector.
- **Secure connectors** that can wiggle loose (use latching connectors or tape/zip-tie them).
- **Leave service loops** for wires running to moving mechanisms so they can't snap or get pinched.
- **Label wires** at both ends with what they connect to.

## Wiring diagram

WPILib keeps an up-to-date diagram of how every part of the control system is wired, for both power and CAN ([Introduction to FRC Robot Wiring](https://docs.wpilib.org/en/stable/docs/zero-to-robot/step-1/basic-robot-wiring.html)). The sections below show it again with the part they're talking about highlighted. We don't use **pneumatics** or **PWM** devices, so those areas are grayed out. Select any diagram to see it full size.

<figure class="rb-diagram" markdown>
[![WPILib wiring diagram for the REV control system, with the pneumatics and PWM areas grayed out](../assets/images/electrical/wiring-diagram.jpg){ loading=lazy }](../assets/images/electrical/wiring-diagram.jpg)
<figcaption>Diagram: FRC Team 3161 and Stefen Acepcion, from the WPILib documentation (CC BY 4.0). Grayed-out areas and highlights on this page added by the Lutheran Roboteers.</figcaption>
</figure>

## Power and signal

Almost every device on our robot has two connections: **power** and **signal**. We avoid analog parts, so signal almost always means CAN.

### Power

- All power comes from **one 12 V battery**, through the **main breaker**, to the **Power Distribution Hub (PDH)**. The main breaker goes on the **live (red) wire, never the ground**.
- Each device gets **its own circuit** from the PDH, with its own breaker or fuse (sizes are on [Components](components.md#breakers-and-fuses)).
- Every circuit has two wires: **live (red)** carries current to the device and **ground (black)** returns it. **Keep the colors right:** swapping live and ground (reversed polarity) often damages the device.
- **Wire size depends on the breaker or fuse:** see [Wire sizes and colors](#wire-sizes-and-colors).

<figure class="rb-diagram" markdown>
[![Wiring diagram with the main power and Power Distribution Hub highlighted](../assets/images/electrical/wiring-power.jpg){ loading=lazy }](../assets/images/electrical/wiring-power.jpg)
<figcaption>Main power (battery and 120 A main breaker) feeding the Power Distribution Hub, which sends a separate circuit to each device.</figcaption>
</figure>

### Signal: the CAN bus

- Every CAN device is connected in **one chain, called the CAN bus**. Commands travel along it to the devices, and the devices send data back.
- CAN wires are a **green and yellow twisted pair, 22 AWG**. Keep green to green and yellow to yellow.
- The bus **starts at the roboRIO** and **ends at the PDH**, passing through each device on the way. (It can run the other direction, but start at the roboRIO.) Both ends must be terminated; the roboRIO and the PDH handle this.
- We use **one CAN bus** on a CAN 2.0 network, wired as a daisy chain. With secure connections, a daisy chain is reliable.
- **For the future:** some teams add a faster CAN FD bus with CTR Electronics' [CANivore](https://v6.docs.ctr-electronics.com/en/stable/docs/canivore/canivore-intro.html), and Systemcore (required for 2027) supports multiple CAN buses.

<figure class="rb-diagram" markdown>
[![Wiring diagram with the CAN bus highlighted](../assets/images/electrical/wiring-can.jpg){ loading=lazy }](../assets/images/electrical/wiring-can.jpg)
<figcaption>The CAN bus (green and yellow) starts at the roboRIO, passes through each CAN device and ends at the PDH.</figcaption>
</figure>

### PWM

Some older devices use a white PWM signal wire. We don't use PWM devices, so you won't see these on our competition robots.

## Wire sizes and colors

The game manual sets a **minimum wire size for each breaker size**, and inspectors check it. Thicker wire is always allowed. (Lower AWG numbers mean thicker wire.)

| Circuit | Minimum wire (2026 rules) | What we use |
|---|---|---|
| Battery → main breaker → PDH | 6 AWG | 6 AWG |
| 40 A breaker | 12 AWG | 12 AWG (Kraken leads are 10 AWG) |
| 30 A breaker | 14 AWG | 12 AWG |
| 20 A breaker | 18 AWG | 18 AWG |
| Smaller breakers and fuses | See the manual's wire size table | 18 AWG, or 22 AWG for low-power devices where the table allows it |
| CAN | Not a power circuit | 22 AWG yellow and green twisted pair |

**Colors** (power wires; wire that comes attached to a device by its manufacturer is exempt):

| Wire | Allowed colors | What we use |
|---|---|---|
| Positive (+12 V, +5 V, +24 V) | <span class="rb-swatch" style="--c: #E53935"></span> Red, <span class="rb-swatch" style="--c: #FDD835"></span> yellow, <span class="rb-swatch" style="--c: #FFFFFF"></span> white, <span class="rb-swatch" style="--c: #8D5524"></span> brown, or black with a stripe | Red |
| Negative (ground) | <span class="rb-swatch" style="--c: #111111"></span> Black or <span class="rb-swatch" style="--c: #1E88E5"></span> blue | Black |
| CAN-High / CAN-Low | (signal wire) | <span class="rb-swatch" style="--c: #FDD835"></span> Yellow / <span class="rb-swatch" style="--c: #43A047"></span> green |

All wire must be **copper or copper-clad aluminum** (signal wire excepted). These are the 2026 rules: check the [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf) each season.

## Notes for our robot

- **Limelight:** plug it into a **low-current PDH channel**, or a high-current channel if none is free. **Never power it from the VRM.**
- **VRM:** plug it into a **low-current PDH channel**.
- **Pigeon 2.0:** can be powered from the VRM.
- **RSL:** it has three terminals, **La, N (ground) and Lb**. Jumper **La and Lb together** with a short wire so both lamps light at the same time.

<div class="rb-figs rb-figs--full" markdown>
<figure markdown>
[![PDH low-current channels highlighted](../assets/images/electrical/wiring-low-current.jpg){ loading=lazy }](../assets/images/electrical/wiring-low-current.jpg)
<figcaption>The PDH's low-current channels (20–23): use these for the Limelight and VRM.</figcaption>
</figure>
<figure markdown>
[![Robot Signal Light and roboRIO RSL port highlighted](../assets/images/electrical/wiring-rsl.jpg){ loading=lazy }](../assets/images/electrical/wiring-rsl.jpg)
<figcaption>The Robot Signal Light and the roboRIO port that powers it.</figcaption>
</figure>
</div>


## Making connections

- **If a port needs a specific connector, use it** (an Ethernet port takes an RJ45 connector).
- **Lever-lock terminals (WAGO):** bare stripped wire, no ferrule.
- **Screw or push-in terminals (Weidmuller):** use [ferrules](connectors.md) when you can.
- **Kraken motors:** use the terminals that come on their leads.

**During build season and the off-season,** join wires with **WAGO connectors** so they're easy to change.

**For competition,** cut wires to length or solder them, so each circuit is **one continuous piece of copper** with as few connection points as possible. **Hot-glue Weidmuller connectors** so they can't work loose.

### Labeling

- **Label both ends of every wire** with what it connects to, for example "PDH 4 / Elevator left."
- **Label every CAN device with its CAN ID** and every PDH channel with its device, matching the [power port map](index.md#power-port-map-example).
- Use labels that won't smear or fall off (printed wire labels or heat-shrink labels), and **update them** whenever something moves.

!!! tip "Soldering"
    Before you solder robot wiring, read Adafruit's guide to [common soldering problems](https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems) so you can spot a bad joint.

## Cable management

Wires cut to the right length and kept tidy are much less likely to get snagged or pulled loose in a match, and they're easier to trace when something needs fixing.

Moving mechanisms are the hard part. On an arm, securing the wires well may be enough. When a device moves **closer to and farther from** its power source, like on an elevator, the wiring has to stay contained when the mechanism is retracted and still reach when it's fully extended. These are the main ways to manage it.

### Wire chain

Hollow, segmented links that carry wires inside and bend while staying rigid. Most chain bends in only one direction; two-way chain exists, but most commercial versions can't bend tightly, so teams often 3D print their own. **Our 2025 elevator used wire chain, split into two sections**, and our CNC router uses it to carry wires to its toolhead. Chain is a favorite because it's simple, reliable and durable.

<div class="rb-figs" markdown>
<figure markdown>
![Wire chain running up an elevator](../assets/images/electrical/cm-wire-chain-elevator.jpg){ loading=lazy }
<figcaption>Our wire chain on an elevator</figcaption>
</figure>
<figure markdown>
![Our robot at a competition](../assets/images/electrical/cm-wire-chain-robot.jpg){ loading=lazy }
<figcaption>Our robot at a competition, with wire chain on the elevator</figcaption>
</figure>
<figure markdown>
![Igus chain that bends in two directions](../assets/images/electrical/cm-wire-chain-igus.jpg){ loading=lazy }
<figcaption>Two-way wire chain. Image: igus</figcaption>
</figure>
</div>

### Linear slider

The wires double back around a spring-loaded slider, so they're controlled at **one point** instead of along their whole length. The wires are often bundled with sleeve, loom or even chain. **Constant force springs** are the usual choice because they pull with the same force however far the mechanism extends; tension springs can work too.

<div class="rb-figs" markdown>
<figure markdown>
![Linear slider carrying wires](../assets/images/electrical/cm-linear-slider.jpg){ loading=lazy }
<figcaption>Linear slider. Photo: FRC Team 254</figcaption>
</figure>
</div>

### Split loom and cable sleeve

Turns a bundle of wires into one larger cable. Split loom can go **over wires that are already plugged in** at both ends.

- **Rigid corrugated loom** protects wires well but catches on edges.
- **Braided sleeve** is more flexible and slides more easily, but wears out faster. Some braided sleeve has no split, so the wires must be pushed through it.

<div class="rb-figs" markdown>
<figure markdown>
![Corrugated split loom](../assets/images/electrical/cm-split-loom.jpg){ loading=lazy }
<figcaption>Corrugated split loom</figcaption>
</figure>
<figure markdown>
![Braided cable sleeve](../assets/images/electrical/cm-cable-sleeve.jpg){ loading=lazy }
<figcaption>Braided cable sleeve</figcaption>
</figure>
</div>

### Spiral wrap

Bundles wires like sleeve, but leaves them exposed enough to work on. Wires can also leave the bundle at any point without cutting the wrap into sections.

<div class="rb-figs" markdown>
<figure markdown>
![Spiral wrap around wires](../assets/images/electrical/cm-spiral-wrap.jpg){ loading=lazy }
<figcaption>Spiral wrap</figcaption>
</figure>
<figure markdown>
![Spiral wrap on a robot](../assets/images/electrical/cm-spiral-wrap-robot.jpg){ loading=lazy }
<figcaption>Spiral wrap on a robot. Photo: FRC Team 2386</figcaption>
</figure>
</div>

### Zip ties

One zip tie can hold a lot of wire to the robot. Wrap it around the wires and the part, thread the tail through the head the right way, pull it snug, and cut off the tail. **Cut tails flush, not at an angle**, so no one cuts their hand working on the wiring later.

<div class="rb-figs" markdown>
<figure markdown>
![Zip ties holding a bundle of red wire](../assets/images/electrical/cm-zip-ties.jpg){ loading=lazy }
<figcaption>Zip ties</figcaption>
</figure>
</div>

## Before every match

- [ ] Battery fully charged and securely mounted
- [ ] Battery connector tight and undamaged
- [ ] Tug-test connections on moving mechanisms
- [ ] No wires near gears, chains or pinch points

Something not working? See [Troubleshooting](troubleshooting.md).
