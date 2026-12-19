import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

export type KitchenMimicStage =
  | 'none'
  | 'cookingBack'
  | 'doorwayPeeking'
  | 'hallwayClose';

/**
 * Muka jam bandul tua rumah kampung ("23:35").
 */
const createVintageClockFaceTexture = (): THREE.CanvasTexture => {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#E5DAC4';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#2B201A';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.stroke();

  // Hour ticks
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#2B201A';
    ctx.lineWidth = i % 3 === 0 ? 7 : 3;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90);
    ctx.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108);
    ctx.stroke();
  }

  // Hands at 23:35 (11:35)
  ctx.strokeStyle = '#140F0D';
  ctx.lineCap = 'round';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(128, 128);
  ctx.lineTo(128 - 22, 128 - 54);
  ctx.stroke();

  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128, 128);
  ctx.lineTo(128 - 44, 128 + 72);
  ctx.stroke();

  ctx.fillStyle = '#140F0D';
  ctx.beginPath();
  ctx.arc(128, 128, 8, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Siluet Sosok Peniru Ibu di Dapur (KitchenMimic3D):
 * - 'cookingBack': membelakangi pintu di depan meja piring dapur temaram (tampak seperti Ibu memasak).
 * - 'doorwayPeeking': berhenti di ambang pintu gelap lorong dapur, memiringkan kepala dengan 2 mata putih dingin.
 * - 'hallwayClose': melangkah jauh lebih dekat ke lorong gelap menatap lurus sambil berbisik!
 */
export const KitchenMimic3D: React.FC<{
  stage: KitchenMimicStage;
  frame: number;
  eyeGlow?: number;
}> = ({ stage, frame, eyeGlow = 0.9 }) => {
  if (stage === 'none') return null;

  const sway = Math.sin(frame * 0.05) * 0.03;
  const cookingStir = stage === 'cookingBack' ? Math.sin(frame * 0.16) * 0.12 : 0;
  const headTilt =
    stage === 'cookingBack'
      ? Math.sin(frame * 0.06) * 0.05
      : stage === 'doorwayPeeking'
        ? 0.22 + Math.sin(frame * 0.04) * 0.04
        : 0.28 + Math.sin(frame * 0.06) * 0.05;

  const placement: { pos: [number, number, number]; rotY: number; scale: number; showEyes: boolean } =
    (() => {
      switch (stage) {
        case 'cookingBack':
          return { pos: [0.22, 0.0, -5.05], rotY: Math.PI - 0.18, scale: 0.96, showEyes: false };
        case 'doorwayPeeking':
          return { pos: [0.36, 0.04, -2.95], rotY: -0.12, scale: 1.04, showEyes: true };
        case 'hallwayClose':
        default:
          return { pos: [-0.42, 0.06, -1.55], rotY: 0.12, scale: 1.08, showEyes: true };
      }
    })();

  const pulse = 0.78 + 0.22 * Math.sin(frame * 0.18);

  return (
    <group
      position={placement.pos}
      rotation={[0, placement.rotY, sway * 0.35]}
      scale={placement.scale}
    >
      {/* Badan gaun panjang gelap berkontur siluet Ibu */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.32, 0.56, 1.72, 22]} />
        <meshBasicMaterial color="#06070B" />
      </mesh>
      {/* Juntai kerudung gelap ke dada/punggung */}
      <mesh position={[0, 1.18, 0.06]} scale={[1.15, 0.72, 0.92]}>
        <sphereGeometry args={[0.38, 22, 16]} />
        <meshBasicMaterial color="#07080D" />
      </mesh>
      {/* Kaki samar di bawah */}
      {[-0.15, 0.15].map((lx, idx) => (
        <mesh key={idx} position={[lx, -0.52, 0]}>
          <cylinderGeometry args={[0.04, 0.036, 0.65, 10]} />
          <meshBasicMaterial color="#050609" />
        </mesh>
      ))}
      {/* Lengan (jika cookingBack bergerak pelan seolah mengaduk/menata piring) */}
      <mesh position={[-0.4, 0.62, 0.12]} rotation={[-0.35 + cookingStir, 0, 0.1]}>
        <cylinderGeometry args={[0.038, 0.034, 1.05, 10]} />
        <meshBasicMaterial color="#050609" />
      </mesh>
      <mesh position={[0.4, 0.62, 0.12]} rotation={[-0.45 - cookingStir, 0, -0.1]}>
        <cylinderGeometry args={[0.038, 0.034, 1.05, 10]} />
        <meshBasicMaterial color="#050609" />
      </mesh>
      {/* Kepala berhijab gelap dengan rim tipis amber/dingin agar siluetnya terbaca jelas */}
      <group position={[0, 1.84, 0]} rotation={[0.04, 0, headTilt]}>
        <mesh>
          <sphereGeometry args={[0.56, 24, 20]} />
          <meshBasicMaterial color="#07080D" />
        </mesh>
        <mesh scale={1.045}>
          <sphereGeometry args={[0.56, 24, 20]} />
          <meshBasicMaterial
            color={stage === 'cookingBack' ? '#5E472C' : '#2C3A52'}
            transparent
            opacity={0.44}
            side={THREE.BackSide}
          />
        </mesh>
        {/* Mata putih dingin menatap lurus saat berbalik ke lorong! */}
        {placement.showEyes && eyeGlow > 0 ? (
          <>
            <mesh position={[-0.16, 0.04, 0.53]}>
              <sphereGeometry args={[0.038, 12, 12]} />
              <meshBasicMaterial
                color="#EEF6FF"
                transparent
                opacity={Math.min(1, eyeGlow * pulse)}
              />
            </mesh>
            <mesh position={[0.16, 0.04, 0.53]}>
              <sphereGeometry args={[0.038, 12, 12]} />
              <meshBasicMaterial
                color="#EEF6FF"
                transparent
                opacity={Math.min(1, eyeGlow * pulse)}
              />
            </mesh>
          </>
        ) : null}
      </group>
    </group>
  );
};

