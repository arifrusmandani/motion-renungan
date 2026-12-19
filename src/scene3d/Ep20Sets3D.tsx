import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#221814';

const ToonBox20: React.FC<{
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
 * Helper: Gelas Es Kopi Susu Kafe Kampus (dengan sedotan & es batu)
 */
const IcedCoffeeCup3D: React.FC<{
  position: [number, number, number];
}> = ({ position }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      {/* Gelas es kopi susu */}
      <mesh position={[0, 0.07, 0]} castShadow>
        <cylinderGeometry args={[0.044, 0.034, 0.14, 14]} />
        <meshToonMaterial color="#C89B6C" gradientMap={gradientMap} />
      </mesh>
      {/* Lapisan susu putih di bawah & tutup bening */}
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.037, 0.034, 0.045, 14]} />
        <meshToonMaterial color="#F2E7D3" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.145, 0]}>
        <cylinderGeometry args={[0.046, 0.046, 0.012, 14]} />
        <meshBasicMaterial color="#EEF4FA" />
      </mesh>
      {/* Sedotan hitam */}
      <mesh position={[0.008, 0.18, 0]} rotation={[0, 0, -0.14]}>
        <cylinderGeometry args={[0.0045, 0.0045, 0.095, 8]} />
        <meshBasicMaterial color="#23262B" />
      </mesh>
    </group>
  );
};

/**
 * Helper: Galon Air Minum 19L Biru Bening
 */
const GallonWater3D: React.FC<{
  position: [number, number, number];
}> = ({ position }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      <mesh position={[0, 0.19, 0]} castShadow>
        <cylinderGeometry args={[0.135, 0.135, 0.36, 18]} />
        <meshToonMaterial color="#5AB5E8" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <torusGeometry args={[0.136, 0.009, 8, 18]} />
        <meshBasicMaterial color="#91D5FA" />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <torusGeometry args={[0.136, 0.009, 8, 18]} />
        <meshBasicMaterial color="#91D5FA" />
      </mesh>
      <mesh position={[0, 0.41, 0]}>
        <cylinderGeometry args={[0.045, 0.095, 0.08, 14]} />
        <meshToonMaterial color="#4FA8DA" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.048, 0.048, 0.032, 14]} />
        <meshBasicMaterial color="#1A5BA3" />
      </mesh>
    </group>
  );
};

/**
 * SET 1: KAFE KAMPUS MODERN HANGAT (Shot 1, 2, 3)
 */
