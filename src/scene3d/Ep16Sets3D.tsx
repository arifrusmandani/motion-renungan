import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#221814';

const ToonBox16: React.FC<{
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
 * KucingJalanan3D — Kucing Kampung Oranye-Putih Lucu & Ekspresif
 * Makan lauk nasi bungkus sambil mengibaskan ekor pelan.
 */
const KucingJalanan3D: React.FC<{
  frame: number;
  position: [number, number, number];
  rotationY?: number;
  eating?: boolean;
}> = ({ frame, position, rotationY = 0, eating = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const nibble = eating ? Math.sin(frame * 0.28) * 0.08 : Math.sin(frame * 0.09) * 0.03;
  const tailWag = Math.sin(frame * 0.16) * 0.28;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Badan kucing oranye hangat */}
      <mesh position={[0, 0.11, 0]} scale={[0.85, 0.82, 1.35]} castShadow>
        <sphereGeometry args={[0.1, 16, 14]} />
        <meshToonMaterial color="#DF8B3E" gradientMap={gradientMap} />
      </mesh>
      {/* Dada putih bersih */}
      <mesh position={[0, 0.095, 0.09]} scale={[0.68, 0.68, 0.6]}>
        <sphereGeometry args={[0.085, 12, 10]} />
        <meshToonMaterial color="#FAF5EB" gradientMap={gradientMap} />
      </mesh>
      {/* Kaki depan putih */}
      <mesh position={[-0.042, 0.04, 0.09]} castShadow>
        <cylinderGeometry args={[0.02, 0.018, 0.08, 8]} />
        <meshToonMaterial color="#FAF5EB" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.042, 0.04, 0.09]} castShadow>
        <cylinderGeometry args={[0.02, 0.018, 0.08, 8]} />
        <meshToonMaterial color="#FAF5EB" gradientMap={gradientMap} />
      </mesh>

      {/* Kepala kucing menunduk makan / mendongak manja */}
      <group position={[0, 0.18, 0.14]} rotation={[eating ? 0.34 + nibble : -0.1, 0, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.082, 16, 14]} />
          <meshToonMaterial color="#E69548" gradientMap={gradientMap} />
        </mesh>
        {/* Telinga segitiga kiri & kanan */}
        <mesh position={[-0.052, 0.072, 0]} rotation={[0, 0, 0.28]}>
          <coneGeometry args={[0.032, 0.065, 4]} />
          <meshToonMaterial color="#D47A2E" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.052, 0.072, 0]} rotation={[0, 0, -0.28]}>
          <coneGeometry args={[0.032, 0.065, 4]} />
          <meshToonMaterial color="#D47A2E" gradientMap={gradientMap} />
        </mesh>
        {/* Mata bulat hitam berkilau & hidung pink */}
        <mesh position={[-0.03, 0.014, 0.074]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshBasicMaterial color="#1D1614" />
        </mesh>
        <mesh position={[0.03, 0.014, 0.074]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshBasicMaterial color="#1D1614" />
        </mesh>
        <mesh position={[0, -0.008, 0.082]}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshBasicMaterial color="#E87A82" />
        </mesh>
      </group>

      {/* Ekor melengkung bergoyang senang */}
      <group position={[0, 0.13, -0.12]} rotation={[-0.55, tailWag, 0]}>
        <mesh position={[0, 0.08, -0.02]}>
          <cylinderGeometry args={[0.014, 0.018, 0.18, 8]} />
          <meshToonMaterial color="#D47A2E" gradientMap={gradientMap} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * SET 1: PEREMPATAN LAMPU MERAH SENJA + MOBIL SEDAN DENGAN KACA BISA TURUN (Shots 1, 3, 11, 12)
 */
export const PerempatanLampuMerahSet3D: React.FC<{
  frame: number;
  windowRollDown?: boolean;
  rollStartFrame?: number;
}> = ({ frame, windowRollDown = false, rollStartFrame = 18 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const windowDrop = windowRollDown
    ? interpolate(frame, [rollStartFrame, rollStartFrame + 42], [0, 0.36], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <group>
      {/* Langit senja kota hangat-ungu */}
      <mesh position={[0, 2.8, -5.8]}>
        <planeGeometry args={[18, 10]} />
        <meshBasicMaterial color="#242C44" />
      </mesh>
      {/* Siluet gedung kota jauh */}
      {[
        [-3.2, 1.8, 1.4, 3.6],
        [-1.6, 1.4, 1.2, 2.8],
        [1.8, 1.9, 1.5, 3.8],
        [3.4, 1.5, 1.3, 3.0],
      ].map(([gx, gy, gw, gh], idx) => (
        <mesh key={idx} position={[gx, gy, -5.2]}>
          <boxGeometry args={[gw, gh, 0.4]} />
          <meshBasicMaterial color="#192033" />
        </mesh>
      ))}

      {/* Aspal perempatan + garis putih Zebra Cross */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshToonMaterial color="#2E3440" gradientMap={gradientMap} />
      </mesh>
      {[-1.8, -1.1, -0.4, 0.3, 1.0, 1.7].map((zx, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[zx, 0.006, -1.65]}>
          <planeGeometry args={[0.42, 1.35]} />
          <meshBasicMaterial color="#E6EBF2" />
        </mesh>
      ))}
      {/* Trotoar beton di sisi kiri */}
      <ToonBox16 args={[2.2, 0.16, 10]} color="#8C9199" position={[-2.6, 0.08, 0]} />

      {/* Tiang Lampu Lalu Lintas Menyala MERAH Terang */}
      <group position={[-1.58, 0, -2.15]}>
        <mesh position={[0, 1.75, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.065, 3.5, 12]} />
          <meshToonMaterial color="#3A404A" gradientMap={gradientMap} />
        </mesh>
        <ToonBox16 args={[0.34, 0.92, 0.24]} color="#1D2026" position={[0, 2.95, 0.08]} outline />
        {/* Lampu Merah Menyala */}
        <mesh position={[0, 3.22, 0.21]}>
          <circleGeometry args={[0.1, 18]} />
          <meshBasicMaterial color="#FF3B30" />
        </mesh>
        <pointLight position={[0, 3.1, 0.45]} intensity={1.85} distance={7.5} color="#FF5247" />
        {/* Lampu Kuning & Hijau padam */}
        <mesh position={[0, 2.95, 0.21]}>
          <circleGeometry args={[0.095, 16]} />
          <meshBasicMaterial color="#4A3C1E" />
        </mesh>
        <mesh position={[0, 2.68, 0.21]}>
          <circleGeometry args={[0.095, 16]} />
          <meshBasicMaterial color="#1B3D2B" />
        </mesh>
      </group>

      {/* Mobil Sedan Pengendara Berhenti di Lampu Merah (sisi kanan x = +0.78, tinggi atap lega y = 1.40) */}
      <group position={[0.78, 0, 0.08]}>
        {/* Bodi bawah sedan silver-gelap */}
        <ToonBox16 args={[1.38, 0.56, 2.95]} color="#495668" position={[0, 0.44, 0]} outline />
        {/* Atap & pilar kabin atas (lega di atas mata pengemudi) */}
        <ToonBox16 args={[1.24, 0.08, 1.62]} color="#495668" position={[0, 1.4, -0.08]} outline />
        {/* Pilar pintu kiri menghadap penjual tisu */}
        <ToonBox16 args={[0.07, 0.66, 0.08]} color="#28303B" position={[-0.6, 1.05, 0.66]} />
        <ToonBox16 args={[0.07, 0.66, 0.08]} color="#28303B" position={[-0.6, 1.05, -0.14]} />
        <ToonBox16 args={[0.07, 0.66, 0.08]} color="#28303B" position={[-0.6, 1.05, -0.85]} />

        {/* Kaca Jendela Samping Kiri Depan (tertutup gelap di Babak 1 -> turun terbuka penuh di Shot 11!) */}
        <mesh position={[-0.59, 1.05 - windowDrop * 1.35, 0.26]}>
          <boxGeometry args={[0.02, Math.max(0.04, 0.62 - windowDrop * 1.45), 0.72]} />
          <meshBasicMaterial
            color="#1D2B3D"
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Lampu depan kuning hangat */}
        <mesh position={[-0.46, 0.48, 1.48]}>
          <boxGeometry args={[0.26, 0.12, 0.03]} />
          <meshBasicMaterial color="#FFF0B8" />
        </mesh>
        {/* 4 Roda mobil */}
        {[
          [-0.68, 0.92],
          [0.68, 0.92],
          [-0.68, -0.92],
          [0.68, -0.92],
        ].map(([wx, wz], idx) => (
          <mesh key={idx} position={[wx, 0.26, wz]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.26, 0.26, 0.16, 18]} />
            <meshToonMaterial color="#1E2126" gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * SET 2: INTERIOR KABIN MOBIL NYAMAN MENATAP KE LUAR KACA (Shots 2, 4, 10)
 */
export const KabinMobilInteriorSet3D: React.FC<{
  frame: number;
  rainyNightOutside?: boolean;
}> = ({ frame, rainyNightOutside = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  return (
    <group>
      {/* Latar luar jendela mobil (senja lampu merah atau malam hujan emperan ruko) */}
      <mesh position={[-2.2, 1.4, -1.8]} rotation={[0, 0.5, 0]}>
        <planeGeometry args={[7, 5]} />
        <meshBasicMaterial color={rainyNightOutside ? '#131C2E' : '#2C263B'} />
      </mesh>
      {/* Bokeh lampu merah / lampu toko di luar kaca */}
      <mesh position={[-1.45, 1.68, -1.4]}>
        <circleGeometry args={[0.22, 18]} />
        <meshBasicMaterial
          color={rainyNightOutside ? '#FFD58A' : '#FF453A'}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Lantai & Jok Kursi Mobil Kulit Gelap (seat top y = 0.44) */}
      <ToonBox16 args={[2.2, 0.1, 2.4]} color="#1D2129" position={[0.1, -0.04, 0]} />
      <ToonBox16 args={[0.58, 0.14, 0.56]} color="#2B313D" position={[0.28, 0.38, -0.08]} outline />
      <ToonBox16 args={[0.56, 0.72, 0.12]} color="#2B313D" position={[0.28, 0.78, -0.34]} outline />

      {/* Dashboard Mobil & Setir di Depan Pengendara */}
      <ToonBox16 args={[1.95, 0.52, 0.48]} color="#232832" position={[0.05, 0.56, 0.68]} outline />
      {/* Speedometer menyala lembut */}
      <mesh position={[0.28, 0.84, 0.48]} rotation={[-0.35, 0, 0]}>
        <circleGeometry args={[0.085, 16]} />
        <meshBasicMaterial color="#6CE0FF" />
      </mesh>
      {/* Lingkar Setir Mobil */}
      <group position={[0.28, 0.84, 0.34]} rotation={[-0.38, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.18, 0.022, 12, 24]} />
          <meshToonMaterial color="#1A1E24" gradientMap={gradientMap} />
        </mesh>
        <ToonBox16 args={[0.34, 0.03, 0.02]} color="#2C333E" />
      </group>

      {/* Pintu Kiri & Kaca Samping Tertutup Rapat */}
      <ToonBox16 args={[0.12, 0.76, 2.1]} color="#262C37" position={[-0.56, 0.38, 0.1]} />
      <mesh position={[-0.56, 1.15, 0.1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.95, 0.82]} />
        <meshBasicMaterial color="#7EA4C8" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>

      {/* Tetesan hujan di luar kaca saat malam hujan (Shots 4 & 10) */}
      {rainyNightOutside
        ? Array.from({ length: 18 }).map((_, i) => {
            const p = ((frame * 0.02 + (i * 19) / 100) % 1);
            const z = -0.65 + ((i * 37) % 100) * 0.015;
            const y = 1.48 - p * 0.62;
            return (
              <mesh key={i} position={[-0.54, y, z]}>
                <sphereGeometry args={[0.012, 8, 8]} />
                <meshBasicMaterial color="#CFE8FF" transparent opacity={0.62} />
              </mesh>
            );
          })
        : null}

      <pointLight position={[0.2, 1.35, 0.25]} intensity={1.25} distance={4.5} color="#FFD9A0" />
    </group>
  );
};

/**
 * SET 3: EMPERAN RUKO MALAM HUJAN + NASI BUNGKUS + KUCING JALANAN (Shots 5, 6, 7, 8, 9)
 */
export const TrotoarHujanKucingSet3D: React.FC<{
  frame: number;
  showCatAndRice?: boolean;
  catEating?: boolean;
  rainIntensity?: number;
}> = ({
  frame,
  showCatAndRice = false,
  catEating = true,
  rainIntensity = 1.0,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  return (
    <group>
      {/* Langit malam hujan gelap */}
      <mesh position={[0, 2.6, -4.6]}>
        <planeGeometry args={[14, 9]} />
        <meshBasicMaterial color="#0F1626" />
      </mesh>

      {/* Jalan aspal basah mengilap di depan trotoar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 2.2]} receiveShadow>
        <planeGeometry args={[10, 4.2]} />
        <meshToonMaterial color="#1E2533" gradientMap={gradientMap} />
      </mesh>

      {/* Lantai Emperan Ruko Kering Hangat + Undakan Duduk (tinggi dudukan y = 0.44 untuk sitChair!) */}
      <ToonBox16 args={[5.8, 0.28, 2.8]} color="#9E988C" position={[0, 0.0, -0.4]} />
      {/* Bangku undakan beton tempat Bapak duduk (y top = 0.44!) */}
      <ToonBox16 args={[1.65, 0.3, 0.56]} color="#B2ACA0" position={[-0.28, 0.29, -0.78]} outline />

      {/* Rolling Door Besi Ruko Tutup di Belakang */}
      <ToonBox16 args={[5.8, 3.4, 0.18]} color="#525B69" position={[0, 1.75, -1.65]} />
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[0, 0.35 + i * 0.24, -1.55]}>
          <boxGeometry args={[5.4, 0.025, 0.02]} />
          <meshBasicMaterial color="#3B424D" />
        </mesh>
      ))}
      {/* Kanopi seng emperan ruko + bohlam kuning hangat */}
      <ToonBox16
        args={[6.0, 0.12, 2.6]}
        color="#3D4654"
        position={[0, 3.08, -0.45]}
        rotation={[0.12, 0, 0]}
      />
      <mesh position={[-0.2, 2.88, -0.55]}>
        <sphereGeometry args={[0.095, 14, 14]} />
        <meshBasicMaterial color="#FFF0B8" />
      </mesh>
      <pointLight position={[-0.2, 2.7, -0.35]} intensity={1.75} distance={6.5} color="#FFD892" />

      {/* Kantong Plastik Bening Berisi Tumpukan Tisu yang Belum Laku */}
      <group position={[-0.86, 0.34, -0.68]}>
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.34, 0.24]} />
          <meshBasicMaterial color="#DCEAF7" transparent opacity={0.48} />
        </mesh>
        {[0, 1, 2].map((r) => (
          <ToonBox16
            key={r}
            args={[0.22, 0.075, 0.16]}
            color="#FFFFFF"
            position={[0, -0.09 + r * 0.085, 0]}
            outline
          />
        ))}
      </group>

      {/* Nasi Bungkus Kertas Minyak Terbuka + Kucing Jalanan Oranye-Putih (Shots 7 & 8) */}
      {showCatAndRice ? (
        <group>
          {/* Kertas minyak cokelat terbuka di lantai depan Bapak & Kucing */}
          <group position={[0.14, 0.15, -0.26]}>
            <mesh rotation={[-Math.PI / 2, 0, 0.2]} receiveShadow>
              <planeGeometry args={[0.36, 0.32]} />
              <meshToonMaterial color="#A87C4F" gradientMap={gradientMap} />
            </mesh>
            {/* Nasi putih kecil */}
            <mesh position={[-0.06, 0.03, -0.02]} scale={[1.1, 0.55, 1.0]}>
              <sphereGeometry args={[0.065, 12, 10]} />
              <meshToonMaterial color="#FAF7F0" gradientMap={gradientMap} />
            </mesh>
            {/* Potongan lauk goreng dibagi di depan mulut kucing */}
            <ToonBox16
              args={[0.065, 0.025, 0.048]}
              color="#B86B25"
              position={[0.08, 0.02, 0.03]}
              outline
            />
          </group>

          {/* Kucing Jalanan Oranye-Putih makan dengan lahap */}
          <KucingJalanan3D
            frame={frame}
            position={[0.36, 0.14, -0.18]}
            rotationY={-1.35}
            eating={catEating}
          />
        </group>
      ) : null}

      {/* Tirai Hujan Malam di Depan Kanopi Ruko */}
      {rainIntensity > 0.05
        ? Array.from({ length: 38 }).map((_, idx) => {
            const speed = 0.075 + (idx % 4) * 0.014;
            const p = ((frame * speed + (idx * 29) / 100) % 1);
            const x = -2.4 + ((idx * 41) % 100) * 0.048;
            const z = 0.85 + ((idx * 63) % 100) * 0.014;
            const y = 3.0 - p * 3.1;
            return (
              <mesh key={idx} position={[x, y, z]} rotation={[0, 0, 0.08]}>
                <boxGeometry args={[0.008, 0.28, 0.008]} />
                <meshBasicMaterial
                  color="#CFE5FA"
                  transparent
                  opacity={0.38 * rainIntensity}
                />
              </mesh>
            );
          })
        : null}
    </group>
  );
};
