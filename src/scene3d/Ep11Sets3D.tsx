import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#281912';

const ToonBox11: React.FC<{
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

const RisingSteam11: React.FC<{
  position: [number, number, number];
  frame: number;
  strength?: number;
}> = ({ position, frame, strength = 0.85 }) => {
  if (strength <= 0) return null;
  return (
    <group position={position}>
      {[0, 1, 2].map((i) => {
        const p = (frame * 0.025 + i * 0.33) % 1;
        const y = 0.03 + p * 0.2;
        const x = Math.sin(frame * 0.06 + i * 2.0) * 0.02;
        const op = Math.sin(p * Math.PI) * 0.42 * strength;
        const sc = 0.75 + p * 0.85;
        return (
          <mesh key={i} position={[x, y, 0]} scale={[sc, sc * 1.15, sc]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial color="#FFFDF8" transparent opacity={op} />
          </mesh>
        );
      })}
    </group>
  );
};

const DiningChair11: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  woodColor: string;
  cushionColor: string;
}> = ({ position, rotationY = 0, woodColor, cushionColor }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <ToonBox11 args={[0.45, 0.05, 0.45]} color={woodColor} position={[0, 0.405, 0]} outline />
    <ToonBox11 args={[0.4, 0.024, 0.4]} color={cushionColor} position={[0, 0.432, 0]} />
    {[
      [-0.185, 0.2, -0.185],
      [0.185, 0.2, -0.185],
      [-0.185, 0.2, 0.185],
      [0.185, 0.2, 0.185],
    ].map(([lx, ly, lz], i) => (
      <ToonBox11 key={i} args={[0.044, 0.4, 0.044]} color={woodColor} position={[lx, ly, lz]} />
    ))}
    <ToonBox11 args={[0.044, 0.48, 0.044]} color={woodColor} position={[-0.185, 0.66, -0.185]} />
    <ToonBox11 args={[0.044, 0.48, 0.044]} color={woodColor} position={[0.185, 0.66, -0.185]} />
    <ToonBox11 args={[0.41, 0.09, 0.036]} color={woodColor} position={[0, 0.84, -0.185]} outline />
    <ToonBox11 args={[0.37, 0.06, 0.032]} color={woodColor} position={[0, 0.68, -0.185]} />
  </group>
);

/**
 * Piring penuh nasi + Ayam Goreng keemasan + lalapan segar.
 */
const AyamGorengPlate3D: React.FC<{
  position: [number, number, number];
  frame: number;
  rimColor?: string;
}> = ({ position, frame, rimColor = '#D17A42' }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.165, 0.125, 0.024, 22]} />
        <meshToonMaterial color="#FCF7EE" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.138, 0.156, 22]} />
        <meshBasicMaterial color={rimColor} />
      </mesh>
      {/* Nasi putih hangat */}
      <mesh position={[-0.042, 0.032, 0.01]} scale={[1.05, 0.68, 0.96]} castShadow>
        <sphereGeometry args={[0.072, 16, 12]} />
        <meshToonMaterial color="#FFFDF9" gradientMap={gradientMap} />
      </mesh>
      {/* Paha & dada ayam goreng garing keemasan */}
      <group position={[0.052, 0.042, -0.008]} rotation={[0, 0.3, 0.12]}>
        <mesh scale={[1.25, 0.72, 0.82]} castShadow>
          <sphereGeometry args={[0.052, 14, 10]} />
          <meshToonMaterial color="#C87522" gradientMap={gradientMap} />
        </mesh>
        {/* Tulang ujung paha */}
        <mesh position={[-0.065, 0.005, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.01, 0.012, 0.042, 8]} />
          <meshToonMaterial color="#F2E4CE" gradientMap={gradientMap} />
        </mesh>
      </group>
      {/* Lalapan timun, tomat & sambal */}
      <mesh position={[0.02, 0.024, 0.072]}>
        <cylinderGeometry args={[0.025, 0.025, 0.01, 12]} />
        <meshToonMaterial color="#7BB84B" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.062, 0.024, 0.064]}>
        <cylinderGeometry args={[0.022, 0.022, 0.01, 12]} />
        <meshToonMaterial color="#D94836" gradientMap={gradientMap} />
      </mesh>
      <RisingSteam11 position={[0.02, 0.06, 0]} frame={frame} strength={0.85} />
    </group>
  );
};

