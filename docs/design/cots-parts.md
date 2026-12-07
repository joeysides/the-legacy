# COTS Parts & FRCDesignLib

Most of a robot is COTS parts: motors, wheels, bearings, gearboxes, electronics, hardware. Never model these yourself. Accurate models drop straight into Onshape with the right size, color and **weight**, which keeps fit checks and weight estimates honest.

## FRCDesignLib and FRCDesignApp

- **FRCDesignLib** is a library of FRC COTS components and assemblies, maintained by the FRC community.
- **FRCDesignApp** is the free Onshape app you use to **insert** those parts into an assembly or **derive** them into a Part Studio.

[:material-bookshelf: FRCDesignLib on FRCDesign.org](https://frcdesign.org/resources/frcdesignlib/){ .md-button .md-button--primary }

### Install it (once per Onshape account)

1. Open the FRCDesignApp page in the Onshape App Store (linked from the [FRCDesignLib page](https://frcdesign.org/resources/frcdesignlib/)).
2. Press **Subscribe**, then **Get for Free**. The app is added to your Onshape account.
3. **Reload** any Onshape documents you already had open; the inserter won't appear in them until you do. This only happens the first time.
4. If it still doesn't appear, clear your browser's site data for Onshape and authorize the app when it asks.

### Using it

- **In an assembly:** use FRCDesignApp to insert unmodified COTS parts (motors, bearings, wheels, electronics) directly. This is the normal case.
- **In a Part Studio:** derive a COTS part only when you need to design around it or modify it (for example, cutting a shaft to length).
- **Use the simplified models** for motors, electronics and swerve modules when they're available. Detailed models slow the whole robot assembly down.
- **Pick the right configuration** (size, length, ratio) when you insert a part, rather than inserting a generic one and fixing it later.

## When a part isn't in FRCDesignLib

1. **Check the vendor.** Many vendors publish CAD for their products, and some share Onshape models directly. See the vendors on [Common Links](../team-operations/common-links.md).
2. **Import the vendor's STEP file** into its own Onshape document, set the material or weight, and insert it from there.
3. **Model it yourself only as a last resort,** and keep it simple: correct outer shape, mounting features and weight.

!!! todo "Needs team input"
    Link to the team's own Onshape document of imported or custom COTS parts, if the team keeps one.
