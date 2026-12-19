import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#161A22';

const ToonBox31: React.FC<{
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

const createDigitalClockTex = (timeText: string, colonVisible: boolean): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0D1014';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#2B323C';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 240);

    const display = colonVisible ? timeText : timeText.replace(':', ' ');
    ctx.fillStyle = '#FF5247';
    ctx.shadowColor = '#FF382C';
    ctx.shadowBlur = 18;
    ctx.font = 'bold 136px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(display, 256, 168);

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#A86E6A';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('AM  •  SELASA', 256, 222);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
};

/**
 * SET 1: KAMAR TIDUR GELAP JAM 2 PAGI (Shots 1, 3, 4, 5, 6, 8, 10)
 * Ranjang kayu dengan selimut hangat, nakas dengan jam digital "02:04",
 * jendela cahaya bulan biru-indigo, serta kursi sudut dengan pendar layar HP di wajah istri.
 * Mode `lampOn` menyalakan lampu nakas hangat keemasan saat momen pelukan & ketenangan akhir!
 */
export const KamarTidurGelapJam2Set3D: React.FC<{
  frame: number;
  lampOn?: boolean;
  phoneGlowOn?: boolean;
}> = ({ frame, lampOn = false, phoneGlowOn = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const clockTexOn = useMemo(() => createDigitalClockTex('02:04', true), []);
  const clockTexOff = useMemo(() => createDigitalClockTex('02:04', false), []);
  const colonBlink = Math.floor(frame / 18) % 2 === 0;

  // Foto pernikahan hangat di dinding belakang ranjang
  const weddingPhotoTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#D9CBB6';
      ctx.fillRect(0, 0, 256, 192);
      ctx.fillStyle = '#C9B69A';
      ctx.fillRect(14, 14, 228, 164);
      // Siluet hangat pasangan pengantin
      ctx.fillStyle = '#4B3E38';
      ctx.beginPath();
      ctx.arc(102, 74, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(80, 98, 44, 76);
      ctx.fillStyle = '#6D545B';
      ctx.beginPath();
      ctx.arc(154, 82, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(134, 104, 40, 70);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const wallColor = lampOn ? '#5B514B' : '#2C3546';
  const floorColor = lampOn ? '#5C483A' : '#292F3B';

  return (
    <group>
      {/* Lantai kamar tidur kayu hangat/malam */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color={floorColor} map={woodTex} gradientMap={gradientMap} />
      </mesh>
      {/* Plafon kamar */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.95, 0]}>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color={lampOn ? '#4D443E' : '#202836'} gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang (z = -2.2), kiri (x = -2.8), kanan (x = 2.8) */}
      <ToonBox31 args={[7.4, 3.0, 0.14]} color={wallColor} position={[0, 1.5, -2.2]} castShadow={false} />
      <ToonBox31 args={[0.14, 3.0, 7.4]} color={wallColor} position={[-2.8, 1.5, 0.6]} castShadow={false} />
      <ToonBox31 args={[0.14, 3.0, 7.4]} color={wallColor} position={[2.8, 1.5, 0.6]} castShadow={false} />

      {/* === RANJANG PASANGAN DI KIRI BELAKANG (x = -1.25, z = -1.15) === */}
      <group position={[-1.25, 0, -1.15]}>
        {/* Dipan & sandaran kepala kayu */}
        <ToonBox31 args={[1.68, 0.96, 0.1]} color="#4E3422" map={woodTex} position={[0, 0.48, -0.92]} outline />
        <ToonBox31 args={[1.68, 0.28, 1.92]} color="#5A3C27" map={woodTex} position={[0, 0.14, 0]} outline />
        {/* Kasur & seprai lembut */}
        <ToonBox31 args={[1.58, 0.22, 1.82]} color="#D6D2CA" position={[0, 0.36, 0]} />
        {/* Selimut tersingkap rapi (sisi istri kosong!) */}
        <ToonBox31 args={[1.6, 0.16, 1.18]} color="#4B6278" position={[0, 0.46, 0.28]} />
        {/* Dua bantal */}
        <ToonBox31 args={[0.56, 0.14, 0.34]} color="#EAE5DC" position={[-0.36, 0.52, -0.64]} />
        <ToonBox31 args={[0.56, 0.14, 0.34]} color="#EAE5DC" position={[0.36, 0.52, -0.64]} />
      </group>

      {/* Bingkai foto pernikahan di dinding atas ranjang */}
      <group position={[-1.25, 1.66, -2.11]}>
        <ToonBox31 args={[0.58, 0.44, 0.04]} color="#4C3322" position={[0, 0, 0]} outline />
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[0.48, 0.35]} />
          <meshBasicMaterial map={weddingPhotoTex} />
        </mesh>
      </group>

      {/* === NAKAS KAYU + JAM DIGITAL "02:04" + LAMPU TIDUR (x = -0.05, z = -1.78) === */}
      <group position={[-0.05, 0, -1.78]}>
        <ToonBox31 args={[0.56, 0.54, 0.44]} color="#5A3C27" map={woodTex} position={[0, 0.27, 0]} outline />
        {/* Jam digital merah menyala 02:04 */}
        <ToonBox31 args={[0.24, 0.11, 0.09]} color="#1B1E24" position={[-0.1, 0.595, 0.08]} />
        <mesh position={[-0.1, 0.595, 0.128]}>
          <planeGeometry args={[0.2, 0.085]} />
          <meshBasicMaterial map={colonBlink ? clockTexOn : clockTexOff} />
        </mesh>
        {/* Lampu tidur meja nakas */}
        <group position={[0.13, 0.54, -0.04]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.045, 0.06, 0.16, 12]} />
            <meshToonMaterial color="#423934" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.085, 0.13, 0.18, 16]} />
            <meshBasicMaterial color={lampOn ? '#FFE6B0' : '#6A625B'} />
          </mesh>
          {lampOn ? (
            <pointLight position={[0, 0.28, 0.25]} intensity={1.9} distance={7.5} color="#FFD28A" />
          ) : null}
        </group>
      </group>

      {/* === JENDELA MALAM BULAN BIRU DI DINDING KANAN (x = 2.71) === */}
      <group position={[2.71, 1.56, -0.55]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[1.46, 1.38]} />
          <meshBasicMaterial color={lampOn ? '#2A3B54' : '#263B59'} />
        </mesh>
        {/* Kusen jendela & tirai malam */}
        <ToonBox31 args={[1.56, 0.07, 0.07]} color="#3F2D20" position={[0, 0.69, 0.03]} />
        <ToonBox31 args={[1.56, 0.07, 0.07]} color="#3F2D20" position={[0, -0.69, 0.03]} />
        <ToonBox31 args={[0.06, 1.4, 0.06]} color="#3F2D20" position={[0, 0, 0.03]} />
        <ToonBox31 args={[0.38, 1.62, 0.05]} color="#485366" position={[-0.64, -0.08, 0.08]} />
        <ToonBox31 args={[0.38, 1.62, 0.05]} color="#485366" position={[0.64, -0.08, 0.08]} />
      </group>

      {/* Cahaya bulan lembut masuk kamar */}
      <mesh position={[1.45, 1.12, -0.55]} rotation={[0, 0, 0.52]}>
        <planeGeometry args={[2.1, 1.15]} />
        <meshBasicMaterial
          color="#9AC0EB"
          transparent
          opacity={lampOn ? 0.05 : 0.11}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* === KURSI KAYU SUDUT KAMAR TEMPAT ISTRI DUDUK MENGETIK HP (x = 1.28, z = -0.82) === */}
      <group position={[1.28, 0, -0.82]} rotation={[0, -0.58, 0]}>
        <ToonBox31 args={[0.56, 0.07, 0.54]} color="#5C3D28" map={woodTex} position={[0, 0.44, 0]} outline />
        <ToonBox31 args={[0.52, 0.08, 0.5]} color="#C8B4A0" position={[0, 0.49, 0]} />
        <ToonBox31 args={[0.56, 0.52, 0.07]} color="#5C3D28" map={woodTex} position={[0, 0.72, -0.24]} outline />
        {[-0.23, 0.23].map((kx) =>
          [-0.22, 0.22].map((kz) => (
            <ToonBox31 key={`${kx}_${kz}`} args={[0.055, 0.44, 0.055]} color="#4A301F" position={[kx, 0.22, kz]} />
          )),
        )}
      </group>

      {/* Pendar cahaya layar HP menyinari wajah istri di sudut kamar yang gelap */}
      {phoneGlowOn ? (
        <pointLight
          position={[0.88, 1.02, -0.32]}
          intensity={0.52 + Math.sin(frame * 0.12) * 0.05}
          distance={3.0}
          color="#CBE2F8"
        />
      ) : null}
    </group>
  );
};