/**
 * Gelas kaca Teh Tawar Hangat khas warung Indonesia.
 */
const PlainTeaGlass3D: React.FC<{
  position: [number, number, number];
  frame: number;
  withSpoon?: boolean;
}> = ({ position, frame, withSpoon = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      {/* Gelas kaca bening */}
      <mesh position={[0, 0.065, 0]} castShadow>
        <cylinderGeometry args={[0.044, 0.036, 0.125, 16]} />
        <meshToonMaterial color="#E6F1F5" gradientMap={gradientMap} transparent opacity={0.48} />
      </mesh>
      {/* Air teh tawar kuning-amber jernih */}
      <mesh position={[0, 0.052, 0]}>
        <cylinderGeometry args={[0.039, 0.033, 0.092, 16]} />
        <meshToonMaterial color="#B86B25" gradientMap={gradientMap} />
      </mesh>
      {withSpoon ? (
        <mesh position={[0.012, 0.095, 0]} rotation={[0, 0, -0.22]}>
          <cylinderGeometry args={[0.0045, 0.005, 0.14, 8]} />
          <meshToonMaterial color="#DCE3E8" gradientMap={gradientMap} />
        </mesh>
      ) : null}
      <RisingSteam11 position={[0, 0.12, 0]} frame={frame + 11} strength={0.7} />
    </group>
  );
};

/**
 * Tekstur Papan Menu Kayu Warung Ayam Goreng.
 */
let cachedMenuTex: THREE.CanvasTexture | null = null;
const getWarungMenuTexture = (): THREE.CanvasTexture => {
  if (cachedMenuTex) return cachedMenuTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#3B281E';
  ctx.fillRect(0, 0, 512, 384);
  ctx.strokeStyle = '#D7A86E';
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 484, 356);

  ctx.fillStyle = '#FFD374';
  ctx.font = '800 33px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG AYAM GORENG', 256, 82);

  ctx.fillStyle = '#F7EFE2';
  ctx.font = '700 30px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Ayam Goreng + Nasi', 48, 165);
  ctx.fillText('Teh Tawar Hangat', 48, 225);
  ctx.fillText('Sambal Lalapan', 48, 285);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#F5C76B';
  ctx.fillText('22K', 464, 165);
  ctx.fillText('3K', 464, 225);
  ctx.fillText('5K', 464, 285);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedMenuTex = tex;
  return tex;
};

/**
 * 1. PANGGUNG WARUNG MAKAN SORE (Babak 1 & Sudut Kasir)
 */
