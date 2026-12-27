---
sidebar_position: 1
---

import ModelViewer from '@site/src/components/ModelViewer';

# Summary

CORA (Collaborative Open Robotic Arms) is an open source, modular cobot platform that is easy to set up and use, so you can focus on your research and development instead of on the robot. You design your arm in the configurator, generate matching CAD and ROS 2 software automatically, build it, and run it.

:::note[Alpha release]
CORA is under active development. The hardware is actively being worked on and the software is nearly stable. Expect changes between releases.
:::

## What is CORA?

CORA is a robotic arm platform built from interchangeable joints. Each joint can be swapped for another one with minimal effort, so the same parts can be recombined into many different arms. The on-board software reconfigures itself to match the arm you built, so the model, the motion planning and the controllers always agree with the real hardware.

<ModelViewer src="corafull.glb" alt="A fully assembled CORA arm" autoRotate />

<ModelViewer src="cora_modular_morphs.glb" alt="The same CORA joints recombined into different arm configurations" animated />

The project is open source. The hardware designs, the ROS 2 packages and the Python SDK are all public, and you are free to use, change and extend them.

## Key features

- **Modular joints.** Swap joints and links to change the arm's size, kinematic structure, reach and payload without redesigning the whole robot.
- **Configurator first.** Pick your joints, preview the arm in 3D, and export everything that depends on that choice: the robot model, the MoveIt and `ros2_control` configuration, a CAD document and a bill of materials.
- **ROS 2 and MoveIt 2.** Motion planning, live jogging and trajectory execution use standard ROS 2 tools, so existing ROS code, tutorials and packages work with CORA.
- **Simulate before you build.** The same configuration runs on a mock (fake) robot or in Gazebo, so you can develop and test software before the hardware exists.
- **Control from any PC.** CoDI, the CORA Desktop Interface, is a Python SDK that talks to the robot over Ethernet. You can send commands and read the robot's state from a regular Python script.

## How it works

Designing, building and programming your own arm involves the following steps:

1. **Configure.** Design your arm in the configurator.
2. **Export.** Generate the robot model and software. Optionally also the CAD and the bill of materials.
3. **Build.** Install the software on the robot PC, and in parallel 3D print the housings, order the motors and connectors, and assemble the arm.
4. **Control.** Test the arm in simulation, then run it on the real robot from the CoDI Python SDK or using the ROS 2 Api.

<img src="/cora-docusaurus/assets/diagrams/workflow.png" alt="CORA workflow: Configure, Export, Build, then Control" style={{width: '100%', marginBottom: '12px'}} />

## Software overview

On the robot PC, CORA runs as a set of ROS 2 packages:

| Package | What it does |
| --- | --- |
| `cora_bringup` | Launches the whole robot stack with one command. |
| `cora_codi` | Bridges the CoDI SDK to ROS 2. It receives commands and sends back the robot's state. |
| `cora_moveit` | Runs MoveIt 2 for motion planning and live jogging (MoveIt Servo). |
| `cora_msgs` | Messages and actions shared by the CORA packages. |
| `robot_description` | The robot model, semantic description and controller configuration for your arm. |

The last, `robot_description` is the only package the configurator touches. The rest are independent of the robot's configuration.
On your own computer, the CoDI Python SDK connects to the robot over a direct Ethernet link using TCP. The robot and your PC use static IP addresses, so no router is needed. If a linux pc is available, it is strongly reccomended to use the ROS2 api instead as that offers a lot more debugging and visualization features. Moveit can also directly be used this way.

<img src="/cora-docusaurus/assets/diagrams/architecture.png" alt="CORA software architecture" style={{width: '100%', marginBottom: '12px'}} />

## Who is CORA for?

CORA is aimed at people who want a robot arm they can understand and change: researchers, students, makers and developers working on manipulation, teleoperation or vision. You do not need to be a ROS expert to get started, but basic Python and some comfort with the Linux command line will help.

## Main documentation sources

- **Quickstart.** Step by step guides for configuring, building and running your first arm. Start here if this is your first time.
- [**cora_common**](https://github.com/C-O-R-A/cora_common). The ROS 2 packages for the robot and simulation, including bringup and MoveIt.
- [**CoDI**](https://github.com/C-O-R-A/CoDI). The Python SDK for controlling a CORA arm from your own PC, with examples.
- [**cora_robot**](https://github.com/C-O-R-A/cora_robot). Motor driver and `ros2_control` hardware interface packages for the real arm.
- [**cora_docker**](https://github.com/C-O-R-A/cora_docker). A Docker development workspace with ROS 2 Jazzy, Gazebo and MoveIt 2 already set up.
