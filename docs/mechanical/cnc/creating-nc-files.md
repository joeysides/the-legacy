# Creating Tormach NC Files

1.  In OnShape right click on the part you want to machine and export it in "STEP" format.

2.  Open the "STEP" file in Fusion, you should see the part now.

3.  In the upper left corner, change from "DESIGN" to "MANUFACTURING".

4.  *General information:*

    1.  *If you need another copy of a tool paths or setups right click and select "Duplicate".*

    1.  *You can change the order of the milling operations by using the mouse to drag and drop the tool paths.*

    1.  *To see or hide the tool paths for any item click on the "Eye" to the left.*

    1.  *To see items below the function click on the "\>" to the left, the arrow should then point down.*

5.  If you need any new tools add them to the "Roboteers" tool library (see "Tool Selection and Setup" documentation).

6.  Right click on "Setups" and select "New Setup":

    1.  Select Machine "Tormach 24R Vrh".

    1.  Operation Type select "Milling" (this should be the default)

    1.  Setup Work Coordinate System (WCS).

        1.  Set Orientation to "X & Y axes", then select something close to the X and Y axis on the part.

        1. Set Origin to "Model box point" and select the point you want to use as the part origin/home.

        1. After setting the part origin/home you may need to flip the X and/or Y to get them to point in the correct direction.

    1.  Under "Model" select the part you want to machine (this should be the default).

    1.  Use the default "Stock" and "Part Position" settings

    1.  Click OK at the bottom to save the "Setup".

    1.  You may need more than one "Setup" for a given part (all "Setups" must be the same):

        1.  The first program / "Setup1" will generally use the smallest tool needed for this part and will be used to make the holes needed to hold the part (with screws) when it is removed from the raw stock.

        1. Right click on the first "Setup1" and use the "Duplicate" command to generate the 2nd and 3rd "Setup".

        1. The second program / "Setup2" will be used to cut the part internal features.

        1. In some cases, a third program / "Setup3" is needed to cleanup internal tabs use when making large cutout in the second program and/or to speed up the process by using a larger cutting tool.

7.  Right click the new setup line "Setup1" and select "Create from template" then select the template you want to use from "My templates / Cloud":

    1.  Right click on each tool path and select edit (if you want to use it) or suppress (if you are not using it).

    1.  After editing each tool path make sure the tool paths generated are what you expect.

    1.  If needed repeat this process for "Setup2" and "Setup3".

8.  Right click on the second level "Setup?" then "Simulate":

    1.  Check to see if the "Verification" window has any errors or warnings.

    1.  Play the simulation to see if the tool paths are correct. You can adjust the speed with the slider bar at the bottom.

    1.  Check for any error/warning message and the "Statistics" tab of the simulator to see if the machine time looks correct.

    1.  If you have more than one "Setup?" you will need to run the simulation for each.

9.  Right click on the second level "Setup?" line and select "Post Process" to generate the NC code for the Tormach:

    1.  Enter a file name and make sure the output folder is correct.

    1.  If you have more than one setup, you need to generate the NC code for each.

    1.  Complete the "Part Setup Sheet".

10. Click the "Disk" icon at the top to save the job

11. See "Operating the Tormach 24R" document for information on work holding and operating the machine.

## Templates

-   "0.125 Tool Group" -- generic group of tool paths (1 through 6 below)

-   "4mm Tool Group" -- generic group of tool paths (1 through 5 below)

-   "6mm Tool Group" -- generic group of tool paths (1 through 5 below)

-   "0.125 2D Pocket" -- uses for thin pockets or pockets that extend to the parts outside contour

-   "4mm 2D Pocket" -- uses for thin pockets or pockets that extend to the parts outside contour

-   "6mm 2D Pocket" -- uses for thin pockets or pockets that extend to the parts outside contour

-   "0.375 Facing" -- used the Face tool path (8 below) to move material from the top of a part

-   "0.125 Wood-Plastic tool group" - generic group of tool paths (1 through 6 below)

-   "0.125 Wood-Plastic 2D Pocket" - uses for thin pockets or pockets that extend to the parts outside contour

## Tool Path Descriptions

1.  "Bore" - Normally used to cut holes from 1.2 to 2 times the cutter diameter.

    1.  Under "Geometry" select the holes you want to cut (by default it will select all hole of that diameter).

    1.  Use "2D Adaptive (cutout)" for larger holes.

2.  "2D Contour (cutouts)" -- Used to remove large internal cutout or to cut the part outline to remove it for the raw stock material.

    1.  Under "Geometry" select the bottom edge you want to cut.

    1.  If any material is left floating after the cut, you should add at least 2 tabs (for larger parts one every 6-8 inches).

    1.  If you are not holding the part with screws use at least 3 tabs (one every 4-8 inches) to hold the part to the larger raw material.

3.  "2D Adaptive (cutout)" -- Is used to cut selected cutout.

    1.  Under "Geometry" select the bottom edge you want to cut outs.

    1.  This is normally faster than using "2D Contour (cutouts)" for smaller cutout.

    1.  This will remove all the material inside the cutout.

4.  "2D Contour (finish pass)" -- This makes a single, max depth cut of the selected contour.

    1.  This can be used to clean up internal tabs left after the "2D Contour (cutouts)" toolpath (this was useful on the brain pan where we had a lot of large cut outs.)

    1.  You can also use the "Stock to leave" option to remove additional material on features that are too tight (enter a negative number).

5.  "Adaptive (pocket)" -- Is used to cut selected pockets.

    1.  Under "Geometry" select the bottom surface or contour of the pockets you want to cut outs.

6.  "Drill" -- Used for hole that are the same size as the cutting bit.

    1.  Under "Geometry" select the holes you want to cut (by default it will select all hole of that diameter).

7.  "2D Pocket" -- Is used to cut thin pockets (width less than 2 time the tool diameter) or pockets that extent to the parts outside contour.

    1.  Under "Geometry" select the bottom surface or contour of the pockets you want to cut outs.

8.  "Face" -- Remove material from the top surface of the stock.

    1.  The "Stock top offset" in the "Setup?" defines how much material will be removed.

    1.  Under "Geometry" select the top outside edge of the part.

!!! todo "Needs team input"
    Step 5 points to the "Tool Selection and Setup" documentation, which isn't on The Legacy yet. Add it as a page in this section.

!!! note "Fusion 360 login"
    **Fusion 360 software requires you to re-login every 30 days.** Ask the machining mentor for the team's login. Note that only one computer can be using Fusion at any given time.
