import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1B1418';

let _softMistTex22: THREE.CanvasTexture | null = null;
function getSoftMistTexture22(): THREE.CanvasTexture {
  if (_softMistTex22) return _softMistTex22;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 122);
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.32)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  _softMistTex22 = tex;
  return tex;
}

const ToonBox22: React.FC<{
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
 * Helper: Pohon Beringin Tua Raksasa dengan Akar Gantung (Oyot Grandhul)
 */
const PohonBeringinTua3D: React.FC<{
  position: [number, number, number];
  scale?: number;
  frame: number;
}> = ({ position, scale = 1, frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const sway = Math.sin(frame * 0.045) * 0.04;

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Batang beringin besar berakar banir */}
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.62, 3.3, 12]} />
        <meshToonMaterial color="#2D221E" gradientMap={gradientMap} />
      </mesh>
      {/* Akar banir mencengkeram tanah */}
      {[-0.48, 0.48, -0.22, 0.28].map((rx, idx) => (
        <mesh
          key={idx}
          position={[rx, 0.36, idx < 2 ? 0.24 : -0.22]}
          rotation={[0, 0, rx > 0 ? -0.45 : 0.45]}
        >
          <cylinderGeometry args={[0.09, 0.16, 0.85, 8]} />
          <meshToonMaterial color="#271D19" gradientMap={gradientMap} />
        </mesh>
      ))}
      {/* Dahan raksasa melebar ke kiri & kanan */}
      <mesh position={[-1.05, 2.85, 0.18]} rotation={[0, 0, 0.85]}>
        <cylinderGeometry args={[0.14, 0.24, 2.35, 10]} />
        <meshToonMaterial color="#2B201B" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[1.05, 2.9, 0.14]} rotation={[0, 0, -0.82]}>
        <cylinderGeometry args={[0.14, 0.24, 2.3, 10]} />
        <meshToonMaterial color="#2B201B" gradientMap={gradientMap} />
      </mesh>
      {/* Tajuk rimbun gelap beringin */}
      {[
        [0, 3.85, 0.15, 1.85],
        [-1.65, 3.45, 0.25, 1.42],
        [1.65, 3.5, 0.2, 1.45],
        [-0.55, 4.15, -0.5, 1.3],
        [0.65, 4.05, -0.45, 1.25],
      ].map(([cx, cy, cz, r], i) => (
        <mesh key={i} position={[cx, cy, cz]}>
          <dodecahedronGeometry args={[r, 0]} />
          <meshToonMaterial color={i % 2 === 0 ? '#16241B' : '#1C2E22'} gradientMap={gradientMap} />
        </mesh>
      ))}
      {/* Akar-akar gantung (oyot gantung) menjuntai & bergoyang tertiup angin sandikala */}
      {[
        [-1.35, 2.15, 0.52, 1.85],
        [-0.95, 2.35, 0.65, 1.65],
        [-0.55, 2.25, 0.72, 1.9],
        [0.62, 2.3, 0.66, 1.75],
        [1.15, 2.18, 0.56, 1.88],
        [1.52, 2.4, 0.44, 1.55],
      ].map(([ox, oy, oz, len], idx) => (
        <mesh
          key={idx}
          position={[ox, oy, oz]}
          rotation={[0, 0, sway * (idx % 2 === 0 ? 1 : -0.85)]}
        >
          <cylinderGeometry args={[0.022, 0.015, len, 6]} />
          <meshToonMaterial color="#382B24" gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * SET 1: TERAS RUMAH KAMPUNG SIMBAH (Senja Merah Sandikala 17:48 vs Malam 22:12!)
 */
export const TerasJogloSurupSet3D: React.FC<{
  frame: number;
  timeMode?: 'sandikala' | 'nightReturn';
}> = ({ frame, timeMode = 'sandikala' }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const softMistTex = useMemo(() => getSoftMistTexture22(), []);

  // Jam dinding teras rumah Simbah: 17:48 (Surup) vs 22:12 (Hilang 4 Jam!)
  const wallClockTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#5D3E26';
      ctx.beginPath();
      ctx.arc(128, 128, 122, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F6F0DF';
      ctx.beginPath();
      ctx.arc(128, 128, 104, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#241B16';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let h = 1; h <= 12; h++) {
        const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.fillText(String(h), 128 + Math.cos(ang) * 80, 128 + Math.sin(ang) * 80);
      }

      // Jarum jam & menit
      const hourAngle =
        timeMode === 'nightReturn'
          ? ((10 + 12 / 60) / 12) * Math.PI * 2 - Math.PI / 2
          : ((5 + 48 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
      const minAngle =
        timeMode === 'nightReturn'
          ? (12 / 60) * Math.PI * 2 - Math.PI / 2
          : (48 / 60) * Math.PI * 2 - Math.PI / 2;

      ctx.strokeStyle = '#1C1613';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(128 + Math.cos(hourAngle) * 52, 128 + Math.sin(hourAngle) * 52);
      ctx.stroke();

      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(128 + Math.cos(minAngle) * 76, 128 + Math.sin(minAngle) * 76);
      ctx.stroke();

      // Label digital kecil di bawah tengah biar terbaca instan dalam 1 detik!
      ctx.fillStyle = timeMode === 'nightReturn' ? '#B92B27' : '#6B4226';
      ctx.font = 'bold 26px monospace';
      ctx.fillText(timeMode === 'nightReturn' ? '22:12' : '17:48', 128, 174);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [timeMode]);

  const skyColor = timeMode === 'sandikala' ? '#6D2D44' : '#090F1A';
  const horizonGlow = timeMode === 'sandikala' ? '#D6654A' : '#1E2D45';
  const bulbFlicker = 1.95 + Math.sin(frame * 0.25) * 0.08;

  return (
    <group>
      {/* Langit latar belakang di belakang rumah / halaman */}
      <mesh position={[0, 3.6, -7.8]}>
        <planeGeometry args={[24, 12]} />
        <meshBasicMaterial color={skyColor} />
      </mesh>
      <mesh position={[0, 2.1, -7.6]}>
        <planeGeometry args={[18, 6.5]} />
        <meshBasicMaterial
          map={softMistTex}
          color={horizonGlow}
          transparent
          opacity={timeMode === 'sandikala' ? 0.65 : 0.22}
          depthWrite={false}
        />
      </mesh>

      {/* Halaman tanah depan rumah */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 1.5]} receiveShadow>
        <planeGeometry args={[18, 12]} />
        <meshToonMaterial
          color={timeMode === 'sandikala' ? '#4A3932' : '#1B222A'}
          gradientMap={gradientMap}
        />
      </mesh>

      {/* Lantai ubin teras rumah Jawa (+0.02) */}
      <ToonBox22 args={[5.4, 0.08, 2.8]} color="#A89A84" position={[0, -0.02, -0.8]} />
      {/* Dinding depan rumah kayu + tembok krem kampung */}
      <ToonBox22 args={[5.6, 2.9, 0.16]} color="#D6C7AE" position={[0, 1.45, -2.18]} />
      <ToonBox22 args={[5.6, 0.85, 0.19]} color="#6E4C32" position={[0, 0.42, -2.16]} />

      {/* Pintu Kayu Jati Rumah Simbah */}
      <mesh position={[-0.95, 1.05, -2.06]}>
        <boxGeometry args={[1.05, 2.02, 0.08]} />
        <meshToonMaterial map={woodTex} color="#5B3B24" gradientMap={gradientMap} />
      </mesh>
      <ToonBox22 args={[1.18, 2.1, 0.06]} color="#3F2818" position={[-0.95, 1.06, -2.09]} />

      {/* Jendela Kayu Jawa Kanan dengan cahaya hangat dari dalam */}
      <ToonBox22 args={[1.08, 1.02, 0.08]} color="#4B301C" position={[1.15, 1.42, -2.06]} />
      <mesh position={[1.15, 1.42, -2.01]}>
        <planeGeometry args={[0.88, 0.82]} />
        <meshBasicMaterial color={timeMode === 'sandikala' ? '#F3B86A' : '#FFD98E'} />
      </mesh>

      {/* Jam Dinding Bulat Besar di Dinding Teras (tepat di antara pintu dan jendela — sangat jelas di Shot 11!) */}
      <mesh position={[0.14, 1.62, -2.06]}>
        <circleGeometry args={[0.32, 28]} />
        <meshBasicMaterial map={wallClockTex} />
      </mesh>

      {/* Tiang Soko Teras & Lampu Teras Kuning */}
      {[-2.25, 2.25].map((tx, i) => (
        <ToonBox22 key={i} args={[0.16, 2.65, 0.16]} color="#4E321D" position={[tx, 1.32, 0.45]} />
      ))}
      <group position={[0.12, 2.38, -0.65]}>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.28, 8]} />
          <meshBasicMaterial color="#231D1A" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.078, 14, 12]} />
          <meshBasicMaterial color="#FFE394" />
        </mesh>
        <pointLight
          position={[0, -0.1, 0.25]}
          intensity={bulbFlicker}
          distance={7.5}
          decay={1.5}
          color="#FFC46B"
        />
      </group>

      {/* Lincak / Bangku Kayu Teras Kanan (top duduk Y = 0.44) */}
      <group position={[1.18, 0, -1.25]}>
        <ToonBox22 args={[1.45, 0.07, 0.56]} color="#7D5434" position={[0, 0.405, 0]} outline />
        <ToonBox22 args={[0.09, 0.4, 0.46]} color="#5C3B22" position={[-0.58, 0.2, 0]} />
        <ToonBox22 args={[0.09, 0.4, 0.46]} color="#5C3B22" position={[0.58, 0.2, 0]} />
      </group>
    </group>
  );
};

