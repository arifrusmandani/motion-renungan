import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1B2026';

const ToonBox26: React.FC<{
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
        <mesh scale={[1.028, 1.028, 1.028]}>
          <boxGeometry args={args} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

/**
 * Helper: Garis-garis Hujan Deras Diagonal Deterministik
 */
const RainStreaks3D: React.FC<{
  frame: number;
  count?: number;
  spreadX?: number;
  spreadZ?: number;
  centerZ?: number;
}> = ({ frame, count = 48, spreadX = 4.6, spreadZ = 4.2, centerZ = 0 }) => {
  const drops = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (((i * 73.13) % 100) / 100 - 0.5) * spreadX,
        z: centerZ + (((i * 41.77) % 100) / 100 - 0.5) * spreadZ,
        yOff: ((i * 29.3) % 100) / 100,
        speed: 0.085 + (i % 5) * 0.014,
      })),
    [count, spreadX, spreadZ, centerZ],
  );

  return (
    <group>
      {drops.map((d, idx) => {
        const y = 3.6 - (((frame * d.speed + d.yOff * 3.6) % 3.6));
        return (
          <mesh key={idx} position={[d.x, y, d.z]} rotation={[0, 0, -0.14]}>
            <boxGeometry args={[0.008, 0.34, 0.008]} />
            <meshBasicMaterial color="#C8DDF2" transparent opacity={0.44} />
          </mesh>
        );
      })}
    </group>
  );
};

/**
 * Helper: Motor Kurir + Keranjang Paket Belakang Berbungkus Jas Hujan Biru Pelindung
 */
export const MotorKurirPaket3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  headlightOn?: boolean;
  wrapRaincoatOverParcels?: boolean;
}> = ({
  position,
  rotationY = 0,
  headlightOn = false,
  wrapRaincoatOverParcels = true,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Roda Belakang (-Z) & Depan (+Z) */}
      {[
        [0, 0.24, -0.56],
        [0, 0.24, 0.56],
      ].map(([wx, wy, wz], idx) => (
        <group key={idx} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.12, 16]} />
            <meshToonMaterial color="#23282E" gradientMap={gradientMap} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.13, 0.13, 0.13, 12]} />
            <meshToonMaterial color="#8F9BA8" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))}
      {/* Bodi motor kurir gelap & dek kaki */}
      <ToonBox26 args={[0.3, 0.32, 0.96]} color="#2A3442" position={[0, 0.46, -0.08]} outline />
      <ToonBox26 args={[0.28, 0.46, 0.28]} color="#2F3C4E" position={[0, 0.62, 0.44]} rotation={[-0.18, 0, 0]} outline />
      {/* Jok motor */}
      <ToonBox26 args={[0.28, 0.12, 0.56]} color="#1D2228" position={[0, 0.66, -0.14]} outline />
      {/* Setang & spion */}
      <ToonBox26 args={[0.62, 0.055, 0.06]} color="#242C36" position={[0, 0.9, 0.42]} outline />
      <mesh position={[0, 0.84, 0.58]}>
        <boxGeometry args={[0.18, 0.1, 0.04]} />
        <meshBasicMaterial color={headlightOn ? '#FFF3C4' : '#6A7682'} />
      </mesh>
      {headlightOn ? (
        <pointLight position={[0, 0.82, 0.85]} intensity={1.25} distance={4.5} color="#FFE9A8" />
      ) : null}

      {/* Keranjang / Tas Besar Kurir Paket di Jok Belakang */}
      <group position={[0, 0.92, -0.44]}>
        <ToonBox26 args={[0.62, 0.44, 0.48]} color="#3A424D" outline />
        {/* Tumpukan Kardus Paket Cokelat di Dalam Keranjang */}
        <ToonBox26 args={[0.24, 0.2, 0.22]} color="#C89B63" position={[-0.14, 0.26, 0.04]} outline />
        <ToonBox26 args={[0.22, 0.18, 0.2]} color="#D4A970" position={[0.14, 0.25, -0.02]} outline />
        {/* Jas Hujan Biru Cerah milik Kurir diselimutkan di atas tumpukan paket agar tetap kering! */}
        {wrapRaincoatOverParcels ? (
          <group position={[0, 0.32, 0]}>
            <ToonBox26 args={[0.66, 0.14, 0.52]} color="#2A7AC4" outline />
            <ToonBox26 args={[0.64, 0.24, 0.06]} color="#246CB0" position={[0, -0.12, 0.25]} />
            <ToonBox26 args={[0.64, 0.24, 0.06]} color="#246CB0" position={[0, -0.12, -0.25]} />
          </group>
        ) : null}
      </group>
    </group>
  );
};

