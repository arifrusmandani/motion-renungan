import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1E1B18';

let _softGlowTex24: THREE.CanvasTexture | null = null;
function getSoftGlowTexture24(): THREE.CanvasTexture {
  if (_softGlowTex24) return _softGlowTex24;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 122);
    grad.addColorStop(0, 'rgba(255,255,255,0.88)');
    grad.addColorStop(0.48, 'rgba(255,255,255,0.34)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  _softGlowTex24 = tex;
  return tex;
}

const ToonBox24: React.FC<{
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

function createOfficeClockTexture(mode: '17:00' | '08:30', secondSweepRad?: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#26303B';
    ctx.beginPath();
    ctx.arc(256, 256, 246, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F7F9FB';
    ctx.beginPath();
    ctx.arc(256, 256, 218, 0, Math.PI * 2);
    ctx.fill();

    // Tick marks & numbers
    ctx.fillStyle = '#1E2730';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let h = 1; h <= 12; h++) {
      const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(String(h), 256 + Math.cos(ang) * 168, 256 + Math.sin(ang) * 168);
    }

    const hourAngle =
      mode === '08:30'
        ? ((8 + 30 / 60) / 12) * Math.PI * 2 - Math.PI / 2
        : (5 / 12) * Math.PI * 2 - Math.PI / 2;
    const minAngle =
      mode === '08:30'
        ? (30 / 60) * Math.PI * 2 - Math.PI / 2
        : -Math.PI / 2;

    // Jarum jam
    ctx.strokeStyle = '#1C242C';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(hourAngle) * 108, 256 + Math.sin(hourAngle) * 108);
    ctx.stroke();

    // Jarum menit
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(minAngle) * 154, 256 + Math.sin(minAngle) * 154);
    ctx.stroke();

    // Jarum detik merah
    const secAng = secondSweepRad ?? -Math.PI / 2;
    ctx.strokeStyle = '#D93B3B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(secAng) * 172, 256 + Math.sin(secAng) * 172);
    ctx.stroke();

    ctx.fillStyle = '#D93B3B';
    ctx.beginPath();
    ctx.arc(256, 256, 12, 0, Math.PI * 2);
    ctx.fill();

    // Label digital kecil di bawah
    ctx.fillStyle = mode === '08:30' ? '#2B6E52' : '#B93434';
    ctx.font = 'bold 46px monospace';
    ctx.fillText(mode, 256, 355);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * SET 1: KANTOR OPEN-SPACE MODERN INDONESIA (Shot 1, 3, 4, 5, 11, 12)
 */
