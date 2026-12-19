import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { MotorBebek3D } from './Ep12Sets3D';
import { getToonGradientMap } from './toonMaterials';

const OUTLINE = '#151921';

const ToonBox17: React.FC<{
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
        <mesh scale={[1.03, 1.03, 1.03]}>
          <boxGeometry args={args} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

export type OjolPhoneScreenMode = 'orderIncoming' | 'orderCancelled2019';

/**
 * SET 1: MACRO LAYAR HP OJOL DI STANG MOTOR (Shot 1 & Shot 10-11)
 * - Mode 'orderIncoming': 03:07 ORDER MASUK — Gerbang Pemakaman Umum -> IGD RS Umum (Sinta R. Rp 24.000)
 * - Mode 'orderCancelled2019': PESANAN DIBATALKAN — Akun 'Sinta R.' dinonaktifkan permanen sejak 14 Okt 2019
 */
export const LayarHPOjolMacroSet3D: React.FC<{
  frame: number;
  screenMode?: OjolPhoneScreenMode;
  alertRevealFrame?: number;
}> = ({ frame, screenMode = 'orderIncoming', alertRevealFrame = 0 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const phoneTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      if (screenMode === 'orderIncoming') {
        // Dark midnight ojol driver app UI
        ctx.fillStyle = '#0D1518';
        ctx.fillRect(0, 0, 480, 840);

        // Status bar jam 03:07
        ctx.fillStyle = '#142228';
        ctx.fillRect(0, 0, 480, 62);
        ctx.fillStyle = '#E8F7EE';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('03:07', 24, 41);
        ctx.fillStyle = '#53D68A';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ONLINE • 4G', 318, 40);

        // Green top banner: ORDER MASUK
        ctx.fillStyle = '#18A058';
        ctx.fillRect(22, 84, 436, 78);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('●  ORDER MASUK', 84, 134);

        // Dark stylized mini-map card
        ctx.fillStyle = '#16252C';
        ctx.fillRect(22, 182, 436, 200);
        // Subtle road grid lines
        ctx.strokeStyle = '#253D47';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(40, 225);
        ctx.lineTo(440, 225);
        ctx.moveTo(40, 325);
        ctx.lineTo(440, 325);
        ctx.moveTo(140, 190);
        ctx.lineTo(140, 375);
        ctx.moveTo(335, 190);
        ctx.lineTo(335, 375);
        ctx.stroke();
        // Glowing dashed route line from cemetery pin to ER pin
        ctx.strokeStyle = '#42E38C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(118, 325);
        ctx.lineTo(140, 225);
        ctx.lineTo(356, 225);
        ctx.stroke();
        // Green pickup pin
        ctx.fillStyle = '#3BE286';
        ctx.beginPath();
        ctx.arc(118, 325, 14, 0, Math.PI * 2);
        ctx.fill();
        // Red ER drop-off pin
        ctx.fillStyle = '#FF5252';
        ctx.beginPath();
        ctx.arc(356, 225, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B8D4DD';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('TPU Umum', 74, 362);
        ctx.fillText('IGD RS Umum', 292, 262);

        // Route Details Card
        ctx.fillStyle = '#152026';
        ctx.fillRect(22, 402, 436, 250);
        ctx.strokeStyle = '#27424A';
        ctx.lineWidth = 2;
        ctx.strokeRect(22, 402, 436, 250);

        // Pickup
        ctx.fillStyle = '#47DF89';
        ctx.beginPath();
        ctx.arc(54, 452, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8FAAB5';
        ctx.font = '18px sans-serif';
        ctx.fillText('TITIK JEMPUT (0,8 KM)', 80, 442);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 25px sans-serif';
        ctx.fillText('Gerbang Pemakaman Umum', 80, 474);

        // Drop-off
        ctx.fillStyle = '#FF5757';
        ctx.beginPath();
        ctx.arc(54, 540, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8FAAB5';
        ctx.font = '18px sans-serif';
        ctx.fillText('TUJUAN ANTAR', 80, 530);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 25px sans-serif';
        ctx.fillText('IGD RS Umum Daerah', 80, 562);

        // Passenger & Fare
        ctx.fillStyle = '#22333B';
        ctx.fillRect(40, 588, 400, 48);
        ctx.fillStyle = '#D9EDF5';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('Penumpang: Sinta R.', 54, 619);
        ctx.fillStyle = '#53E694';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Rp 24.000', 302, 620);

        // Big Green Accept CTA
        ctx.fillStyle = '#1BB563';
        ctx.fillRect(22, 682, 436, 98);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('TERIMA ORDER', 106, 744);
      } else {
        // CHILLING TWIST: PESANAN DIBATALKAN — Akun dinonaktifkan sejak 2019
        ctx.fillStyle = '#130D10';
        ctx.fillRect(0, 0, 480, 840);

        // Status bar jam 03:24
        ctx.fillStyle = '#241317';
        ctx.fillRect(0, 0, 480, 62);
        ctx.fillStyle = '#F5D6DA';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('03:24', 24, 41);
        ctx.fillStyle = '#FF6B6B';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PERINGATAN SISTEM', 242, 40);

        // Red Alert Banner
        ctx.fillStyle = '#C92434';
        ctx.fillRect(22, 88, 436, 96);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText('✕  PESANAN DIBATALKAN', 44, 147);

        // Main dark alert panel
        ctx.fillStyle = '#1D1418';
        ctx.fillRect(22, 212, 436, 444);
        ctx.strokeStyle = '#9E2A36';
        ctx.lineWidth = 4;
        ctx.strokeRect(22, 212, 436, 444);

        // Pale ghost avatar circle
        ctx.fillStyle = '#30242A';
        ctx.beginPath();
        ctx.arc(240, 294, 50, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#C9CFD4';
        ctx.beginPath();
        ctx.arc(240, 282, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(240, 332, 32, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = '#FFE3E6';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('Akun: Sinta R.', 144, 384);

        ctx.fillStyle = '#F2C8CE';
        ctx.font = '24px sans-serif';
        ctx.fillText('Akun pengguna ini telah', 102, 438);
        ctx.fillText('dinonaktifkan permanen sejak:', 68, 474);

        // Big chilling 2019 date box
        ctx.fillStyle = '#3B1117';
        ctx.fillRect(46, 502, 388, 76);
        ctx.strokeStyle = '#FF4D5E';
        ctx.lineWidth = 3;
        ctx.strokeRect(46, 502, 388, 76);
        ctx.fillStyle = '#FF6978';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('14 OKT 2019', 118, 553);

        // Reason badge
        ctx.fillStyle = '#D99BA2';
        ctx.font = 'bold 21px sans-serif';
        ctx.fillText('Alasan: Pengguna Meninggal Dunia', 60, 622);

        // Bottom dim button
        ctx.fillStyle = '#2B1F24';
        ctx.fillRect(22, 688, 436, 86);
        ctx.fillStyle = '#C7A9AE';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('TUTUP NOTIFIKASI', 114, 740);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [screenMode]);

  const trembleIntensity = screenMode === 'orderCancelled2019' ? 0.0055 : 0.0022;
  const trembleX = Math.sin(frame * 0.62) * trembleIntensity;
  const trembleY = Math.cos(frame * 0.78) * trembleIntensity;

  // Subtle flash flicker when red cancellation pops up
  const glowPulse =
    screenMode === 'orderCancelled2019'
      ? 1.9 + Math.sin((frame - alertRevealFrame) * 0.25) * 0.45
      : 1.7 + Math.sin(frame * 0.22) * 0.25;

  return (
    <group>
      {/* Latar malam berkabut gelap jauh di belakang (tidak menutupi HP) */}
      <mesh position={[0, 0, -2.0]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color={screenMode === 'orderCancelled2019' ? '#0C0D14' : '#09131C'} />
      </mesh>
      {/* Bokeh lampu jalanan 3 pagi di latar belakang */}
      {[
        [-0.78, 0.72, 0.22, screenMode === 'orderCancelled2019' ? '#E55A68' : '#7BC4D6', 0.2],
        [0.85, 0.45, 0.16, '#DDEAF5', 0.18],
        [-0.55, -0.58, 0.18, '#6DA9BE', 0.15],
        [0.72, -0.45, 0.2, screenMode === 'orderCancelled2019' ? '#FF4B5C' : '#5FD49A', 0.16],
      ].map(([bx, by, br, col, op], idx) => (
        <mesh key={idx} position={[bx as number, by as number, -1.7]}>
          <circleGeometry args={[br as number, 18]} />
          <meshBasicMaterial color={col as string} transparent opacity={op as number} />
        </mesh>
      ))}

      {/* Stang motor & dudukan holder HP di bawah-belakang */}
      <group position={[0, -0.42, -0.22]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.036, 0.036, 1.5, 14]} />
          <meshToonMaterial color="#252A32" gradientMap={gradientMap} />
        </mesh>
        {/* Grip karet kiri & kanan stang */}
        <mesh position={[-0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.048, 0.048, 0.36, 12]} />
          <meshToonMaterial color="#181B20" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.048, 0.048, 0.36, 12]} />
          <meshToonMaterial color="#181B20" gradientMap={gradientMap} />
        </mesh>
        {/* Leher braket holder HP */}
        <ToonBox17 args={[0.07, 0.34, 0.07]} color="#1D2228" position={[0, 0.22, 0.06]} />
      </group>

      {/* Smartphone di Holder Stang Motor */}
      <group position={[trembleX, 0.08 + trembleY, 0]} rotation={[0.05, -0.02, 0]}>
        {/* Cengkeraman braket holder HP di 4 sisi */}
        <ToonBox17 args={[0.56, 0.12, 0.055]} color="#1B1F26" position={[0, 0.05, -0.02]} outline />
        <ToonBox17 args={[0.14, 0.88, 0.045]} color="#1B1F26" position={[0, 0, -0.024]} />

        {/* Bodi Smartphone */}
        <ToonBox17 args={[0.48, 0.83, 0.03]} color="#1F242B" outline />
        {/* Layar Menyala Tajam */}
        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[0.44, 0.77]} />
          <meshBasicMaterial map={phoneTexture} />
        </mesh>
      </group>

      {/* Cahaya pendar layar ke sekitar stang */}
      <pointLight
        position={[0, 0.1, 0.9]}
        intensity={glowPulse}
        distance={5}
        color={screenMode === 'orderCancelled2019' ? '#FF7A85' : '#8CF5B8'}
      />
    </group>
  );
};

/**
 * Helper: Pohon Kamboja (Frangipani) Silhouette khas Pemakaman Indonesia
 */
const PohonKamboja3D: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Batang bercabang berliku */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 1.7, 10]} />
        <meshToonMaterial color="#2D3338" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-0.35, 1.72, 0.06]} rotation={[0, 0, 0.52]}>
        <cylinderGeometry args={[0.05, 0.085, 0.95, 8]} />
        <meshToonMaterial color="#2A3036" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.38, 1.76, -0.05]} rotation={[0, 0, -0.48]}>
        <cylinderGeometry args={[0.05, 0.085, 0.98, 8]} />
        <meshToonMaterial color="#2A3036" gradientMap={gradientMap} />
      </mesh>
      {/* Tajuk daun gelap + bintik bunga kamboja putih */}
      {[
        [-0.65, 2.2, 0.08, 0.48],
        [0.68, 2.25, -0.05, 0.52],
        [0.05, 2.45, 0.02, 0.58],
      ].map(([cx, cy, cz, r], i) => (
        <group key={i} position={[cx, cy, cz]}>
          <mesh>
            <dodecahedronGeometry args={[r, 0]} />
            <meshToonMaterial color="#1B2A2B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.14, 0.08, r * 0.72]}>
            <circleGeometry args={[0.055, 8]} />
            <meshBasicMaterial color="#F2F0DC" />
          </mesh>
          <mesh position={[-0.16, -0.05, r * 0.68]}>
            <circleGeometry args={[0.045, 8]} />
            <meshBasicMaterial color="#EBE7C8" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * SET 2: GERBANG PEMAKAMAN UMUM (TPU) JAM 3 PAGI BERKABUT (Shot 2 & Shot 3)
 */
export const GerbangPemakamanMalamSet3D: React.FC<{
  frame: number;
  gateSlightlyOpen?: boolean;
}> = ({ frame, gateSlightlyOpen = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Papan nama TPU pudar di atas pilar gerbang
  const signTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 140;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#2A3138';
      ctx.fillRect(0, 0, 512, 140);
      ctx.strokeStyle = '#6C7882';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, 496, 124);
      ctx.fillStyle = '#DCE4E8';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('PEMAKAMAN UMUM', 82, 66);
      ctx.fillStyle = '#9FB0BA';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('TPU  •  BUKA 24 JAM', 124, 108);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Kedipan tipis lampu jalan tua jam 3 pagi
  const lampFlicker =
    Math.sin(frame * 0.47) * Math.sin(frame * 1.13) > 0.78 ? 0.45 : 1.0;

  return (
    <group>
      {/* Langit malam gelap biru-kehijauan berkabut + bulan pucat */}
      <mesh position={[0, 3.2, -7.2]}>
        <planeGeometry args={[20, 12]} />
        <meshBasicMaterial color="#09131C" />
      </mesh>
      <mesh position={[-1.9, 4.4, -6.9]}>
        <circleGeometry args={[0.36, 24]} />
        <meshBasicMaterial color="#CFE3ED" transparent opacity={0.78} />
      </mesh>
      <mesh position={[-1.9, 4.4, -6.95]}>
        <circleGeometry args={[0.72, 24]} />
        <meshBasicMaterial color="#4B7B94" transparent opacity={0.22} />
      </mesh>

      {/* Tanah rumput gelap area pemakaman (di belakang gerbang) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -3.6]} receiveShadow>
        <planeGeometry args={[16, 6.4]} />
        <meshToonMaterial color="#141F22" gradientMap={gradientMap} />
      </mesh>

      {/* Jalan aspal malam lembap di depan gerbang */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.8]} receiveShadow>
        <planeGeometry args={[16, 4.6]} />
        <meshToonMaterial color="#1A212B" gradientMap={gradientMap} />
      </mesh>

      {/* Deretan batu nisan siluet di dalam area pemakaman */}
      {[
        [-2.2, -2.5, 0.56],
        [-1.35, -3.1, 0.62],
        [-0.4, -2.85, 0.52],
        [0.65, -3.4, 0.6],
        [1.55, -2.65, 0.54],
        [2.35, -3.2, 0.58],
        [-1.8, -4.2, 0.64],
        [0.15, -4.4, 0.58],
        [1.85, -4.1, 0.62],
      ].map(([nx, nz, nh], i) => (
        <group key={i} position={[nx, 0, nz]}>
          <ToonBox17 args={[0.34, 0.14, 0.62]} color="#2A343B" position={[0, 0.07, 0]} />
          <ToonBox17
            args={[0.22, nh, 0.09]}
            color="#3B474F"
            position={[0, nh * 0.5 + 0.08, -0.22]}
          />
        </group>
      ))}

      {/* Pohon kamboja berkabut di kiri & kanan belakang gerbang */}
      <PohonKamboja3D position={[-2.35, 0, -2.1]} scale={1.08} />
      <PohonKamboja3D position={[2.45, 0, -2.4]} scale={1.0} />

      {/* Tembok pagar batu tua kiri & kanan */}
      <ToonBox17 args={[3.4, 1.65, 0.28]} color="#2F3840" position={[-3.05, 0.82, -0.85]} outline />
      <ToonBox17 args={[3.4, 1.65, 0.28]} color="#2F3840" position={[3.05, 0.82, -0.85]} outline />

      {/* Dua Pilar Beton Besar Gerbang TPU */}
      <ToonBox17 args={[0.42, 2.55, 0.42]} color="#3F4B54" position={[-1.28, 1.27, -0.85]} outline />
      <ToonBox17 args={[0.52, 0.16, 0.52]} color="#51606B" position={[-1.28, 2.58, -0.85]} />
      <ToonBox17 args={[0.42, 2.55, 0.42]} color="#3F4B54" position={[1.28, 1.27, -0.85]} outline />
      <ToonBox17 args={[0.52, 0.16, 0.52]} color="#51606B" position={[1.28, 2.58, -0.85]} />

      {/* Gapura Lengkung Atas + Papan Nama PEMAKAMAN UMUM */}
      <ToonBox17 args={[3.15, 0.14, 0.24]} color="#2D363E" position={[0, 2.68, -0.85]} />
      <group position={[0, 2.98, -0.8]}>
        <ToonBox17 args={[2.18, 0.62, 0.08]} color="#252C33" outline />
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.08, 0.54]} />
          <meshBasicMaterial map={signTexture} />
        </mesh>
      </group>

      {/* Sayap Gerbang Besi Berkarat Kiri & Kanan (sedikit terbuka) */}
      <group position={[-1.08, 0, -0.85]} rotation={[0, gateSlightlyOpen ? -0.32 : 0, 0]}>
        <ToonBox17 args={[1.04, 0.06, 0.06]} color="#22262B" position={[0.52, 1.92, 0]} />
        <ToonBox17 args={[1.04, 0.06, 0.06]} color="#22262B" position={[0.52, 0.36, 0]} />
        {[0.12, 0.32, 0.52, 0.72, 0.92].map((bx) => (
          <group key={bx} position={[bx, 1.12, 0]}>
            <mesh>
              <cylinderGeometry args={[0.02, 0.02, 1.95, 8]} />
              <meshToonMaterial color="#292D32" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 1.04, 0]}>
              <coneGeometry args={[0.036, 0.14, 6]} />
              <meshToonMaterial color="#383430" gradientMap={gradientMap} />
            </mesh>
          </group>
        ))}
      </group>
      <group position={[1.08, 0, -0.85]} rotation={[0, gateSlightlyOpen ? 0.52 : 0, 0]}>
        <ToonBox17 args={[1.04, 0.06, 0.06]} color="#22262B" position={[-0.52, 1.92, 0]} />
        <ToonBox17 args={[1.04, 0.06, 0.06]} color="#22262B" position={[-0.52, 0.36, 0]} />
        {[-0.12, -0.32, -0.52, -0.72, -0.92].map((bx) => (
          <group key={bx} position={[bx, 1.12, 0]}>
            <mesh>
              <cylinderGeometry args={[0.02, 0.02, 1.95, 8]} />
              <meshToonMaterial color="#292D32" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 1.04, 0]}>
              <coneGeometry args={[0.036, 0.14, 6]} />
              <meshToonMaterial color="#383430" gradientMap={gradientMap} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Tiang Lampu Jalan Tua Berkedip di Kiri Gerbang */}
      <group position={[-1.95, 0, 0.45]}>
        <mesh position={[0, 1.85, 0]}>
          <cylinderGeometry args={[0.045, 0.065, 3.7, 10]} />
          <meshToonMaterial color="#2B323A" gradientMap={gradientMap} />
        </mesh>
        <ToonBox17 args={[0.78, 0.06, 0.06]} color="#2B323A" position={[0.35, 3.65, 0]} />
        <mesh position={[0.68, 3.56, 0]}>
          <sphereGeometry args={[0.11, 14, 12]} />
          <meshBasicMaterial color="#CBE8EE" transparent opacity={0.55 + lampFlicker * 0.45} />
        </mesh>
        <pointLight
          position={[0.68, 3.32, 0.25]}
          intensity={2.4 * lampFlicker}
          distance={9}
          decay={1.6}
          color="#BCE3EC"
        />
      </group>

      {/* Lapisan Kabut Dingin Melayang Pelan di Sekitar Gerbang */}
      {[
        [-1.2, 0.42, -1.65, 4.2, 0.72, 0.16],
        [1.1, 0.55, -0.55, 3.8, 0.65, 0.14],
        [-0.3, 0.28, 0.45, 4.6, 0.45, 0.11],
      ].map(([mx, my, mz, mw, mh, op], i) => {
        const drift = Math.sin(frame * 0.018 + i * 1.9) * 0.35;
        return (
          <mesh key={i} position={[mx + drift, my, mz]}>
            <planeGeometry args={[mw, mh]} />
            <meshBasicMaterial color="#7FAEC0" transparent opacity={op} depthWrite={false} />
          </mesh>
        );
      })}

      {/* Motor Bebek Ojol Berhenti di Depan Gerbang Pemakaman */}
      <MotorBebek3D
        position={[0.32, 0, 0.62]}
        rotationY={-0.38}
        headlightOn
        parkedStand
      />
    </group>
  );
};

