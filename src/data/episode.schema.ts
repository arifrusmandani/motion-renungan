import { staticFile } from 'remotion';
import type { CameraHudConfig } from '../components/CameraHudOverlay';
import { MOTION_TIMINGS, type CameraPreset } from '../design/easings';
import type { Scene3DConfig } from '../scene3d/Scene3DStage';

export interface WordCue {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: boolean;
}

export interface PhraseToken {
  text: string;
  highlight?: boolean;
}

export interface PhraseCue {
  tokens: PhraseToken[];
  speaker?: 'narrator' | 'dialogue';
  startFrame: number;
  endFrame: number;
}

export interface SfxCue {
  id: string;
  /** Path relatif terhadap folder public/ (contoh: "assets/ep01/sfx/sendok.wav") atau URL http(s). */
  src: string;
  startFrame: number;
  durationInFrames?: number;
  volume?: number;
}

export interface PlaceholderVisual {
  character?: 'suami' | 'istri' | 'istriTimeSkip' | 'ibu' | 'scene';
  mood?: 'neutral' | 'sad' | 'shock' | 'warm' | 'night';
  label: string;
  note?: string;
}

export type VignetteMode = 'classic' | 'softV4' | 'none';

export interface ShotConfig {
  id: string;
  /** Path gambar/video di folder public/. Kosongkan jika memakai scene3d atau placeholder. */
  assetSrc?: string;
  /** Engine 3D cel-shaded toon bawaan Remotion (real 3D camera dolly, lighting, karakter & prop animasi). */
  scene3d?: Scene3DConfig;
  durationInFrames: number;
  /** 'dissolve' HANYA untuk time-skip atau flashback; normal pakai 'hard'. */
  transitionIn: 'hard' | 'dissolve';
  dissolveFrames?: number;
  cameraPreset: CameraPreset;
  panX?: number;
  panY?: number;
  origin?: string;
  nightTint?: boolean;
  /** Override vignette per shot bila dibutuhkan. */
  vignetteMode?: VignetteMode;
  /** Overlay HUD kamera depan smartphone (selfie flash / 2 wajah terdeteksi). */
  cameraHud?: CameraHudConfig;
  placeholder?: PlaceholderVisual;
}

export interface CoverThumbnailConfig {
  src: string;
  /** Label kecil di atas judul, mis. 'EP 13 • RENUNGAN'. */
  badge?: string;
  /** Lama tampil cover di frame awal (default 4 frame Flash Cover = ~0.13s). */
  durationInFrames?: number;
}

export interface EpisodeConfig {
  id: string;
  title: {
    line1: string;
    line2: string;
  };
  /** Cover thumbnail di frame awal (ilustrasi 9:16 + tipografi judul rapi). */
  coverThumbnail?: CoverThumbnailConfig;
  /** Gaya judul pembuka ('classic' untuk Ep 1-9, 'warmEditorialV4' untuk Engine V4). */
  titleStyle?: 'classic' | 'warmEditorialV4';
  /** Mode tampilan subtitle ('word' 1-kata klasik atau 'phrase' 2-3 kata sinematik V4). */
  subtitleMode?: 'word' | 'phrase';
  /** Kekuatan vignette global ('classic' -52%, 'softV4' sangat tipis cerah, 'none' bersih 100%). */
  vignetteMode?: VignetteMode;
  voSrc?: string;
  bgmSrc?: string;
  /** Override level volume BGM per episode (default mengikuti tokens.ts = 0.13). */
  bgmVolume?: number;
  /** [startFrame, endFrame] untuk mematikan BGM total pada momen twist (Signature Silence Drop). */
  bgmSilenceRange?: [number, number];
  blackHoldFrames?: number;
  shots: ShotConfig[];
  words: WordCue[];
  phrases?: PhraseCue[];
  sfxCues: SfxCue[];
}

export const resolveAssetSrc = (src: string): string => {
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) {
    return src;
  }
  return staticFile(src.replace(/^\/+/, ''));
};

export const isVideoAsset = (src: string): boolean => {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src);
};

/**
 * Menghitung durasi total komposisi secara presisi dengan memperhitungkan
 * overlap antar shot pada TransitionSeries ketika memakai cross-dissolve.
 */
export const calculateEpisodeDuration = (episode: EpisodeConfig): number => {
  const shotsSum = episode.shots.reduce((acc, s) => acc + s.durationInFrames, 0);
  const dissolveOverlap = episode.shots.reduce((acc, s, idx) => {
    if (idx === 0 || s.transitionIn !== 'dissolve') return acc;
    return acc + (s.dissolveFrames ?? MOTION_TIMINGS.dissolveDefaultFrames);
  }, 0);
  const blackHold = episode.blackHoldFrames ?? MOTION_TIMINGS.blackHoldDefaultFrames;
  return Math.max(1, shotsSum - dissolveOverlap + blackHold);
};
