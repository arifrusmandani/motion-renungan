import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1B1612';

let _softMistTex: THREE.CanvasTexture | null = null;
function getSoftMistTexture(): THREE.CanvasTexture {
  if (_softMistTex) return _softMistTex;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 122);
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.32)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  _softMistTex = tex;
  return tex;
}

const ToonBox21: React.FC<{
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
 * Helper: Truk Ekspedisi Boks Kuning-Biru Indonesia
 */
const TrukEkspedisi3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  headlightOn?: boolean;
}> = ({ position, rotationY = 0, headlightOn = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Boks kargo belakang abu-biru besar */}
      <ToonBox21 args={[1.48, 1.56, 2.35]} color="#C8D3DC" position={[0, 1.38, -0.78]} outline />
      <mesh position={[0.75, 1.38, -0.78]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.2, 0.24]} />
        <meshBasicMaterial color="#28588E" />
      </mesh>
      <mesh position={[-0.75, 1.38, -0.78]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[2.2, 0.24]} />
        <meshBasicMaterial color="#28588E" />
      </mesh>
      {/* Kabin depan kuning khas truk ekspedisi Indonesia */}
      <ToonBox21 args={[1.42, 1.24, 1.05]} color="#D9A328" position={[0, 1.16, 0.96]} outline />
      {/* Kaca depan kabin */}
      <mesh position={[0, 1.38, 1.5]}>
        <planeGeometry args={[1.24, 0.56]} />
        <meshBasicMaterial color="#22303D" />
      </mesh>
      {/* Bumper & 2 lampu depan */}
      <ToonBox21 args={[1.48, 0.24, 0.16]} color="#2B3038" position={[0, 0.58, 1.5]} />
      {[-0.48, 0.48].map((lx, idx) => (
        <mesh key={idx} position={[lx, 0.62, 1.6]}>
          <boxGeometry args={[0.24, 0.14, 0.04]} />
          <meshBasicMaterial color={headlightOn ? '#FFF4C8' : '#7B7E82'} />
        </mesh>
      ))}
      {/* 4 Roda truk */}
      {[
        [-0.74, 0.38, 0.95],
        [0.74, 0.38, 0.95],
        [-0.74, 0.38, -1.25],
        [0.74, 0.38, -1.25],
      ].map(([wx, wy, wz], idx) => (
        <mesh key={idx} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.36, 0.36, 0.24, 16]} />
          <meshToonMaterial color="#1F2226" gradientMap={gradientMap} />
        </mesh>
      ))}
      {headlightOn ? (
        <pointLight position={[0, 0.72, 2.25]} intensity={1.9} distance={7.5} color="#FFF0C4" />
      ) : null}
    </group>
  );
};

/**
 * Helper: Pohon Asem Tua Raksasa (Wit Asem Gedhe)
 */
