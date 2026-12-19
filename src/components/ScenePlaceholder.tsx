import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { PlaceholderVisual } from '../data/episode.schema';
import { MONTSERRAT_FONT_FAMILY } from '../design/fonts';
import { DESIGN_TOKENS } from '../design/tokens';

interface ScenePlaceholderProps {
  visual?: PlaceholderVisual;
  shotId: string;
}

/**
 * Fallback visual bergaya cel-shaded stickman memakai palet HEX asli dari desain.md.
 * Dipakai saat shot belum diisi gambar/video final agar template langsung bisa di-preview.
 */
export const ScenePlaceholder: React.FC<ScenePlaceholderProps> = ({
  visual,
  shotId,
}) => {
  const { atmosphere, characters, props } = DESIGN_TOKENS.colors;
  const character = visual?.character ?? 'suami';
  const mood = visual?.mood ?? 'neutral';

  const bgWall =
    mood === 'night' ? atmosphere.nightHighlight : atmosphere.wallLit;
  const outline = atmosphere.toonOutline;

  const skinColor =
    character === 'istri' || character === 'istriTimeSkip'
      ? characters.istri.skin
      : character === 'ibu'
        ? characters.ibu.skin
        : characters.suami.skin;

  const bodyColor =
    character === 'istri'
      ? characters.istri.dressAct1
      : character === 'istriTimeSkip'
        ? characters.istri.dressTimeSkip
        : character === 'ibu'
          ? characters.ibu.shirt
          : characters.suami.shirt;

  const hijabColor =
    character === 'istri' || character === 'istriTimeSkip'
      ? characters.istri.hijab
      : character === 'ibu'
        ? characters.ibu.hijab
        : null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgWall,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Jendela latar bergaya interior rumah */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: 'absolute', inset: 0 }}
      >
        <rect x="0" y="0" width="1080" height="1920" fill={bgWall} />
        <rect
          x="130"
          y="230"
          width="820"
          height="580"
          fill={mood === 'night' ? '#2F3344' : '#B9B199'}
          stroke={outline}
          strokeWidth="12"
        />
        <line x1="540" y1="230" x2="540" y2="810" stroke={outline} strokeWidth="12" />
        <line x1="130" y1="520" x2="950" y2="520" stroke={outline} strokeWidth="12" />

        {/* Karakter Stickman Toon */}
        {character !== 'scene' ? (
          <g transform="translate(540, 910)">
            {/* Badan kapsul menyatu ke meja */}
            <path
              d="M -220 630 C -220 150, -155 20, 0 20 C 155 20, 220 150, 220 630 Z"
              fill={bodyColor}
              stroke={outline}
              strokeWidth="22"
            />
            {/* Kancing kemeja suami / ibu */}
            {character === 'suami' || character === 'ibu' ? (
              <>
                <circle
                  cx="0"
                  cy="210"
                  r="18"
                  fill={character === 'suami' ? '#FFFFFF' : '#484B22'}
                  stroke={outline}
                  strokeWidth="8"
                />
                <circle
                  cx="0"
                  cy="320"
                  r="18"
                  fill={character === 'suami' ? '#FFFFFF' : '#484B22'}
                  stroke={outline}
                  strokeWidth="8"
                />
              </>
            ) : null}

            {/* Lengan stick */}
            <path
              d="M -185 170 L -255 310 L -190 500"
              fill="none"
              stroke={outline}
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 185 170 L 255 310 L 190 500"
              fill="none"
              stroke={outline}
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Hijab luar (Istri / Ibu) */}
            {hijabColor ? (
              <ellipse
                cx="0"
                cy="-210"
                rx="275"
                ry="300"
                fill={hijabColor}
                stroke={outline}
                strokeWidth="22"
              />
            ) : null}

            {/* Kepala */}
            <ellipse
              cx="0"
              cy="-210"
              rx={hijabColor ? 200 : 255}
              ry={hijabColor ? 215 : 270}
              fill={skinColor}
              stroke={outline}
              strokeWidth="22"
            />

            {/* Rambut / peci suami */}
            {character === 'suami' ? (
              <path
                d="M -242 -300 C -210 -530, 210 -530, 242 -300 Z"
                fill={characters.suami.hair}
                stroke={outline}
                strokeWidth="16"
              />
            ) : null}

            {/* Mata */}
            <ellipse cx="-68" cy="-215" rx="22" ry="32" fill={outline} />
            <ellipse cx="68" cy="-215" rx="22" ry="32" fill={outline} />

            {/* Alis sesuai mood */}
            {mood === 'sad' || mood === 'shock' ? (
              <>
                <line
                  x1="-120"
                  y1="-268"
                  x2="-30"
                  y2="-292"
                  stroke={outline}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <line
                  x1="120"
                  y1="-268"
                  x2="30"
                  y2="-292"
                  stroke={outline}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <line
                  x1="-120"
                  y1="-282"
                  x2="-32"
                  y2="-272"
                  stroke={outline}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <line
                  x1="120"
                  y1="-282"
                  x2="32"
                  y2="-272"
                  stroke={outline}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Kumis suami */}
            {character === 'suami' ? (
              <path
                d="M -55 -132 Q -25 -158 0 -140 Q 25 -158 55 -132 Q 30 -116 0 -128 Q -30 -116 -55 -132 Z"
                fill={outline}
              />
            ) : null}

            {/* Mulut */}
            {mood === 'warm' ? (
              <path
                d="M -50 -105 Q 0 -65 50 -105"
                fill="none"
                stroke={outline}
                strokeWidth="14"
                strokeLinecap="round"
              />
            ) : mood === 'sad' ? (
              <path
                d="M -45 -85 Q 0 -122 45 -85"
                fill="none"
                stroke={outline}
                strokeWidth="14"
                strokeLinecap="round"
              />
            ) : (
              <line
                x1="-38"
                y1="-98"
                x2="38"
                y2="-98"
                stroke={outline}
                strokeWidth="14"
                strokeLinecap="round"
              />
            )}
          </g>
        ) : (
          /* Scene insert placeholder (mangkuk rawon / kluwek) */
          <g transform="translate(540, 860)">
            <ellipse
              cx="0"
              cy="60"
              rx="250"
              ry="140"
              fill={props.ceramicCream}
              stroke={outline}
              strokeWidth="20"
            />
            <ellipse
              cx="0"
              cy="55"
              rx="210"
              ry="105"
              fill={props.rawonBroth}
              stroke={outline}
              strokeWidth="10"
            />
            <ellipse cx="-65" cy="50" rx="45" ry="28" fill={props.kluwek} />
            <ellipse cx="45" cy="70" rx="45" ry="28" fill={props.kluwek} />
            <ellipse cx="25" cy="18" rx="42" ry="26" fill={props.kluwek} />
            <circle cx="-10" cy="48" r="14" fill={props.rawonScallion} />
            <circle cx="95" cy="38" r="12" fill={props.rawonScallion} />
          </g>
        )}

        {/* Meja taplak kotak-kotak di bagian bawah */}
        <rect
          x="0"
          y="1530"
          width="1080"
          height="390"
          fill={props.tableclothCream}
          stroke={outline}
          strokeWidth="14"
        />
        {[0, 1, 2, 3, 4, 5].map((col) => (
          <React.Fragment key={col}>
            <rect
              x={col * 180}
              y="1536"
              width="90"
              height="190"
              fill={props.tableclothRed}
              opacity="0.88"
            />
            <rect
              x={col * 180 + 90}
              y="1726"
              width="90"
              height="194"
              fill={props.tableclothRed}
              opacity="0.88"
            />
          </React.Fragment>
        ))}
      </svg>

      {/* Badge kecil penanda placeholder (hapus otomatis saat assetSrc diisi) */}
      <div
        style={{
          position: 'absolute',
          bottom: 56,
          left: 48,
          right: 48,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 22px',
          borderRadius: 12,
          backgroundColor: 'rgba(20, 0, 23, 0.72)',
          color: '#FFFFFF',
          fontFamily: MONTSERRAT_FONT_FAMILY,
          fontSize: 22,
          letterSpacing: '0.02em',
        }}
      >
        <span>
          {shotId.toUpperCase()} · {visual?.label ?? 'PLACEHOLDER'}
        </span>
        <span style={{ color: DESIGN_TOKENS.colors.overlay.subtitleHighlight }}>
          {visual?.note ?? 'Ganti dengan assetSrc'}
        </span>
      </div>
    </AbsoluteFill>
  );
};
