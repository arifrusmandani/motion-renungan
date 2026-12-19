import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#221B16';

const ToonBox28: React.FC<{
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

/**
 * SET 1: RUANG TAMU JADUL RUMAH MASA KECIL (Shots 1..4, 6..11)
 * Satu set yang sama dipakai di masa kecil (kamera rendah, ruangan terasa luas & tinggi)
 * dan masa kini (kamera tinggi, ruangan terasa sempit, rendah, dan sunyi).
 */
export const RuangTamuJadulRumahKecilSet3D: React.FC<{
  frame: number;
  eraMode?: 'present' | 'childhood';
  showTravelBag?: boolean;
  showTeaOnTable?: boolean;
}> = ({
  frame,
  eraMode = 'present',
  showTravelBag = true,
  showTeaOnTable = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Tekstur lantai tegel jadul krem-abu khas rumah Indonesia 90an-2000an
  const tileTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#D6CEBC';
      ctx.fillRect(0, 0, 512, 512);
      const step = 64;
      for (let y = 0; y < 512; y += step) {
        for (let x = 0; x < 512; x += step) {
          const alt = ((x / step) + (y / step)) % 2 === 0;
          ctx.fillStyle = alt ? '#DCD4C2' : '#D0C7B4';
          ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
          // Bintik teraso halus deterministik
          ctx.fillStyle = 'rgba(110, 98, 82, 0.14)';
          for (let d = 0; d < 6; d++) {
            const dx = ((x * 13 + y * 7 + d * 29) % (step - 10)) + 5;
            const dy = ((x * 5 + y * 19 + d * 17) % (step - 10)) + 5;
            ctx.fillRect(x + dx, y + dy, 3, 3);
          }
        }
      }
      ctx.strokeStyle = '#AEA38E';
      ctx.lineWidth = 2;
      for (let i = 0; i <= 512; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 512);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.2, 3.2);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Tekstur strip garis pensil tinggi badan transparan langsung di atas cat dinding ruang tamu!
  const wallMarksTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 256, 512);
      // Garis pensil grafit sesuai era
      const marks =
        eraMode === 'childhood'
          ? [
              { y: 420, label: '2007 - 6 th' },
              { y: 365, label: '2009 - 8 th' },
            ]
          : [
              { y: 420, label: '2007 - 6 th' },
              { y: 365, label: '2009 - 8 th' },
              { y: 300, label: '2012 - 11 th' },
              { y: 235, label: '2015 - 14 th' },
              { y: 175, label: '2018 - 17 th' },
              { y: 120, label: '2021 Merantau' },
            ];

      ctx.strokeStyle = '#3C3732';
      ctx.fillStyle = '#3F3934';
      ctx.lineWidth = 4;
      ctx.font = 'bold 20px serif';
      marks.forEach((m, idx) => {
        ctx.beginPath();
        ctx.moveTo(16, m.y);
        ctx.lineTo(104, m.y + (idx % 2 === 0 ? -1 : 1));
        ctx.stroke();
        ctx.fillText(m.label, 114, m.y + 6);
      });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [eraMode]);

  // Tekstur foto keluarga jadul berbingkai kayu
  const familyPhotoTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#D9C8AA';
      ctx.fillRect(0, 0, 256, 192);
      // Langit & latar rumah sepia hangat
      ctx.fillStyle = '#C9B38E';
      ctx.fillRect(14, 14, 228, 164);
      // Siluet hangat Bapak tinggi + Ibu + Anak kecil
      ctx.fillStyle = '#5F4938';
      ctx.beginPath();
      ctx.arc(92, 68, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(66, 94, 52, 82);
      ctx.fillStyle = '#6E5643';
      ctx.beginPath();
      ctx.arc(162, 82, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(140, 104, 44, 72);
      // Anak kecil di tengah
      ctx.fillStyle = '#7F654F';
      ctx.beginPath();
      ctx.arc(127, 118, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(110, 134, 34, 42);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Tekstur jam dinding bundar kayu klasik
  const clockTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#F7F1E1';
      ctx.beginPath();
      ctx.arc(128, 128, 120, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5D3C24';
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.fillStyle = '#2A211B';
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const tx = 128 + Math.sin(ang) * 92;
        const ty = 128 - Math.cos(ang) * 92;
        ctx.beginPath();
        ctx.arc(tx, ty, i % 3 === 0 ? 7 : 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Jarum jam 16:40 (sore tenang)
      ctx.strokeStyle = '#241C16';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(175, 162);
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(68, 162);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const pendulumSwing = Math.sin(frame * 0.085) * 0.16;
  const upperWallColor = eraMode === 'childhood' ? '#EFE6D5' : '#E5DBC7';
  const dadoWallColor = eraMode === 'childhood' ? '#A4BC9F' : '#8FA38E';

  return (
    <group>
      {/* Lantai tegel ruang tamu */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 6.2]} />
        <meshToonMaterial color="#FFFFFF" map={tileTex} gradientMap={gradientMap} />
      </mesh>

      {/* Langit-langit plafon kayu rendah (kunci kontras skala kamera anak vs dewasa!) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.68, 0]}>
        <planeGeometry args={[6.4, 6.2]} />
        <meshToonMaterial color="#DFD4BE" gradientMap={gradientMap} />
      </mesh>
      {/* Balok kaso kayu plafon */}
      {[-1.8, -0.6, 0.6, 1.8].map((bz, idx) => (
        <ToonBox28
          key={idx}
          args={[6.2, 0.12, 0.14]}
          color="#6A452C"
          position={[0, 2.62, bz]}
          castShadow={false}
        />
      ))}

      {/* === DINDING BELAKANG (z = -2.1) dengan celah PINTU KUSEN di x = -1.05 === */}
      {/* Segmen dinding kiri pintu */}
      <ToonBox28 args={[1.65, 2.7, 0.14]} color={upperWallColor} position={[-2.35, 1.35, -2.1]} castShadow={false} />
      <ToonBox28 args={[1.65, 0.96, 0.15]} color={dadoWallColor} position={[-2.35, 0.48, -2.09]} castShadow={false} />
      {/* Segmen dinding atas kusen pintu */}
      <ToonBox28 args={[1.1, 0.62, 0.14]} color={upperWallColor} position={[-1.05, 2.39, -2.1]} castShadow={false} />
      {/* Segmen dinding kanan kusen pintu (luas untuk kursi tamu, foto, jam dinding) */}
      <ToonBox28 args={[3.75, 2.7, 0.14]} color={upperWallColor} position={[1.35, 1.35, -2.1]} castShadow={false} />
      <ToonBox28 args={[3.75, 0.96, 0.15]} color={dadoWallColor} position={[1.35, 0.48, -2.09]} castShadow={false} />
      {/* Lis kayu pemisah dado dinding */}
      <ToonBox28 args={[3.75, 0.045, 0.04]} color="#6E492D" position={[1.35, 0.97, -2.01]} castShadow={false} />

      {/* Ruang lorong hangat di balik kusen pintu (kedalaman ruangan!) */}
      <ToonBox28 args={[1.5, 2.4, 0.1]} color="#D6C4A8" position={[-1.05, 1.2, -3.2]} castShadow={false} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.05, 0.002, -2.65]}>
        <planeGeometry args={[1.5, 1.2]} />
        <meshToonMaterial color="#C8BCA6" gradientMap={gradientMap} />
      </mesh>
      {/* Cahaya lampu/jendela hangat dari lorong belakang */}
      <pointLight position={[-1.05, 2.0, -2.65]} intensity={0.65} distance={4.5} color="#FFD799" />

      {/* === KUSEN PINTU KAYU JATI IKONIK (x = -1.05, z = -2.06) === */}
      <group position={[-1.05, 0, -2.04]}>
        {/* Tiang kusen kiri & kanan */}
        <ToonBox28 args={[0.12, 2.12, 0.18]} color="#5C3A21" map={woodTex} position={[-0.48, 1.06, 0]} outline />
        <ToonBox28 args={[0.12, 2.12, 0.18]} color="#5C3A21" map={woodTex} position={[0.48, 1.06, 0]} outline />
        {/* Ambang atas kusen */}
        <ToonBox28 args={[1.12, 0.13, 0.19]} color="#5C3A21" map={woodTex} position={[0, 2.12, 0]} outline />
        {/* Daun pintu kayu sedikit terbuka ke dalam */}
        <group position={[-0.42, 1.02, -0.04]} rotation={[0, -0.78, 0]}>
          <ToonBox28 args={[0.84, 2.02, 0.05]} color="#6E4629" map={woodTex} position={[0.42, 0, 0]} outline />
          <ToonBox28 args={[0.62, 0.72, 0.065]} color="#5C3A21" position={[0.42, 0.42, 0]} />
          <ToonBox28 args={[0.62, 0.68, 0.065]} color="#5C3A21" position={[0.42, -0.42, 0]} />
        </group>
      </group>

      {/* Panel dinding persis di samping kanan kusen pintu — DERETAN GARIS PENSIL TINGGI BADAN (transparan menyatu cat tembok)! */}
      <mesh position={[-0.31, 1.15, -2.012]}>
        <planeGeometry args={[0.42, 1.56]} />
        <meshBasicMaterial map={wallMarksTex} transparent depthWrite={false} />
      </mesh>

      {/* === DINDING KIRI (x = -3.05) + MEJA TV TABUNG JADUL === */}
      <ToonBox28 args={[0.14, 2.7, 6.2]} color={upperWallColor} position={[-3.05, 1.35, 0.6]} castShadow={false} />
      <ToonBox28 args={[0.15, 0.96, 6.2]} color={dadoWallColor} position={[-3.04, 0.48, 0.6]} castShadow={false} />

      {/* Bufet kayu & TV tabung klasik di sisi kiri */}
      <group position={[-2.58, 0, -0.55]}>
        <ToonBox28 args={[0.62, 0.68, 1.28]} color="#6A452B" map={woodTex} position={[0, 0.34, 0]} outline />
        {/* TV Tabung jadul abu-abu */}
        <ToonBox28 args={[0.46, 0.44, 0.56]} color="#575C62" position={[0.02, 0.9, 0.05]} outline />
        <mesh position={[0.255, 0.92, 0.05]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.44, 0.34]} />
          <meshBasicMaterial color="#252B31" />
        </mesh>
        {/* Antena TV kelinci V */}
        <mesh position={[0.02, 1.24, -0.02]} rotation={[0.35, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.32, 6]} />
          <meshBasicMaterial color="#2E3236" />
        </mesh>
        <mesh position={[0.02, 1.24, 0.12]} rotation={[-0.35, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.32, 6]} />
          <meshBasicMaterial color="#2E3236" />
        </mesh>
      </group>

      {/* === DINDING KANAN (x = 3.05) + JENDELA TIRAI RENDA & CAHAYA SORE === */}
      <ToonBox28 args={[0.14, 2.7, 6.2]} color={upperWallColor} position={[3.05, 1.35, 0.6]} castShadow={false} />
      <ToonBox28 args={[0.15, 0.96, 6.2]} color={dadoWallColor} position={[3.04, 0.48, 0.6]} castShadow={false} />

      {/* Jendela besar kayu jati + sinar emas sore + tirai tipis krem */}
      <group position={[2.96, 1.48, -0.25]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[1.52, 1.36]} />
          <meshBasicMaterial color={eraMode === 'childhood' ? '#FFF1C2' : '#F2C98A'} />
        </mesh>
        {/* Kusen jendela salib */}
        <ToonBox28 args={[1.64, 0.08, 0.08]} color="#5E3C23" position={[0, 0.68, 0.03]} />
        <ToonBox28 args={[1.64, 0.08, 0.08]} color="#5E3C23" position={[0, -0.68, 0.03]} />
        <ToonBox28 args={[0.08, 1.44, 0.08]} color="#5E3C23" position={[-0.78, 0, 0.03]} />
        <ToonBox28 args={[0.08, 1.44, 0.08]} color="#5E3C23" position={[0.78, 0, 0.03]} />
        <ToonBox28 args={[0.05, 1.36, 0.06]} color="#5E3C23" position={[0, 0, 0.03]} />
        {/* Tirai renda tipis kiri & kanan */}
        <ToonBox28 args={[0.38, 1.56, 0.04]} color="#F5ECD8" position={[-0.68, -0.06, 0.08]} />
        <ToonBox28 args={[0.38, 1.56, 0.04]} color="#F5ECD8" position={[0.68, -0.06, 0.08]} />
      </group>

      {/* Berkas cahaya matahari sore miring masuk ruang tamu */}
      <mesh position={[1.45, 1.15, -0.25]} rotation={[0, 0, 0.58]}>
        <planeGeometry args={[2.2, 1.25]} />
        <meshBasicMaterial
          color={eraMode === 'childhood' ? '#FFE8A6' : '#F6C67E'}
          transparent
          opacity={eraMode === 'childhood' ? 0.15 : 0.1}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* === KURSI KAYU TUA + MEJA KACA RUANG TAMU (x = 1.05, z = -1.25) === */}
      {/* Sofa panjang kayu jati + bantalan krem/batik */}
      <group position={[1.15, 0, -1.48]}>
        <ToonBox28 args={[1.46, 0.1, 0.62]} color="#6B4429" map={woodTex} position={[0, 0.36, 0]} outline />
        <ToonBox28 args={[1.42, 0.12, 0.56]} color="#C89B6E" position={[0, 0.45, 0.02]} />
        <ToonBox28 args={[1.46, 0.56, 0.09]} color="#6B4429" map={woodTex} position={[0, 0.68, -0.26]} outline />
        <ToonBox28 args={[1.38, 0.42, 0.08]} color="#D2A77B" position={[0, 0.68, -0.19]} />
        {/* Sandaran tangan & 4 kaki */}
        <ToonBox28 args={[0.09, 0.36, 0.62]} color="#5C3A21" position={[-0.7, 0.48, 0]} />
        <ToonBox28 args={[0.09, 0.36, 0.62]} color="#5C3A21" position={[0.7, 0.48, 0]} />
        {[-0.68, 0.68].map((kx) =>
          [-0.25, 0.25].map((kz) => (
            <ToonBox28 key={`${kx}_${kz}`} args={[0.07, 0.36, 0.07]} color="#54341D" position={[kx, 0.18, kz]} />
          )),
        )}
      </group>

      {/* Kursi tunggal kayu di sebelah kanan meja */}
      <group position={[2.22, 0, -0.35]} rotation={[0, -Math.PI / 2, 0]}>
        <ToonBox28 args={[0.66, 0.1, 0.58]} color="#6B4429" map={woodTex} position={[0, 0.36, 0]} outline />
        <ToonBox28 args={[0.6, 0.1, 0.52]} color="#C89B6E" position={[0, 0.44, 0.02]} />
        <ToonBox28 args={[0.66, 0.52, 0.08]} color="#6B4429" map={woodTex} position={[0, 0.66, -0.24]} outline />
        {[-0.28, 0.28].map((kx) =>
          [-0.22, 0.22].map((kz) => (
            <ToonBox28 key={`${kx}_${kz}`} args={[0.06, 0.36, 0.06]} color="#54341D" position={[kx, 0.18, kz]} />
          )),
        )}
      </group>

      {/* Meja Kaca Ruang Tamu + Kaleng Biskuit Biru / Cangkir Teh */}
      <group position={[1.15, 0, -0.35]}>
        <ToonBox28 args={[1.05, 0.06, 0.66]} color="#634027" map={woodTex} position={[0, 0.46, 0]} outline />
        <mesh position={[0, 0.495, 0]}>
          <boxGeometry args={[0.96, 0.015, 0.58]} />
          <meshToonMaterial color="#BDD2D6" transparent opacity={0.62} gradientMap={gradientMap} />
        </mesh>
        {[-0.45, 0.45].map((kx) =>
          [-0.26, 0.26].map((kz) => (
            <ToonBox28 key={`${kx}_${kz}`} args={[0.06, 0.46, 0.06]} color="#54341D" position={[kx, 0.23, kz]} />
          )),
        )}
        {/* Kaleng biskuit bundar biru khas ruang tamu Indonesia */}
        <mesh position={[0.25, 0.57, -0.06]} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.13, 18]} />
          <meshToonMaterial color="#2C5E8A" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.25, 0.638, -0.06]}>
          <cylinderGeometry args={[0.114, 0.114, 0.015, 18]} />
          <meshToonMaterial color="#D9B45A" gradientMap={gradientMap} />
        </mesh>
        {/* Opsional: 2 cangkir teh hangat di atas meja saat adegan akhir */}
        {showTeaOnTable ? (
          <group position={[-0.18, 0.51, 0.04]}>
            <ToonBox28 args={[0.36, 0.024, 0.24]} color="#5E3A21" position={[0, 0.012, 0]} />
            {[-0.08, 0.08].map((cx, i) => (
              <mesh key={i} position={[cx, 0.065, 0]} castShadow>
                <cylinderGeometry args={[0.044, 0.036, 0.085, 14]} />
                <meshToonMaterial color="#F6EFE2" gradientMap={gradientMap} />
              </mesh>
            ))}
          </group>
        ) : null}
      </group>

      {/* === DEKORASI DINDING BELAKANG: FOTO KELUARGA & JAM DINDING KAYU === */}
      {/* Bingkai foto keluarga jadul */}
      <group position={[0.85, 1.62, -2.01]}>
        <ToonBox28 args={[0.62, 0.48, 0.04]} color="#583720" position={[0, 0, 0]} outline />
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[0.52, 0.39]} />
          <meshBasicMaterial map={familyPhotoTex} />
        </mesh>
      </group>

      {/* Jam dinding kayu + bandul berayun */}
      <group position={[1.82, 1.72, -2.0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.06, 22]} />
          <meshToonMaterial color="#583720" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <circleGeometry args={[0.2, 22]} />
          <meshBasicMaterial map={clockTex} />
        </mesh>
        {/* Bandul jam berayun halus */}
        <group position={[0, -0.2, 0.02]} rotation={[0, 0, pendulumSwing]}>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.016, 0.2, 0.016]} />
            <meshBasicMaterial color="#C89F48" />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <sphereGeometry args={[0.036, 12, 10]} />
            <meshToonMaterial color="#D9B152" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* === PROP ERA-SPESIFIK: TAS RANSEL MERANTAU (Present) vs MAINAN MOBIL KAYU (Childhood) === */}
      {eraMode === 'present' && showTravelBag ? (
        <group position={[-0.22, 0, 0.55]} rotation={[0, 0.32, 0]}>
          {/* Tas duffel / ransel merantau ditaruh di lantai ruang tamu */}
          <ToonBox28 args={[0.48, 0.32, 0.28]} color="#3A5068" position={[0, 0.16, 0]} outline />
          <ToonBox28 args={[0.34, 0.16, 0.05]} color="#2B3D50" position={[0, 0.15, 0.15]} />
          <ToonBox28 args={[0.22, 0.04, 0.04]} color="#222A33" position={[0, 0.33, 0]} />
        </group>
      ) : null}

      {eraMode === 'childhood' ? (
        <group position={[0.25, 0, 0.25]} rotation={[0, -0.55, 0]}>
          {/* Mainan truk kayu warna-warni masa kecil di lantai */}
          <ToonBox28 args={[0.34, 0.12, 0.18]} color="#D6523A" position={[0, 0.11, 0]} outline />
          <ToonBox28 args={[0.14, 0.14, 0.17]} color="#E6B344" position={[0.1, 0.2, 0]} outline />
          {[-0.1, 0.1].map((wx) =>
            [-0.1, 0.1].map((wz) => (
              <mesh key={`${wx}_${wz}`} position={[wx, 0.05, wz]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 0.03, 12]} />
                <meshToonMaterial color="#2C2824" gradientMap={gradientMap} />
              </mesh>
            )),
          )}
        </group>
      ) : null}
    </group>
  );
};

