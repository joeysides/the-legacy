# Onshape CAD Habits

Good CAD habits keep the robot model **fast to load, easy to change and hard to break**, so anyone on the team can open it and keep working. These habits follow [FRCDesign.org's Best Practices](https://frcdesign.org/best-practices/); read the linked pages there for screenshots and more detail.

[:material-cog-transfer-outline: Mechanism Examples library](https://frcdesign.org/mechanism-examples/){ .md-button .md-button--primary }

## Split the robot into documents

One giant document gets slow and messy. Instead, the robot is spread across a few Onshape documents ([Document Setup](https://frcdesign.org/best-practices/document-setup/)):

| Document | What's in it |
|---|---|
| **Concept** | The main **layout sketch** that sets the robot's overall geometry, plus a rough, simplified model of the robot |
| **One per subsystem** (Drivetrain, Intake, Elevator...) | That subsystem's Part Studios, subassemblies and top-level assembly |
| **Main robot** | The full robot assembly, built from each subsystem's top-level assembly |

- Each subsystem **derives** the layout sketch from the Concept document and designs on top of it.
- The main robot document **inserts** each subsystem's assembly.
- Because each subsystem has its own document, each one also has its own version history.

## Design top-down from a layout sketch

The layout sketch holds the robot's key geometry in one place, so changing a dimension updates every subsystem built on it ([Layout Sketch Best Practices](https://frcdesign.org/best-practices/master-sketch-setup/)).

- **Always include:** drivebase size, bumpers, field elements the robot interacts with, extension limits, end-effector wheel locations (from prototyping), mechanism motion paths and the game piece's path through the robot.
- **Sometimes include:** gear, belt, chain and motor locations.
- **Leave out:** plate shapes, gussets, mounting holes and other details. Those belong in Part Studios.
- **Start with** the drivetrain, bumpers, starting configuration and extension limits, then add field elements.
- **Make every dimension intentional.** Each one should trace back to a field element, an extension limit or another dimension.
- **Show range of motion.** Use construction circles for pivoting mechanisms and sketch every position of each moving subsystem so collisions are obvious.
- **One clearly named sketch per subsystem.** Color-coding helps.
- **Right after kickoff,** copy a basic layout sketch (drivetrain, extension limits, field elements) to compare several robot ideas quickly.

## Part Studios

([Part Studio Best Practices](https://frcdesign.org/best-practices/feature-tree-setup/))

- **Start the feature tree by deriving the layout sketch.** Everything else builds from it.
- **Use the same origin everywhere:** the center of the drivebase at floor level, matching the layout sketch and the robot code.
- **Only model parts the team makes or modifies:** plates, cut-to-length shafts, modified COTS parts. Unmodified COTS parts go straight into the assembly (see [COTS Parts & FRCDesignLib](cots-parts.md)).
- **Model each unique part once,** then reuse it in the assembly instead of copying it in the Part Studio.
- **Keep references simple.** A pitch circle in a sketch is sturdier than referencing a complex derived gear. Derive from other subsystems only when you have to.
- **Name and organize everything:** features, parts, tabs and folders. Someone else should be able to find and change things without asking you.
- **Fully define sketches** (they turn black). Under-defined sketches shift unexpectedly when someone edits them.

## Assemblies

([Assembly Best Practices](https://frcdesign.org/best-practices/assembly-setup/))

- **Group each rigid set of parts** and fasten it to the origin, so parts stay exactly where they were designed.
- **Use few mates.** Put mate connectors on the layout sketch for joints (pivots, slides) instead of mating part to part. Fewer mates means faster assemblies.
- **Build a subassembly for each set of parts that moves together,** then combine them in the subsystem's top-level assembly.
- **Instance repeated parts** and use the replicate tool for repeated hardware like bolts.
- **Insert COTS parts from FRCDesignLib,** using its simplified models for motors, electronics and swerve modules.
- **Sort instances into folders** by type (tubes, spacers, swerve modules...).

## Recommended FeatureScripts

FeatureScripts are custom features that add tools Onshape doesn't have built in. FRCDesign.org keeps a list of FRC-focused ones, with demo videos and install links.

[:material-puzzle-outline: FeatureScripts on FRCDesign.org](https://frcdesign.org/resources/featurescripts/){ .md-button .md-button--primary }

These are the ones we recommend:

| FeatureScript | What it does |
|---|---|
| **Origin Cube** | Origin reference for mating in assemblies, plus optional gear, pulley, sprocket and belt/chain distance functions |
| **Belt & Chain Gen** | Builds belts and chains, and works out tooth counts from pitch diameter |
| **Robot Shaft** (Alex's Featurescripts) | Makes hex, rounded hex or MAXSpline shafts, with retention options on the ends |
| **Robot Spacer** (Alex's Featurescripts) | Makes round, 3/8" hex, 1/2" hex or MAXSpline spacers |
| **Extrude Individual** (Julia's Featurescripts) | Extrudes several regions as separate parts in one feature, even when they touch; often used before Tube Converter |
| **Tube Converter** (Julia's Featurescripts) | Turns an extrusion into punched tube, with presets for hole pattern, wall thickness and profile; it can be slow |
| **Part Lighten** (2471 Featurescripts) | Lightens parts with control over ribs, cut depth and fillets, and estimates the weight saved |
| **FilletXpert (Fillet All Edges)** (Julia's Featurescripts) | Pick a face and it fillets every edge normal to that face |
| **Spur Gear** | Generates spur gears, handy for 3D-printed and custom sector gears |
| **3D Printed Mass** (Julia's Featurescripts) | Gives 3D-printed parts a realistic mass based on material, infill and wall thickness |

**To add one:** on the FRCDesign.org FeatureScripts page, right-click the FeatureScript's title and choose "Copy link address," then add it to your Onshape toolbar using the steps on FRCDesign.org's [FeatureScript help page](https://frcdesign.org/resources/featurescript-help/).

## Versions, names and keeping it fast

- **Create a version** at milestones: before a design review, before anything is manufactured and at the end of each work session that changed something important. Give versions descriptive names ("Intake v2 - wider rollers").
- **Use a branch** to try an idea without disturbing the main design, then merge it if it works.
- **Name things for what they are** ("Intake Roller Plate"), not "Part 12". Don't put version numbers or "final" in names; Onshape versions track that.
- **Keep it fast:** use simplified COTS models, use slow FeatureScripts like Tube Converter only where you need them, and keep each document focused on one subsystem.

## Before a part goes to manufacturing

- [ ] Part is clearly named and the document has a version
- [ ] Material and thickness are set
- [ ] Hole sizes match the fasteners (see [Fasteners & Hardware](../mechanical/fasteners.md))
- [ ] For CNC parts: follows the [CNC Part Design Considerations](../mechanical/cnc/design-considerations.md) (hold-down holes, pocket sizes, fits, dog bones)
- [ ] Moved through its full range of motion with no collisions
- [ ] Checked by a second person
- [ ] Change summarized in the Design Slack channel if it affects other subsystems
