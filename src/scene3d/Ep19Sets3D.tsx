import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#241812';

const ToonBox19: React.FC<{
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
 * Helper: Radio Transistor Kayu Tua khas Mbah Kakung
 */
const RadioKayuTua3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  playing?: boolean;
  frame: number;
}> = ({ position, rotationY = 0, playing = true, frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Bodi kayu jati tua */}
      <ToonBox19 args={[0.3, 0.19, 0.13]} color="#6E4427" position={[0, 0.095, 0]} outline />
      {/* Kisi-kisi speaker kain krem-emas di kiri */}
      <mesh position={[-0.045, 0.095, 0.068]}>
        <planeGeometry args={[0.16, 0.12]} />
        <meshToonMaterial color="#D9C598" gradientMap={gradientMap} />
      </mesh>
      {[-0.03, 0, 0.03].map((gy, idx) => (
        <mesh key={idx} position={[-0.045, 0.095 + gy, 0.07]}>
          <planeGeometry args={[0.15, 0.008]} />
          <meshBasicMaterial color="#7D623C" />
        </mesh>
      ))}
      {/* Panel frekuensi AM & jarum merah di kanan */}
      <mesh position={[0.088, 0.115, 0.068]}>
        <planeGeometry args={[0.075, 0.045]} />
        <meshBasicMaterial color={playing ? '#FFF0C2' : '#4E473D'} />
      </mesh>
      <mesh position={[0.085, 0.115, 0.07]}>
        <planeGeometry args={[0.006, 0.04]} />
        <meshBasicMaterial color="#C8342E" />
      </mesh>
      {/* Dua knop putar */}
      <mesh position={[0.068, 0.055, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 0.016, 12]} />
        <meshToonMaterial color="#2C2622" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.11, 0.055, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 0.016, 12]} />
        <meshToonMaterial color="#2C2622" gradientMap={gradientMap} />
      </mesh>
      {/* Antena teleskopik perak */}
      <mesh position={[0.11, 0.34, -0.02]} rotation={[0, 0, -0.22]}>
        <cylinderGeometry args={[0.005, 0.007, 0.36, 8]} />
        <meshBasicMaterial color="#C8D0D8" />
      </mesh>
      {/* Gelombang halus lembut saat radio menyala */}
      {playing ? (
        [0, 1].map((w) => {
          const p = ((frame * 0.032 + w * 0.5) % 1);
          return (
            <mesh
              key={w}
              position={[-0.04, 0.24 + p * 0.22, 0.04]}
              scale={[0.8 + p * 0.9, 0.8 + p * 0.9, 1]}
            >
              <ringGeometry args={[0.035, 0.046, 16, 1, 0.3, Math.PI * 0.8]} />
              <meshBasicMaterial
                color="#FFE7A8"
                transparent
                opacity={Math.sin(p * Math.PI) * 0.55}
              />
            </mesh>
          );
        })
      ) : null}
    </group>
  );
};

/**
 * Helper: Piring Ketela Rebus Hangat Mengepul (Telo Godhog)
 */
const TeloGodhogPlate3D: React.FC<{
  position: [number, number, number];
  scale?: number;
  steaming?: boolean;
  frame: number;
}> = ({ position, scale = 1, steaming = true, frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Piring keramik putih-hijau klasik desa */}
      <mesh position={[0, 0.015, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.12, 0.028, 20]} />
        <meshToonMaterial color="#F6F2E8" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.028, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.125, 0.142, 20]} />
        <meshBasicMaterial color="#4C7D5A" />
      </mesh>
      {/* 4 Potong Ketela Rebus (kulit ungu-cokelat & daging kuning hangat) */}
      {[
        [-0.042, 0.052, 0.025, 0.28],
        [0.046, 0.05, -0.022, -0.45],
        [-0.008, 0.082, -0.012, 0.85],
        [0.022, 0.048, 0.052, -0.18],
      ].map(([tx, ty, tz, rot], idx) => (
        <group key={idx} position={[tx, ty, tz]} rotation={[0.12, rot, 0.18]}>
          <mesh scale={[1.38, 0.72, 0.85]} castShadow>
            <sphereGeometry args={[0.048, 14, 10]} />
            <meshToonMaterial color={idx % 2 === 0 ? '#8C434A' : '#9C5846'} gradientMap={gradientMap} />
          </mesh>
          {/* Ujung potongan daging ketela kuning hangat */}
          <mesh position={[0.058, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <circleGeometry args={[0.03, 12]} />
            <meshToonMaterial color="#F2CC68" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))}
      {/* Uap hangat naik deterministik */}
      {steaming ? (
        [0, 1, 2].map((s) => {
          const p = ((frame * 0.028 + s * 0.33) % 1);
          const sy = 0.11 + p * 0.26;
          return (
            <mesh
              key={s}
              position={[-0.045 + s * 0.045, sy, Math.sin(frame * 0.06 + s) * 0.02]}
              scale={[1 + p * 0.7, 1.2 + p * 0.8, 1]}
            >
              <sphereGeometry args={[0.026, 10, 8]} />
              <meshBasicMaterial
                color="#FFFDF5"
                transparent
                opacity={Math.sin(p * Math.PI) * 0.48}
                depthWrite={false}
              />
            </mesh>
          );
        })
      ) : null}
    </group>
  );
};

