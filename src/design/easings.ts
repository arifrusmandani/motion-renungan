import { Easing } from 'remotion';
import { linearTiming } from '@remotion/transitions';

export type CameraPreset = 'calmPush' | 'narrativePush' | 'revealDolly';

/** Laju zoom per detik (persen skala) hasil tracking optical flow 1905 frame. */
export const CAMERA_ZOOM_RATE_PER_SEC: Record<CameraPreset, number> = {
  calmPush: 0.035,
  narrativePush: 0.048,
  revealDolly: 0.12,
};

export const CAMERA_EASINGS: Record<CameraPreset, (t: number) => number> = {
  calmPush: Easing.linear,
  narrativePush: Easing.linear,
  revealDolly: Easing.inOut(Easing.quad),
};

export const MOTION_TIMINGS = {
  titleFadeInFrames: 6,    // 0.20s @ 30fps
  titleHoldEndFrame: 68,   // 2.27s @ 30fps
  titleEndFrame: 75,       // 2.50s @ 30fps
  subtitlePopFrames: 2,    // localFrame 0 -> 2 (3 frame: 0.90 -> 0.96 -> 1.00)
  subtitleStartScale: 0.9,
  dissolveDefaultFrames: 13, // 0.43s @ 30fps (time-skip & flashback)
  dissolveFastFrames: 10,    // 0.33s @ 30fps
  blackHoldDefaultFrames: 18, // 0.60s @ 30fps
  bgmDropOutFrames: 15,      // 0.50s fade-out saat twist
  bgmSwellInFrames: 120,     // 4.00s fade-in saat aftermath
  bgmEndCutFrames: 6,        // 0.20s clean tail sebelum black hold
} as const;

export const getDissolveTiming = (
  durationInFrames: number = MOTION_TIMINGS.dissolveDefaultFrames,
) => linearTiming({ durationInFrames });

export const SUBTITLE_POP_EASING = Easing.out(Easing.quad);
export const BGM_DROP_EASING = Easing.out(Easing.quad);
export const BGM_SWELL_EASING = Easing.inOut(Easing.sin);