const WitAsemGedhe3D: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Batang besar berakar tua */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.44, 3.0, 12]} />
        <meshToonMaterial color="#362A20" gradientMap={gradientMap} />
      </mesh>
      {/* Cabang melebar menaungi warung/bahu jalan */}
      <mesh position={[-0.75, 2.75, 0.15]} rotation={[0, 0, 0.68]}>
        <cylinderGeometry args={[0.12, 0.2, 1.85, 10]} />
        <meshToonMaterial color="#33271E" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.78, 2.8, 0.12]} rotation={[0, 0, -0.62]}>
        <cylinderGeometry args={[0.12, 0.2, 1.9, 10]} />
        <meshToonMaterial color="#33271E" gradientMap={gradientMap} />
      </mesh>
      {/* Tajuk rimbun tua */}
      {[
        [0, 3.65, 0.1, 1.48],
        [-1.35, 3.3, 0.25, 1.15],
        [1.38, 3.35, 0.2, 1.18],
        [-0.45, 3.9, -0.45, 1.1],
      ].map(([cx, cy, cz, r], i) => (
        <mesh key={i} position={[cx, cy, cz]}>
          <dodecahedronGeometry args={[r, 0]} />
          <meshToonMaterial color={i % 2 === 0 ? '#1B2F22' : '#213829'} gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * SET 1: INTERIOR KABIN TRUK EKSPEDISI (Shot 1, Shot 6 Bangun Subuh, Shot 9 Lanjut Jalan)
 * Bebas dari plafon/sandaran penghalang kamera!
 */
export const KabinTrukMalamAlasSet3D: React.FC<{
  frame: number;
  timeMode?: 'midnightFog' | 'dawnMist';
  moving?: boolean;
}> = ({ frame, timeMode = 'midnightFog', moving = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Jam digital di dasbor truk: 01:42 (tengah malam) vs 04:48 (fajar subuh)
  const dashClockTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 110;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#12181E';
      ctx.fillRect(0, 0, 256, 110);
      ctx.strokeStyle = '#384652';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, 248, 102);
      ctx.fillStyle = timeMode === 'dawnMist' ? '#FFE18A' : '#5BE89B';
      ctx.font = 'bold 54px monospace';
      ctx.fillText(timeMode === 'dawnMist' ? '04:48' : '01:42', 44, 72);
      ctx.fillStyle = '#9CB0BD';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(timeMode === 'dawnMist' ? 'SUBUH • PARKIR' : 'JALUR HUTAN', 54, 98);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [timeMode]);

  const scroll = moving ? frame * 0.2 : 0;
  const vibY = moving ? Math.sin(frame * 0.95) * 0.005 : 0;

  return (
    <group position={[0, vibY, 0]}>
      {/* Pemandangan luar kaca depan truk (di +Z = +2.8 .. +6.0) */}
      <mesh position={[0, 2.2, 6.2]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[14, 8]} />
        <meshBasicMaterial color={timeMode === 'dawnMist' ? '#587492' : '#081018'} />
      </mesh>
      {/* Aspal jalan hutan terlihat lewat kaca depan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.22, 3.8]}>
        <planeGeometry args={[5.5, 6.5]} />
        <meshToonMaterial color={timeMode === 'dawnMist' ? '#2D3844' : '#151B22'} gradientMap={gradientMap} />
      </mesh>
      {/* Marka jalan melintas bila bergerak */}
      {[0, 1, 2].map((i) => {
        const z = 1.6 + (((i * 2.0 - scroll) % 6 + 6) % 6);
        return (
          <mesh key={i} position={[0, 0.23, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.12, 0.9]} />
            <meshBasicMaterial color="#A8B4BD" transparent opacity={0.55} />
          </mesh>
        );
      })}
      {/* Siluet pohon hutan di kanan-kiri luar kaca depan */}
      {[-2.4, 2.4].map((tx, idx) => (
        <mesh key={idx} position={[tx, 1.8, 4.4]}>
          <cylinderGeometry args={[0.16, 0.22, 3.6, 8]} />
          <meshBasicMaterial color={timeMode === 'dawnMist' ? '#2A3A36' : '#101815'} />
        </mesh>
      ))}

      {/* Dasbor Truk Lebar di Depan (+Z = 0.72) */}
      <ToonBox21 args={[2.45, 0.56, 0.56]} color="#262C34" position={[0, 0.36, 0.72]} outline />
      {/* Jam Digital Dasbor (menghadap kabin -Z, mudah terbaca dari samping/depan) */}
      <mesh position={[-0.18, 0.68, 0.44]} rotation={[-0.14, Math.PI, 0]}>
        <planeGeometry args={[0.42, 0.19]} />
        <meshBasicMaterial map={dashClockTex} />
      </mesh>
      {/* Setir Besar Truk di depan sopir (sopir duduk di X = +0.28 menghadap +Z) */}
      <group position={[0.28, 0.76, 0.36]} rotation={[0.42, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.22, 0.022, 10, 24]} />
          <meshToonMaterial color="#1A1E24" gradientMap={gradientMap} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.42, 0.032, 0.024]} />
          <meshBasicMaterial color="#2A3038" />
        </mesh>
      </group>

      {/* Pilar kaca depan kiri & kanan (tidak menghalangi wajah sopir!) */}
      <ToonBox21 args={[0.1, 1.9, 0.12]} color="#D9A328" position={[-1.12, 1.38, 0.92]} />
      <ToonBox21 args={[0.1, 1.9, 0.12]} color="#D9A328" position={[1.12, 1.38, 0.92]} />

      {/* Dinding belakang kabin truk + jendela belakang kecil (agar latar shot 3/4 depan terasa kabin nyata) */}
      <ToonBox21 args={[2.5, 0.92, 0.1]} color="#2A3038" position={[0, 0.46, -0.78]} />
      <ToonBox21 args={[0.42, 1.15, 0.1]} color="#C89322" position={[-1.02, 1.48, -0.78]} />
      <ToonBox21 args={[0.42, 1.15, 0.1]} color="#C89322" position={[1.02, 1.48, -0.78]} />
      <ToonBox21 args={[2.5, 0.28, 0.1]} color="#C89322" position={[0, 1.92, -0.78]} />
      <mesh position={[0, 1.35, -0.82]}>
        <planeGeometry args={[1.65, 0.92]} />
        <meshBasicMaterial color={timeMode === 'dawnMist' ? '#4B6580' : '#0B131C'} />
      </mesh>

      {/* Jok Duduk Sopir Truk (top duduk di Y = 0.44, sandaran rendah aman) */}
      <ToonBox21 args={[0.56, 0.44, 0.54]} color="#363B42" position={[0.28, 0.22, -0.08]} />
      <ToonBox21 args={[0.52, 0.46, 0.12]} color="#2F353C" position={[0.28, 0.64, -0.32]} />
      {/* Lantai kabin */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[2.6, 2.2]} />
        <meshToonMaterial color="#232830" gradientMap={gradientMap} />
      </mesh>

      {/* Cahaya dasbor & fajar lembut di dalam kabin */}
      <pointLight
        position={[0.0, 1.35, 0.25]}
        intensity={timeMode === 'dawnMist' ? 1.8 : 1.35}
        distance={5}
        color={timeMode === 'dawnMist' ? '#D6E8FA' : '#A9D6C4'}
      />
    </group>
  );
};

