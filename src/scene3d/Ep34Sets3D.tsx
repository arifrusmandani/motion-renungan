import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1F1814';

const ToonBox34: React.FC<{
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  outline?: boolean;
  map?: THREE.Texture;
}> = ({
  args,
  color,
  position,
  rotation,
  castShadow = true,
  receiveShadow = true,
  outline = false,
  map,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        <boxGeometry args={args} />
        <meshToonMaterial color={color} map={map} gradientMap={gradientMap} />
      </mesh>
      {outline ? (
        <mesh scale={[1.022, 1.022, 1.022]}>
          <boxGeometry args={args} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

const DinnerPlate34: React.FC<{
  position: [number, number, number];
  fullLauk?: boolean;
  plainBrothOnly?: boolean;
  frame: number;
}> = ({ position, fullLauk = true, plainBrothOnly = false, frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      {/* Piring keramik putih hangat */}
      <mesh position={[0, 0.015, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.165, 0.12, 0.03, 22]} />
        <meshToonMaterial color="#FAF5EB" gradientMap={gradientMap} />
      </mesh>
      {/* Gundukan nasi putih */}
      <mesh position={[-0.025, 0.046, 0]} scale={[1.15, 0.6, 1.05]}>
        <sphereGeometry args={[0.072, 14, 10]} />
        <meshToonMaterial color="#FFFDF7" gradientMap={gradientMap} />
      </mesh>
      {fullLauk ? (
        <>
          {/* Lauk ayam goreng / ikan goreng hangat keemasan */}
          <mesh position={[0.068, 0.044, 0.022]} scale={[1.25, 0.65, 0.85]}>
            <sphereGeometry args={[0.048, 12, 10]} />
            <meshToonMaterial color="#BF6E26" gradientMap={gradientMap} />
          </mesh>
          {/* Sayur hijau / tumis segar */}
          <mesh position={[0.035, 0.038, -0.062]} scale={[1.1, 0.55, 0.9]}>
            <sphereGeometry args={[0.038, 10, 8]} />
            <meshToonMaterial color="#4D8A4B" gradientMap={gradientMap} />
          </mesh>
          {/* Tempe/tahu goreng */}
          <ToonBox34 args={[0.052, 0.024, 0.044]} color="#D69442" position={[-0.085, 0.036, 0.06]} />
        </>
      ) : null}
      {plainBrothOnly ? (
        /* Genangan tipis kuah bening sisa di samping nasi putih polos */
        <mesh position={[0.04, 0.032, 0.01]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.115, 20]} />
          <meshToonMaterial color="#D8BC82" transparent opacity={0.62} gradientMap={gradientMap} />
        </mesh>
      ) : null}
      {/* Uap hangat tipis */}
      {fullLauk ? (
        <mesh
          position={[
            Math.sin(frame * 0.06 + position[0] * 4) * 0.015,
            0.12 + ((frame * 0.025) % 1) * 0.12,
            0,
          ]}
        >
          <sphereGeometry args={[0.018, 8, 8]} />
          <meshBasicMaterial
            color="#FFFDF7"
            transparent
            opacity={Math.sin(((frame * 0.025) % 1) * Math.PI) * 0.28}
          />
        </mesh>
      ) : null}
    </group>
  );
};

/**
 * SET 1: RUANG MAKAN EMPAT ORANG KONTRAKAN + CELAH DAPUR DI BELAKANG (Shots 1, 2, 3, 8, 9)
 * Meja makan keluarga hangat di depan dengan sekat pintu terbuka menuju dapur sempit di belakang.
 * `fourFullPlates` = false (3 piring penuh + istri sibuk di dapur) -> true (4 piring penuh makan bersama!).
 */
export const MejaMakanEmpatOrangKontrakanSet3D: React.FC<{
  frame: number;
  fourFullPlates?: boolean;
}> = ({ frame, fourFullPlates = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai ubin kontrakan hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8.0, 8.4]} />
        <meshToonMaterial color="#A38466" map={woodTex} gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.95, 0]}>
        <planeGeometry args={[8.0, 8.4]} />
        <meshToonMaterial color="#CFC2AE" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding kiri & kanan ruang makan kontrakan */}
      <ToonBox34 args={[0.14, 3.0, 8.4]} color="#DACBB4" position={[-2.75, 1.5, 0.2]} castShadow={false} />
      <ToonBox34 args={[0.14, 3.0, 8.4]} color="#DACBB4" position={[2.75, 1.5, 0.2]} castShadow={false} />

      {/* Sekat dinding berlubang lengkung/pintu menuju dapur sempit di belakang (z = -1.35) */}
      <ToonBox34 args={[2.1, 3.0, 0.16]} color="#D6C6AE" position={[-1.75, 1.5, -1.35]} castShadow={false} />
      <ToonBox34 args={[2.1, 3.0, 0.16]} color="#D6C6AE" position={[1.75, 1.5, -1.35]} castShadow={false} />
      <ToonBox34 args={[1.6, 0.72, 0.16]} color="#D6C6AE" position={[0, 2.64, -1.35]} castShadow={false} />
      {/* Kusen kayu bukaan dapur */}
      <ToonBox34 args={[0.08, 2.28, 0.2]} color="#68452C" position={[-0.74, 1.14, -1.35]} />
      <ToonBox34 args={[0.08, 2.28, 0.2]} color="#68452C" position={[0.74, 1.14, -1.35]} />
      <ToonBox34 args={[1.56, 0.08, 0.2]} color="#68452C" position={[0, 2.28, -1.35]} />

      {/* === LATAR DAPUR SEMPIT DI BALIK BUKAAN (z = -1.4 .. -2.9) === */}
      <ToonBox34 args={[5.6, 3.0, 0.14]} color="#C8C3B8" position={[0, 1.5, -2.9]} castShadow={false} />
      {/* Meja kompor keramik dapur belakang */}
      <ToonBox34 args={[2.2, 0.8, 0.65]} color="#B8B2A6" position={[0, 0.4, -2.52]} outline />
      {/* Kompor gas dua tungku & panci lauk di belakang */}
      <ToonBox34 args={[0.76, 0.1, 0.44]} color="#3A4048" position={[-0.25, 0.85, -2.48]} outline />
      <mesh position={[-0.42, 0.99, -2.48]} castShadow>
        <cylinderGeometry args={[0.14, 0.13, 0.16, 16]} />
        <meshToonMaterial color="#B5BCC4" gradientMap={gradientMap} />
      </mesh>
      {/* Lampu dapur remang belakang */}
      <pointLight position={[0, 2.35, -2.15]} intensity={0.9} distance={5.2} color="#FFE4B5" />

      {/* === MEJA MAKAN KAYU EMPAT ORANG (x = 0, z = 0.22) === */}
      <group position={[0, 0, 0.22]}>
        <ToonBox34 args={[1.68, 0.08, 1.06]} color="#704B2F" map={woodTex} position={[0, 0.75, 0]} outline />
        <ToonBox34 args={[1.28, 0.014, 0.74]} color="#EFE4D2" position={[0, 0.796, 0]} castShadow={false} />
        {[-0.74, 0.74].map((tx) =>
          [-0.44, 0.44].map((tz) => (
            <ToonBox34 key={`${tx}_${tz}`} args={[0.065, 0.74, 0.065]} color="#593B24" position={[tx, 0.37, tz]} />
          )),
        )}

        {/* Bakul nasi & teko air di tengah meja */}
        <mesh position={[0, 0.87, -0.06]} castShadow>
          <cylinderGeometry args={[0.15, 0.11, 0.14, 16]} />
          <meshToonMaterial color="#588565" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.26, 0.89, -0.08]} castShadow>
          <cylinderGeometry args={[0.065, 0.075, 0.18, 14]} />
          <meshToonMaterial color="#D8EBF8" transparent opacity={0.82} gradientMap={gradientMap} />
        </mesh>

        {/* 3 Piring penuh (Suami kiri, Anak Laki depan-kiri/tengah, Anak Perempuan kanan) */}
        <DinnerPlate34 position={[-0.56, 0.8, 0.02]} fullLauk frame={frame} />
        <DinnerPlate34 position={[-0.14, 0.8, 0.28]} fullLauk frame={frame} />
        <DinnerPlate34 position={[0.42, 0.8, 0.26]} fullLauk frame={frame} />

        {/* Piring ke-4 untuk Istri (muncul penuh saat makan bersama di Shot 9!) */}
        {fourFullPlates ? (
          <DinnerPlate34 position={[0.56, 0.8, -0.18]} fullLauk frame={frame} />
        ) : null}
      </group>

      {/* 4 Kursi makan mengelilingi meja */}
      {[
        { pos: [-0.94, 0, 0.22] as [number, number, number], rotY: Math.PI / 2 },
        { pos: [-0.28, 0, 0.94] as [number, number, number], rotY: Math.PI },
        { pos: [0.46, 0, 0.94] as [number, number, number], rotY: Math.PI },
        { pos: [0.94, 0, 0.14] as [number, number, number], rotY: -Math.PI / 2 },
      ].map((c, idx) => (
        <group key={idx} position={c.pos} rotation={[0, c.rotY, 0]}>
          <ToonBox34 args={[0.46, 0.055, 0.44]} color="#68452C" map={woodTex} position={[0, 0.44, 0]} outline />
          <ToonBox34 args={[0.46, 0.48, 0.055]} color="#68452C" map={woodTex} position={[0, 0.72, -0.2]} outline />
          {[-0.19, 0.19].map((kx) =>
            [-0.18, 0.18].map((kz) => (
              <ToonBox34 key={`${kx}_${kz}`} args={[0.048, 0.44, 0.048]} color="#523622" position={[kx, 0.22, kz]} />
            )),
          )}
        </group>
      ))}

      {/* Lampu gantung ruang makan hangat keemasan */}
      <group position={[0, 2.48, 0.22]}>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.48, 8]} />
          <meshBasicMaterial color="#2A2420" />
        </mesh>
        <mesh>
          <coneGeometry args={[0.24, 0.14, 18]} />
          <meshToonMaterial color="#D9A34F" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <sphereGeometry args={[0.078, 14, 12]} />
          <meshBasicMaterial color="#FFF4CE" />
        </mesh>
        <pointLight position={[0, -0.22, 0.25]} intensity={1.75} distance={8.5} color="#FFD48A" />
      </group>
    </group>
  );
};

