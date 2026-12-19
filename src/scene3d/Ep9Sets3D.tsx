import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

export type PorchPropMode =
  | 'oldShoesAtDoor'
  | 'giftBoxClosedOnBench'
  | 'giftBoxOpenOnBench'
  | 'emptyRackMorning';

/**
 * Tekstur kain batik lipat ("Kemeja Batik Terbaik Ayah") di rak atas lemari.
 */
const createBatikTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#4A2C18';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#D8A85B';
  ctx.lineWidth = 4;
  for (let y = 16; y < 256; y += 32) {
    for (let x = 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#E8C988';
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Tekstur kartu tulisan tangan Ayah yang diselipkan di balik tutup kotak sepatu baru!
 */
const createFatherNoteTexture = (): THREE.CanvasTexture => {
  const w = 512;
  const h = 320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Kertas krem hangat sedikit menua
  ctx.fillStyle = '#F6EEDB';
  ctx.fillRect(0, 0, w, h);

  // Garis tepi kertas tipis + selotip kuning di sudut atas
  ctx.strokeStyle = '#CBB998';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = 'rgba(232, 192, 96, 0.75)';
  ctx.fillRect(w / 2 - 64, 0, 128, 24);

  // Tulisan tangan spidol hitam Ayah yang hangat & jelas terbaca
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7A4B2A';
  ctx.font = '800 22px Montserrat, Arial, sans-serif';
  ctx.fillText('SEPATU DARI ANAKKU', w / 2, 68);

  ctx.fillStyle = '#1E1612';
  ctx.font = '800 28px Montserrat, Arial, sans-serif';
  ctx.fillText('Jangan dipakai kerja kasar.', w / 2, 132, 468);

  ctx.fillStyle = '#8F1D24';
  ctx.font = '900 31px Montserrat, Arial, sans-serif';
  ctx.fillText('SIMPAN BUAT HARI', w / 2, 198, 468);
  ctx.fillText('PERNIKAHANNYA NANTI.', w / 2, 242, 468);

  // Garis bawah spidol merah-bata
  ctx.strokeStyle = '#8F1D24';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(64, 262);
  ctx.lineTo(w - 64, 262);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Sepasang Sepatu Kerja Kulit Lama Ayah — kusam, retak, dan sol depannya penuh bekas lem kuning!
 */
export const WornOldShoesPair3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position, rotationY = 0, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {[-0.16, 0.16].map((sx, idx) => (
        <group
          key={idx}
          position={[sx, 0, idx === 0 ? 0.03 : -0.03]}
          rotation={[0, idx === 0 ? 0.14 : -0.18, 0]}
        >
          {/* Sol karet hitam panjang + hak belakang sepatu kerja */}
          <mesh position={[0, 0.02, 0.02]} scale={[0.92, 1, 1.75]} castShadow>
            <cylinderGeometry args={[0.105, 0.11, 0.036, 18]} />
            <meshBasicMaterial color="#191614" />
          </mesh>
          <mesh position={[0, 0.018, -0.11]} castShadow>
            <boxGeometry args={[0.17, 0.042, 0.13]} />
            <meshBasicMaterial color="#12100E" />
          </mesh>

          {/* Badan sepatu kerja kulit cokelat tua pudar (tumit berlubang masuk kaki + moncong memanjang) */}
          <mesh position={[0, 0.085, 0.04]} scale={[0.86, 0.68, 1.62]} castShadow>
            <sphereGeometry args={[0.108, 20, 14]} />
            <meshToonMaterial color="#5A402E" gradientMap={gradientMap} />
          </mesh>
          {/* Lubang leher sepatu (collar opening) di bagian belakang atas */}
          <mesh position={[0, 0.138, -0.045]} rotation={[-0.15, 0, 0]} scale={[0.78, 1, 1.05]}>
            <cylinderGeometry args={[0.078, 0.072, 0.04, 16]} />
            <meshBasicMaterial color="#211711" />
          </mesh>
          {/* Tali sepatu tipis di punggung sepatu */}
          {[-0.01, 0.03, 0.07].map((lz, li) => (
            <mesh key={li} position={[0, 0.146 - li * 0.008, lz]}>
              <boxGeometry args={[0.095, 0.012, 0.014]} />
              <meshBasicMaterial color="#241912" />
            </mesh>
          ))}

          {/* Bekas lem kuning mengering di celah moncong depan yang sedikit menganga ("berkali-kali dilem ulang") */}
          <mesh
            position={[0, 0.042, 0.155]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[0.9, 1.18, 1]}
          >
            <torusGeometry args={[0.088, 0.016, 8, 18, Math.PI]} />
            <meshBasicMaterial color="#E5BE64" />
          </mesh>
          {/* Goresan kulit retak di moncong sepatu */}
          <mesh position={[-0.02, 0.115, 0.13]} rotation={[0.35, 0.25, 0]}>
            <boxGeometry args={[0.09, 0.01, 0.014]} />
            <meshBasicMaterial color="#2A1C13" />
          </mesh>
          <mesh position={[0.02, 0.102, 0.165]} rotation={[0.42, -0.25, 0]}>
            <boxGeometry args={[0.075, 0.01, 0.014]} />
            <meshBasicMaterial color="#2A1C13" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Kotak Sepatu Kulit Baru (Maroon Eksklusif) + Sepatu Hitam Mengilap + Kartu Tulisan Tangan Ayah.
 */
const GiftShoeBox3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  openLid?: boolean;
  showFatherNote?: boolean;
}> = ({
  position,
  rotationY = 0,
  scale = 1,
  openLid = false,
  showFatherNote = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const noteTex = useMemo(() => createFatherNoteTexture(), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Badan Kotak Sepatu Maroon */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.22, 0.38]} />
        <meshToonMaterial color="#6D222E" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.11, 0]} scale={[1.03, 1.05, 1.03]}>
        <boxGeometry args={[0.56, 0.22, 0.38]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>

      {openLid ? (
        <>
          {/* Kertas tisu putih pembungkus bersih di dalam kotak */}
          <mesh position={[0, 0.21, 0]}>
            <boxGeometry args={[0.51, 0.04, 0.33]} />
            <meshToonMaterial color="#F4F6FA" gradientMap={gradientMap} />
          </mesh>

          {/* Sepasang Sepatu Kulit Hitam Baru yang Mengilap Sempurna! */}
          {[-0.12, 0.12].map((sx, idx) => (
            <group key={idx} position={[sx, 0.24, 0.02]}>
              <mesh scale={[0.85, 0.68, 1.35]} castShadow>
                <sphereGeometry args={[0.1, 18, 14]} />
                <meshToonMaterial color="#151820" gradientMap={gradientMap} />
              </mesh>
              {/* Kilau pantulan cahaya sepatu kulit baru */}
              <mesh position={[-0.025, 0.045, 0.055]} rotation={[0.3, 0, -0.2]}>
                <boxGeometry args={[0.026, 0.012, 0.09]} />
                <meshBasicMaterial color="#DCE8F8" />
              </mesh>
            </group>
          ))}

          {/* Tutup Kotak Krem yang disandarkan terbuka di belakang kotak */}
          <group
            position={[0, showFatherNote ? 0.42 : 0.33, -0.18]}
            rotation={[showFatherNote ? 0.12 : -0.45, 0, 0]}
          >
            <mesh castShadow>
              <boxGeometry args={[0.58, showFatherNote ? 0.38 : 0.07, showFatherNote ? 0.04 : 0.4]} />
              <meshToonMaterial color="#EAE0CE" gradientMap={gradientMap} />
            </mesh>
            {showFatherNote ? (
              <mesh position={[0, 0, 0.026]}>
                <planeGeometry args={[0.52, 0.33]} />
                <meshBasicMaterial map={noteTex} />
              </mesh>
            ) : null}
          </group>
        </>
      ) : (
        /* Tutup Kotak Krem Tertutup Rapi + Pita Emas Halus */
        <group position={[0, 0.23, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.59, 0.06, 0.41]} />
            <meshToonMaterial color="#ECE2D0" gradientMap={gradientMap} />
          </mesh>
          <mesh scale={[1.03, 1.15, 1.03]}>
            <boxGeometry args={[0.59, 0.06, 0.41]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, 0.032, 0]}>
            <boxGeometry args={[0.595, 0.01, 0.06]} />
            <meshBasicMaterial color="#D9A84E" />
          </mesh>
        </group>
      )}
    </group>
  );
};

/**
 * SET A: Teras Depan Rumah Keluarga Indonesia (Pagi & Sore Hari — Tanpa HP!):
 * - Lantai keramik teras hangat + anak tangga + halaman depan
 * - Pintu kayu jati + jendela nako + pot tanaman hijau
 * - Rak sepatu kayu 3 tingkat di samping pintu + Bangku kayu teras
 * - Sepatu kerja lama Ayah yang retak/dilem vs Kotak sepatu baru dari gaji pertama anak!
 */
export const TerasRumahPagiSet3D: React.FC<{
  frame: number;
  propMode?: PorchPropMode;
  doorOpen?: boolean;
}> = ({ frame, propMode = 'oldShoesAtDoor', doorOpen = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const leafSway = Math.sin(frame * 0.05) * 0.035;

  return (
    <group>
      {/* Halaman batu depan rumah */}
      <mesh position={[0, -0.96, 1.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8.4, 5.2]} />
        <meshToonMaterial color="#595D63" gradientMap={gradientMap} />
      </mesh>
      {/* Jalur rumput hijau segar di tepi halaman */}
      <mesh position={[2.6, -0.95, 1.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.2, 4.8]} />
        <meshToonMaterial color="#466B3F" gradientMap={gradientMap} />
      </mesh>

      {/* Lantai Keramik Teras Rumah (Terracotta Hangat) */}
      <mesh position={[0, -0.88, -0.95]} castShadow receiveShadow>
        <boxGeometry args={[6.8, 0.14, 2.7]} />
        <meshToonMaterial color="#9E6248" gradientMap={gradientMap} />
      </mesh>
      {[-2.4, -1.2, 0, 1.2, 2.4].map((gx, idx) => (
        <mesh key={idx} position={[gx, -0.808, -0.95]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.02, 2.68]} />
          <meshBasicMaterial color="#6B3E2B" />
        </mesh>
      ))}

      {/* Dinding Fasad Rumah Krem Hangat */}
      <mesh position={[0, 1.55, -2.2]} receiveShadow>
        <boxGeometry args={[6.8, 4.9, 0.18]} />
        <meshToonMaterial color="#DFD4C0" gradientMap={gradientMap} />
      </mesh>
      {/* Lis bawah dinding batu alam */}
      <mesh position={[0, -0.52, -2.1]} receiveShadow>
        <boxGeometry args={[6.82, 0.58, 0.2]} />
        <meshToonMaterial color="#6D6760" gradientMap={gradientMap} />
      </mesh>
      {/* Kanopi Atap Teras + Tiang Teras Kiri & Kanan */}
      <mesh position={[0, 3.45, -0.85]} rotation={[0.14, 0, 0]} castShadow>
        <boxGeometry args={[7.0, 0.18, 2.9]} />
        <meshToonMaterial color="#7C3F2C" gradientMap={gradientMap} />
      </mesh>
      {[-3.05, 3.05].map((px, idx) => (
        <mesh key={idx} position={[px, 1.25, 0.25]} castShadow>
          <boxGeometry args={[0.26, 4.25, 0.26]} />
          <meshToonMaterial color="#EAE0CF" gradientMap={gradientMap} />
        </mesh>
      ))}

      {/* Pintu Utama Kayu Jati (Kiri-Tengah) */}
      <group position={[-0.78, 0.65, -2.08]}>
        <mesh position={[0, 0, -0.03]}>
          <boxGeometry args={[1.18, 2.85, 0.08]} />
          <meshBasicMaterial color="#1F1814" />
        </mesh>
        <mesh scale={[1.08, 1.04, 1]}>
          <boxGeometry args={[1.22, 2.9, 0.12]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <group position={[-0.56, 0, 0.04]} rotation={[0, doorOpen ? -0.58 : 0, 0]}>
          <mesh position={[0.56, 0, 0]} castShadow>
            <boxGeometry args={[1.12, 2.78, 0.07]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.98, -0.05, 0.06]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#C9A24D" />
          </mesh>
        </group>
      </group>

      {/* Jendela Nako Kaca + Tirai Hangat (Kanan) */}
      <group position={[1.25, 1.35, -2.08]}>
        <mesh>
          <boxGeometry args={[1.55, 1.45, 0.1]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[1.34, 1.24]} />
          <meshBasicMaterial color="#2C3B48" />
        </mesh>
        {[-0.4, -0.14, 0.14, 0.4].map((ny, i) => (
          <mesh key={i} position={[0, ny, 0.06]}>
            <boxGeometry args={[1.34, 0.03, 0.03]} />
            <meshBasicMaterial color="#8AA6B8" />
          </mesh>
        ))}
      </group>

      {/* Bangku Kayu Teras di Bawah Jendela */}
      <group position={[1.25, -0.48, -1.48]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.52, 0.09, 0.56]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.03, 1.25, 1.04]}>
          <boxGeometry args={[1.52, 0.09, 0.56]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {[-0.64, 0.64].map((bx, i) => (
          <mesh key={i} position={[bx, -0.18, 0]} castShadow>
            <boxGeometry args={[0.09, 0.34, 0.48]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>

      {/* Rak Sepatu Kayu 3 Tingkat di Samping Kiri Pintu */}
      <group position={[-2.05, -0.46, -1.68]} rotation={[0, 0.18, 0]}>
        {[-0.24, 0.0, 0.24].map((sy, i) => (
          <mesh key={i} position={[0, sy, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 0.05, 0.42]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
        ))}
        {[-0.42, 0.42].map((sx, i) => (
          <mesh key={i} position={[sx, 0, 0]} castShadow>
            <boxGeometry args={[0.06, 0.62, 0.42]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
        ))}
        {/* Sandal rumahan sederhana di rak bawah (rak atas kosong — sepatu baru tidak pernah ditaruh di sini!) */}
        <mesh position={[-0.18, -0.19, 0.02]}>
          <boxGeometry args={[0.24, 0.04, 0.28]} />
          <meshToonMaterial color="#3A5F6F" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Pot Tanaman Hijau Segar di Sudut Teras */}
      <group position={[2.42, -0.62, -1.25]} rotation={[0, 0, leafSway]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.24, 0.18, 0.38, 14]} />
          <meshToonMaterial color="#8F4931" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.36, 0]} scale={[1, 1.25, 1]} castShadow>
          <sphereGeometry args={[0.32, 16, 14]} />
          <meshToonMaterial color="#3E723B" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* PROPERTI SEPATU SESUAI ADEGAN */}
      {propMode === 'oldShoesAtDoor' ? (
        <WornOldShoesPair3D position={[-0.38, -0.81, -0.78]} rotationY={0.22} scale={1.18} />
      ) : null}

      {propMode === 'giftBoxClosedOnBench' ? (
        <>
          <GiftShoeBox3D
            position={[1.05, -0.43, -1.46]}
            rotationY={-0.18}
            scale={1.08}
            openLid={false}
          />
          <WornOldShoesPair3D position={[-0.55, -0.81, -0.95]} rotationY={0.35} scale={1.12} />
        </>
      ) : null}

      {propMode === 'giftBoxOpenOnBench' ? (
        <>
          <GiftShoeBox3D
            position={[1.05, -0.43, -1.46]}
            rotationY={-0.15}
            scale={1.12}
            openLid={true}
            showFatherNote={false}
          />
          <WornOldShoesPair3D position={[-0.55, -0.81, -0.95]} rotationY={0.35} scale={1.12} />
        </>
      ) : null}

      {propMode === 'emptyRackMorning' ? (
        /* Sepatu lama sedang dipakai Ayah berangkat, rak teras tetap tanpa sepatu baru */
        <WornOldShoesPair3D position={[0.18, -0.81, -0.35]} rotationY={0.08} scale={1.18} />
      ) : null}
    </group>
  );
};

/**
 * SET B: Kamar Tidur Sederhana Ayah + Lemari Kayu Jati Terbuka (Hujan Sore — Tanpa HP!):
 * - Jendela kamar dengan rintik hujan sore lembut di luar kaca
 * - Tempat tidur sederhana Ayah + lipatan sarung
 * - Payung hitam bersandar di sudut kanan lemari ("masuk ke kamar ayahnya buat cari payung di sudut lemari")
 * - Lemari Kayu 2 Pintu berengsel 3D:
 *   * Rak atas beralas kain putih bersih: Kemeja Batik Terbaik + Peci Hitam + Kotak Sepatu Baru Terbuka + Kartu Tulisan Tangan Ayah!
 *   * Gantungan tengah: Kemeja kerja harian Ayah yang sederhana
 */
export const KamarLemariAyahSet3D: React.FC<{
  frame: number;
  wardrobeState?: 'closed' | 'opening' | 'openFull';
}> = ({ frame, wardrobeState = 'openFull' }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const batikTex = useMemo(() => createBatikTexture(), []);

  const doorAngle =
    wardrobeState === 'closed'
      ? 0
      : wardrobeState === 'opening'
        ? interpolate(frame, [6, 58], [0, 1.72], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : 1.78;

  return (
    <group>
      {/* Lantai kayu/ubin hangat & dinding kamar sederhana Ayah */}
      <mesh position={[0, -0.82, 0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 6.4]} />
        <meshToonMaterial color="#584333" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 1.55, -2.55]} receiveShadow>
        <planeGeometry args={[7.2, 5.2]} />
        <meshToonMaterial color="#C4B9A5" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-3.15, 1.55, 0.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.4, 5.2]} />
        <meshToonMaterial color="#B5AA96" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[3.15, 1.55, 0.2]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.4, 5.2]} />
        <meshToonMaterial color="#ACA18E" gradientMap={gradientMap} />
      </mesh>

      {/* Jendela Kamar Kiri dengan Rintik Hujan Sore di Luar Kaca */}
      <group position={[-3.08, 1.68, -0.75]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[1.55, 1.55, 0.08]} />
          <meshBasicMaterial color="#3F5266" />
        </mesh>
        <mesh scale={[1.06, 1.06, 1]}>
          <boxGeometry args={[1.62, 1.62, 0.06]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        {/* 14 Tetes hujan sore bergerak turun di luar jendela */}
        {Array.from({ length: 14 }).map((_, i) => {
          const rx = -0.62 + (i % 7) * 0.21;
          const ry = 0.65 - (((frame * 0.065 + i * 0.29) % 1.3));
          return (
            <mesh key={i} position={[rx, ry, 0.05]}>
              <boxGeometry args={[0.014, 0.14, 0.01]} />
              <meshBasicMaterial color="#B8D4EC" transparent opacity={0.68} />
            </mesh>
          );
        })}
        <pointLight position={[0, 0.1, 0.75]} intensity={0.85} distance={6.0} color="#DCE8F5" />
      </group>

      {/* Tempat Tidur Sederhana Ayah di Sisi Kiri */}
      <group position={[-1.78, -0.54, -0.95]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.48, 2.35]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.32, 0]} castShadow>
          <boxGeometry args={[1.28, 0.22, 2.22]} />
          <meshToonMaterial color="#DFD8CA" gradientMap={gradientMap} />
        </mesh>
        {/* Lipatan sarung hangat di atas kasur Ayah */}
        <mesh position={[0, 0.46, 0.38]} castShadow>
          <boxGeometry args={[0.88, 0.09, 0.68]} />
          <meshToonMaterial color="#35524A" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Payung Hitam Bersandar di Sudut Kanan Lemari ("cari payung di sudut lemari") */}
      <group position={[1.56, -0.22, -1.68]} rotation={[0.12, 0, -0.18]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.045, 0.02, 1.05, 12]} />
          <meshToonMaterial color="#1A1D24" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.014, 0.014, 0.16, 8]} />
          <meshBasicMaterial color="#8A623E" />
        </mesh>
        <mesh position={[0.06, 0.64, 0]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.06, 0.016, 8, 16, Math.PI]} />
          <meshBasicMaterial color="#6B4423" />
        </mesh>
      </group>

      {/* ==================== LEMARI PAKAIAN KAYU AYAH (HERO REVEAL SET — RONGGA DALAM TERBUKA!) ==================== */}
      <group position={[0.42, 0.52, -1.82]}>
        {/* Papan Belakang Interior Lemari (TIPIS di z=-0.39 agar rongga dalam tidak tertutup!) */}
        <mesh position={[0, 0, -0.39]} receiveShadow>
          <boxGeometry args={[1.78, 2.68, 0.06]} />
          <meshToonMaterial color="#3B281A" gradientMap={gradientMap} />
        </mesh>
        {/* Cahaya lembut hangat menyorot isi rak atas lemari agar sepatu, batik, peci & tulisan tangan Ayah langsung terbaca jernih! */}
        <pointLight position={[0, 0.88, 0.65]} intensity={1.25} distance={3.8} color="#FFF2DA" />

        {/* Bingkai Luar Kiri, Kanan, Atas, Bawah Lemari */}
        <mesh position={[-0.9, 0, 0]} castShadow>
          <boxGeometry args={[0.09, 2.74, 0.84]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.9, 0, 0]} castShadow>
          <boxGeometry args={[0.09, 2.74, 0.84]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 1.38, 0.02]} castShadow>
          <boxGeometry args={[1.94, 0.14, 0.9]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -1.34, 0]} castShadow>
          <boxGeometry args={[1.88, 0.14, 0.86]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>

        {/* Papan Rak Atas Lemari (y = +0.42 relatif terhadap pusat lemari -> y_world = +0.94, tepat setinggi mata!) */}
        <mesh position={[0, 0.36, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[1.74, 0.06, 0.76]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>

        {/* ALAS KAIN PUTIH BERSIH DI RAK ATAS */}
        <mesh position={[0, 0.405, 0.04]}>
          <boxGeometry args={[1.58, 0.03, 0.66]} />
          <meshToonMaterial color="#F5F2EA" gradientMap={gradientMap} />
        </mesh>

        {/* KIRI RAK ATAS: Kemeja Batik Terbaik Ayah (Dilipat Rapi) + Peci Hitam Beludru! */}
        <group position={[-0.46, 0.46, 0.06]} rotation={[0, 0.08, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.48, 0.1, 0.42]} />
            <meshToonMaterial map={batikTex} gradientMap={gradientMap} />
          </mesh>
          <mesh scale={[1.04, 1.12, 1.04]}>
            <boxGeometry args={[0.48, 0.1, 0.42]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>
          {/* Peci Hitam Beludru di atas lipatan batik */}
          <mesh position={[0, 0.12, 0.02]} scale={[0.82, 0.85, 1.25]} castShadow>
            <cylinderGeometry args={[0.14, 0.155, 0.14, 18]} />
            <meshToonMaterial color="#12141B" gradientMap={gradientMap} />
          </mesh>
          {/* Lis emas tipis peci */}
          <mesh position={[0, 0.06, 0.02]} scale={[0.83, 1, 1.26]}>
            <cylinderGeometry args={[0.156, 0.156, 0.018, 18]} />
            <meshBasicMaterial color="#D6A84E" />
          </mesh>
        </group>

        {/* KANAN RAK ATAS: KOTAK SEPATU BARU + SEPATU MENGILAP + TULISAN TANGAN AYAH! */}
        <GiftShoeBox3D
          position={[0.26, 0.42, 0.08]}
          rotationY={-0.06}
          scale={1.12}
          openLid={true}
          showFatherNote={true}
        />

        {/* RAK BAWAH: Pipa Gantungan + 3 Kemeja Kerja Harian Ayah yang Pudar */}
        <mesh position={[0, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 1.7, 10]} />
          <meshBasicMaterial color="#9BA4AE" />
        </mesh>
        {[
          { x: -0.45, c: '#6B7B88' },
          { x: 0.0, c: '#7D7466' },
          { x: 0.45, c: '#5B6A62' },
        ].map((sh, i) => (
          <mesh key={i} position={[sh.x, -0.38, 0.02]} rotation={[0, 0.35, 0]} castShadow>
            <boxGeometry args={[0.14, 0.92, 0.46]} />
            <meshToonMaterial color={sh.c} gradientMap={gradientMap} />
          </mesh>
        ))}

        {/* Pintu Kiri & Pintu Kanan Lemari Berengsel Nyata (membuka lebar ke kiri & kanan!) */}
        <group position={[-0.86, 0, 0.42]} rotation={[0, -doorAngle, 0]}>
          <group position={[0.43, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.86, 2.58, 0.06]} />
              <meshToonMaterial map={wood} gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.02, 1.01, 1.2]}>
              <boxGeometry args={[0.86, 2.58, 0.06]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
            <mesh position={[0.34, 0, 0.05]}>
              <sphereGeometry args={[0.038, 10, 10]} />
              <meshBasicMaterial color="#C89E4C" />
            </mesh>
          </group>
        </group>

        <group position={[0.86, 0, 0.42]} rotation={[0, doorAngle, 0]}>
          <group position={[-0.43, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.86, 2.58, 0.06]} />
              <meshToonMaterial map={wood} gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.02, 1.01, 1.2]}>
              <boxGeometry args={[0.86, 2.58, 0.06]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
            <mesh position={[-0.34, 0, 0.05]}>
              <sphereGeometry args={[0.038, 10, 10]} />
              <meshBasicMaterial color="#C89E4C" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
