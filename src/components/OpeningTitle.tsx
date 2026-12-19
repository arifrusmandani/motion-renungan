import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { MOTION_TIMINGS } from '../design/easings';
import {
  FRAUNCES_ITALIC_FONT_FAMILY,
  JAKARTA_FONT_FAMILY,
  MONTSERRAT_FONT_FAMILY,
} from '../design/fonts';
import { DESIGN_TOKENS } from '../design/tokens';

interface OpeningTitleProps {
  line1: string;
  line2: string;
  variant?: 'classic' | 'warmEditorialV4';
}

export const OpeningTitle: React.FC<OpeningTitleProps> = ({
  line1,
  line2,
  variant = 'classic',
}) => {
  const frame = useCurrentFrame();
  const { titleFadeInFrames, titleHoldEndFrame, titleEndFrame } = MOTION_TIMINGS;

  if (frame > titleEndFrame) return null;

  const opacity = interpolate(
    frame,
    [0, titleFadeInFrames, titleHoldEndFrame, titleEndFrame],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  if (variant === 'warmEditorialV4') {
    const rise = interpolate(frame, [0, 16], [18, 0], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const line2Rise = interpolate(frame, [4, 20], [16, 0], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const line2Opacity = interpolate(
      frame,
      [4, 18, titleHoldEndFrame, titleEndFrame],
      [0, 1, 1, 0],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      },
    );

    return (
      <div
        style={{
          position: 'absolute',
          top: '13.5%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          paddingInline: 56,
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            opacity,
            transform: `translateY(${rise}px)`,
            fontFamily: JAKARTA_FONT_FAMILY,
            fontWeight: 800,
            fontSize: 72,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            lineHeight: 1.05,
            color: '#FFFDF8',
            WebkitTextStroke: '6px #2A1C12',
            paintOrder: 'stroke fill',
            textShadow: '0px 6px 20px rgba(24, 14, 6, 0.45)',
          }}
        >
          {line1}
        </div>
        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Rise}px)`,
            fontFamily: FRAUNCES_ITALIC_FONT_FAMILY,
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 66,
            lineHeight: 1.08,
            color: '#FFD269',
            WebkitTextStroke: '5px #2A1C12',
            paintOrder: 'stroke fill',
            textShadow: '0px 6px 20px rgba(24, 14, 6, 0.45)',
          }}
        >
          {line2}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: DESIGN_TOKENS.typography.title.topPercent,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: DESIGN_TOKENS.typography.title.gap,
        opacity,
        fontFamily: MONTSERRAT_FONT_FAMILY,
        fontWeight: 800,
        textTransform: 'uppercase',
        textAlign: 'center',
        lineHeight: 1.02,
        letterSpacing: '-0.01em',
        textShadow: DESIGN_TOKENS.typography.title.shadow,
        paddingInline: 48,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontSize: DESIGN_TOKENS.typography.title.line1Size,
          color: DESIGN_TOKENS.colors.overlay.titlePrimary,
        }}
      >
        {line1}
      </div>
      <div
        style={{
          fontSize: DESIGN_TOKENS.typography.title.line2Size,
          color: DESIGN_TOKENS.colors.overlay.titleAccent,
        }}
      >
        {line2}
      </div>
    </div>
  );
};
