import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' }}>
      <h1 style={{ color: '#38bdf8', fontSize: 80, fontFamily: 'sans-serif', opacity, textAlign: 'center', padding: 40 }}>
        Tes Render Remotion dari HP!
      </h1>
    </AbsoluteFill>
  );
};
