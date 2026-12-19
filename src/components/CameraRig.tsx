import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CAMERA_EASINGS,
  CAMERA_ZOOM_RATE_PER_SEC,
  type CameraPreset,
} from '../design/easings';

interface CameraRigProps {
  preset?: CameraPreset;
  durationInFrames: number;
  panX?: number;
  panY?: number;
  origin?: string;
  children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  preset = 'narrativePush',
  durationInFrames,
  panX = 0,
  panY = 0,
  origin = '50% 45%',
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const durationSec = durationInFrames / fps;
  const endScale = 1 + CAMERA_ZOOM_RATE_PER_SEC[preset] * durationSec;

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: CAMERA_EASINGS[preset],
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = 1 + (endScale - 1) * progress;
  const tx = panX * progress;
  const ty = panY * progress;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transformOrigin: origin,
          transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};
