import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { Smartphone3D, type PhoneScreenMode } from './PhoneAndRooms3D';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

/**
 * Papan banner "WARUNG KOPI 24 JAM" khas warung pinggir jalan Indonesia.
 */
const createWarungBannerTexture = (): THREE.CanvasTexture => {
  const w = 512;
  const h = 148;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1E5B3A';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#EFC051';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = '#F7F1E1';
  ctx.font = '900 40px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG KOPI', w / 2, 68);

  ctx.fillStyle = '#EFC051';
  ctx.font = '800 24px Montserrat, Arial, sans-serif';
  ctx.fillText('BUKA 24 JAM · TEH & KOPI', w / 2, 114);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Tekstur kabut gradien radial lembut (tanpa tepi kotak tajam!).
 */
const createSoftFogTexture = (): THREE.CanvasTexture => {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5,
  );
  grad.addColorStop(0, 'rgba(168, 194, 218, 0.72)');
  grad.addColorStop(0.5, 'rgba(145, 174, 202, 0.34)');
  grad.addColorStop(1, 'rgba(130, 160, 190, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Set 3D Jalan Pintas Hutan Berkabut Tengah Malam + Lampu Jalan Berkedip + Jembatan Lama di Kejauhan.
 * Memberikan sensasi melaju pelan di jalan sepi gerimis dengan parallax pohon & kabut bergerak.
 */
export const NightRoadFogSet3D: React.FC<{
  frame: number;
  fogDensity?: number;
  showBridgeAhead?: boolean;
}> = ({ frame, fogDensity = 1, showBridgeAhead = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const fogTex = useMemo(() => createSoftFogTexture(), []);
  // Subtle eerie streetlamp flicker
  const flicker =
    frame % 47 === 0 || frame % 47 === 1 || frame % 83 === 0 ? 0.35 : 1.0;

  return (
    <group>
      {/* Langit malam berkabut */}
      <mesh position={[0, 4.5, -12]}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#0D1521" />
      </mesh>

      {/* Bulan pucat tertutup kabut tipis */}
      <mesh position={[1.45, 4.45, -11.5]}>
        <circleGeometry args={[0.52, 24]} />
        <meshBasicMaterial color="#D6E2EE" transparent opacity={0.42} />
      </mesh>
      <mesh position={[1.45, 4.45, -11.6]}>
        <circleGeometry args={[1.15, 24]} />
        <meshBasicMaterial color="#7C98B8" transparent opacity={0.14} />
      </mesh>

      {/* Tanah sisi jalan & aspal basah gelap */}
      <mesh position={[0, -0.6, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshToonMaterial color="#182026" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, -0.58, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.4, 24]} />
        <meshToonMaterial color="#232933" gradientMap={gradientMap} />
      </mesh>

      {/* Marka jalan putih putus-putus bergerak pelan (parallax motor malam) */}
      {Array.from({ length: 7 }).map((_, i) => {
        const z = -10.5 + (((i * 2.2) + frame * 0.085) % 15.4);
        return (
          <mesh key={i} position={[0, -0.56, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.14, 1.05]} />
            <meshBasicMaterial color="#A9B5C2" transparent opacity={0.55} />
          </mesh>
        );
      })}

      {/* Siluet Pohon Hutan Kiri & Kanan merapat ke bingkai 9:16 bergerak parallax */}
      {[-2.45, -1.95, 1.95, 2.5, -2.15, 2.2].map((tx, idx) => {
        const zBase = -10.0 + ((idx * 2.3 + frame * 0.065) % 13.5);
        const h = 4.9 + (idx % 3) * 0.75;
        return (
          <group key={idx} position={[tx, -0.6, zBase]}>
            <mesh position={[0, h / 2, 0]}>
              <cylinderGeometry args={[0.14, 0.22, h, 8]} />
              <meshBasicMaterial color="#0A1018" />
            </mesh>
            <mesh position={[0, h * 0.66, 0]}>
              <coneGeometry args={[1.1, 2.6, 7]} />
              <meshBasicMaterial color="#0D1721" />
            </mesh>
            <mesh position={[0, h * 0.9, 0]}>
              <coneGeometry args={[0.85, 2.1, 7]} />
              <meshBasicMaterial color="#101D29" />
            </mesh>
          </group>
        );
      })}

      {/* Siluet Jembatan Lama di kejauhan berkabut */}
      {showBridgeAhead ? (
        <group position={[0, 0.25, -8.8]}>
          {/* Palang jembatan kiri-kanan & lengkungan besi */}
          <mesh position={[-1.7, 0.85, 0]}>
            <boxGeometry args={[0.18, 2.1, 0.18]} />
            <meshBasicMaterial color="#233042" />
          </mesh>
          <mesh position={[1.7, 0.85, 0]}>
            <boxGeometry args={[0.18, 2.1, 0.18]} />
            <meshBasicMaterial color="#233042" />
          </mesh>
          <mesh position={[0, 1.85, 0]}>
            <boxGeometry args={[3.7, 0.2, 0.2]} />
            <meshBasicMaterial color="#263447" />
          </mesh>
          <mesh position={[0, 1.15, 0]}>
            <boxGeometry args={[3.6, 0.1, 0.14]} />
            <meshBasicMaterial color="#1F2B3B" />
          </mesh>
        </group>
      ) : null}

      {/* Lampu Jalan Tua Berkedip di tepi kanan */}
      <group position={[2.15, -0.6, -4.4]}>
        <mesh position={[0, 2.3, 0]}>
          <cylinderGeometry args={[0.06, 0.08, 4.6, 10]} />
          <meshBasicMaterial color="#181F29" />
        </mesh>
        <mesh position={[-0.45, 4.45, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.95, 8]} />
          <meshBasicMaterial color="#181F29" />
        </mesh>
        <mesh position={[-0.85, 4.35, 0]}>
          <sphereGeometry args={[0.16, 14, 14]} />
          <meshBasicMaterial color={flicker > 0.5 ? '#FFE29A' : '#6A5B3C'} />
        </mesh>
        {/* Halo cahaya lampu jalan berkedip */}
        <mesh position={[-0.85, 4.35, 0.04]}>
          <circleGeometry args={[0.68, 20]} />
          <meshBasicMaterial
            color="#FFE096"
            transparent
            opacity={0.22 * flicker}
          />
        </mesh>
        <pointLight
          position={[-0.85, 3.8, 0.5]}
          intensity={1.35 * flicker}
          distance={7}
          color="#FFD88F"
        />
      </group>

      {/* Lapisan Kabut Gradien Lembut Melayang Organik di Jalan */}
      {[
        { z: -6.8, y: 0.9, speed: 0.008, op: 0.42 * fogDensity, w: 9.5, h: 4.8 },
        { z: -4.4, y: 0.55, speed: -0.011, op: 0.34 * fogDensity, w: 8.2, h: 4.2 },
        { z: -2.2, y: 0.25, speed: 0.014, op: 0.26 * fogDensity, w: 7.4, h: 3.6 },
      ].map((fg, idx) => (
        <mesh
          key={idx}
          position={[Math.sin(frame * fg.speed + idx * 1.9) * 1.2, fg.y, fg.z]}
        >
          <planeGeometry args={[fg.w, fg.h]} />
          <meshBasicMaterial
            map={fogTex}
            transparent
            opacity={Math.min(0.75, fg.op)}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* 28 Rintik Hujan Gerimis Malam Miring */}
      <group position={[0, 1.8, -1.6]}>
        {Array.from({ length: 28 }).map((_, i) => {
          const rx = -2.2 + ((i * 0.41) % 4.4);
          const speed = 0.085 + (i % 4) * 0.018;
          const ry = 2.4 - (((frame * speed + i * 0.17) % 1) * 4.8);
          return (
            <mesh key={i} position={[rx, ry, (i % 3) * 0.6]} rotation={[0, 0, -0.2]}>
              <planeGeometry args={[0.016, 0.34]} />
              <meshBasicMaterial color="#CBE0F2" transparent opacity={0.48} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

/**
 * Set 3D Warung Pinggir Jalan Malam Terang ("WARUNG KOPI 24 JAM") — kontras hangat melawan gelapnya kabut malam!
 */
export const WarungNightSet3D: React.FC<{
  frame: number;
  showTable?: boolean;
  tablePhoneMode?: PhoneScreenMode;
}> = ({ frame, showTable = true, tablePhoneMode }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const bannerTex = useMemo(() => createWarungBannerTexture(), []);
  const lampSway = Math.sin(frame * 0.04) * 0.05;

  return (
    <group>
      {/* Lantai warung */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshToonMaterial color="#4B433E" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding kayu warung belakang */}
      <mesh position={[0, 3.0, -3.1]} receiveShadow>
        <planeGeometry args={[14, 8]} />
        <meshToonMaterial color="#4A3B31" gradientMap={gradientMap} />
      </mesh>

      {/* Bukaan jendela gelap ke jalan hujan malam di kiri belakang */}
      <group position={[-1.45, 2.35, -3.02]}>
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[2.3, 1.9]} />
          <meshBasicMaterial color="#0F1826" />
        </mesh>
        {Array.from({ length: 16 }).map((_, i) => {
          const rx = -1.0 + ((i * 0.33) % 2.0);
          const ry = 0.85 - (((frame * 0.08 + i * 0.21) % 1) * 1.7);
          return (
            <mesh key={i} position={[rx, ry, 0.01]} rotation={[0, 0, -0.18]}>
              <planeGeometry args={[0.018, 0.26]} />
              <meshBasicMaterial color="#B8D2E8" transparent opacity={0.5} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.98, 0.04]}>
          <boxGeometry args={[2.46, 0.14, 0.14]} />
          <meshToonMaterial color="#7C5E44" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.98, 0.04]}>
          <boxGeometry args={[2.46, 0.14, 0.14]} />
          <meshToonMaterial color="#7C5E44" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Spanduk "WARUNG KOPI 24 JAM" terbaca utuh di atas kepala karakter */}
      <group position={[0.18, 2.98, -2.98]}>
        <mesh>
          <planeGeometry args={[2.05, 0.62]} />
          <meshToonMaterial map={bannerTex} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0, -0.02]} scale={[1.03, 1.08, 1]}>
          <planeGeometry args={[2.05, 0.62]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
      </group>

      {/* Bohlam Gantung Hangat bergoyang pelan */}
      <group position={[0.1, 4.15, -0.45]} rotation={[0, 0, lampSway]}>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
        <mesh position={[0, -0.92, 0]}>
          <coneGeometry args={[0.26, 0.16, 16]} />
          <meshToonMaterial color="#254C39" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -1.04, 0]}>
          <sphereGeometry args={[0.11, 14, 14]} />
          <meshBasicMaterial color="#FFF0B8" />
        </mesh>
        <pointLight position={[0, -1.15, 0.2]} intensity={1.35} distance={7.5} color="#FFE0A3" />
      </group>

      {/* Meja Warung Kayu + Gelas Teh Hangat Beruap + HP opsional */}
      {showTable ? (
        <group position={[0, 0.56, 0.72]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[3.4, 0.12, 1.65]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.068, 0.83]}>
            <boxGeometry args={[3.42, 0.024, 0.024]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>

          {/* Gelas Teh Hangat Kaca di kiri meja */}
          <group position={[-0.78, 0.24, -0.06]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.13, 0.1, 0.34, 18]} />
              <meshToonMaterial color="#A85A24" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.08, 1.03, 1.08]}>
              <cylinderGeometry args={[0.13, 0.1, 0.34, 18]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
            {/* Uap tipis naik */}
            {[0, 1].map((sIdx) => {
              const p = ((frame * 0.025 + sIdx * 0.5) % 1);
              return (
                <mesh
                  key={sIdx}
                  position={[Math.sin(p * 6 + sIdx) * 0.04, 0.24 + p * 0.42, 0]}
                  scale={0.05 + p * 0.04}
                >
                  <sphereGeometry args={[1, 10, 10]} />
                  <meshBasicMaterial color="#F7EFE2" transparent opacity={0.35 * (1 - p)} />
                </mesh>
              );
            })}
          </group>

          {tablePhoneMode ? (
            <Smartphone3D
              position={[0.35, 0.09, -0.02]}
              rotation={[-Math.PI / 2, 0, -0.18]}
              scale={0.58}
              screenMode={tablePhoneMode}
              frame={frame}
            />
          ) : null}
        </group>
      ) : null}
    </group>
  );
};

/**
 * Set 3D Flashback Halus Jembatan Berkabut + Cahaya Hangat Pelindung Ibu di kejauhan.
 */
export const MistyBridgeFlashbackSet3D: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <group>
      {/* Langit biru-perak lembut */}
      <mesh position={[0, 3.2, -9]}>
        <planeGeometry args={[24, 14]} />
        <meshBasicMaterial color="#182236" />
      </mesh>

      {/* Halo cahaya hangat lembut di belakang figur Ibu */}
      <mesh position={[0, 1.75, -1.8]}>
        <circleGeometry args={[1.65 + Math.sin(frame * 0.05) * 0.08, 32]} />
        <meshBasicMaterial color="#FFE6B5" transparent opacity={0.2} />
      </mesh>
      <mesh position={[0, 1.75, -1.9]}>
        <circleGeometry args={[2.55, 32]} />
        <meshBasicMaterial color="#9BBCE0" transparent opacity={0.12} />
      </mesh>

      {/* Pagar jembatan lama samar di belakang */}
      <group position={[0, 0.3, -3.5]}>
        <mesh position={[0, 0.95, 0]}>
          <boxGeometry args={[7.5, 0.12, 0.12]} />
          <meshBasicMaterial color="#27344A" />
        </mesh>
        {[-2.8, -1.4, 0, 1.4, 2.8].map((px, i) => (
          <mesh key={i} position={[px, 0.4, 0]}>
            <boxGeometry args={[0.12, 1.3, 0.12]} />
            <meshBasicMaterial color="#222E42" />
          </mesh>
        ))}
      </group>

      {/* Kabut lembut bergulung pelan di bagian bawah */}
      {[0, 1].map((idx) => (
        <mesh
          key={idx}
          position={[Math.sin(frame * 0.012 + idx * 2.4) * 1.1, -0.05 + idx * 0.35, -0.9 + idx * 0.5]}
        >
          <planeGeometry args={[8, 1.8]} />
          <meshBasicMaterial color="#B5CCE2" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};
