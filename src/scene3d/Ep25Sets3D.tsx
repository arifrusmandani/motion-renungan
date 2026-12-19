import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#161B22';

const ToonBox25: React.FC<{
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  outline?: boolean;
}> = ({
  args,
  color,
  position,
  rotation,
  castShadow = true,
  receiveShadow = true,
  outline = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        <boxGeometry args={args} />
        <meshToonMaterial color={color} gradientMap={gradientMap} />
      </mesh>
      {outline ? (
        <mesh scale={[1.025, 1.025, 1.025]}>
          <boxGeometry args={args} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

/**
 * SET 1: INTERIOR LIFT KANTOR + KORIDOR GELAP LANTAI 13 (Shots 1, 2, 4, 5, 6, 7, 8, 9, 11, 12)
 * - Kabin lift baja brush-steel, handrail logam, lampu neon plafon berkedip, layar LED lantai di atas pintu
 * - Pintu besi geser ganda animasi buka / macet bergetar / tutup rapat di Z = -1.14
 * - Di balik pintu (Z = -1.2 .. -8.8): koridor kantor tua gelap lantai 13 dengan neon cyan berkedip & kaca ruang rapat
 */
export const InteriorLiftKoridor13Set3D: React.FC<{
  frame: number;
  floorLabel?: '16' | '15' | '14' | '13' | 'G' | 'countdownTo13';
  doorMode?: 'closed' | 'opening' | 'open' | 'closingJam';
  doorFrames?: [number, number];
  flickerLight?: boolean;
  showCorridor?: boolean;
  cctvMode?: boolean;
}> = ({
  frame,
  floorLabel = '13',
  doorMode = 'closed',
  doorFrames = [20, 120],
  flickerLight = false,
  showCorridor = true,
  cctvMode = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Hitung angka LED lantai aktif
  const activeFloorText = useMemo(() => {
    if (floorLabel !== 'countdownTo13') return floorLabel;
    if (frame < 55) return '16';
    if (frame < 110) return '15';
    if (frame < 165) return '14';
    return '13';
  }, [floorLabel, frame]);

  const isFloor13 = activeFloorText === '13';

  // Tekstur LED Lantai di atas pintu lift
  const ledTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#0B0E13';
      ctx.fillRect(0, 0, 256, 96);
      ctx.strokeStyle = '#3A4552';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, 250, 90);
      ctx.fillStyle = isFloor13 ? '#FF3B3B' : '#FFAE42';
      ctx.font = 'bold 54px monospace';
      ctx.fillText(isFloor13 ? '▼ 13' : `▼ ${activeFloorText}`, 52, 66);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [activeFloorText, isFloor13]);

  // Tekstur panel tombol kecil di dinding kanan lift
  const miniPanelTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#3B444E';
      ctx.fillRect(0, 0, 128, 360);
      ctx.strokeStyle = '#6A7685';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 120, 352);
      const btns = ['16', '15', '14', '12', '11', '10', '8', '5', '2', 'G'];
      btns.forEach((b, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = 38 + col * 52;
        const cy = 48 + row * 56;
        ctx.fillStyle = b === 'G' ? '#FFD27A' : '#1E252D';
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9BA8B5';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = b === 'G' ? '#181C22' : '#E2EAF2';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(b, cx, cy + 6);
      });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Progres bukaan pintu lift (0 = tertutup rapat, 1 = terbuka penuh 0.64m per daun)
  let doorOpen = 0;
  if (doorMode === 'open') {
    doorOpen = 1;
  } else if (doorMode === 'opening') {
    doorOpen = interpolate(frame, [doorFrames[0], doorFrames[1]], [0, 1], {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (doorMode === 'closingJam') {
    const mid = doorFrames[0] + (doorFrames[1] - doorFrames[0]) * 0.62;
    if (frame < mid) {
      // Macet & bergetar saat panik pencet tombol tutup!
      doorOpen = 0.88 - Math.abs(Math.sin(frame * 0.72)) * 0.14;
    } else {
      doorOpen = interpolate(frame, [mid, doorFrames[1]], [0.85, 0], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
  }

  // Kedipan lampu neon deterministik
  const flickerWave = flickerLight
    ? Math.sin(frame * 1.15) * Math.cos(frame * 2.45) > 0.58
      ? 0.22
      : 1.0
    : 1.0;

  const corridorFlicker =
    Math.sin(frame * 0.85) * Math.sin(frame * 2.1) > 0.62 ? 0.18 : 1.0;

  const cabinWallColor = cctvMode ? '#4A5952' : '#586472';
  const cabinLightColor = cctvMode ? '#B8E8CC' : isFloor13 ? '#9EC8D8' : '#E6EFF8';

  return (
    <group>
      {/* === LANTAI KABIN LIFT (Granit Gelap) === */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[2.35, 2.35]} />
        <meshToonMaterial color={cctvMode ? '#242D28' : '#262E38'} gradientMap={gradientMap} />
      </mesh>
      {/* Garis nat granit */}
      {[-0.6, 0, 0.6].map((gx) => (
        <mesh key={gx} rotation={[-Math.PI / 2, 0, 0]} position={[gx, 0.003, 0]}>
          <planeGeometry args={[0.015, 2.3]} />
          <meshBasicMaterial color="#1A2028" />
        </mesh>
      ))}

      {/* === DINDING KIRI KABIN (X = -1.16) === */}
      <ToonBox25
        args={[0.1, 2.6, 2.36]}
        color={cabinWallColor}
        position={[-1.16, 1.3, 0]}
        castShadow={false}
      />
      {/* Handrail logam kiri */}
      <mesh position={[-1.04, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.85, 10]} />
        <meshToonMaterial color="#A8B5C4" gradientMap={gradientMap} />
      </mesh>

      {/* === DINDING KANAN KABIN (X = +1.16) + PANEL TOMBOL LIFT === */}
      <ToonBox25
        args={[0.1, 2.6, 2.36]}
        color={cabinWallColor}
        position={[1.16, 1.3, 0]}
        castShadow={false}
      />
      {/* Handrail logam kanan */}
      <mesh position={[1.04, 0.9, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.45, 10]} />
        <meshToonMaterial color="#A8B5C4" gradientMap={gradientMap} />
      </mesh>
      {/* Panel Tombol di sisi kanan dekat pintu */}
      <mesh position={[1.1, 1.24, -0.78]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.24, 0.66]} />
        <meshBasicMaterial map={miniPanelTex} />
      </mesh>

      {/* === DINDING BELAKANG KABIN (Z = +1.16, hanya tampil jika kamera tidak di belakang Z>+1.2) === */}
      <ToonBox25
        args={[2.36, 2.6, 0.1]}
        color={cctvMode ? '#3D4C45' : '#4C5866'}
        position={[0, 1.3, 1.36]}
        castShadow={false}
      />
      {/* Panel cermin lebar dinding belakang */}
      <mesh position={[0, 1.5, 1.3]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.65, 1.25]} />
        <meshToonMaterial color={cctvMode ? '#526A60' : '#738599'} gradientMap={gradientMap} />
      </mesh>

      {/* === PLAFON KABIN & LAMPU NEON BERKEDIP (kecuali CCTV mode agar kamera atas tidak terhalang) === */}
      {!cctvMode ? (
        <group position={[0, 2.58, 0]}>
          <ToonBox25 args={[2.4, 0.1, 2.6]} color="#2E3640" castShadow={false} />
          <mesh position={[0, -0.055, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.45, 0.55]} />
            <meshBasicMaterial
              color={flickerWave > 0.5 ? (isFloor13 ? '#C2E4EE' : '#F2F7FC') : '#384652'}
            />
          </mesh>
        </group>
      ) : null}

      {/* === KUSEN PINTU DEPAN LIFT (Z = -1.15) + LAYAR LED LANTAI === */}
      <ToonBox25 args={[0.48, 2.6, 0.16]} color="#3E4854" position={[-0.92, 1.3, -1.16]} />
      <ToonBox25 args={[0.48, 2.6, 0.16]} color="#3E4854" position={[0.92, 1.3, -1.16]} />
      <ToonBox25 args={[1.42, 0.44, 0.16]} color="#3E4854" position={[0, 2.38, -1.16]} />
      {/* Layar LED Merah di atas pintu lift (menghadap ke dalam kabin +Z) */}
      <mesh position={[0, 2.35, -1.07]}>
        <planeGeometry args={[0.44, 0.16]} />
        <meshBasicMaterial map={ledTexture} />
      </mesh>

      {/* === DAUN PINTU BESI GESER GANDA LIFT (Z = -1.16) === */}
      <ToonBox25
        args={[0.7, 2.18, 0.06]}
        color={cctvMode ? '#5A6B62' : '#768494'}
        position={[-0.355 - doorOpen * 0.62, 1.09, -1.16]}
        outline
      />
      <ToonBox25
        args={[0.7, 2.18, 0.06]}
        color={cctvMode ? '#5A6B62' : '#768494'}
        position={[0.355 + doorOpen * 0.62, 1.09, -1.16]}
        outline
      />

      {/* === KORIDOR KANTOR TUA GELAP LANTAI 13 (DI BALIK PINTU LIFT, Z = -1.25 .. -9.0) === */}
      {showCorridor ? (
        <group position={[0, 0, -1.24]}>
          {/* Lantai ubin koridor kotor gelap */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -4.0]} receiveShadow>
            <planeGeometry args={[3.4, 8.2]} />
            <meshToonMaterial color="#1A2428" gradientMap={gradientMap} />
          </mesh>
          {/* Plafon koridor */}
          <ToonBox25 args={[3.5, 0.12, 8.2]} color="#161D22" position={[0, 2.75, -4.0]} castShadow={false} />
          {/* Dinding kiri koridor + partisi kaca ruang rapat gelap */}
          <ToonBox25 args={[0.14, 2.8, 8.2]} color="#202A30" position={[-1.65, 1.4, -4.0]} castShadow={false} />
          {[-1.8, -3.6, -5.4].map((gz, i) => (
            <group key={i} position={[-1.56, 1.35, gz]}>
              <mesh rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[1.4, 1.65]} />
                <meshBasicMaterial color="#0D171C" />
              </mesh>
              <ToonBox25 args={[0.04, 1.72, 0.06]} color="#2E3B44" position={[0.02, 0, -0.72]} />
            </group>
          ))}
          {/* Dinding kanan koridor + pintu kantor tua */}
          <ToonBox25 args={[0.14, 2.8, 8.2]} color="#202A30" position={[1.65, 1.4, -4.0]} castShadow={false} />
          {[-2.4, -4.8].map((gz, i) => (
            <ToonBox25
              key={i}
              args={[0.06, 2.15, 0.96]}
              color="#2A333B"
              position={[1.56, 1.08, gz]}
            />
          ))}
          {/* Dinding ujung koridor gelap gulita */}
          <ToonBox25 args={[3.5, 2.8, 0.16]} color="#12181C" position={[0, 1.4, -8.0]} castShadow={false} />

          {/* Lampu Neon Tua Cyan-Hijau Berkedip di Tengah Koridor */}
          <group position={[0, 2.66, -3.2]}>
            <ToonBox25 args={[0.14, 0.05, 1.1]} color="#2B363E" />
            <mesh position={[0, -0.035, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.08, 1.0]} />
              <meshBasicMaterial
                color={corridorFlicker > 0.5 ? '#8FF0E6' : '#1E3436'}
              />
            </mesh>
            <pointLight
              position={[0, -0.25, 0]}
              intensity={1.65 * corridorFlicker}
              distance={7.5}
              color="#6EDCD4"
            />
          </group>
        </group>
      ) : null}

      {/* Pencahayaan dalam kabin lift */}
      <pointLight
        position={[0, 2.35, 0.05]}
        intensity={(cctvMode ? 1.4 : 1.55) * flickerWave}
        distance={6.5}
        color={cabinLightColor}
      />
      {isFloor13 ? (
        <pointLight
          position={[0, 2.25, -0.85]}
          intensity={0.75}
          distance={3.5}
          color="#FF4242"
        />
      ) : null}
    </group>
  );
};

/**
 * SET 2: MACRO PANEL TOMBOL LIFT — "11, 12, 14, 15 (TANPA 13!) + LED MERAH 13" (Shots 3 & 8)
 */
export const PanelTombolLiftMacroSet3D: React.FC<{
  frame: number;
  mashCloseButton?: boolean;
}> = ({ frame, mashCloseButton = false }) => {
  const pulseRed = 0.72 + Math.sin(frame * 0.25) * 0.28;
  const mashActive = mashCloseButton && Math.sin(frame * 1.65) > 0;

  const panelTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 820;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Pelat stainless steel disikat
      const grad = ctx.createLinearGradient(0, 0, 512, 820);
      grad.addColorStop(0, '#54606E');
      grad.addColorStop(0.5, '#6C7987');
      grad.addColorStop(1, '#444F5C');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 820);

      // Garis gores halus logam
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 2;
      for (let y = 12; y < 820; y += 14) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }

      // Bingkai pelat
      ctx.strokeStyle = '#2B333C';
      ctx.lineWidth = 14;
      ctx.strokeRect(10, 10, 492, 800);

      // Layar LED Merah di atas: ▼ 13
      ctx.fillStyle = '#090C10';
      ctx.fillRect(66, 48, 380, 138);
      ctx.strokeStyle = '#2E3945';
      ctx.lineWidth = 6;
      ctx.strokeRect(66, 48, 380, 138);
      ctx.fillStyle = '#FF3838';
      ctx.font = 'bold 92px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('▼ 13', 256, 146);

      // Grid Tombol Lantai: 16, 15, 14, 12, 11, 10 (JELAS TIDAK ADA 13!)
      const rows: Array<[string, string]> = [
        ['15', '16'],
        ['12', '14'],
        ['10', '11'],
        ['G', '><'],
      ];
      rows.forEach((pair, r) => {
        pair.forEach((label, c) => {
          const cx = c === 0 ? 156 : 356;
          const cy = 278 + r * 124;
          const isGapRow = label === '12' || label === '14';
          const isClose = label === '><';
          const isG = label === 'G';

          // Cincin tombol
          ctx.fillStyle = '#1E252D';
          ctx.beginPath();
          ctx.arc(cx, cy, 48, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle =
            isClose && mashActive
              ? '#FF5454'
              : isG
                ? '#FFD166'
                : isGapRow
                  ? '#DCE6F2'
                  : '#8C99A6';
          ctx.lineWidth = isClose && mashActive ? 9 : isG ? 7 : 5;
          ctx.stroke();

          ctx.fillStyle =
            isClose && mashActive
              ? '#FF7070'
              : isG
                ? '#FFE39C'
                : '#F0F5FA';
          ctx.font = 'bold 38px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(label, cx, cy + 13);
        });
      });

      // Label kecil di bawah tombol 12 & 14
      ctx.fillStyle = 'rgba(255, 195, 195, 0.85)';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('MAX 1200 KG • 16 PERSONS', 256, 768);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [mashActive]);

  return (
    <group>
      {/* Dinding belakang gelap */}
      <mesh position={[0, 0, -0.4]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial color="#182028" />
      </mesh>
      {/* Pelat Panel Logam 3D */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.08, 1.72, 0.08]} />
        <meshBasicMaterial map={panelTexture} />
      </mesh>
      {/* Kilau merah LED 13 berdenyut */}
      <pointLight
        position={[0, 0.56, 0.45]}
        intensity={1.3 * pulseRed}
        distance={3.2}
        color="#FF3B3B"
      />
      <pointLight
        position={[0.3, -0.45, 0.55]}
        intensity={mashActive ? 1.5 : 0.4}
        distance={2.5}
        color={mashActive ? '#FF5252' : '#D4E4F4'}
      />
    </group>
  );
};

/**
 * SET 3: LOBI SATPAM KANTOR MALAM + MEJA MONITOR CCTV LIFT (Shot 10)
 */
export const LobiSatpamKantorMalamSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Layar CCTV kecil di meja satpam (menampilkan rekaman lift hijau)
  const cctvDeskTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#0D1E16';
      ctx.fillRect(0, 0, 256, 160);
      ctx.strokeStyle = '#387A56';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 248, 152);
      // Siluet 2 orang di lift pada monitor CCTV
      ctx.fillStyle = '#6AD99B';
      ctx.beginPath();
      ctx.arc(105, 68, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(88, 86, 34, 48);
      // Sosok pucat berdiri tepat di belakangnya!
      ctx.fillStyle = '#D8FFE6';
      ctx.beginPath();
      ctx.arc(154, 58, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(136, 76, 36, 56);
      ctx.fillStyle = '#FF4C4C';
      ctx.font = 'bold 14px monospace';
      ctx.fillText('● REC  CAM-04 LIFT', 14, 24);
      ctx.fillStyle = '#9BF5BF';
      ctx.fillText('23:19:08  FL-13', 14, 146);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const recBlink = Math.floor(frame / 15) % 2 === 0;

  return (
    <group>
      {/* Lantai marmer lobi malam */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshToonMaterial color="#2C3540" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang lobi + pintu lift lobby di kiri */}
      <ToonBox25 args={[9, 3.8, 0.2]} color="#252E38" position={[0, 1.9, -2.5]} castShadow={false} />
      {/* Pintu lift lantai G di latar belakang kiri */}
      <ToonBox25 args={[1.3, 2.25, 0.08]} color="#687685" position={[-2.1, 1.12, -2.38]} outline />
      {/* Papan nama "SECURITY" di belakang meja */}
      <ToonBox25 args={[1.55, 0.34, 0.06]} color="#1A222B" position={[0.4, 2.2, -2.36]} />

      {/* Meja Resepsionis Satpam */}
      <group position={[0.25, 0, -0.45]}>
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 1.04, 0.72]} />
          <meshToonMaterial map={woodTex} color="#4A3A2E" gradientMap={gradientMap} />
        </mesh>
        <ToonBox25 args={[2.2, 0.07, 0.82]} color="#2D3540" position={[0, 1.06, 0]} outline />

        {/* Monitor CCTV Besar di atas meja satpam */}
        <group position={[-0.45, 1.38, 0.05]} rotation={[0, 0.38, 0]}>
          <ToonBox25 args={[0.64, 0.42, 0.05]} color="#1B222A" outline />
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[0.58, 0.36]} />
            <meshBasicMaterial map={cctvDeskTex} />
          </mesh>
          <ToonBox25 args={[0.08, 0.16, 0.06]} color="#1B222A" position={[0, -0.26, -0.02]} />
          {recBlink ? (
            <pointLight position={[0, 0, 0.3]} intensity={0.75} distance={2.2} color="#58E695" />
          ) : null}
        </group>

        {/* Lampu Meja Satpam hangat */}
        <group position={[0.68, 1.1, -0.05]}>
          <ToonBox25 args={[0.14, 0.04, 0.14]} color="#2B333C" />
          <ToonBox25 args={[0.03, 0.28, 0.03]} color="#3E4854" position={[0, 0.15, 0]} />
          <mesh position={[-0.04, 0.3, 0]} rotation={[0, 0, 0.25]}>
            <coneGeometry args={[0.12, 0.14, 12]} />
            <meshToonMaterial color="#3A4A5A" gradientMap={gradientMap} />
          </mesh>
          <pointLight position={[-0.08, 0.2, 0.08]} intensity={1.35} distance={4.5} color="#FFE0A3" />
        </group>
      </group>

      {/* Cahaya lobi redup malam */}
      <pointLight position={[0, 3.2, 0.8]} intensity={1.1} distance={9} color="#B8D2EC" />
    </group>
  );
};
