# Touch Probe

You can use the probe to set the part origin/home position or to measure features. Note make sure the Tool "T" is set to 99 when using the probe.

1.  To set the X or Y origin/home use one of the **SET WORK ORIGIN** from the screen below.

2.  You can then measure the distance from the origin/home by using the **FIND??** function.

<figure markdown>
![PathPilot "X / Y / Z Probe" screen with the Set Work Origin and Find buttons highlighted](../../assets/images/cnc/probe-1.webp){ loading=lazy }
<figcaption>"Probe / ETS" screen, "X / Y / Z Probe" tab</figcaption>
</figure>

3.  You can use one of these functions to find the center of a feature.

<figure markdown>
![PathPilot "Rect / Circ" probe screen with the Find Center functions highlighted](../../assets/images/cnc/probe-2.webp){ loading=lazy }
<figcaption>"Rect / Circ" tab</figcaption>
</figure>

4.  To use any of the probe's "Height" or "Z" axis function the probe need to be calibrated each time it is put in the machine.

## Checking concentricity

1.  Use the touch probe to set the origin to one side of a 1-2-3 block. Without moving the X or Y axis or the 1-2-3 block rotate the probe/spindle 90 degrees and measure the distance to the same point on the side of the block.

2.  Repeat this process 3 more times (you should have 4 values, one for each side).

3.  All the values should be within a 0.002" range.

## Checking Effective Tip Diameter

1.  Align a 1-2-3 block on the table with the machine's X/Y axis.

2.  Use the procedure above to measure the width of the block. The value should be within +/-0.001" of the actual value (the blocks are manufactured to be exactly 1" by 2" by 3")

## Adjusting concentricity

1.  To adjust the concentricity loosening the set screw (no more than ¼ turn) on one side then tighten the set screw on the opposite side.

2.  Perform the concentricity check.

3.  Repeat steps 1 & 2 until concentricity check passes.

4.  **NOTE this can be a time-consuming process!!!**

## Setting Effective Tip Diameter

1.  Jog the probe tip so that it is just below the surface of one of the larger holes in a 1-2-3 block.

2.  On the "Probe/ETS / Probe Setup" screen set the "Ring Gauge Dia:" to 0.3590", then press the "Move & Set Tip Diameter" button.

3.  The screen should then show the "Effective Tip Dia:", it should be about 0.079".

4.  Repeat the Effective Tip Diameter test. If it doesn't manually adjust the "Effective Tip Dia:" and repeat the Effective Tip Diameter test.

<figure markdown>
![PathPilot "Probe Setup" screen with the Effective Tip Diameter section highlighted](../../assets/images/cnc/probe-3.webp){ loading=lazy }
<figcaption>"Probe Setup" tab</figcaption>
</figure>
