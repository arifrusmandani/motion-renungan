import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { MONTSERRAT_FONT_FAMILY } from '../design/fonts';

export interface CameraHudConfig {
  mode: 'selfieFlash' | 'detectTwoFaces' | 'sleepRecordingPlayback' | 'cctvNightVision';
  /** Frame lokal saat flash shutter (selfieFlash), kotak wajah ke-2 (detectTwoFaces), atau alert lemari terbuka (sleepRecordingPlayback). */
  triggerAtFrame?: number;
  /** Frame lokal saat grafik audio mikrofon HP melonjak merah (bisikan terekam!). */
  micSpikeAtFrame?: number;
  /** Posisi kotak wajah ke-1 / area lemari dalam % layar [left, top, width, height]. */
  face1Box?: [number, number, number, number];
  /** Posisi kotak wajah ke-2 dalam % layar. */
  face2Box?: [number, number, number, number];
  timeLabel?: string;
  /** Detik awal jam CCTV (mis. 02:14:32 -> baseSeconds=32, basePrefix='02:14') untuk mode cctvNightVision. */
  cctvBasePrefix?: string;
  cctvBaseSeconds?: number;
  /** Label kamera CCTV (mis. 'CAM-02 • DAPUR'). */
  cctvCamLabel?: string;
  /** Tampilkan badge merah "GERAKAN TERDETEKSI" di sudut atas. */
  cctvMotionBadge?: boolean;
}

/**
 * Overlay HUD Kamera Depan Smartphone (Horor Teknologi — Ep 5):
 * - Grid viewfinder tipis, indikator REC, tombol shutter bawah, dan kotak face-detection hidup.
 * - Pada mode 'detectTwoFaces', kotak merah ke-2 tiba-tiba mengunci tepat pada bayangan di belakang bahu
 *   disertai banner peringatan: "KAMERA DEPAN MENDETEKSI 2 WAJAH"!
 */
