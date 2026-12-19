import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { MotorBebek3D } from './Ep12Sets3D';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1A1614';

const ToonBox18: React.FC<{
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
 * Helper: Pohon Jati Tinggi khas Alas Jawa
 */
const PohonJati3D: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.17, 3.2, 10]} />
        <meshToonMaterial color="#2C2520" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 3.25, 0]}>
        <dodecahedronGeometry args={[0.92, 0]} />
        <meshToonMaterial color="#182620" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-0.48, 2.85, 0.22]}>
        <dodecahedronGeometry args={[0.62, 0]} />
        <meshToonMaterial color="#14211C" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.52, 2.95, -0.18]}>
        <dodecahedronGeometry args={[0.58, 0]} />
        <meshToonMaterial color="#1A2922" gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};

/**
 * Helper: Janur Kuning Melengkung (penanda hajatan tradisional Jawa yang berkibar halus)
 */
const JanurKuning3D: React.FC<{
  position: [number, number, number];
  frame: number;
  rotationY?: number;
}> = ({ position, frame, rotationY = 0 }) => {
  const sway = Math.sin(frame * 0.065) * 0.05;
  return (
    <group position={position} rotation={[0, rotationY, sway]}>
      {/* Batang bambu melengkung */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.025, 0.04, 2.8, 8]} />
        <meshBasicMaterial color="#4D5E38" />
      </mesh>
      <mesh position={[0.42, 2.88, 0]} rotation={[0, 0, -0.82]}>
        <cylinderGeometry args={[0.02, 0.026, 1.15, 8]} />
        <meshBasicMaterial color="#5A6E42" />
      </mesh>
      {/* Rumbai janur kuning pucat menggantung */}
      {[0.2, 0.44, 0.68].map((jx, idx) => (
        <mesh key={idx} position={[jx + 0.15, 2.65 - idx * 0.16, 0]} rotation={[0, 0, sway * 1.8]}>
          <boxGeometry args={[0.08, 0.56 - idx * 0.08, 0.03]} />
          <meshBasicMaterial color={idx % 2 === 0 ? '#E8D56B' : '#D4BF55'} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Helper: Siluet Gong Ageng & Saron Gamelan Jawa di Sudut Tenda Hajatan
 */
const GamelanCorner3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
}> = ({ position, rotationY = 0 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Gayor (Tiang gantungan gong kayu ukir merah-cokelat tua) */}
      <ToonBox18 args={[0.09, 1.55, 0.09]} color="#4A241A" position={[-0.48, 0.78, 0]} />
      <ToonBox18 args={[0.09, 1.55, 0.09]} color="#4A241A" position={[0.48, 0.78, 0]} />
      <ToonBox18 args={[1.18, 0.12, 0.11]} color="#5C2D1E" position={[0, 1.54, 0]} outline />
      {/* Gong Ageng Perunggu */}
      <mesh position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.09, 24]} />
        <meshToonMaterial color="#9E793B" gradientMap={gradientMap} />
      </mesh>
      {/* Pencu tengah gong berkilau keemasan */}
      <mesh position={[0, 0.88, 0.06]}>
        <sphereGeometry args={[0.09, 14, 12]} />
        <meshBasicMaterial color="#D9B056" />
      </mesh>
      {/* Saron / Bonang rendah di depan gayor */}
      <ToonBox18 args={[0.88, 0.24, 0.28]} color="#4F271B" position={[0, 0.12, 0.42]} outline />
      {[-0.32, -0.19, -0.06, 0.07, 0.2, 0.32].map((bx, i) => (
        <mesh key={i} position={[bx, 0.26, 0.42]}>
          <boxGeometry args={[0.09, 0.025, 0.18]} />
          <meshBasicMaterial color="#C8A04A" />
        </mesh>
      ))}
    </group>
  );
};

