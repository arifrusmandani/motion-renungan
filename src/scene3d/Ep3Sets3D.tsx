import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

/**
 * Buku catatan bergaris Indonesia: "CATATAN NARIK MALAM — 21:00 - 02:00 — TARGET KULIAH ADIK".
 */
const createShiftNotebookTexture = (highlightProgress: number): THREE.CanvasTexture => {
  const w = 512;
  const h = 660;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm slightly aged notebook paper
  ctx.fillStyle = '#F2E8D5';
  ctx.fillRect(0, 0, w, h);

  // Notebook horizontal ruled lines
  ctx.strokeStyle = 'rgba(72, 118, 150, 0.28)';
  ctx.lineWidth = 2;
  for (let y = 115; y < h - 30; y += 44) {
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(w - 24, y);
    ctx.stroke();
  }

  // Red vertical margin line
  ctx.strokeStyle = 'rgba(195, 8, 25, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(64, 24);
  ctx.lineTo(64, h - 24);
  ctx.stroke();

  // Top header
  ctx.fillStyle = '#1E1A16';
  ctx.font = '900 27px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('CATATAN NARIK MALAM', 76, 74);

  ctx.fillStyle = '#2D6B3C';
  ctx.font = '800 19px Montserrat, Arial, sans-serif';
  ctx.fillText('SHIFT MALAM · SETIAP HARI', 76, 106);

  // Shift log rows
  const rows = [
    ['Senin', '21:00 - 02:00', 'Rp 95.000'],
    ['Selasa', '21:00 - 02:00', 'Rp 110.000'],
    ['Rabu', '21:00 - 02:30', 'Rp 105.000'],
    ['Kamis', '21:00 - 02:00', 'Rp 90.000'],
    ['Jumat', '21:00 - 02:15', 'Rp 115.000'],
    ['Sabtu', '21:00 - 02:30', 'Rp 130.000'],
    ['Minggu', '21:00 - 02:00', 'Rp 105.000'],
  ];

  ctx.font = '700 21px Montserrat, Arial, sans-serif';
  rows.forEach(([day, hrs, amt], idx) => {
    const y = 152 + idx * 44;
    ctx.fillStyle = '#2A231E';
    ctx.textAlign = 'left';
    ctx.fillText(day, 76, y);
    ctx.fillStyle = '#53473E';
    ctx.fillText(hrs, 178, y);
    ctx.fillStyle = '#1D522B';
    ctx.textAlign = 'right';
    ctx.fillText(amt, w - 40, y);
  });

  // Animated red circled/boxed note at bottom: "TARGET KULIAH & KOS ADIK"
  const prog = Math.min(1, Math.max(0, highlightProgress));
  ctx.fillStyle = '#C30819';
  ctx.font = '900 28px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TRANSFER AKHIR BULAN:', w / 2 + 12, 514);
  ctx.font = '900 32px Montserrat, Arial, sans-serif';
  ctx.fillText('KULIAH & KOS ADIK', w / 2 + 12, 560);

  if (prog > 0) {
    ctx.strokeStyle = '#C30819';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(92, 578);
    ctx.lineTo(92 + 356 * prog, 578);
    ctx.stroke();
  }

  // Spiral binding dots on left
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = '#252225';
    ctx.beginPath();
    ctx.arc(22, 46 + i * 52, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Helm Ojol Hijau-Hitam 3D (#2D6B3C + visor gelap #17191E + outline #140017).
 */
export const OjolHelmet3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Shell helm hijau */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.36, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.68]} />
        <meshToonMaterial color="#2D6B3C" gradientMap={gradientMap} />
      </mesh>
      <mesh scale={1.06}>
        <sphereGeometry args={[0.36, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.68]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>
      {/* Strip hitam atas helm */}
      <mesh position={[0, 0.03, 0]} scale={[0.32, 1.03, 1.03]}>
        <sphereGeometry args={[0.36, 20, 18, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshToonMaterial color="#181C21" gradientMap={gradientMap} />
      </mesh>
      {/* Visor gelap depan */}
      <mesh position={[0, 0.01, 0.05]} rotation={[0.1, 0, 0]}>
        <cylinderGeometry args={[0.365, 0.365, 0.17, 24, 1, true, -Math.PI * 0.36, Math.PI * 0.72]} />
        <meshToonMaterial color="#161920" side={THREE.DoubleSide} gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};

/**
 * Jaket Ojol Basah 3D tergantung di belakang pintu kayu + tetes air animasi jatuh ke genangan lantai!
 */
export const WetJacketDoorSet3D: React.FC<{ frame: number }> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const sway = Math.sin(frame * 0.045) * 0.025;

  return (
    <group>
      {/* Dinding kamar kos gelap & sempit */}
      <mesh position={[0, 1.5, -0.55]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshToonMaterial color="#474652" gradientMap={gradientMap} />
      </mesh>
      {/* Lantai keramik dingin */}
      <mesh position={[0, -0.95, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshToonMaterial color="#58545A" gradientMap={gradientMap} />
      </mesh>

      {/* Pintu kayu kamar kos */}
      <group position={[0, 1.25, -0.32]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[2.55, 4.45, 0.12]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.02, 1.01, 1.3]}>
          <boxGeometry args={[2.55, 4.45, 0.12]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Gagang pintu */}
        <mesh position={[0.98, -0.15, 0.12]} castShadow>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshToonMaterial color="#B8A98E" gradientMap={gradientMap} />
        </mesh>
        {/* Gantungan paku besi */}
        <mesh position={[0, 1.08, 0.12]}>
          <cylinderGeometry args={[0.035, 0.035, 0.18, 12]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>

        {/* JAKET OJOL BASAH TERGANTUNG (bergoyang lembut!) */}
        <group position={[0, 1.02, 0.2]} rotation={[0, 0, sway]}>
          {/* Kerah hitam */}
          <mesh position={[0, -0.08, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.3, 0.2, 20]} />
            <meshToonMaterial color="#181C21" gradientMap={gradientMap} />
          </mesh>
          {/* Badan jaket hijau ojol (#2D6B3C) */}
          <mesh position={[0, -0.78, 0.02]} castShadow>
            <cylinderGeometry args={[0.42, 0.56, 1.32, 24]} />
            <meshToonMaterial color="#2D6B3C" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, -0.78, 0.02]} scale={[1.05, 1.02, 1.08]}>
            <cylinderGeometry args={[0.42, 0.56, 1.32, 24]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>
          {/* Strip reflektif perak melengkung khas ojol */}
          <mesh position={[0, -0.52, 0.02]}>
            <cylinderGeometry
              args={[0.468, 0.48, 0.1, 28, 1, true, -Math.PI * 0.36, Math.PI * 0.72]}
            />
            <meshBasicMaterial color="#DCE4EA" side={THREE.DoubleSide} />
          </mesh>
          {/* Ritsleting depan mengikuti kemiringan badan jaket */}
          <mesh position={[0, -0.78, 0.525]} rotation={[-0.106, 0, 0]}>
            <boxGeometry args={[0.052, 1.28, 0.036]} />
            <meshBasicMaterial color="#161A20" />
          </mesh>
          {/* Lengan jaket kiri & kanan menggantung lemas */}
          <mesh position={[-0.48, -0.72, 0]} rotation={[0, 0, -0.14]} castShadow>
            <cylinderGeometry args={[0.14, 0.12, 1.15, 16]} />
            <meshToonMaterial color="#1C2227" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[-0.48, -0.72, 0]} rotation={[0, 0, -0.14]} scale={[1.12, 1.02, 1.12]}>
            <cylinderGeometry args={[0.14, 0.12, 1.15, 16]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>
          <mesh position={[0.48, -0.72, 0]} rotation={[0, 0, 0.14]} castShadow>
            <cylinderGeometry args={[0.14, 0.12, 1.15, 16]} />
            <meshToonMaterial color="#1C2227" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.48, -0.72, 0]} rotation={[0, 0, 0.14]} scale={[1.12, 1.02, 1.12]}>
            <cylinderGeometry args={[0.14, 0.12, 1.15, 16]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>

          {/* 3 TETES AIR HUJAN MENETES DARI UJUNG JAKET BASAH! */}
          {[-0.36, 0.06, 0.42].map((dx, idx) => {
            const cycle = ((frame * 0.032 + idx * 0.34) % 1);
            const dropY = -1.42 - cycle * 1.65;
            const dropScale = cycle < 0.12 ? 0.5 + cycle * 4 : 1.0;
            return (
              <mesh
                key={idx}
                position={[dx, dropY, 0.25]}
                scale={[0.035 * dropScale, 0.065 * dropScale, 0.035 * dropScale]}
              >
                <sphereGeometry args={[1, 10, 10]} />
                <meshBasicMaterial color="#CFE7F5" transparent opacity={0.85} />
              </mesh>
            );
          })}
        </group>
      </group>

      {/* Genangan air tipis di lantai + riak konsentris setiap tetesan */}
      <group position={[0, -0.94, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <circleGeometry args={[0.72, 28]} />
          <meshBasicMaterial color="#27323F" transparent opacity={0.58} />
        </mesh>
        {[0, 1].map((rIdx) => {
          const rCycle = ((frame * 0.032 + rIdx * 0.5) % 1);
          return (
            <mesh key={rIdx} position={[rIdx === 0 ? -0.15 : 0.22, 0, 0.005]}>
              <ringGeometry args={[0.04 + rCycle * 0.28, 0.06 + rCycle * 0.28, 24]} />
              <meshBasicMaterial
                color="#CFE7F5"
                transparent
                opacity={0.55 * (1 - rCycle)}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

/**
 * Set Meja Buku Catatan Shift Malam + Helm Ojol 3D + Pulpen.
 */
export const ShiftNotebookSet3D: React.FC<{ highlightProgress: number }> = ({
  highlightProgress,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const noteTex = useMemo(
    () => createShiftNotebookTexture(highlightProgress),
    [highlightProgress],
  );

  return (
    <group>
      {/* Permukaan meja kayu */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshToonMaterial map={wood} gradientMap={gradientMap} />
      </mesh>

      {/* Buku Catatan Shift Malam 3D terbuka */}
      <group position={[-0.12, 0.04, 0.08]} rotation={[-Math.PI / 2, 0, -0.06]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.05, 2.65, 0.05]} />
          <meshToonMaterial map={noteTex} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.02, 1.015, 1.5]}>
          <boxGeometry args={[2.05, 2.65, 0.05]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      </group>

      {/* Pulpen di samping buku */}
      <group position={[1.12, 0.06, 0.55]} rotation={[0, -0.35, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.032, 0.032, 0.95, 12]} />
          <meshToonMaterial color="#25354A" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Helm Ojol 3D di pojok kanan atas meja */}
      <OjolHelmet3D position={[1.38, 0.26, -0.78]} rotationY={-0.65} scale={1.15} />
    </group>
  );
};

/**
 * Set Kamar Kos Sempit Kakak di Malam Hujan Deras: jendela hujan deras 30 tetes,
 * pintu kayu di belakang, meja sempit dengan helm ojol, lampu kamar temaram.
 */
export const RainyKosSet3D: React.FC<{
  frame: number;
  showTable?: boolean;
  showHelmetOnDesk?: boolean;
}> = ({ frame, showTable = true, showHelmetOnDesk = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshToonMaterial color="#4A474E" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding kamar kos sempit */}
      <mesh position={[0, 3.0, -3.1]} receiveShadow>
        <planeGeometry args={[14, 8]} />
        <meshToonMaterial color="#504F5C" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-3.1, 3.0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshToonMaterial color="#42414E" gradientMap={gradientMap} />
      </mesh>

      {/* Jendela Malam Hujan Deras */}
      <group position={[0.15, 2.55, -3.02]}>
        <mesh position={[0, 0, -0.04]}>
          <planeGeometry args={[2.8, 2.0]} />
          <meshBasicMaterial color="#141C2E" />
        </mesh>
        {/* 30 tetes hujan deras miring animasi */}
        <group position={[0, 0, 0.01]}>
          {Array.from({ length: 30 }).map((_, i) => {
            const rx = -1.28 + ((i * 0.31) % 2.56);
            const speed = 0.095 + (i % 4) * 0.02;
            const ry = 0.94 - (((frame * speed + i * 0.19) % 1) * 1.88);
            return (
              <mesh key={i} position={[rx, ry, 0]} rotation={[0, 0, -0.22]}>
                <planeGeometry args={[0.022, 0.3]} />
                <meshBasicMaterial color="#CFE2F2" transparent opacity={0.62} />
              </mesh>
            );
          })}
        </group>
        {/* Bingkai jendela */}
        {[
          { pos: [0, 1.02, 0.04], size: [3.0, 0.14, 0.14] },
          { pos: [0, -1.02, 0.04], size: [3.0, 0.16, 0.2] },
          { pos: [-1.43, 0, 0.04], size: [0.14, 2.16, 0.14] },
          { pos: [1.43, 0, 0.04], size: [0.14, 2.16, 0.14] },
          { pos: [0, 0, 0.04], size: [0.09, 2.04, 0.12] },
        ].map((b, idx) => (
          <group key={idx} position={b.pos as [number, number, number]}>
            <mesh>
              <boxGeometry args={b.size as [number, number, number]} />
              <meshToonMaterial color="#8A857E" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.02, 1.08, 1.08]}>
              <boxGeometry args={b.size as [number, number, number]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Meja Kos Sempit */}
      {showTable ? (
        <group position={[0, 0.56, 0.72]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[3.3, 0.12, 1.65]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.068, 0.83]}>
            <boxGeometry args={[3.32, 0.024, 0.024]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>
          {showHelmetOnDesk ? (
            <OjolHelmet3D position={[0.72, 0.28, -0.02]} rotationY={-0.5} scale={0.78} />
          ) : null}
        </group>
      ) : null}
    </group>
  );
};
