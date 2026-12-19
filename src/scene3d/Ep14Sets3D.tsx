import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#221814';

const ToonBox14: React.FC<{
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

/**
 * Komponen Riak Ketukan Dinding (Visualisasi gelombang ketukan halus di permukaan tembok)
 */
const WallKnockRipples3D: React.FC<{
  frame: number;
  startFrame?: number;
  count?: 2 | 3;
  position: [number, number, number];
  rotationY?: number;
  color?: string;
}> = ({
  frame,
  startFrame,
  count = 3,
  position,
  rotationY = Math.PI / 2,
  color = '#CFE4FF',
}) => {
  if (startFrame === undefined) return null;
  const interval = 22;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {Array.from({ length: count }).map((_, idx) => {
        const local = frame - (startFrame + idx * interval);
        if (local < 0 || local > 26) return null;
        const p = local / 26;
        const radius = 0.06 + p * 0.34;
        const opacity = (1 - p) * 0.72;
        return (
          <mesh key={idx}>
            <ringGeometry args={[radius, radius + 0.022, 28]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={opacity}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
};

/**
 * Komponen Tongkat Putih Tunanetra (White & Red Blind Mobility Cane — Ikonik & Jelas)
 */
const BlindWhiteCane3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position, rotation = [0.12, 0.15, -0.24] }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation}>
      {/* Gagang karet hitam atas */}
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.016, 0.015, 0.18, 12]} />
        <meshToonMaterial color="#22252A" gradientMap={gradientMap} />
      </mesh>
      {/* Tali pergelangan tangan */}
      <mesh position={[0.02, 0.54, 0]} rotation={[0, 0, 0.4]}>
        <torusGeometry args={[0.028, 0.004, 8, 16]} />
        <meshBasicMaterial color="#2C3036" />
      </mesh>
      {/* Batang putih reflektif utama */}
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.64, 12]} />
        <meshToonMaterial color="#F8FAFC" gradientMap={gradientMap} />
      </mesh>
      {/* Pita merah reflektif khas tongkat tunanetra di bagian bawah */}
      <mesh position={[0, -0.32, 0]} castShadow>
        <cylinderGeometry args={[0.013, 0.013, 0.22, 12]} />
        <meshToonMaterial color="#D9322A" gradientMap={gradientMap} />
      </mesh>
      {/* Ujung bola putar putih di dasar tongkat */}
      <mesh position={[0, -0.45, 0]} castShadow>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
};

/**
 * SET 1: KAMAR KOS PEMUDA MALAM HARI (Shots 1, 2, 5, 6)
 * Dinding bersama ada di sisi kiri (x = -1.28), tempat tidur menempel ke dinding itu,
 * jam dinding bulat menunjukkan 12:00 atau 00:08.
 */