/**
 * SET 2: MACRO JAM DIGITAL NAKAS "02:04" (Shot 2)
 */
export const JamMeja02PagiMacroSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const clockTexOn = useMemo(() => createDigitalClockTex('02:04', true), []);
  const clockTexOff = useMemo(() => createDigitalClockTex('02:04', false), []);
  const colonBlink = Math.floor(frame / 18) % 2 === 0;

  return (
    <group>
      {/* Permukaan meja nakas kayu gelap */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 6]} />
        <meshToonMaterial color="#4D3423" map={woodTex} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 1.2, -1.6]}>
        <planeGeometry args={[8, 5]} />
        <meshBasicMaterial color="#151C28" />
      </mesh>
      {/* Jam digital besar tajam di tengah */}
      <ToonBox31 args={[1.42, 0.68, 0.42]} color="#1D2229" position={[0, 0.34, 0]} outline />
      <mesh position={[0, 0.34, 0.215]}>
        <planeGeometry args={[1.26, 0.56]} />
        <meshBasicMaterial map={colonBlink ? clockTexOn : clockTexOff} />
      </mesh>
      {/* Pendar merah jam digital di atas kayu nakas */}
      <pointLight position={[0, 0.45, 0.48]} intensity={0.95} distance={2.8} color="#FF5C52" />
      {/* Gelas air minum di sebelah kanan jam */}
      <mesh position={[0.98, 0.22, -0.14]}>
        <cylinderGeometry args={[0.14, 0.115, 0.44, 16]} />
        <meshToonMaterial color="#B5D4E8" transparent opacity={0.62} gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};