/**
 * SET 3: JALAN SEPI MALAM BERKABUT + MOTOR OJOL MELAJU (Shot 4, 5, 7)
 * Motor berada tetap di origin [0, 0, 0] menghadap +Z agar actorsV4 duduk langsung di atas jok!
 * Garis jalan, ruko tutup, lampu jalan, dan kabut bergerak mundur (-Z) memberi sensasi melaju kencang!
 */
export const JalanSepiMalamOjolSet3D: React.FC<{
  frame: number;
  speed?: number;
  showDistantER?: boolean;
}> = ({ frame, speed = 1.0, showDistantER = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Papan neon merah IGD di kejauhan saat driver ngebut (Shot 7)
  const distantERTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 112;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#B81826';
      ctx.fillRect(0, 0, 256, 112);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, 240, 96);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 64px sans-serif';
      ctx.fillText('IGD', 68, 78);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const scroll = frame * 0.24 * speed;
  const wheelSpin = frame * 0.44 * speed;
  const engineVib = Math.sin(frame * 1.1) * 0.004;

  // Jarak papan IGD makin mendekat sepanjang Shot 7
  const erZ = interpolate(frame, [0, 210], [11.5, 5.2], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group>
      {/* Langit malam berkabut */}
      <mesh position={[0, 3.6, 12]}>
        <planeGeometry args={[28, 14]} />
        <meshBasicMaterial color="#081119" />
      </mesh>
      <mesh position={[0, 3.6, -12]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[28, 14]} />
        <meshBasicMaterial color="#081119" />
      </mesh>

      {/* Jalan aspal panjang */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 30]} />
        <meshToonMaterial color="#181F29" gradientMap={gradientMap} />
      </mesh>
      {/* Trotoar kiri & kanan */}
      <ToonBox17 args={[2.2, 0.16, 30]} color="#252E38" position={[-4.2, 0.08, 0]} castShadow={false} />
      <ToonBox17 args={[2.2, 0.16, 30]} color="#252E38" position={[4.2, 0.08, 0]} castShadow={false} />

      {/* Marka putih putus-putus jalan bergerak mundur (-Z) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const z = ((i * 2.5 - scroll) % 30 + 30) % 30 - 14;
        return (
          <mesh key={i} position={[0, 0.008, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.12, 1.15]} />
            <meshBasicMaterial color="#A8B8C6" transparent opacity={0.62} />
          </mesh>
        );
      })}

      {/* Deretan ruko rolling-door tutup & lampu jalan melintas di kiri & kanan */}
      {Array.from({ length: 6 }).map((_, i) => {
        const z = ((i * 5.2 - scroll) % 31.2 + 31.2) % 31.2 - 14;
        return (
          <group key={`row-${i}`} position={[0, 0, z]}>
            {/* Ruko kiri (rolling door tutup rapat) */}
            <ToonBox17 args={[2.2, 3.6, 4.4]} color="#1D2630" position={[-4.4, 1.8, 0]} castShadow={false} />
            <mesh position={[-3.28, 1.2, 0]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[3.2, 2.2]} />
              <meshToonMaterial color="#2D3944" gradientMap={gradientMap} />
            </mesh>
            {/* Ruko kanan */}
            <ToonBox17 args={[2.2, 3.6, 4.4]} color="#1A222B" position={[4.4, 1.8, 0]} castShadow={false} />
            <mesh position={[3.28, 1.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[3.2, 2.2]} />
              <meshToonMaterial color="#28333E" gradientMap={gradientMap} />
            </mesh>

            {/* Lampu jalan dingin melintas setiap 2 ruko */}
            {i % 2 === 0 ? (
              <group position={[-3.05, 0, 0]}>
                <mesh position={[0, 2.1, 0]}>
                  <cylinderGeometry args={[0.04, 0.055, 4.2, 8]} />
                  <meshBasicMaterial color="#262E38" />
                </mesh>
                <mesh position={[0.45, 4.05, 0]}>
                  <sphereGeometry args={[0.11, 12, 10]} />
                  <meshBasicMaterial color="#C5E6F2" />
                </mesh>
              </group>
            ) : null}
          </group>
        );
      })}

      {/* Garis-garis kabut & aroma melati tipis melintas di kanan-kiri motor */}
      {Array.from({ length: 8 }).map((_, i) => {
        const z = ((i * 3.1 - scroll * 1.15) % 24.8 + 24.8) % 24.8 - 10;
        const x = i % 2 === 0 ? -0.95 - (i % 3) * 0.25 : 0.95 + (i % 3) * 0.25;
        return (
          <mesh key={`mist-${i}`} position={[x, 0.55 + (i % 3) * 0.25, z]}>
            <planeGeometry args={[1.6, 0.36]} />
            <meshBasicMaterial color="#88BAC9" transparent opacity={0.14} depthWrite={false} />
          </mesh>
        );
      })}

      {/* Papan Merah IGD Bersinar di Kejauhan (Shot 7 saat driver tancap gas!) */}
      {showDistantER ? (
        <group position={[0.25, 2.15, erZ]}>
          {/* Siluet bangunan rumah sakit terang di kejauhan */}
          <ToonBox17 args={[5.8, 3.6, 1.2]} color="#253642" position={[0, -0.35, 0.85]} castShadow={false} />
          <mesh position={[0, -0.75, 0.22]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[2.8, 1.6]} />
            <meshBasicMaterial color="#E6F4FA" />
          </mesh>
          {/* Papan neon merah IGD menghadap balik ke driver (-Z) */}
          <mesh position={[0, 0.55, 0.2]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.65, 0.72]} />
            <meshBasicMaterial map={distantERTexture} />
          </mesh>
          <pointLight position={[0, 0.4, -0.6]} intensity={3.2} distance={10} color="#FF4C5B" />
        </group>
      ) : null}

      {/* Motor Bebek Ojol di Origin [0, 0, 0] — actorsV4 langsung duduk di atasnya! */}
      <group position={[0, engineVib, 0]}>
        <MotorBebek3D
          position={[0, 0, 0]}
          rotationY={0}
          wheelSpin={wheelSpin}
          headlightOn
        />
        {/* Sorot kerucut cahaya lampu depan ke aspal */}
        <mesh position={[0, 0.34, 2.4]} rotation={[Math.PI / 2 - 0.14, 0, 0]}>
          <coneGeometry args={[0.92, 3.4, 18, 1, true]} />
          <meshBasicMaterial
            color="#DDF0FF"
            transparent
            opacity={0.13}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <pointLight position={[0, 0.78, 1.45]} intensity={1.8} distance={6.5} color="#DFF2FF" />
      </group>
    </group>
  );
};

