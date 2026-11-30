import React from 'react';
import { Composition } from 'remotion';
import { MyVideo } from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TikTokVideo"
      component={MyVideo}
      durationInFrames={1260}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
