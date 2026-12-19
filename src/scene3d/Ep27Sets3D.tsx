import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1F2329';

const ToonBox27: React.FC<{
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
        <mesh scale={[1.025, 1.025, 1.025]}>
          <boxGeometry args={args} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

/**
 * Helper: Mobil Sedan Warga Melintas Pelan di Gerbang Kompleks
 */
const SedanKompleks3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
}> = ({ position, rotationY = 0 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Bodi bawah sedan */}
      <ToonBox27 args={[1.55, 0.56, 3.1]} color="#42586E" position={[0, 0.54, 0]} outline />
      {/* Kabin atas & kaca gelap */}
      <ToonBox27 args={[1.38, 0.52, 1.65]} color="#4E667E" position={[0, 1.04, -0.1]} outline />
      <mesh position={[0.7, 1.04, -0.1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.38, 0.36]} />
        <meshBasicMaterial color="#1E2B38" />
      </mesh>
      <mesh position={[-0.7, 1.04, -0.1]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.38, 0.36]} />
        <meshBasicMaterial color="#1E2B38" />
      </mesh>
      <mesh position={[0, 1.04, 0.74]}>
        <planeGeometry args={[1.24, 0.36]} />
        <meshBasicMaterial color="#233242" />
      </mesh>
      {/* 4 Roda */}
      {[
        [-0.76, 0.28, 0.95],
        [0.76, 0.28, 0.95],
        [-0.76, 0.28, -0.95],
        [0.76, 0.28, -0.95],
      ].map(([wx, wy, wz], idx) => (
        <mesh key={idx} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.16, 16]} />
          <meshToonMaterial color="#1E2226" gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * SET 1: GERBANG KOMPLEKS PERUMAHAN + POS SATPAM & PALANG PORTAL (Shots 1, 2, 3, 4, 5, 9, 10, 12)
 */
export const GerbangPosSatpamKompleksSet3D: React.FC<{
  frame: number;
  timeMode?: 'brightMorning' | 'overcastEmpty' | 'goldenAfternoon';
  showPassingCar?: boolean;
  carZFrom?: number;
  carZTo?: number;
  carFrames?: [number, number];
  portalOpen?: boolean;
}> = ({
  frame,
  timeMode = 'brightMorning',
  showPassingCar = false,
  carZFrom = -3.8,
  carZTo = 3.2,
  carFrames = [10, 180],
  portalOpen = true,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const skyColor =
    timeMode === 'overcastEmpty'
      ? '#738596'
      : timeMode === 'goldenAfternoon'
        ? '#E6B37A'
        : '#BBD8F0';

  const posSignTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 72;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1D3557';
      ctx.fillRect(0, 0, 256, 72);
      ctx.strokeStyle = '#F2C94C';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 248, 64);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('POS SATPAM', 128, 46);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const tCar = Math.max(
    0,
    Math.min(1, (frame - carFrames[0]) / Math.max(1, carFrames[1] - carFrames[0])),
  );
  const carZ = carZFrom + (carZTo - carZFrom) * tCar;

  return (
    <group>
      {/* Langit kompleks */}
      <mesh position={[0, 3.8, -7.2]}>
        <planeGeometry args={[24, 12]} />
        <meshBasicMaterial color={skyColor} />
      </mesh>

      {/* Jalan aspal masuk kompleks + marka putih */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.85, 0, -0.5]} receiveShadow>
        <planeGeometry args={[5.2, 16]} />
        <meshToonMaterial color="#4B525A" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.85, 0.005, -0.5]}>
        <planeGeometry args={[0.12, 14]} />
        <meshBasicMaterial color="#DFE4EA" />
      </mesh>
      {/* Trotoar & taman rumput kiri/kanan */}
      <ToonBox27 args={[4.4, 0.14, 15]} color="#688B58" position={[-3.8, 0.06, -0.5]} castShadow={false} />
      <ToonBox27 args={[4.4, 0.14, 15]} color="#688B58" position={[5.6, 0.06, -0.5]} castShadow={false} />
      <ToonBox27 args={[0.32, 0.16, 15]} color="#B6BCC2" position={[-1.75, 0.08, -0.5]} castShadow={false} />

      {/* Pohon rindang kompleks */}
      {[
        [-3.4, 0, -4.2],
        [4.2, 0, -4.5],
        [-3.2, 0, 2.2],
      ].map(([tx, ty, tz], idx) => (
        <group key={idx} position={[tx, ty, tz]}>
          <mesh position={[0, 1.35, 0]}>
            <cylinderGeometry args={[0.16, 0.22, 2.7, 10]} />
            <meshToonMaterial color="#6B4C35" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 3.05, 0]}>
            <dodecahedronGeometry args={[1.15, 0]} />
            <meshToonMaterial
              color={timeMode === 'overcastEmpty' ? '#46644B' : '#4E824D'}
              gradientMap={gradientMap}
            />
          </mesh>
        </group>
      ))}

      {/* === POS SATPAM KOMPLEKS (Kiri Gerbang, X = -2.15, Z = -0.75) === */}
      <group position={[-2.15, 0.12, -0.75]}>
        {/* Dinding bawah krem hangat */}
        <ToonBox27 args={[1.95, 1.05, 1.85]} color="#E6DEC8" position={[0, 0.52, 0]} outline />
        {/* Tiang pojok pos */}
        {[
          [-0.9, -0.84],
          [0.9, -0.84],
          [-0.9, 0.84],
          [0.9, 0.84],
        ].map(([px, pz], i) => (
          <ToonBox27 key={i} args={[0.12, 1.45, 0.12]} color="#D6CCB4" position={[px, 1.75, pz]} />
        ))}
        {/* Kaca jendela pos (depan & samping) */}
        <mesh position={[0, 1.68, 0.88]}>
          <planeGeometry args={[1.66, 1.12]} />
          <meshBasicMaterial color={timeMode === 'overcastEmpty' ? '#36414C' : '#6A8396'} />
        </mesh>
        {/* Atap genteng terakota limas */}
        <ToonBox27 args={[2.45, 0.18, 2.35]} color="#9E4B32" position={[0, 2.52, 0]} outline />
        <ToonBox27 args={[1.85, 0.24, 1.75]} color="#8C3F28" position={[0, 2.72, 0]} />
        {/* Papan Nama "POS SATPAM" */}
        <mesh position={[0.0, 2.36, 1.18]}>
          <planeGeometry args={[1.15, 0.32]} />
          <meshBasicMaterial map={posSignTex} />
        </mesh>
        {/* Kursi plastik lipat kosong di depan pos (terlihat sepi saat Pak Budi pensiun!) */}
        <ToonBox27 args={[0.42, 0.44, 0.42]} color="#4B688A" position={[0.32, 0.22, 1.18]} outline />
      </group>

      {/* === PALANG PORTAL KOMPLEKS MERAH-PUTIH (X = -0.85, Z = -0.55) === */}
      <group position={[-0.85, 0.1, -0.55]}>
        <ToonBox27 args={[0.26, 0.96, 0.26]} color="#D4A024" position={[0, 0.48, 0]} outline />
        <group
          position={[0.08, 0.82, 0]}
          rotation={[0, 0, portalOpen ? 1.15 : 0.02]}
        >
          {[0, 1, 2, 3, 4, 5].map((seg) => (
            <ToonBox27
              key={seg}
              args={[0.46, 0.085, 0.06]}
              color={seg % 2 === 0 ? '#D63834' : '#F8F9FA'}
              position={[0.26 + seg * 0.46, 0, 0]}
            />
          ))}
        </group>
      </group>

      {/* Rumah-rumah kompleks rapi di latar belakang */}
      {[
        [-1.8, 1.3, -6.2, '#E8DFCF', '#9C4C34'],
        [2.8, 1.3, -6.0, '#DCE4E8', '#52606D'],
      ].map(([hx, hy, hz, wall, roof], idx) => (
        <group key={idx} position={[hx as number, hy as number, hz as number]}>
          <ToonBox27 args={[2.8, 2.6, 1.6]} color={wall as string} castShadow={false} />
          <ToonBox27 args={[3.1, 0.35, 1.9]} color={roof as string} position={[0, 1.45, 0]} castShadow={false} />
        </group>
      ))}

      {/* Opsional: Mobil warga melaju melewati gerbang */}
      {showPassingCar ? (
        <SedanKompleks3D position={[0.92, 0.02, carZ]} rotationY={0} />
      ) : null}
    </group>
  );
};

