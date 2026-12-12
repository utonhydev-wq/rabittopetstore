import type { CSSProperties } from 'react';

interface BorderBeamProps {
  /** Rotation duration in seconds (recommended 7s–9s) */
  durationSec?: number;
  /** Negative or positive animation delay in seconds to stagger cards */
  delaySec?: number;
}

/**
 * Pure-CSS 60fps Border Beam overlay.
 * Renders a 1.5px luminous orange light beam travelling along the parent's rounded border
 * using CSS mask-composite: exclude and compositor-only transform: rotate(360deg).
 */
export function BorderBeam({
  durationSec = 8,
  delaySec = 0,
}: BorderBeamProps) {
  const style = {
    '--beam-duration': `${durationSec}s`,
    '--beam-delay': `${delaySec}s`,
  } as CSSProperties;

  return (
    <span
      aria-hidden="true"
      style={style}
      className="rabitto-border-beam"
    />
  );
}
