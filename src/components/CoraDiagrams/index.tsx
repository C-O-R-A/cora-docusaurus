/**
 * Diagrams for the Quickstart pages, built from HTML so they follow the site theme
 * in light and dark mode. Content mirrors static/assets/diagrams/workflow.png and
 * architecture.png and the ROS 2 and CoDI reference pages.
 */
import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export function Arrow(): ReactNode {
  return (
    <div className={styles.arrow} aria-hidden="true">
      &rarr;
    </div>
  );
}

/** System layers from configuration down to the motor drivers. */
export function Stack(): ReactNode {
  const rows: [string, string, string][] = [
    ['Configure', 'Configurator', 'Pick joints, set DH parameters and preview the arm in 3D, then export.'],
    ['Describe', 'Generated files', 'URDF and XACRO, MoveIt config, ros2_control YAML, Onshape CAD, SDK config and a BOM.'],
    ['Command', 'CoDI', 'Python SDK on the desktop. Sends commands and receives states and video over TCP.'],
    ['Plan', 'ROS 2 Jazzy and MoveIt 2', 'cora_codi bridges CoDI into ROS 2. MoveIt 2 and MoveIt Servo plan and stream motion.'],
    ['Drive', 'ros2_control and ODrive', 'odrive_ros2_control talks to one ODrive v3.6 per joint over CAN at 250 kbps.'],
  ];
  return (
    <figure className={styles.figure}>
      <div className={styles.stack}>
        <div className={styles.head}>
          <span>System stack</span>
          <span>top to bottom</span>
        </div>
        {rows.map(([layer, what, detail]) => (
          <div className={styles.stackRow} key={layer}>
            <span className={styles.overline}>{layer}</span>
            <span className={styles.stackWhat}>{what}</span>
            <span className={styles.stackDetail}>{detail}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

/** Configurator inputs and the files its export produces. */
export function Pipeline(): ReactNode {
  const outputs: [string, string][] = [
    ['URDF / XACRO', 'Robot description'],
    ['MoveIt config', 'SRDF, kinematics'],
    ['ros2_control YAML', 'Controllers'],
    ['Onshape document', 'CAD'],
    ['SDK config', 'server_params.yaml'],
    ['BOM', 'Parts to order'],
  ];
  return (
    <figure className={styles.figure}>
      <div className={styles.pipeline}>
        <div className={styles.inputs}>
          <div className={styles.subtle}>
            <div className={styles.overline}>Input</div>
            <div className={styles.title}>Joint selection</div>
          </div>
          <div className={styles.subtle}>
            <div className={styles.overline}>Input</div>
            <div className={styles.title}>DH parameters</div>
          </div>
        </div>
        <Arrow />
        <div className={styles.configurator}>
          <strong>Configurator</strong>
          <span className={styles.note}>export configuration</span>
        </div>
        <Arrow />
        <div className={styles.outputs}>
          {outputs.map(([name, detail]) => (
            <div className={styles.subtle} key={name}>
              <div className={styles.mono}>{name}</div>
              <div className={styles.note}>{detail}</div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

/** Runtime path from the desktop SDK to the joints. */
export function Runtime(): ReactNode {
  const nodes: [string, string][] = [
    ['cora_codi', 'Bridges CoDI commands into ROS 2'],
    ['cora_moveit', 'mover_node serves the PoseGoal action'],
    ['MoveIt Servo', 'Real-time joint and Cartesian jogging'],
    ['cora_vision', 'Camera and ArUco marker detection'],
    ['robot_state_publisher', 'Publishes /tf and /robot_description'],
    ['odrive_ros2_control', 'Hardware interface for the ODrives'],
  ];
  const joints = ['J1', 'J2', 'J3', 'J4', 'J5', 'J6', 'Finger1'];
  return (
    <figure className={styles.figure}>
      <div className={styles.box}>
        <div className={styles.head}>
          <span>Desktop</span>
          <span>your PC</span>
        </div>
        <div className={styles.row}>
          <div className={styles.chip}>
            <div className={styles.mono}>CoraClient</div>
            <div className={styles.note}>CoDI Python SDK</div>
          </div>
          <Arrow />
          <div className={styles.chip}>
            <div className={styles.mono}>protocol</div>
            <div className={styles.note}>JSON over length-prefixed TCP</div>
          </div>
        </div>
      </div>
      <div className={styles.link}>Ethernet TCP: command, states, video and config sockets</div>
      <div className={styles.box}>
        <div className={styles.head}>
          <span>Robot PC</span>
          <span>ROS 2 Jazzy</span>
        </div>
        <div className={styles.nodes}>
          {nodes.map(([name, detail]) => (
            <div className={styles.subtle} key={name}>
              <div className={styles.mono}>{name}</div>
              <div className={styles.note}>{detail}</div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.link}>CAN bus at 250 kbps, one ODrive v3.6 per joint</div>
      <div className={styles.box}>
        <div className={styles.head}>
          <span>Joints</span>
          <span>CAN node IDs 0 to 6</span>
        </div>
        <div className={styles.joints}>
          {joints.map((j, i) => (
            <div className={styles.joint} key={j}>
              <div className={styles.mono}>{j}</div>
              <div className={styles.note}>ID {i}</div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

/** The three stages of CORA, each linking to its docs section. */
export function StageStrip(): ReactNode {
  const stages: {n: string; name: string; to: string; body: string; out: string}[] = [
    {
      n: '01',
      name: 'Configure',
      to: '/docs/01 Configuration/Overview',
      body: 'Choose joints and set DH parameters in the configurator, then export.',
      out: 'Out: URDF, MoveIt and ros2_control config, CAD, SDK config, BOM',
    },
    {
      n: '02',
      name: 'Build',
      to: '/docs/02 Build/Assembly',
      body: 'Print the housings, order parts from the BOM, assemble the joints and wire the arm.',
      out: 'Out: a physical arm on one CAN bus',
    },
    {
      n: '03',
      name: 'Control',
      to: '/docs/03 Control and Software/ROS2/cora_ros2',
      body: 'Validate in Gazebo, then launch bringup on the robot and send commands with CoDI.',
      out: 'Out: a running cobot',
    },
  ];
  return (
    <div className={styles.stages}>
      {stages.map((s) => (
        <Link className={styles.stage} to={s.to} key={s.n}>
          <div className={styles.stageHead}>
            <span>{s.n}</span>
            <span>{s.name}</span>
          </div>
          <div className={styles.stageBody}>
            <span>{s.body}</span>
            <span className={styles.stageOut}>{s.out}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