/**
 * SET 1: TERAS RUMAH JOGLO JAWA + LINCAK BAMBU & RADIO TUA (Shot 1, 2, 3, 4, 5, 7, 9, 10, 11, 12)
 */
export const TerasJogloLincakSet3D: React.FC<{
  frame: number;
  timeMood?: 'goldenAfternoon' | 'overcastQuiet' | 'warmSunset';
  radioPlaying?: boolean;
  showTeloOnLincak?: boolean;
}> = ({
  frame,
  timeMood = 'goldenAfternoon',
  radioPlaying = true,
  showTeloOnLincak = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const skyColor =
    timeMood === 'overcastQuiet'
      ? '#6D7A85'
      : timeMood === 'warmSunset'
        ? '#D98F5B'
        : '#E8BC7C';

  // Mini kalender dinding di tiang kayu kiri teras
  const miniCalTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 220;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#F7F0DC';
      ctx.fillRect(0, 0, 160, 220);
      ctx.fillStyle = '#B8302A';
      ctx.fillRect(0, 0, 160, 52);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('DESEMBER', 24, 34);
      // Baris angka + lingkaran pensil
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 5; c++) {
          ctx.fillStyle = c === 0 ? '#C62828' : '#33302B';
          ctx.fillRect(16 + c * 26, 74 + r * 30, 14, 12);
        }
        ctx.strokeStyle = '#383430';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(23, 80 + r * 30, 12, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  return (
    <group>
      {/* Langit desa sore */}
      <mesh position={[0, 3.2, -5.8]}>
        <planeGeometry args={[20, 10]} />
        <meshBasicMaterial color={skyColor} />
      </mesh>
      {/* Pepohonan hijau desa di belakang-samping */}
      {[
        [-3.6, 1.5, -3.4, 1.1],
        [3.7, 1.6, -3.2, 1.2],
        [-2.8, 1.4, -4.4, 0.95],
      ].map(([px, py, pz, r], idx) => (
        <mesh key={idx} position={[px, py, pz]}>
          <dodecahedronGeometry args={[r, 0]} />
          <meshToonMaterial color={timeMood === 'overcastQuiet' ? '#364A3E' : '#3F6B43'} gradientMap={gradientMap} />
        </mesh>
      ))}

      {/* Halaman tanah / jalan gang desa di depan teras */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 2.5]} receiveShadow>
        <planeGeometry args={[16, 5.2]} />
        <meshToonMaterial color="#7C6D5A" gradientMap={gradientMap} />
      </mesh>
      {/* Potongan rumput tepi halaman */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.2, -0.06, 2.2]}>
        <planeGeometry args={[3.5, 4.4]} />
        <meshToonMaterial color="#4D6E41" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.2, -0.06, 2.2]}>
        <planeGeometry args={[3.5, 4.4]} />
        <meshToonMaterial color="#4D6E41" gradientMap={gradientMap} />
      </mesh>

      {/* Lantai Teras Tegel Abu-Krem Klasik Jawa */}
      <ToonBox19
        args={[6.2, 0.16, 3.4]}
        color="#B8B09E"
        position={[0, -0.08, -0.35]}
        castShadow={false}
      />
      {[-2.0, -1.0, 0, 1.0, 2.0].map((gx) => (
        <mesh key={gx} position={[gx, 0.004, -0.35]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.016, 3.35]} />
          <meshBasicMaterial color="#948B79" />
        </mesh>
      ))}

      {/* Dinding Depan Rumah Jawa (Gebyok Kayu Jati Hangat) */}
      <mesh position={[0, 1.78, -1.88]} receiveShadow>
        <boxGeometry args={[6.2, 3.56, 0.2]} />
        <meshToonMaterial map={woodTex} color="#765133" gradientMap={gradientMap} />
      </mesh>

      {/* Pintu Kayu Ganda Rumah Jawa di Kanan-Tengah */}
      <group position={[1.18, 1.12, -1.75]}>
        <ToonBox19 args={[1.38, 2.24, 0.08]} color="#4B301C" />
        <mesh position={[-0.3, 0, 0.045]}>
          <boxGeometry args={[0.58, 2.1, 0.04]} />
          <meshToonMaterial map={woodTex} color="#634025" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.3, 0, 0.045]}>
          <boxGeometry args={[0.58, 2.1, 0.04]} />
          <meshToonMaterial map={woodTex} color="#634025" gradientMap={gradientMap} />
        </mesh>
        {/* Gagang pintu kuningan */}
        <mesh position={[-0.06, -0.05, 0.08]}>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshToonMaterial color="#DFB85A" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.06, -0.05, 0.08]}>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshToonMaterial color="#DFB85A" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Jendela Kayu Kisi-Kisi Jawa di Kiri */}
      <group position={[-1.35, 1.48, -1.75]}>
        <ToonBox19 args={[1.28, 1.24, 0.08]} color="#4B301C" />
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[1.12, 1.08]} />
          <meshBasicMaterial color={timeMood === 'overcastQuiet' ? '#36322D' : '#634E36'} />
        </mesh>
        {[-0.36, -0.12, 0.12, 0.36].map((kx) => (
          <ToonBox19 key={kx} args={[0.04, 1.08, 0.05]} color="#4B301C" position={[kx, 0, 0.04]} />
        ))}
      </group>

      {/* Atap Kanopi Joglo & Tiang Kayu Teras */}
      <ToonBox19
        args={[6.6, 0.18, 3.4]}
        color="#6E3B25"
        position={[0, 3.22, -0.4]}
        rotation={[0.11, 0, 0]}
      />
      {/* Tiang kayu kiri depan (tempat kalender dinding Mbah digantung!) */}
      <ToonBox19 args={[0.2, 3.15, 0.2]} color="#5C3B22" position={[-1.65, 1.56, -0.45]} outline />
      {/* Kalender sobek tergantung di tiang kayu dekat lincak */}
      <group position={[-1.65, 1.52, -0.33]}>
        <ToonBox19 args={[0.3, 0.4, 0.018]} color="#F5EDD8" outline />
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[0.27, 0.37]} />
          <meshBasicMaterial map={miniCalTexture} />
        </mesh>
      </group>
      {/* Tiang kayu kanan depan */}
      <ToonBox19 args={[0.2, 3.15, 0.2]} color="#5C3B22" position={[2.45, 1.56, 0.92]} outline />
      <ToonBox19 args={[0.2, 3.15, 0.2]} color="#5C3B22" position={[-2.45, 1.56, 0.92]} outline />

      {/* === LINCAK PRING (BANGKU BAMBU TRADISIONAL JAWA) — Top duduk di Y = 0.44! === */}
      <group position={[-0.22, 0, -0.48]}>
        {/* Permukaan bilah-bilah bambu lincak (1.96 x 0.68) */}
        <ToonBox19 args={[1.98, 0.075, 0.68]} color="#C89E5C" position={[0, 0.405, 0]} outline />
        {/* Garis-garis celah bilah bambu agar autentik lincak */}
        {[-0.24, -0.12, 0, 0.12, 0.24].map((bz, idx) => (
          <mesh key={idx} position={[0, 0.445, bz]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.94, 0.016]} />
            <meshBasicMaterial color="#8A6432" />
          </mesh>
        ))}
        {/* Sandaran bambu belakang */}
        <ToonBox19 args={[1.96, 0.055, 0.055]} color="#B68B4B" position={[0, 0.78, -0.31]} outline />
        <ToonBox19 args={[1.96, 0.05, 0.05]} color="#B68B4B" position={[0, 0.62, -0.31]} />
        {[-0.86, 0, 0.86].map((sx, idx) => (
          <ToonBox19 key={idx} args={[0.055, 0.44, 0.055]} color="#9E763B" position={[sx, 0.62, -0.31]} />
        ))}
        {/* 4 Kaki bambu kokoh + palang bawah */}
        {[
          [-0.86, -0.26],
          [0.86, -0.26],
          [-0.86, 0.26],
          [0.86, 0.26],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.2, lz]} castShadow>
            <cylinderGeometry args={[0.04, 0.042, 0.42, 10]} />
            <meshToonMaterial color="#A87E41" gradientMap={gradientMap} />
          </mesh>
        ))}
        <ToonBox19 args={[1.76, 0.045, 0.045]} color="#9A7138" position={[0, 0.14, 0.24]} />

        {/* Radio Kayu Tua di Ujung Kanan Lincak */}
        <RadioKayuTua3D
          position={[0.68, 0.442, -0.02]}
          rotationY={-0.25}
          playing={radioPlaying}
          frame={frame}
        />

        {/* Opsional: Sepiring Ketela Rebus Hangat di Ujung Kiri Lincak (Shot 9 Flashback!) */}
        {showTeloOnLincak ? (
          <TeloGodhogPlate3D
            position={[-0.68, 0.442, 0.04]}
            scale={1.08}
            steaming
            frame={frame}
          />
        ) : null}
      </group>

      {/* Pot tanaman hijau hangat di pojok teras */}
      <group position={[2.05, 0, -1.25]}>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.17, 0.12, 0.36, 12]} />
          <meshToonMaterial color="#A95B3B" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <dodecahedronGeometry args={[0.25, 0]} />
          <meshToonMaterial color="#3E6E42" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Pencahayaan lembut hangat teras */}
      <pointLight
        position={[0.2, 2.75, 0.4]}
        intensity={timeMood === 'overcastQuiet' ? 0.85 : 1.5}
        distance={8}
        color={timeMood === 'overcastQuiet' ? '#DCE6F0' : '#FFE0A6'}
      />
    </group>
  );
};