export const KantorOpenSpaceSet3D: React.FC<{
  frame: number;
  timeMode?: 'deadlineAfternoon' | 'warmMorning' | 'warmFivePm';
  showCoffeeOnArifDesk?: boolean;
  arifLaptopClosed?: boolean;
}> = ({
  frame,
  timeMode = 'deadlineAfternoon',
  showCoffeeOnArifDesk = false,
  arifLaptopClosed = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const clockTex = useMemo(
    () => createOfficeClockTexture(timeMode === 'warmMorning' ? '08:30' : '17:00'),
    [timeMode],
  );

  const skyColor =
    timeMode === 'warmMorning'
      ? '#9BC6E8'
      : timeMode === 'warmFivePm'
        ? '#E69F64'
        : '#6F8299';

  return (
    <group>
      {/* Lantai kantor abu-krem bersih */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.5]} receiveShadow>
        <planeGeometry args={[9.5, 8.5]} />
        <meshToonMaterial color="#D5D8DC" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang kantor + jendela besar kota */}
      <ToonBox24 args={[9.5, 3.6, 0.16]} color="#E6E9ED" position={[0, 1.8, -2.35]} />
      <ToonBox24 args={[0.16, 3.6, 8.5]} color="#DCE0E5" position={[-3.4, 1.8, 0.5]} />
      <ToonBox24 args={[0.16, 3.6, 8.5]} color="#DCE0E5" position={[3.4, 1.8, 0.5]} />

      {/* Jendela kaca besar di dinding belakang kiri-tengah */}
      <ToonBox24 args={[3.2, 1.65, 0.08]} color="#495460" position={[-1.05, 1.85, -2.26]} />
      <mesh position={[-1.05, 1.85, -2.21]}>
        <planeGeometry args={[3.02, 1.48]} />
        <meshBasicMaterial color={skyColor} />
      </mesh>
      {/* Siluet gedung kota di luar jendela */}
      {[
        [-1.95, 1.45, 0.45, 0.72],
        [-1.32, 1.55, 0.52, 0.92],
        [-0.62, 1.48, 0.48, 0.78],
        [-0.02, 1.58, 0.44, 0.96],
      ].map(([bx, by, bw, bh], i) => (
        <mesh key={i} position={[bx, by, -2.19]}>
          <planeGeometry args={[bw, bh]} />
          <meshBasicMaterial color={timeMode === 'warmMorning' ? '#6D8AA8' : '#4C586A'} />
        </mesh>
      ))}

      {/* JAM DINDING KANTOR BESAR (17:00 atau 08:30) di dinding belakang kanan */}
      <mesh position={[1.15, 2.02, -2.24]}>
        <circleGeometry args={[0.38, 32]} />
        <meshBasicMaterial map={clockTex} />
      </mesh>

      {/* === MEJA KERJA KIRI (Bima & Rekan Kantor, duduk di Z = -0.58 menghadap +Z) === */}
      <group position={[-0.92, 0, 0.05]}>
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 0.06, 0.74]} />
          <meshToonMaterial map={woodTex} color="#C7A680" gradientMap={gradientMap} />
        </mesh>
        {[-0.64, 0.64].map((lx, idx) => (
          <ToonBox24 key={idx} args={[0.07, 0.72, 0.64]} color="#464E58" position={[lx, 0.36, 0]} />
        ))}
        {/* Laptop terbuka rekan kerja */}
        <ToonBox24 args={[0.38, 0.02, 0.26]} color="#2F3640" position={[-0.18, 0.78, -0.05]} />
        <ToonBox24
          args={[0.38, 0.25, 0.02]}
          color="#2F3640"
          position={[-0.18, 0.9, 0.08]}
          rotation={[-0.2, 0, 0]}
        />
        {/* Tumpukan map dokumen deadline */}
        <ToonBox24 args={[0.26, 0.09, 0.32]} color="#D6C49E" position={[0.42, 0.81, 0.02]} />
        {/* Kursi kerja Bima (top duduk Y = 0.44) */}
        <ToonBox24 args={[0.5, 0.44, 0.48]} color="#353E48" position={[-0.12, 0.22, -0.62]} />
      </group>

      {/* === MEJA KERJA KANAN (Meja Arif!) === */}
      <group position={[0.92, 0, 0.05]}>
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 0.06, 0.74]} />
          <meshToonMaterial map={woodTex} color="#C7A680" gradientMap={gradientMap} />
        </mesh>
        {[-0.64, 0.64].map((lx, idx) => (
          <ToonBox24 key={idx} args={[0.07, 0.72, 0.64]} color="#464E58" position={[lx, 0.36, 0]} />
        ))}
        {/* Laptop Arif (tertutup rapi atau terbuka) */}
        <ToonBox24 args={[0.38, 0.025, 0.26]} color="#353D47" position={[0.08, 0.78, -0.02]} />
        {!arifLaptopClosed ? (
          <ToonBox24
            args={[0.38, 0.25, 0.02]}
            color="#353D47"
            position={[0.08, 0.9, 0.11]}
            rotation={[-0.2, 0, 0]}
          />
        ) : null}
        {/* Secangkir kopi hangat dari Bima di pagi hari (Shot 11!) */}
        {showCoffeeOnArifDesk ? (
          <group position={[-0.36, 0.77, -0.06]}>
            <mesh position={[0, 0.06, 0]} castShadow>
              <cylinderGeometry args={[0.052, 0.045, 0.12, 14]} />
              <meshToonMaterial color="#F5EFE6" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 0.122, 0]}>
              <cylinderGeometry args={[0.046, 0.046, 0.008, 14]} />
              <meshBasicMaterial color="#5A3620" />
            </mesh>
            {/* Uap kopi hangat */}
            {[0, 1].map((s) => {
              const p = (frame * 0.035 + s * 0.5) % 1;
              return (
                <mesh key={s} position={[-0.015 + s * 0.03, 0.16 + p * 0.18, 0]}>
                  <sphereGeometry args={[0.022, 8, 8]} />
                  <meshBasicMaterial
                    color="#FFFFFF"
                    transparent
                    opacity={Math.sin(p * Math.PI) * 0.5}
                    depthWrite={false}
                  />
                </mesh>
              );
            })}
          </group>
        ) : null}
        {/* Kursi kerja Arif (top duduk Y = 0.44) */}
        <ToonBox24 args={[0.5, 0.44, 0.48]} color="#353E48" position={[0.06, 0.22, -0.62]} />
      </group>

      {/* Tanaman hijau sudut kantor agar hidup */}
      <group position={[2.65, 0, -1.65]}>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.2, 0.15, 0.48, 12]} />
          <meshToonMaterial color="#B97B56" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <dodecahedronGeometry args={[0.36, 0]} />
          <meshToonMaterial color="#3E6B48" gradientMap={gradientMap} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * SET 2: MACRO JAM DINDING KANTOR TEPAT 17:00 (Shot 2)
 */
export const JamKantorMacroSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  // Jarum detik bergerak halus menuju tepat angka 12 (17:00:00!)
  const secVal = Math.min(60, 56 + (frame / 115) * 4);
  const secAng = (secVal / 60) * Math.PI * 2 - Math.PI / 2;

  const clockTex = useMemo(() => createOfficeClockTexture('17:00', secAng), [secAng]);

  return (
    <group>
      <mesh position={[0, 1.2, -1.2]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial color="#DCE1E8" />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <circleGeometry args={[0.62, 48]} />
        <meshBasicMaterial map={clockTex} />
      </mesh>
      <pointLight position={[0.4, 1.6, 1.5]} intensity={1.3} distance={6} color="#FFF4E0" />
    </group>
  );
};