/**
 * SET 2: ANGKRINGAN TEPLOK TENGAH ALAS vs POHON ASEM KOSONG DI FAJAR SUBUH (Shot 2, 3, 4, 5, 7, 8, 12)
 */
export const AngkringanTeplokAlasSet3D: React.FC<{
  frame: number;
  showWarung?: boolean;
  timeMode?: 'midnightFog' | 'dawnEmpty' | 'goldenDawn';
  showParkedTruck?: boolean;
}> = ({
  frame,
  showWarung = true,
  timeMode = 'midnightFog',
  showParkedTruck = true,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const softMistTex = useMemo(() => getSoftMistTexture(), []);

  const teplokFlicker = 2.4 + Math.sin(frame * 0.38) * 0.28 + Math.cos(frame * 0.85) * 0.15;

  const skyColor =
    timeMode === 'goldenDawn'
      ? '#E0A36D'
      : timeMode === 'dawnEmpty'
        ? '#587491'
        : '#081018';

  return (
    <group>
      {/* Langit malam / fajar subuh */}
      <mesh position={[0, 3.6, -7.2]}>
        <planeGeometry args={[22, 12]} />
        <meshBasicMaterial color={skyColor} />
      </mesh>

      {/* Tanah bahu jalan lembap & jalan aspal alas */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -2.4]} receiveShadow>
        <planeGeometry args={[18, 7.6]} />
        <meshToonMaterial
          color={timeMode === 'midnightFog' ? '#1C241D' : '#354836'}
          gradientMap={gradientMap}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.8]} receiveShadow>
        <planeGeometry args={[18, 4.6]} />
        <meshToonMaterial
          color={timeMode === 'midnightFog' ? '#181F27' : '#2C3642'}
          gradientMap={gradientMap}
        />
      </mesh>

      {/* Pohon Asem Tua Raksasa (Wit Asem Gedhe) — selalu ada di malam maupun fajar subuh! */}
      <WitAsemGedhe3D position={[-0.75, 0, -2.15]} scale={1.12} />
      {/* Pepohonan alas lain di kejauhan */}
      <WitAsemGedhe3D position={[-3.8, 0, -3.5]} scale={0.95} />
      <WitAsemGedhe3D position={[3.6, 0, -3.8]} scale={0.92} />

      {/* === GEROBAK ANGKRINGAN KAYU + LAMPU TEPLOK + CERET ARANG (HILANG TOTAL saat showWarung = false!) === */}
      {showWarung ? (
        <group position={[-0.55, 0, -0.78]}>
          {/* Bodi gerobak kayu tradisional (tinggi pas pinggang V4, top permukaan Y = 0.83!) */}
          <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.68, 0.46, 0.66]} />
            <meshToonMaterial map={woodTex} color="#6E4728" gradientMap={gradientMap} />
          </mesh>
          {/* Atap terpal plastik gelap miring & tiang sudut gerobak */}
          {[
            [-0.8, -0.3],
            [0.8, -0.3],
            [-0.8, 0.3],
            [0.8, 0.3],
          ].map(([tx, tz], i) => (
            <ToonBox21 key={i} args={[0.055, 1.58, 0.055]} color="#4E311B" position={[tx, 1.15, tz]} />
          ))}
          <ToonBox21
            args={[2.1, 0.075, 1.22]}
            color="#2D4A3A"
            position={[0, 1.96, 0.04]}
            rotation={[0.14, 0, 0]}
            outline
          />
          {/* Dua roda gerobak kayu */}
          {[-0.88, 0.88].map((wx, i) => (
            <mesh key={i} position={[wx, 0.34, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.32, 0.32, 0.07, 16]} />
              <meshToonMaterial color="#3B291D" gradientMap={gradientMap} />
            </mesh>
          ))}

          {/* Anglo Arang Membara Merah + Ceret Besi Mengepul di Kanan Gerobak */}
          <group position={[0.52, 0.83, 0.05]}>
            <mesh position={[0, 0.09, 0]}>
              <cylinderGeometry args={[0.14, 0.12, 0.18, 14]} />
              <meshToonMaterial color="#4A4440" gradientMap={gradientMap} />
            </mesh>
            {/* Bara arang menyala merah-oranye */}
            <mesh position={[0, 0.185, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.02, 12]} />
              <meshBasicMaterial color="#FF5722" />
            </mesh>
            {/* Ceret besi tua di atas bara */}
            <mesh position={[0, 0.29, 0]}>
              <cylinderGeometry args={[0.095, 0.115, 0.19, 14]} />
              <meshToonMaterial color="#2F3338" gradientMap={gradientMap} />
            </mesh>
            {/* Uap panas ceret naik */}
            {[0, 1, 2].map((s) => {
              const p = (frame * 0.032 + s * 0.33) % 1;
              return (
                <mesh key={s} position={[-0.03 + s * 0.03, 0.42 + p * 0.32, 0]}>
                  <sphereGeometry args={[0.035 + p * 0.02, 10, 8]} />
                  <meshBasicMaterial
                    color="#FFF6E2"
                    transparent
                    opacity={Math.sin(p * Math.PI) * 0.45}
                    depthWrite={false}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Nampan Nasi Kucing & Sate di Kiri Gerobak */}
          <ToonBox21 args={[0.66, 0.04, 0.4]} color="#C89E5C" position={[-0.34, 0.85, 0.05]} />
          {[-0.5, -0.34, -0.18].map((nx, idx) => (
            <ToonBox21 key={idx} args={[0.11, 0.068, 0.14]} color="#D6C49C" position={[nx, 0.9, 0.05]} />
          ))}

          {/* Lampu Teplok Kuning Hangat Bergantung di Depan-Kiri Gerobak */}
          <group position={[-0.36, 1.56, 0.3]}>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 0.35, 8]} />
              <meshBasicMaterial color="#2A2420" />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.045, 0.06, 0.16, 12]} />
              <meshBasicMaterial color="#FFE18A" />
            </mesh>
            <mesh position={[0, -0.09, 0]}>
              <cylinderGeometry args={[0.065, 0.055, 0.05, 12]} />
              <meshToonMaterial color="#4A3C32" gradientMap={gradientMap} />
            </mesh>
            <pointLight
              position={[0.16, -0.08, 0.18]}
              intensity={teplokFlicker}
              distance={7.5}
              decay={1.5}
              color="#FFB85C"
            />
          </group>

          {/* Bangku Kayu Panjang Angkringan di Depan Gerobak (top duduk tepat Y = 0.44!) */}
          <group position={[0.05, 0, 0.92]}>
            <ToonBox21 args={[1.56, 0.065, 0.42]} color="#7D5432" position={[0, 0.408, 0]} outline />
            <ToonBox21 args={[0.08, 0.4, 0.34]} color="#5A3B22" position={[-0.62, 0.2, 0]} />
            <ToonBox21 args={[0.08, 0.4, 0.34]} color="#5A3B22" position={[0.62, 0.2, 0]} />
          </group>
        </group>
      ) : (
        /* Rumput lembap & embun pagi kosong melompong di bawah pohon asem tua! */
        <group position={[-0.55, 0.01, -0.78]}>
          {[-0.6, -0.1, 0.4, -0.35, 0.22].map((gx, idx) => (
            <mesh key={idx} position={[gx, 0.06, (idx % 2) * 0.35 - 0.15]}>
              <coneGeometry args={[0.08, 0.16, 6]} />
              <meshToonMaterial color="#2D4A32" gradientMap={gradientMap} />
            </mesh>
          ))}
        </group>
      )}

      {/* Lapisan Kabut Dingin Radial Lembut (tanpa tepi kotak keras) */}
      {[
        [-1.1, 0.42, -1.25, 5.2, 1.4, 0.2],
        [1.1, 0.38, 0.15, 4.8, 1.2, 0.16],
      ].map(([mx, my, mz, mw, mh, op], i) => {
        const drift = Math.sin(frame * 0.018 + i * 1.8) * 0.35;
        return (
          <mesh key={i} position={[mx + drift, my, mz]}>
            <planeGeometry args={[mw, mh]} />
            <meshBasicMaterial
              map={softMistTex}
              color={timeMode === 'goldenDawn' ? '#FFE2B5' : '#A6C6D4'}
              transparent
              opacity={op}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {/* Truk Ekspedisi Terparkir di Bahu Jalan Kanan */}
      {showParkedTruck ? (
        <TrukEkspedisi3D
          position={[1.85, 0, 0.55]}
          rotationY={-0.25}
          headlightOn={timeMode === 'midnightFog'}
        />
      ) : null}
    </group>
  );
};

/**
 * SET 3: JALAN ALAS LONGSOR FAJAR SUBUH (Shot 10 & Shot 11 Twist Penyelamat!)
 */
export const JalanAlasLongsorFajarSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const softMistTex = useMemo(() => getSoftMistTexture(), []);

  return (
    <group>
      {/* Langit fajar subuh biru-oranye lembut */}
      <mesh position={[0, 3.6, -8.0]}>
        <planeGeometry args={[24, 12]} />
        <meshBasicMaterial color="#6D86A3" />
      </mesh>
      {/* Pendaran cahaya fajar lembut di ufuk timur (radial gradient tanpa tepi lingkaran keras) */}
      <mesh position={[2.0, 2.0, -7.8]}>
        <planeGeometry args={[7.5, 4.2]} />
        <meshBasicMaterial map={softMistTex} color="#F7C78C" transparent opacity={0.48} depthWrite={false} />
      </mesh>

      {/* Jalan aspal jalur alas */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 22]} />
        <meshToonMaterial color="#2C3540" gradientMap={gradientMap} />
      </mesh>
      {/* Marka jalan */}
      {[-3.0, -0.5, 2.0].map((mz, idx) => (
        <mesh key={idx} position={[0, 0.008, mz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.12, 1.1]} />
          <meshBasicMaterial color="#C8D2DA" transparent opacity={0.65} />
        </mesh>
      ))}

      {/* Tebing Tanah Tinggi di Sisi Kiri Jalan */}
      <ToonBox21 args={[4.5, 4.8, 16]} color="#5C4430" position={[-5.2, 2.2, -2.5]} />
      <WitAsemGedhe3D position={[-3.2, 2.2, -4.5]} scale={0.9} />
      <WitAsemGedhe3D position={[3.8, 0, -4.8]} scale={1.05} />

      {/* === LONGSORAN TANAH MERAH, BATU BESAR & BATANG POHON TUMBANG MENUTUP JALAN! === */}
      <group position={[-0.65, 0, -2.65]}>
        {/* Gundukan tanah longsor besar menutup separuh lebih aspal */}
        <mesh position={[-0.75, 0.62, 0]} scale={[1.85, 0.85, 1.35]} castShadow receiveShadow>
          <dodecahedronGeometry args={[1.15, 0]} />
          <meshToonMaterial color="#6B472E" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.45, 0.36, 0.35]} scale={[1.35, 0.62, 1.15]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.82, 0]} />
          <meshToonMaterial color="#7C5436" gradientMap={gradientMap} />
        </mesh>
        {/* Batu-batu besar padas tergelincir ke aspal */}
        {[
          [0.85, 0.28, 0.72, 0.34],
          [-0.2, 0.45, 0.92, 0.28],
          [1.25, 0.2, 0.15, 0.26],
        ].map(([bx, by, bz, br], i) => (
          <mesh key={i} position={[bx, by, bz]} castShadow>
            <dodecahedronGeometry args={[br, 0]} />
            <meshToonMaterial color="#5E6368" gradientMap={gradientMap} />
          </mesh>
        ))}
        {/* Batang pohon tumbang melintang di atas longsoran */}
        <mesh position={[0.35, 0.56, 0.45]} rotation={[0.12, 0.35, -1.28]} castShadow>
          <cylinderGeometry args={[0.14, 0.18, 2.8, 10]} />
          <meshToonMaterial color="#3B2C20" gradientMap={gradientMap} />
        </mesh>
        {/* Ranting & dedaunan pohon tumbang */}
        <mesh position={[1.45, 0.62, 0.15]}>
          <dodecahedronGeometry args={[0.62, 0]} />
          <meshToonMaterial color="#2B4A31" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* 2 Kerucut Pengaman Oranye-Putih & Pita Kuning dari Warga di Depan Longsoran */}
      {[-0.4, 0.95].map((cx, i) => (
        <group key={i} position={[cx, 0, -0.75]}>
          <mesh position={[0, 0.26, 0]}>
            <coneGeometry args={[0.14, 0.52, 12]} />
            <meshToonMaterial color="#E65C28" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.076, 0.094, 0.1, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      ))}
      <mesh position={[0.28, 0.42 + Math.sin(frame * 0.14) * 0.015, -0.75]}>
        <boxGeometry args={[1.38, 0.045, 0.01]} />
        <meshBasicMaterial color="#F5C932" />
      </mesh>

      {/* Kabut Pagi Dingin Radial Lembut di Atas Longsoran */}
      <mesh position={[Math.sin(frame * 0.02) * 0.3, 1.05, -2.1]}>
        <planeGeometry args={[6.8, 1.65]} />
        <meshBasicMaterial map={softMistTex} color="#D2E4F0" transparent opacity={0.24} depthWrite={false} />
      </mesh>

      {/* Truk Ekspedisi Berhenti Aman Beberapa Meter Sebelum Longsoran */}
      <TrukEkspedisi3D position={[1.45, 0, 2.35]} rotationY={Math.PI - 0.15} headlightOn={false} />
    </group>
  );
};
