import React, { useMemo } from 'react';
import { interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1B1715';

const ToonBox35: React.FC<{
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

const createTerminalSignTex = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1D334D';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#E8C56E';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 112);
    ctx.fillStyle = '#F8ECD0';
    ctx.font = 'bold 40px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PERON 04 • BUS MALAM', 256, 62);
    ctx.fillStyle = '#E8C56E';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('KEBERANGKATAN ANTAR KOTA', 256, 100);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

const createHandkerchiefPlaidTex = (): THREE.CanvasTexture => {
  const s = 512;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#EFE3CE';
    ctx.fillRect(0, 0, s, s);
    // Garis kotak-kotak lembut sapu tangan kain jadul (merah marun pudar & krem)
    ctx.fillStyle = 'rgba(154, 78, 72, 0.22)';
    for (let i = 32; i < s; i += 64) {
      ctx.fillRect(i, 0, 14, s);
      ctx.fillRect(0, i, s, 14);
    }
    ctx.fillStyle = 'rgba(84, 112, 134, 0.16)';
    for (let i = 16; i < s; i += 64) {
      ctx.fillRect(i, 0, 5, s);
      ctx.fillRect(0, i, s, 5);
    }
    // Jahitan keliman pinggir sapu tangan
    ctx.strokeStyle = 'rgba(130, 96, 68, 0.45)';
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(18, 18, s - 36, s - 36);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

const createIbuRantauNoteTex = (highlightAmount: number): THREE.CanvasTexture => {
  const w = 960;
  const h = 1140;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Kertas sobekan buku tulis terlipat hangat
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#F7ECD2');
    grad.addColorStop(0.5, '#F2E3BE');
    grad.addColorStop(1, '#E8D5A8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Garis bekas lipatan kertas horizontal & vertikal samar
    ctx.strokeStyle = 'rgba(110, 78, 42, 0.18)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    // Garis halus buku tulis
    ctx.strokeStyle = 'rgba(72, 118, 168, 0.28)';
    ctx.lineWidth = 2.2;
    for (let y = 140; y <= 1060; y += 56) {
      ctx.beginPath();
      ctx.moveTo(46, y);
      ctx.lineTo(w - 46, y);
      ctx.stroke();
    }

    // Salam pembuka tulisan tangan Ibu
    ctx.fillStyle = '#1E3557';
    ctx.font = 'italic bold 44px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Untuk Anakku di Rantau,', 78, 126);

    ctx.font = 'italic 38px Georgia, serif';
    ctx.fillStyle = '#243C5E';
    ctx.fillText('Ini sisa tabungan Ibu buat pegangan', 78, 232);
    ctx.fillText('kalau sewaktu-waktu butuh ya, Nak.', 78, 290);

    // Sorotan cahaya emas lembut pada pesan doa Ibu
    if (highlightAmount > 0.02) {
      ctx.fillStyle = `rgba(255, 214, 108, ${0.36 * highlightAmount})`;
      ctx.beginPath();
      ctx.roundRect(62, 386, w - 124, 378, 22);
      ctx.fill();
      ctx.strokeStyle = `rgba(196, 132, 34, ${0.68 * highlightAmount})`;
      ctx.lineWidth = 4.5;
      ctx.stroke();
    }

    // Pesan inti doa Ibu (sangat besar & tajam terbaca di HP!)
    ctx.fillStyle = '#122440';
    ctx.font = 'italic bold 48px Georgia, serif';
    const quoteLines = [
      '"Kalau kangen rumah,',
      ' makan yang kenyang ya, Le...',
      ' jangan lupa sholat.',
      ' Ibu di sini selalu',
      ' mendoakan kamu."',
    ];
    quoteLines.forEach((ln, idx) => {
      ctx.fillText(ln, 84, 462 + idx * 66);
    });

    // Tanda tangan hangat di kanan bawah
    ctx.fillStyle = '#263E60';
    ctx.font = 'italic bold 44px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('— Ibu ♥', w - 82, 922);

    // Vignette lembut pinggir kertas
    const vGrad = ctx.createRadialGradient(w / 2, h / 2, 300, w / 2, h / 2, 740);
    vGrad.addColorStop(0, 'rgba(0,0,0,0)');
    vGrad.addColorStop(1, 'rgba(98, 66, 30, 0.22)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * SET 1: TERMINAL BUS MALAM PERANTAUAN (Shots 1, 2, 3)
 * Peron terminal beratap beton dengan lampu gantung kuning hangat, papan PERON 04,
 * dan Bus Malam AKAP biru-krem menyala mesinnya di latar belakang.
 */
export const TerminalBusMalamPerantauanSet3D: React.FC<{
  frame: number;
  busDeparting?: boolean;
}> = ({ frame, busDeparting = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const signTex = useMemo(() => createTerminalSignTex(), []);

  const engineVibY = Math.sin(frame * 0.52) * 0.006;
  const busDriveX = busDeparting
    ? interpolate(frame, [45, 220], [0, -6.5], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <group>
      {/* Langit malam biru-indigo terminal & bintang halus */}
      <mesh position={[0, 4.4, -9.5]}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#0F1828" />
      </mesh>
      {[
        [-3.8, 5.4], [-1.9, 6.0], [0.4, 5.2], [2.6, 5.8], [4.1, 4.9],
      ].map(([sx, sy], i) => (
        <mesh key={i} position={[sx, sy, -9.0]}>
          <circleGeometry args={[0.036, 8]} />
          <meshBasicMaterial color="#E6EEFF" transparent opacity={0.62} />
        </mesh>
      ))}

      {/* Aspal jalan bus gelap di belakang (z < -0.7) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -2.5]} receiveShadow>
        <planeGeometry args={[18, 12]} />
        <meshToonMaterial color="#202630" gradientMap={gradientMap} />
      </mesh>
      {/* Lantai peron beton penumpang (z >= -0.7) */}
      <ToonBox35 args={[11, 0.16, 4.8]} color="#4B515C" position={[0, 0, 1.7]} castShadow={false} />
      {/* Garis kuning keselamatan tepi peron */}
      <ToonBox35 args={[10.8, 0.015, 0.14]} color="#D6A93E" position={[0, 0.085, -0.58]} castShadow={false} />

      {/* Pilar beton & atap kanopi peron terminal */}
      <ToonBox35 args={[0.32, 3.4, 0.32]} color="#5C6370" position={[-2.35, 1.7, 0.2]} outline />
      <ToonBox35 args={[0.32, 3.4, 0.32]} color="#5C6370" position={[2.35, 1.7, 0.2]} outline />
      <ToonBox35 args={[9.6, 0.24, 3.8]} color="#3A414D" position={[0, 3.42, 0.4]} outline />

      {/* Papan penunjuk PERON 04 • BUS MALAM tergantung di atas dengan tiang gantung */}
      <group position={[0, 2.46, -0.35]}>
        <ToonBox35 args={[0.04, 0.72, 0.04]} color="#2B323C" position={[-0.74, 0.56, 0]} castShadow={false} />
        <ToonBox35 args={[0.04, 0.72, 0.04]} color="#2B323C" position={[0.74, 0.56, 0]} castShadow={false} />
        <ToonBox35 args={[1.92, 0.48, 0.08]} color="#1D334D" outline />
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[1.84, 0.42]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>

      {/* Lampu gantung kuning hangat terminal (2 unit menerangi peron) */}
      {[-1.2, 1.2].map((lx, idx) => (
        <group key={idx} position={[lx, 3.2, 0.25]}>
          <mesh position={[0, -0.14, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 0.28, 8]} />
            <meshBasicMaterial color="#1C1E24" />
          </mesh>
          <mesh position={[0, -0.28, 0]}>
            <coneGeometry args={[0.24, 0.14, 16]} />
            <meshToonMaterial color="#2C343C" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, -0.36, 0]}>
            <sphereGeometry args={[0.08, 12, 10]} />
            <meshBasicMaterial color="#FFF0BE" />
          </mesh>
          <mesh position={[0, -1.4, 0]}>
            <coneGeometry args={[1.75, 2.2, 20, 1, true]} />
            <meshBasicMaterial color="#FFD888" transparent opacity={0.08} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.6, 0.45]} intensity={2.15} distance={9.5} color="#FFD384" />

      {/* Bangku tunggu kayu sederhana di peron kiri */}
      <group position={[-1.45, 0.08, 0.55]}>
        <ToonBox35 args={[1.35, 0.08, 0.48]} color="#684830" position={[0, 0.42, 0]} outline />
        <ToonBox35 args={[0.08, 0.42, 0.42]} color="#3E444D" position={[-0.56, 0.21, 0]} />
        <ToonBox35 args={[0.08, 0.42, 0.42]} color="#3E444D" position={[0.56, 0.21, 0]} />
      </group>

      {/* === BUS MALAM AKAP INDONESIA (z = -2.45, bergetar halus mesin menyala!) === */}
      <group position={[0.35 + busDriveX, engineVibY, -2.45]}>
        {/* Badan bawah bus biru tua + badan atas krem klasik + garis oranye */}
        <ToonBox35 args={[6.4, 1.15, 2.15]} color="#1F4068" position={[0, 1.05, 0]} outline />
        <ToonBox35 args={[6.35, 1.18, 2.1]} color="#EFE6D5" position={[0, 2.18, 0]} outline />
        <ToonBox35 args={[6.44, 0.16, 2.18]} color="#D97A36" position={[0, 1.6, 0]} />
        {/* Jendela penumpang bercahaya hangat kuning keemasan di sisi depan bus */}
        {[-2.2, -1.1, 0.0, 1.1, 2.15].map((wx, idx) => (
          <mesh key={idx} position={[wx, 2.18, 1.07]}>
            <planeGeometry args={[0.88, 0.72]} />
            <meshBasicMaterial color="#F2CF84" />
          </mesh>
        ))}
        {/* Pintu naik penumpang terbuka di sisi depan kiri bus */}
        <ToonBox35 args={[0.72, 1.85, 0.06]} color="#162230" position={[-2.65, 1.38, 1.08]} />
        {/* Lampu depan bus menyala terang ke kiri (-X) */}
        <mesh position={[-3.22, 0.92, 0.68]} rotation={[0, -Math.PI / 2, 0]}>
          <circleGeometry args={[0.16, 14]} />
          <meshBasicMaterial color="#FFF6C4" />
        </mesh>
        <mesh position={[-3.22, 0.92, -0.68]} rotation={[0, -Math.PI / 2, 0]}>
          <circleGeometry args={[0.16, 14]} />
          <meshBasicMaterial color="#FFF6C4" />
        </mesh>
        {/* 4 Roda besar bus malam */}
        {[-2.0, 2.0].map((rx) =>
          [-1.02, 1.02].map((rz) => (
            <group key={`${rx}_${rz}`} position={[rx, 0.42, rz]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.42, 0.42, 0.26, 18]} />
                <meshToonMaterial color="#1B1E24" gradientMap={gradientMap} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, rz > 0 ? 0.14 : -0.14]}>
                <cylinderGeometry args={[0.22, 0.22, 0.04, 14]} />
                <meshToonMaterial color="#B8C0C8" gradientMap={gradientMap} />
              </mesh>
            </group>
          )),
        )}
      </group>
    </group>
  );
};

