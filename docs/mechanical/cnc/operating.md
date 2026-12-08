# Operating the Tormach

## How to hold the part

The primary method for holding parts is to screw the material to the spoil board while also using the table vacuum system. When using the table vacuum system allow a 15-20 min cooling cycle every 60-90 min.

1.  Check to make sure the spoil board is flat. If a part was screwed to the spoil board and then removed the screws will leave a dimple that will need to be removed with sandpaper.

2.  Screw the material to the spoil board. Use at least 3-4 flat head screws (#6 flat head screws with a 0.15" to 0.25" holes work well) somewhere outside the part area and make sure the screws do NOT go through the spoil board. It is very important to have a solid connection to the spoil board. In some case you may want to use a screw/washer combination on the side of the material to hold the material down, but this is NOT recommended for holding the position.

3.  If you want to avoid tabs on the outside of the part, you can break the NC program into two parts. Use the first program to drill the holes in the part, then screw the part to the spoil board and run the second NC programs to finish the job.

4.  **NEVER cut a part directly on the vacuum table surface without a spoil board.**

## Operating the Tormach 24R (Basic)

1.  Using Tormach 24R machine

    1.  Turn Main switch ON

    1.  Enable Emergency Stop button (turn the red button a quarter turn so it can pop out)

    1.  Turn Chiller ON (if it isn't already ON)

2.  PathPilot overview (basic operation in described in section 8 of the manual):

    1.  Reset machine ("Blue button" next to the "Emergency Stop" and the blue flashing "Reset" button on the screen)

    1.  "Ref Z", then "Ref X" and "Ref Y" (the spindle should move to the machine home position.

        1.  When complete the screen should show a green dot on X, Y, and Z.

    1.  To jog the machine, use the hand controller next to the monitor (select the axis and speed, then turn the knob). Note you can also use the keyboard by selecting the step size, speed (percentage), and "Jog Cont/Step":

        1.  Use the Right and Left keyboard arrows to move the X axis

        1. Use the Up and Down keyboard arrows to move the Y axis

        1. Use the PgUp and PgDn keys to move the Z axis **(be careful not to drive it into the spoil board)**

        1. Try not to run into anything (use the red "Emergency" stop button if you do).

        <figure markdown>
        ![PathPilot main screen with notes on Cycle Start, Feedhold, Stop, Reset, the overrides, the Reference buttons and the jog controls](../../assets/images/cnc/op-1.webp){ loading=lazy }
        <figcaption>PathPilot main screen</figcaption>
        </figure>

    1.  Set part Z origin/home **(repeat this process anytime you change tools)**:

        1.  Make sure the correct cutting tool is in the machine.

        1. **Turn ON the "Table Vacuum"**

        1. Place the ETS sensor on the Z=0 level used in the "Setup" (bottom of the part / top of spoil board, or top of the part)

        1. Jog the cutting tool so it is over the center of the ETS, then go to "Offsets" / "Work" screen and click the "Move & Set Work Offset".

            <figure markdown>
            ![PathPilot Offsets screen, Work tab, with the "Move & Set Work Offset" button highlighted](../../assets/images/cnc/op-2.webp){ loading=lazy }
            <figcaption>"Offsets" / "Work" screen</figcaption>
            </figure>

    1.  To set the X and Y origin jog Z up to clear the top of the part, then manually jog X and Y to the X=0 and Y=0 for the part origin/home position you selected in the "Setup". Then click "Zero X" and "Zero Y".

        1.  Leave at least 2 times the cutter diameter being used to cut the outside of the part.

    1.  Write down the G54 X and Y values screen below on the setup sheet. This is the distance from the Tormach home position. This is useful if you ever need to reset the machine and want to return to the part origin. Note this only works if the part has not moved on the spoil board.

3.  Move the part program (\*.nc) to machine by going to the "File" screen, insert your USB drive into the USB port above the display screen, select USB at the top of the screen, select the file you want to move to the machine, and click the "Copy left arrow" button.

<figure markdown>
![PathPilot File screen: USB on the right, machine files on the left, with the Copy arrow between them](../../assets/images/cnc/op-3.webp){ loading=lazy }
<figcaption>"File" screen</figcaption>
</figure>

4.  To run the program, select the file and click "Load". On the main screen you should see the Gcode on the left and a preview of the cut paths on the right. You can adjust the preview by using the mouse and/or right clicking on the screen. Note that large programs may not show the complete part in the preview screen.

<figure markdown>
![PathPilot main screen with a program loaded: G-code on the left and the tool path preview on the right](../../assets/images/cnc/op-4.webp){ loading=lazy }
<figcaption>Main screen with a program loaded</figcaption>
</figure>

5.  Check the part origin (home) position

    1.  Jog Z up until the cutting tool is above everything on the table

    1.  If part origin is at the top type G0X0Y0Z0.5 on the MDI line, should move to 0.5" above the part.

    1.  If part origin is at the bottom type G0X0Y0Z{max part height + 0.5"} on the MDI line, should move to 0.5" above the part

6.  **Review the check list under the keyboard to make sure you don't miss anything.**

7.  Click "Cycle Start" to run program:

    1.  Set "Feed and RPM" overrides to 100%, if it is cutting well, you can try increasing the Feed rate. (You can change this while it is running.) Note don't change the "RPM" override.

    1.  If anything doesn't seem right push the "Stop" button or the big red "Emergency" button. If you use the "Emergency" or the machine stall because it hits something you must start from the beginning to re-setup your job (it is possible the machine no longer knows where the spindle is location on the bed).

8.  If the program stops for a tool change, change the tool if needed, then press Cycle Start again. **Make sure no one does anything that might start the machine moving while changing the tool**!

<figure markdown>
![The Tormach 24R CNC router with its control screen, showing the X, Y and Z axis directions](../../assets/images/cnc/op-5.webp){ loading=lazy }
<figcaption>Tormach 24R</figcaption>
</figure>

## Installing / Removing tools (cutting tools)

1.  Before installing a tool, the correct size collet needs to be installed in the collet nut:

<div class="rb-figs" markdown>
<figure markdown>
![Step 1: hold the collet at an angle and insert it into the collet nut](../../assets/images/cnc/op-6.webp){ loading=lazy }
</figure>
<figure markdown>
![Step 2: tilt the collet up to snap it into place](../../assets/images/cnc/op-7.webp){ loading=lazy }
</figure>
</div>

2.  Remove the dust collector.

3.  Loosely thread the nut on the spindle, insert the tool, and then tighten the collet nut.

    1.  The cutting edge of the tool should be about 1/8" from the bottom the collet nut.

    1.  You will need a 30mm and 22mm wrench.

<figure markdown>
![Two wrenches tightening the collet nut on the spindle](../../assets/images/cnc/op-8.webp){ loading=lazy }
<figcaption>Tightening the collet nut</figcaption>
</figure>

4.  Reverse the process for removing a tool.

5.  Note that it is important not to drop the cutting tool as it might chip the cutting edge. This is mainly an issue when removing the tool if the collet doesn't hold the tool well. Note it is a good practice to change the cutting tool over the spoil board to reduce the chance of damage if it drops.

**NOTE:** The user interface for the Tormach 24R is PathPilot. There is an online version of this you can use to get familiar with the interface:

1.  Go to <https://hub.pathpilot.com/login> and create account

2.  Launch PathPilot CNC 2

3.  Set machine to Tormach 24R

4.  If you try to simulate running gcode, you need to set up the part origin away from machine origin or you may run out of room on the simulated machine bed. Try Jogging to Z=-5.0, Y=1, and X=1 then Zero X, Y, and Z.