/**
 * Set 3D Rumah Kampung Malam Berkedalaman Ruang:
 * Ruang Tamu Gelap (jam bandul tua 23:35, kursi kayu, meja tamu) -> Pintu Lengkung Lorong Gelap ->
 * Dapur Temaram Berlampu Kuning Berkedip (meja dapur, tumpukan piring keramik, panci sup, KitchenMimic3D).
 */
export const KampungHouseHallway3D: React.FC<{
  frame: number;
  mimicStage?: KitchenMimicStage;
  mimicEyeGlow?: number;
  kitchenBulbOn?: boolean;
  kitchenFlicker?: boolean;
  platesClinking?: boolean;
}> = ({
  frame,
  mimicStage = 'none',
  mimicEyeGlow = 0.9,
  kitchenBulbOn = true,
  kitchenFlicker = false,
  platesClinking = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const clockFaceTex = useMemo(() => createVintageClockFaceTexture(), []);

  const pendulumSwing = Math.sin(frame * 0.11) * 0.24;
  const bulbSway = Math.sin(frame * 0.045) * 0.05;
  const flickerVal = !kitchenBulbOn
    ? 0.08
    : kitchenFlicker && (frame % 23 === 0 || frame % 23 === 1 || frame % 37 === 0 || frame % 49 === 2)
      ? 0.16
      : 1.0;

  // Subtle jitter on kitchen plates when clinking
  const plateShake = platesClinking ? Math.sin(frame * 0.85) * 0.018 : 0;

  return (
    <group>
      {/* Lantai teraso rumah kampung memanjang dari ruang tamu hingga dapur belakang (y = -0.82) */}
      <mesh position={[0, -0.82, -2.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8.5, 13.5]} />
        <meshToonMaterial color="#3F3B36" gradientMap={gradientMap} />
      </mesh>
      {/* Nat ubin teraso untuk rasa perspektif lorong dalam */}
      {[-2.4, -1.2, 0, 1.2, 2.4].map((gx, i) => (
        <mesh key={`gx-${i}`} position={[gx, -0.815, -2.0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.02, 12.5]} />
          <meshBasicMaterial color="#272421" />
        </mesh>
      ))}
      {[-5.6, -4.4, -3.2, -2.0, -0.8, 0.4, 1.6].map((gz, i) => (
        <mesh key={`gz-${i}`} position={[0, -0.815, gz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.2, 0.02]} />
          <meshBasicMaterial color="#272421" />
        </mesh>
      ))}

      {/* Dinding kiri, kanan, plafon, dan dinding belakang dapur */}
      <mesh position={[-3.05, 1.65, -2.0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[13.5, 5.4]} />
        <meshToonMaterial color="#443E37" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[3.05, 1.65, -2.0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[13.5, 5.4]} />
        <meshToonMaterial color="#3B3630" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 4.1, -2.0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.0, 13.5]} />
        <meshToonMaterial color="#2A2622" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang dapur (z = -6.8) */}
      <mesh position={[0, 1.65, -6.8]} receiveShadow>
        <planeGeometry args={[7.0, 5.4]} />
        <meshToonMaterial color="#3F362C" gradientMap={gradientMap} />
      </mesh>

      {/* SEKAT DINDING & PINTU TERBUKA MENUJU LORONG DAPUR (z = -2.65) — Frame-within-a-frame horror! */}
      <group position={[0, 1.65, -2.65]}>
        {/* Dinding kiri sekat */}
        <mesh position={[-2.1, 0, 0]} receiveShadow>
          <boxGeometry args={[2.05, 5.2, 0.22]} />
          <meshToonMaterial color="#4A433B" gradientMap={gradientMap} />
        </mesh>
        {/* Dinding kanan sekat */}
        <mesh position={[2.1, 0, 0]} receiveShadow>
          <boxGeometry args={[2.05, 5.2, 0.22]} />
          <meshToonMaterial color="#443D36" gradientMap={gradientMap} />
        </mesh>
        {/* Balok atas kusen lorong */}
        <mesh position={[0, 1.98, 0]} receiveShadow>
          <boxGeometry args={[2.3, 1.25, 0.22]} />
          <meshToonMaterial color="#474038" gradientMap={gradientMap} />
        </mesh>
        {/* Kusen kayu gelap di sekeliling lubang lorong (lebar bukaan x: -1.05..+1.05, y: -0.82..+2.95) */}
        <mesh position={[-1.06, -0.35, 0.02]}>
          <boxGeometry args={[0.14, 3.7, 0.28]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[1.06, -0.35, 0.02]}>
          <boxGeometry args={[0.14, 3.7, 0.28]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 1.42, 0.02]}>
          <boxGeometry args={[2.28, 0.16, 0.28]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* JAM BANDUL TUA RUMAH KAMPUNG di dinding kiri ruang tamu */}
      <group position={[-2.94, 1.75, -0.95]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.72, 1.55, 0.22]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.04, 1.02, 1.15]}>
          <boxGeometry args={[0.72, 1.55, 0.22]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Muka jam 23:35 */}
        <mesh position={[0, 0.34, 0.12]}>
          <circleGeometry args={[0.25, 24]} />
          <meshBasicMaterial map={clockFaceTex} />
        </mesh>
        {/* Kotak kaca gelap & bandul kuningan berayun */}
        <mesh position={[0, -0.34, 0.115]}>
          <planeGeometry args={[0.42, 0.62]} />
          <meshBasicMaterial color="#1A1512" />
        </mesh>
        <group position={[0, -0.08, 0.125]} rotation={[0, 0, pendulumSwing]}>
          <mesh position={[0, -0.22, 0]}>
            <boxGeometry args={[0.024, 0.42, 0.02]} />
            <meshBasicMaterial color="#CFA654" />
          </mesh>
          <mesh position={[0, -0.44, 0]}>
            <circleGeometry args={[0.085, 16]} />
            <meshBasicMaterial color="#E2BA64" />
          </mesh>
        </group>
      </group>

      {/* KURSI TAMU KAYU & MEJA KECIL di kanan ruang tamu */}
      <group position={[2.08, -0.38, -0.65]} rotation={[0, -0.45, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.05, 0.14, 0.95]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.56, -0.42]} castShadow>
          <boxGeometry args={[1.05, 1.0, 0.12]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.44, -0.22, -0.38],
          [0.44, -0.22, -0.38],
          [-0.44, -0.22, 0.38],
          [0.44, -0.22, 0.38],
        ].map((lp, idx) => (
          <mesh key={idx} position={lp as [number, number, number]}>
            <boxGeometry args={[0.08, 0.44, 0.08]} />
            <meshToonMaterial color="#3A281E" gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>

      {/* DAPUR BELAKANG TEMARAM: BOHLAM KUNING GANTUNG BERGOYANG + BERKEDIP */}
      <group position={[0.0, 4.05, -4.75]} rotation={[0, 0, bulbSway]}>
        <mesh position={[0, -0.58, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 1.16, 8]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
        <mesh position={[0, -1.16, 0]}>
          <coneGeometry args={[0.24, 0.15, 16]} />
          <meshToonMaterial color="#2D3631" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -1.28, 0]}>
          <sphereGeometry args={[0.11, 14, 14]} />
          <meshBasicMaterial color={flickerVal > 0.5 ? '#FFE7A3' : '#5E4B28'} />
        </mesh>
        <pointLight
          position={[0, -1.42, 0.15]}
          intensity={2.1 * flickerVal}
          distance={8.5}
          color="#FFC86E"
        />
      </group>

      {/* MEJA DAPUR KAYU + PIRING KERAMIK BERADU + PANCI LAUK (z = -5.85) */}
      <group position={[0.0, 0.08, -5.85]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.12, 1.15]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.01, 1.15, 1.02]}>
          <boxGeometry args={[3.4, 0.12, 1.15]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Kabinet bawah meja dapur */}
        <mesh position={[0, -0.46, 0]}>
          <boxGeometry args={[3.2, 0.84, 1.02]} />
          <meshToonMaterial color="#3A2A21" gradientMap={gradientMap} />
        </mesh>

        {/* Tumpukan Piring Keramik Putih (bergetar pelan saat suara piring beradu!) */}
        <group position={[-0.42 + plateShake, 0.12, 0.1]}>
          {[0, 0.055, 0.11].map((py, idx) => (
            <group key={idx} position={[0, py, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.26, 0.19, 0.04, 22]} />
                <meshToonMaterial color="#EAE6DC" gradientMap={gradientMap} />
              </mesh>
              <mesh scale={[1.05, 1.25, 1.05]}>
                <cylinderGeometry args={[0.26, 0.19, 0.04, 22]} />
                <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Panci Lauk Hangat + Uap samar di kanan meja dapur */}
        <group position={[0.58, 0.25, 0.06]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.28, 0.26, 0.36, 20]} />
            <meshToonMaterial color="#68727D" gradientMap={gradientMap} />
          </mesh>
          <mesh scale={[1.06, 1.04, 1.06]}>
            <cylinderGeometry args={[0.28, 0.26, 0.36, 20]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>
          {/* Uap tipis naik */}
          {[0, 1].map((sIdx) => {
            const p = ((frame * 0.022 + sIdx * 0.5) % 1);
            return (
              <mesh
                key={sIdx}
                position={[Math.sin(p * 6 + sIdx) * 0.05, 0.25 + p * 0.45, 0]}
                scale={0.07 + p * 0.06}
              >
                <sphereGeometry args={[1, 10, 10]} />
                <meshBasicMaterial color="#F7EFE0" transparent opacity={0.28 * (1 - p)} />
              </mesh>
            );
          })}
        </group>
      </group>

      {/* SOSOK PENIRU IBU DI DAPUR / LORONG! */}
      <KitchenMimic3D stage={mimicStage} frame={frame} eyeGlow={mimicEyeGlow} />
    </group>
  );
};
