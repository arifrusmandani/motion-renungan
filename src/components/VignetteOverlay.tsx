import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { VignetteMode } from '../data/episode.schema';
import { DESIGN_TOKENS } from '../design/tokens';

interface VignetteOverlayProps {
  nightTint?: boolean;
  mode?: VignetteMode;
}

const SOFT_V6_VIGNETTE =
  'radial-gradient(ellipse 84% 84% at 50% 46%, rgba(0, 0, 0, 0) 56%, rgba(16, 11, 8, 0.22) 100%)';

const WARM_BLOOM_SHEEN =
  'radial-gradient(ellipse 90% 48% at 50% 8%, rgba(255, 226, 174, 0.08) 0%, rgba(255, 226, 174, 0) 72%)';

export const VignetteOverlay: React.FC<VignetteOverlayProps> = ({
  nightTint = false,
  mode = 'classic',
}) => {
  const frame = useCurrentFrame();
  // Subtle organic 35mm cinema grain shift (deterministic per frame)
  const grainX = ((frame * 37) % 120) - 60;
  const grainY = ((frame * 53) % 120) - 60;

  return (
    <>
      {nightTint ? (
        <AbsoluteFill
          style={{
            backgroundColor: DESIGN_TOKENS.colors.atmosphere.nightMultiply,
            opacity: 0.45,
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          }}
        />
      ) : null}
      {mode === 'softV4' ? (
        <AbsoluteFill
          style={{
            background: WARM_BLOOM_SHEEN,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      ) : null}
      {mode !== 'none' ? (
        <AbsoluteFill
          style={{
            background:
              mode === 'softV4'
                ? SOFT_V6_VIGNETTE
                : DESIGN_TOKENS.colors.atmosphere.vignetteGradient,
            pointerEvents: 'none',
          }}
        />
      ) : null}
      {/* Halus 35mm film grain V6 untuk menyatukan tekstur 3D cel-shaded seperti film animasi */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: 0.028,
          overflow: 'hidden',
          mixBlendMode: 'overlay',
        }}
      >
        <svg
          width="120%"
          height="120%"
          style={{ transform: `translate(${grainX}px, ${grainY}px)` }}
        >
          <filter id="v6-cinema-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#v6-cinema-grain)" />
        </svg>
      </AbsoluteFill>
    </>
  );
};
