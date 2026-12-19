import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { Smartphone3D, type PhoneScreenMode } from './PhoneAndRooms3D';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

export type ShadowEntityStage =
  | 'none'
  | 'doorCorner'
  | 'wardrobe'
  | 'bedEdge'
  | 'behindShoulder';

/**
 * Tekstur jam digital LED dinding kamar kos ("01:04") bercahaya merah redup.
 */
const createLedClockTexture = (timeText: string): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0D1017';
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = '#2A3342';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 248, 88);
  ctx.fillStyle = '#FF3846';
  ctx.font = '900 58px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(timeText, 128, 68);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Entitas Bayangan Gelap 3D (ShadowEntity3D) — siluet tinggi ramping pekat dengan kilau mata putih samar
 * yang berpindah makin dekat minggu demi minggu hingga tepat di belakang bahu karakter!
 */
export const ShadowEntity3D: React.FC<{
  stage: ShadowEntityStage;
  frame: number;
  eyeGlow?: number;
}> = ({ stage, frame, eyeGlow = 0.75 }) => {
  if (stage === 'none') return null;

  const sway = Math.sin(frame * 0.055) * 0.035;
  const headTilt = Math.sin(frame * 0.04) * 0.08 + (stage === 'behindShoulder' ? 0.14 : 0.04);

  const placement: { pos: [number, number, number]; rotY: number; scale: number } = (() => {
    switch (stage) {
      case 'doorCorner':
        return { pos: [2.05, 0.05, -2.75], rotY: -0.45, scale: 1.02 };
      case 'wardrobe':
        return { pos: [-1.15, 0.05, -2.35], rotY: 0.35, scale: 1.05 };
      case 'bedEdge':
        return { pos: [-1.25, 0.05, -0.55], rotY: 0.55, scale: 1.08 };
      case 'behindShoulder':
      default:
        return { pos: [-0.46, -0.06, -0.82], rotY: 0.1, scale: 0.98 };
    }
  })();

  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.16);

  return (
    <group
      position={placement.pos}
      rotation={[0, placement.rotY, sway * 0.4]}
      scale={placement.scale}
    >
      {/* Badan bayangan gelap pekat sedikit lebih tinggi & kurus */}
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.31, 0.44, 1.65, 22]} />
        <meshBasicMaterial color="#05070C" />
      </mesh>
      <mesh position={[0, 1.38, 0]} scale={[1, 0.65, 1]}>
        <sphereGeometry args={[0.32, 20, 16]} />
        <meshBasicMaterial color="#05070C" />
      </mesh>
      {/* Kaki panjang bayangan ke lantai */}
      {[-0.16, 0.16].map((lx, idx) => (
        <mesh key={idx} position={[lx, -0.46, 0]}>
          <cylinderGeometry args={[0.042, 0.038, 0.75, 10]} />
          <meshBasicMaterial color="#040508" />
        </mesh>
      ))}
      {/* Lengan panjang menggantung kaku */}
      {[-0.38, 0.38].map((ax, idx) => (
        <mesh
          key={idx}
          position={[ax, 0.48, 0.04]}
          rotation={[0.05, 0, idx === 0 ? 0.08 : -0.08]}
        >
          <cylinderGeometry args={[0.038, 0.034, 1.25, 10]} />
          <meshBasicMaterial color="#040508" />
        </mesh>
      ))}
      {/* Kepala siluet dengan rim tipis dingin + mata pinprick putih samar */}
      <group position={[0, 1.98, 0]} rotation={[0.04, 0, headTilt]}>
        <mesh>
          <sphereGeometry args={[0.52, 24, 20]} />
          <meshBasicMaterial color="#06080F" />
        </mesh>
        {/* Rim siluet samar agar terbaca di sudut gelap (B4 Horror Visibility Gate!) */}
        <mesh scale={1.04}>
          <sphereGeometry args={[0.52, 24, 20]} />
          <meshBasicMaterial
            color="#263652"
            transparent
            opacity={0.42}
            side={THREE.BackSide}
          />
        </mesh>
        {/* Dua titik mata putih dingin yang menatap lurus */}
        {eyeGlow > 0 ? (
          <>
            <mesh position={[-0.15, 0.04, 0.49]}>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshBasicMaterial
                color="#E8F4FF"
                transparent
                opacity={Math.min(1, eyeGlow * pulse)}
              />
            </mesh>
            <mesh position={[0.15, 0.04, 0.49]}>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshBasicMaterial
                color="#E8F4FF"
                transparent
                opacity={Math.min(1, eyeGlow * pulse)}
              />
            </mesh>
          </>
        ) : null}
      </group>
    </group>
  );
};

/**
 * Set 3D Kamar Kos Lengkap Berkedalaman untuk Wide / Medium-Wide / High-Corner CCTV / OTS Shots!
 * Memuat kasur di kiri, lemari kayu di kiri-belakang, pintu kamar terkunci + sudut gelap di kanan-belakang,
 * jendela malam + tirai, jam LED merah 01:04, lampu neon plafon berkedip, meja belajar + kursi + buku.
 */