export const KafeKampusHangatSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Papan menu kafe estetik di dinding belakang
  const menuTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#23282D';
      ctx.fillRect(0, 0, 480, 300);
      ctx.strokeStyle = '#C99B5B';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 460, 280);
      ctx.fillStyle = '#F7E6C4';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('KOPI KAMPUS', 124, 68);
      ctx.fillStyle = '#D4B98C';
      ctx.fillRect(60, 88, 360, 3);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '24px sans-serif';
      ctx.fillText('Es Kopi Susu Gula Aren', 48, 142);
      ctx.fillText('Matcha Latte Dingin', 48, 188);
      ctx.fillText('Caramel Macchiato', 48, 234);
      ctx.fillStyle = '#F2C974';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('28K', 382, 142);
      ctx.fillText('32K', 382, 188);
      ctx.fillText('35K', 382, 234);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const lightBreath = 1.65 + Math.sin(frame * 0.05) * 0.08;

  return (
    <group>
      {/* Lantai kayu kafe hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.4, 6.4]} />
        <meshToonMaterial map={woodTex} color="#A37C58" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang krem hangat + aksen bata ekspos lembut */}
      <ToonBox20 args={[7.6, 3.8, 0.18]} color="#E6DAC8" position={[0, 1.9, -1.9]} />
      <ToonBox20 args={[7.62, 0.95, 0.2]} color="#8C5B44" position={[0, 0.48, -1.89]} />

      {/* Papan Menu Kafe di Dinding Belakang */}
      <group position={[-0.25, 1.98, -1.76]}>
        <ToonBox20 args={[1.66, 1.06, 0.06]} color="#4B3423" outline />
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[1.56, 0.96]} />
          <meshBasicMaterial map={menuTexture} />
        </mesh>
      </group>

      {/* Jendela Kaca Kafe Lebar di Kanan Belakang */}
      <group position={[1.95, 1.56, -1.77]}>
        <ToonBox20 args={[1.65, 1.92, 0.08]} color="#2F3338" />
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.48, 1.76]} />
          <meshBasicMaterial color="#FCE8BE" />
        </mesh>
      </group>

      {/* 2 Lampu Gantung Industrial Hangat */}
      {[-0.85, 0.85].map((lx, idx) => (
        <group key={idx} position={[lx, 2.75, 0.05]}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.7, 8]} />
            <meshBasicMaterial color="#25282C" />
          </mesh>
          <mesh>
            <coneGeometry args={[0.18, 0.14, 16]} />
            <meshToonMaterial color="#2C3036" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, -0.06, 0]}>
            <sphereGeometry args={[0.068, 12, 10]} />
            <meshBasicMaterial color="#FFF0BF" />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.5, 0.4]} intensity={lightBreath} distance={8} color="#FFE2AE" />

      {/* Meja Kafe Kayu di Tengah (top di Y = 0.72) */}
      <group position={[0, 0, 0.05]}>
        <mesh position={[0, 0.69, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.06, 0.85]} />
          <meshToonMaterial map={woodTex} color="#7D5434" gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.52, -0.34],
          [0.52, -0.34],
          [-0.52, 0.34],
          [0.52, 0.34],
        ].map(([lx, lz], i) => (
          <ToonBox20 key={i} args={[0.06, 0.68, 0.06]} color="#2B2F36" position={[lx, 0.34, lz]} />
        ))}
        {/* Dua Gelas Es Kopi Susu di Atas Meja */}
        <IcedCoffeeCup3D position={[-0.36, 0.72, 0.08]} />
        <IcedCoffeeCup3D position={[0.34, 0.72, -0.06]} />
      </group>

      {/* 3 Kursi Kafe (Kiri, Kanan, dan 1 Kursi Tengah-Belakang yang Kosong!) */}
      {[
        [-0.86, 0.05, Math.PI / 2],
        [0.86, 0.05, -Math.PI / 2],
        [0.0, -0.68, 0],
      ].map(([cx, cz, ry], idx) => (
        <group key={idx} position={[cx, 0, cz]} rotation={[0, ry, 0]}>
          <ToonBox20 args={[0.46, 0.05, 0.46]} color="#6E492D" position={[0, 0.44, 0]} outline />
          <ToonBox20 args={[0.46, 0.48, 0.05]} color="#614027" position={[0, 0.7, -0.21]} outline />
          {[
            [-0.19, -0.19],
            [0.19, -0.19],
            [-0.19, 0.19],
            [0.19, 0.19],
          ].map(([lx, lz], i) => (
            <ToonBox20 key={i} args={[0.045, 0.44, 0.045]} color="#282C32" position={[lx, 0.22, lz]} />
          ))}
        </group>
      ))}
    </group>
  );
};

/**
 * SET 2: TERAS MINIMARKET SORE HUJAN + RAK GALON BIRU (Shot 4, 5, 6, 7, 9, 10, 11, 12)
 */
