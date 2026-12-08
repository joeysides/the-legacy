# Using the Tube Milling Fixture

1.  Clamp a 1-2-3 block in the tube milling fixture near the (Tormach) machine's origin so that the block height matches the tube height.

2.  Set Y=0 by probing the end of the block the tube will contact.

3.  Clamp the tube to be milled in the fixture using **TBD** in-pounds of torque on each clamp.

4.  Use the probe to set X=0 in about the middle of the area you plan to be milling.

5.  Use the probe to measure the offset from X=0 at a couple of points in the area you plan to mill.

    1.  This variation will affect how well the holes you cut are centered.

6.  Measure the width of the tube near the top edge in a couple places near where you plan to cut.

    1.  If the values vary widely find a different piece of tube.

    1.  If the tube is oversize add half of the value "(nominal -- measured) / 2" to WCS 54 "X" value, if the tube is undersized subtract half of the value from WCS 54 "X" value.

    1.  Note some of Andymark's tubes can be +/-0.018".

<figure markdown>
![PathPilot "Offsets" / "Work" screen with the G54 X value highlighted](../../assets/images/cnc/tube-1.webp){ loading=lazy }
<figcaption>G54 "X" value on the "Offsets" / "Work" screen</figcaption>
</figure>

7.  How well the holes are centered will be affected by:

    1.  Max offset for the tube X=0 position

    1.  Max offset for the tube width

    1.  Any machine, fixture, or tool tolerances

!!! todo "Needs team input"
    The clamp torque in step 3 is still **TBD** in the team's documentation. Add it once the machining mentor sets it.