/**
 * SET 4: CLOSE-UP SPION MOTOR HOROR — JOK BELAKANG KOSONG (Shot 6 Ikonik!)
 * Mengikuti pola Z-layering terverifikasi dari Ep 13 (cangkang z=-0.16, kaca z=0.0, pantulan z=+0.06)
 * agar TIDAK ADA oklusi cangkang dan pantulan jok belakang kosong terlihat 100% jernih & bikin merinding!
 */
export const SpionHororKosongSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Getaran mesin motor melaju + lampu jalan lewat di pantulan spion
  const roadVibY = Math.sin(frame * 1.15) * 0.004;
  const roadVibX = Math.cos(frame * 0.88) * 0.003;
  const passingLampX = ((frame * 0.032) % 1.2) - 0.65;
  const eyeWide = interpolate(frame, [50, 120], [1.0, 1.26], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pupilShiftX = interpolate(frame, [25, 95], [0.005, -0.012], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group>
      {/* Latar malam jalanan gelap jauh di belakang dengan bokeh lampu dingin */}
      <mesh position={[0, 0, -2.2]}>
        <planeGeometry args={[6.5, 6.5]} />
        <meshBasicMaterial color="#09111A" />
      </mesh>
      {[
        [-0.85, 0.72, 0.24, '#6DA9C4', 0.2],
        [0.82, 0.48, 0.18, '#B8DCF0', 0.16],
        [-0.58, -0.62, 0.2, '#4F7C94', 0.15],
        [0.72, -0.52, 0.22, '#7AB4CF', 0.18],
      ].map(([bx, by, br, col, op], idx) => (
        <mesh
          key={idx}
          position={[(bx as number) + Math.sin(frame * 0.04 + idx) * 0.06, by as number, -1.9]}
        >
          <circleGeometry args={[br as number, 18]} />
          <meshBasicMaterial color={col as string} transparent opacity={op as number} />
        </mesh>
      ))}

      {/* Tangkai besi spion kanan motor */}
      <mesh position={[-0.38, -0.52, -0.14]} rotation={[0, 0, -0.44]} castShadow>
        <cylinderGeometry args={[0.024, 0.024, 0.88, 12]} />
        <meshToonMaterial color="#2A3038" gradientMap={gradientMap} />
      </mesh>

      {/* Rumah Spion Hitam + Kaca Cermin + Pantulan JOK BELAKANG KOSONG */}
      <group position={[roadVibX, 0.08 + roadVibY, 0]} rotation={[0.02, -0.03, 0.01]}>
        {/* Cangkang belakang spion di z = -0.16 (aman dari oklusi) */}
        <mesh scale={[1.24, 0.88, 0.16]} position={[0, 0, -0.16]}>
          <sphereGeometry args={[0.48, 28, 22]} />
          <meshToonMaterial color="#161A20" gradientMap={gradientMap} />
        </mesh>
        {/* Bingkai bevel hitam spion */}
        <mesh scale={[1.2, 0.85, 1]} position={[0, 0, 0.018]}>
          <torusGeometry args={[0.45, 0.034, 14, 36]} />
          <meshToonMaterial color="#272E38" gradientMap={gradientMap} />
        </mesh>

        {/* Permukaan kaca cermin malam dingin */}
        <mesh scale={[1.18, 0.83, 1]} position={[0, 0, 0.0]}>
          <circleGeometry args={[0.445, 36]} />
          <meshBasicMaterial color="#182532" />
        </mesh>

        {/* === PANTULAN DI DALAM KACA SPION (di z = +0.02 .. +0.07, semua rapi di dalam oval!) === */}
        {/* Langit & jalan aspal kosong berkabut di belakang motor (sisi kiri & tengah spion) */}
        <group position={[0, 0, 0.016]}>
          {/* Jalanan malam kosong menjauh */}
          <mesh position={[-0.08, -0.13, 0]} scale={[1.0, 0.55, 1]}>
            <circleGeometry args={[0.36, 28]} />
            <meshBasicMaterial color="#131B24" />
          </mesh>
          {/* Garis putih jalanan kosong di tengah */}
          <mesh position={[-0.14, -0.1, 0.005]} rotation={[0, 0, -0.22]}>
            <planeGeometry args={[0.025, 0.24]} />
            <meshBasicMaterial color="#6D8294" transparent opacity={0.55} />
          </mesh>
          {/* Kabut dingin tipis di atas jalanan kosong */}
          <mesh position={[-0.12, 0.04, 0.006]}>
            <planeGeometry args={[0.46, 0.14]} />
            <meshBasicMaterial color="#6FA6BC" transparent opacity={0.18} />
          </mesh>
          {/* Lampu jalan dingin melintas di kaca spion */}
          <mesh position={[passingLampX * 0.45 - 0.12, 0.14, 0.007]}>
            <circleGeometry args={[0.045, 14]} />
            <meshBasicMaterial color="#C8ECF8" transparent opacity={0.42} />
          </mesh>
        </group>

        {/* JOK BELAKANG MOTOR YANG KOSONG MELOMPONG (fokus utama kiri-bawah spion!) */}
        <group position={[-0.14, -0.13, 0.042]} rotation={[0.12, 0.25, -0.06]}>
          {/* Bodi samping biru-gelap belakang motor */}
          <mesh position={[0, -0.055, -0.01]}>
            <boxGeometry args={[0.25, 0.085, 0.04]} />
            <meshToonMaterial color="#273A4F" gradientMap={gradientMap} />
          </mesh>
          {/* Bantalan JOK HITAM KOSONG — jelas rata & tidak ada penumpang sama sekali! */}
          <mesh position={[0, 0.015, 0.005]}>
            <boxGeometry args={[0.26, 0.068, 0.055]} />
            <meshToonMaterial color="#2F343D" gradientMap={gradientMap} />
          </mesh>
          {/* Highlight tepi jok kosong agar siluet jok kosong langsung terbaca! */}
          <mesh position={[0, 0.05, 0.02]}>
            <boxGeometry args={[0.25, 0.01, 0.015]} />
            <meshBasicMaterial color="#7FA8BE" transparent opacity={0.55} />
          </mesh>
          {/* Behel pegangan besi perak kosong di ujung belakang jok */}
          <mesh position={[-0.14, 0.032, 0.01]}>
            <boxGeometry args={[0.05, 0.022, 0.04]} />
            <meshToonMaterial color="#AEB9C4" gradientMap={gradientMap} />
          </mesh>
        </group>

        {/* Sisi Kanan Spion: Bahu Jaket Ojol + Helm Hijau & Mata Driver yang Melotot Kaget! */}
        <group position={[0.21, 0.02, 0.055]} scale={[0.72, 0.72, 0.16]}>
          {/* Bahu jaket ojol hijau-hitam */}
          <mesh position={[0.04, -0.22, 0]} scale={[0.92, 0.56, 0.8]}>
            <sphereGeometry args={[0.19, 16, 12]} />
            <meshToonMaterial color="#246E43" gradientMap={gradientMap} />
          </mesh>
          {/* Kepala driver di dalam helm ojol */}
          <mesh position={[0, 0.04, 0.03]}>
            <sphereGeometry args={[0.19, 20, 16]} />
            <meshToonMaterial color="#D69E76" gradientMap={gradientMap} />
          </mesh>
          {/* Helm ojol hijau tua */}
          <mesh position={[0.02, 0.09, -0.02]} scale={[1.08, 0.94, 1.05]}>
            <sphereGeometry args={[0.21, 18, 14]} />
            <meshToonMaterial color="#1E5E39" gradientMap={gradientMap} />
          </mesh>
          {/* Alis naik kaget */}
          <mesh position={[-0.065, 0.11, 0.22]} rotation={[0, 0, 0.24]}>
            <boxGeometry args={[0.065, 0.015, 0.012]} />
            <meshBasicMaterial color="#1A1513" />
          </mesh>
          <mesh position={[0.055, 0.11, 0.22]} rotation={[0, 0, -0.24]}>
            <boxGeometry args={[0.065, 0.015, 0.012]} />
            <meshBasicMaterial color="#1A1513" />
          </mesh>
          {/* Mata melotot ngeri melirik ke arah jok kosong di kiri spion */}
          <mesh position={[-0.065, 0.05, 0.22]} scale={[eyeWide, eyeWide, 1]}>
            <circleGeometry args={[0.034, 14]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0.055, 0.05, 0.22]} scale={[eyeWide, eyeWide, 1]}>
            <circleGeometry args={[0.034, 14]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-0.065 + pupilShiftX, 0.048, 0.232]}>
            <circleGeometry args={[0.015, 12]} />
            <meshBasicMaterial color="#161210" />
          </mesh>
          <mesh position={[0.055 + pupilShiftX, 0.048, 0.232]}>
            <circleGeometry args={[0.015, 12]} />
            <meshBasicMaterial color="#161210" />
          </mesh>
        </group>

        {/* Garis kilau diagonal tipis kaca spion */}
        <mesh position={[-0.02, 0.16, 0.075]} rotation={[0, 0, -0.58]}>
          <planeGeometry args={[0.055, 0.44]} />
          <meshBasicMaterial color="#E6F5FF" transparent opacity={0.14} />
        </mesh>
      </group>

      {/* Cahaya fill biru dingin depan agar spion & jok kosong terlihat tajam */}
      <pointLight position={[0.2, 0.35, 1.8]} intensity={2.4} distance={6} color="#C8E8F8" />
    </group>
  );
};