export const MinimarketGalonHujanSet3D: React.FC<{
  frame: number;
  rainIntensity?: number;
  showBackpackOnBench?: boolean;
  showGorenganBag?: boolean;
}> = ({
  frame,
  rainIntensity = 1.0,
  showBackpackOnBench = true,
  showGorenganBag = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Rintik hujan deterministik di depan kanopi minimarket
  const rainDrops = useMemo(() => {
    const arr: Array<{ x: number; z: number; phase: number; speed: number }> = [];
    for (let i = 0; i < 38; i++) {
      arr.push({
        x: -2.4 + ((i * 37) % 100) * 0.048,
        z: 0.75 + ((i * 61) % 100) * 0.022,
        phase: ((i * 29) % 100) / 100,
        speed: 0.08 + (i % 4) * 0.015,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {/* Latar langit sore hujan / reda */}
      <mesh position={[0, 3.2, -5.5]}>
        <planeGeometry args={[18, 10]} />
        <meshBasicMaterial color={rainIntensity > 0.4 ? '#36495C' : '#D99E6A'} />
      </mesh>

      {/* Parkiran aspal basah depan minimarket */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 1.8]} receiveShadow>
        <planeGeometry args={[14, 5.2]} />
        <meshToonMaterial color="#272F38" gradientMap={gradientMap} />
      </mesh>
      {/* Lantai teras keramik putih terang minimarket */}
      <ToonBox20
        args={[7.4, 0.14, 2.7]}
        color="#D8DFE5"
        position={[0, -0.05, -0.55]}
        castShadow={false}
      />

      {/* Dinding kaca depan minimarket & interior terang */}
      <ToonBox20 args={[7.4, 3.6, 0.22]} color="#EDF2F6" position={[0, 1.8, -1.85]} />
      {/* Kaca etalase & pintu geser kaca otomatis */}
      <group position={[0.15, 1.32, -1.72]}>
        <ToonBox20 args={[4.8, 2.38, 0.06]} color="#3A4754" />
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[4.58, 2.2]} />
          <meshBasicMaterial color="#FFF6E2" />
        </mesh>
        {/* Siluet rak snack warna-warni di dalam minimarket */}
        {[-1.4, -0.2, 1.1].map((rx, idx) => (
          <mesh key={idx} position={[rx, -0.25, 0.042]}>
            <planeGeometry args={[0.92, 1.1]} />
            <meshBasicMaterial color={idx === 0 ? '#E8D2A6' : idx === 1 ? '#D4E4F2' : '#F2D0C8'} />
          </mesh>
        ))}
        {/* Garis pintu kaca tengah */}
        <ToonBox20 args={[0.05, 2.22, 0.03]} color="#4B5B6B" position={[0, 0, 0.048]} />
      </group>

      {/* Kanopi Teras Minimarket dengan Strip Merah-Biru-Kuning Ikonik! */}
      <ToonBox20 args={[7.6, 0.36, 2.95]} color="#F2F5F8" position={[0, 3.06, -0.42]} />
      <mesh position={[0, 3.16, 1.06]}>
        <planeGeometry args={[7.56, 0.11]} />
        <meshBasicMaterial color="#D62828" />
      </mesh>
      <mesh position={[0, 3.05, 1.06]}>
        <planeGeometry args={[7.56, 0.09]} />
        <meshBasicMaterial color="#1D4E89" />
      </mesh>
      <mesh position={[0, 2.95, 1.06]}>
        <planeGeometry args={[7.56, 0.08]} />
        <meshBasicMaterial color="#F2C12E" />
      </mesh>

      {/* Lampu Neon Teras Minimarket */}
      <pointLight position={[0, 2.75, 0.1]} intensity={2.1} distance={8.5} color="#FFF8EA" />

      {/* === RAK BESI GALON AIR BIRU DI KIRI TERAS === */}
      <group position={[-1.18, 0, -0.82]}>
        <ToonBox20 args={[1.18, 0.05, 0.56]} color="#3B4450" position={[0, 0.04, 0]} />
        <ToonBox20 args={[1.18, 0.05, 0.56]} color="#3B4450" position={[0, 0.62, 0]} />
        {[
          [-0.55, -0.24],
          [0.55, -0.24],
          [-0.55, 0.24],
          [0.55, 0.24],
        ].map(([rx, rz], idx) => (
          <ToonBox20 key={idx} args={[0.045, 1.15, 0.045]} color="#2E353F" position={[rx, 0.58, rz]} />
        ))}
        {/* 3 Galon Biru 19L tersusun rapi di rak */}
        <GallonWater3D position={[-0.34, 0.065, 0]} />
        <GallonWater3D position={[0.02, 0.065, 0]} />
        <GallonWater3D position={[0.36, 0.065, 0]} />
        <GallonWater3D position={[-0.32, 0.645, 0]} />
        <GallonWater3D position={[0.06, 0.645, 0]} />
      </group>

      {/* === BANGKU TERAS MINIMARKET (top duduk di Y = 0.44 untuk Shot 12!) === */}
      <group position={[0.68, 0, -0.62]}>
        <ToonBox20 args={[1.82, 0.07, 0.56]} color="#8C623D" position={[0, 0.405, 0]} outline />
        <ToonBox20 args={[0.08, 0.4, 0.48]} color="#323842" position={[-0.78, 0.2, 0]} />
        <ToonBox20 args={[0.08, 0.4, 0.48]} color="#323842" position={[0.78, 0.2, 0]} />

        {/* Tas Ransel Kampus Raka Terbuka Sedikit di Ujung Bangku (memperlihatkan plastik obat putih!) */}
        {showBackpackOnBench ? (
          <group position={[0.56, 0.44, 0.02]} rotation={[0, -0.28, 0]}>
            <ToonBox20 args={[0.3, 0.34, 0.16]} color="#263345" position={[0, 0.17, 0]} outline />
            {/* Plastik obat putih menyembul dari ritsleting tas */}
            <ToonBox20 args={[0.14, 0.11, 0.07]} color="#F5F9FC" position={[0.02, 0.33, 0.02]} />
            <mesh position={[0.02, 0.34, 0.058]}>
              <planeGeometry args={[0.09, 0.035]} />
              <meshBasicMaterial color="#2E75B8" />
            </mesh>
          </group>
        ) : null}

        {/* Kantong Kertas Gorengan Hangat di Bangku (Shot 12 Penutup Hangat!) */}
        {showGorenganBag ? (
          <group position={[0.05, 0.44, 0.14]}>
            <ToonBox20 args={[0.18, 0.2, 0.12]} color="#D6A974" position={[0, 0.1, 0]} outline />
            {/* Gorengan keemasan menyembul dari kantong kertas */}
            <mesh position={[-0.03, 0.2, 0]}>
              <sphereGeometry args={[0.045, 10, 8]} />
              <meshToonMaterial color="#C87E2A" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0.04, 0.21, 0.01]}>
              <sphereGeometry args={[0.042, 10, 8]} />
              <meshToonMaterial color="#D48B32" gradientMap={gradientMap} />
            </mesh>
          </group>
        ) : null}
      </group>

      {/* Tirai Rintik Hujan di Depan Kanopi */}
      {rainIntensity > 0.05 ? (
        <group>
          {rainDrops.map((d, idx) => {
            const p = (frame * d.speed + d.phase) % 1;
            return (
              <mesh key={idx} position={[d.x - p * 0.24, 3.0 - p * 3.05, d.z]} rotation={[0, 0, -0.1]}>
                <boxGeometry args={[0.009, 0.28, 0.009]} />
                <meshBasicMaterial color="#D4EAFC" transparent opacity={0.44 * rainIntensity} />
              </mesh>
            );
          })}
        </group>
      ) : null}
    </group>
  );
};

/**
 * SET 3: MACRO ISI RANSEL KAMPUS RAKA — PLASTIK "OBAT IBU" & UANG PAS RP 7.000 (Shot 8 Twist Ikonik!)
 */
export const IsiTasObatMacroSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Label Plastik Apotek "OBAT IBU — 3x1 SEHARI"
  const medLabelTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 380;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#F7FBFF';
      ctx.fillRect(0, 0, 480, 380);
      ctx.strokeStyle = '#3B78B5';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 460, 360);

      // Header biru apotek
      ctx.fillStyle = '#2466A8';
      ctx.fillRect(10, 10, 460, 84);
      // Palang hijau apotek
      ctx.fillStyle = '#5FE08A';
      ctx.fillRect(36, 40, 36, 12);
      ctx.fillRect(48, 28, 12, 36);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('APOTEK SEHAT', 92, 62);

      // Isi label resep OBAT IBU
      ctx.fillStyle = '#1B2838';
      ctx.font = 'bold 46px sans-serif';
      ctx.fillText('OBAT IBU', 112, 168);

      ctx.strokeStyle = '#C4D7E8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(42, 192);
      ctx.lineTo(438, 192);
      ctx.stroke();

      ctx.fillStyle = '#2B3E52';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('Aturan Pakai: 3 x 1 Sehari', 64, 242);
      ctx.font = '24px sans-serif';
      ctx.fillStyle = '#4B6175';
      ctx.fillText('Sesudah Makan • Habiskan', 86, 286);

      // Garis strip kapsul di bagian bawah transparan
      ctx.fillStyle = '#D9E8F5';
      ctx.fillRect(42, 314, 396, 36);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#E86A58' : '#F4C553';
        ctx.beginPath();
        ctx.arc(82 + i * 62, 332, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Lipatan Uang Rp 5.000 & Rp 2.000 pas untuk ongkos pulang
  const money5kTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 170;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#C89B5E';
      ctx.fillRect(0, 0, 320, 170);
      ctx.strokeStyle = '#7D5A2D';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, 304, 154);
      ctx.fillStyle = '#4B3215';
      ctx.font = 'bold 44px sans-serif';
      ctx.fillText('Rp 5.000', 58, 102);
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('LIMA RIBU RUPIAH', 68, 138);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const money2kTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 170;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#9BA8A2';
      ctx.fillRect(0, 0, 320, 170);
      ctx.strokeStyle = '#56645E';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, 304, 154);
      ctx.fillStyle = '#2B3632';
      ctx.font = 'bold 44px sans-serif';
      ctx.fillText('Rp 2.000', 58, 102);
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('DUA RIBU RUPIAH', 74, 138);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const subtleShift = Math.sin(frame * 0.05) * 0.004;

  return (
    <group>
      {/* Permukaan bangku kayu teras minimarket di bawah */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[4.8, 4.8]} />
        <meshToonMaterial color="#7B5636" gradientMap={gradientMap} />
      </mesh>

      {/* Bodi Ransel Kampus Gelap Terbuka Lebar di Atas Bangku */}
      <group position={[0, 0.02, 0]} rotation={[0, subtleShift, 0]}>
        {/* Kantong dalam ransel biru-abu gelap */}
        <ToonBox20 args={[0.92, 0.16, 0.72]} color="#1D2736" position={[0, 0.08, 0]} outline />
        {/* Bingkai bibir ritsleting terbuka */}
        <ToonBox20 args={[0.96, 0.05, 0.08]} color="#2A384D" position={[0, 0.17, -0.34]} />
        <ToonBox20 args={[0.96, 0.05, 0.08]} color="#2A384D" position={[0, 0.17, 0.34]} />
        <ToonBox20 args={[0.08, 0.05, 0.72]} color="#2A384D" position={[-0.45, 0.17, 0]} />
        <ToonBox20 args={[0.08, 0.05, 0.72]} color="#2A384D" position={[0.45, 0.17, 0]} />

        {/* Buku Catatan Kuliah di Sisi Kiri-Belakang Tas */}
        <ToonBox20 args={[0.36, 0.04, 0.48]} color="#3F5C7A" position={[-0.22, 0.18, -0.04]} rotation={[0, 0.12, 0]} outline />

        {/* PLASTIK OBAT APOTEK "OBAT IBU — 3x1 SEHARI" (Fokus Utama Kiri-Tengah!) */}
        <group position={[-0.08, 0.23, 0.02]} rotation={[-Math.PI / 2 + 0.12, 0, 0.08]}>
          <ToonBox20 args={[0.46, 0.36, 0.035]} color="#F2F8FC" outline />
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[0.43, 0.33]} />
            <meshBasicMaterial map={medLabelTex} />
          </mesh>
        </group>

        {/* UANG PAS RP 5.000 + RP 2.000 DILIPAT RAPI (Sisi Kanan-Depan Tas!) */}
        <group position={[0.21, 0.22, 0.14]} rotation={[-Math.PI / 2 + 0.08, 0, -0.18]}>
          <ToonBox20 args={[0.28, 0.15, 0.012]} color="#C89B5E" />
          <mesh position={[0, 0, 0.008]}>
            <planeGeometry args={[0.27, 0.14]} />
            <meshBasicMaterial map={money5kTex} />
          </mesh>
        </group>
        <group position={[0.25, 0.24, 0.22]} rotation={[-Math.PI / 2 + 0.08, 0, -0.06]}>
          <ToonBox20 args={[0.28, 0.15, 0.012]} color="#9BA8A2" />
          <mesh position={[0, 0, 0.008]}>
            <planeGeometry args={[0.27, 0.14]} />
            <meshBasicMaterial map={money2kTex} />
          </mesh>
        </group>
      </group>

      {/* Cahaya teras minimarket menerangi isi tas */}
      <pointLight position={[0.1, 1.35, 0.55]} intensity={2.2} distance={5} color="#FFF8EC" />
    </group>
  );
};