export const WarungMakanSoreSet3D: React.FC<{
  frame: number;
  showCashierFocus?: boolean;
}> = ({ frame, showCashierFocus = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const menuTex = useMemo(() => getWarungMenuTexture(), []);

  const fanSpin = frame * 0.34;
  const lampSway = Math.sin(frame * 0.036) * 0.018;
  const TABLE_Y = 0.65;
  const TABLE_Z = -0.15;

  return (
    <group>
      {/* Lantai ubin teraso hangat warung */}
      <mesh position={[0, 0, -0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.0, 8.0]} />
        <meshToonMaterial color="#E6D2B5" gradientMap={gradientMap} />
      </mesh>
      {[-3, -2, -1, 0, 1, 2, 3].map((gx) =>
        [-3, -2, -1, 0, 1, 2].map((gz) =>
          (gx + gz) % 2 === 0 ? (
            <mesh
              key={`${gx}-${gz}`}
              position={[gx * 0.72, 0.002, gz * 0.72 - 0.3]}
              rotation={[-Math.PI / 2, 0, 0]}
              receiveShadow
            >
              <planeGeometry args={[0.7, 0.7]} />
              <meshToonMaterial color="#D5BC9B" gradientMap={gradientMap} />
            </mesh>
          ) : null,
        ),
      )}

      {/* Dinding belakang warung krem-terracotta hangat */}
      <ToonBox11 args={[2.0, 3.6, 0.14]} color="#F2DEC2" position={[-2.6, 1.8, -2.55]} castShadow={false} />
      <ToonBox11 args={[3.9, 3.6, 0.14]} color="#F2DEC2" position={[1.4, 1.8, -2.55]} castShadow={false} />
      <ToonBox11 args={[1.25, 1.08, 0.14]} color="#F2DEC2" position={[-1.08, 0.54, -2.55]} castShadow={false} />
      <ToonBox11 args={[1.25, 1.38, 0.14]} color="#F2DEC2" position={[-1.08, 2.91, -2.55]} castShadow={false} />
      {/* Wainscoting kayu hangat */}
      <ToonBox11 args={[7.4, 0.94, 0.04]} color="#B07449" position={[0, 0.47, -2.47]} castShadow={false} />
      <ToonBox11 args={[7.4, 0.06, 0.06]} color="#7D4A2A" position={[0, 0.95, -2.46]} />

      {/* Jendela Sore dengan langit senja keemasan & daun bergoyang */}
      <group position={[-1.08, 1.65, -3.05]}>
        <mesh>
          <planeGeometry args={[2.1, 1.8]} />
          <meshBasicMaterial color="#F7B766" />
        </mesh>
        <mesh position={[-0.25, 0.28, 0.02]}>
          <circleGeometry args={[0.22, 18]} />
          <meshBasicMaterial color="#FFF0B8" />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group
            key={i}
            position={[-0.42 + i * 0.4, -0.42 + i * 0.12, 0.08]}
            rotation={[0, 0, -0.3 + i * 0.25 + Math.sin(frame * 0.048 + i) * 0.08]}
          >
            <mesh scale={[0.42, 1.32, 0.2]}>
              <sphereGeometry args={[0.26, 12, 10]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#5D9342' : '#43732D'} />
            </mesh>
          </group>
        ))}
      </group>
      {/* Kusen jendela & tirai bambu tipis */}
      <group position={[-1.08, 1.65, -2.47]}>
        <ToonBox11 args={[1.26, 0.06, 0.08]} color="#7D4A2A" position={[0, 0.58, 0]} />
        <ToonBox11 args={[1.26, 0.06, 0.08]} color="#7D4A2A" position={[0, -0.58, 0]} />
        <ToonBox11 args={[0.06, 1.2, 0.08]} color="#7D4A2A" position={[-0.6, 0, 0]} />
        <ToonBox11 args={[0.06, 1.2, 0.08]} color="#7D4A2A" position={[0.6, 0, 0]} />
        {/* Tirai gulung bambu bagian atas */}
        <mesh position={[0, 0.44, 0.05]} rotation={[0, 0, Math.sin(frame * 0.05) * 0.015]}>
          <boxGeometry args={[1.18, 0.24, 0.03]} />
          <meshToonMaterial color="#C89B63" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Berkas cahaya sore keemasan masuk diagonal */}
      <group position={[-0.52, 1.25, -1.35]} rotation={[0.22, 0, -0.45]}>
        <mesh>
          <coneGeometry args={[0.98, 2.7, 18, 1, true]} />
          <meshBasicMaterial
            color="#FFDB85"
            transparent
            opacity={0.14 + Math.sin(frame * 0.04) * 0.02}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Papan Menu Kayu Warung di dinding belakang */}
      <mesh position={[0.42, 1.82, -2.45]}>
        <boxGeometry args={[1.08, 0.76, 0.04]} />
        <meshToonMaterial map={menuTex} gradientMap={gradientMap} />
      </mesh>

      {/* Meja Kasir Kayu di belakang kanan (untuk adegan kasir!) */}
      <group position={[0.78, 0, -1.78]}>
        <ToonBox11 args={[1.18, 0.92, 0.56]} color="#7D4C2D" position={[0, 0.46, 0]} outline />
        <ToonBox11 args={[1.24, 0.06, 0.62]} color="#A9744E" position={[0, 0.94, 0]} />
        {/* Baki kayu kecil di kasir */}
        <ToonBox11 args={[0.28, 0.03, 0.2]} color="#5C361E" position={[-0.12, 0.985, 0.08]} />
        {/* Kotak kasir klasik */}
        <ToonBox11 args={[0.32, 0.16, 0.24]} color="#4B565E" position={[0.3, 1.05, -0.04]} outline />
      </group>

      {/* Kipas Angin Plafon Kayu Berputar di Atas (Gerak Mikro) */}
      <group position={[0.18, 2.58, -1.35]}>
        <mesh position={[0, -0.14, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.28, 8]} />
          <meshBasicMaterial color="#4A3222" />
        </mesh>
        <group position={[0, -0.28, 0]} rotation={[0, fanSpin, 0]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.07, 14]} />
            <meshToonMaterial color="#6A452B" gradientMap={gradientMap} />
          </mesh>
          {[0, 1, 2].map((b) => (
            <group key={b} rotation={[0, (b * Math.PI * 2) / 3, 0]}>
              <mesh position={[0.36, 0, 0]}>
                <boxGeometry args={[0.54, 0.018, 0.11]} />
                <meshToonMaterial color="#8E5E3B" gradientMap={gradientMap} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* Kap Lampu Anyaman Bambu Hangat Gantung di Atas Meja */}
      <group position={[0, 2.56, TABLE_Z]} rotation={[0, 0, lampSway]}>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.6, 8]} />
          <meshBasicMaterial color="#2C221E" />
        </mesh>
        <mesh position={[0, -0.64, 0]}>
          <coneGeometry args={[0.25, 0.2, 20, 1, true]} />
          <meshToonMaterial color="#D69C54" gradientMap={gradientMap} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.71, 0]}>
          <sphereGeometry args={[0.055, 14, 12]} />
          <meshBasicMaterial color="#FFF1B8" />
        </mesh>
        <pointLight position={[0, -0.82, 0]} intensity={1.15} distance={4.8} color="#FFD27A" />
      </group>

      {/* Meja Makan Warung & 2 Kursi (Bapak Kiri -0.58, Anak Kanan +0.58) */}
      {!showCashierFocus ? (
        <>
          <DiningChair11
            position={[-0.58, 0, TABLE_Z]}
            rotationY={0.92}
            woodColor="#7D4C2D"
            cushionColor="#B67648"
          />
          <DiningChair11
            position={[0.58, 0, TABLE_Z]}
            rotationY={-0.92}
            woodColor="#7D4C2D"
            cushionColor="#B67648"
          />
          <group position={[0, 0, TABLE_Z]}>
            <mesh position={[0, TABLE_Y - 0.03, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.1, 0.06, 0.82]} />
              <meshToonMaterial map={woodTex} color="#AE794E" gradientMap={gradientMap} />
            </mesh>
            {[
              [-0.46, 0.31, -0.32],
              [0.46, 0.31, -0.32],
              [-0.46, 0.31, 0.32],
              [0.46, 0.31, 0.32],
            ].map(([tx, ty, tz], idx) => (
              <ToonBox11 key={idx} args={[0.06, 0.62, 0.06]} color="#7D4C2D" position={[tx, ty, tz]} />
            ))}
            {/* Tempat tisu & kecap di tengah-belakang meja */}
            <ToonBox11 args={[0.14, 0.075, 0.1]} color="#E6D8C3" position={[0.02, TABLE_Y + 0.038, -0.24]} />
            <mesh position={[-0.14, TABLE_Y + 0.075, -0.24]} castShadow>
              <cylinderGeometry args={[0.024, 0.028, 0.14, 12]} />
              <meshToonMaterial color="#2C1A12" gradientMap={gradientMap} />
            </mesh>
            {/* Sisi Kiri (BAPAK): KOSONG TANPA PIRING MAKAN — HANYA SEGELAS TEH TAWAR HANGAT! */}
            <PlainTeaGlass3D position={[-0.28, TABLE_Y, 0.05]} frame={frame} />
            {/* Sisi Kanan (ANAK KECIL): Piring Penuh Nasi + Ayam Goreng Keemasan! */}
            <AyamGorengPlate3D position={[0.29, TABLE_Y + 0.014, 0.06]} frame={frame} />
          </group>
        </>
      ) : null}
    </group>
  );
};

