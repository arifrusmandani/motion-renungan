import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { Stickman3D, type CharacterMood, type HeadMotionSpec } from './Stickman3D';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

export type MirrorDoubleMode =
  | 'hidden'
  | 'synced'
  | 'delayedTurn'
  | 'delayedBlink'
  | 'standWhileBending'
  | 'tapGlassClose';

/**
 * Label kardus pindahan ("PINDAHAN · PECAH BELAH").
 */
const createBoxLabelTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#A88256';
  ctx.fillRect(0, 0, 256, 128);
  // Packing tape strip on top
  ctx.fillStyle = '#C9A978';
  ctx.fillRect(0, 0, 256, 22);
  ctx.strokeStyle = '#3B2818';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 34, 228, 78);
  ctx.fillStyle = '#2B1D12';
  ctx.font = '900 26px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PINDAHAN', 128, 70);
  ctx.font = '700 17px Montserrat, Arial, sans-serif';
  ctx.fillText('KAMAR TENGAH', 128, 98);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Kilau kaca cermin tua berdebu halus (translucent sheen + diagonal reflection streaks).
 */
const createMirrorGlassSheenTexture = (): THREE.CanvasTexture => {
  const w = 256;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, w, h);

  // Aged vignette tarnish around mirror edges
  const rad = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, h * 0.58);
  rad.addColorStop(0, 'rgba(155, 195, 220, 0.04)');
  rad.addColorStop(0.75, 'rgba(90, 120, 138, 0.10)');
  rad.addColorStop(1, 'rgba(18, 26, 30, 0.36)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);

  // Crisp diagonal glass specular highlight streaks
  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.rotate(-0.55);
  ctx.fillStyle = 'rgba(220, 242, 255, 0.11)';
  ctx.fillRect(-220, -26, 440, 22);
  ctx.fillStyle = 'rgba(220, 242, 255, 0.06)';
  ctx.fillRect(-220, 8, 440, 10);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Kardus pindahan yang ditempatkan di ruang asli dan dipantulkan juga di ruang cermin!
 */
const MovingBoxesCluster: React.FC<{ zMirrorSign?: 1 | -1 }> = ({ zMirrorSign = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const boxTex = useMemo(() => createBoxLabelTexture(), []);

  // Mirror plane sits at z = -2.20; helper mirrors z across -2.20 when zMirrorSign === -1
  const mz = (z: number) => (zMirrorSign === 1 ? z : -4.4 - z);

  return (
    <group>
      {/* Tumpukan 2 kardus kiri */}
      <group position={[-1.66, -0.46, mz(-1.15)]} rotation={[0, 0.26 * zMirrorSign, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.72, 0.78]} />
          <meshToonMaterial map={boxTex} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.03, 1.03, 1.03]}>
          <boxGeometry args={[0.92, 0.72, 0.78]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        <mesh position={[0.06, 0.64, -0.04]} rotation={[0, -0.28 * zMirrorSign, 0]} castShadow>
          <boxGeometry args={[0.74, 0.56, 0.66]} />
          <meshToonMaterial color="#9E794E" gradientMap={gradientMap} />
        </mesh>
        <mesh
          position={[0.06, 0.64, -0.04]}
          rotation={[0, -0.28 * zMirrorSign, 0]}
          scale={[1.04, 1.04, 1.04]}
        >
          <boxGeometry args={[0.74, 0.56, 0.66]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      </group>

      {/* Kardus tunggal kanan */}
      <group position={[1.64, -0.5, mz(-1.25)]} rotation={[0, -0.32 * zMirrorSign, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.84, 0.64, 0.74]} />
          <meshToonMaterial map={boxTex} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.03, 1.03, 1.03]}>
          <boxGeometry args={[0.84, 0.64, 0.74]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Kunci rumah besi dengan gantungan merah yang jatuh di lantai keramik.
 */
const DroppedKeyRing3D: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[-Math.PI / 2, 0, 0.55]} scale={1.32}>
      {/* Ring besi */}
      <mesh>
        <torusGeometry args={[0.09, 0.018, 10, 20]} />
        <meshBasicMaterial color="#DCE6F0" />
      </mesh>
      {/* Batang kunci logam mengilap */}
      <mesh position={[0.18, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 0.24, 10]} />
        <meshBasicMaterial color="#E6EEF7" />
      </mesh>
      <mesh position={[0.26, -0.02, 0]}>
        <boxGeometry args={[0.06, 0.06, 0.02]} />
        <meshBasicMaterial color="#E6EEF7" />
      </mesh>
      {/* Gantungan kunci plastik merah ("NO. 07") agar langsung terbaca jelas di lantai! */}
      <mesh position={[-0.18, -0.04, 0]}>
        <boxGeometry args={[0.2, 0.11, 0.03]} />
        <meshToonMaterial color="#C9222B" gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};

/**
 * Set 3D Kontrakan Tua + Cermin Kayu Besar Dipaku Mati ke Tembok (Portal Mirror z = -2.20):
 * Memantulkan seluruh ruangan + kardus pindahan + lampu gantung + Kembaran 3D Karakter
 * yang bisa bergerak sinkron, terlambat menoleh/berkedip 1 detik, atau berdiri tersenyum sendiri!
 */
export const KontrakanMirrorSet3D: React.FC<{
  frame: number;
  mirrorMode?: MirrorDoubleMode;
  bulbOn?: boolean;
  bulbFlicker?: boolean;
  showDroppedKey?: boolean;
  mirrorSpeakingWindows?: Array<[number, number]>;
}> = ({
  frame,
  mirrorMode = 'synced',
  bulbOn = true,
  bulbFlicker = false,
  showDroppedKey = false,
  mirrorSpeakingWindows = [],
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const glassTex = useMemo(() => createMirrorGlassSheenTexture(), []);

  const bulbSway = Math.sin(frame * 0.04) * 0.045;
  const flickerVal = !bulbOn
    ? 0.04
    : bulbFlicker && (frame % 21 === 0 || frame % 21 === 1 || frame % 39 === 0)
      ? 0.18
      : 1.0;

  // Konfigurasi Kembaran Cermin 3D berdasarkan mirrorMode!
  const mirrorActor = (() => {
    if (mirrorMode === 'hidden') return null;

    const isMirrorSpeaking = mirrorSpeakingWindows.some(
      ([s, e]) => frame >= s && frame <= e,
    );

    switch (mirrorMode) {
      case 'delayedTurn': {
        // Real actor turns head at local frames 12..38; Mirror Double lags by 32 frames (~1.1s)!
        const delayedHead: HeadMotionSpec = {
          fromYaw: 0.06,
          toYaw: -0.42,
          fromPitch: 0.0,
          toPitch: 0.03,
          startFrame: 46,
          endFrame: 78,
        };
        return {
          pos: [-0.26, 0.0, -3.45] as [number, number, number],
          rotY: 0.22,
          mood: 'neutral' as CharacterMood,
          frameUsed: Math.max(0, frame - 30),
          headMotion: delayedHead,
          forcedBlinkAt: undefined,
          uncannyGrin: false,
          eyeLookX: 0.22,
          eyeLookY: 0,
          isSpeaking: false,
        };
      }
      case 'delayedBlink': {
        // Real actor blinks at local f=14; Mirror Double blinks LATE at local f=58 ("pantulannya telat berkedip")!
        return {
          pos: [-0.26, 0.0, -3.42] as [number, number, number],
          rotY: 0.22,
          mood: 'neutral' as CharacterMood,
          frameUsed: frame,
          headMotion: undefined,
          forcedBlinkAt: 58,
          uncannyGrin: false,
          eyeLookX: 0.2,
          eyeLookY: 0,
          isSpeaking: false,
        };
      }
      case 'standWhileBending': {
        // Real actor bends down to floor on right; Mirror Double stays STANDING BOLT UPRIGHT & SMILING WIDELY on left!
        return {
          pos: [-0.24, 0.0, -3.35] as [number, number, number],
          rotY: 0.2,
          mood: 'warm' as CharacterMood,
          frameUsed: frame,
          headMotion: {
            fromRoll: 0.0,
            toRoll: 0.14,
            fromPitch: 0.04,
            toPitch: 0.16,
            startFrame: 16,
            endFrame: 95,
          },
          forcedBlinkAt: undefined,
          uncannyGrin: true,
          eyeLookX: 0.28,
          eyeLookY: -0.38,
          isSpeaking: isMirrorSpeaking,
        };
      }
      case 'tapGlassClose': {
        // Mirror Double steps right up flush behind the glass, tilting head with uncanny wide grin & speaking!
        return {
          pos: [-0.04, 0.02, -2.74] as [number, number, number],
          rotY: 0.06,
          mood: 'warm' as CharacterMood,
          frameUsed: frame,
          headMotion: {
            fromRoll: 0.1,
            toRoll: 0.22,
            fromPitch: 0.04,
            toPitch: 0.0,
            startFrame: 0,
            endFrame: 90,
          },
          forcedBlinkAt: undefined,
          uncannyGrin: true,
          eyeLookX: 0.15,
          eyeLookY: -0.08,
          isSpeaking: isMirrorSpeaking,
        };
      }
      case 'synced':
      default:
        return {
          pos: [-0.26, 0.0, -3.48] as [number, number, number],
          rotY: 0.22,
          mood: 'neutral' as CharacterMood,
          frameUsed: frame,
          headMotion: undefined,
          forcedBlinkAt: undefined,
          uncannyGrin: false,
          eyeLookX: 0,
          eyeLookY: 0,
          isSpeaking: false,
        };
    }
  })();

  return (
    <group>
      {/* ==================== RUANG ASLI (z = -2.20 .. +3.60) ==================== */}
      <mesh position={[0, -0.82, 0.7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 5.8]} />
        <meshToonMaterial color="#343A35" gradientMap={gradientMap} />
      </mesh>
      {/* Nat ubin lantai ruang asli */}
      {[-2.4, -1.2, 0, 1.2, 2.4].map((gx, i) => (
        <mesh key={`rgx-${i}`} position={[gx, -0.815, 0.7]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.02, 5.8]} />
          <meshBasicMaterial color="#222723" />
        </mesh>
      ))}
      {[-1.6, -0.4, 0.8, 2.0].map((gz, i) => (
        <mesh key={`rgz-${i}`} position={[0, -0.815, gz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6.8, 0.02]} />
          <meshBasicMaterial color="#222723" />
        </mesh>
      ))}

      {/* Dinding samping kiri & kanan + plafon ruang asli (warna hijau-olive kusam kontrakan tua!) */}
      <mesh position={[-3.15, 1.6, 0.7]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[5.8, 5.2]} />
        <meshToonMaterial color="#2D3630" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[3.15, 1.6, 0.7]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[5.8, 5.2]} />
        <meshToonMaterial color="#27302A" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 3.95, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.8, 5.8]} />
        <meshToonMaterial color="#212723" gradientMap={gradientMap} />
      </mesh>

      {/* Jendela Krepyak Kayu Tua di dinding kiri ruang asli */}
      <group position={[-3.08, 1.85, 0.25]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[1.55, 1.75, 0.1]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        {[-0.5, -0.25, 0, 0.25, 0.5].map((ly, i) => (
          <mesh key={i} position={[0, ly, 0.06]}>
            <boxGeometry args={[1.35, 0.05, 0.04]} />
            <meshBasicMaterial color="#1D1612" />
          </mesh>
        ))}
      </group>

      {/* Bohlam Gantung Ruang Tengah Kontrakan */}
      <group position={[0, 3.92, -0.65]} rotation={[0, 0, bulbSway]}>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.9, 8]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
        <mesh position={[0, -0.92, 0]}>
          <coneGeometry args={[0.24, 0.14, 16]} />
          <meshToonMaterial color="#2A332E" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -1.04, 0]}>
          <sphereGeometry args={[0.1, 14, 14]} />
          <meshBasicMaterial color={flickerVal > 0.3 ? '#FFE8B0' : '#3A3528'} />
        </mesh>
        <pointLight
          position={[0, -1.18, 0.15]}
          intensity={1.65 * flickerVal}
          distance={8.5}
          color="#FFE1A6"
        />
      </group>

      {/* Kardus Pindahan Ruang Asli */}
      <MovingBoxesCluster zMirrorSign={1} />

      {/* Kunci Kontrakan Jatuh di Lantai */}
      {showDroppedKey ? <DroppedKeyRing3D position={[0.22, -0.8, -1.12]} /> : null}

      {/* ==================== DINDING CERMIN & BINGKAI KAYU UKIR TUA (z = -2.20) ==================== */}
      {/* Sekat dinding di sekeliling lubang cermin (x: -1.18..+1.18, y: -0.52..+2.72 terbuka ke dunia cermin!) */}
      <group position={[0, 0, -2.2]}>
        {/* Dinding kiri cermin */}
        <mesh position={[-2.22, 1.6, 0]} receiveShadow>
          <boxGeometry args={[2.08, 5.2, 0.16]} />
          <meshToonMaterial color="#313B34" gradientMap={gradientMap} />
        </mesh>
        {/* Dinding kanan cermin */}
        <mesh position={[2.22, 1.6, 0]} receiveShadow>
          <boxGeometry args={[2.08, 5.2, 0.16]} />
          <meshToonMaterial color="#313B34" gradientMap={gradientMap} />
        </mesh>
        {/* Dinding atas cermin */}
        <mesh position={[0, 3.42, 0]} receiveShadow>
          <boxGeometry args={[2.44, 1.4, 0.16]} />
          <meshToonMaterial color="#313B34" gradientMap={gradientMap} />
        </mesh>
        {/* Dinding bawah cermin */}
        <mesh position={[0, -0.68, 0]} receiveShadow>
          <boxGeometry args={[2.44, 0.32, 0.16]} />
          <meshToonMaterial color="#252B26" gradientMap={gradientMap} />
        </mesh>

        {/* BINGKAI CERMIN KAYU UKIR TUA BESAR + 4 PAKU BESI MATI DI SUDUT! */}
        {/* Tiang kiri & kanan bingkai cermin */}
        <mesh position={[-1.24, 1.1, 0.06]} castShadow>
          <boxGeometry args={[0.2, 3.48, 0.22]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[1.24, 1.1, 0.06]} castShadow>
          <boxGeometry args={[0.2, 3.48, 0.22]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        {/* Mahkota atas & ambang bawah bingkai cermin */}
        <mesh position={[0, 2.8, 0.08]} castShadow>
          <boxGeometry args={[2.76, 0.24, 0.26]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 2.98, 0.08]} castShadow>
          <boxGeometry args={[1.65, 0.18, 0.22]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.56, 0.08]} castShadow>
          <boxGeometry args={[2.72, 0.18, 0.24]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>

        {/* 4 Plat Besi & Paku Besar ("dipaku mati ke tembok") */}
        {[
          [-1.24, 2.78],
          [1.24, 2.78],
          [-1.24, -0.54],
          [1.24, -0.54],
        ].map(([nx, ny], idx) => (
          <group key={idx} position={[nx, ny, 0.2]}>
            <mesh>
              <boxGeometry args={[0.18, 0.18, 0.03]} />
              <meshBasicMaterial color="#4A525A" />
            </mesh>
            <mesh position={[0, 0, 0.03]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color="#181C20" />
            </mesh>
          </group>
        ))}

        {/* Kaca Cermin Berkilau Halus + Tarnish Tua */}
        <mesh position={[0, 1.1, 0.02]}>
          <planeGeometry args={[2.34, 3.26]} />
          <meshBasicMaterial map={glassTex} transparent depthWrite={false} />
        </mesh>
      </group>

      {/* ==================== DUNIA PANTULAN DI DALAM CERMIN (z = -2.20 .. -8.00) ==================== */}
      <group>
        {/* Lantai pantulan cermin */}
        <mesh position={[0, -0.82, -5.1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.2, 5.8]} />
          <meshToonMaterial color="#2C3432" gradientMap={gradientMap} />
        </mesh>
        {[-2.4, -1.2, 0, 1.2, 2.4].map((gx, i) => (
          <mesh key={`mgx-${i}`} position={[gx, -0.815, -5.1]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.02, 5.8]} />
            <meshBasicMaterial color="#1D2321" />
          </mesh>
        ))}
        {/* Dinding belakang, kiri, kanan & plafon dunia cermin (sedikit lebih dingin/kebiruan!) */}
        <mesh position={[0, 1.6, -7.8]}>
          <planeGeometry args={[7.2, 5.2]} />
          <meshToonMaterial color="#222B2A" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-3.15, 1.6, -5.1]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[5.8, 5.2]} />
          <meshToonMaterial color="#252E2B" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[3.15, 1.6, -5.1]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[5.8, 5.2]} />
          <meshToonMaterial color="#222A28" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 3.95, -5.1]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6.8, 5.8]} />
          <meshToonMaterial color="#1B2220" gradientMap={gradientMap} />
        </mesh>

        {/* Bohlam pantulan di dalam cermin */}
        <group position={[0, 3.92, -3.75]} rotation={[0, 0, bulbSway]}>
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.9, 8]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>
          <mesh position={[0, -0.92, 0]}>
            <coneGeometry args={[0.24, 0.14, 16]} />
            <meshToonMaterial color="#242E2B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, -1.04, 0]}>
            <sphereGeometry args={[0.1, 14, 14]} />
            <meshBasicMaterial color={flickerVal > 0.3 ? '#D8EBF5' : '#2C3338'} />
          </mesh>
          <pointLight
            position={[0, -1.2, 0.3]}
            intensity={1.25 * flickerVal}
            distance={6.5}
            color="#B8D8EE"
          />
        </group>

        {/* Kardus Pindahan Pantulan Cermin */}
        <MovingBoxesCluster zMirrorSign={-1} />

        {/* KEMBARAN 3D DI DALAM CERMIN! */}
        {mirrorActor ? (
          <Stickman3D
            role="mahasiswa"
            position={mirrorActor.pos}
            rotationY={mirrorActor.rotY}
            scale={0.88}
            mood={mirrorActor.mood}
            armPose="sadDown"
            frame={mirrorActor.frameUsed}
            blinkOffset={18}
            isSpeaking={mirrorActor.isSpeaking}
            headMotion={mirrorActor.headMotion}
            eyeLookX={mirrorActor.eyeLookX}
            eyeLookY={mirrorActor.eyeLookY}
            showLegs={true}
            forcedBlinkAt={mirrorActor.forcedBlinkAt}
            uncannyGrin={mirrorActor.uncannyGrin}
          />
        ) : null}
      </group>
    </group>
  );
};
