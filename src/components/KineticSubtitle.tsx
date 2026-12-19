import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import type { WordCue } from '../data/episode.schema';
import { MOTION_TIMINGS, SUBTITLE_POP_EASING } from '../design/easings';
import { MONTSERRAT_FONT_FAMILY } from '../design/fonts';
import { DESIGN_TOKENS } from '../design/tokens';

interface KineticSubtitleProps {
  words: WordCue[];
}

export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const active = words.find((w) => frame >= w.startFrame && frame < w.endFrame);
  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const scale = interpolate(
    localFrame,
    [0, MOTION_TIMINGS.subtitlePopFrames],
    [MOTION_TIMINGS.subtitleStartScale, 1],
    {
      easing: SUBTITLE_POP_EASING,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  return (
    <div
      style={{
        position: 'absolute',
        top: DESIGN_TOKENS.typography.subtitle.topPercent,
        left: '50%',
        transform: `translate(-50%, -50%) scale(${scale})`,
        fontFamily: MONTSERRAT_FONT_FAMILY,
        fontWeight: 800,
        fontSize: DESIGN_TOKENS.typography.subtitle.fontSize,
        lineHeight: 1,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        color: active.highlight
          ? DESIGN_TOKENS.colors.overlay.subtitleHighlight
          : DESIGN_TOKENS.colors.overlay.subtitleDefault,
        WebkitTextStroke: `${DESIGN_TOKENS.typography.subtitle.strokeWidthPx}px ${DESIGN_TOKENS.colors.overlay.subtitleStroke}`,
        paintOrder: 'stroke fill',
        textShadow: DESIGN_TOKENS.typography.subtitle.shadow,
        pointerEvents: 'none',
      }}
    >
      {active.text}
    </div>
  );
};
