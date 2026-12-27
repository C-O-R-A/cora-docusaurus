/**
 * Interactive 3D model viewer for the docs, built on Google's <model-viewer>.
 * Models live in static/models/. Drag to orbit, scroll to zoom.
 */
import {useEffect, useState, createElement, type ReactNode} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBaseUrl from '@docusaurus/useBaseUrl';

type Props = {
  /** File name in static/models/, e.g. "corafull.glb". */
  src: string;
  alt: string;
  /** Play the model's built-in animation on loop. */
  animated?: boolean;
  autoRotate?: boolean;
  height?: string;
  caption?: ReactNode;
};

function Viewer({src, alt, animated, autoRotate, height}: Props): ReactNode {
  const url = useBaseUrl(`/models/${src}`);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    import('@google/model-viewer').then(() => setReady(true));
  }, []);
  if (!ready) return <div style={{height}} />;
  return createElement('model-viewer', {
    src: url,
    alt,
    'camera-controls': true,
    'touch-action': 'pan-y',
    'shadow-intensity': '1',
    exposure: '1',
    loading: 'lazy',
    ...(animated ? {autoplay: true} : {}),
    ...(autoRotate ? {'auto-rotate': true} : {}),
    style: {width: '100%', height, background: 'transparent', '--poster-color': 'transparent'},
  });
}

export default function ModelViewer(props: Props): ReactNode {
  const height = props.height ?? '420px';
  return (
    <figure
      style={{
        margin: '16px 0 24px',
        border: '1px solid var(--ifm-color-emphasis-300)',
        borderRadius: '8px',
        overflow: 'hidden',
      }}>
      <BrowserOnly fallback={<div style={{height}} />}>
        {() => <Viewer {...props} height={height} />}
      </BrowserOnly>
      <figcaption
        style={{
          padding: '8px 12px',
          fontSize: '13px',
          color: 'var(--ifm-color-emphasis-700)',
          borderTop: '1px solid var(--ifm-color-emphasis-300)',
        }}>
        {props.caption ?? props.alt} · drag to rotate, scroll to zoom
      </figcaption>
    </figure>
  );
}
