import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { resolveAssetSrc, type CoverThumbnailConfig } from '../data/episode.schema';
import {
  FRAUNCES_ITALIC_FONT_FAMILY,
  JAKARTA_FONT_FAMILY,
} from '../design/fonts';

interface CoverThumbnailProps {
  config: CoverThumbnailConfig;
  line1: string;
  line2: string;
}

/**
 * CoverThumbnail — Poster Cover 9:16 di frame awal video (default 4 frame Flash Cover)
 * - Ilustrasi 3D toon bebas teks di-generate via image-generator
 * - Tipografi judul editorial V4 dirender tajam via Remotion (bebas typo, konsisten antar episode)
 */
export const CoverThumbnail: React.FC<CoverThumbnailProps> = ({
  config,
  line1,
  line2,
}) => {
  const frame = useCurrentFrame();
  const duration = config.durationInFrames ?? 4;

  if (frame >= duration) return null;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0C1018', zIndex: 50 }}>
      {/* Ilustrasi cover penuh 9:16 */}
      <Img
        src={resolveAssetSrc(config.src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Gradient scrim atas & bawah agar judul tajam dan zona UI Shorts tetap bersih */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(10,14,24,0.82) 0%, rgba(10,14,24,0.52) 24%, rgba(10,14,24,0.0) 44%, rgba(10,14,24,0.0) 74%, rgba(10,14,24,0.72) 100%)',
        }}
      />

      {/* Zona Judul Atas (aman di bawah status bar YouTube Shorts / Reels) */}
      <div
        style={{
          position: 'absolute',
          top: '10.5%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingInline: 56,
          textAlign: 'center',
        }}
      >
        {config.badge ? (
          <div
            style={{
              marginBottom: 20,
              padding: '8px 24px',
              borderRadius: 999,
              backgroundColor: 'rgba(14, 18, 28, 0.72)',
              border: '1.5px solid rgba(246, 200, 110, 0.65)',
              fontFamily: JAKARTA_FONT_FAMILY,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: '0.16em',
              color: '#F6C86E',
              textTransform: 'uppercase',
              boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
            }}
          >
            {config.badge}
          </div>
        ) : null}

        <div
          style={{
            fontFamily: JAKARTA_FONT_FAMILY,
            fontWeight: 800,
            fontSize: 82,
            lineHeight: 1.06,
            letterSpacing: '-0.02em',
            color: '#FFFDF7',
            textShadow:
              '0 4px 18px rgba(0, 0, 0, 0.78), 0 10px 36px rgba(0, 0, 0, 0.55)',
          }}
        >
          {line1}
        </div>

        <div
          style={{
            marginTop: 10,
            fontFamily: FRAUNCES_ITALIC_FONT_FAMILY,
            fontWeight: 600,
            fontStyle: 'italic',
            fontSize: 56,
            lineHeight: 1.15,
            color: '#F8CE78',
            textShadow:
              '0 4px 16px rgba(0, 0, 0, 0.82), 0 0 28px rgba(248, 206, 120, 0.28)',
          }}
        >
          {line2}
        </div>

        {/* Garis aksen emas tipis */}
        <div
          style={{
            marginTop: 22,
            width: 110,
            height: 4,
            borderRadius: 4,
            background:
              'linear-gradient(90deg, rgba(248,206,120,0) 0%, #F8CE78 50%, rgba(248,206,120,0) 100%)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