/**
 * SET 3: DEPAN RUMAH TERAPI ANAK — SORE SENJA KEEMASAN (Shot 6, 7, 8, 9, 10)
 */
export const DepanRumahTerapiSoreSet3D: React.FC<{
  frame: number;
  doorOpen?: boolean;
}> = ({ frame, doorOpen = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const softGlowTex = useMemo(() => getSoftGlowTexture24(), []);

  // Papan nama gedung ramah anak yang sangat jelas terbaca: "RUMAH TERAPI ANAK • TUTUP 17:30"
  const signTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 210;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFDF7';
      ctx.fillRect(0, 0, 768, 210);
      ctx.strokeStyle = '#3B8A7A';
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, 754, 196);

      ctx.fillStyle = '#2B7A6B';
      ctx.fillRect(14, 14, 740, 52);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PUSAT LAYANAN KHUSUS', 384, 50);

      ctx.fillStyle = '#1E3538';
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText('RUMAH TERAPI ANAK', 384, 124);

      ctx.fillStyle = '#C94B38';
      ctx.font = 'bold 38px monospace';
      ctx.fillText('BUKA 08:00 – TUTUP 17:30', 384, 178);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  return (
    <group>
      {/* Langit senja keemasan hangat */}
      <mesh position={[0, 3.8, -8.2]}>
        <planeGeometry args={[26, 12]} />
        <meshBasicMaterial color="#E69E68" />
      </mesh>
      <mesh position={[1.8, 2.4, -8.0]}>
        <planeGeometry args={[10, 6]} />
        <meshBasicMaterial map={softGlowTex} color="#FFE0A6" transparent opacity={0.62} depthWrite={false} />
      </mesh>

      {/* Trotoar bersih & jalan aspal kota di depan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.4]} receiveShadow>
        <planeGeometry args={[18, 5.2]} />
        <meshToonMaterial color="#D4C7B4" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 3.6]} receiveShadow>
        <planeGeometry args={[18, 4.6]} />
        <meshToonMaterial color="#4D545E" gradientMap={gradientMap} />
      </mesh>
      {/* Pembatas kerb trotoar */}
      <ToonBox24 args={[18, 0.1, 0.18]} color="#B8AC9A" position={[0, 0.01, 2.15]} />

      {/* Gedung Rumah Terapi Anak (dinding krem hangat + aksen toska lembut) */}
      <ToonBox24 args={[6.2, 3.3, 1.8]} color="#F2E8D5" position={[0, 1.65, -2.5]} outline />
      <ToonBox24 args={[6.4, 0.22, 2.1]} color="#3B8A7A" position={[0, 3.32, -2.42]} />

      {/* Papan Nama Besar "RUMAH TERAPI ANAK • TUTUP 17:30" tepat di atas pintu (pas di frame 9:16!) */}
      <mesh position={[0, 2.54, -1.56]}>
        <planeGeometry args={[2.45, 0.72]} />
        <meshBasicMaterial map={signTex} />
      </mesh>

      {/* Pintu Kaca Utama (bercahaya hangat dari dalam lobi terapi!) */}
      <ToonBox24 args={[1.45, 2.02, 0.12]} color="#3B8A7A" position={[0, 1.01, -1.6]} />
      <mesh position={[0, 1.0, -1.53]}>
        <planeGeometry args={[1.24, 1.88]} />
        <meshBasicMaterial color={doorOpen ? '#FFE8B6' : '#85B2B8'} />
      </mesh>

      {/* Jendela samping kanan & kiri lobi */}
      {[-1.95, 1.95].map((wx, i) => (
        <group key={i} position={[wx, 1.38, -1.58]}>
          <ToonBox24 args={[1.15, 1.05, 0.08]} color="#3B8A7A" position={[0, 0, 0]} />
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[0.98, 0.88]} />
            <meshBasicMaterial color="#F7D9A1" />
          </mesh>
        </group>
      ))}

      {/* Pot tanaman hijau ramah di kiri & kanan pintu */}
      {[-1.08, 1.08].map((px, idx) => (
        <group key={idx} position={[px, 0, -1.25]}>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.18, 0.14, 0.44, 12]} />
            <meshToonMaterial color="#C97E56" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <dodecahedronGeometry args={[0.3, 0]} />
            <meshToonMaterial color="#3F784E" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))}

      {/* Pepohonan hijau lembut di samping bangunan */}
      {[-4.2, 4.3].map((tx, i) => (
        <group key={i} position={[tx, 0, -2.2]}>
          <mesh position={[0, 1.35, 0]}>
            <cylinderGeometry args={[0.14, 0.2, 2.7, 10]} />
            <meshToonMaterial color="#59402C" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 2.75, 0]}>
            <dodecahedronGeometry args={[1.15, 0]} />
            <meshToonMaterial color="#386640" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))}

      {/* Sinar matahari senja keemasan hangat menyapu trotoar */}
      <pointLight
        position={[2.8, 2.6, 2.2]}
        intensity={2.2 + Math.sin(frame * 0.04) * 0.06}
        distance={14}
        color="#FFCA80"
      />
    </group>
  );
};