/**
 * SET 1: JALAN SEPI PINGGIR ALAS JATI JAM 1 WENGI (Shot 1 & Shot 6)
 * Motor di origin [0, 0, 0] menghadap +Z agar actorsV4 duduk presisi di jok!
 */
export const JalanAlasMalamJawaSet3D: React.FC<{
  frame: number;
  speed?: number;
  showDistantTent?: boolean;
}> = ({ frame, speed = 1.0, showDistantTent = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const scroll = frame * 0.23 * speed;
  const wheelSpin = frame * 0.42 * speed;
  const engineVib = Math.sin(frame * 1.05) * 0.004;

  return (
    <group>
      {/* Langit malam alas jati gelap berkabut */}
      <mesh position={[0, 3.8, 13]}>
        <planeGeometry args={[28, 14]} />
        <meshBasicMaterial color="#081016" />
      </mesh>
      <mesh position={[0, 3.8, -13]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[28, 14]} />
        <meshBasicMaterial color="#081016" />
      </mesh>

      {/* Jalan aspal desa pinggir hutan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[5.2, 32]} />
        <meshToonMaterial color="#181E24" gradientMap={gradientMap} />
      </mesh>
      {/* Tanah pinggir hutan kiri & kanan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5.4, 0.02, 0]} receiveShadow>
        <planeGeometry args={[5.8, 32]} />
        <meshToonMaterial color="#131C18" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.4, 0.02, 0]} receiveShadow>
        <planeGeometry args={[5.8, 32]} />
        <meshToonMaterial color="#131C18" gradientMap={gradientMap} />
      </mesh>

      {/* Garis tepi jalan pudar bergerak mundur */}
      {Array.from({ length: 12 }).map((_, i) => {
        const z = ((i * 2.6 - scroll) % 31.2 + 31.2) % 31.2 - 14;
        return (
          <mesh key={i} position={[0, 0.008, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.1, 1.05]} />
            <meshBasicMaterial color="#87949C" transparent opacity={0.42} />
          </mesh>
        );
      })}

      {/* Deretan Pohon Jati Rapat di Kiri & Kanan Jalan */}
      {Array.from({ length: 8 }).map((_, i) => {
        const z = ((i * 3.8 - scroll) % 30.4 + 30.4) % 30.4 - 14;
        return (
          <group key={`trees-${i}`} position={[0, 0, z]}>
            <PohonJati3D position={[-3.3 - (i % 2) * 0.45, 0, 0]} scale={1.08 + (i % 3) * 0.12} />
            <PohonJati3D position={[3.4 + (i % 2) * 0.4, 0, 1.2]} scale={1.05 + ((i + 1) % 3) * 0.1} />
          </group>
        );
      })}

      {/* Lapisan kabut dingin melintas di jalanan alas */}
      {Array.from({ length: 8 }).map((_, i) => {
        const z = ((i * 3.3 - scroll * 1.1) % 26.4 + 26.4) % 26.4 - 11;
        const x = i % 2 === 0 ? -1.1 : 1.1;
        return (
          <mesh key={`mist-${i}`} position={[x, 0.55 + (i % 3) * 0.25, z]}>
            <planeGeometry args={[2.2, 0.48]} />
            <meshBasicMaterial color="#84ACB5" transparent opacity={0.14} depthWrite={false} />
          </mesh>
        );
      })}

      {/* Cahaya tenda hajatan kuning remang di tikungan kejauhan (opsional Shot 1 akhir) */}
      {showDistantTent ? (
        <group position={[-1.4, 1.2, 7.6]}>
          <mesh>
            <sphereGeometry args={[0.55, 16, 14]} />
            <meshBasicMaterial color="#F2C86B" transparent opacity={0.28} />
          </mesh>
          <pointLight position={[0, 0.2, 0]} intensity={2.2} distance={8} color="#F5C96B" />
        </group>
      ) : null}

      {/* Motor Bebek di Origin [0, 0, 0] */}
      <group position={[0, engineVib, 0]}>
        <MotorBebek3D
          position={[0, 0, 0]}
          rotationY={0}
          wheelSpin={wheelSpin}
          headlightOn
        />
        <mesh position={[0, 0.34, 2.3]} rotation={[Math.PI / 2 - 0.14, 0, 0]}>
          <coneGeometry args={[0.92, 3.2, 18, 1, true]} />
          <meshBasicMaterial
            color="#E8F0D8"
            transparent
            opacity={0.13}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <pointLight position={[0, 0.78, 1.45]} intensity={1.8} distance={6.5} color="#EEF5E2" />
      </group>
    </group>
  );
};

/**
 * SET 2: TENDA HAJATAN JAWA REMANG-REMANG DI PINGGIR ALAS (Shot 2, 3, 4, 5)
 * Terop hajatan hijau-krem berkabut, bohlam kuning tua, janur kuning, gong gamelan, kursi tamu diam, & motor berhenti.
 */
export const TendaHajatanAlasSet3D: React.FC<{
  frame: number;
  showParkedMotor?: boolean;
}> = ({ frame, showParkedMotor = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Bohlam kuning tua sedikit bergetar/berkedip halus
  const bulbPulse = 0.88 + Math.sin(frame * 0.24) * 0.08 + (Math.sin(frame * 0.91) > 0.92 ? -0.25 : 0);

  return (
    <group>
      {/* Langit & latar hutan jati gelap */}
      <mesh position={[0, 3.4, -7.2]}>
        <planeGeometry args={[20, 12]} />
        <meshBasicMaterial color="#091015" />
      </mesh>
      <PohonJati3D position={[-3.4, 0, -2.8]} scale={1.18} />
      <PohonJati3D position={[-2.2, 0, -4.4]} scale={1.1} />
      <PohonJati3D position={[2.6, 0, -4.0]} scale={1.15} />
      <PohonJati3D position={[3.6, 0, -2.2]} scale={1.1} />

      {/* Tanah halaman tenda & jalan aspal di depan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -2.5]} receiveShadow>
        <planeGeometry args={[14, 7]} />
        <meshToonMaterial color="#1E201C" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.9]} receiveShadow>
        <planeGeometry args={[14, 4.2]} />
        <meshToonMaterial color="#1A2026" gradientMap={gradientMap} />
      </mesh>

      {/* === TENDA HAJATAN JAWA (TARUB) DI SISI KIRI-TENGAH === */}
      <group position={[-0.35, 0, -1.65]}>
        {/* 4 Tiang besi tenda */}
        {[
          [-2.2, -1.3],
          [2.2, -1.3],
          [-2.2, 1.3],
          [2.2, 1.3],
        ].map(([tx, tz], i) => (
          <mesh key={i} position={[tx, 1.45, tz]}>
            <cylinderGeometry args={[0.04, 0.04, 2.9, 8]} />
            <meshToonMaterial color="#5C635A" gradientMap={gradientMap} />
          </mesh>
        ))}

        {/* Atap tenda kain hijau-tua pudar & rumbai krem-kuning */}
        <ToonBox18 args={[4.8, 0.16, 2.9]} color="#2D4234" position={[0, 2.92, 0]} />
        <ToonBox18 args={[4.86, 0.24, 0.08]} color="#D6C798" position={[0, 2.74, 1.42]} />
        {/* Tirai kain kusam menggantung di belakang tenda */}
        <mesh position={[0, 1.45, -1.34]}>
          <planeGeometry args={[4.45, 2.75]} />
          <meshToonMaterial color="#4A453A" gradientMap={gradientMap} />
        </mesh>

        {/* Deretan 3 Bohlam Kuning Tua Remang-remang di Plafon Tenda */}
        {[-1.3, 0, 1.3].map((bx, idx) => (
          <group key={idx} position={[bx, 2.62, 0.35]}>
            <mesh>
              <sphereGeometry args={[0.085, 12, 10]} />
              <meshBasicMaterial color="#FFE18C" />
            </mesh>
          </group>
        ))}
        <pointLight
          position={[0, 2.42, 0.45]}
          intensity={2.4 * bulbPulse}
          distance={8.5}
          decay={1.6}
          color="#F5C76C"
        />

        {/* Sudut Gamelan Jawa di kanan-belakang tenda */}
        <GamelanCorner3D position={[1.45, 0, -0.68]} rotationY={-0.38} />

        {/* Meja panjang prasmanan berkain krem + kursi kayu tamu */}
        <ToonBox18 args={[2.1, 0.72, 0.65]} color="#C8BDA4" position={[-0.65, 0.36, -0.78]} outline />
        {/* Nampan kuningan tua di atas meja */}
        <mesh position={[-0.95, 0.74, -0.78]}>
          <cylinderGeometry args={[0.18, 0.14, 0.04, 14]} />
          <meshToonMaterial color="#B8934A" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.35, 0.74, -0.78]}>
          <cylinderGeometry args={[0.18, 0.14, 0.04, 14]} />
          <meshToonMaterial color="#B8934A" gradientMap={gradientMap} />
        </mesh>
        {/* Kursi kayu tamu berjajar */}
        {[-1.4, -0.6, 0.2].map((cx, i) => (
          <ToonBox18
            key={i}
            args={[0.42, 0.46, 0.42]}
            color="#4D3525"
            position={[cx, 0.23, 0.25]}
          />
        ))}
      </group>

      {/* Janur Kuning Melengkung di Pintu Masuk Tenda */}
      <JanurKuning3D position={[-2.45, 0, -0.15]} frame={frame} rotationY={0.22} />

      {/* Kabut Mistis Mengalir Pelan di Depan Tenda */}
      {[
        [-1.4, 0.38, -0.35, 4.4, 0.62, 0.15],
        [1.2, 0.48, -0.85, 3.8, 0.58, 0.13],
        [0.0, 0.28, 0.75, 4.8, 0.42, 0.1],
      ].map(([mx, my, mz, mw, mh, op], i) => {
        const drift = Math.sin(frame * 0.018 + i * 1.7) * 0.35;
        return (
          <mesh key={i} position={[mx + drift, my, mz]}>
            <planeGeometry args={[mw, mh]} />
            <meshBasicMaterial color="#9BB6B8" transparent opacity={op} depthWrite={false} />
          </mesh>
        );
      })}

      {/* Motor Bebek Anak Rantau Berhenti di Pinggir Jalan Depan Tenda */}
      {showParkedMotor ? (
        <MotorBebek3D
          position={[0.52, 0, 0.88]}
          rotationY={-0.48}
          headlightOn
          parkedStand
        />
      ) : null}
    </group>
  );
};