/**
 * SET 2: INTERIOR POS SATPAM + MEJA LACI USANG & BUKU COKELAT (Shots 6, 7 & 11)
 */
export const InteriorPosSatpamMejaSet3D: React.FC<{
  frame: number;
  drawerOpen?: boolean;
  showNotebookOnDesk?: boolean;
}> = ({ frame, drawerOpen = true, showNotebookOnDesk = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai keramik pos satpam */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 6]} />
        <meshToonMaterial color="#B8B3A6" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang pos satpam krem lembut + jendela melihat ke luar */}
      <ToonBox27 args={[5.4, 3.2, 0.16]} color="#DFD6C3" position={[0, 1.6, -1.65]} castShadow={false} />
      <mesh position={[-0.75, 1.65, -1.55]}>
        <planeGeometry args={[1.65, 1.05]} />
        <meshBasicMaterial color="#9BB4C9" />
      </mesh>
      {/* Papan gantungan kunci & jadwal jaga di kanan dinding */}
      <ToonBox27 args={[0.95, 0.65, 0.05]} color="#6E5238" position={[1.05, 1.68, -1.54]} outline />

      {/* Meja Kayu Tua Pos Satpam (Z = -0.35) */}
      <group position={[0, 0, -0.35]}>
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 0.08, 0.76]} />
          <meshToonMaterial map={woodTex} color="#765134" gradientMap={gradientMap} />
        </mesh>
        {/* Kaki meja & laci sebelah kanan */}
        <ToonBox27 args={[0.08, 0.76, 0.68]} color="#5A3C25" position={[-0.76, 0.38, 0]} />
        <ToonBox27 args={[0.56, 0.76, 0.68]} color="#634229" position={[0.52, 0.38, 0]} outline />
        {/* Laci kayu terbuka sedikit di kanan */}
        <ToonBox27
          args={[0.48, 0.18, 0.38]}
          color="#7C5638"
          position={[0.52, 0.58, drawerOpen ? 0.38 : 0.18]}
          outline
        />
        {/* Termos kopi tua & cangkir di kiri meja */}
        <mesh position={[-0.55, 0.96, -0.14]} castShadow>
          <cylinderGeometry args={[0.075, 0.08, 0.28, 14]} />
          <meshToonMaterial color="#3A647A" gradientMap={gradientMap} />
        </mesh>
        {/* Buku Tulis Tebal Bersampul Cokelat di Tengah Meja! */}
        {showNotebookOnDesk ? (
          <group position={[-0.02, 0.85, 0.05]} rotation={[0, 0.12, 0]}>
            <ToonBox27 args={[0.28, 0.045, 0.36]} color="#7D4E2D" outline />
            <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.16, 0.075]} />
              <meshBasicMaterial color="#F7F1E1" />
            </mesh>
          </group>
        ) : null}
      </group>

      {/* Cahaya sore hangat masuk dari jendela */}
      <pointLight position={[0.1, 2.55, 0.5]} intensity={1.45} distance={7} color="#FFE5B8" />
    </group>
  );
};