export const KamarKosMalamSet3D: React.FC<{
  frame: number;
  clockPastMidnight?: boolean;
  knockStartFrame?: number;
}> = ({ frame, clockPastMidnight = false, knockStartFrame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Jarum menit: 12:00 tegak lurus ke atas (0 rad), lewat tengah malam 00:08 miring ke kanan (-0.82 rad)
  const minuteAngle = clockPastMidnight ? -0.82 : 0;

  return (
    <group>
      {/* Lantai keramik kos abu-krem redup */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[5.4, 5.4]} />
        <meshToonMaterial color="#8E949E" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang */}
      <ToonBox14 args={[5.4, 3.5, 0.18]} color="#A8B0BC" position={[0, 1.75, -1.68]} />
      {/* Dinding kiri (DINDING BERSAMA tempat ketukan terdengar!) */}
      <ToonBox14 args={[0.2, 3.5, 5.4]} color="#9BA4B2" position={[-1.32, 1.75, 0.2]} />
      {/* List kayu bawah dinding */}
      <ToonBox14 args={[0.04, 0.14, 5.4]} color="#4B3B30" position={[-1.21, 0.07, 0.2]} />

      {/* Riak visual ketukan dari balik dinding kiri */}
      <WallKnockRipples3D
        frame={frame}
        startFrame={knockStartFrame}
        count={3}
        position={[-1.2, 1.18, -0.32]}
        rotationY={Math.PI / 2}
        color="#B8DAFF"
      />

      {/* Jam Dinding Bulat (12:00 / 00:08) */}
      <group position={[-0.25, 2.04, -1.56]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.05, 28]} />
          <meshToonMaterial color="#2D333D" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <circleGeometry args={[0.21, 28]} />
          <meshBasicMaterial color="#F2F5FA" />
        </mesh>
        {/* Titik angka 12, 3, 6, 9 */}
        {[
          [0, 0.17],
          [0.17, 0],
          [0, -0.17],
          [-0.17, 0],
        ].map(([tx, ty], i) => (
          <mesh key={i} position={[tx, ty, 0.032]}>
            <boxGeometry args={[0.02, 0.02, 0.005]} />
            <meshBasicMaterial color="#1D222B" />
          </mesh>
        ))}
        {/* Jarum jam pendek mengarah ke angka 12 */}
        <mesh position={[0, 0.052, 0.035]}>
          <boxGeometry args={[0.018, 0.11, 0.008]} />
          <meshBasicMaterial color="#1D222B" />
        </mesh>
        {/* Jarum menit panjang */}
        <group position={[0, 0, 0.038]} rotation={[0, 0, minuteAngle]}>
          <mesh position={[0, 0.075, 0]}>
            <boxGeometry args={[0.012, 0.155, 0.008]} />
            <meshBasicMaterial color="#1D222B" />
          </mesh>
        </group>
        <mesh position={[0, 0, 0.042]}>
          <circleGeometry args={[0.016, 10]} />
          <meshBasicMaterial color="#C93B32" />
        </mesh>
      </group>

      {/* Ranjang Kayu Single menempel ke dinding kiri (tinggi kasur y = 0.44) */}
      <group position={[-0.62, 0, -0.35]}>
        {/* Dipan kayu & kepala ranjang di sisi kiri */}
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.16, 0.24, 1.85]} />
          <meshToonMaterial map={woodTex} color="#5E402B" gradientMap={gradientMap} />
        </mesh>
        <ToonBox14 args={[0.08, 0.85, 1.85]} color="#4E3422" position={[-0.55, 0.48, 0]} />
        {/* Kasur putih-biru & seprai */}
        <ToonBox14 args={[1.1, 0.18, 1.78]} color="#DCE4F0" position={[0.02, 0.36, 0]} outline />
        {/* Selimut biru tua */}
        <ToonBox14 args={[0.72, 0.19, 1.79]} color="#344B6E" position={[0.2, 0.37, 0]} />
        {/* Bantal di dekat dinding kiri */}
        <ToonBox14 args={[0.28, 0.1, 0.56]} color="#F2F5FA" position={[-0.34, 0.49, -0.45]} outline />
      </group>

      {/* Meja Belajar Kos & Lampu Tidur Redup di Kanan */}
      <group position={[0.92, 0, -1.12]}>
        <ToonBox14 args={[0.88, 0.06, 0.56]} color="#6A4830" position={[0, 0.72, 0]} />
        {[
          [-0.38, -0.22],
          [0.38, -0.22],
          [-0.38, 0.22],
          [0.38, 0.22],
        ].map(([lx, lz], i) => (
          <ToonBox14 key={i} args={[0.05, 0.7, 0.05]} color="#523724" position={[lx, 0.35, lz]} />
        ))}
        {/* Lampu meja kecil biru-kuning lembut */}
        <mesh position={[0.2, 0.82, -0.08]}>
          <cylinderGeometry args={[0.07, 0.1, 0.14, 12]} />
          <meshToonMaterial color="#3B4D63" gradientMap={gradientMap} />
        </mesh>
        <pointLight position={[0.2, 0.9, 0.05]} intensity={0.85} distance={4.5} color="#8AB4E8" />
      </group>
    </group>
  );
};

/**
 * SET 2: LORONG KOS SEPI & PINTU KAMAR 04 (Shots 3 & 7)
 * Menampilkan pintu kamar sebelah bernomor "04" yang tertutup rapat, lalu didorong buka di Shot 7.
 */