/**
 * Helper: Bungkusan Daun Jati di Atas Meja (Tertutup vs Terbuka Isi Daun Kering & Kembang Setaman!)
 */
const BungkusanDaunJatiProp3D: React.FC<{
  position: [number, number, number];
  scale?: number;
  openProgress?: number; // 0 = terikat rapat, 1 = terbuka lebar memperlihatkan kembang setaman!
  frame: number;
}> = ({ position, scale = 1, openProgress = 0, frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Sudut lipatan 4 sisi daun jati: saat 0 terlipat rapat ke dalam, saat 1 terbuka rebah rata ke luar di atas meja!
  const frontRotX = interpolate(openProgress, [0, 1], [-1.42, 1.48], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const backRotX = -frontRotX;
  const leftRotZ = interpolate(openProgress, [0, 1], [-1.42, 1.48], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightRotZ = -leftRotZ;
  const stringOpacity = interpolate(openProgress, [0, 0.35], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Alas daun jati besar bagian bawah */}
      <ToonBox18 args={[0.38, 0.02, 0.34]} color="#4B5D35" position={[0, 0.01, 0]} outline />

      {/* 4 Sayap Daun Jati yang melipat menutupi isi saat openProgress=0 dan membuka rebah rata ke luar saat openProgress=1 */}
      {/* Sayap Depan (+Z) */}
      <group position={[0, 0.025, 0.14]} rotation={[frontRotX, 0, 0]}>
        <ToonBox18 args={[0.34, 0.16, 0.018]} color="#53683B" position={[0, 0.08, 0]} />
      </group>
      {/* Sayap Belakang (-Z) */}
      <group position={[0, 0.025, -0.14]} rotation={[backRotX, 0, 0]}>
        <ToonBox18 args={[0.34, 0.16, 0.018]} color="#495C33" position={[0, 0.08, 0]} />
      </group>
      {/* Sayap Kiri (-X) */}
      <group position={[-0.16, 0.025, 0]} rotation={[0, 0, leftRotZ]}>
        <ToonBox18 args={[0.018, 0.17, 0.3]} color="#5B7040" position={[0, 0.085, 0]} />
      </group>
      {/* Sayap Kanan (+X) */}
      <group position={[0.16, 0.025, 0]} rotation={[0, 0, rightRotZ]}>
        <ToonBox18 args={[0.018, 0.17, 0.3]} color="#465831" position={[0, 0.085, 0]} />
      </group>

      {/* Tali Pring (tali bambu pengikat) — perlahan hilang saat dibuka */}
      {stringOpacity > 0.02 ? (
        <group position={[0, 0.068, 0]}>
          <mesh>
            <boxGeometry args={[0.34, 0.095, 0.022]} />
            <meshBasicMaterial color="#DEC78E" transparent opacity={stringOpacity} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.022, 0.095, 0.3]} />
            <meshBasicMaterial color="#DEC78E" transparent opacity={stringOpacity} />
          </mesh>
        </group>
      ) : null}

      {/* === ISI BUNGKUSAN: DAUN KERING BOSOK + KEMBANG SETAMAN (Mawar Merah, Melati Putih, Kenanga) === */}
      {openProgress > 0.15 ? (
        <group position={[0, 0.028, 0]}>
          {/* Gundukan daun kering cokelat tua busuk */}
          {[
            [-0.07, 0.014, 0.04, 0.35],
            [0.06, 0.016, -0.05, -0.45],
            [0.0, 0.02, 0.01, 0.85],
            [-0.05, 0.012, -0.06, 1.2],
            [0.08, 0.014, 0.06, -1.1],
          ].map(([lx, ly, lz, rot], i) => (
            <mesh key={`dry-${i}`} position={[lx, ly, lz]} rotation={[0.12, rot, 0.08]}>
              <boxGeometry args={[0.11, 0.012, 0.075]} />
              <meshToonMaterial color={i % 2 === 0 ? '#5C422B' : '#4A3422'} gradientMap={gradientMap} />
            </mesh>
          ))}

          {/* Kelopak Mawar Merah Tua (Kembang Setaman) */}
          {[
            [-0.055, 0.036, 0.025, 0.042],
            [0.045, 0.038, -0.02, 0.045],
            [-0.01, 0.042, -0.055, 0.038],
            [0.072, 0.032, 0.042, 0.035],
            [-0.082, 0.03, -0.035, 0.032],
          ].map(([rx, ry, rz, rad], i) => (
            <mesh key={`rose-${i}`} position={[rx, ry, rz]} scale={[1.15, 0.45, 1.05]}>
              <sphereGeometry args={[rad, 12, 10]} />
              <meshToonMaterial color={i % 2 === 0 ? '#B51D2B' : '#8F1622'} gradientMap={gradientMap} />
            </mesh>
          ))}

          {/* Kuntum Bunga Melati Putih Cerah */}
          {[
            [0.012, 0.045, 0.035],
            [-0.042, 0.042, -0.015],
            [0.058, 0.04, 0.012],
            [-0.018, 0.042, 0.078],
            [0.022, 0.04, -0.072],
            [-0.075, 0.036, 0.055],
          ].map(([jx, jy, jz], i) => (
            <mesh key={`melati-${i}`} position={[jx, jy, jz]}>
              <sphereGeometry args={[0.02, 10, 8]} />
              <meshBasicMaterial color="#FCFBF5" />
            </mesh>
          ))}

          {/* Bunga Kenanga Kuning-Hijau Pucat */}
          {[
            [0.088, 0.035, -0.055],
            [-0.068, 0.038, -0.065],
            [0.028, 0.042, 0.075],
          ].map(([kx, ky, kz], i) => (
            <mesh key={`kenanga-${i}`} position={[kx, ky, kz]} rotation={[0, i * 0.9, 0]} scale={[1.5, 0.3, 0.6]}>
              <sphereGeometry args={[0.026, 10, 8]} />
              <meshBasicMaterial color="#D9D472" />
            </mesh>
          ))}

          {/* Kepulan uap kabut dingin tipis keluar dari bungkusan kembang setaman */}
          {[0, 1, 2].map((w) => {
            const p = ((frame * 0.024 + w * 0.33) % 1);
            const wy = 0.05 + p * 0.24;
            const op = Math.sin(p * Math.PI) * 0.34 * openProgress;
            return (
              <mesh
                key={`wisp-${w}`}
                position={[-0.06 + w * 0.06, wy, Math.sin(frame * 0.07 + w) * 0.025]}
                scale={[1.4 + p * 0.8, 0.7 + p * 0.5, 1]}
              >
                <sphereGeometry args={[0.04, 10, 8]} />
                <meshBasicMaterial color="#B8D4DC" transparent opacity={op} depthWrite={false} />
              </mesh>
            );
          })}
        </group>
      ) : null}
    </group>
  );
};