/**
 * SET 2: DAPUR SEMPIT KONTRAKAN (Shots 4, 5, 7)
 * Dinding keramik krem jadul, kompor gas dua tungku, panci stainless lauk, rak piring,
 * dan meja sempit tempat istri diam-diam makan nasi putih dengan kuah sisa.
 */
export const DapurSempitKontrakanSet3D: React.FC<{
  frame: number;
  showLoneBrothPlate?: boolean;
}> = ({ frame, showLoneBrothPlate = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai ubin dapur sempit */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 6.4]} />
        <meshToonMaterial color="#8E867C" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.85, 0]}>
        <planeGeometry args={[6.4, 6.4]} />
        <meshToonMaterial color="#CFC8BE" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding sempit dapur kontrakan */}
      <ToonBox34 args={[6.4, 2.9, 0.14]} color="#DDD7CB" position={[0, 1.45, -1.55]} castShadow={false} />
      <ToonBox34 args={[0.14, 2.9, 6.4]} color="#D2CCC0" position={[-1.95, 1.45, 0.5]} castShadow={false} />
      <ToonBox34 args={[0.14, 2.9, 6.4]} color="#D2CCC0" position={[1.95, 1.45, 0.5]} castShadow={false} />

      {/* Meja cor keramik dapur memanjang di dinding belakang (z = -1.12) */}
      <ToonBox34 args={[3.7, 0.82, 0.72]} color="#C8C0B2" position={[0, 0.41, -1.12]} outline />
      <ToonBox34 args={[3.74, 0.06, 0.76]} color="#E6E1D8" position={[0, 0.83, -1.12]} />

      {/* Kompor gas dua tungku di kiri-tengah meja dapur */}
      <group position={[-0.68, 0.9, -1.12]}>
        <ToonBox34 args={[0.88, 0.11, 0.48]} color="#353B42" outline />
        {[-0.22, 0.22].map((bx, i) => (
          <mesh key={i} position={[bx, 0.065, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.11, 0.016, 8, 18]} />
            <meshBasicMaterial color="#1D2126" />
          </mesh>
        ))}
        {/* Panci stainless lauk di tungku kanan kompor */}
        <mesh position={[0.22, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.145, 0.18, 20]} />
          <meshToonMaterial color="#C2C8D0" gradientMap={gradientMap} />
        </mesh>
        {/* Wajan gelap di tungku kiri */}
        <mesh position={[-0.22, 0.13, 0]} castShadow>
          <cylinderGeometry args={[0.19, 0.1, 0.1, 20]} />
          <meshToonMaterial color="#2C3036" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Rak bumbu kayu & spatula gantung di dinding atas kompor */}
      <ToonBox34 args={[1.25, 0.05, 0.22]} color="#734E32" map={woodTex} position={[-0.45, 1.56, -1.36]} outline />
      {[-0.82, -0.58, -0.34, -0.1].map((jx, idx) => (
        <mesh key={idx} position={[jx, 1.66, -1.35]}>
          <cylinderGeometry args={[0.045, 0.045, 0.14, 12]} />
          <meshToonMaterial
            color={['#E8D9B5', '#D68942', '#EFE8DA', '#9E4C36'][idx]}
            gradientMap={gradientMap}
          />
        </mesh>
      ))}

      {/* Rak piring sederhana di kanan meja dapur */}
      <group position={[1.18, 0.92, -1.14]}>
        <ToonBox34 args={[0.62, 0.34, 0.36]} color="#5E8A78" outline />
        {[-0.18, -0.06, 0.06, 0.18].map((px, i) => (
          <mesh key={i} position={[px, 0.08, 0]} rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.018, 16]} />
            <meshToonMaterial color="#FAF5EB" gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>

      {/* Bangku kecil kayu + piring nasi kuah sisa di sudut kanan dapur (saat adegan istri makan sendiri!) */}
      <group position={[0.45, 0, -0.25]}>
        <ToonBox34 args={[0.42, 0.05, 0.42]} color="#6E4A2E" map={woodTex} position={[0, 0.42, 0]} outline />
        {[-0.16, 0.16].map((kx) =>
          [-0.16, 0.16].map((kz) => (
            <ToonBox34 key={`${kx}_${kz}`} args={[0.045, 0.42, 0.045]} color="#543722" position={[kx, 0.21, kz]} />
          )),
        )}
      </group>
      {showLoneBrothPlate ? (
        <DinnerPlate34 position={[0.38, 0.87, -0.96]} fullLauk={false} plainBrothOnly frame={frame} />
      ) : null}

      {/* Lampu neon/bohlam tunggal dapur kontrakan */}
      <pointLight position={[0, 2.45, -0.4]} intensity={1.55} distance={7.5} color="#FFE4B0" />
    </group>
  );
};