/**
 * SET 2: GANG KAMPUNG & POHON BERINGIN TUA (Senja Merah Sandikala vs Malam Pencarian Warga!)
 */
export const GangBeringinSandikalaSet3D: React.FC<{
  frame: number;
  timeMode?: 'sandikalaCrimson' | 'sandikalaDarkening' | 'nightSearch';
}> = ({ frame, timeMode = 'sandikalaCrimson' }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const softMistTex = useMemo(() => getSoftMistTexture22(), []);

  const skyColor =
    timeMode === 'nightSearch'
      ? '#080D16'
      : timeMode === 'sandikalaDarkening'
        ? '#2B1528'
        : '#59233C';

  const horizonColor =
    timeMode === 'nightSearch'
      ? '#162438'
      : timeMode === 'sandikalaDarkening'
        ? '#7D2E3B'
        : '#D46246';

  return (
    <group>
      {/* Langit senja sandikala merah-ungu mencekam / malam pekat */}
      <mesh position={[0, 3.8, -9.2]}>
        <planeGeometry args={[28, 14]} />
        <meshBasicMaterial color={skyColor} />
      </mesh>
      <mesh position={[0, 1.9, -9.0]}>
        <planeGeometry args={[22, 6.5]} />
        <meshBasicMaterial
          map={softMistTex}
          color={horizonColor}
          transparent
          opacity={timeMode === 'nightSearch' ? 0.18 : 0.72}
          depthWrite={false}
        />
      </mesh>

      {/* Jalan gang kampung tanah berbatu & bahu rumput */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1.5]} receiveShadow>
        <planeGeometry args={[3.4, 18]} />
        <meshToonMaterial
          color={timeMode === 'nightSearch' ? '#1B212A' : '#3C302F'}
          gradientMap={gradientMap}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -1.5]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshToonMaterial
          color={timeMode === 'nightSearch' ? '#141D18' : '#292920'}
          gradientMap={gradientMap}
        />
      </mesh>

      {/* Pagar Bambu Kampung di Sisi Kiri Gang */}
      {[-5.0, -3.2, -1.4, 0.4, 2.2].map((fz, i) => (
        <group key={i} position={[-1.85, 0, fz]}>
          <ToonBox22 args={[0.08, 1.05, 0.08]} color="#4B3826" position={[0, 0.52, 0]} />
          <ToonBox22 args={[0.05, 0.12, 1.75]} color="#684F36" position={[0, 0.78, 0.88]} />
          <ToonBox22 args={[0.05, 0.12, 1.75]} color="#684F36" position={[0, 0.42, 0.88]} />
        </group>
      ))}

      {/* Siluet Warung Kecil Berlampu Kuning Remang di Ujung Gang Jauh */}
      <group position={[-1.2, 0, -6.8]}>
        <ToonBox22 args={[2.1, 1.85, 1.4]} color="#2F2624" position={[0, 0.92, 0]} />
        <mesh position={[0.3, 0.95, 0.72]}>
          <planeGeometry args={[0.85, 0.65]} />
          <meshBasicMaterial color={timeMode === 'nightSearch' ? '#705A3B' : '#E5AE58'} />
        </mesh>
      </group>

      {/* POHON BERINGIN TUA RAKSASA BERAKAR GANTUNG di Sisi Kanan Gang! */}
      <PohonBeringinTua3D position={[1.45, 0, -2.35]} scale={1.08} frame={frame} />

      {/* Pohon kampung lain di kejauhan */}
      <PohonBeringinTua3D position={[-3.8, 0, -5.8]} scale={0.82} frame={frame} />

      {/* Lapisan Kabut Sandikala / Kabut Malam Radial Lembut (nol tepi keras!) */}
      {[
        [0.4, 0.62, -1.8, 5.8, 1.8, timeMode === 'sandikalaDarkening' ? 0.36 : 0.22],
        [-0.6, 0.48, 0.4, 5.2, 1.5, 0.18],
      ].map(([mx, my, mz, mw, mh, op], i) => {
        const drift = Math.sin(frame * 0.02 + i * 2.1) * 0.35;
        return (
          <mesh key={i} position={[mx + drift, my, mz]}>
            <planeGeometry args={[mw, mh]} />
            <meshBasicMaterial
              map={softMistTex}
              color={timeMode === 'nightSearch' ? '#8CAFC4' : '#B5707E'}
              transparent
              opacity={op}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {/* Cahaya senja / cahaya dingin beringin */}
      <pointLight
        position={[0.7, 1.75, -1.55]}
        intensity={timeMode === 'nightSearch' ? 0.7 : 1.5}
        distance={7}
        color={timeMode === 'nightSearch' ? '#7DA8CC' : '#D97568'}
      />
    </group>
  );
};

/**
 * SET 3: RUMPUN BAMBU PINGGIR KALI MALAM HARI (Shot 9 & Shot 10 — Ditemukan Linglung!)
 */
export const RumpunBambuKaliMalamSet3D: React.FC<{
  frame: number;
  flashlightSweep?: boolean;
}> = ({ frame, flashlightSweep = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const softMistTex = useMemo(() => getSoftMistTexture22(), []);

  // Sorot senter warga menyapu perlahan lalu terkunci tepat ke wajah Cucu di [0.0, 0.75, -0.55]
  const sweepX = flashlightSweep
    ? Math.max(0.0, 1.45 - Math.min(1, frame / 95) * 1.45)
    : 0.0;

  return (
    <group>
      {/* Langit malam pekat tepi sungai */}
      <mesh position={[0, 3.6, -8.5]}>
        <planeGeometry args={[24, 12]} />
        <meshBasicMaterial color="#070C14" />
      </mesh>

      {/* Bantaran tanah basah & sungai gelap mengalir di sisi kiri/belakang */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.8, 0, -0.5]} receiveShadow>
        <planeGeometry args={[8.5, 14]} />
        <meshToonMaterial color="#18221A" gradientMap={gradientMap} />
      </mesh>
      {/* Permukaan air kali gelap berkilau samar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.2, -0.06, -1.5]}>
        <planeGeometry args={[6.2, 16]} />
        <meshToonMaterial color="#102030" gradientMap={gradientMap} />
      </mesh>
      {/* Riak air kali tipis bergerak */}
      {[0, 1, 2, 3].map((i) => {
        const rz = -4.0 + ((i * 2.1 + frame * 0.03) % 8.4);
        return (
          <mesh key={i} position={[-2.1 - (i % 2) * 0.8, -0.04, rz]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.9, 0.08]} />
            <meshBasicMaterial color="#4D6F8A" transparent opacity={0.32} />
          </mesh>
        );
      })}

      {/* RUMPUN BAMBU TINGGI MELENGKUNG (Rumpun Pring Pinggir Kali) di belakang & samping Cucu! */}
      {[
        [-0.95, -1.45, 0.08, 3.6],
        [-0.65, -1.65, -0.06, 3.9],
        [-0.35, -1.78, 0.04, 4.1],
        [0.05, -1.82, -0.08, 3.8],
        [0.42, -1.68, 0.09, 4.0],
        [0.78, -1.52, -0.12, 3.7],
        [1.15, -1.35, -0.16, 3.5],
        [-1.35, -1.1, 0.14, 3.4],
      ].map(([bx, bz, tiltZ, h], idx) => {
        const sway = Math.sin(frame * 0.035 + idx * 0.7) * 0.025;
        return (
          <group key={idx} position={[bx, 0, bz]} rotation={[0.04, 0, tiltZ + sway]}>
            <mesh position={[0, h / 2, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.072, h, 8]} />
              <meshToonMaterial color={idx % 2 === 0 ? '#2D4428' : '#3A5431'} gradientMap={gradientMap} />
            </mesh>
            {/* Ruas buku bambu */}
            {[0.8, 1.6, 2.4].map((ry) => (
              <mesh key={ry} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.066, 0.01, 6, 12]} />
                <meshBasicMaterial color="#1F301C" />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Semak & rumput lembap pinggir sungai */}
      {[
        [-0.8, -0.55, 0.36],
        [0.85, -0.65, 0.42],
        [-0.45, -1.1, 0.45],
        [0.52, -1.05, 0.38],
      ].map(([sx, sz, r], i) => (
        <mesh key={i} position={[sx, 0.18, sz]}>
          <dodecahedronGeometry args={[r, 0]} />
          <meshToonMaterial color="#1B2E1E" gradientMap={gradientMap} />
        </mesh>
      ))}

      {/* Kabut Dingin Sungai Malam (radial tanpa tepi) */}
      <mesh position={[Math.sin(frame * 0.02) * 0.25, 0.52, -0.9]}>
        <planeGeometry args={[6.4, 1.8]} />
        <meshBasicMaterial map={softMistTex} color="#8BAEC4" transparent opacity={0.22} depthWrite={false} />
      </mesh>

      {/* Sorot Senter Warga Menyapu lalu Terkunci ke Sosok Cucu! */}
      <pointLight
        position={[sweepX, 1.35, 1.45]}
        intensity={2.6}
        distance={8.5}
        decay={1.4}
        color="#FFF0C4"
      />
      <mesh position={[sweepX * 0.75, 0.92, -0.35]}>
        <planeGeometry args={[2.1, 2.1]} />
        <meshBasicMaterial
          map={softMistTex}
          color="#FFF2C8"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};
