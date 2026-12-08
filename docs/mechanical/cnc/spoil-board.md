# Spoil Board Maintenance

## How to surface / flatten the spoil board

1.  Install tool #T10 (1.5" diameter)

2.  On the "Offsets / Work" screen line G54 type in:

    1.  X = 0.35

    1.  Y = 2.05

3.  Turn the table vacuum ON

4.  Set Z=0 using the ETS probe on top of the existing spoil board.

5.  Make sure nothing is on the spoil board and at least 5" beyond the end of the spoil board.

6.  On the MDI line type "G0X0Y0Z0.5" enter. The center of the bit should move to a point 0.5" above the corner of the current spoil board closest to the machine origin, if not something is wrong, STOP!

7.  Depending on how much you want to remove from the top of the spoil board run one of the following:

    1.  Spoilboard remove 0.01.nc (use if all you want to do is to remove screw dimples)

    1.  Spoilboard remove 0.02.nc

    1.  Spoilboard remove 0.03.nc

## Note that you don't need to remove all the cut marks in the spoil board, you just need to make it so a part will lay flat on the spoil board.

## Building a New Spoil Board

1.  Install tool #T21 (1/8" diameter 1" cutting length)

2.  On the "Offsets / Work" screen line G54 type in:

    1.  X = 0.35

    1.  Y = 2.05

3.  Align a 2x4 foot sheet of ¾" MDF on top of existing spoil board (make sure the outside edges match the old spoil board edges).

4.  Turn the table vacuum ON

5.  Set Z=0 using the ETS probe on top of the new spoil board.

6.  Make sure nothing is on the spoil board.

7.  On the MDI line type "G0X0Y0Z0.5" enter. The center of the bit should move to a point 0.5" above the corner of the new spoil board closest to the machine origin, if not something is wrong, STOP!

8.  Run the NC program "Spoilboard holes.nc".

9.  Remove the new spoil board, clean the dust off and paint the edges and inside of the larger mounting holes with polyurethane to seal the edges (do NOT paint the 0.25" and 6mm holes).

10. After the paint dries turn the new spoil board upside down and use the procedure above to remove 0.040" from the bottom of the new board.

11. When you are ready to use the new spoil board, remove the bolts for the old board, put the new board on the vacuum table (make sure the gaskets are in place), and bolt the new spoil board to the vacuum table:

    1.  Install the middle bolts first, then the outside bolt

    1.  Use 50mm bolts (black) at the end nearest to the table origin (close to the monitor).

    1.  Either 50mm (black) or 80mm (silver) bolt can be used in the other positions.

    1.  Torque all bolts to 60 in-lbs with a torque wrench.

12. Use the procedure above to remove 0.040" from the top of the new board.