/**
 * SET 3: RUANG TAMU RUMAH JOGLO / KAMPUNG SIMBAH PUTRI (Shot 7, 8, 9, 12)
 */
export const RuangTamuJogloSimbahSet3D: React.FC<{
  frame: number;
  tableBundleMode?: 'none' | 'closed' | 'openFlowers';
  windowAjar?: boolean;
  showWindowGhost?: boolean;
}> = ({
  frame,
  tableBundleMode = 'closed',
  windowAjar = false,
  showWindowGhost = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Langit malam berkabut di luar jendela */}
      <mesh position={[0, 2.2, -3.6]}>
        <planeGeometry args={[10, 6]} />
        <meshBasicMaterial color="#0A131A" />
      </mesh>

      {/* Lantai ubin tegel klasik Jawa abu-krem */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 6.4]} />
        <meshToonMaterial color="#9E9789" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding kayu gebyok tua di belakang (dengan celah jendela di tengah-kanan!) */}
      <mesh position={[-1.95, 1.85, -1.85]} receiveShadow>
        <boxGeometry args={[3.3, 3.7, 0.16]} />
        <meshToonMaterial map={woodTex} color="#6E4E34" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[2.25, 1.85, -1.85]} receiveShadow>
        <boxGeometry args={[2.5, 3.7, 0.16]} />
        <meshToonMaterial map={woodTex} color="#6E4E34" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding bawah & atas jendela (jendela berada di X = [ -0.3 .. +1.0 ], Y = [ 1.15 .. 2.35 ]) */}
      <mesh position={[0.35, 0.58, -1.85]}>
        <boxGeometry args={[1.35, 1.16, 0.16]} />
        <meshToonMaterial map={woodTex} color="#6E4E34" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.35, 3.02, -1.85]}>
        <boxGeometry args={[1.35, 1.36, 0.16]} />
        <meshToonMaterial map={woodTex} color="#6E4E34" gradientMap={gradientMap} />
      </mesh>

      {/* Jendela Kayu Tua Jawa (terbuka sedikit saat Shot 12 memperlihatkan kabut & siluet!) */}
      <group position={[0.35, 1.75, -1.8]}>
        {/* Kusen jendela */}
        <ToonBox18 args={[1.36, 0.08, 0.18]} color="#422B1A" position={[0, 0.62, 0]} />
        <ToonBox18 args={[1.36, 0.08, 0.18]} color="#422B1A" position={[0, -0.62, 0]} />
        <ToonBox18 args={[0.08, 1.24, 0.18]} color="#422B1A" position={[-0.64, 0, 0]} />
        <ToonBox18 args={[0.08, 1.24, 0.18]} color="#422B1A" position={[0.64, 0, 0]} />

        {/* Daun jendela kiri (terbuka ke luar bila windowAjar) */}
        <group position={[-0.6, 0, 0]} rotation={[0, windowAjar ? -0.92 : -0.06, 0]}>
          <ToonBox18 args={[0.58, 1.14, 0.05]} color="#5A3C24" position={[0.29, 0, 0]} />
        </group>
        {/* Daun jendela kanan */}
        <group position={[0.6, 0, 0]} rotation={[0, windowAjar ? 0.85 : 0.06, 0]}>
          <ToonBox18 args={[0.58, 1.14, 0.05]} color="#5A3C24" position={[-0.29, 0, 0]} />
        </group>

        {/* Stinger Shot 12: Kabut malam dingin & cahaya bulan pucat di luar jendela (sosok asli Ibu Kebaya dirender via actorsV4!) */}
        {showWindowGhost ? (
          <group position={[0.0, -0.1, -0.85]}>
            <mesh position={[Math.sin(frame * 0.03) * 0.14, 0.05, -0.25]}>
              <planeGeometry args={[2.2, 1.6]} />
              <meshBasicMaterial color="#6A98AA" transparent opacity={0.22} depthWrite={false} />
            </mesh>
            <pointLight position={[0, 0.35, -0.1]} intensity={1.8} distance={4.5} color="#B8E0EE" />
          </group>
        ) : null}
      </group>

      {/* Dinding samping kiri & kanan */}
      <mesh position={[-3.5, 1.85, 0.6]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[5.2, 3.7, 0.16]} />
        <meshToonMaterial map={woodTex} color="#63462F" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[3.5, 1.85, 0.6]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[5.2, 3.7, 0.16]} />
        <meshToonMaterial map={woodTex} color="#63462F" gradientMap={gradientMap} />
      </mesh>

      {/* Lampu gantung kuning hangat khas rumah Jawa */}
      <group position={[0, 2.9, -0.1]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.7, 8]} />
          <meshBasicMaterial color="#2A221C" />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <coneGeometry args={[0.24, 0.14, 16]} />
          <meshToonMaterial color="#3A5942" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <sphereGeometry args={[0.08, 14, 12]} />
          <meshBasicMaterial color="#FFF0B8" />
        </mesh>
        <pointLight position={[0, -0.22, 0.15]} intensity={1.9} distance={7.5} color="#FFD792" />
      </group>

      {/* Meja Kayu Jati Ruang Tamu di Tengah (top tepat di Y = 0.68) */}
      <group position={[0, 0, 0.08]}>
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.08, 0.06, 0.72]} />
          <meshToonMaterial map={woodTex} color="#6E482A" gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.46, -0.28],
          [0.46, -0.28],
          [-0.46, 0.28],
          [0.46, 0.28],
        ].map(([lx, lz], i) => (
          <ToonBox18 key={i} args={[0.07, 0.64, 0.07]} color="#53351F" position={[lx, 0.32, lz]} />
        ))}

        {/* Bungkusan Daun Jati di Atas Meja */}
        {tableBundleMode !== 'none' ? (
          <BungkusanDaunJatiProp3D
            position={[0.04, 0.68, 0.02]}
            scale={0.85}
            openProgress={tableBundleMode === 'openFlowers' ? 1 : 0}
            frame={frame}
          />
        ) : null}
      </group>

      {/* Kursi Kayu Jawa untuk Simbah Putri (di belakang-kiri meja) */}
      <group position={[-0.62, 0, -0.62]} rotation={[0, 0.42, 0]}>
        <ToonBox18 args={[0.52, 0.06, 0.48]} color="#644126" position={[0, 0.44, 0]} outline />
        <ToonBox18 args={[0.52, 0.56, 0.06]} color="#593921" position={[0, 0.74, -0.22]} outline />
        {[
          [-0.21, -0.2],
          [0.21, -0.2],
          [-0.21, 0.2],
          [0.21, 0.2],
        ].map(([cx, cz], i) => (
          <ToonBox18 key={i} args={[0.06, 0.44, 0.06]} color="#4B2F1B" position={[cx, 0.22, cz]} />
        ))}
      </group>
    </group>
  );
};

