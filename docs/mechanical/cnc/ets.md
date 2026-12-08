# Electronic Tool Setter (ETS)

## Checking the ETS calibration

1.  **Remove the tool (cutting bit), collet, and collet nut.**

2.  Move the spindle to a flat part of the table. After that do NOT move the X or Y positions.

3.  Put a 1-2-3 block on the table under the spindle.

4.  Use the ETS to set Z=0 to the top of the block ("Offsets" / "Work" screen and click the "Move & Set Work Offset").

5.  Remove the block.

6.  On the MDI line type G0Z0 "enter".

7.  Now slide the block under the spindle, it should just fit.

8.  If it does NOT fit, jog up 0.001". If it still doesn't fit re-calibrate the ETS.

9.  If it does fit, Jog Z down 0.001". The block should NOT fit under the spindle. If it does see re-calibrate the ETS.

## ETS Calibration

1.  **Remove the tool (cutting bit), collet, and collet nut**.

2.  Plug ETS into Accessory 2 port, the "ETS Input"

3.  On the "Probe/ETS / ETS Setup" screen make sure the green indicator turns on when you push of the top of the ETS.

4.  Jog to an open spot on the spoil board (use "STEP" jogging, **NOT** "CONT"):

    1.  Do NOT move "X" or "Y" during this process.

    1.  With Jog set to Step at 0.1" then move Z to about 1.7 inches above the bed.

    1.  Using the 123 Block on the long/skinny side (top of the block should be 2" above the bed) try to slide it under the spindle, it should NOT fit.

    1.  Jog up one step at a time till the block just fits under the spindle (use "PgUp" and "PgDn" to move in the Z direction).

    1.  Then remove the block and step down **once**

    1.  The block should not fit under the spindle

    1.  Set your Jog Steps to 0.01" and repeat steps "c" to "e"

    1.  Set your Jog Steps to 0.001" and repeat steps "c" to "e"

    1.  Set your Jog Steps to 0.0003" and repeat steps "c" to "d"

5.  Push Zero Z (middle section at the bottom of the screen).

6.  Jog Z up till it is about 6 inches above the table (Z on the screen should show about 4 inches)

7.  Put the ETS on top of the 123 Block (**making sure the spindle is directly over the ETS**) and click on the "Probe/ETS / ETS Setup" screen click on "Move & Set ETS Height".

8.  The spindle should move down and touch the top of the ETS, then move up and display the "ETS Height" (it should be the height of the ETS).

9.  This only needs to be done once.