export const LorongKosPintu04Set3D: React.FC<{
  frame: number;
  doorPushOpen?: boolean;
  pushStartFrame?: number;
}> = ({ frame, doorPushOpen = false, pushStartFrame = 38 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const plate04Tex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#C9A86A';
      ctx.fillRect(0, 0, 256, 128);
      ctx.strokeStyle = '#5C4422';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, 240, 112);
      ctx.font = 'bold 74px sans-serif';
      ctx.fillStyle = '#2A1D12';
      ctx.textAlign = 'center';
      ctx.fillText('04', 128, 90);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const doorAngle = doorPushOpen
    ? interpolate(frame, [pushStartFrame, pushStartFrame + 32], [0, -1.18], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <group>
      {/* Lantai lorong kos */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.4]} receiveShadow>
        <planeGeometry args={[5.6, 6.4]} />
        <meshToonMaterial color="#8A8E96" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding utama lorong tempat deretan pintu kamar */}
      <ToonBox14 args={[6.2, 3.6, 0.2]} color="#B6B2A6" position={[0, 1.8, -1.25]} />
      <ToonBox14 args={[6.2, 0.52, 0.22]} color="#6E6A60" position={[0, 0.26, -1.24]} />
      {/* Dinding ujung lorong kiri */}
      <ToonBox14 args={[0.2, 3.6, 5.0]} color="#9E9A8F" position={[-2.4, 1.8, 0.4]} />

      {/* Lampu plafon lorong redup */}
      <mesh position={[0, 3.05, 0.1]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="#FFE5A8" />
      </mesh>
      <pointLight position={[0, 2.85, 0.2]} intensity={1.15} distance={6.5} color="#FFD996" />

      {/* Pintu Kamar 04 (Kamar Nenek di tengah-kiri) */}
      <group position={[-0.32, 1.08, -1.14]}>
        <ToonBox14 args={[1.08, 2.2, 0.09]} color="#4A3423" />
        {/* Cahaya redup hangat dari dalam kamar Nenek saat pintu terbuka */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[0.94, 2.08]} />
          <meshBasicMaterial color={doorPushOpen ? '#4A3828' : '#151821'} />
        </mesh>
        {/* Daun pintu kayu berengsel di kiri */}
        <group position={[-0.46, 0, 0.03]} rotation={[0, doorAngle, 0]}>
          <mesh position={[0.46, 0, 0]} castShadow>
            <boxGeometry args={[0.94, 2.08, 0.045]} />
            <meshToonMaterial map={woodTex} color="#6D4C35" gradientMap={gradientMap} />
          </mesh>
          {/* Plat nomor kamar "04" */}
          <mesh position={[0.46, 0.56, 0.026]}>
            <planeGeometry args={[0.24, 0.12]} />
            <meshBasicMaterial map={plate04Tex} />
          </mesh>
          {/* Gagang pintu */}
          <mesh position={[0.82, -0.04, 0.042]}>
            <sphereGeometry args={[0.035, 10, 10]} />
            <meshToonMaterial color="#C8A96E" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* Pintu Kamar 05 (Kamar Pemuda di sisi kanan) */}
      <group position={[1.45, 1.08, -1.14]}>
        <ToonBox14 args={[1.06, 2.2, 0.09]} color="#4A3423" />
        <mesh position={[0, 0, 0.03]} castShadow>
          <boxGeometry args={[0.94, 2.08, 0.045]} />
          <meshToonMaterial map={woodTex} color="#75523A" gradientMap={gradientMap} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * SET 3: SPLIT-WALL CUTAWAY — DUA KAMAR BERSEBELAHAN DIBELAH DINDING TENGAH (Shots 4, 11, 12)
 * - Mode 'mysteryDark': Kamar kiri (Nenek) gelap gulita misterius, kamar kanan (Pemuda) biru tegang.
 * - Mode 'warmConnected': Kedua kamar menyala kuning keemasan hangat, saling mengetuk dinding dengan senyum!
 */