/**
 * SET 2: MACRO KALENDER DINDING MBAH KAKUNG — "Putuku bali" (Shot 6 Twist Ikonik!)
 */
export const KalenderLincakMacroSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const calTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 560;
    canvas.height = 760;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Kertas kalender sobek tua krem hangat
      ctx.fillStyle = '#F6EED9';
      ctx.fillRect(0, 0, 560, 760);
      ctx.strokeStyle = '#C9B996';
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, 540, 740);

      // Header Merah Klasik Kalender Indonesia
      ctx.fillStyle = '#B82E29';
      ctx.fillRect(10, 10, 540, 132);
      ctx.fillStyle = '#FFFDF5';
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText('DESEMBER', 148, 84);
      ctx.font = 'bold 22px sans-serif';
      ctx.fillStyle = '#FFE0B8';
      ctx.fillText('MINGGU   SEN   SEL   RAB   KAM   JUM   SAB', 34, 126);

      // Grid Tanggal
      const days = [
        [1, 2, 3, 4, 5, 6, 7],
        [8, 9, 10, 11, 12, 13, 14],
        [15, 16, 17, 18, 19, 20, 21],
        [22, 23, 24, 25, 26, 27, 28],
        [29, 30, 31, null, null, null, null],
      ];

      // Garis pembatas tipis
      ctx.strokeStyle = '#D9CCB0';
      ctx.lineWidth = 2;
      for (let r = 0; r <= 5; r++) {
        ctx.beginPath();
        ctx.moveTo(20, 152 + r * 98);
        ctx.lineTo(540, 152 + r * 98);
        ctx.stroke();
      }

      days.forEach((week, r) => {
        week.forEach((d, c) => {
          if (!d) return;
          const x = 44 + c * 74;
          const y = 208 + r * 98;
          const isRed = c === 0 || d === 25;
          ctx.fillStyle = isRed ? '#C62828' : '#2C2722';
          ctx.font = isRed ? 'bold 34px sans-serif' : '28px sans-serif';
          ctx.fillText(String(d), d < 10 ? x + 8 : x - 2, y);

          // Lingkaran pensil tangan gemetar pada setiap TANGGAL MERAH + tulisan "Putuku bali"
          if (isRed) {
            ctx.strokeStyle = '#33312E';
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.ellipse(x + 17, y - 10, 29, 24, -0.12 + r * 0.05, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(x + 19, y - 9, 26, 22, 0.08, 0.3, Math.PI * 1.85);
            ctx.stroke();

            // Tulisan pensil lembut "Cucuku pulang" di samping/bawah tanggal merah!
            ctx.fillStyle = '#3B3732';
            ctx.font = 'italic bold 17px serif';
            if (d === 1 || d === 8 || d === 15 || d === 22 || d === 29) {
              ctx.fillText('Cucuku pulang', x - 16, y + 32);
            } else if (d === 25) {
              ctx.fillText('Cucuku pulang', x - 28, y + 32);
            }
          }
        });
      });

      // Catatan kaki pensil di bagian bawah kalender
      ctx.fillStyle = '#4A443D';
      ctx.font = 'italic bold 25px serif';
      ctx.fillText('~ Rebus ubi hangat, jangan lupa ~', 82, 704);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const sway = Math.sin(frame * 0.065) * 0.012;

  return (
    <group>
      {/* Latar teras redup lembut jauh di belakang (tidak menutupi kalender) */}
      <mesh position={[0, 0, -2.0]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color="#2C251F" />
      </mesh>
      {/* Tiang kayu jati tua di belakang kalender */}
      <mesh position={[0, 0, -0.22]}>
        <boxGeometry args={[0.72, 2.8, 0.16]} />
        <meshToonMaterial map={woodTex} color="#5C3B22" gradientMap={gradientMap} />
      </mesh>

      {/* Paku & benang gantung di atas kalender */}
      <mesh position={[0, 0.56, -0.1]}>
        <cylinderGeometry args={[0.014, 0.014, 0.06, 10]} />
        <meshBasicMaterial color="#3A3530" />
      </mesh>

      {/* Lembaran Kalender Sobek Mbah Kakung */}
      <group position={[0, 0.04, 0]} rotation={[0.03, 0, sway]}>
        <ToonBox19 args={[0.64, 0.88, 0.022]} color="#EFE5CC" outline />
        <mesh position={[0, 0, 0.014]}>
          <planeGeometry args={[0.61, 0.84]} />
          <meshBasicMaterial map={calTexture} />
        </mesh>
      </group>

      {/* Cahaya sore lembut menerangi lingkaran pensil & tulisan "Putuku bali" */}
      <pointLight position={[0.25, 0.45, 1.4]} intensity={2.2} distance={5} color="#FFF0D4" />
    </group>
  );
};

/**
 * SET 3: SUDUT PAWON / DAPUR JAWA PAGI KEEMASAN — KETELA REBUS HANGAT (Shot 8 Flashback!)
 */
export const DapurKetelaRebusSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai semen/tegel dapur desa */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 5.4]} />
        <meshToonMaterial color="#8E867B" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding kayu dapur Jawa dengan jendela pagi keemasan */}
      <mesh position={[0, 1.8, -1.55]} receiveShadow>
        <boxGeometry args={[6.4, 3.6, 0.18]} />
        <meshToonMaterial map={woodTex} color="#7C5A3B" gradientMap={gradientMap} />
      </mesh>
      {/* Jendela cahaya pagi hangat di sebelah kanan-belakang */}
      <group position={[1.15, 1.62, -1.43]}>
        <ToonBox19 args={[1.18, 1.05, 0.07]} color="#4F341E" />
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.04, 0.92]} />
          <meshBasicMaterial color="#FFF3C8" />
        </mesh>
        {/* Sinar matahari pagi lembut menyerong */}
        <mesh position={[-0.35, -0.45, 0.72]} rotation={[0.45, 0.25, 0.32]}>
          <planeGeometry args={[1.2, 2.2]} />
          <meshBasicMaterial color="#FFE9A8" transparent opacity={0.14} depthWrite={false} />
        </mesh>
      </group>

      {/* Meja Kayu Dapur (top di Y = 0.72) */}
      <group position={[0, 0, 0.05]}>
        <mesh position={[0, 0.69, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.06, 0.76]} />
          <meshToonMaterial map={woodTex} color="#6D482A" gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.58, -0.3],
          [0.58, -0.3],
          [-0.58, 0.3],
          [0.58, 0.3],
        ].map(([lx, lz], idx) => (
          <ToonBox19 key={idx} args={[0.075, 0.68, 0.075]} color="#53361F" position={[lx, 0.34, lz]} />
        ))}

        {/* Piring Ketela Rebus Hangat Mengepul di Tengah Meja */}
        <TeloGodhogPlate3D position={[0.06, 0.72, 0.04]} scale={1.18} steaming frame={frame} />

        {/* Gelas Enamel Lurik Teh Tubruk Hangat */}
        <group position={[0.44, 0.72, 0.1]}>
          <mesh position={[0, 0.065, 0]} castShadow>
            <cylinderGeometry args={[0.052, 0.048, 0.13, 14]} />
            <meshToonMaterial color="#4A7E5B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.125, 0]}>
            <cylinderGeometry args={[0.046, 0.046, 0.01, 14]} />
            <meshBasicMaterial color="#6D3C1D" />
          </mesh>
        </group>

        {/* Panci Kukus Aluminium Tua di Kiri Meja */}
        <group position={[-0.44, 0.72, -0.08]}>
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.13, 0.22, 16]} />
            <meshToonMaterial color="#B8C0C8" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.225, 0]}>
            <cylinderGeometry args={[0.148, 0.148, 0.02, 16]} />
            <meshToonMaterial color="#CED6DE" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* Cahaya matahari pagi hangat dari jendela */}
      <pointLight position={[0.8, 2.2, 0.9]} intensity={2.1} distance={7.5} color="#FFE5A8" />
    </group>
  );
};