/**
 * Helper: 1 Bunga Kamboja (5 kelopak putih bersih dengan pusat kuning pucat + tetes embun)
 */
const BungaKamboja3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position, rotationY = 0, scale = 1 }) => {
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={[scale, scale, scale]}>
      {/* 5 kelopak putih melingkar */}
      {[0, 1, 2, 3, 4].map((k) => {
        const ang = (k * Math.PI * 2) / 5;
        return (
          <group key={k} rotation={[0, ang, 0]}>
            <mesh position={[0.032, 0.008, 0]} rotation={[0.16, 0, 0.18]} scale={[1.35, 0.22, 0.78]}>
              <sphereGeometry args={[0.024, 10, 8]} />
              <meshBasicMaterial color="#FAF9F2" />
            </mesh>
          </group>
        );
      })}
      {/* Pusat bunga kuning pucat khas kamboja */}
      <mesh position={[0, 0.014, 0]} scale={[1, 0.45, 1]}>
        <sphereGeometry args={[0.016, 10, 8]} />
        <meshBasicMaterial color="#F3D96B" />
      </mesh>
      {/* Tetes embun mengilap di kelopak */}
      <mesh position={[0.034, 0.018, 0.008]}>
        <sphereGeometry args={[0.0055, 8, 8]} />
        <meshBasicMaterial color="#D8F3FF" />
      </mesh>
    </group>
  );
};