/**
 * SET 2: KAMAR KOS SEMPIT PERANTAU MALAM HARI (Shots 4, 5, 8, 9)
 * Kasur busa lantai dengan seprai biru tua, tas ransel di lantai, meja kayu kecil,
 * lampu meja hangat, dan sapu tangan kain + uang tabungan + catatan Ibu di atas meja.
 */
export const KamarKosSempitPerantauSet3D: React.FC<{
  frame: number;
  showUnwrappedBundle?: boolean;
}> = ({ frame, showUnwrappedBundle = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const plaidTex = useMemo(() => createHandkerchiefPlaidTex(), []);
  const glowPulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <group>
      {/* Lantai ubin kamar kos sederhana */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 6.4]} />
        <meshToonMaterial color="#7C8086" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.85, 0]}>
        <planeGeometry args={[6.4, 6.4]} />
        <meshToonMaterial color="#B5BDC2" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding kamar kos sempit (krem-biru pudar sederhana) */}
      <ToonBox35 args={[6.4, 2.9, 0.14]} color="#C2C9C8" position={[0, 1.45, -1.95]} castShadow={false} />
      <ToonBox35 args={[0.14, 2.9, 6.4]} color="#B6BFBE" position={[-2.25, 1.45, 0.5]} castShadow={false} />
      <ToonBox35 args={[0.14, 2.9, 6.4]} color="#B6BFBE" position={[2.25, 1.45, 0.5]} castShadow={false} />

      {/* Jendela malam kecil kamar kos (z = -1.87) */}
      <group position={[-0.15, 1.62, -1.87]}>
        <ToonBox35 args={[1.18, 1.05, 0.08]} color="#543B28" map={woodTex} outline />
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[1.04, 0.92]} />
          <meshBasicMaterial color="#162133" />
        </mesh>
        <ToonBox35 args={[0.04, 0.94, 0.04]} color="#543B28" position={[0, 0, 0.06]} />
        <ToonBox35 args={[0.24, 1.06, 0.04]} color="#495A6E" position={[-0.46, 0, 0.068]} />
        <ToonBox35 args={[0.24, 1.06, 0.04]} color="#495A6E" position={[0.46, 0, 0.068]} />
      </group>

      {/* Kasur lantai sederhana di kiri kamar kos (x = -1.25, z = -0.85) */}
      <group position={[-1.25, 0, -0.85]}>
        <ToonBox35 args={[1.18, 0.22, 1.88]} color="#355070" position={[0, 0.11, 0]} outline />
        <ToonBox35 args={[0.56, 0.12, 0.34]} color="#E6E2D8" position={[0, 0.27, -0.68]} />
      </group>

      {/* Tas ransel perantau terbuka di lantai samping meja (x = -0.22, z = -0.45) */}
      <group position={[-0.22, 0, -0.45]} rotation={[0, 0.42, 0]}>
        <ToonBox35 args={[0.38, 0.46, 0.24]} color="#25364D" position={[0, 0.23, 0]} outline />
        <ToonBox35 args={[0.3, 0.18, 0.08]} color="#314764" position={[0, 0.16, 0.13]} />
      </group>

      {/* === MEJA KAYU KECIL KOS + LAMPU BELAJAR HANGAT (x = 0.65, z = -0.78) === */}
      <group position={[0.65, 0, -0.78]}>
        <ToonBox35 args={[1.18, 0.07, 0.72]} color="#6E4B30" map={woodTex} position={[0, 0.72, 0]} outline />
        {[-0.52, 0.52].map((tx) =>
          [-0.28, 0.28].map((tz) => (
            <ToonBox35 key={`${tx}_${tz}`} args={[0.055, 0.7, 0.055]} color="#543824" position={[tx, 0.35, tz]} />
          )),
        )}
        {/* Lampu meja kuning hangat di sudut belakang kanan meja */}
        <group position={[0.4, 0.76, -0.18]}>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.075, 0.09, 0.05, 12]} />
            <meshToonMaterial color="#384452" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.3, 8]} />
            <meshToonMaterial color="#9CA4AE" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[-0.05, 0.34, 0.04]} rotation={[0.35, 0, 0.45]}>
            <coneGeometry args={[0.1, 0.13, 14]} />
            <meshToonMaterial color="#D9A84E" gradientMap={gradientMap} />
          </mesh>
          <pointLight position={[-0.12, 0.26, 0.22]} intensity={1.6 * glowPulse} distance={6.5} color="#FFD48A" />
        </group>

        {/* Bungkusan sapu tangan Ibu (masih terlipat atau sudah dibuka menampilkan uang & surat!) */}
        {showUnwrappedBundle ? (
          <group position={[-0.12, 0.762, 0.06]}>
            <mesh rotation={[-Math.PI / 2, 0, 0.08]}>
              <planeGeometry args={[0.42, 0.42]} />
              <meshBasicMaterial map={plaidTex} />
            </mesh>
            <ToonBox35 args={[0.14, 0.02, 0.07]} color="#C85A64" position={[-0.08, 0.015, -0.08]} rotation={[0, 0.15, 0]} />
            <ToonBox35 args={[0.18, 0.012, 0.22]} color="#F4E7C8" position={[0.04, 0.012, 0.06]} rotation={[0, -0.06, 0]} />
          </group>
        ) : (
          <ToonBox35
            args={[0.18, 0.07, 0.18]}
            color="#EFE3CE"
            map={plaidTex}
            position={[-0.1, 0.79, 0.08]}
            rotation={[0, 0.32, 0]}
            outline
          />
        )}
      </group>

      {/* Kursi plastik/kayu sederhana kamar kos di depan meja (x = 0.65, z = 0.05) */}
      <group position={[0.65, 0, 0.05]} rotation={[0, Math.PI, 0]}>
        <ToonBox35 args={[0.46, 0.055, 0.44]} color="#5C402B" map={woodTex} position={[0, 0.44, 0]} outline />
        <ToonBox35 args={[0.46, 0.46, 0.055]} color="#5C402B" map={woodTex} position={[0, 0.7, -0.2]} outline />
        {[-0.19, 0.19].map((kx) =>
          [-0.18, 0.18].map((kz) => (
            <ToonBox35 key={`${kx}_${kz}`} args={[0.045, 0.44, 0.045]} color="#473121" position={[kx, 0.22, kz]} />
          )),
        )}
      </group>
    </group>
  );
};