export const DuaKamarBelahDindingSet3D: React.FC<{
  frame: number;
  splitMode?: 'mysteryDark' | 'warmConnected';
  knockLeftStartFrame?: number;
  knockRightStartFrame?: number;
}> = ({
  frame,
  splitMode = 'warmConnected',
  knockLeftStartFrame,
  knockRightStartFrame,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const isWarm = splitMode === 'warmConnected';

  return (
    <group>
      {/* === SISI KIRI (x < 0): KAMAR NENEK === */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.45, 0, 0]} receiveShadow>
        <planeGeometry args={[2.9, 4.8]} />
        <meshToonMaterial color={isWarm ? '#CBBFA9' : '#121622'} gradientMap={gradientMap} />
      </mesh>
      <ToonBox14
        args={[2.9, 3.4, 0.16]}
        color={isWarm ? '#E4D7C1' : '#141926'}
        position={[-1.45, 1.7, -1.55]}
      />
      {/* Ranjang Nenek menempel ke dinding tengah (x = -0.58) */}
      <group position={[-0.64, 0, -0.25]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[1.02, 0.24, 1.72]} />
          <meshToonMaterial
            map={woodTex}
            color={isWarm ? '#6B4830' : '#1B1D26'}
            gradientMap={gradientMap}
          />
        </mesh>
        <ToonBox14
          args={[0.98, 0.18, 1.66]}
          color={isWarm ? '#EFE5D4' : '#1E2330'}
          position={[0, 0.36, 0]}
        />
        <ToonBox14
          args={[0.64, 0.19, 1.67]}
          color={isWarm ? '#8C5B66' : '#181C28'}
          position={[-0.16, 0.37, 0]}
        />
      </group>
      {/* Tongkat putih di sisi ranjang Nenek (hanya tampak saat mode terang/hangat) */}
      {isWarm ? (
        <BlindWhiteCane3D position={[-1.22, 0.46, 0.32]} rotation={[0.08, 0.2, 0.22]} />
      ) : (
        /* Kabut bayangan gelap pekat saat masih misteri di Babak 1 */
        <mesh position={[-1.18, 1.25, 0.45]}>
          <planeGeometry args={[2.2, 2.8]} />
          <meshBasicMaterial color="#090D16" transparent opacity={0.84} />
        </mesh>
      )}

      {/* === DINDING PEMBATAS TENGAH (x = 0, Cross-Section proporsional) === */}
      <ToonBox14 args={[0.11, 3.45, 2.9]} color="#D6CFC2" position={[0, 1.72, -0.2]} />
      {/* Permukaan potong arsitektural gelap menghadap kamera agar batas 2 kamar tegas & ramping */}
      <mesh position={[0, 1.72, 1.26]}>
        <boxGeometry args={[0.12, 3.46, 0.04]} />
        <meshBasicMaterial color="#2B2420" />
      </mesh>

      {/* Riak ketukan 3x dari sisi Nenek & balasan 2x dari sisi Pemuda */}
      <WallKnockRipples3D
        frame={frame}
        startFrame={knockLeftStartFrame}
        count={3}
        position={[-0.09, 1.15, 0.15]}
        rotationY={-Math.PI / 2}
        color="#FFE29E"
      />
      <WallKnockRipples3D
        frame={frame}
        startFrame={knockRightStartFrame}
        count={2}
        position={[0.09, 1.15, 0.15]}
        rotationY={Math.PI / 2}
        color="#FFE29E"
      />

      {/* === SISI KANAN (x > 0): KAMAR PEMUDA === */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.45, 0, 0]} receiveShadow>
        <planeGeometry args={[2.9, 4.8]} />
        <meshToonMaterial color={isWarm ? '#C8C2B6' : '#7C8799'} gradientMap={gradientMap} />
      </mesh>
      <ToonBox14
        args={[2.9, 3.4, 0.16]}
        color={isWarm ? '#DFD6C5' : '#8F9BAE'}
        position={[1.45, 1.7, -1.55]}
      />
      {/* Ranjang Pemuda menempel ke dinding tengah (x = +0.64) */}
      <group position={[0.64, 0, -0.25]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[1.02, 0.24, 1.72]} />
          <meshToonMaterial map={woodTex} color="#5E402B" gradientMap={gradientMap} />
        </mesh>
        <ToonBox14 args={[0.98, 0.18, 1.66]} color="#E6ECF5" position={[0, 0.36, 0]} />
        <ToonBox14
          args={[0.64, 0.19, 1.67]}
          color={isWarm ? '#46648C' : '#2E4361'}
          position={[0.16, 0.37, 0]}
        />
      </group>

      {/* Pencahayaan per kamar sesuai mood */}
      {isWarm ? (
        <>
          <pointLight position={[-0.85, 2.35, 0.5]} intensity={1.55} distance={5.5} color="#FFD894" />
          <pointLight position={[0.85, 2.35, 0.5]} intensity={1.55} distance={5.5} color="#FFD894" />
        </>
      ) : (
        <pointLight position={[0.95, 2.2, 0.6]} intensity={1.15} distance={5.0} color="#82B0EC" />
      )}
    </group>
  );
};