export const HorrorKosBedroom3D: React.FC<{
  frame: number;
  entityStage?: ShadowEntityStage;
  entityEyeGlow?: number;
  lampFlicker?: boolean;
  clockText?: string;
  showDesk?: boolean;
  deskPhoneMode?: PhoneScreenMode;
}> = ({
  frame,
  entityStage = 'none',
  entityEyeGlow = 0.75,
  lampFlicker = false,
  clockText = '01:04',
  showDesk = true,
  deskPhoneMode,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const clockTex = useMemo(() => createLedClockTexture(clockText), [clockText]);

  const flickerVal =
    lampFlicker && (frame % 29 === 0 || frame % 29 === 1 || frame % 43 === 0 || frame % 53 === 2)
      ? 0.22
      : 1.0;

  return (
    <group>
      {/* Lantai keramik kos dingin (y = -0.82 — tepat menyentuh sepatu Stickman3D!) */}
      <mesh position={[0, -0.82, -0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.0, 9.5]} />
        <meshToonMaterial color="#363B46" gradientMap={gradientMap} />
      </mesh>
      {/* Garis nat keramik halus untuk kedalaman ruang */}
      {[-2.4, -1.2, 0, 1.2, 2.4].map((gx, i) => (
        <mesh key={`gx-${i}`} position={[gx, -0.815, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.02, 8.6]} />
          <meshBasicMaterial color="#252933" />
        </mesh>
      ))}
      {[-2.8, -1.6, -0.4, 0.8, 2.0].map((gz, i) => (
        <mesh key={`gz-${i}`} position={[0, -0.815, gz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.2, 0.02]} />
          <meshBasicMaterial color="#252933" />
        </mesh>
      ))}

      {/* Dinding belakang (z = -3.45), kiri (x = -3.15), kanan (x = 3.15), plafon (y = 3.95) */}
      <mesh position={[0, 1.6, -3.45]} receiveShadow>
        <planeGeometry args={[7.0, 5.2]} />
        <meshToonMaterial color="#3E4454" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-3.15, 1.6, -0.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7.5, 5.2]} />
        <meshToonMaterial color="#333947" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[3.15, 1.6, -0.2]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7.5, 5.2]} />
        <meshToonMaterial color="#2D3240" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 3.95, -0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.2, 7.6]} />
        <meshToonMaterial color="#2A2F3B" gradientMap={gradientMap} />
      </mesh>

      {/* Plint kayu bawah dinding belakang */}
      <mesh position={[0, -0.72, -3.41]}>
        <boxGeometry args={[6.4, 0.2, 0.06]} />
        <meshToonMaterial color="#252229" gradientMap={gradientMap} />
      </mesh>

      {/* LAMPU NEON PLAFON BERKEDIP */}
      <group position={[0, 3.85, -0.9]}>
        <mesh>
          <boxGeometry args={[1.65, 0.08, 0.14]} />
          <meshBasicMaterial color={flickerVal > 0.5 ? '#DDF1FF' : '#506072'} />
        </mesh>
        <pointLight
          position={[0, -0.25, 0]}
          intensity={1.05 * flickerVal}
          distance={9.5}
          color="#C9E2FA"
        />
      </group>

      {/* JENDELA MALAM BERGORDEN (tengah-kiri dinding belakang) */}
      <group position={[-0.25, 2.05, -3.38]}>
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[1.65, 1.45]} />
          <meshBasicMaterial color="#0A1120" />
        </mesh>
        {/* Cahaya kota jauh redup */}
        <mesh position={[-0.4, -0.25, 0]}>
          <circleGeometry args={[0.06, 10]} />
          <meshBasicMaterial color="#FFE1A0" transparent opacity={0.45} />
        </mesh>
        <mesh position={[0.35, -0.1, 0]}>
          <circleGeometry args={[0.05, 10]} />
          <meshBasicMaterial color="#9AC5E8" transparent opacity={0.4} />
        </mesh>
        {/* Bingkai jendela */}
        {[
          { p: [0, 0.74, 0.03], s: [1.8, 0.1, 0.1] },
          { p: [0, -0.74, 0.03], s: [1.8, 0.12, 0.14] },
          { p: [-0.85, 0, 0.03], s: [0.1, 1.56, 0.1] },
          { p: [0.85, 0, 0.03], s: [0.1, 1.56, 0.1] },
          { p: [0, 0, 0.03], s: [0.06, 1.48, 0.08] },
        ].map((b, idx) => (
          <mesh key={idx} position={b.p as [number, number, number]}>
            <boxGeometry args={b.s as [number, number, number]} />
            <meshToonMaterial color="#6D7280" gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>

      {/* JAM DIGITAL LED MERAH ("01:04") di dinding atas */}
      <group position={[-0.25, 3.12, -3.38]}>
        <mesh>
          <boxGeometry args={[0.78, 0.3, 0.06]} />
          <meshBasicMaterial map={clockTex} />
        </mesh>
      </group>

      {/* LEMARI PAKAIAN KAYU TINGGI (Sudut Kiri-Belakang — Landmark Foto Minggu Ke-2!) */}
      <group position={[-2.42, 0.65, -2.92]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.25, 2.95, 0.85]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.03, 1.015, 1.04]}>
          <boxGeometry args={[1.25, 2.95, 0.85]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Garis pemisah 2 pintu lemari & gagang */}
        <mesh position={[0, 0, 0.435]}>
          <boxGeometry args={[0.03, 2.8, 0.02]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
        <mesh position={[-0.1, 0.1, 0.46]}>
          <boxGeometry args={[0.04, 0.24, 0.05]} />
          <meshToonMaterial color="#B5A68E" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.1, 0.1, 0.46]}>
          <boxGeometry args={[0.04, 0.24, 0.05]} />
          <meshToonMaterial color="#B5A68E" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* PINTU KAMAR KOS TERKUNCI + SUDUT GELAP (Kanan-Belakang — Landmark Foto Minggu Pertama!) */}
      <group position={[1.55, 0.88, -3.35]}>
        {/* Kusen pintu */}
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[1.76, 3.45, 0.12]} />
          <meshToonMaterial color="#231D1D" gradientMap={gradientMap} />
        </mesh>
        {/* Daun pintu kayu gelap */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.56, 3.3, 0.1]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.02, 1.01, 1.3]}>
          <boxGeometry args={[1.56, 3.3, 0.1]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Gagang & grendel kunci besi terkunci rapat */}
        <mesh position={[-0.58, -0.1, 0.09]}>
          <sphereGeometry args={[0.075, 14, 14]} />
          <meshToonMaterial color="#B8A98E" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.64, 0.22, 0.08]}>
          <boxGeometry args={[0.24, 0.06, 0.05]} />
          <meshToonMaterial color="#9BA6B5" gradientMap={gradientMap} />
        </mesh>
        {/* Gantungan jaket kosong di dinding kanan pintu */}
        <mesh position={[1.05, 0.65, 0.08]}>
          <cylinderGeometry args={[0.03, 0.03, 0.16, 10]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
      </group>

      {/* KASUR SINGLE KOS (Kiri — Landmark Foto Minggu Ke-3!) */}
      <group position={[-2.15, -0.45, -0.95]}>
        {/* Dipan kayu */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.75, 0.34, 2.75]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        {/* Kasur & sprei biru malam */}
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 0.28, 2.68]} />
          <meshToonMaterial color="#2A3E59" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.28, 0]} scale={[1.025, 1.06, 1.015]}>
          <boxGeometry args={[1.68, 0.28, 2.68]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Bantal putih */}
        <mesh position={[0, 0.48, -0.92]} scale={[1, 0.45, 0.72]} castShadow>
          <sphereGeometry args={[0.42, 18, 14]} />
          <meshToonMaterial color="#DCE4EE" gradientMap={gradientMap} />
        </mesh>
        {/* Selimut terlipat di ujung kasur */}
        <mesh position={[0, 0.44, 0.72]} castShadow>
          <boxGeometry args={[1.66, 0.14, 0.92]} />
          <meshToonMaterial color="#405A7A" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* MEJA BELAJAR KOS + BUKU + LAMPU MEJA (Kanan-Depan / Tengah) */}
      {showDesk ? (
        <group position={[0.45, 0.02, 0.75]}>
          {/* Daun meja kayu */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.35, 0.1, 1.15]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
          <mesh scale={[1.015, 1.15, 1.02]}>
            <boxGeometry args={[2.35, 0.1, 1.15]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>
          {/* 4 Kaki meja ke lantai */}
          {[
            [-1.08, -0.44, -0.48],
            [1.08, -0.44, -0.48],
            [-1.08, -0.44, 0.48],
            [1.08, -0.44, 0.48],
          ].map((lp, idx) => (
            <mesh key={idx} position={lp as [number, number, number]}>
              <boxGeometry args={[0.08, 0.84, 0.08]} />
              <meshToonMaterial color="#3B2B22" gradientMap={gradientMap} />
            </mesh>
          ))}
          {/* Tumpukan 2 buku kuliah di kanan meja */}
          <mesh position={[0.78, 0.11, -0.18]} rotation={[0, -0.18, 0]} castShadow>
            <boxGeometry args={[0.46, 0.1, 0.34]} />
            <meshToonMaterial color="#30506B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.76, 0.2, -0.16]} rotation={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[0.42, 0.08, 0.3]} />
            <meshToonMaterial color="#7C343C" gradientMap={gradientMap} />
          </mesh>
          {/* HP di meja jika diperlukan */}
          {deskPhoneMode ? (
            <Smartphone3D
              position={[-0.28, 0.08, 0.05]}
              rotation={[-Math.PI / 2, 0, 0.15]}
              scale={0.55}
              screenMode={deskPhoneMode}
              frame={frame}
            />
          ) : null}
        </group>
      ) : null}

      {/* ENTITAS BAYANGAN 3D DI LATAR BELAKANG! */}
      <ShadowEntity3D stage={entityStage} frame={frame} eyeGlow={entityEyeGlow} />
    </group>
  );
};
