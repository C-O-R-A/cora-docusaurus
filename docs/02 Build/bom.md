---
title: BOM & Sourcing
---

# BOM & Sourcing

The configurator generates a bill of materials (BOM) for the selected arm.
Use that configuration-specific BOM to source parts: the required joints and
quantities depend on the arm you designed, so a generic shopping list is not a
substitute for the export.

## Use the generated BOM

1. Export the arm configuration and locate its BOM.
2. Confirm that the BOM belongs to the same export as the robot description
   and CAD you plan to use.
3. Check each listed part and quantity against the generated CAD and the
   configuration-specific assembly instructions.
4. Source the listed components before assembly. Manufacture printed housings
   and order the required motors, controllers, drive components, and
   connectors as indicated by the export.
5. Keep the BOM with the build records so replacements can be matched to the
   assembled configuration.

The supplementary [R105](./Assembly/Joints/R105.md) and
[R120](./Assembly/Joints/R120.md) assembly guides cover individual joint
assembly; the configurator's generated instructions are specific to your arm.

## Connectors and wiring

Review the [Electrical & Connectors](./electrical.md) guide alongside the BOM.
Each joint has power and CAN/IO connections, and the selected connectors must
match the parts listed for that configuration.

:::warning[Verify connector specification]
The electrical guide currently mentions XT90 connectors in its wiring
description and XT60 connectors in its selection table. Confirm the connector
type and current rating in the generated BOM and the current hardware
specification before ordering.
:::

## Before ordering

- Confirm the BOM matches the final arm configuration and export.
- Check quantities against the generated assembly instructions.
- Verify that connector types and ratings match the electrical design.
- Check that the selected parts are available from your supplier before
  starting assembly.

The documentation does not maintain a single fixed supplier list or universal
part count; use the generated BOM and current joint documentation for the
specific build.
