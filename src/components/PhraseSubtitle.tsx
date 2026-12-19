import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import type { PhraseCue } from '../data/episode.schema';
import { JAKARTA_FONT_FAMILY } from '../design/fonts';

interface PhraseSubtitleProps {
  phrases: PhraseCue[];
}

/**
 * Subtitle Frasa Pendek V4 (2-3 kata per layar, Sentence Case sinematik ala film pendek):
 * - Tidak berkedip cepat per 1 kata; mengalir tenang per frasa ucapan alami.
 * - Masuk dengan animasi naik halus 5 frame (asymmetric out-cubic).
 * - Dialog karakter ditandai tanda petik lembut dan warna krem hangat.
 */
export const PhraseSubtitle: React.FC<PhraseSubtitleProps> = ({ phrases }) => {
  const frame = useCurrentFrame();
  const active = phrases.find((p) => frame >= p.startFrame && frame < p.endFrame);
  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const remaining = active.endFrame - frame;

  const enterProgress = interpolate(localFrame, [0, 5], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = interpolate(remaining, [0, 3], [0.65, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enterProgress, [0, 1], [10, 0]);
  const opacity = interpolate(enterProgress, [0, 1], [0.22, 1]) * exitOpacity;

  const isDialogue = active.speaker === 'dialogue';
  const baseColor = isDialogue ? '#FFF4DE' : '#FFFDF9';
  const highlightColor = '#FFD166';

  return (
    <div
      style={{
        position: 'absolute',
        top: '77.5%',
        left: '50%',
        width: '88%',
        maxWidth: 940,
        transform: `translate(-50%, -50%) translateY(${translateY}px)`,
        opacity,
        fontFamily: JAKARTA_FONT_FAMILY,
        fontWeight: 800,
        fontStyle: isDialogue ? 'italic' : 'normal',
        fontSize: 62,
        lineHeight: 1.22,
        letterSpacing: '-0.012em',
        textAlign: 'center',
        color: baseColor,
        WebkitTextStroke: '7px #1B1410',
        paintOrder: 'stroke fill',
        textShadow: '0px 5px 18px rgba(12, 8, 6, 0.58)',
        pointerEvents: 'none',
      }}
    >
      {isDialogue ? <span style={{ color: '#FFD98E' }}>“</span> : null}
      {active.tokens.map((tok, idx) => (
        <React.Fragment key={`${active.startFrame}-${idx}`}>
          {idx > 0 ? ' ' : ''}
          <span
            style={{
              color: tok.highlight ? highlightColor : baseColor,
            }}
          >
            {tok.text}
          </span>
        </React.Fragment>
      ))}
      {isDialogue ? <span style={{ color: '#FFD98E' }}>”</span> : null}
    </div>
  );
};
