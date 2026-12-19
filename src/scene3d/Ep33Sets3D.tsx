import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1F1814';

const ToonBox33: React.FC<{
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

const createCalendar2004Tex = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#FAF3E2';
    ctx.fillRect(0, 0, 256, 340);
    ctx.fillStyle = '#B84232';
    ctx.fillRect(0, 0, 256, 84);
    ctx.fillStyle = '#FFF9EE';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AGUSTUS', 128, 42);
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('2004', 128, 72);
    ctx.fillStyle = '#3A2E26';
    ctx.font = 'bold 20px monospace';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 7; c++) {
        const day = r * 7 + c + 1;
        if (day <= 31) {
          ctx.fillStyle = c === 0 ? '#B84232' : '#3A2E26';
          ctx.fillText(String(day), 28 + c * 33, 126 + r * 40);
        }
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

const createIbuNotebookPageTex = (highlightAmount: number): THREE.CanvasTexture => {
  const w = 960;
  const h = 1360;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Kertas buku tulis jadul menguning hangat
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#F5E8C8');
    bgGrad.addColorStop(0.55, '#F0DFBA');
    bgGrad.addColorStop(1, '#E6D0A3');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Bayangan lipatan jilid buku di sisi kiri
    const spineGrad = ctx.createLinearGradient(0, 0, 74, 0);
    spineGrad.addColorStop(0, 'rgba(65, 42, 22, 0.34)');
    spineGrad.addColorStop(1, 'rgba(65, 42, 22, 0)');
    ctx.fillStyle = spineGrad;
    ctx.fillRect(0, 0, 74, h);

    // Garis-garis biru buku tulis klasik
    ctx.strokeStyle = 'rgba(72, 118, 168, 0.34)';
    ctx.lineWidth = 2.5;
    for (let y = 160; y <= 1280; y += 54) {
      ctx.beginPath();
      ctx.moveTo(42, y);
      ctx.lineTo(w - 36, y);
      ctx.stroke();
    }

    // Garis margin merah vertikal kiri
    ctx.strokeStyle = 'rgba(186, 78, 72, 0.48)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(112, 54);
    ctx.lineTo(112, h - 54);
    ctx.stroke();

    // Header tanggal tulisan tangan rapi Ibu (tinta pulpen biru tua!)
    ctx.fillStyle = '#1D3354';
    ctx.font = 'italic bold 44px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('14 Agustus 2004', 138, 134);

    ctx.strokeStyle = '#1D3354';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(138, 146);
    ctx.lineTo(485, 146);
    ctx.stroke();

    // Paragraf 1: Catatan harian Ibu
    ctx.fillStyle = '#1F3659';
    ctx.font = 'italic 38px Georgia, serif';
    const lines1 = [
      'Catatan Belajar Anakku,',
      '',
      'Hari ini Dimas masih malas',
      'buka buku pelajarannya.',
      'Tapi waktu Ibu pura-pura tidak',
      'bisa baca surat dan label obat,',
      'dia langsung semangat mengeja',
      'dengan suara lantang & bangga.',
    ];
    lines1.forEach((ln, idx) => {
      ctx.fillText(ln, 138, 256 + idx * 54);
    });

    // Sorotan cahaya emas lembut pada kalimat inti twist!
    if (highlightAmount > 0.02) {
      ctx.fillStyle = `rgba(255, 212, 102, ${0.34 * highlightAmount})`;
      ctx.beginPath();
      ctx.roundRect(122, 742, w - 168, 294, 18);
      ctx.fill();
      ctx.strokeStyle = `rgba(196, 132, 34, ${0.65 * highlightAmount})`;
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // Kalimat Inti Twist Ibu (tebal & jelas 100% terbaca di HP!)
    ctx.fillStyle = '#132542';
    ctx.font = 'italic bold 44px Georgia, serif';
    const twistLines = [
      '"Biar Ibu saja yang',
      ' pura-pura tidak bisa...',
      ' asal anak Ibu tiap hari',
      ' mau berlatih membaca."',
    ];
    twistLines.forEach((ln, idx) => {
      ctx.fillText(ln, 144, 814 + idx * 62);
    });

    // Tanda tangan lembut Ibu di kanan bawah
    ctx.fillStyle = '#2A4163';
    ctx.font = 'italic bold 40px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('— Ibu ♥', w - 82, 1138);

    // Vignette kertas tua halus di sudut
    const vGrad = ctx.createRadialGradient(w / 2, h / 2, 360, w / 2, h / 2, 820);
    vGrad.addColorStop(0, 'rgba(0,0,0,0)');
    vGrad.addColorStop(1, 'rgba(110, 74, 34, 0.22)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * SET 1: MEJA BELAJAR ANAK SD TAHUN 2000-AN (Shots 1, 2, 3, 4 — Flashback 2004!)
 * Dinding krem-mint jadul, kalender Agustus 2004, meja belajar kayu + buku tulis,
 * surat undangan & kotak obat, serta jendela kayu bermandikan cahaya sore keemasan.
 */
export const MejaBelajarSD2000anSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const calTex = useMemo(() => createCalendar2004Tex(), []);
  const dustPhase = frame * 0.025;

  return (
    <group>
      {/* Lantai ubin krem-cokelat rumah tahun 2000-an */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color="#AE8E6C" map={woodTex} gradientMap={gradientMap} />
      </mesh>
      {/* Plafon ruang belajar */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.95, 0]}>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color="#D9DFD2" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding krem-mint khas rumah Indonesia 2000-an */}
      <ToonBox33 args={[7.4, 3.0, 0.14]} color="#D6DEC8" position={[0, 1.5, -2.1]} castShadow={false} />
      <ToonBox33 args={[0.14, 3.0, 7.4]} color="#CCD6BE" position={[-2.55, 1.5, 0.6]} castShadow={false} />
      <ToonBox33 args={[0.14, 3.0, 7.4]} color="#CCD6BE" position={[2.65, 1.5, 0.6]} castShadow={false} />

      {/* Jendela nako kayu di dinding kiri (x = -2.47) bermandikan sinar emas sore */}
      <group position={[-2.47, 1.62, -0.55]} rotation={[0, Math.PI / 2, 0]}>
        <ToonBox33 args={[1.38, 1.24, 0.08]} color="#68452C" map={woodTex} outline />
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[1.24, 1.08]} />
          <meshBasicMaterial color="#FFE3A8" />
        </mesh>
        {[-0.36, -0.12, 0.12, 0.36].map((ly, i) => (
          <ToonBox33 key={i} args={[1.26, 0.035, 0.05]} color="#5C3D26" position={[0, ly, 0.055]} />
        ))}
      </group>
      {/* Berkas cahaya sore keemasan masuk ke meja belajar */}
      <mesh position={[-1.15, 1.15, -0.52]} rotation={[0, 0, -0.58]}>
        <planeGeometry args={[2.6, 1.25]} />
        <meshBasicMaterial
          color="#FFE1A0"
          transparent
          opacity={0.13 + Math.sin(dustPhase) * 0.02}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Kalender dinding "AGUSTUS 2004" di dinding belakang kiri */}
      <group position={[-1.25, 1.84, -2.0]}>
        <ToonBox33 args={[0.52, 0.68, 0.02]} color="#FAF3E2" outline />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.48, 0.64]} />
          <meshBasicMaterial map={calTex} />
        </mesh>
      </group>

      {/* Papan jadwal pelajaran / poster edukasi anak SD di dinding kanan */}
      <group position={[1.15, 1.82, -2.0]}>
        <ToonBox33 args={[0.66, 0.5, 0.025]} color="#5C3E28" outline />
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[0.58, 0.42]} />
          <meshBasicMaterial color="#F2E7CF" />
        </mesh>
        <mesh position={[0, 0.12, 0.022]}>
          <planeGeometry args={[0.48, 0.07]} />
          <meshBasicMaterial color="#4D7E68" />
        </mesh>
      </group>

      {/* === MEJA BELAJAR KAYU KLASIK TAHUN 2000-AN (x = -0.1, z = -0.78) === */}
      <group position={[-0.1, 0, -0.78]}>
        {/* Daun meja kayu */}
        <ToonBox33 args={[1.65, 0.08, 0.86]} color="#7D5334" map={woodTex} position={[0, 0.72, 0]} outline />
        {/* Laci kanan meja belajar */}
        <ToonBox33 args={[0.48, 0.52, 0.72]} color="#6E482C" map={woodTex} position={[0.52, 0.42, -0.02]} outline />
        <ToonBox33 args={[0.4, 0.18, 0.04]} color="#885D3B" position={[0.52, 0.54, 0.35]} />
        <ToonBox33 args={[0.4, 0.18, 0.04]} color="#885D3B" position={[0.52, 0.3, 0.35]} />
        {/* Kaki kiri meja */}
        <ToonBox33 args={[0.08, 0.7, 0.74]} color="#644128" map={woodTex} position={[-0.74, 0.35, 0]} outline />

        {/* Tumpukan buku tulis sekolah di sudut kiri meja */}
        <ToonBox33 args={[0.26, 0.04, 0.34]} color="#4B729E" position={[-0.58, 0.78, -0.15]} rotation={[0, 0.12, 0]} outline />
        <ToonBox33 args={[0.25, 0.04, 0.33]} color="#D68C45" position={[-0.57, 0.82, -0.14]} rotation={[0, -0.08, 0]} outline />
        <ToonBox33 args={[0.24, 0.035, 0.32]} color="#5C8D68" position={[-0.58, 0.86, -0.15]} rotation={[0, 0.06, 0]} outline />

        {/* Lampu belajar meja klasik di belakang kiri */}
        <group position={[-0.64, 0.76, -0.32]}>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.09, 0.11, 0.05, 14]} />
            <meshToonMaterial color="#3B6E5B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.2, 0.02]} rotation={[0.18, 0, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.34, 8]} />
            <meshToonMaterial color="#C8B488" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.04, 0.36, 0.08]} rotation={[0.35, 0, -0.42]}>
            <coneGeometry args={[0.11, 0.14, 14]} />
            <meshToonMaterial color="#3B6E5B" gradientMap={gradientMap} />
          </mesh>
        </group>

        {/* Buku tulis terbuka + kotak obat & botol sirup jadul di tengah meja! */}
        <group position={[-0.12, 0.77, 0.12]}>
          <ToonBox33 args={[0.42, 0.018, 0.28]} color="#FAF2DE" rotation={[0, 0.06, 0]} outline />
          <mesh position={[0, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0.06]}>
            <planeGeometry args={[0.015, 0.27]} />
            <meshBasicMaterial color="#9E8B6C" />
          </mesh>
        </group>
        {/* Kotak obat putih-merah + botol obat cokelat di kanan tengah meja */}
        <group position={[0.26, 0.76, 0.06]}>
          <ToonBox33 args={[0.14, 0.16, 0.09]} color="#FAF7F0" position={[0, 0.08, 0]} rotation={[0, -0.24, 0]} outline />
          <mesh position={[0, 0.11, 0.048]} rotation={[0, -0.24, 0]}>
            <planeGeometry args={[0.1, 0.045]} />
            <meshBasicMaterial color="#C83E34" />
          </mesh>
          {/* Botol obat sirup cokelat kecil */}
          <mesh position={[0.14, 0.075, -0.02]} castShadow>
            <cylinderGeometry args={[0.036, 0.036, 0.15, 12]} />
            <meshToonMaterial color="#683C1E" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.14, 0.16, -0.02]}>
            <cylinderGeometry args={[0.022, 0.024, 0.032, 10]} />
            <meshToonMaterial color="#EFEAE0" gradientMap={gradientMap} />
          </mesh>
        </group>
        {/* Surat undangan krem terlipat + pensil kuning */}
        <ToonBox33 args={[0.22, 0.012, 0.15]} color="#F5E5C4" position={[0.38, 0.77, 0.22]} rotation={[0, 0.28, 0]} outline />
        <mesh position={[-0.32, 0.775, 0.22]} rotation={[0, 0.4, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.18, 8]} />
          <meshToonMaterial color="#E2B03C" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Kursi kayu anak SD di depan meja belajar (x = -0.32, z = -0.14) */}
      <group position={[-0.32, 0, -0.14]} rotation={[0, 0.18, 0]}>
        <ToonBox33 args={[0.44, 0.055, 0.42]} color="#744E31" map={woodTex} position={[0, 0.4, 0]} outline />
        <ToonBox33 args={[0.44, 0.44, 0.055]} color="#744E31" map={woodTex} position={[0, 0.66, -0.19]} outline />
        {[-0.18, 0.18].map((kx) =>
          [-0.17, 0.17].map((kz) => (
            <ToonBox33 key={`${kx}_${kz}`} args={[0.045, 0.4, 0.045]} color="#5C3D26" position={[kx, 0.2, kz]} />
          )),
        )}
      </group>

      {/* Kursi kayu Ibu Muda duduk hangat tepat di sebelah kanan anak (x = 0.56, z = 0.08) */}
      <group position={[0.56, 0, 0.08]} rotation={[0, -0.62, 0]}>
        <ToonBox33 args={[0.48, 0.06, 0.46]} color="#68452C" map={woodTex} position={[0, 0.44, 0]} outline />
        <ToonBox33 args={[0.48, 0.5, 0.06]} color="#68452C" map={woodTex} position={[0, 0.73, -0.21]} outline />
        {[-0.2, 0.2].map((kx) =>
          [-0.19, 0.19].map((kz) => (
            <ToonBox33 key={`${kx}_${kz}`} args={[0.05, 0.44, 0.05]} color="#523622" position={[kx, 0.22, kz]} />
          )),
        )}
      </group>
    </group>
  );
};

