import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo } from 'remotion';
import { TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import {
  calculateEpisodeDuration,
  isVideoAsset,
  resolveAssetSrc,
  type EpisodeConfig,
  type ShotConfig,
  type VignetteMode,
} from '../data/episode.schema';
import { getDissolveTiming, MOTION_TIMINGS } from '../design/easings';
import { DESIGN_TOKENS } from '../design/tokens';
import { AudioMixer } from './AudioMixer';
import { CameraHudOverlay } from './CameraHudOverlay';
import { CameraRig } from './CameraRig';
import { CoverThumbnail } from './CoverThumbnail';
import { KineticSubtitle } from './KineticSubtitle';
import { OpeningTitle } from './OpeningTitle';
import { PhraseSubtitle } from './PhraseSubtitle';
import { ScenePlaceholder } from './ScenePlaceholder';
import { VignetteOverlay } from './VignetteOverlay';
import { Scene3DStage } from '../scene3d/Scene3DStage';

export type SceneCompositionProps = {
  episode: EpisodeConfig;
};

const ShotLayer: React.FC<{ shot: ShotConfig; defaultVignette: VignetteMode }> = ({
  shot,
  defaultVignette,
}) => {
  const vigMode = shot.vignetteMode ?? defaultVignette;

  if (shot.scene3d) {
    return (
      <AbsoluteFill style={{ backgroundColor: DESIGN_TOKENS.colors.overlay.blackHold }}>
        <Scene3DStage config={shot.scene3d} durationInFrames={shot.durationInFrames} />
        <VignetteOverlay nightTint={shot.nightTint} mode={vigMode} />
        {shot.cameraHud ? <CameraHudOverlay config={shot.cameraHud} /> : null}
      </AbsoluteFill>
    );
  }

  const media = shot.assetSrc ? (
    isVideoAsset(shot.assetSrc) ? (
      <OffthreadVideo
        src={resolveAssetSrc(shot.assetSrc)}
        muted
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    ) : (
      <Img
        src={resolveAssetSrc(shot.assetSrc)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    )
  ) : (
    <ScenePlaceholder visual={shot.placeholder} shotId={shot.id} />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: DESIGN_TOKENS.colors.overlay.blackHold }}>
      <CameraRig
        preset={shot.cameraPreset}
        durationInFrames={shot.durationInFrames}
        panX={shot.panX}
        panY={shot.panY}
        origin={shot.origin}
      >
        {media}
      </CameraRig>
      <VignetteOverlay nightTint={shot.nightTint} mode={vigMode} />
    </AbsoluteFill>
  );
};

export const SceneComposition: React.FC<SceneCompositionProps> = ({ episode }) => {
  const blackHoldFrames =
    episode.blackHoldFrames ?? MOTION_TIMINGS.blackHoldDefaultFrames;
  const totalFrames = calculateEpisodeDuration(episode);
  const bgmEndFrame = Math.max(0, totalFrames - blackHoldFrames);
  const defaultVignette: VignetteMode = episode.vignetteMode ?? 'classic';

  const sequenceNodes: React.ReactNode[] = [];

  episode.shots.forEach((shot, index) => {
    if (index > 0 && shot.transitionIn === 'dissolve') {
      sequenceNodes.push(
        <TransitionSeries.Transition
          key={`trans-${shot.id}`}
          presentation={fade()}
          timing={getDissolveTiming(shot.dissolveFrames)}
        />,
      );
    }

    sequenceNodes.push(
      <TransitionSeries.Sequence
        key={shot.id}
        durationInFrames={shot.durationInFrames}
      >
        <ShotLayer shot={shot} defaultVignette={defaultVignette} />
      </TransitionSeries.Sequence>,
    );
  });

  if (blackHoldFrames > 0) {
    sequenceNodes.push(
      <TransitionSeries.Sequence
        key="ending-black-hold"
        durationInFrames={blackHoldFrames}
      >
        <AbsoluteFill
          style={{ backgroundColor: DESIGN_TOKENS.colors.overlay.blackHold }}
        />
      </TransitionSeries.Sequence>,
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: DESIGN_TOKENS.colors.overlay.blackHold }}>
      {/* Layer 1: Timeline visual + kamera + vignette */}
      <TransitionSeries>{sequenceNodes}</TransitionSeries>

      {/* Layer 2: Judul pembuka 2 baris (0..75f) */}
      <OpeningTitle
        line1={episode.title.line1}
        line2={episode.title.line2}
        variant={episode.titleStyle ?? 'classic'}
      />

      {/* Layer 3: Subtitle (Frasa 2-3 kata V4 atau 1-kata klasik) */}
      {episode.subtitleMode === 'phrase' && episode.phrases ? (
        <PhraseSubtitle phrases={episode.phrases} />
      ) : (
        <KineticSubtitle words={episode.words} />
      )}

      {/* Layer 4: Audio 3-bus (VO + BGM ducking/silence drop + SFX Foley) */}
      <AudioMixer
        voSrc={episode.voSrc}
        bgmSrc={episode.bgmSrc}
        bgmBaseVolume={episode.bgmVolume}
        bgmSilenceRange={episode.bgmSilenceRange}
        bgmFadeOutEndFrame={bgmEndFrame}
        sfxCues={episode.sfxCues}
      />

      {/* Layer 5 (Opsional): Cover Thumbnail di frame awal (default 4 frame Flash Cover) */}
      {episode.coverThumbnail ? (
        <CoverThumbnail
          config={episode.coverThumbnail}
          line1={episode.title.line1}
          line2={episode.title.line2}
        />
      ) : null}
    </AbsoluteFill>
  );
};