/**
 * SET 3: MACRO PANCI LAUK KOSONG + 3 PIRING PENUH VS PIRING KE-4 HANYA KUAH SISA (Shot 6 — TWIST!)
 * Kontras visual langsung terbaca dalam 1 detik: 3 piring keluarga penuh lauk lengkap,
 * sendok sayur mengeruk dasar panci stainless yang kosong tinggal sedikit kuah, dan piring ke-4 nasi polos!
 */
export const PanciLaukKosongMacroSet3D: React.FC<{
  frame: number;
  scrapeFrames?: [number, number];
}> = ({ frame, scrapeFrames = [65, 165] }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const scrapeProg = interpolate(frame, [scrapeFrames[0], scrapeFrames[1]], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ladleSweepX = Math.sin(scrapeProg * Math.PI * 2.5) * 0.11;
  const ladleTiltZ = -0.35 + Math.cos(scrapeProg * Math.PI * 2.5) * 0.18;

  return (
    <group>
      {/* Permukaan meja keramik dapur kontrakan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 6]} />
        <meshToonMaterial color="#D6CFC2" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 1.5, -1.8]}>
        <planeGeometry args={[8, 5]} />
        <meshBasicMaterial color="#3A3530" />
      </mesh>

      {/* === 3 PIRING KELUARGA PENUH LAUK (Deretan belakang-kiri & kanan!) === */}
      <DinnerPlate34 position={[-0.44, 0.02, -0.46]} fullLauk frame={frame} />
      <DinnerPlate34 position={[0.02, 0.02, -0.52]} fullLauk frame={frame} />
      <DinnerPlate34 position={[0.48, 0.02, -0.46]} fullLauk frame={frame} />

      {/* === PANCI STAINLESS LAUK KOSONG DI TENGAH (Hero Twist!) === */}
      <group position={[-0.22, 0.02, 0.08]}>
        {/* Dinding luar panci stainless */}
        <mesh position={[0, 0.13, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.29, 0.25, 0.26, 28, 1, true]} />
          <meshToonMaterial color="#C6CCD4" gradientMap={gradientMap} side={THREE.DoubleSide} />
        </mesh>
        {/* Bibir atas panci */}
        <mesh position={[0, 0.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.29, 0.014, 8, 28]} />
          <meshToonMaterial color="#DCE2EA" gradientMap={gradientMap} />
        </mesh>
        {/* Gagang telinga panci kiri & kanan */}
        <mesh position={[-0.31, 0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.055, 0.012, 8, 14, Math.PI]} />
          <meshToonMaterial color="#30353C" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.31, 0.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <torusGeometry args={[0.055, 0.012, 8, 14, Math.PI]} />
          <meshToonMaterial color="#30353C" gradientMap={gradientMap} />
        </mesh>
        {/* Dasar dalam panci logam kosong mengilap + genangan sangat tipis kuah sisa! */}
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.245, 24]} />
          <meshToonMaterial color="#8F97A2" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.02, 0.028, 0.01]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.17, 20]} />
          <meshToonMaterial color="#C9A868" transparent opacity={0.58} gradientMap={gradientMap} />
        </mesh>

        {/* Sendok sayur logam (centong) mengeruk dasar panci yang kosong! */}
        <group position={[ladleSweepX, 0.14, 0.02]} rotation={[0.32, 0.25, ladleTiltZ]}>
          <mesh position={[0, 0.18, 0]} castShadow>
            <cylinderGeometry args={[0.014, 0.016, 0.42, 10]} />
            <meshToonMaterial color="#DCE2EA" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, -0.05, 0.02]} scale={[1.1, 0.55, 1.15]}>
            <sphereGeometry args={[0.068, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshToonMaterial color="#E6ECF2" gradientMap={gradientMap} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>

      {/* === PIRING KE-4 UNTUK ISTRI DI KANAN DEPAN: HANYA NASI PUTIH POLOS + SEDIKIT KUAH SISA === */}
      <DinnerPlate34 position={[0.36, 0.02, 0.24]} fullLauk={false} plainBrothOnly frame={frame} />

      <pointLight position={[0.2, 1.8, 1.2]} intensity={1.65} distance={7.5} color="#FFE4B2" />
    </group>
  );
};
