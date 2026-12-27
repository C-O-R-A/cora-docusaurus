---
sidebar_position: 2
title: CORA Configurator
---

import ModelViewer from '@site/src/components/ModelViewer';

# CORA Configurator

The configurator describes a CORA arm before it is built. Select the joints
that make up the arm, set its Denavit–Hartenberg (DH) parameters, and preview
the resulting arrangement. The export then provides the robot description and
build files used by the software and hardware workflows.

:::warning[Alpha release]
CORA is under active development. The configurator and its generated file
formats may change before release.
:::

<ModelViewer src="cora_modular_morphs.glb" alt="Modular CORA joints rearranging into a new arm" animated />

## Configure an arm

1. Select the joints for the arm from the available joint library.
2. Set the DH parameters that describe how the joints are arranged.
3. Review the 3D preview and check that the arm matches the intended build.
4. Export the configuration.
5. Review the generated files before using them to manufacture or operate a
   robot.

Joint types and their limits, axes, meshes, and other metadata are described by
the [joint manifest schema](../Contribute/schema.md). If a joint you need is
not in the library, see [Adding a custom joint](../Contribute/joint-custom.md).

## Exported files

The export is intended to keep the robot description, planning setup, and
physical build aligned with the same joint selection.

| Output | Used for |
|---|---|
| URDF and XACRO | Robot structure and joint descriptions |
| MoveIt configuration | Motion-planning groups and kinematics |
| `ros2_control` YAML | Controller configuration |
| Onshape document | CAD for the configured arm |
| SDK configuration | CoDI client/server configuration |
| Bill of materials (BOM) | Parts to source for the configured build |

The exact output set can change as the configurator develops. Use the files
from the same export together, and keep the exported configuration with the
robot build.

## After export

- Use the exported BOM to source parts for this specific arm. See
  [BOM & Sourcing](../../02%20Build/bom.md).
- Use the generated CAD and configuration-specific instructions alongside the
  supplementary [assembly guides](../../02%20Build/Assembly/Assembly.md).
- Set up and validate the generated robot description and controller
  configuration in simulation before running the arm on hardware. See the
  [workflow](../../Quickstart/workflow.mdx) and [ROS 2 API](../../03%20Control%20and%20Software/ROS2/cora_ros2.md).

For the full system context, start with the [system overview](../../Quickstart/overview.mdx).
