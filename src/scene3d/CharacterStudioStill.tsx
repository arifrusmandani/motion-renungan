import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Character3DV4, type CharacterV4Config } from './Character3DV4';

export type StudioRowProps = {
  variant: 'femaleHair' | 'hijabAndCast' | 'boysAndYouth' | 'menAndElders';
};

interface StudioCardSpec {
  title: string;
  subtitle: string;
  actor: CharacterV4Config;
}

const STUDIO_ROWS: Record<StudioRowProps['variant'], StudioCardSpec[]> = {
  femaleHair: [
    {
      title: '1. Rambut Panjang Tergerai',
      subtitle: 'longFlowing + jepit pastel',
      actor: {
        id: 'cat-long-flowing',
        role: 'istriMuda',
        hairStyleOverride: 'longFlowing',
        hairAccessoryColor: '#F5C4CF',
        position: [-2.1, 0, 0],
        rotationY: 0.14,
        scale: 0.96,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '2. Panjang Ikat Setengah',
      subtitle: 'halfUpLong + pita lembut',
      actor: {
        id: 'cat-half-up',
        role: 'istriMuda',
        hairStyleOverride: 'halfUpLong',
        hairAccessoryColor: '#F2B8C6',
        position: [-0.7, 0, 0],
        rotationY: -0.22,
        scale: 0.96,
        posture: 'stand',
        action: 'idle',
        mood: 'happy',
        blinkOffset: 99,
      },
    },
    {
      title: '3. Bob Sebahu Modern',
      subtitle: 'shoulderBob + anting mutiara',
      actor: {
        id: 'cat-bob',
        role: 'istriMuda',
        hairStyleOverride: 'shoulderBob',
        hairAccessoryColor: '#E8C58E',
        position: [0.7, 0, 0],
        rotationY: 0.16,
        scale: 0.96,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '4. Kepang Samping Bahu',
      subtitle: 'sideBraid + pita ujung',
      actor: {
        id: 'cat-braid',
        role: 'istriMuda',
        hairStyleOverride: 'sideBraid',
        hairAccessoryColor: '#F2B8C6',
        position: [2.1, 0, 0],
        rotationY: -0.14,
        scale: 0.96,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
  ],
  hijabAndCast: [
    {
      title: '5. Kerudung Pashmina',
      subtitle: 'hijabPashmina (istri muda)',
      actor: {
        id: 'cat-pashmina',
        role: 'istriMuda',
        hairStyleOverride: 'hijabPashmina',
        hijabColorOverride: '#EFE2D6',
        position: [-2.1, 0, 0],
        rotationY: 0.16,
        scale: 0.96,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '6. Kerudung Syar’i Ibu',
      subtitle: 'hijabSyari (ibuMuda)',
      actor: {
        id: 'cat-syari',
        role: 'ibuMuda',
        hairStyleOverride: 'hijabSyari',
        position: [-0.7, 0, 0],
        rotationY: 0.12,
        scale: 0.98,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '7. Sanggul Jawa Elegan',
      subtitle: 'classicBun (simbahPutri)',
      actor: {
        id: 'cat-bun',
        role: 'simbahPutri',
        hairStyleOverride: 'classicBun',
        position: [0.7, 0, 0],
        rotationY: -0.34,
        scale: 0.95,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '8. Pria Dewasa V6.5',
      subtitle: 'sidePart + bahu kapsul mulus',
      actor: {
        id: 'cat-male',
        role: 'anakDewasa',
        position: [2.1, 0, 0],
        rotationY: -0.14,
        scale: 1.0,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
  ],
  boysAndYouth: [
    {
      title: '1. Anak Laki-laki',
      subtitle: 'anakKecil (kaos + celana pendek)',
      actor: {
        id: 'cat-boy-casual',
        role: 'anakKecil',
        position: [-2.1, 0, 0],
        rotationY: 0.14,
        scale: 0.78,
        posture: 'stand',
        action: 'idle',
        mood: 'happy',
        blinkOffset: 99,
      },
    },
    {
      title: '2. Anak SD Laki-laki',
      subtitle: 'anakSeragamSD + ransel',
      actor: {
        id: 'cat-boy-sd',
        role: 'anakSeragamSD',
        wearBackpack: true,
        position: [-0.7, 0, 0],
        rotationY: -0.16,
        scale: 0.82,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '3. Siswa SMA Cowok',
      subtitle: 'siswaSMA (putih abu + dasi)',
      actor: {
        id: 'cat-sma',
        role: 'siswaSMA',
        position: [0.7, 0, 0],
        rotationY: 0.14,
        scale: 0.96,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '4. Karyawan / Dewasa',
      subtitle: 'karyawanArif + lanyard ID',
      actor: {
        id: 'cat-office',
        role: 'karyawanArif',
        position: [2.1, 0, 0],
        rotationY: -0.14,
        scale: 1.0,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
  ],
  menAndElders: [
    {
      title: '5. Bapak Muda',
      subtitle: 'bapakMuda (kemeja + kumis)',
      actor: {
        id: 'cat-bapak-muda',
        role: 'bapakMuda',
        position: [-2.1, 0, 0],
        rotationY: 0.14,
        scale: 1.0,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '6. Satpam / Pekerja',
      subtitle: 'satpamRS (topi dinas)',
      actor: {
        id: 'cat-satpam',
        role: 'satpamRS',
        position: [-0.7, 0, 0],
        rotationY: 0.12,
        scale: 1.0,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '7. Bapak Tua / Kakek',
      subtitle: 'kakekTua (uban + kemeja)',
      actor: {
        id: 'cat-kakek',
        role: 'kakekTua',
        position: [0.7, 0, 0],
        rotationY: -0.14,
        scale: 0.98,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
    {
      title: '8. Mbah Kakung Jawa',
      subtitle: 'mbahKakungJawa (peci + lurik)',
      actor: {
        id: 'cat-mbah',
        role: 'mbahKakungJawa',
        position: [2.1, 0, 0],
        rotationY: -0.16,
        scale: 0.98,
        posture: 'stand',
        action: 'idle',
        mood: 'warmSmile',
        blinkOffset: 99,
      },
    },
  ],
};

const StudioCameraRig: React.FC = () => {
  const { camera } = useThree();
  camera.position.set(0, 1.02, 5.15);
  camera.lookAt(0, 0.86, 0);
  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = 26;
    camera.updateProjectionMatrix();
  }
  return null;
};

export const CharacterStudioStill: React.FC<StudioRowProps> = ({ variant }) => {
  const specs = STUDIO_ROWS[variant];

  return (
    <div
      style={{
        width: 1600,
        height: 640,
        position: 'relative',
        background: 'linear-gradient(180deg, #F6EFE6 0%, #E8DDD0 100%)',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
      }}
    >
      <ThreeCanvas
        width={1600}
        height={640}
        shadows
        dpr={1}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
        camera={{ fov: 26, near: 0.1, far: 40, position: [0, 1.02, 5.15] }}
      >
        <color attach="background" args={['#F2E9DE']} />
        <StudioCameraRig />
        <ambientLight intensity={0.78} color="#FFF7EE" />
        <hemisphereLight args={['#FFFDF8', '#D8C4AE', 0.65]} />
        <directionalLight
          position={[3.5, 5.2, 4.5]}
          intensity={1.15}
          color="#FFF3E0"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-3.2, 2.8, -2.5]} intensity={0.55} color="#D8E8FF" />

        {/* Lantai studio krem lembut */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[16, 12]} />
          <meshStandardMaterial color="#E6DACB" roughness={0.95} />
        </mesh>

        {specs.map((spec) => (
          <Character3DV4 key={spec.actor.id} config={spec.actor} frame={24} />
        ))}
      </ThreeCanvas>

      {/* Label rapi di bagian bawah tiap karakter */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          bottom: 14,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20,
          pointerEvents: 'none',
        }}
      >
        {specs.map((spec) => (
          <div
            key={spec.actor.id}
            style={{
              background: 'rgba(30, 22, 18, 0.84)',
              borderRadius: 12,
              padding: '8px 14px',
              textAlign: 'center',
              color: '#FFF9F2',
              boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 0.2 }}>
              {spec.title}
            </div>
            <div style={{ fontSize: 14, color: '#EBD4BA', marginTop: 2 }}>
              {spec.subtitle}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