/**
 * SET 4: INTERIOR KAMAR NENEK TUNANETRA (Shots 8, 9, 10)
 * Menampilkan tongkat putih tunanetra di samping kasur, nakas obat, dan gelas tumpah di lantai pada Shot 8.
 */
export const KamarNenekTunanetraSet3D: React.FC<{
  frame: number;
  spilledCupOnFloor?: boolean;
}> = ({ spilledCupOnFloor = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai kamar hangat sederhana */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[5.8, 5.6]} />
        <meshToonMaterial color="#C8BCA8" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang & dinding kanan */}
      <ToonBox14 args={[5.8, 3.5, 0.18]} color="#E3D7C3" position={[0, 1.75, -1.65]} />
      <ToonBox14 args={[0.18, 3.5, 5.6]} color="#D9CCB6" position={[1.75, 1.75, 0.2]} />

      {/* Lampu gantung kuning hangat sederhana */}
      <group position={[0.0, 2.82, -0.2]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.6, 8]} />
          <meshBasicMaterial color="#3A2E26" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshBasicMaterial color="#FFEBB5" />
        </mesh>
        <pointLight position={[0, -0.15, 0.1]} intensity={1.55} distance={6.5} color="#FFD996" />
      </group>

      {/* Ranjang Kayu Nenek (tinggi dudukan y = 0.44 agar sitChair pas!) */}
      <group position={[-0.68, 0, -0.32]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.18, 0.24, 1.86]} />
          <meshToonMaterial map={woodTex} color="#68462F" gradientMap={gradientMap} />
        </mesh>
        <ToonBox14 args={[1.18, 0.82, 0.08]} color="#543824" position={[0, 0.46, -0.9]} />
        <ToonBox14 args={[1.12, 0.18, 1.78]} color="#F2E9DA" position={[0, 0.36, 0]} outline />
        <ToonBox14 args={[1.13, 0.19, 1.05]} color="#875863" position={[0, 0.37, 0.34]} />
        <ToonBox14 args={[0.58, 0.1, 0.32]} color="#FAF5EB" position={[0, 0.49, -0.66]} outline />
      </group>

      {/* TONGKAT PUTIH TUNANETRA bersandar jelas tanpa terhalang di sisi kiri-depan kasur! */}
      <BlindWhiteCane3D position={[-0.46, 0.48, 0.42]} rotation={[0.08, 0.18, 0.22]} />

      {/* Meja Nakas Kecil dengan Botol Obat & Termos Air */}
      <group position={[0.38, 0, -0.95]}>
        <ToonBox14 args={[0.52, 0.58, 0.44]} color="#734E34" position={[0, 0.29, 0]} outline />
        {/* Botol obat kecil oranye-putih */}
        <mesh position={[-0.1, 0.64, 0.04]} castShadow>
          <cylinderGeometry args={[0.032, 0.032, 0.1, 12]} />
          <meshToonMaterial color="#D67C3B" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.1, 0.7, 0.04]}>
          <cylinderGeometry args={[0.034, 0.034, 0.025, 12]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        {/* Termos air hangat hijau pastel */}
        <mesh position={[0.1, 0.7, -0.04]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.22, 14]} />
          <meshToonMaterial color="#6D9886" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Gelas Tumpah & Genangan Air di Lantai (Shot 8 saat Nenek jatuh) */}
      {spilledCupOnFloor ? (
        <group position={[0.36, 0.045, 0.18]}>
          {/* Gelas terguling miring */}
          <mesh rotation={[0, 0.5, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.045, 0.036, 0.12, 14]} />
            <meshToonMaterial color="#DCEAF7" gradientMap={gradientMap} />
          </mesh>
          {/* Genangan air tumpah berkilau di lantai */}
          <mesh position={[0.14, -0.038, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.2, 20]} />
            <meshBasicMaterial color="#9EC9E8" transparent opacity={0.58} />
          </mesh>
        </group>
      ) : null}
    </group>
  );
};
