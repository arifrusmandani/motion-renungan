import React from 'react';
import { Audio, interpolate, Sequence } from 'remotion';
import { resolveAssetSrc, type SfxCue } from '../data/episode.schema';
import {
  BGM_DROP_EASING,
  BGM_SWELL_EASING,
  MOTION_TIMINGS,
} from '../design/easings';
import { DESIGN_TOKENS } from '../design/tokens';

interface AudioMixerProps {
  voSrc?: string;
  bgmSrc?: string;
  bgmBaseVolume?: number;
  bgmSilenceRange?: [number, number];
  bgmFadeOutEndFrame?: number;
  sfxCues: SfxCue[];
}

export const AudioMixer: React.FC<AudioMixerProps> = ({
  voSrc,
  bgmSrc,
  bgmBaseVolume = DESIGN_TOKENS.audio.bgmVolumeDuringVo,
  bgmSilenceRange,
  bgmFadeOutEndFrame,
  sfxCues,
}) => {
  const bgmVolume = (f: number) => {
    let vol: number = bgmBaseVolume;

    if (bgmSilenceRange) {
      const [dropStart, dropEnd] = bgmSilenceRange;
      const outEnd = dropStart + MOTION_TIMINGS.bgmDropOutFrames;
      const swellEnd = dropEnd + MOTION_TIMINGS.bgmSwellInFrames;

      if (f >= dropStart && f < outEnd) {
        vol *= interpolate(f, [dropStart, outEnd], [1, 0], {
          easing: BGM_DROP_EASING,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
      } else if (f >= outEnd && f < dropEnd) {
        vol = 0;
      } else if (f >= dropEnd && f < swellEnd) {
        vol *= interpolate(f, [dropEnd, swellEnd], [0, 1], {
          easing: BGM_SWELL_EASING,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
      }
    }

    if (bgmFadeOutEndFrame) {
      const cutStart = bgmFadeOutEndFrame - MOTION_TIMINGS.bgmEndCutFrames;
      if (f >= cutStart) {
        vol *= interpolate(f, [cutStart, bgmFadeOutEndFrame], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
      }
    }

    return vol;
  };

  return (
    <>
      {voSrc ? (
        <Audio src={resolveAssetSrc(voSrc)} volume={DESIGN_TOKENS.audio.voVolume} />
      ) : null}

      {bgmSrc ? (
        <Audio src={resolveAssetSrc(bgmSrc)} volume={bgmVolume} loop />
      ) : null}

      {sfxCues.map((cue) => {
        const baseVol = cue.volume ?? DESIGN_TOKENS.audio.sfxDefaultVolume;
        const dur = cue.durationInFrames ?? 60;
        const smoothAmbience = dur >= 90;
        return (
          <Sequence
            key={cue.id}
            from={cue.startFrame}
            durationInFrames={cue.durationInFrames}
            layout="none"
          >
            <Audio
              src={resolveAssetSrc(cue.src)}
              loop={smoothAmbience}
              volume={(localF) => {
                if (!smoothAmbience) return baseVol;
                const fadeIn = interpolate(localF, [0, 15], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const fadeOut = interpolate(localF, [dur - 20, dur], [1, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return baseVol * Math.min(fadeIn, fadeOut);
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};
