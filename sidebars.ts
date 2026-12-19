import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  overviewSidebar: [
    'Summary',
    'Quickstart/overview',
    'Quickstart/architecture',
    'Quickstart/workflow',
    'Quickstart/troubleshooting',
  ],
  configureSidebar: [
    {
      type: 'category',
      label: 'Configuration',
      link: {
        type: 'doc',
        id: '01 Configuration/Overview/Overview',
      },
      items: [
        '01 Configuration/Overview/Configurator',
        '01 Configuration/Overview/Examples',
        '01 Configuration/Overview/Outputs',
      ],
    },
    {
      type: 'category',
      label: 'Contribute',
      items: [
        '01 Configuration/Contribute/schema',
        '01 Configuration/Contribute/joint-custom',
        '01 Configuration/Contribute/frames',
        'contributing',
      ],
    },
  ],
  buildSidebar: [
    {
      type: 'category',
      label: 'Assembly',
      link: {
        type: 'doc',
        id: '02 Build/Assembly/Assembly',
      },
      items: [
        '02 Build/Assembly/Joints/R105',
        '02 Build/Assembly/Joints/R120',
      ],
    },
    '02 Build/bom',
    '02 Build/electrical',
  ],
  controlSidebar: [
    '03 Control and Software/ROS2/cora_ros2',
    '03 Control and Software/CODI/sdk',
  ],
};

export default sidebars;
