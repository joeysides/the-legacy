# CNC Part Design Considerations

1.  General machine tolerances:

    1.  Machine tolerances +/-0.001" plus +/-0.002" per foot. This does not include the following:

        1.  Cutting bit tolerance & wear

        1. Bending of the cutting bit

        1. Router/ collet runout

        1. Movement of the part as it is being cut

    1.  "Z" calibration error (ETS tolerance and spoil board flatness)

    1.  "X" & "Y" Probe tolerance: +/-0.001 (if you are using the probe)

2.  Spoil board tolerances:

    1.  The spoil board should be flattened and the "Z" home set with the table vacuum ON.

    1.  Even after resurfacing (flattening) the spoil board we have measured +/- 0.003" across the surface of the board. If you have pockets that need a tight tolerance you would set the part home/origin to the "top" and put the ETS near the pockets that require tight tolerances when setting "Z" zero.

3.  If possible, make sure there are at least 3-6 holes (0.15" to 0.25") in the part that can be used to hold the part on the spoil board. The center of these holes should be at least 0.2" from any other milled feature (clearance for screw head).

4.  Try not to use pockets where a 0.5" circle will not fit into the pocket.

    1.  This could be reduced to 0.2" circle by using a 1/8" cutter, but is this small pocket worth doing a tool change during the milling process?

5.  Don't forget to account for tolerances when designing features that mate with other parts such as HEX shafts, bearing, etc.

    1.  +0.002" can be a little tight

    1.  +0.003" is normally a nice fit

6.  Don't forget to account for the cutter radius, if you need to fit a sharp corner in a cut out you may need to design in a dog bone cut in the corner (a small cut in the corner to allow for the sharp edge).

7.  Unless you need a tighter fit use 0.201" holes for #10 bolts (Ratchet Rocker's recommendation).

8.  Tube milling tolerance:

    1.  All measurements are taken from the highest point at the end of the tube that is nearest to the Tormach origin (how square the end is depends on the bandsaw tolerances).

    1.  Max offset for the tube X=0 position

        1.  This is how well the tube is aligned with the Tormach "Y" axis. Combination of the fixture tolerance and how the tube bends during the clamping process.

    1.  Max offset of the tube width

        1.  Andymark 1/8" wall tubing tolerances are +/-0.018", their 0.063" wall tubing is +/-0.005". We can make a manual adjustment for the tube width at a given point. However, we cannot compensate for variations of the tube width over its length.

    1.  Any machine, fixture, or tool tolerances

!!! tip ""
    **If any of these are an issue with the design, please consult with the manufacturing team doing the CNC code/milling.**