/**
 * SET 2: KAMAR / RUANG LEMARI KAYU TUA MASA KINI (Shots 5, 6, 8, 9)
 * Lemari kayu jati tua dengan laci terbuka berisi buku tulis lama menguning,
 * meja kecil hangat & kursi tempat anak dewasa dan Ibu duduk bersama.
 */
export const LemariKamarIbuDewasaSet3D: React.FC<{
  frame: number;
  drawerOpen?: boolean;
  showNotebookOnTable?: boolean;
}> = ({ frame, drawerOpen = true, showNotebookOnTable = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const openPull = drawerOpen
    ? interpolate(frame, [10, 56], [0.12, 0.46], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <group>
      {/* Lantai kayu hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color="#8F6E52" map={woodTex} gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.95, 0]}>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color="#D5C6B0" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding krem hangat */}
      <ToonBox33 args={[7.4, 3.0, 0.14]} color="#DFD0B8" position={[0, 1.5, -2.15]} castShadow={false} />
      <ToonBox33 args={[0.14, 3.0, 7.4]} color="#D6C6AD" position={[-2.65, 1.5, 0.6]} castShadow={false} />
      <ToonBox33 args={[0.14, 3.0, 7.4]} color="#D6C6AD" position={[2.65, 1.5, 0.6]} castShadow={false} />

      {/* Jendela sore keemasan di dinding kanan */}
      <group position={[2.56, 1.62, -0.45]} rotation={[0, -Math.PI / 2, 0]}>
        <ToonBox33 args={[1.38, 1.28, 0.08]} color="#593B26" map={woodTex} outline />
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[1.24, 1.12]} />
          <meshBasicMaterial color="#FFDF9E" />
        </mesh>
        <ToonBox33 args={[0.26, 1.24, 0.04]} color="#EFE4D0" position={[-0.54, 0, 0.065]} />
        <ToonBox33 args={[0.26, 1.24, 0.04]} color="#EFE4D0" position={[0.54, 0, 0.065]} />
      </group>

      {/* === LEMARI KAYU JATI TUA MILIK IBU (x = -1.18, z = -1.48) === */}
      <group position={[-1.18, 0, -1.48]}>
        <ToonBox33 args={[1.28, 2.1, 0.68]} color="#5C3B24" map={woodTex} position={[0, 1.05, 0]} outline />
        {/* Dua daun pintu atas lemari */}
        <ToonBox33 args={[0.58, 1.32, 0.05]} color="#6E492D" map={woodTex} position={[-0.31, 1.36, 0.34]} outline />
        <ToonBox33 args={[0.58, 1.32, 0.05]} color="#6E492D" map={woodTex} position={[0.31, 1.36, 0.34]} outline />
        {/* Gagang pintu kuningan */}
        <mesh position={[-0.08, 1.28, 0.39]}>
          <sphereGeometry args={[0.028, 10, 8]} />
          <meshBasicMaterial color="#D9B468" />
        </mesh>
        <mesh position={[0.08, 1.28, 0.39]}>
          <sphereGeometry args={[0.028, 10, 8]} />
          <meshBasicMaterial color="#D9B468" />
        </mesh>

        {/* Laci kayu bawah yang ditarik terbuka! */}
        <group position={[0, 0.42, 0.1 + openPull]}>
          <ToonBox33 args={[1.14, 0.3, 0.56]} color="#6A452A" map={woodTex} outline />
          <ToonBox33 args={[1.04, 0.24, 0.46]} color="#4D321E" position={[0, 0.04, 0]} />
          {/* Tumpukan amplop & buku tulis lama di dalam laci */}
          <ToonBox33 args={[0.32, 0.06, 0.24]} color="#E8D7B2" position={[-0.25, 0.12, 0.02]} rotation={[0, 0.14, 0]} />
          <ToonBox33 args={[0.28, 0.05, 0.22]} color="#D6C094" position={[0.22, 0.12, -0.02]} rotation={[0, -0.1, 0]} />
          {/* Gagang laci kuningan */}
          <ToonBox33 args={[0.16, 0.035, 0.04]} color="#D9B468" position={[0, 0, 0.3]} />
        </group>
      </group>

      {/* Bingkai foto keluarga lama di dinding tengah */}
      <group position={[0.45, 1.78, -2.06]}>
        <ToonBox33 args={[0.62, 0.46, 0.04]} color="#5C3D26" outline />
        <mesh position={[0, 0, 0.026]}>
          <planeGeometry args={[0.52, 0.36]} />
          <meshBasicMaterial color="#EFE3CC" />
        </mesh>
      </group>

      {/* === MEJA KAYU HANGAT & KURSI (x = 0.42, z = -0.58) === */}
      <group position={[0.42, 0, -0.58]}>
        <ToonBox33 args={[1.24, 0.075, 0.78]} color="#6E4A2E" map={woodTex} position={[0, 0.74, 0]} outline />
        <ToonBox33 args={[0.88, 0.012, 0.54]} color="#EFE4D2" position={[0, 0.782, 0]} castShadow={false} />
        {[-0.54, 0.54].map((tx) =>
          [-0.32, 0.32].map((tz) => (
            <ToonBox33 key={`${tx}_${tz}`} args={[0.06, 0.72, 0.06]} color="#583A24" position={[tx, 0.36, tz]} />
          )),
        )}
        {/* Buku tulis lama menguning terbuka di meja */}
        {showNotebookOnTable ? (
          <group position={[-0.08, 0.798, 0.05]} rotation={[0, 0.12, 0]}>
            <ToonBox33 args={[0.44, 0.022, 0.3]} color="#6E5238" outline />
            <ToonBox33 args={[0.4, 0.025, 0.27]} color="#F2E2BC" position={[0, 0.008, 0]} />
            <mesh position={[0.25, 0.02, 0.04]} rotation={[0, 0.4, Math.PI / 2]}>
              <cylinderGeometry args={[0.008, 0.008, 0.16, 8]} />
              <meshToonMaterial color="#2A5894" gradientMap={gradientMap} />
            </mesh>
          </group>
        ) : null}
      </group>

      {/* Kursi untuk Ibu Dewasa (x = -0.32, z = 0.22) & Anak Dewasa (x = 0.72, z = 0.24) */}
      <group position={[-0.32, 0, 0.22]} rotation={[0, 0.44, 0]}>
        <ToonBox33 args={[0.5, 0.06, 0.48]} color="#68452C" map={woodTex} position={[0, 0.44, 0]} outline />
        <ToonBox33 args={[0.5, 0.52, 0.06]} color="#68452C" map={woodTex} position={[0, 0.74, -0.22]} outline />
        {[-0.21, 0.21].map((kx) =>
          [-0.2, 0.2].map((kz) => (
            <ToonBox33 key={`${kx}_${kz}`} args={[0.05, 0.44, 0.05]} color="#523622" position={[kx, 0.22, kz]} />
          )),
        )}
      </group>
      <group position={[0.72, 0, 0.24]} rotation={[0, -0.44, 0]}>
        <ToonBox33 args={[0.5, 0.06, 0.48]} color="#68452C" map={woodTex} position={[0, 0.44, 0]} outline />
        <ToonBox33 args={[0.5, 0.52, 0.06]} color="#68452C" map={woodTex} position={[0, 0.74, -0.22]} outline />
        {[-0.21, 0.21].map((kx) =>
          [-0.2, 0.2].map((kz) => (
            <ToonBox33 key={`${kx}_${kz}`} args={[0.05, 0.44, 0.05]} color="#523622" position={[kx, 0.22, kz]} />
          )),
        )}
      </group>
    </group>
  );
};