/**
 * SET 3: MACRO BUKU CATATAN TULISAN TANGAN PAK BUDI — "Sudah sampai rumah dengan selamat" (Shot 8)
 */
export const BukuCatatanSatpamMacroSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const woodTex = useMemo(() => getWoodTexture(), []);
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const pageTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 860;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Kertas buku tulis tua krem hangat
      ctx.fillStyle = '#F7F0DC';
      ctx.fillRect(0, 0, 640, 860);
      // Margin merah vertikal buku tulis Indonesia
      ctx.strokeStyle = '#D97373';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(64, 0);
      ctx.lineTo(64, 860);
      ctx.stroke();

      // Garis biru horizontal buku tulis
      ctx.strokeStyle = '#B8CBE0';
      ctx.lineWidth = 2;
      for (let y = 132; y < 820; y += 52) {
        ctx.beginPath();
        ctx.moveTo(16, y);
        ctx.lineTo(624, y);
        ctx.stroke();
      }

      // Judul atas tulisan tangan pulpen biru tua
      ctx.fillStyle = '#1E3557';
      ctx.font = 'bold 30px serif';
      ctx.fillText('CATATAN PULANG ANAK KOMPLEKS', 82, 74);
      ctx.font = 'italic 22px serif';
      ctx.fillStyle = '#4B5B6E';
      ctx.fillText('Pos Gerbang • Pak Budi (2014 - 2026)', 82, 112);

      // Baris catatan anak-anak kompleks + tanda centang hijau!
      const rows = [
        { name: '1. Rafi (Blok B4)', time: '13:15', note: '✓ Sudah sampai rumah', highlight: false },
        { name: '2. Nadia (Blok C2)', time: '13:30', note: '✓ Sudah sampai rumah', highlight: false },
        { name: '3. Bagas (Anak Mas Dimas)', time: '14:05', note: '✓ Sudah sampai rumah', highlight: true },
        { name: '4. Siti (Blok A7)', time: '14:20', note: '✓ Sudah sampai rumah', highlight: false },
        { name: '5. Fajar (Blok D1)', time: '15:10', note: '✓ Sudah sampai rumah', highlight: false },
      ];

      rows.forEach((row, idx) => {
        const yBase = 178 + idx * 104;
        if (row.highlight) {
          ctx.fillStyle = 'rgba(255, 224, 130, 0.36)';
          ctx.fillRect(68, yBase - 34, 548, 92);
        }
        ctx.fillStyle = row.highlight ? '#162844' : '#24344A';
        ctx.font = row.highlight ? 'bold 28px serif' : 'bold 25px serif';
        ctx.fillText(row.name, 82, yBase);
        ctx.fillStyle = '#52606E';
        ctx.font = '22px monospace';
        ctx.fillText(`Pulang ${row.time}`, 82, yBase + 42);
        ctx.fillStyle = '#237A4B';
        ctx.font = 'italic bold 25px serif';
        ctx.fillText(row.note, 265, yBase + 42);
      });

      // Catatan kaki haru dari Pak Budi di halaman terakhir
      ctx.fillStyle = '#6A3E24';
      ctx.font = 'italic bold 24px serif';
      ctx.fillText('"Jangan pulang dulu sebelum semua anak', 84, 738);
      ctx.fillText(' melintas gerbang dengan selamat."', 84, 778);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const sway = Math.sin(frame * 0.05) * 0.012;

  return (
    <group>
      {/* Permukaan meja kayu pos satpam di belakang */}
      <mesh position={[0, 0, -0.35]}>
        <planeGeometry args={[6, 6]} />
        <meshToonMaterial map={woodTex} color="#5B3D26" gradientMap={gradientMap} />
      </mesh>
      {/* Sampul cokelat tebal & halaman buku terbuka */}
      <group rotation={[0, sway, 0]}>
        <ToonBox27 args={[1.38, 1.82, 0.06]} color="#7A4C2C" position={[0, 0, -0.02]} outline />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.26, 1.7]} />
          <meshBasicMaterial map={pageTexture} />
        </mesh>
      </group>
      <pointLight position={[0.2, 0.3, 1.4]} intensity={1.25} distance={5} color="#FFF1D4" />
    </group>
  );
};
