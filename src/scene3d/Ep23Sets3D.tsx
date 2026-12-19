import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#181C22';

const ToonBox23: React.FC<{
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
 * SET 1: KAMAR HOTEL LUAR KOTA MALAM HARI (02:14 WIB) — Shot 1, 3, 7, 12
 */
export const KamarHotelMalamSet3D: React.FC<{
  frame: number;
  phoneGlowMode?: 'off' | 'alertRed' | 'cctvGreen';
}> = ({ frame, phoneGlowMode = 'cctvGreen' }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const glowColor =
    phoneGlowMode === 'alertRed'
      ? '#FF6B6B'
      : phoneGlowMode === 'cctvGreen'
        ? '#7CE8A8'
        : '#4A6078';

  const glowIntensity =
    phoneGlowMode === 'off'
      ? 0.25
      : 1.55 + Math.sin(frame * 0.22) * 0.14;

  return (
    <group>
      {/* Dinding kamar hotel modern gelap elegan */}
      <ToonBox23 args={[6.4, 3.6, 0.14]} color="#252B36" position={[0, 1.8, -1.55]} />
      <ToonBox23 args={[0.14, 3.6, 5.2]} color="#202630" position={[-2.65, 1.8, 0.8]} />
      <ToonBox23 args={[0.14, 3.6, 5.2]} color="#202630" position={[2.65, 1.8, 0.8]} />
      {/* Lantai karpet hotel */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.8]} receiveShadow>
        <planeGeometry args={[6.4, 5.6]} />
        <meshToonMaterial color="#1D222C" gradientMap={gradientMap} />
      </mesh>

      {/* Headboard kayu gelap + panel aksen dinding hotel */}
      <ToonBox23 args={[2.4, 1.15, 0.12]} color="#3A2D25" position={[0, 0.92, -1.42]} outline />

      {/* Ranjang Hotel Putih (top permukaan duduk Y = 0.44 pas untuk posture sitChair / sitBedStartled!) */}
      <ToonBox23 args={[2.05, 0.44, 1.95]} color="#D6DCE3" position={[0, 0.22, -0.45]} outline />
      {/* Selimut biru navy terlipat di bagian depan ranjang */}
      <ToonBox23 args={[2.08, 0.09, 1.02]} color="#2E3F54" position={[0, 0.44, 0.04]} />
      {/* Dua bantal hotel empuk */}
      <ToonBox23 args={[0.68, 0.18, 0.36]} color="#E8ECF0" position={[-0.44, 0.52, -1.16]} />
      <ToonBox23 args={[0.68, 0.18, 0.36]} color="#E8ECF0" position={[0.44, 0.52, -1.16]} />

      {/* Nakas Hotel Kiri + Lampu Meja Temaram Hangat */}
      <ToonBox23 args={[0.56, 0.5, 0.46]} color="#3A2E26" position={[-1.38, 0.25, -1.12]} outline />
      <mesh position={[-1.38, 0.58, -1.12]}>
        <cylinderGeometry args={[0.04, 0.055, 0.16, 12]} />
        <meshToonMaterial color="#23252A" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-1.38, 0.78, -1.12]}>
        <cylinderGeometry args={[0.13, 0.17, 0.24, 14]} />
        <meshBasicMaterial color="#F7D59C" />
      </mesh>
      <pointLight
        position={[-1.25, 0.92, -0.95]}
        intensity={1.1}
        distance={5.5}
        decay={1.6}
        color="#FFBE6B"
      />

      {/* Jendela Hotel Kanan Melihat Langit Kota Malam + Tirai Hotel */}
      <ToonBox23 args={[1.38, 1.55, 0.08]} color="#161D28" position={[1.75, 1.65, -1.46]} />
      <mesh position={[1.75, 1.65, -1.41]}>
        <planeGeometry args={[1.22, 1.38]} />
        <meshBasicMaterial color="#0A1220" />
      </mesh>
      {/* Titik-titik lampu kota jauh di luar jendela hotel (menandakan sedang di luar kota!) */}
      {[
        [1.35, 1.25],
        [1.52, 1.38],
        [1.72, 1.22],
        [1.92, 1.44],
        [2.12, 1.3],
        [1.64, 1.52],
        [2.02, 1.18],
      ].map(([lx, ly], idx) => (
        <mesh key={idx} position={[lx, ly, -1.39]}>
          <planeGeometry args={[0.06, 0.06]} />
          <meshBasicMaterial color={idx % 2 === 0 ? '#FFD479' : '#96C9F4'} />
        </mesh>
      ))}
      {/* Tirai hotel sisi kiri & kanan jendela */}
      <ToonBox23 args={[0.24, 1.8, 0.12]} color="#353E4E" position={[1.15, 1.65, -1.38]} />
      <ToonBox23 args={[0.24, 1.8, 0.12]} color="#353E4E" position={[2.35, 1.65, -1.38]} />

      {/* Koper Travel di Sudut Kanan Bawah (menegaskan sedang menginap luar kota!) */}
      <group position={[1.65, 0, -0.55]} rotation={[0, -0.35, 0]}>
        <ToonBox23 args={[0.42, 0.62, 0.24]} color="#2F526E" position={[0, 0.31, 0]} outline />
        <ToonBox23 args={[0.18, 0.18, 0.04]} color="#1F242B" position={[0, 0.7, 0]} />
      </group>

      {/* Cahaya layar HP menerangi wajah Raka di tempat tidur */}
      <pointLight
        position={[0.05, 1.05, 0.58]}
        intensity={glowIntensity}
        distance={4.2}
        decay={1.6}
        color={glowColor}
      />
    </group>
  );
};