/**
 * SET 1: TERAS RUMAH HUJAN SORE + PAGAR DEPAN & MEJA PAKET KERING (Shots 1, 2, 3, 4, 5, 10, 11, 12)
 */
export const TerasRumahHujanKurirSet3D: React.FC<{
  frame: number;
  showCourierBike?: boolean;
  showDryParcelOnTable?: boolean;
  eveningMood?: 'rainyStorm' | 'warmReflective';
}> = ({
  frame,
  showCourierBike = true,
  showDryParcelOnTable = false,
  eveningMood = 'rainyStorm',
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Langit sore mendung hujan */}
      <mesh position={[0, 3.2, -5.8]}>
        <planeGeometry args={[20, 10]} />
        <meshBasicMaterial color={eveningMood === 'warmReflective' ? '#364659' : '#3C4D5E'} />
      </mesh>
      {/* Jalan aspal basah di luar pagar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -2.5]} receiveShadow>
        <planeGeometry args={[18, 6.2]} />
        <meshToonMaterial color="#2D3742" gradientMap={gradientMap} />
      </mesh>

      {/* Lantai Teras Rumah Modern Keramik Abu Hangat */}
      <ToonBox26 args={[6.4, 0.16, 4.2]} color="#9FA6AC" position={[0, -0.08, 0.8]} castShadow={false} />
      {/* Dinding depan rumah + pintu kayu hangat */}
      <ToonBox26 args={[6.4, 3.6, 0.2]} color="#D6CEC2" position={[0, 1.8, 2.75]} castShadow={false} />
      <mesh position={[-0.95, 1.15, 2.62]}>
        <boxGeometry args={[1.05, 2.25, 0.08]} />
        <meshToonMaterial map={woodTex} color="#6E4A2E" gradientMap={gradientMap} />
      </mesh>

      {/* Kanopi Teras Melindungi Pelanggan (Kurir di luar kehujanan!) */}
      <ToonBox26 args={[6.6, 0.14, 3.6]} color="#3A4552" position={[0, 3.05, 1.1]} rotation={[-0.08, 0, 0]} />
      <ToonBox26 args={[0.16, 3.05, 0.16]} color="#495461" position={[-2.2, 1.52, -0.55]} outline />
      <ToonBox26 args={[0.16, 3.05, 0.16]} color="#495461" position={[2.2, 1.52, -0.55]} outline />

      {/* Pagar Besi Minimalis di batas teras (Z = -0.75) */}
      <group position={[0, 0, -0.78]}>
        <ToonBox26 args={[2.1, 0.06, 0.06]} color="#2F3842" position={[-1.45, 1.05, 0]} />
        <ToonBox26 args={[2.1, 0.06, 0.06]} color="#2F3842" position={[-1.45, 0.22, 0]} />
        {[-2.3, -1.9, -1.5, -1.1, -0.7].map((gx) => (
          <ToonBox26 key={gx} args={[0.045, 1.05, 0.045]} color="#2F3842" position={[gx, 0.56, 0]} />
        ))}
        <ToonBox26 args={[1.9, 0.06, 0.06]} color="#2F3842" position={[1.55, 1.05, 0]} />
        <ToonBox26 args={[1.9, 0.06, 0.06]} color="#2F3842" position={[1.55, 0.22, 0]} />
        {[0.8, 1.2, 1.6, 2.0, 2.35].map((gx) => (
          <ToonBox26 key={gx} args={[0.045, 1.05, 0.045]} color="#2F3842" position={[gx, 0.56, 0]} />
        ))}
      </group>

      {/* Meja Teras Kayu + Opsional Kardus Paket Kering Sempurna (Shots 10-12!) */}
      <group position={[0.92, 0, 0.92]}>
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.06, 0.58]} />
          <meshToonMaterial map={woodTex} color="#785235" gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.36, -0.22],
          [0.36, -0.22],
          [-0.36, 0.22],
          [0.36, 0.22],
        ].map(([lx, lz], i) => (
          <ToonBox26 key={i} args={[0.05, 0.62, 0.05]} color="#523723" position={[lx, 0.31, lz]} />
        ))}
        {showDryParcelOnTable ? (
          <group position={[0, 0.78, 0]} rotation={[0, -0.18, 0]}>
            {/* Kardus Paket Kering Utuh + Lakban & Stiker Resi Putih */}
            <ToonBox26 args={[0.34, 0.24, 0.26]} color="#CFA269" outline />
            <mesh position={[0, 0.123, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.34, 0.055]} />
              <meshBasicMaterial color="#E6CE9E" />
            </mesh>
            <mesh position={[0.08, 0.124, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.11, 0.08]} />
              <meshBasicMaterial color="#FAF8F4" />
            </mesh>
          </group>
        ) : null}
      </group>

      {/* Motor Kurir terparkir di luar pagar */}
      {showCourierBike ? (
        <MotorKurirPaket3D
          position={[-0.95, -0.06, -1.95]}
          rotationY={1.38}
          headlightOn
          wrapRaincoatOverParcels
        />
      ) : null}

      {/* Hujan deras turun di depan pagar */}
      <RainStreaks3D frame={frame} count={42} spreadX={5.2} spreadZ={3.6} centerZ={-2.2} />

      {/* Lampu teras hangat kontras hujan */}
      <pointLight
        position={[0.1, 2.75, 0.9]}
        intensity={eveningMood === 'warmReflective' ? 1.65 : 1.35}
        distance={8}
        color="#FFE0A6"
      />
    </group>
  );
};