/**
 * SET 3: MACRO BUKU TULIS BERGARIS LAMA TULISAN TANGAN IBU 2004 (Shot 7 — TWIST!)
 * Halaman vertikal 9:16 sangat tajam & 100% terbaca di HP, lengkap dengan sorotan emas lembut
 * pada kalimat inti: "Biar Ibu saja yang pura-pura tidak bisa... asal anak Ibu tiap hari mau berlatih membaca."
 */
export const BukuTulisLamaIbuMacroSet3D: React.FC<{
  frame: number;
  highlightTwist?: boolean;
}> = ({ frame, highlightTwist = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Quantize highlight progress to smooth steps so texture stays crisp & lightweight
  const highlightStep = highlightTwist
    ? Math.round(
        interpolate(frame, [45, 115], [0, 8], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
      ) / 8
    : 0;

  const pageTex = useMemo(() => createIbuNotebookPageTex(highlightStep), [highlightStep]);

  return (
    <group>
      {/* Latar permukaan meja kayu jati hangat */}
      <mesh position={[0, 0, -0.22]} receiveShadow>
        <planeGeometry args={[7, 9]} />
        <meshToonMaterial color="#5A3C27" map={woodTex} gradientMap={gradientMap} />
      </mesh>

      {/* Sampul belakang & tumpukan halaman tipis buku tulis jadul */}
      <ToonBox33 args={[1.76, 2.44, 0.08]} color="#6B4D32" position={[0.02, 0, -0.06]} outline />
      <ToonBox33 args={[1.68, 2.36, 0.05]} color="#E7D4AB" position={[0.01, 0, -0.01]} />

      {/* Halaman utama bertulisan tangan rapi Ibu (14 Agustus 2004) */}
      <mesh position={[0, 0, 0.032]}>
        <planeGeometry args={[1.62, 2.3]} />
        <meshBasicMaterial map={pageTex} />
      </mesh>

      {/* Pulpen biru klasik tersandar rapi di sudut kanan paling bawah (bebas menutupi tanda tangan Ibu!) */}
      <group position={[0.78, -1.08, 0.09]} rotation={[0, 0, 0.72]} scale={[0.8, 0.8, 0.8]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.032, 0.032, 0.88, 12]} />
          <meshToonMaterial color="#25548F" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.48, 0]}>
          <coneGeometry args={[0.032, 0.12, 12]} />
          <meshToonMaterial color="#E6DFD2" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <coneGeometry args={[0.012, 0.04, 10]} />
          <meshBasicMaterial color="#1A2D4A" />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.034, 0.034, 0.08, 12]} />
          <meshToonMaterial color="#1B3E6B" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Cahaya sore hangat lembut menerangi tulisan tangan Ibu */}
      <pointLight position={[0.2, 0.6, 2.2]} intensity={1.35} distance={7.5} color="#FFE4B0" />
    </group>
  );
};