export type CctvPhoneMode = 'alertNotif' | 'signalLost';

/**
 * SET 2: MACRO LAYAR SMARTPHONE APLIKASI CCTV (Shot 2 Notifikasi 02:14 & Shot 11 Koneksi Terputus)
 */
export const LayarHPCCTVMacroSet3D: React.FC<{
  frame: number;
  screenMode?: CctvPhoneMode;
}> = ({ frame, screenMode = 'alertNotif' }) => {
  const screenTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      if (screenMode === 'alertNotif') {
        // Lockscreen gelap jam 02:14 + Notifikasi Merah Menyala HomeGuard CCTV
        const grad = ctx.createLinearGradient(0, 0, 0, 960);
        grad.addColorStop(0, '#09101C');
        grad.addColorStop(1, '#121E2D');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 960);

        // Status bar
        ctx.fillStyle = '#9FB2C7';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('02:14', 34, 48);
        ctx.fillText('4G  68%', 395, 48);

        // Jam besar lockscreen
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('02:14', 256, 220);

        ctx.fillStyle = '#9BB0C4';
        ctx.font = '26px sans-serif';
        ctx.fillText('Minggu, 12 Oktober • Luar Kota', 256, 266);

        // Kartu Notifikasi Merah Bahaya CCTV
        ctx.fillStyle = '#2B141A';
        ctx.strokeStyle = '#E84545';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(28, 355, 456, 238, 26);
        ctx.fill();
        ctx.stroke();

        // Badge merah header notif
        ctx.fillStyle = '#E84545';
        ctx.beginPath();
        ctx.roundRect(52, 382, 232, 38, 12);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('● HOMEGUARD CCTV', 66, 408);

        ctx.fillStyle = '#FFB8B8';
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('Baru saja', 460, 408);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('GERAKAN TERDETEKSI!', 54, 470);

        ctx.fillStyle = '#E5DCE0';
        ctx.font = '25px sans-serif';
        ctx.fillText('CAM-02 : Dapur Rumah', 54, 514);
        ctx.fillStyle = '#FF9C9C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('02:14:29 WIB  •  NIGHT VISION', 54, 558);

        // Tombol buka siaran langsung
        ctx.fillStyle = '#248A5A';
        ctx.beginPath();
        ctx.roundRect(56, 650, 400, 74, 37);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BUKA SIARAN LANGSUNG', 256, 696);
      } else {
        // SIGNAL LOST: Static glitch CCTV + kotak peringatan merah KONEKSI TERPUTUS
        ctx.fillStyle = '#0D1311';
        ctx.fillRect(0, 0, 512, 960);

        // Garis static TV/CCTV deterministik
        for (let y = 0; y < 960; y += 6) {
          const v = ((y * 37 + 19) % 48) + 18;
          ctx.fillStyle = `rgb(${v}, ${v + 8}, ${v + 4})`;
          ctx.fillRect(0, y, 512, 3);
        }
        // Blok glitch horizontal
        ctx.fillStyle = 'rgba(130, 195, 160, 0.22)';
        ctx.fillRect(0, 210, 512, 24);
        ctx.fillRect(0, 680, 512, 18);

        // Header kamera
        ctx.fillStyle = '#B4C7BC';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CAM-02 • DAPUR', 36, 68);
        ctx.textAlign = 'right';
        ctx.fillText('02:16:08', 476, 68);

        // Kotak merah KONEKSI TERPUTUS
        ctx.fillStyle = 'rgba(20, 10, 12, 0.92)';
        ctx.strokeStyle = '#E84545';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(42, 368, 428, 206, 20);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FF5252';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('KONEKSI TERPUTUS', 256, 446);

        ctx.fillStyle = '#E0C8C8';
        ctx.font = '24px monospace';
        ctx.fillText('NO SIGNAL • ERROR 504', 256, 496);
        ctx.fillStyle = '#9EAFA5';
        ctx.font = '20px monospace';
        ctx.fillText('AUDIO: TIDAK TERSEDIA', 256, 540);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [screenMode]);

  // Efek getar halus saat notifikasi masuk / glitch saat sinyal terputus
  const shakeX =
    screenMode === 'alertNotif' && frame < 45
      ? Math.sin(frame * 2.4) * 0.014
      : screenMode === 'signalLost' && frame < 30
        ? Math.sin(frame * 3.1) * 0.018
        : 0;

  return (
    <group>
      {/* Latar belakang gelap kamar hotel kabur */}
      <mesh position={[0, 1.1, -2.5]}>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial color="#090E16" />
      </mesh>

      {/* Smartphone tegak di tengah layar (bebas halangan, sangat terbaca!) */}
      <group position={[shakeX, 1.05, 0]} rotation={[-0.04, 0.05, 0]}>
        <ToonBox23 args={[0.74, 1.38, 0.06]} color="#161A20" position={[0, 0, -0.02]} outline />
        <mesh position={[0, 0, 0.014]}>
          <planeGeometry args={[0.67, 1.28]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>
      </group>

      <pointLight
        position={[0, 1.1, 1.2]}
        intensity={1.4}
        distance={5}
        color={screenMode === 'alertNotif' ? '#FF9494' : '#96E6BA'}
      />
    </group>
  );
};