/**
 * SET 2: MACRO LAYAR HP APLIKASI KURIR — Rating Bintang 1 -> Balasan Sopan & Foto Motor Banjir (Shots 6 & 7)
 */
export const LayarHPRatingKurirMacroSet3D: React.FC<{
  frame: number;
  screenMode: 'ratingBintangSatu' | 'balasanFotoBanjir';
}> = ({ frame, screenMode }) => {
  const phoneTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 540;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Background aplikasi bersih
      ctx.fillStyle = '#F7F8FA';
      ctx.fillRect(0, 0, 540, 960);

      // Status bar atas
      ctx.fillStyle = '#1E2733';
      ctx.fillRect(0, 0, 540, 56);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(screenMode === 'ratingBintangSatu' ? '18:18' : '18:28', 28, 36);
      ctx.fillText('LTE  84%', 422, 36);

      if (screenMode === 'ratingBintangSatu') {
        // Header Oranye Aplikasi Belanja
        ctx.fillStyle = '#E65C2E';
        ctx.fillRect(0, 56, 540, 92);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('Beri Nilai Pengiriman', 32, 114);

        // Kartu Info Paket
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(28, 178, 484, 128);
        ctx.strokeStyle = '#E2E6EC';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 178, 484, 128);
        ctx.fillStyle = '#242B35';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Kurir: Hendra (Express)', 54, 228);
        ctx.fillStyle = '#D93B3B';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('Status: Tiba 18:14 (Terlambat 2 jam)', 54, 272);

        // 5 Bintang Rating -> Hanya Bintang 1 Merah Menyala!
        ctx.font = 'bold 78px sans-serif';
        for (let s = 0; s < 5; s++) {
          ctx.fillStyle = s === 0 ? '#E53935' : '#D4D9E0';
          ctx.fillText('★', 48 + s * 92, 412);
        }
        ctx.fillStyle = '#C62828';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1 / 5 — SANGAT BURUK', 270, 466);
        ctx.textAlign = 'left';

        // Kotak Komentar Pedas
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(28, 506, 484, 210);
        ctx.strokeStyle = '#E53935';
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 506, 484, 210);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('Kurir sangat tidak profesional!', 50, 566);
        ctx.fillStyle = '#4A5563';
        ctx.font = '24px sans-serif';
        ctx.fillText('Paket ditunggu dari siang baru', 50, 616);
        ctx.fillText('sampai maghrib. Mengecewakan!', 50, 654);

        // Tombol Merah Kirim Ulasan
        ctx.fillStyle = '#D93B3B';
        ctx.fillRect(28, 760, 484, 84);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KIRIM RATING ★ 1', 270, 813);
        ctx.textAlign = 'left';
      } else {
        // Header Chat Balasan Kurir
        ctx.fillStyle = '#2B5B4C';
        ctx.fillRect(0, 56, 540, 92);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('Pak Hendra • Kurir Paket', 32, 112);

        // Bubble Chat Balasan Sopan Kurir
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(26, 178, 466, 260);
        ctx.strokeStyle = '#CFD8DC';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 178, 466, 260);
        ctx.fillStyle = '#1D252C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('Mohon maaf sebesar-besarnya Pak.', 48, 224);
        ctx.font = '23px sans-serif';
        ctx.fillStyle = '#333F4B';
        ctx.fillText('Tadi motor saya mogok terendam', 48, 266);
        ctx.fillText('banjir di jalan raya... saya dorong', 48, 304);
        ctx.fillText('2 km supaya paket Bapak tetap', 48, 342);
        ctx.fillText('sampai kering hari ini. Maaf ya Pak.', 48, 380);
        ctx.fillStyle = '#7A8894';
        ctx.font = '18px sans-serif';
        ctx.fillText('18:27 ✓✓', 402, 420);

        // Kartu Lampiran Foto Banjir di Bawah Chat!
        ctx.fillStyle = '#1D2936';
        ctx.fillRect(26, 462, 488, 382);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.strokeRect(26, 462, 488, 382);

        // Ilustrasi Foto Motor Kurir Terendam Banjir di dalam chat
        // Langit hujan gelap
        ctx.fillStyle = '#2B3E52';
        ctx.fillRect(32, 468, 476, 185);
        // Genangan banjir cokelat berkilau
        ctx.fillStyle = '#5C4B3B';
        ctx.fillRect(32, 653, 476, 185);
        // Cahaya lampu jalan hangat memantul di air
        ctx.fillStyle = 'rgba(255, 206, 120, 0.35)';
        ctx.fillRect(88, 666, 95, 160);
        ctx.fillStyle = '#FFE08C';
        ctx.beginPath();
        ctx.arc(135, 515, 18, 0, Math.PI * 2);
        ctx.fill();
        // Siluet kurir mendorong motor & jas hujan biru di atas paket
        ctx.fillStyle = '#232B34';
        ctx.fillRect(230, 598, 165, 72); // bodi motor terendam
        ctx.fillStyle = '#2A7AC4';
        ctx.fillRect(232, 552, 86, 52); // jas hujan biru menutupi kardus paket!
        ctx.fillStyle = '#D86828';
        ctx.fillRect(354, 560, 44, 72); // baju kurir oranye basah
        ctx.fillStyle = '#D6A078';
        ctx.beginPath();
        ctx.arc(376, 540, 20, 0, Math.PI * 2); // kepala kurir
        ctx.fill();
        // Garis hujan di foto
        ctx.strokeStyle = 'rgba(215, 235, 255, 0.45)';
        ctx.lineWidth = 2;
        for (let r = 0; r < 24; r++) {
          const rx = 44 + (r * 21) % 452;
          const ry = 480 + (r * 37) % 300;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 8, ry + 26);
          ctx.stroke();
        }
        // Caption foto
        ctx.fillStyle = 'rgba(0,0,0,0.62)';
        ctx.fillRect(32, 788, 476, 50);
        ctx.fillStyle = '#FFE7B0';
        ctx.font = 'bold 21px sans-serif';
        ctx.fillText('📷 Bukti Kendala Banjir • Jl. Raya (2 km)', 48, 821);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [screenMode]);

  const tilt = Math.sin(frame * 0.05) * 0.015;

  return (
    <group>
      {/* Latar ruangan redup */}
      <mesh position={[0, 0, -1.6]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color="#1E252E" />
      </mesh>
      {/* Bodi Smartphone 3D */}
      <group rotation={[0.04, tilt, 0]}>
        <ToonBox26 args={[1.08, 1.92, 0.075]} color="#1D2229" outline />
        <mesh position={[0, 0, 0.042]}>
          <planeGeometry args={[0.98, 1.78]} />
          <meshBasicMaterial map={phoneTex} />
        </mesh>
      </group>
      <pointLight position={[0, 0.1, 1.2]} intensity={1.1} distance={4} color="#DCEEFF" />
    </group>
  );
};

