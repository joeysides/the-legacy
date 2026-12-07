---
hide:
  - toc
---

# Components

These are the electrical components the Lutheran Roboteers use. **Hover over or tap any part in the picture** to see what it is, what we use it for, more photos and the manufacturer's links. Read a component's documentation before wiring one you haven't used before.

<figure class="rb-explorer" data-w="1954" data-h="1052" markdown>
![The electrical components we use, laid out side by side at the same scale](../assets/images/components/component-scale.webp){ .rb-explorer-img width="1954" height="1052" }
<figcaption>All components shown at the same scale.</figcaption>
</figure>

## All components { #all-components }

<div class="rb-comps" markdown>

<h3 class="rb-comp-cat">Power</h3>

<div class="rb-comp" id="comp-battery" data-cat="Power" data-box="27 23 532 491" markdown>
#### Battery
<p class="rb-comp-maker">MK Battery · ES17-12</p>

**What it is:** A 12 V, 18 amp-hour sealed lead-acid battery, the standard battery for FRC robots.

**What we use it for:** It powers the entire robot. Power runs from the battery through the main breaker to the Power Distribution Hub. See [Batteries](batteries.md) for charging and care.

<div class="rb-comp-imgs" markdown>
![MK ES17-12 battery](../assets/images/components/battery.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://andymark.com/products/mk-es17-12-12v-sla-battery-set-of-2">Product page</a> <a href="https://revrobotics.com/content/docs/ES17-12_User_Guide.pdf">User guide (PDF)</a></p>
</div>

<div class="rb-comp" id="comp-main-breaker" data-cat="Power" data-box="290 847 497 983" markdown>
#### Main breaker
<p class="rb-comp-maker">Eaton Bussmann · 120 A surface-mount breaker</p>

**What it is:** The robot's main on/off switch, and a 120 A circuit breaker that protects everything after it.

**What we use it for:** It sits on the live wire between the battery and the Power Distribution Hub. Pressing the red button turns the robot off; pushing the lever back in turns it on.

<div class="rb-comp-imgs" markdown>
![Main breaker, top view](../assets/images/components/main-breaker-top.webp){ loading=lazy }
![Main breaker, angled view](../assets/images/components/main-breaker-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.andymark.com/products/surface-mount-120a-breaker-by-eaton-bussmann">Product page</a></p>
</div>

<div class="rb-comp" id="comp-pdh" data-cat="Power" data-box="20 510 656 826" markdown>
#### Power Distribution Hub (PDH)
<p class="rb-comp-maker">REV Robotics · REV-11-1850</p>

**What it is:** The robot's power distribution board. It splits the battery's power into separate, protected circuits: high-current channels with auto-resetting breakers for motors, and low-current channels for small devices. It has a built-in voltage display and reports data over CAN.

**What we use it for:** Every powered device on the robot gets its power from a PDH channel (or from a module wired to one). It also ends our CAN bus. Write down which device is on which channel: see the [power port map example](index.md#power-port-map-example).

<div class="rb-comp-imgs" markdown>
![Power Distribution Hub, top view](../assets/images/components/pdh-top.webp){ loading=lazy }
![Power Distribution Hub, angled view](../assets/images/components/pdh-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.revrobotics.com/rev-11-1850/">Product page</a> <a href="https://docs.revrobotics.com/ion-control-system/pdh/overview">Documentation</a> <a href="https://docs.revrobotics.com/ion-control/pdh/specs/rev-ato-auto-resetting-breakers">Breakers</a></p>
</div>

<div class="rb-comp" id="comp-mpm" data-cat="Power" data-box="25 846 268 980" markdown>
#### Mini Power Module (MPM)
<p class="rb-comp-maker">REV Robotics · REV-11-1956</p>

**What it is:** A small power distribution module with six fused outputs (ATM fuses, up to 15 A per channel and 40 A in total). It only splits power; it doesn't regulate it.

**What we use it for:** Adding more low-current circuits when the PDH runs out. It's wired to one of the PDH's high-current channels.

<div class="rb-comp-imgs" markdown>
![Mini Power Module, top view](../assets/images/components/mpm-top.webp){ loading=lazy }
![Mini Power Module, angled view](../assets/images/components/mpm-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.revrobotics.com/rev-11-1956/">Product page</a> <a href="https://docs.revrobotics.com/ion-control/mpm/overview">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-vrm" data-cat="Power" data-box="520 848 679 994" markdown>
#### Voltage Regulator Module (VRM)
<p class="rb-comp-maker">CTR Electronics</p>

**What it is:** A module that turns the battery's changing voltage into steady 12 V and 5 V outputs for small devices.

**What we use it for:** Powering devices that need a steady voltage, such as the Pigeon 2.0 on the 2026 robot. It's powered from a PDH low-current channel.

<div class="rb-comp-imgs" markdown>
![Voltage Regulator Module](../assets/images/components/vrm.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://docs.wpilib.org/en/stable/docs/controls-overviews/control-system-hardware.html">WPILib overview</a></p>
</div>

<div class="rb-comp" id="comp-rpm" data-cat="Power" data-box="552 236 642 476" markdown>
#### Radio Power Module (RPM)
<p class="rb-comp-maker">REV Robotics · REV-11-1856</p>

**What it is:** A module that powers the robot radio through its Ethernet cable (Power over Ethernet) while passing data between the robot controller and the radio.

**What we use it for:** Powering the radio without a loose barrel plug. **Check before using it:** REV's documentation says that as of the 2026 season the RPM is only legal with the older OM5P radios, not the VH-109. Confirm in the current game manual.

<div class="rb-comp-imgs" markdown>
![Radio Power Module](../assets/images/components/rpm.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.revrobotics.com/rev-11-1856/">Product page</a> <a href="https://docs.revrobotics.com/ion-control/rpm/overview">Documentation</a></p>
</div>


<h3 class="rb-comp-cat">Communications</h3>

<div class="rb-comp" id="comp-radio" data-cat="Communications" data-box="558 40 888 192" markdown>
#### VH-109 radio
<p class="rb-comp-maker">Vivid-Hosting · VH-109</p>

**What it is:** The robot radio: the wireless link between the robot and the driver station.

**What we use it for:** Every match. The robot controller and the Limelight connect to it by Ethernet.

<div class="rb-comp-imgs" markdown>
![VH-109 radio](../assets/images/components/vh-109.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://wcproducts.com/products/frc-radio">Product page</a> <a href="https://frc-radio.vivid-hosting.net/">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-rsl" data-cat="Communications" data-box="715 273 842 400" markdown>
#### Robot Signal Light (RSL)
<p class="rb-comp-maker">Allen-Bradley · 855PB-B12ME522</p>

**What it is:** The required orange light that shows whether the robot is on and whether it's enabled.

**What we use it for:** Every robot needs one, wired to the robot controller's RSL port. Ours is the Allen-Bradley model, one of the two legal RSLs (the other is AndyMark's am-3583). Use the Allen-Bradley lights we have until the team decides to switch.

<div class="rb-comp-imgs" markdown>
![Robot Signal Light](../assets/images/components/rsl.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://docs.wpilib.org/en/stable/docs/controls-overviews/control-system-hardware.html">WPILib overview</a></p>
</div>


<h3 class="rb-comp-cat">Robot controllers</h3>

<div class="rb-comp" id="comp-roborio" data-cat="Robot controllers" data-box="926 51 1337 453" markdown>
#### roboRIO 2.0
<p class="rb-comp-maker">NI · roboRIO 2.0</p>

**What it is:** The robot controller used in FRC through the 2026 season. It runs the team's code and talks to the motor controllers and sensors.

**What we use it for:** The brain of the 2026 robot. It starts our CAN bus. For 2027, Systemcore replaces it.

<div class="rb-comp-imgs" markdown>
![roboRIO 2.0, top view](../assets/images/components/roborio-top.webp){ loading=lazy }
![roboRIO 2.0, angled view](../assets/images/components/roborio-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://ni.com/docs/en-US/bundle/roborio-20-umanual/page/umanual.html">User manual</a> <a href="https://ni.com/docs/en-US/bundle/roborio-20-specs/page/specs.html">Specifications</a></p>
</div>

<div class="rb-comp" id="comp-systemcore" data-cat="Robot controllers" data-box="1374 58 1754 259" markdown>
#### Systemcore
<p class="rb-comp-maker">Limelight · Systemcore</p>

**What it is:** The new FRC robot controller, built on a Raspberry Pi Compute Module 5. FIRST requires it in place of the roboRIO starting in 2027.

**What we use it for:** The brain of the 2027 robot. Code for it uses the 2027 version of WPILib.

<div class="rb-comp-imgs" markdown>
![Systemcore, top view](../assets/images/components/systemcore-top.webp){ loading=lazy }
![Systemcore, angled view](../assets/images/components/systemcore-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-introduction.html">WPILib introduction</a> <a href="https://www.firstinspires.org/community-blog/2026-systemcore-pricing-and-availability">FIRST announcement</a></p>
</div>


<h3 class="rb-comp-cat">Sensors</h3>

<div class="rb-comp" id="comp-limelight" data-cat="Sensors" data-box="1375 292 1600 428" markdown>
#### Limelight 4
<p class="rb-comp-maker">Limelight · Limelight 4</p>

**What it is:** A smart camera that does the vision processing itself, such as finding AprilTags to work out where the robot is on the field.

**What we use it for:** Vision. It connects to the radio by Ethernet and gets power from a PDH low-current channel (never the VRM).

<div class="rb-comp-imgs" markdown>
![Limelight 4, top view](../assets/images/components/limelight-top.webp){ loading=lazy }
![Limelight 4, angled view](../assets/images/components/limelight-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-4">Getting started</a></p>
</div>

<div class="rb-comp" id="comp-pigeon" data-cat="Sensors" data-box="1620 299 1748 432" markdown>
#### Pigeon 2.0
<p class="rb-comp-maker">CTR Electronics · Pigeon 2.0</p>

**What it is:** An IMU (gyro and accelerometer) that reports which way the robot is facing, over CAN.

**What we use it for:** Field-oriented swerve driving and autonomous paths. After its mounting spot is final, run a mount calibration in Phoenix Tuner X.

<div class="rb-comp-imgs" markdown>
![Pigeon 2.0](../assets/images/components/pigeon.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://store.ctr-electronics.com/pigeon-2/">Product page</a> <a href="https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/index.html">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-navx" data-cat="Sensors" data-box="1124 516 1343 677" markdown>
#### navX
<p class="rb-comp-maker">Studica (Kauai Labs) · navX-MXP</p>

**What it is:** An IMU that plugs straight onto the roboRIO's expansion (MXP) port. The current version is the navX2-MXP.

**What we use it for:** Knowing which way the robot is facing, on roboRIO robots. The Pigeon 2.0 does the same job over CAN.

<div class="rb-comp-imgs" markdown>
![navX board](../assets/images/components/navx.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.studica.com/nav2-mxp-robotics-navigation-sensor">Product page</a> <a href="https://www.studica.com/images/uploaded/Resources/SR-navx2-mxp_robotics_navigation_sensor_user_guide-9.pdf">User guide (PDF)</a></p>
</div>

<div class="rb-comp" id="comp-cancoder" data-cat="Sensors" data-box="1008 515 1084 595" markdown>
#### CANcoder
<p class="rb-comp-maker">CTR Electronics · CANcoder</p>

**What it is:** An absolute magnetic encoder that reports a shaft's angle over CAN.

**What we use it for:** Measuring each swerve module's angle.

<div class="rb-comp-imgs" markdown>
![CANcoder, top view](../assets/images/components/cancoder-top.webp){ loading=lazy }
![CANcoder, angled view](../assets/images/components/cancoder-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://store.ctr-electronics.com/cancoder">Product page</a> <a href="https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/index.html">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-wcp-through-bore" data-cat="Sensors" data-box="740 520 813 686" markdown>
#### WCP ThroughBore Encoder
<p class="rb-comp-maker">WestCoast Products and CTR Electronics · WCP-1655</p>

**What it is:** A CANcoder in a compact case with a 1/2" hex bore, so it slides right onto a hex shaft. It connects with a 6-pin Molex SL connector that carries power and CAN in and out.

**What we use it for:** Measuring a hex shaft's angle over CAN without a separate magnet mount. See [Connectors](connectors.md) about Molex SL.

<div class="rb-comp-imgs" markdown>
![WCP ThroughBore Encoder](../assets/images/components/wcp-through-bore.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://store.ctr-electronics.com/products/wcp-throughbore-encoder">Product page</a> <a href="https://docs.wcproducts.com/welcome/electronics/wcp-throughbore-by-cancoder-1-2-hex/">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-rev-through-bore" data-cat="Sensors" data-box="828 517 967 679" markdown>
#### REV Through Bore Encoder
<p class="rb-comp-maker">REV Robotics · REV-11-1271</p>

**What it is:** An encoder with a 1/2" hex through bore that measures both relative (quadrature) and absolute position. It connects by cable, not CAN.

**What we use it for:** Measuring a shaft's rotation directly, for example on an arm, wired to a SPARK MAX or the robot controller.

<div class="rb-comp-imgs" markdown>
![REV Through Bore Encoder](../assets/images/components/rev-through-bore.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.revrobotics.com/rev-11-1271/">Product page</a> <a href="https://docs.revrobotics.com/rev-crossover-products/sensors/tbe">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-thrifty-encoder" data-cat="Sensors" data-box="974 607 1037 677" markdown>
#### Thrifty Absolute Magnetic Encoder
<p class="rb-comp-maker">The Thrifty Bot</p>

**What it is:** A low-cost absolute encoder that reads the angle of a magnet on the shaft. It connects with a 3-wire PWM-style cable.

**What we use it for:** Absolute position sensing when a CAN encoder isn't needed.

<div class="rb-comp-imgs" markdown>
![Thrifty Absolute Magnetic Encoder](../assets/images/components/thrifty-encoder.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://docs.thethriftybot.com/absolute-encoder">Documentation</a></p>
</div>


<h3 class="rb-comp-cat">Motors and motor controllers</h3>

<div class="rb-comp" id="comp-kraken-x60" data-cat="Motors and motor controllers" data-box="1521 668 1691 982" markdown>
#### Kraken X60
<p class="rb-comp-maker">WestCoast Products · Kraken X60 powered by Talon FX</p>

**What it is:** A brushless motor with a CTR Electronics Talon FX controller built into its back, so it needs no separate motor controller.

**What we use it for:** The 2026 robot's motors. We add a PowerPole adapter board (second photo) to connect power and CAN.

<div class="rb-comp-imgs" markdown>
![Kraken X60 motor](../assets/images/components/kraken-x60.webp){ loading=lazy }
![Kraken X60 PowerPole adapter board](../assets/images/components/kraken-x60-powerpole.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://wcproducts.com/products/kraken">Product page</a> <a href="https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-+-talonfx/overview-and-features">Documentation</a> <a href="https://docs.wcproducts.com/welcome/electronics/kraken-x60/accessories/powerpole-adapter-board">Adapter board</a></p>
</div>

<div class="rb-comp" id="comp-kraken-x44" data-cat="Motors and motor controllers" data-box="1430 524 1555 839" markdown>
#### Kraken X44
<p class="rb-comp-maker">WestCoast Products · Kraken X44 powered by Talon FX</p>

**What it is:** A smaller, lighter Kraken with a narrower body and the same built-in Talon FX controller.

**What we use it for:** Mechanisms where size and weight matter more than full Kraken X60 power, such as intakes and shooters. It also takes a PowerPole adapter board (second photo).

<div class="rb-comp-imgs" markdown>
![Kraken X44 motor](../assets/images/components/kraken-x44.webp){ loading=lazy }
![Kraken X44 PowerPole adapter board](../assets/images/components/kraken-x44-powerpole.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://wcproducts.com/products/kraken">Product page</a> <a href="https://docs.wcproducts.com/welcome/electronics/kraken-x44">Documentation</a> <a href="https://docs.wcproducts.com/welcome/frc-build-system/electronics-and-pneumatics/brushless-motors">Adapter boards</a></p>
</div>

<div class="rb-comp" id="comp-falcon-500" data-cat="Motors and motor controllers" data-box="1290 672 1459 1025" markdown>
#### Falcon 500
<p class="rb-comp-maker">VEX Robotics and CTR Electronics · Falcon 500 powered by Talon FX</p>

**What it is:** An older brushless motor with a built-in Talon FX controller, the first of its kind in FRC.

**What we use it for:** Mechanisms on older robots. It uses the same Phoenix software as the Krakens.

<div class="rb-comp-imgs" markdown>
![Falcon 500 motor](../assets/images/components/falcon-500.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://store.ctr-electronics.com/falcon-500-powered-by-talon-fx">Product page</a> <a href="https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-neo" data-cat="Motors and motor controllers" data-box="1636 573 1827 837" markdown>
#### NEO
<p class="rb-comp-maker">REV Robotics · NEO V1.0 and V1.1 (REV-21-1650)</p>

**What it is:** A brushless motor. It has no controller inside, so it needs a brushless motor controller such as the SPARK MAX. V1.0 and V1.1 differ only in the outside of the housing.

**What we use it for:** Mechanisms, driven by a SPARK MAX or Talon FXS.

<div class="rb-comp-imgs" markdown>
![NEO brushless motor](../assets/images/components/neo.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.revrobotics.com/rev-21-1650/">Product page</a> <a href="https://docs.revrobotics.com/brushless/neo/v1.1">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-neo-550" data-cat="Motors and motor controllers" data-box="1800 749 1922 908" markdown>
#### NEO 550
<p class="rb-comp-maker">REV Robotics · REV-21-1651</p>

**What it is:** A small brushless motor for light mechanisms such as intakes. Like the NEO, it needs a brushless motor controller.

**What we use it for:** Small, light mechanisms. Set a current limit before running it: REV warns it can be damaged without one.

<div class="rb-comp-imgs" markdown>
![NEO 550 brushless motor](../assets/images/components/neo-550.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.revrobotics.com/rev-21-1651/">Product page</a> <a href="https://docs.revrobotics.com/brushless/neo/550">Documentation</a></p>
</div>

<div class="rb-comp" id="comp-spark-max" data-cat="Motors and motor controllers" data-box="748 728 1227 827" markdown>
#### SPARK MAX
<p class="rb-comp-maker">REV Robotics · REV-11-2158</p>

**What it is:** A motor controller for brushed and brushless motors, controlled over CAN, PWM or USB.

**What we use it for:** Running REV motors such as the NEO and NEO 550.

<div class="rb-comp-imgs" markdown>
![SPARK MAX motor controller](../assets/images/components/spark-max.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://www.revrobotics.com/rev-11-2158/">Product page</a> <a href="https://docs.revrobotics.com/brushless/spark-max/gs">Getting started</a></p>
</div>

<div class="rb-comp" id="comp-talon-fxs" data-cat="Motors and motor controllers" data-box="789 871 1110 976" markdown>
#### Talon FXS
<p class="rb-comp-maker">CTR Electronics · Talon FXS</p>

**What it is:** A standalone motor controller from CTR Electronics. It runs CTR's Minion motor and many other brushless and brushed motors, including the NEO and NEO 550, using the same Phoenix 6 software as our Krakens.

**What we use it for:** Running motors that don't have a controller built in.

<div class="rb-comp-imgs" markdown>
![Talon FXS, top view](../assets/images/components/talon-fxs-top.webp){ loading=lazy }
![Talon FXS, angled view](../assets/images/components/talon-fxs-angle.webp){ loading=lazy }
</div>

<p class="rb-comp-links"><a href="https://store.ctr-electronics.com/products/talon-fxs">Product page</a> <a href="https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfxs/index.html">Documentation</a></p>
</div>


</div>

## Breakers and fuses

Always use the breaker or fuse size the manufacturer recommends in the device's documentation, within the limits set by the [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf). The table lists the sizes for the devices we use most. If a device's documentation calls for something different, follow the documentation and update this table.

| Device | Breaker / fuse |
|---|---|
| Kraken motors | 40 A |
| roboRIO | 10 A |
| Radio | 10 A |
| VRM | 10 A |
| Limelight | 10 A |
| CANcoders | 10 A |
| Pigeon 2.0 | Powered from the VRM's 12 V, 2 A output (no PDH channel of its own) |

## Breaker and fuse colors

Breakers and fuses are color-coded by amp rating, so you can check a channel at a glance. Always confirm with the number printed on top: some brands use their own colors.

**ATO auto-resetting breakers** (the large slots on the PDH):

| Rating | REV | The Thrifty Bot |
|---|---|---|
| 10 A | <span class="rb-swatch" style="--c: #E53935"></span> Red | <span class="rb-swatch" style="--c: #A6B34E"></span> Lime |
| 20 A | <span class="rb-swatch" style="--c: #FDD835"></span> Yellow | <span class="rb-swatch" style="--c: #A4A7AA"></span> Silver |
| 30 A | <span class="rb-swatch" style="--c: #43A047"></span> Green | <span class="rb-swatch" style="--c: #4F9D69"></span> Green |
| 40 A | <span class="rb-swatch" style="--c: #FB8C00"></span> Orange | <span class="rb-swatch" style="--c: #2E2E2E"></span> Black |

The two brands only agree on 30 A, so don't go by color alone when a robot has both: a REV 20 A (yellow) and a Thrifty Bot 10 A (lime) can look alike in a dim pit.

**Small blade fuses** (ATM "mini" fuses in the PDH's low-current slots, and full-size ATO fuses) use a color code shared across manufacturers:

| Rating | Color |
|---|---|
| 5 A | <span class="rb-swatch" style="--c: #D2B48C"></span> Tan |
| 7.5 A | <span class="rb-swatch" style="--c: #8D5524"></span> Brown |
| 10 A | <span class="rb-swatch" style="--c: #E53935"></span> Red |
| 15 A | <span class="rb-swatch" style="--c: #1E88E5"></span> Blue |
| 20 A | <span class="rb-swatch" style="--c: #FDD835"></span> Yellow |

The PDH's low-current slots take fuses of 15 A or less. A 20 A fuse is only allowed in one slot, and only when it powers a Pneumatic Hub. Check the [current game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf) each season.