/**
 * Tekstur uang kertas Rupiah bergaya ilustrasi bersih (biru 50rb & hijau 20rb).
 */
const createBanknoteTexture = (colorMain: string, colorLight: string, denom: string): THREE.CanvasTexture => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = colorLight;
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = colorMain;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 240, 112);
  ctx.fillStyle = colorMain;
  ctx.fillRect(18, 22, 72, 84);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 32px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = colorMain;
  ctx.fillText(denom, 232, 76);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * 2. INSERT MAKRO SINEMATIK: DOMPET KULIT TUA BAPAK DI KASIR (Silence Drop!)
 */
export const DompetKasirMacroSet3D: React.FC<{
  frame: number;
  payStartFrame?: number;
  payEndFrame?: number;
}> = ({ frame, payStartFrame = 36, payEndFrame = 135 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const bill50Tex = useMemo(() => createBanknoteTexture('#29629E', '#CFE2F5', '50.000'), []);
  const bill20Tex = useMemo(() => createBanknoteTexture('#2E7D5B', '#D0ECE0', '20.000'), []);

  const payProg = interpolate(frame, [payStartFrame, payEndFrame], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2 lembar uang meluncur keluar dari dompet (-0.28) ke baki kayu kasir (+0.34)
  const bill1X = interpolate(payProg, [0, 0.55], [-0.24, 0.34], { extrapolateRight: 'clamp' });
  const bill1Y = 0.08 + Math.sin(Math.min(1, payProg / 0.55) * Math.PI) * 0.16;
  const bill1RotZ = interpolate(payProg, [0, 0.55], [0.12, -0.06], { extrapolateRight: 'clamp' });

  const bill2Prog = interpolate(payProg, [0.3, 1.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bill2X = interpolate(bill2Prog, [0, 1], [-0.26, 0.36]);
  const bill2Y = 0.075 + Math.sin(bill2Prog * Math.PI) * 0.14;

  // Bukaan lipatan atas dompet kulit makin terbuka saat uang habis -> tampak 2 keping koin receh!
  const flapOpen = interpolate(payProg, [0, 0.35, 1], [0.55, 1.05, 1.28]);

  return (
    <group>
      {/* Permukaan meja kasir kayu hangat */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 6]} />
        <meshToonMaterial map={woodTex} color="#96633E" gradientMap={gradientMap} />
      </mesh>

      {/* Baki kayu pembayaran kasir di sisi kanan */}
      <group position={[0.35, 0.025, 0.02]}>
        <ToonBox11 args={[0.42, 0.04, 0.34]} color="#5A361E" outline />
        <mesh position={[0, 0.022, 0]}>
          <boxGeometry args={[0.36, 0.008, 0.28]} />
          <meshToonMaterial color="#784B2C" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* DOMPET KULIT TUA BAPAK (Kiri-Tengah) */}
      <group position={[-0.25, 0.03, 0.04]} rotation={[0, 0.16, 0]}>
        {/* Dasar kulit cokelat tua dengan garis jahitan */}
        <ToonBox11 args={[0.44, 0.035, 0.32]} color="#4E2E1C" outline />
        {/* Kantong dalam kulit lebih gelap (kosong melompong setelah uang keluar) */}
        <mesh position={[0, 0.02, -0.02]}>
          <boxGeometry args={[0.38, 0.01, 0.24]} />
          <meshToonMaterial color="#2D190F" gradientMap={gradientMap} />
        </mesh>
        {/* Flap atas dompet terbuka */}
        <group position={[0, 0.02, -0.15]} rotation={[-flapOpen, 0, 0]}>
          <ToonBox11 args={[0.44, 0.025, 0.26]} color="#5C3722" position={[0, 0, -0.13]} outline />
        </group>

        {/* DUA KEPING UANG RECEH PERAK TERSISA SENDIRIAN DI DALAM DOMPET! */}
        <mesh position={[-0.07, 0.032, 0.04]} castShadow>
          <cylinderGeometry args={[0.042, 0.042, 0.01, 20]} />
          <meshToonMaterial color="#D9E0E6" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.035, 0.032, 0.065]} castShadow>
          <cylinderGeometry args={[0.038, 0.038, 0.01, 20]} />
          <meshToonMaterial color="#E6C97A" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* 2 Lembar Uang Kertas Berpindah dari Dompet -> Baki Kasir */}
      <mesh position={[bill1X, bill1Y, 0.02]} rotation={[-Math.PI / 2, 0, bill1RotZ]} castShadow>
        <planeGeometry args={[0.26, 0.13]} />
        <meshToonMaterial map={bill50Tex} gradientMap={gradientMap} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[bill2X, bill2Y + 0.008, 0.06]} rotation={[-Math.PI / 2, 0, 0.08]} castShadow>
        <planeGeometry args={[0.26, 0.13]} />
        <meshToonMaterial map={bill20Tex} gradientMap={gradientMap} side={THREE.DoubleSide} />
      </mesh>

      {/* Partikel debu cahaya hangat melayang di atas meja kasir */}
      {[0, 1, 2, 3, 4].map((i) => {
        const p = (frame * 0.012 + i * 0.2) % 1;
        return (
          <mesh
            key={i}
            position={[
              -0.35 + i * 0.18 + Math.sin(frame * 0.03 + i) * 0.04,
              0.12 + p * 0.45,
              Math.cos(frame * 0.025 + i) * 0.18,
            ]}
          >
            <sphereGeometry args={[0.009, 6, 6]} />
            <meshBasicMaterial color="#FFE29A" transparent opacity={Math.sin(p * Math.PI) * 0.55} />
          </mesh>
        );
      })}
      <pointLight position={[-0.15, 0.95, 0.35]} intensity={1.8} distance={4.0} color="#FFD27A" />
    </group>
  );
};