/**
 * SET 3: JALAN BANJIR HUJAN DERAS — FLASHBACK KURIR DORONG MOTOR 2 KM (Shots 8 & 9 + Cover Hero!)
 */
export const JalanBanjirKurirDorongMotorSet3D: React.FC<{
  frame: number;
  motorXFrom?: number;
  motorXTo?: number;
  pushFrames?: [number, number];
}> = ({
  frame,
  motorXFrom = -0.65,
  motorXTo = 0.45,
  pushFrames = [0, 260],
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const t = Math.max(0, Math.min(1, (frame - pushFrames[0]) / Math.max(1, pushFrames[1] - pushFrames[0])));
  const curX = motorXFrom + (motorXTo - motorXFrom) * t;
  const rippleY = 0.24 + Math.sin(frame * 0.16) * 0.012;

  return (
    <group>
      {/* Langit hujan senja gelap (atas gelap bersih — bagus juga untuk cover!) */}
      <mesh position={[0, 3.6, -6.5]}>
        <planeGeometry args={[24, 12]} />
        <meshBasicMaterial color="#1F2C3B" />
      </mesh>

      {/* Deretan ruko pinggir jalan buram di belakang */}
      {[
        [-4.2, 1.8, -4.6, 2.2, 3.6, '#2A3542'],
        [-1.8, 1.6, -4.8, 2.1, 3.2, '#24303D'],
        [0.8, 1.9, -4.7, 2.3, 3.8, '#2C3745'],
        [3.5, 1.7, -4.6, 2.2, 3.4, '#25313E'],
      ].map(([rx, ry, rz, rw, rh, col], idx) => (
        <group key={idx} position={[rx as number, ry as number, rz as number]}>
          <ToonBox26 args={[rw as number, rh as number, 1.4]} color={col as string} castShadow={false} />
          {/* Jendela ruko bercahaya kuning redup */}
          <mesh position={[0, -0.35, 0.72]}>
            <planeGeometry args={[0.9, 0.55]} />
            <meshBasicMaterial color="#E6B96E" />
          </mesh>
        </group>
      ))}

      {/* Tiang Lampu Jalan & Cahaya Amber Hangat Memantul ke Banjir */}
      {[-2.2, 2.2].map((lx, idx) => (
        <group key={idx} position={[lx, 0, -2.5]}>
          <ToonBox26 args={[0.1, 3.9, 0.1]} color="#2F3944" position={[0, 1.95, 0]} />
          <ToonBox26 args={[0.65, 0.08, 0.08]} color="#2F3944" position={[lx < 0 ? 0.3 : -0.3, 3.85, 0]} />
          <mesh position={[lx < 0 ? 0.55 : -0.55, 3.78, 0]}>
            <boxGeometry args={[0.26, 0.08, 0.14]} />
            <meshBasicMaterial color="#FFE29A" />
          </mesh>
          <pointLight
            position={[lx < 0 ? 0.55 : -0.55, 3.45, 0.4]}
            intensity={1.65}
            distance={8.5}
            color="#FFC86E"
          />
        </group>
      ))}

      {/* Dasar Jalan Aspal di Bawah Banjir */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 12]} />
        <meshToonMaterial color="#2C2722" gradientMap={gradientMap} />
      </mesh>

      {/* Permukaan Air Banjir Setinggi Lutut (Y = 0.24) + Riak Pantulan Cahaya */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, rippleY, 0]}>
        <planeGeometry args={[20, 11]} />
        <meshToonMaterial
          color="#5C4D3E"
          gradientMap={gradientMap}
          transparent
          opacity={0.86}
        />
      </mesh>
      {/* Pantulan hangat lampu jalan di atas air banjir */}
      {[-1.7, 1.7].map((gx, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[gx, rippleY + 0.006, -0.4]}>
          <planeGeometry args={[0.75, 4.2]} />
          <meshBasicMaterial color="#FFCC73" transparent opacity={0.18} />
        </mesh>
      ))}

      {/* Motor Kurir Mogok + Kotak Paket Berbungkus Jas Hujan Biru Bergerak Pelan Didorong! */}
      <MotorKurirPaket3D
        position={[curX + 0.42, 0.02, -0.25]}
        rotationY={Math.PI / 2}
        headlightOn
        wrapRaincoatOverParcels
      />

      {/* Riak Air Cipratan Kaki & Roda di Banjir */}
      {[0, 1, 2].map((r) => {
        const p = (frame * 0.05 + r * 0.33) % 1;
        return (
          <mesh
            key={r}
            position={[curX - 0.15, rippleY + 0.012, -0.25]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[0.6 + p * 1.4, 0.6 + p * 1.4, 1]}
          >
            <ringGeometry args={[0.14, 0.18, 18]} />
            <meshBasicMaterial
              color="#D4C7B4"
              transparent
              opacity={(1 - p) * 0.45}
            />
          </mesh>
        );
      })}

      {/* Hujan deras mengguyur jalan banjir */}
      <RainStreaks3D frame={frame} count={58} spreadX={6.2} spreadZ={4.8} centerZ={-0.6} />
    </group>
  );
};
