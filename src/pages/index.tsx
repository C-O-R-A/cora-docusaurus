import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './index.module.css';

const stages = [
  {
    n: '01',
    name: 'Configure',
    to: '/docs/01 Configuration/Overview/Configurator',
    todo: 'Select joints, set link lengths, add overrides, preview the arm and export.',
    out: 'Robot config and generated files',
  },
  {
    n: '02',
    name: 'Build',
    to: '/docs/02 Build/Assembly',
    todo: 'Print and order parts, assemble joints and arm, wire power and CAN, calibrate.',
    out: 'Assembled, calibrated arm',
  },
  {
    n: '03',
    name: 'Control',
    to: '/docs/03 Control and Software/ROS2/cora_ros2',
    todo: 'Install the software, validate in Gazebo, launch on hardware, control through CoDI or ROS 2.',
    out: 'An arm you can program',
  },
];

export default function Home(): ReactNode {
  return (
    <Layout title="CORA" description="CORA, Collaborative Open Robotic Arms: a modular open source cobot platform">
      <main>
        <section className={clsx(styles.wrap, styles.hero)}>
          <p className={styles.eyebrow}>Collaborative Open Robotic Arms</p>
          <h1 className={styles.mega}>CORA</h1>
          <p className={styles.lead}>A modular cobot platform that is easy to set up and use, so you can focus on your research and development.</p>
          <div className={styles.cta}>
            <Link className={clsx(styles.btn, styles.btnPrimary)} to="/docs/Summary">
              Get Started <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link className={styles.btn} href="https://github.com/C-O-R-A">
              View on GitHub <span aria-hidden="true">&#8599;</span>
            </Link>
          </div>
        </section>

        <section className={clsx(styles.wrap, styles.section)}>
          <h2 className={styles.sectionTitle}>From idea to moving arm</h2>
          <div className={styles.stages}>
            {stages.map(({n, name, to, todo, out}) => (
              <Link className={styles.stage} to={to} key={n}>
                <div className={styles.stageHead}>
                  <span className={styles.stageNum}>{n}</span>
                  <span className={styles.stageName}>{name}</span>
                </div>
                <div className={styles.stageBody}>
                  <span className={styles.label}>You do</span>
                  <span className={styles.stageDo}>{todo}</span>
                  <span className={styles.label}>You get</span>
                  <span className={styles.stageOut}>{out}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={clsx(styles.wrap, styles.section)}>
          <h2 className={styles.sectionTitle}>Why CORA</h2>
          <div className={styles.features}>
            <article className={styles.feature}>
              <div className={styles.icon}>
                <svg viewBox="0 0 28 28" aria-hidden="true">
                  <circle cx="14" cy="14" r="10" />
                  <circle cx="14" cy="14" r="4" />
                  <path d="M14 1v4M14 23v4M1 14h4M23 14h4" />
                </svg>
              </div>
              <h3 className={styles.featureTitle}>Focus on what matters</h3>
              <p className={styles.featureText}>
                CORA (Collaborative Open Robotic Arms) is a modular cobot platform developed at RSA. It is designed to be easy to set up and use, allowing you to focus on your research and development.
              </p>
            </article>
            <article className={styles.feature}>
              <div className={styles.icon}>
                <svg viewBox="0 0 28 28" aria-hidden="true">
                  <path d="M9 8l-6 6 6 6M19 8l6 6-6 6M16 5l-4 18" />
                </svg>
              </div>
              <h3 className={styles.featureTitle}>Open source</h3>
              <p className={styles.featureText}>
                Open source hardware and software, allowing you to customize and extend the platform to your needs.
              </p>
            </article>
          </div>
        </section>

        <div className={styles.pageEnd} />
      </main>
    </Layout>
  );
}