/**
 * 3. JALAN PULANG SENJA (Babak 2 — Tracking Walk di Bawah Lampu Jalan Kuning)
 */
export const JalanPulangSenjaSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group>
      {/* Langit Senja Dua Lapis: Biru Magrib Atas + Horizon Oranye-Emas Bawah */}
      <mesh position={[0, 3.2, -5.2]}>
        <planeGeometry args={[18, 5.2]} />
        <meshBasicMaterial color="#233652" />
      </mesh>
      <mesh position={[0, 0.95, -5.15]}>
        <planeGeometry args={[18, 2.2]} />
        <meshBasicMaterial color="#D98B5B" />
      </mesh>

      {/* Aspal jalan & trotoar lingkungan rumah */}
      <mesh position={[0, 0, 0.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 4.2]} />
        <meshToonMaterial color="#343D4A" gradientMap={gradientMap} />
      </mesh>
      {/* Trotoar batu krem hangat */}
      <ToonBox11 args={[16, 0.08, 1.6]} color="#6E6560" position={[0, -0.03, -0.2]} castShadow={false} />
      {/* Garis tepi jalan putih pudar */}
      <mesh position={[0, 0.004, 0.68]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 0.06]} />
        <meshBasicMaterial color="#AEB6C2" />
      </mesh>

      {/* Siluet Deretan Rumah Kampung & Jendela Kuning Hangat di Latar */}
      {[-3.2, -1.1, 1.1, 3.3].map((hx, idx) => (
        <group key={idx} position={[hx, 0, -2.85]}>
          <ToonBox11 args={[1.65, 1.75, 1.2]} color="#2A3447" position={[0, 0.88, 0]} castShadow={false} />
          {/* Atap limas miring */}
          <mesh position={[0, 2.02, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[1.38, 0.65, 4]} />
            <meshToonMaterial color="#3B2B2C" gradientMap={gradientMap} />
          </mesh>
          {/* Jendela rumah menyala kuning hangat */}
          <mesh position={[-0.32, 0.96, 0.62]}>
            <planeGeometry args={[0.38, 0.42]} />
            <meshBasicMaterial color="#FFD684" />
          </mesh>
          <mesh position={[0.32, 0.96, 0.62]}>
            <planeGeometry args={[0.38, 0.42]} />
            <meshBasicMaterial color="#FFCC70" />
          </mesh>
        </group>
      ))}

      {/* Pohon tepi jalan bergoyang pelan */}
      {[-2.2, 0.0, 2.2].map((tx, i) => (
        <group
          key={i}
          position={[tx, 0, -1.55]}
          rotation={[0, 0, Math.sin(frame * 0.04 + i) * 0.025]}
        >
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.08, 0.11, 1.7, 10]} />
            <meshToonMaterial color="#3D2B22" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 1.9, 0]}>
            <sphereGeometry args={[0.58, 14, 12]} />
            <meshToonMaterial color="#274737" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))}

      {/* 3 Tiang Lampu Jalan Menyala Kuning Keemasan */}
      {[-2.4, 0.2, 2.8].map((lx, idx) => (
        <group key={idx} position={[lx, 0, -0.82]}>
          <mesh position={[0, 1.45, 0]}>
            <cylinderGeometry args={[0.04, 0.055, 2.9, 10]} />
            <meshToonMaterial color="#38414D" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 2.85, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.55, 8]} />
            <meshToonMaterial color="#38414D" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 2.8, 0.52]}>
            <sphereGeometry args={[0.095, 14, 12]} />
            <meshBasicMaterial color="#FFF1B8" />
          </mesh>
          {/* Kerucut cahaya lampu jalan kuning hangat */}
          <mesh position={[0, 1.42, 0.52]}>
            <coneGeometry args={[1.15, 2.75, 20, 1, true]} />
            <meshBasicMaterial
              color="#FFD275"
              transparent
              opacity={0.14 + Math.sin(frame * 0.04 + idx) * 0.015}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          <pointLight position={[0, 2.55, 0.55]} intensity={1.75} distance={5.2} color="#FFCE6E" />
        </group>
      ))}
    </group>
  );
};