/**
 * SET 3: MACRO BUNGKUSAN SAPU TANGAN KAIN + UANG TABUNGAN + CATATAN DOA IBU (Shots 6 & 7 — TWIST!)
 * Sapu tangan kain kotak-kotak terbentang, lipatan uang tabungan merah/biru rapi di atas,
 * dan secarik kertas bertulisan tangan Ibu 100% tajam terbaca di layar HP 9:16!
 */
export const BungkusanSapuTanganCatatanMacroSet3D: React.FC<{
  frame: number;
  highlightNote?: boolean;
}> = ({ frame, highlightNote = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const plaidTex = useMemo(() => createHandkerchiefPlaidTex(), []);

  const highlightStep = highlightNote
    ? Math.round(
        interpolate(frame, [45, 115], [0, 8], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
      ) / 8
    : 0;
  const noteTex = useMemo(() => createIbuRantauNoteTex(highlightStep), [highlightStep]);

  return (
    <group>
      {/* Permukaan meja kayu kamar kos hangat */}
      <mesh position={[0, 0, -0.24]} receiveShadow>
        <planeGeometry args={[7, 9]} />
        <meshToonMaterial color="#583B26" map={woodTex} gradientMap={gradientMap} />
      </mesh>

      {/* Sapu tangan kain kotak-kotak milik Ibu terbentang lembut */}
      <mesh position={[0, 0.05, -0.06]} rotation={[0, 0, 0.03]}>
        <planeGeometry args={[2.18, 2.75]} />
        <meshBasicMaterial map={plaidTex} />
      </mesh>

      {/* Lipatan rapi uang tabungan Ibu (nuansa Rp 100.000 merah & Rp 50.000 biru) di bagian atas sapu tangan! */}
      <group position={[0, 0.94, 0.01]}>
        {/* Lembaran biru (Rp 50rb) sedikit serong di bawah */}
        <ToonBox35 args={[0.92, 0.42, 0.025]} color="#4B7EB0" position={[-0.22, 0.04, 0]} rotation={[0, 0, 0.08]} outline />
        <mesh position={[-0.22, 0.04, 0.016]} rotation={[0, 0, 0.08]}>
          <planeGeometry args={[0.78, 0.3]} />
          <meshBasicMaterial color="#6D9CC9" />
        </mesh>
        {/* Lembaran merah-merah muda (Rp 100rb) terlipat rapi di atas */}
        <ToonBox35 args={[0.96, 0.44, 0.032]} color="#C85A64" position={[0.14, -0.02, 0.035]} rotation={[0, 0, -0.05]} outline />
        <mesh position={[0.14, -0.02, 0.054]} rotation={[0, 0, -0.05]}>
          <planeGeometry args={[0.8, 0.32]} />
          <meshBasicMaterial color="#DE7D86" />
        </mesh>
        {/* Pita karet / lipatan pengikat tipis */}
        <ToonBox35 args={[0.06, 0.46, 0.045]} color="#C69D58" position={[0.14, -0.02, 0.042]} rotation={[0, 0, -0.05]} />
      </group>

      {/* Secarik kertas catatan tulisan tangan Ibu (100% utuh, bebas tertutup objek apa pun!) */}
      <ToonBox35 args={[1.64, 1.94, 0.03]} color="#E6D2A4" position={[0, -0.26, 0.01]} outline />
      <mesh position={[0, -0.26, 0.032]}>
        <planeGeometry args={[1.6, 1.9]} />
        <meshBasicMaterial map={noteTex} />
      </mesh>

      <pointLight position={[0.15, 0.55, 2.2]} intensity={1.35} distance={7.5} color="#FFE4B0" />
    </group>
  );
};