/**
 * SET 5: LOBI DROP-OFF IGD RUMAH SAKIT JAM 3 PAGI (Shot 8, 9, 12)
 * Teras IGD terang berlampu neon putih, papan merah IGD menyala, motor ojol terparkir,
 * dan opsional 3 kelopak bunga kamboja putih berembun di atas jok belakang yang kosong!
 */
export const LobiIGDRumahSakitSet3D: React.FC<{
  frame: number;
  showKambojaPetals?: boolean;
}> = ({ frame, showKambojaPetals = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Papan neon merah IGD di kanopi atas lobi
  const igdSignTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#C41A29';
      ctx.fillRect(0, 0, 640, 160);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 620, 140);
      // Palang merah/putih medis di kiri
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(46, 56, 54, 18);
      ctx.fillRect(64, 38, 18, 54);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 64px sans-serif';
      ctx.fillText('IGD', 132, 92);
      ctx.font = 'bold 24px sans-serif';
      ctx.fillStyle = '#FFE3E6';
      ctx.fillText('INSTALASI GAWAT DARURAT', 268, 84);
      ctx.font = '18px sans-serif';
      ctx.fillText('BUKA 24 JAM', 268, 114);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const dewShimmer = 0.6 + Math.sin(frame * 0.16) * 0.25;

  return (
    <group>
      {/* Latar malam di luar kanopi IGD */}
      <mesh position={[0, 3.2, -5.5]}>
        <planeGeometry args={[18, 10]} />
        <meshBasicMaterial color="#0D1620" />
      </mesh>

      {/* Lantai aspal driveway & lantai keramik teras IGD */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 1.4]} receiveShadow>
        <planeGeometry args={[14, 6]} />
        <meshToonMaterial color="#2C3540" gradientMap={gradientMap} />
      </mesh>
      <ToonBox17
        args={[7.2, 0.1, 2.8]}
        color="#CBD5DC"
        position={[0, -0.04, -1.35]}
        castShadow={false}
      />

      {/* Dinding depan gedung IGD (putih bersih + list teal medis) */}
      <ToonBox17 args={[7.4, 3.8, 0.24]} color="#DCE6EC" position={[0, 1.9, -2.45]} />
      <ToonBox17 args={[7.44, 0.72, 0.26]} color="#2F6E78" position={[0, 0.36, -2.44]} />

      {/* Pintu Kaca Otomatis IGD + Cahaya Interior Terang */}
      <group position={[0.45, 1.28, -2.3]}>
        <ToonBox17 args={[2.35, 2.48, 0.08]} color="#4B5A66" />
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.12, 2.3]} />
          <meshBasicMaterial color="#E6F4FA" />
        </mesh>
        {/* Garis tengah pintu geser kaca */}
        <ToonBox17 args={[0.05, 2.34, 0.04]} color="#5D6E7A" position={[0, 0, 0.055]} />
        {/* Strip stiker biru-merah standar pintu RS */}
        <mesh position={[0, -0.05, 0.05]}>
          <planeGeometry args={[2.12, 0.09]} />
          <meshBasicMaterial color="#2E7D8B" transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Jendela pos satpam di sebelah kiri pintu IGD */}
      <group position={[-1.95, 1.48, -2.3]}>
        <ToonBox17 args={[1.38, 1.18, 0.08]} color="#4B5A66" />
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.22, 1.02]} />
          <meshBasicMaterial color="#D4EBF2" />
        </mesh>
      </group>

      {/* Kanopi Teras IGD + Papan Merah IGD Menyala Terang */}
      <ToonBox17 args={[7.6, 0.22, 3.6]} color="#E6EDF2" position={[0, 3.15, -0.75]} />
      <ToonBox17 args={[0.24, 3.1, 0.24]} color="#C2CED6" position={[-3.2, 1.55, 0.85]} outline />
      <ToonBox17 args={[0.24, 3.1, 0.24]} color="#C2CED6" position={[3.2, 1.55, 0.85]} outline />

      {/* Papan Neon IGD Merah Besar di Bawah/Depan Kanopi */}
      <group position={[0.2, 2.65, -0.85]}>
        <ToonBox17 args={[2.68, 0.72, 0.1]} color="#7D141D" outline />
        <mesh position={[0, 0, 0.058]}>
          <planeGeometry args={[2.56, 0.64]} />
          <meshBasicMaterial map={igdSignTexture} />
        </mesh>
      </group>

      {/* Lampu Neon Putih Terang di Plafon Kanopi IGD */}
      {[-1.2, 1.2].map((lx, idx) => (
        <group key={idx} position={[lx, 3.01, -0.5]}>
          <mesh>
            <boxGeometry args={[0.92, 0.04, 0.14]} />
            <meshBasicMaterial color="#F4FAFF" />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.75, 0.1]} intensity={2.2} distance={8.5} color="#EEF8FF" />
      <pointLight position={[0.2, 2.55, -0.4]} intensity={1.1} distance={6} color="#FF6B78" />

      {/* Motor Bebek Ojol Terparkir di Lobi IGD (Jok Belakang Kosong!) */}
      <group position={[-0.18, 0, 0.28]} rotation={[0, 0.68, 0]}>
        <MotorBebek3D
          position={[0, 0, 0]}
          rotationY={0}
          headlightOn
          parkedStand
        />

        {/* STINGER SHOT 12: 3 Kelopak Bunga Kamboja Putih Berembun di Atas Jok Belakang Kosong! */}
        {showKambojaPetals ? (
          <group position={[0, 0.662, -0.34]}>
            <BungaKamboja3D position={[-0.032, 0, 0.055]} rotationY={0.35} scale={1.18} />
            <BungaKamboja3D position={[0.042, 0, -0.025]} rotationY={1.42} scale={1.12} />
            <BungaKamboja3D position={[-0.015, 0, -0.105]} rotationY={2.55} scale={1.06} />
            {/* Kilau embun tipis di sekitar kelopak di atas jok hitam yang kering */}
            {[
              [-0.06, 0.004, 0.01],
              [0.055, 0.004, 0.04],
              [0.01, 0.004, -0.05],
              [-0.045, 0.004, -0.08],
            ].map(([dx, dy, dz], i) => (
              <mesh key={i} position={[dx, dy, dz]}>
                <sphereGeometry args={[0.007, 8, 8]} />
                <meshBasicMaterial color="#D8F2FF" transparent opacity={dewShimmer} />
              </mesh>
            ))}
            {/* Spotlight kecil fokus ke 3 bunga kamboja agar berkilau kontras di jok hitam! */}
            <pointLight position={[0.05, 0.45, 0.08]} intensity={1.6} distance={2.5} color="#E6F5FF" />
          </group>
        ) : null}
      </group>
    </group>
  );
};