export const CameraHudOverlay: React.FC<{ config: CameraHudConfig }> = ({ config }) => {
  const frame = useCurrentFrame();
  const trigger = config.triggerAtFrame ?? 22;
  const secondActive = config.mode === 'detectTwoFaces' && frame >= trigger;

  const face1 = config.face1Box ?? [36, 30, 34, 24];
  const face2 = config.face2Box ?? [12, 22, 26, 20];

  // Crisp shutter flash for selfieFlash mode
  const flashOpacity =
    config.mode === 'selfieFlash'
      ? interpolate(frame, [trigger, trigger + 2, trigger + 11], [0, 0.85, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Alert pulse when 2nd face locks on!
  const alertPulse = secondActive ? 0.82 + 0.18 * Math.sin((frame - trigger) * 0.45) : 0;
  const secondBoxScale = secondActive
    ? interpolate(frame, [trigger, trigger + 6], [1.28, 1.0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const recBlink = Math.floor(frame / 14) % 2 === 0;

  // Mode khusus Ep 23: Rekaman Live CCTV Night-Vision Sudut Atas Dapur!
  if (config.mode === 'cctvNightVision') {
    const baseSec = config.cctvBaseSeconds ?? 32;
    const elapsedSec = Math.floor(frame / 30);
    const totalSec = baseSec + elapsedSec;
    const mmOffset = Math.floor(totalSec / 60);
    const ss = String(totalSec % 60).padStart(2, '0');
    const prefixParts = (config.cctvBasePrefix ?? '02:14').split(':');
    const hh = prefixParts[0] ?? '02';
    const mm = String((parseInt(prefixParts[1] ?? '14', 10) + mmOffset) % 60).padStart(2, '0');
    const liveClock = `${hh}:${mm}:${ss}`;
    const camLabel = config.cctvCamLabel ?? 'CAM-02 • DAPUR';
    const showMotion = config.cctvMotionBadge ?? false;

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', fontFamily: MONTSERRAT_FONT_FAMILY }}>
        {/* Tint night-vision kehijauan dingin halus */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(18, 48, 32, 0.14)',
            mixBlendMode: 'screen',
          }}
        />
        {/* Garis scanlines CCTV tipis */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 4px, rgba(0,0,0,0.16) 5px, rgba(0,0,0,0.16) 6px)',
            opacity: 0.55,
          }}
        />
        {/* 4 Corner Viewfinder Brackets */}
        {[
          { top: 38, left: 38, borderTop: '4px solid rgba(190,235,205,0.68)', borderLeft: '4px solid rgba(190,235,205,0.68)' },
          { top: 38, right: 38, borderTop: '4px solid rgba(190,235,205,0.68)', borderRight: '4px solid rgba(190,235,205,0.68)' },
          { bottom: 38, left: 38, borderBottom: '4px solid rgba(190,235,205,0.68)', borderLeft: '4px solid rgba(190,235,205,0.68)' },
          { bottom: 38, right: 38, borderBottom: '4px solid rgba(190,235,205,0.68)', borderRight: '4px solid rgba(190,235,205,0.68)' },
        ].map((st, idx) => (
          <div key={idx} style={{ position: 'absolute', width: 52, height: 52, ...st }} />
        ))}

        {/* Top Bar: REC + CAM-02 + Live Ticking Clock */}
        <div
          style={{
            position: 'absolute',
            top: 56,
            left: 62,
            right: 62,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#DCF7E4',
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: '0.06em',
            textShadow: '0 2px 8px rgba(0,0,0,0.9)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 15,
                height: 15,
                borderRadius: '50%',
                backgroundColor: '#FF2E3B',
                opacity: recBlink ? 1 : 0.28,
                boxShadow: '0 0 12px #FF2E3B',
              }}
            />
            <span>REC · {camLabel}</span>
          </div>
          <span style={{ fontFamily: 'monospace', fontSize: 26, color: '#ECFBF0' }}>
            {liveClock}
          </span>
        </div>

        {/* Sub-label Night Vision / Motion Alert */}
        <div
          style={{
            position: 'absolute',
            top: 98,
            left: 62,
            right: 62,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.05em',
            color: 'rgba(182, 224, 196, 0.85)',
            textShadow: '0 2px 6px rgba(0,0,0,0.85)',
          }}
        >
          <span>IR NIGHT VISION • NO AUDIO</span>
          {showMotion ? (
            <span
              style={{
                backgroundColor: 'rgba(185, 22, 34, 0.88)',
                color: '#FFFFFF',
                padding: '4px 12px',
                borderRadius: 6,
                fontSize: 17,
                fontWeight: 900,
                opacity: recBlink ? 1 : 0.65,
              }}
            >
              ● MOTION
            </span>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  // Mode khusus Ep 8: Playback Rekaman Video Tidur dari HP di Meja Belajar!
  if (config.mode === 'sleepRecordingPlayback') {
    const wardrobeAlert = frame >= (config.triggerAtFrame ?? 9999);
    const micSpike =
      config.micSpikeAtFrame !== undefined && frame >= config.micSpikeAtFrame;
    const wardrobeBox = config.face1Box ?? [58, 17, 34, 44];

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', fontFamily: MONTSERRAT_FONT_FAMILY }}>
        {/* Scanlines tipis & corner viewfinder brackets khas rekaman HP malam hari */}
        <div
          style={{
            position: 'absolute',
            inset: 28,
            border: '2px solid rgba(160, 205, 240, 0.24)',
            borderRadius: 18,
          }}
        />

        {/* Top Playback Header Bar */}
        <div
          style={{
            position: 'absolute',
            top: 46,
            left: 48,
            right: 48,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'rgba(8, 13, 22, 0.78)',
            border: '2px solid rgba(124, 224, 244, 0.35)',
            borderRadius: 14,
            padding: '14px 24px',
            color: '#EAF4FF',
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: '0.05em',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#FF3344',
                opacity: recBlink ? 1 : 0.35,
                boxShadow: '0 0 10px #FF3344',
              }}
            />
            <span>PLAYBACK REKAMAN HP · {config.timeLabel ?? '03:15:12'}</span>
          </div>
          <span style={{ color: '#EFC051', fontSize: 20 }}>1.0x</span>
        </div>

        {/* Alert Gerakan Pintu Lemari Terbuka Sendiri */}
        {wardrobeAlert && !micSpike ? (
          <div
            style={{
              position: 'absolute',
              left: `${wardrobeBox[0]}%`,
              top: `${wardrobeBox[1]}%`,
              width: `${wardrobeBox[2]}%`,
              height: `${wardrobeBox[3]}%`,
              border: '4px dashed rgba(255, 62, 76, 0.88)',
              borderRadius: 14,
              boxShadow: '0 0 22px rgba(255, 50, 68, 0.45)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -38,
                right: 0,
                backgroundColor: '#B81422',
                color: '#FFFFFF',
                padding: '5px 14px',
                borderRadius: 8,
                fontSize: 18,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              PINTU LEMARI TERBUKA
            </div>
          </div>
        ) : null}

        {/* Lonjakan Grafik Audio Mikrofon HP Saat Bisikan Terekam (di atas area aman, bebas dari subtitle bawah!) */}
        {micSpike ? (
          <div
            style={{
              position: 'absolute',
              top: 124,
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: 'rgba(155, 14, 26, 0.92)',
              border: '3px solid #FF7580',
              borderRadius: 16,
              padding: '14px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              boxShadow: '0 10px 28px rgba(0,0,0,0.65)',
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 23,
                fontWeight: 900,
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
              }}
            >
              MIC HP · SUARA DEKAT!
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, height: 34 }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((b) => {
                const h = 10 + Math.abs(Math.sin(frame * 0.48 + b * 0.9)) * 24;
                return (
                  <div
                    key={b}
                    style={{
                      width: 6,
                      height: h,
                      borderRadius: 3,
                      backgroundColor: b % 2 === 0 ? '#FFE169' : '#FFFFFF',
                    }}
                  />
                );
              })}
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', fontFamily: MONTSERRAT_FONT_FAMILY }}>
      {/* Subtle 3x3 camera rule-of-thirds grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(200,235,255,0.08) 1px, transparent 1px), ' +
            'linear-gradient(to bottom, rgba(200,235,255,0.08) 1px, transparent 1px)',
          backgroundSize: '33.33% 33.33%',
        }}
      />

      {/* Top Camera Status Bar */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: '#E6F4FF',
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: '0.06em',
          textShadow: '0 2px 8px rgba(0,0,0,0.85)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: secondActive ? '#FF2E3B' : '#7CE0F4',
              opacity: recBlink ? 1 : 0.35,
              boxShadow: secondActive ? '0 0 12px #FF2E3B' : '0 0 10px #7CE0F4',
            }}
          />
          <span>KAMERA DEPAN · {config.timeLabel ?? '01:04'}</span>
        </div>
        <div style={{ color: '#FF7D85' }}>14%</div>
      </div>

      {/* Top Horror Notification Pill: "KAMERA DEPAN MENDETEKSI 2 WAJAH" */}
      {secondActive ? (
        <div
          style={{
            position: 'absolute',
            top: 112,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(176, 16, 28, 0.92)',
            border: '3px solid #FF6B74',
            borderRadius: 16,
            padding: '16px 32px',
            color: '#FFFFFF',
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
            boxShadow: '0 10px 30px rgba(0,0,0,0.65)',
            opacity: alertPulse,
          }}
        >
          ! MENDETEKSI 2 WAJAH
        </div>
      ) : null}

      {/* Face 1 Detection Reticle (Protagonist) */}
      <div
        style={{
          position: 'absolute',
          left: `${face1[0]}%`,
          top: `${face1[1]}%`,
          width: `${face1[2]}%`,
          height: `${face1[3]}%`,
          border: `4px solid ${secondActive ? '#EFC051' : 'rgba(155, 232, 245, 0.85)'}`,
          borderRadius: 14,
          boxShadow: '0 0 18px rgba(124,224,244,0.35)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -34,
            left: 0,
            backgroundColor: 'rgba(10, 18, 28, 0.82)',
            color: secondActive ? '#EFC051' : '#9BE8F5',
            padding: '4px 12px',
            borderRadius: 6,
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          WAJAH 1
        </div>
      </div>

      {/* Face 2 Detection Reticle — SNAPS ONTO THE SHADOW ENTITY BEHIND HIS SHOULDER! */}
      {secondActive ? (
        <div
          style={{
            position: 'absolute',
            left: `${face2[0]}%`,
            top: `${face2[1]}%`,
            width: `${face2[2]}%`,
            height: `${face2[3]}%`,
            transform: `scale(${secondBoxScale})`,
            border: '5px solid #FF2E3B',
            borderRadius: 14,
            boxShadow: '0 0 28px rgba(255, 46, 59, 0.8)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -36,
              left: 0,
              backgroundColor: '#C91220',
              color: '#FFFFFF',
              padding: '4px 14px',
              borderRadius: 6,
              fontSize: 19,
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            WAJAH 2 ?
          </div>
        </div>
      ) : null}

      {/* Bottom Camera Shutter Ring */}
      <div
        style={{
          position: 'absolute',
          bottom: 58,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 96,
          height: 96,
          borderRadius: '50%',
          border: '6px solid rgba(255,255,255,0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            backgroundColor: secondActive ? 'rgba(255,46,59,0.85)' : 'rgba(255,255,255,0.88)',
          }}
        />
      </div>

      {/* Crisp White Shutter Flash */}
      {flashOpacity > 0 ? (
        <AbsoluteFill style={{ backgroundColor: '#FFFFFF', opacity: flashOpacity }} />
      ) : null}
    </AbsoluteFill>
  );
};