/**
 * SET 2: MACRO KUSEN PINTU & GARIS PENSIL TINGGI BADAN (Shot 5)
 * Close-up tajam deretan garis pensil Bapak dari umur 6 tahun sampai berhenti di tahun merantau!
 */
export const KusenGarisTinggiMacroSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const marksBoardTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1536;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Dinding plester krem hangat jadul dengan tekstur halus
      const grad = ctx.createLinearGradient(0, 0, 1024, 1536);
      grad.addColorStop(0, '#EFE6D4');
      grad.addColorStop(0.55, '#E7DCC6');
      grad.addColorStop(1, '#DDD0B8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 1536);

      // Grain plester halus deterministik
      ctx.fillStyle = 'rgba(110, 90, 68, 0.055)';
      for (let i = 0; i < 650; i++) {
        const gx = (i * 197) % 1024;
        const gy = (i * 313) % 1536;
        ctx.fillRect(gx, gy, 4, 4);
      }

      // Garis pembatas vertikal halus di sisi kiri (berbatasan langsung dengan kusen kayu)
      ctx.fillStyle = 'rgba(65, 42, 24, 0.16)';
      ctx.fillRect(0, 0, 26, 1536);

      // Ruang kosong di atas garis terakhir — memberi kontras visual "berhenti sejak merantau"
      ctx.save();
      ctx.fillStyle = 'rgba(115, 92, 68, 0.42)';
      ctx.font = 'italic 30px Georgia, serif';
      ctx.fillText('— tak ada garis lagi setelah ini —', 120, 185);
      ctx.restore();

      const entries = [
        {
          y: 350,
          year: '2021',
          age: 'Berangkat Merantau',
          cm: '172 cm',
          highlight: true,
        },
        { y: 545, year: '2018', age: 'Umur 17 th', cm: '168 cm', highlight: false },
        { y: 745, year: '2015', age: 'Umur 14 th', cm: '158 cm', highlight: false },
        { y: 955, year: '2012', age: 'Umur 11 th', cm: '141 cm', highlight: false },
        { y: 1165, year: '2009', age: 'Umur 8 th', cm: '124 cm', highlight: false },
        { y: 1365, year: '2007', age: 'Umur 6 th', cm: '110 cm', highlight: false },
      ];

      entries.forEach((e, idx) => {
        if (e.highlight) {
          // Sorotan lembut hangat pada garis terakhir 2021
          ctx.fillStyle = 'rgba(218, 168, 86, 0.22)';
          ctx.fillRect(34, e.y - 62, 920, 118);
        }

        // Garis pensil grafit tegas agak organik seperti coretan tangan Bapak
        ctx.strokeStyle = e.highlight ? '#2B241E' : '#3E3730';
        ctx.lineWidth = e.highlight ? 10 : 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(32, e.y);
        ctx.lineTo(310, e.y + (idx % 2 === 0 ? -3 : 3));
        ctx.stroke();

        // Goresan pensil kedua tipis (khas pensil tumpul)
        ctx.strokeStyle = 'rgba(62, 55, 48, 0.45)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(40, e.y + 5);
        ctx.lineTo(295, e.y + 3);
        ctx.stroke();

        // Tahun & keterangan tulisan tangan pensil
        ctx.fillStyle = e.highlight ? '#5C2C16' : '#362F28';
        ctx.font = e.highlight ? 'bold 48px Georgia, serif' : 'bold 44px Georgia, serif';
        ctx.fillText(e.year, 345, e.y - 2);

        ctx.fillStyle = e.highlight ? '#6E351B' : '#4C4339';
        ctx.font = e.highlight ? 'italic bold 38px Georgia, serif' : 'italic 36px Georgia, serif';
        ctx.fillText(e.age, 495, e.y - 4);

        ctx.fillStyle = '#6D6153';
        ctx.font = '30px monospace';
        ctx.fillText(e.cm, 345, e.y + 38);
      });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Cahaya sore tipis bergerak lembut menyapu garis pensil
  const sunShift = Math.sin(frame * 0.02) * 0.08;

  return (
    <group>
      {/* Dinding plester bergaris pensil tinggi badan */}
      <mesh position={[0.26, 0, 0]} receiveShadow>
        <planeGeometry args={[1.65, 2.48]} />
        <meshBasicMaterial map={marksBoardTex} />
      </mesh>

      {/* Kusen pintu kayu jati kokoh di sisi kiri frame */}
      <ToonBox28
        args={[0.42, 2.65, 0.24]}
        color="#5A3820"
        map={woodTex}
        position={[-0.76, 0, 0.08]}
        outline
      />
      {/* Garis ukir profil kusen */}
      <ToonBox28
        args={[0.04, 2.65, 0.27]}
        color="#472B17"
        position={[-0.57, 0, 0.09]}
      />

      {/* Berkas sinar emas sore lembut menyapu dinding kusen */}
      <mesh position={[0.15 + sunShift, 0.35, 0.06]} rotation={[0, 0, -0.32]}>
        <planeGeometry args={[2.4, 0.72]} />
        <meshBasicMaterial
          color="#FFD88C"
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};