/**
 * SET 3: MACRO LAYAR HP — CHAT KE KONTAK "MAMA ❤️" YANG TAK PERNAH DIBALAS (Shots 7 & 9)
 * Twist emosional utama: semua pesan tengah malam dikirim ke nomor almarhumah ibunya!
 */
export const LayarHPChatMamaMacroSet3D: React.FC<{
  frame: number;
  highlightBottom?: boolean;
}> = ({ frame, highlightBottom = false }) => {
  const screenTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1520;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#0E161C';
      ctx.fillRect(0, 0, 900, 1520);

      // Wallpaper chat gelap lembut
      ctx.fillStyle = 'rgba(255,255,255,0.022)';
      for (let y = 180; y < 1400; y += 64) {
        for (let x = 40; x < 880; x += 64) {
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Header kontak "Mama ❤️"
      ctx.fillStyle = '#192530';
      ctx.fillRect(0, 0, 900, 174);
      // Avatar lembut berwarna krem-mawar
      ctx.fillStyle = '#9E6A76';
      ctx.beginPath();
      ctx.arc(96, 94, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF5F6';
      ctx.font = 'bold 42px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('M', 96, 109);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText('Mama  ♥', 168, 86);
      ctx.fillStyle = '#E5B869';
      ctx.font = '26px sans-serif';
      ctx.fillText('Terakhir dilihat 14 Okt 2023 (Almarhumah)', 168, 130);

      const drawDatePill = (y: number, label: string) => {
        ctx.fillStyle = '#1D2B36';
        ctx.beginPath();
        ctx.roundRect(275, y, 350, 46, 22);
        ctx.fill();
        ctx.fillStyle = '#9DB2C0';
        ctx.font = 'bold 23px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, 450, y + 31);
        ctx.textAlign = 'left';
      };

      const drawRightBubble = (y: number, lines: string[], timeText: string, highlight = false) => {
        const h = 58 + lines.length * 42;
        const bx = 138;
        const bw = 724;
        ctx.fillStyle = highlight ? '#165246' : '#0E473C';
        ctx.beginPath();
        ctx.roundRect(bx, y, bw, h, 24);
        ctx.fill();
        if (highlight) {
          ctx.strokeStyle = '#F2C97D';
          ctx.lineWidth = 3.5;
          ctx.stroke();
        }
        ctx.fillStyle = '#F4F8F6';
        ctx.font = '31px sans-serif';
        lines.forEach((ln, i) => {
          ctx.fillText(ln, bx + 28, y + 48 + i * 42);
        });
        ctx.fillStyle = '#9EB8B1';
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`${timeText}   ✓`, bx + bw - 26, y + h - 18);
        ctx.textAlign = 'left';
      };

      drawDatePill(208, '18 NOVEMBER 2026');
      drawRightBubble(
        274,
        [
          'Ma, hari ini badan rasanya capek banget.',
          'Pengen cerita sama Mama kayak dulu...',
        ],
        '02.11',
      );

      drawDatePill(466, '3 DESEMBER 2026');
      drawRightBubble(
        532,
        [
          'Ma, tadi aku sempat nangis di dapur,',
          'tapi langsung kuusap sebelum Mas pulang.',
          'Aku nggak mau bikin Mas kepikiran...',
        ],
        '01.54',
      );

      drawDatePill(766, 'HARI INI • 02.03');
      drawRightBubble(
        832,
        [
          'Ma, aku kangen banget sama Mama.',
          'Doain aku selalu kuat ya Ma...',
          'Jangan sampai Mas tahu aku lagi capek,',
          'kasihan dia udah kerja keras buat kami.',
        ],
        '02.03',
        highlightBottom,
      );

      // Banner bawah: nomor tidak aktif
      ctx.fillStyle = '#1F2C38';
      ctx.beginPath();
      ctx.roundRect(62, 1148, 776, 128, 24);
      ctx.fill();
      ctx.fillStyle = '#F2C97D';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓  Pesan tidak pernah terkirim atau dibalas', 450, 1202);
      ctx.fillStyle = '#A3B6C2';
      ctx.font = '24px sans-serif';
      ctx.fillText('Nomor almarhumah Mama tidak aktif sejak 2023', 450, 1244);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [highlightBottom]);

  const glow = 0.94 + Math.sin(frame * 0.08) * 0.03;

  return (
    <group>
      <mesh position={[0, 0, -0.35]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial color="#0D1218" />
      </mesh>
      <ToonBox31 args={[1.52, 2.54, 0.1]} color="#1D2228" position={[0, 0, -0.04]} outline />
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.38, 2.34]} />
        <meshBasicMaterial map={screenTex} opacity={glow} transparent />
      </mesh>
    </group>
  );
};