/**
 * SET 4: MACRO BUNGKUSAN GODHONG JATI DIBUKA -> DAUN KERING & KEMBANG SETAMAN! (Shot 10 & 11)
 */
export const BungkusanDaunJatiMacroSet3D: React.FC<{
  frame: number;
  unwrapStartFrame?: number;
  unwrapEndFrame?: number;
}> = ({ frame, unwrapStartFrame = 15, unwrapEndFrame = 140 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const openP = interpolate(frame, [unwrapStartFrame, unwrapEndFrame], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Kedua tangan pemuda gemetar membuka lipatan daun jati lalu sedikit menjauh saat kaget!
  const trembleX = Math.sin(frame * 0.72) * 0.004;
  const handSpread = interpolate(openP, [0, 0.65, 1], [0.22, 0.34, 0.46]);

  return (
    <group>
      {/* Permukaan meja kayu jati tua luas di bawah */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[4.5, 4.5]} />
        <meshToonMaterial map={woodTex} color="#5B3B22" gradientMap={gradientMap} />
      </mesh>
      {/* Latar ruang tamu gelap jauh di belakang */}
      <mesh position={[0, 1.5, -2.2]}>
        <planeGeometry args={[6, 4]} />
        <meshBasicMaterial color="#18120E" />
      </mesh>

      {/* Bungkusan Daun Jati Besar di Tengah Meja */}
      <BungkusanDaunJatiProp3D
        position={[0, 0.005, 0]}
        scale={1.45}
        openProgress={openP}
        frame={frame}
      />

      {/* Tangan Kiri & Kanan Pemuda Gemetar Membuka Lipatan Daun */}
      <group position={[-handSpread + trembleX, 0.14, 0.12]} rotation={[0.45, 0.25, -0.35]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.042, 0.12, 8, 12]} />
          <meshToonMaterial color="#D1966A" gradientMap={gradientMap} />
        </mesh>
        <ToonBox18 args={[0.13, 0.24, 0.11]} color="#2C3D52" position={[-0.08, -0.18, 0.05]} />
      </group>
      <group position={[handSpread - trembleX, 0.14, 0.12]} rotation={[0.45, -0.25, 0.35]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.042, 0.12, 8, 12]} />
          <meshToonMaterial color="#D1966A" gradientMap={gradientMap} />
        </mesh>
        <ToonBox18 args={[0.13, 0.24, 0.11]} color="#2C3D52" position={[0.08, -0.18, 0.05]} />
      </group>

      {/* Lampu gantung kuning hangat + sentuhan rim biru dingin saat terbuka! */}
      <pointLight position={[0.15, 1.25, 0.65]} intensity={2.2} distance={5} color="#FFE4AD" />
      {openP > 0.4 ? (
        <pointLight position={[0, 0.55, 0.15]} intensity={1.2 * openP} distance={3} color="#A4D2E0" />
      ) : null}
    </group>
  );
};