/**
 * SET 3: DAPUR RUMAH SUDUT ATAS CCTV NIGHT-VISION (Shot 4, 5, 6, 8, 9, 10)
 * - Kulkas 2 pintu di sisi kiri-belakang yang bisa membuka & menyalakan cahaya dingin
 * - Tampilan night-vision hijau-kelabu suram autentik
 */
export const DapurCCTVSudutAtasSet3D: React.FC<{
  frame: number;
  fridgeOpenFrames?: [number, number];
  fridgeCloseFrames?: [number, number];
}> = ({ frame, fridgeOpenFrames, fridgeCloseFrames }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Hitung sudut buka pintu kulkas (0 = tertutup rapat, 1.15 rad = terbuka lebar)
  let fridgeAngle = 0;
  if (fridgeOpenFrames) {
    const [oStart, oEnd] = fridgeOpenFrames;
    fridgeAngle = interpolate(frame, [oStart, oEnd], [0, 1.18], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (fridgeCloseFrames && frame >= fridgeCloseFrames[0]) {
    const [cStart, cEnd] = fridgeCloseFrames;
    const closeFactor = interpolate(frame, [cStart, cEnd], [1, 0], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    fridgeAngle *= closeFactor;
  }
  const fridgeLightOn = fridgeAngle > 0.08;

  return (
    <group>
      {/* Dinding & Lantai Keramik Dapur Tinted Night-Vision Hijau-Kelabu */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 7.2]} />
        <meshToonMaterial color="#27332C" gradientMap={gradientMap} />
      </mesh>
      {/* Garis grid keramik lantai dapur tipis */}
      {[-2, -1, 0, 1, 2].map((g) => (
        <React.Fragment key={g}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[g * 0.9, 0.005, 0]}>
            <planeGeometry args={[0.02, 7.0]} />
            <meshBasicMaterial color="#1B2520" />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, g * 0.9]}>
            <planeGeometry args={[7.0, 0.02]} />
            <meshBasicMaterial color="#1B2520" />
          </mesh>
        </React.Fragment>
      ))}

      {/* Dinding belakang & sisi kiri-kanan dapur */}
      <ToonBox23 args={[7.2, 3.6, 0.14]} color="#2E3B34" position={[0, 1.8, -2.25]} />
      <ToonBox23 args={[0.14, 3.6, 7.2]} color="#28352E" position={[-2.65, 1.8, 0.8]} />
      <ToonBox23 args={[0.14, 3.6, 7.2]} color="#28352E" position={[2.65, 1.8, 0.8]} />

      {/* === KULKAS 2 PINTU DI KIRI-BELAKANG (dengan pintu engsel bergerak + cahaya interior dingin!) === */}
      <group position={[-1.45, 0, -1.65]}>
        {/* Bodi utama kulkas */}
        <ToonBox23 args={[0.84, 1.92, 0.72]} color="#7D8C85" position={[0, 0.96, 0]} outline />
        {/* Bagian dalam kulkas yang menyala putih dingin saat pintu dibuka */}
        <mesh position={[0, 0.92, 0.365]}>
          <planeGeometry args={[0.72, 1.12]} />
          <meshBasicMaterial color={fridgeLightOn ? '#E3F8FF' : '#26332D'} />
        </mesh>
        {/* Rak & botol air dingin di dalam kulkas */}
        {fridgeLightOn ? (
          <>
            <mesh position={[0, 0.72, 0.37]}>
              <boxGeometry args={[0.68, 0.03, 0.04]} />
              <meshBasicMaterial color="#A8C4CE" />
            </mesh>
            <mesh position={[0.16, 0.86, 0.375]}>
              <cylinderGeometry args={[0.04, 0.04, 0.22, 10]} />
              <meshBasicMaterial color="#7EC4E8" />
            </mesh>
          </>
        ) : null}
        {/* Pintu kulkas bawah berengsel di sisi kiri (-0.42, 0, +0.36) */}
        <group position={[-0.42, 0.92, 0.36]} rotation={[0, -fridgeAngle, 0]}>
          <ToonBox23 args={[0.82, 1.18, 0.06]} color="#8C9B94" position={[0.41, 0, 0.03]} outline />
          <ToonBox23 args={[0.04, 0.28, 0.04]} color="#47544E" position={[0.74, 0.16, 0.08]} />
        </group>
        {/* Pintu freezer atas */}
        <ToonBox23 args={[0.82, 0.56, 0.06]} color="#8C9B94" position={[0, 1.63, 0.38]} outline />
        {/* Cahaya dingin kulkas memancar ke lantai & wajah sosok Nenek saat terbuka! */}
        {fridgeLightOn ? (
          <pointLight
            position={[0.35, 1.05, 0.95]}
            intensity={2.6 * Math.min(1, fridgeAngle / 0.8)}
            distance={5.5}
            decay={1.4}
            color="#D6F4FF"
          />
        ) : null}
      </group>

      {/* Kitchen Counter / Meja Kompor di Belakang Kanan */}
      <ToonBox23 args={[2.35, 0.86, 0.72]} color="#35443C" position={[0.78, 0.43, -1.72]} outline />
      <ToonBox23 args={[2.42, 0.07, 0.78]} color="#53635B" position={[0.78, 0.89, -1.72]} />
      {/* Kompor 2 tungku & rak piring */}
      <ToonBox23 args={[0.78, 0.08, 0.44]} color="#232B27" position={[0.42, 0.96, -1.72]} />
      <ToonBox23 args={[0.56, 0.24, 0.36]} color="#5D6E65" position={[1.42, 1.04, -1.74]} />

      {/* Jendela Dapur Berteralis Gelap di Dinding Belakang */}
      <ToonBox23 args={[1.25, 0.86, 0.08]} color="#1D2622" position={[0.78, 1.88, -2.18]} />
      <mesh position={[0.78, 1.88, -2.13]}>
        <planeGeometry args={[1.1, 0.72]} />
        <meshBasicMaterial color="#0A1210" />
      </mesh>
      {[-0.3, 0, 0.3].map((tx, i) => (
        <mesh key={i} position={[0.78 + tx, 1.88, -2.11]}>
          <boxGeometry args={[0.025, 0.74, 0.02]} />
          <meshBasicMaterial color="#27332D" />
        </mesh>
      ))}

      {/* Meja Makan Kecil Kayu di Sisi Kanan Tengah */}
      <group position={[1.48, 0, 0.45]}>
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.07, 0.88]} />
          <meshToonMaterial map={woodTex} color="#4A554C" gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.48, -0.35],
          [0.48, -0.35],
          [-0.48, 0.35],
          [0.48, 0.35],
        ].map(([lx, lz], idx) => (
          <ToonBox23 key={idx} args={[0.07, 0.72, 0.07]} color="#353F37" position={[lx, 0.36, lz]} />
        ))}
      </group>

      {/* Cahaya Infrared Night-Vision Dingin dari Sudut Kamera CCTV Atas */}
      <pointLight
        position={[0.4, 2.7, 1.8]}
        intensity={1.75}
        distance={9.5}
        decay={1.4}
        color="#B8E0C8"
      />
    </group>
  );
};