/**
 * 4. RESTORAN KELUARGA HANGAT — 15 TAHUN KEMUDIAN (Babak 3 Full Circle!)
 */
export const RestoranHangatSet3D: React.FC<{
  frame: number;
  slidePlateFrames?: [number, number];
}> = ({ frame, slidePlateFrames = [120, 185] }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const TABLE_Y = 0.65;
  const TABLE_Z = -0.15;

  // Piring paling penuh digeser anak dewasa dari tengah-kanan (+0.12) tepat ke depan Bapak (-0.28)!
  const slideProg = interpolate(frame, [slidePlateFrames[0], slidePlateFrames[1]], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bapakPlateX = interpolate(slideProg, [0, 1], [0.06, -0.28]);

  return (
    <group>
      {/* Lantai parket kayu terang & bersih */}
      <mesh position={[0, 0, -0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.0, 8.0]} />
        <meshToonMaterial color="#EDE4D6" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding sage-krem modern restoran keluarga */}
      <ToonBox11 args={[7.5, 3.8, 0.14]} color="#EAF2EC" position={[0, 1.9, -2.55]} castShadow={false} />
      {/* Kisi-kisi kayu oak vertikal estetis */}
      {[-1.5, -1.25, -1.0, -0.75, 0.75, 1.0, 1.25, 1.5].map((sx, i) => (
        <ToonBox11 key={i} args={[0.07, 2.6, 0.05]} color="#C89B6E" position={[sx, 1.35, -2.45]} />
      ))}
      {/* Tanaman hias indoor di pot keramik belakang */}
      <group position={[-1.08, 0, -1.95]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.18, 0.14, 0.44, 14]} />
          <meshToonMaterial color="#E6DDD0" gradientMap={gradientMap} />
        </mesh>
        {[0, 1, 2].map((l) => (
          <mesh
            key={l}
            position={[Math.sin(l * 2.1) * 0.12, 0.68 + l * 0.16, Math.cos(l * 2.1) * 0.08]}
            rotation={[0, 0, Math.sin(frame * 0.04 + l) * 0.04]}
          >
            <sphereGeometry args={[0.2, 12, 10]} />
            <meshToonMaterial color={l % 2 === 0 ? '#5F9652' : '#4C7E40'} gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>

      {/* Lampu gantung bola kaca modern hangat */}
      {[-0.45, 0.45].map((lx, idx) => (
        <group key={idx} position={[lx, 2.58, TABLE_Z]}>
          <mesh position={[0, -0.34, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.68, 8]} />
            <meshBasicMaterial color="#4A3E35" />
          </mesh>
          <mesh position={[0, -0.72, 0]}>
            <sphereGeometry args={[0.11, 16, 14]} />
            <meshBasicMaterial color="#FFF5D4" />
          </mesh>
        </group>
      ))}

      {/* Kursi & Meja Oak Modern (Bapak Tua Kiri -0.58, Anak Dewasa Kanan +0.58) */}
      <DiningChair11
        position={[-0.58, 0, TABLE_Z]}
        rotationY={0.92}
        woodColor="#8A5C3B"
        cushionColor="#5A8374"
      />
      <DiningChair11
        position={[0.58, 0, TABLE_Z]}
        rotationY={-0.92}
        woodColor="#8A5C3B"
        cushionColor="#5A8374"
      />
      <group position={[0, 0, TABLE_Z]}>
        <mesh position={[0, TABLE_Y - 0.03, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.14, 0.06, 0.84]} />
          <meshToonMaterial map={woodTex} color="#C79D76" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, TABLE_Y + 0.003, 0]} receiveShadow>
          <boxGeometry args={[1.16, 0.008, 0.34]} />
          <meshToonMaterial color="#F2ECE0" gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.48, 0.31, -0.32],
          [0.48, 0.31, -0.32],
          [-0.48, 0.31, 0.32],
          [0.48, 0.31, 0.32],
        ].map(([tx, ty, tz], idx) => (
          <ToonBox11 key={idx} args={[0.06, 0.62, 0.06]} color="#8A5C3B" position={[tx, ty, tz]} />
        ))}

        {/* Gelas minuman hangat di sudut belakang */}
        <PlainTeaGlass3D position={[-0.36, TABLE_Y, -0.2]} frame={frame} withSpoon={false} />
        <PlainTeaGlass3D position={[0.36, TABLE_Y, -0.2]} frame={frame + 6} withSpoon={false} />

        {/* Piring Paling Penuh yang Digeser Anak Dewasa Tepat ke Depan Bapak! */}
        <AyamGorengPlate3D
          position={[bapakPlateX, TABLE_Y + 0.015, 0.08]}
          frame={frame}
          rimColor="#5A8374"
        />
        {/* Piring Anak Dewasa di Kanan */}
        <AyamGorengPlate3D
          position={[0.34, TABLE_Y + 0.015, 0.08]}
          frame={frame + 12}
          rimColor="#5A8374"
        />
      </group>
    </group>
  );
};
