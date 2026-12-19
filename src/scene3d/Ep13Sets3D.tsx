import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { MotorBebek3D } from './Ep12Sets3D';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#221814';

const ToonBox13: React.FC<{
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
 * SET 1: TERAS RUMAH MALAM + MOTOR BEBEK TERPARKIR
 * Digunakan untuk Shot 1 (diam di motor), Shot 3 (siluet dari luar), Shot 5 (istri keluar pintu samping),
 * Shot 7 (bahu bergetar mengusap wajah), dan Shot 12 (pull-back hangat rumah malam).
 */
export const TerasMalamMotorSet3D: React.FC<{
  frame: number;
  curtainPeekOpen?: boolean;
  sideDoorOpen?: boolean;
  helmetOnMirror?: boolean;
  showBriefcaseOnMotor?: boolean;
  motorRotationY?: number;
  windowWarmGlow?: number;
}> = ({
  frame,
  curtainPeekOpen = false,
  sideDoorOpen = false,
  helmetOnMirror = false,
  showBriefcaseOnMotor = true,
  motorRotationY = 0.52,
  windowWarmGlow = 0.85,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const curtainShift = curtainPeekOpen
    ? interpolate(frame, [0, 35], [0.06, 0.16], {
        easing: Easing.inOut(Easing.quad),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const sideDoorAngle = sideDoorOpen
    ? interpolate(frame, [0, 45], [-0.15, -0.78], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <group>
      {/* Langit malam gelap & siluet rumah tetangga di kejauhan */}
      <mesh position={[0, 2.8, -5.2]}>
        <planeGeometry args={[16, 10]} />
        <meshBasicMaterial color="#101829" />
      </mesh>
      {/* Bulan sabit lembut & bintang tipis */}
      <mesh position={[-2.1, 4.1, -5.0]}>
        <circleGeometry args={[0.22, 24]} />
        <meshBasicMaterial color="#F7EBC8" />
      </mesh>
      <mesh position={[-2.02, 4.15, -4.98]}>
        <circleGeometry args={[0.2, 24]} />
        <meshBasicMaterial color="#101829" />
      </mesh>
      {[
        [-1.1, 4.4],
        [0.4, 4.6],
        [1.9, 4.2],
        [-2.7, 3.6],
        [2.6, 3.8],
      ].map(([sx, sy], i) => (
        <mesh key={i} position={[sx, sy, -5.0]}>
          <circleGeometry args={[0.022, 8]} />
          <meshBasicMaterial color="#DCE6F8" />
        </mesh>
      ))}

      {/* Jalan gang aspal depan pagar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 2.6]} receiveShadow>
        <planeGeometry args={[12, 4.6]} />
        <meshToonMaterial color="#252B36" gradientMap={gradientMap} />
      </mesh>

      {/* Lantai teras keramik krem dengan nat halus */}
      <ToonBox13
        args={[5.6, 0.14, 3.2]}
        color="#BDB5A6"
        position={[0, -0.07, -0.35]}
        castShadow={false}
      />
      {[-1.5, -0.5, 0.5, 1.5].map((gx) => (
        <mesh key={gx} position={[gx, 0.004, -0.35]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.015, 3.18]} />
          <meshBasicMaterial color="#9A9284" />
        </mesh>
      ))}

      {/* Dinding depan rumah sederhana */}
      <ToonBox13 args={[5.8, 3.4, 0.22]} color="#DED4C2" position={[0, 1.7, -1.85]} />
      {/* List bawah dinding (plint cokelat hangat) */}
      <ToonBox13 args={[5.82, 0.55, 0.24]} color="#8C7E6D" position={[0, 0.28, -1.84]} />

      {/* Atap kanopi teras */}
      <ToonBox13
        args={[6.0, 0.14, 3.0]}
        color="#5A4032"
        position={[0, 3.18, -0.45]}
        rotation={[0.1, 0, 0]}
      />
      {/* Tiang teras kiri & kanan */}
      <ToonBox13 args={[0.18, 3.1, 0.18]} color="#CFC4B1" position={[-2.45, 1.55, 0.92]} outline />
      <ToonBox13 args={[0.18, 3.1, 0.18]} color="#CFC4B1" position={[2.45, 1.55, 0.92]} outline />

      {/* Lampu teras kuning hangat menyala di plafon */}
      <group position={[0, 2.95, -0.55]}>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.14, 0.18, 0.08, 16]} />
          <meshToonMaterial color="#3A312C" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color="#FFF0B8" />
        </mesh>
        <pointLight
          position={[0, -0.18, 0.12]}
          intensity={1.65}
          distance={6.5}
          decay={1.8}
          color="#FFD892"
        />
      </group>

      {/* Pintu Depan Kayu */}
      <group position={[-0.42, 1.06, -1.72]}>
        <ToonBox13 args={[1.04, 2.16, 0.08]} color="#533722" position={[0, 0, 0]} />
        <mesh position={[0, 0, 0.042]} castShadow>
          <boxGeometry args={[0.92, 2.04, 0.04]} />
          <meshToonMaterial map={woodTex} color="#7A5032" gradientMap={gradientMap} />
        </mesh>
        {/* Gagang kuningan */}
        <mesh position={[0.35, -0.04, 0.085]}>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshToonMaterial color="#E0B65E" gradientMap={gradientMap} />
        </mesh>
        {/* Kaca ventilasi hangat di atas pintu */}
        <mesh position={[0, 1.24, 0.03]}>
          <planeGeometry args={[0.88, 0.24]} />
          <meshBasicMaterial color="#F5CB7A" />
        </mesh>
      </group>

      {/* Pintu Samping (di kiri teras, sedikit terbuka pada Shot 5) */}
      <group position={[-2.28, 1.04, -1.72]}>
        <ToonBox13 args={[0.88, 2.1, 0.08]} color="#4B3220" position={[0, 0, 0]} />
        <group position={[-0.38, 0, 0.03]} rotation={[0, sideDoorAngle, 0]}>
          <mesh position={[0.38, 0, 0]} castShadow>
            <boxGeometry args={[0.78, 1.98, 0.04]} />
            <meshToonMaterial map={woodTex} color="#6E472B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.68, -0.04, 0.04]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshToonMaterial color="#DFB65D" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* Jendela Ruang Tamu dengan Tirai & Cahaya Kuning Hangat dari Dalam */}
      <group position={[1.18, 1.44, -1.71]}>
        <ToonBox13 args={[1.38, 1.26, 0.09]} color="#5A3C26" position={[0, 0, 0]} />
        {/* Kaca menyala hangat */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.22, 1.1]} />
          <meshBasicMaterial
            color="#F5CA78"
            transparent
            opacity={windowWarmGlow}
          />
        </mesh>
        {/* Tirai kiri & kanan (sedikit tersibak saat istri mengintip) */}
        <mesh position={[-0.32 - curtainShift, 0, 0.035]}>
          <planeGeometry args={[0.58, 1.08]} />
          <meshToonMaterial color="#D9CCB4" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.32 + curtainShift, 0, 0.035]}>
          <planeGeometry args={[0.58, 1.08]} />
          <meshToonMaterial color="#D9CCB4" gradientMap={gradientMap} />
        </mesh>
        {/* Kusen silang jendela */}
        <ToonBox13 args={[0.05, 1.12, 0.05]} color="#5A3C26" position={[0, 0, 0.05]} />
        <ToonBox13 args={[1.24, 0.05, 0.05]} color="#5A3C26" position={[0, 0.06, 0.05]} />
      </group>

      {/* Pagar Besi Rendah di depan teras */}
      <group position={[0, 0, 1.28]}>
        <ToonBox13 args={[0.24, 1.05, 0.24]} color="#B9AFA0" position={[-2.45, 0.52, 0]} />
        <ToonBox13 args={[0.24, 1.05, 0.24]} color="#B9AFA0" position={[2.45, 0.52, 0]} />
        <ToonBox13 args={[4.75, 0.05, 0.05]} color="#2D333B" position={[0, 0.92, 0]} />
        <ToonBox13 args={[4.75, 0.05, 0.05]} color="#2D333B" position={[0, 0.22, 0]} />
        {[-2.0, -1.6, -1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.6, 2.0].map((fx) => (
          <ToonBox13
            key={fx}
            args={[0.032, 0.82, 0.032]}
            color="#2D333B"
            position={[fx, 0.56, 0]}
            castShadow={false}
          />
        ))}
      </group>

      {/* Pot tanaman hias di sudut teras */}
      <group position={[2.05, 0, -1.25]}>
        <mesh position={[0, 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.11, 0.32, 12]} />
          <meshToonMaterial color="#A85B3C" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.44, 0]} castShadow>
          <dodecahedronGeometry args={[0.22, 0]} />
          <meshToonMaterial color="#3D6B42" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Motor Bebek Terparkir di Teras */}
      <group position={[0.02, 0, 0.12]} rotation={[0, motorRotationY, 0]}>
        <MotorBebek3D
          position={[0, 0, 0]}
          rotationY={0}
          parkedStand
          headlightOn={false}
        />
        {/* Tas kerja kulit hitam tersampir di dek tengah motor */}
        {showBriefcaseOnMotor ? (
          <ToonBox13
            args={[0.14, 0.24, 0.3]}
            color="#282320"
            position={[0.16, 0.48, 0.18]}
            rotation={[0, 0, 0.14]}
            outline
          />
        ) : null}
        {/* Helm hitam tergantung di spion kiri setelah dilepas suami */}
        {helmetOnMirror ? (
          <group position={[0.24, 1.02, 0.34]} rotation={[0.25, 0.4, -0.35]}>
            <mesh castShadow>
              <sphereGeometry args={[0.135, 16, 14]} />
              <meshToonMaterial color="#20242A" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, -0.02, 0.09]} rotation={[0.15, 0, 0]}>
              <boxGeometry args={[0.2, 0.09, 0.05]} />
              <meshBasicMaterial color="#9BB6D0" transparent opacity={0.55} />
            </mesh>
          </group>
        ) : null}
      </group>
    </group>
  );
};

/**
 * SET 2: INTERIOR RUANG TAMU & JENDELA TIRAI MALAM
 * Digunakan untuk Shot 2 (istri mengintip + jam 21:15), Shot 4 (close-up gelisah di tirai),
 * Shot 9 (suami masuk rumah disambut anak), Shot 10 (istri lemas di pintu dapur), Shot 11 (teh hangat & pelukan).
 */
export const RuangTamuTiraiSet3D: React.FC<{
  frame: number;
  curtainParted?: boolean;
  frontDoorOpen?: boolean;
  showTeaCupOnTable?: boolean;
  showKitchenDoorwayFrame?: boolean;
}> = ({
  frame,
  curtainParted = false,
  frontDoorOpen = false,
  showTeaCupOnTable = false,
  showKitchenDoorwayFrame = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const curtainGap = curtainParted
    ? interpolate(frame, [0, 30], [0.05, 0.22], {
        easing: Easing.inOut(Easing.quad),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0.02;

  const doorSwing = frontDoorOpen
    ? interpolate(frame, [0, 42], [0.18, 1.15], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <group>
      {/* Lantai keramik krem hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 6.4]} />
        <meshToonMaterial color="#D6CBB7" gradientMap={gradientMap} />
      </mesh>
      {/* Karpet ruang tamu hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.15, 0.006, 0.15]} receiveShadow>
        <planeGeometry args={[2.6, 2.0]} />
        <meshToonMaterial color="#8F634A" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang (menghadap ke teras) */}
      <ToonBox13 args={[7.2, 3.6, 0.18]} color="#EAE0CC" position={[0, 1.8, -1.85]} />
      {/* Dinding kiri & kanan */}
      <ToonBox13 args={[0.18, 3.6, 6.4]} color="#E2D6BF" position={[-2.85, 1.8, 0.4]} />
      <ToonBox13 args={[0.18, 3.6, 6.4]} color="#DFD3BC" position={[2.85, 1.8, 0.4]} />

      {/* Lampu gantung ruang tamu hangat */}
      <group position={[0.1, 2.92, -0.15]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.7, 8]} />
          <meshBasicMaterial color="#3B312B" />
        </mesh>
        <mesh>
          <coneGeometry args={[0.24, 0.18, 16, 1, true]} />
          <meshToonMaterial color="#B56E42" side={THREE.DoubleSide} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshBasicMaterial color="#FFF1C2" />
        </mesh>
        <pointLight position={[0, -0.18, 0]} intensity={1.35} distance={7.5} decay={1.6} color="#FFE0A6" />
      </group>

      {/* Jendela besar ke teras malam + tirai yang bisa disibak */}
      <group position={[0.28, 1.48, -1.74]}>
        <ToonBox13 args={[1.64, 1.42, 0.1]} color="#5D3F29" position={[0, 0, 0]} />
        {/* Pemandangan malam luar jendela */}
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[1.48, 1.26]} />
          <meshBasicMaterial color="#172236" />
        </mesh>
        {/* Pendar kuning lampu teras di luar */}
        <mesh position={[0.12, 0.36, 0.015]}>
          <circleGeometry args={[0.22, 16]} />
          <meshBasicMaterial color="#F2C87A" transparent opacity={0.35} />
        </mesh>
        {/* Rel tirai */}
        <mesh position={[0, 0.78, 0.1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 1.92, 10]} />
          <meshToonMaterial color="#4A3424" gradientMap={gradientMap} />
        </mesh>
        {/* Tirai kiri */}
        <ToonBox13
          args={[0.74, 1.62, 0.04]}
          color="#EFE6D4"
          position={[-0.42 - curtainGap, -0.04, 0.09]}
          castShadow={false}
        />
        {/* Tirai kanan */}
        <ToonBox13
          args={[0.74, 1.62, 0.04]}
          color="#EFE6D4"
          position={[0.42 + curtainGap, -0.04, 0.09]}
          castShadow={false}
        />
      </group>

      {/* Jam Dinding menunjukkan pukul 21:15 */}
      <group position={[1.72, 2.02, -1.74]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.23, 0.23, 0.05, 24]} />
          <meshToonMaterial color="#4C3627" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <circleGeometry args={[0.19, 24]} />
          <meshBasicMaterial color="#FAF6EC" />
        </mesh>
        {/* Jarum jam pendek (arah jam 9 lewat sedikit -> kiri) */}
        <mesh position={[-0.055, 0.01, 0.036]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.11, 0.018, 0.008]} />
          <meshBasicMaterial color="#231D1A" />
        </mesh>
        {/* Jarum menit panjang (arah angka 3 -> kanan, 21:15) */}
        <mesh position={[0.072, 0, 0.038]}>
          <boxGeometry args={[0.145, 0.013, 0.008]} />
          <meshBasicMaterial color="#231D1A" />
        </mesh>
        <mesh position={[0, 0, 0.042]}>
          <circleGeometry args={[0.016, 10]} />
          <meshBasicMaterial color="#B94735" />
        </mesh>
      </group>

      {/* Bingkai Foto Keluarga hangat di dinding */}
      <group position={[-0.95, 1.78, -1.75]}>
        <ToonBox13 args={[0.52, 0.42, 0.04]} color="#5C3D28" />
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[0.42, 0.32]} />
          <meshBasicMaterial color="#E6D5BA" />
        </mesh>
        {/* Siluet sederhana 3 orang di foto keluarga */}
        <mesh position={[-0.08, -0.02, 0.028]}>
          <circleGeometry args={[0.042, 12]} />
          <meshBasicMaterial color="#7B5C47" />
        </mesh>
        <mesh position={[0.08, -0.03, 0.028]}>
          <circleGeometry args={[0.038, 12]} />
          <meshBasicMaterial color="#8F6A52" />
        </mesh>
        <mesh position={[0, -0.07, 0.028]}>
          <circleGeometry args={[0.028, 12]} />
          <meshBasicMaterial color="#A88267" />
        </mesh>
      </group>

      {/* Pintu Depan dari sisi dalam */}
      <group position={[-1.78, 1.05, -1.74]}>
        <ToonBox13 args={[1.02, 2.14, 0.08]} color="#523622" />
        {/* Cahaya biru malam dari luar saat pintu terbuka */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[0.92, 2.04]} />
          <meshBasicMaterial color="#18253A" />
        </mesh>
        <group position={[-0.44, 0, 0.04]} rotation={[0, doorSwing, 0]}>
          <mesh position={[0.44, 0, 0]} castShadow>
            <boxGeometry args={[0.9, 2.02, 0.045]} />
            <meshToonMaterial map={woodTex} color="#784E30" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.78, -0.04, 0.045]}>
            <sphereGeometry args={[0.034, 10, 10]} />
            <meshToonMaterial color="#DFB55B" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* Meja Makan / Ruang Tamu Kayu + Kursi + Gelas Teh Hangat */}
      <group position={[0.28, 0, 0.22]}>
        {/* Daun meja */}
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.28, 0.07, 0.78]} />
          <meshToonMaterial map={woodTex} color="#8B5E3C" gradientMap={gradientMap} />
        </mesh>
        {/* 4 kaki meja */}
        {[
          [-0.56, -0.32],
          [0.56, -0.32],
          [-0.56, 0.32],
          [0.56, 0.32],
        ].map(([kx, kz], i) => (
          <ToonBox13 key={i} args={[0.06, 0.72, 0.06]} color="#6E472B" position={[kx, 0.36, kz]} />
        ))}
        {/* Kursi kayu di sisi kiri meja */}
        <group position={[-0.78, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <ToonBox13 args={[0.42, 0.05, 0.42]} color="#7D5234" position={[0, 0.45, 0]} />
          <ToonBox13 args={[0.42, 0.46, 0.05]} color="#6C452A" position={[0, 0.68, -0.19]} />
          {[
            [-0.17, -0.17],
            [0.17, -0.17],
            [-0.17, 0.17],
            [0.17, 0.17],
          ].map(([cx, cz], idx) => (
            <ToonBox13 key={idx} args={[0.045, 0.44, 0.045]} color="#6C452A" position={[cx, 0.22, cz]} />
          ))}
        </group>
        {/* Gelas teh hangat & uap tipis */}
        {showTeaCupOnTable ? (
          <group position={[-0.22, 0.78, 0.04]}>
            <mesh position={[0, 0.065, 0]} castShadow>
              <cylinderGeometry args={[0.048, 0.04, 0.12, 14]} />
              <meshToonMaterial color="#E8DFCE" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 0.115, 0]}>
              <cylinderGeometry args={[0.042, 0.042, 0.01, 14]} />
              <meshBasicMaterial color="#8A4B22" />
            </mesh>
            {/* Uap hangat naik pelan */}
            {[0, 1, 2].map((s) => {
              const p = ((frame * 0.025 + s * 0.33) % 1);
              return (
                <mesh
                  key={s}
                  position={[Math.sin(p * 5 + s) * 0.018, 0.15 + p * 0.18, 0]}
                >
                  <sphereGeometry args={[0.014 * (1 - p * 0.4), 8, 8]} />
                  <meshBasicMaterial color="#FFF6E5" transparent opacity={(1 - p) * 0.42} />
                </mesh>
              );
            })}
          </group>
        ) : null}
      </group>

      {/* Bingkai Kusen Pintu Dapur (Foreground frame untuk Shot 10 istri lemas) */}
      {showKitchenDoorwayFrame ? (
        <group position={[1.55, 1.15, 1.35]} rotation={[0, -0.32, 0]}>
          <ToonBox13 args={[0.14, 2.4, 0.16]} color="#4B3222" position={[-0.68, 0, 0]} />
          <ToonBox13 args={[0.14, 2.4, 0.16]} color="#4B3222" position={[0.68, 0, 0]} />
          <ToonBox13 args={[1.5, 0.16, 0.16]} color="#4B3222" position={[0, 1.16, 0]} />
        </group>
      ) : null}
    </group>
  );
};

/**
 * SET 3: MACRO AMPLOP PHK KUSUT DI PANGKUAN SUAMI (Shot 6)
 * Menggunakan CanvasTexture tajam dengan teks resmi "PEMBERITAHUAN PHK" + tangan gemetar pelan.
 */
export const AmplopPHKMacroSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const envelopeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Kertas putih agak kusut/hangat
      ctx.fillStyle = '#F3EFE6';
      ctx.fillRect(0, 0, 512, 320);

      // Bayangan lipatan kertas kusut diagonal
      ctx.strokeStyle = 'rgba(130, 118, 102, 0.22)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 95);
      ctx.lineTo(512, 118);
      ctx.moveTo(165, 0);
      ctx.lineTo(190, 320);
      ctx.moveTo(355, 0);
      ctx.lineTo(335, 320);
      ctx.stroke();

      // Garis kop surat di atas
      ctx.fillStyle = '#2B3A4E';
      ctx.fillRect(36, 36, 440, 6);
      ctx.font = 'bold 20px sans-serif';
      ctx.fillStyle = '#2B3A4E';
      ctx.fillText('PT. KARYA MANDIRI NUSANTARA', 36, 72);
      ctx.font = '14px sans-serif';
      ctx.fillStyle = '#6A7482';
      ctx.fillText('DIVISI SUMBER DAYA MANUSIA — RAHASIA', 36, 94);

      // Stempel merah resmi: PEMBERITAHUAN PHK
      ctx.save();
      ctx.translate(256, 185);
      ctx.rotate(-0.07);
      ctx.strokeStyle = '#B82924';
      ctx.lineWidth = 5;
      ctx.strokeRect(-178, -40, 356, 80);
      ctx.strokeStyle = 'rgba(184, 41, 36, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(-170, -32, 340, 64);

      ctx.font = 'bold 28px sans-serif';
      ctx.fillStyle = '#B82924';
      ctx.textAlign = 'center';
      ctx.fillText('PEMBERITAHUAN PHK', 0, 10);
      ctx.restore();

      // Garis teks kecil di bawah
      ctx.fillStyle = '#8B877E';
      ctx.fillRect(36, 258, 280, 7);
      ctx.fillRect(36, 276, 210, 7);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const trembleX = Math.sin(frame * 0.62) * 0.0045;
  const trembleY = Math.cos(frame * 0.78) * 0.0035;
  const tilt = interpolate(frame, [0, 160], [-0.06, 0.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group>
      {/* Latar malam + celana gelap pangkuan suami jauh di belakang amplop agar tidak menutupi kertas */}
      <mesh position={[0, -0.55, -1.35]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[2.8, 0.45, 1.2]} />
        <meshToonMaterial color="#232A36" gradientMap={gradientMap} />
      </mesh>
      {/* Ujung jok & stang motor samar di latar atas */}
      <ToonBox13 args={[1.1, 0.24, 0.32]} color="#1D222B" position={[0, 0.72, -1.45]} />

      {/* Amplop PHK + kedua tangan gemetar (proporsi pas di layar 9:16) */}
      <group position={[trembleX, 0.14 + trembleY, 0.05]} rotation={[0.14, tilt, 0.02]}>
        {/* Amplop utama */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.64, 0.41, 0.018]} />
          <meshToonMaterial map={envelopeTexture} gradientMap={gradientMap} />
        </mesh>
        {/* Outline gelap tipis */}
        <mesh scale={[1.018, 1.025, 1.05]}>
          <boxGeometry args={[0.64, 0.41, 0.018]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>

        {/* Tangan Kiri menggenggam tepi kiri amplop */}
        <group position={[-0.31, -0.05, 0.032]} rotation={[0, 0, 0.12]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.038, 0.1, 8, 12]} />
            <meshToonMaterial color="#D9A37C" gradientMap={gradientMap} />
          </mesh>
          {/* Lengan jaket kerja gelap */}
          <ToonBox13 args={[0.14, 0.28, 0.12]} color="#2E3B4E" position={[-0.08, -0.22, -0.04]} />
        </group>

        {/* Tangan Kanan menggenggam tepi kanan amplop */}
        <group position={[0.31, -0.06, 0.032]} rotation={[0, 0, -0.14]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.038, 0.1, 8, 12]} />
            <meshToonMaterial color="#D9A37C" gradientMap={gradientMap} />
          </mesh>
          <ToonBox13 args={[0.14, 0.28, 0.12]} color="#2E3B4E" position={[0.08, -0.22, -0.04]} />
        </group>
      </group>

      {/* Cahaya kuning hangat dari lampu teras di atas-depan */}
      <pointLight position={[0.2, 1.1, 1.4]} intensity={2.2} distance={6} color="#FFE4AD" />
    </group>
  );
};

/**
 * SET 4: CLOSE-UP SPION MOTOR — LATIHAN SENYUM (Shot 8 Ikonik)
 * Pantulan wajah 3D toon suami di dalam kaca spion motor yang perlahan menarik napas
 * lalu melatih bibirnya dari sedih menjadi senyum tenang.
 */
export const SpionLatihanSenyumSet3D: React.FC<{
  frame: number;
  smileStartFrame?: number;
  smileEndFrame?: number;
}> = ({ frame, smileStartFrame = 75, smileEndFrame = 165 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const smileProgress = interpolate(frame, [smileStartFrame, smileEndFrame], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Tarikan napas dalam tepat sebelum tersenyum
  const inhaleLift = interpolate(
    frame,
    [smileStartFrame - 30, smileStartFrame, smileStartFrame + 28],
    [0, 0.028, 0.008],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Alis dari sedih (miring ke atas di tengah) -> rileks lembut
  const browAngle = interpolate(smileProgress, [0, 1], [0.24, -0.04]);
  // Kurva mulut: 3 segmen kecil yang bergerak dari lengkung sedih -> datar -> senyum hangat
  const mouthCenterY = interpolate(smileProgress, [0, 1], [-0.072, -0.095]);
  const mouthCornerY = interpolate(smileProgress, [0, 1], [-0.096, -0.068]);
  const tearOpacity = interpolate(smileProgress, [0, 0.65, 1], [0.85, 0.45, 0.15]);

  return (
    <group>
      {/* Latar malam lembut dengan bokeh lampu teras hangat */}
      <mesh position={[0, 0, -2.2]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color="#121A2B" />
      </mesh>
      {[
        [-0.75, 0.65, 0.24, '#FFD68A', 0.26],
        [0.82, 0.42, 0.18, '#FFE3A8', 0.2],
        [-0.55, -0.58, 0.15, '#7FA2D4', 0.16],
        [0.68, -0.46, 0.22, '#F7C97E', 0.22],
      ].map(([bx, by, br, col, op], idx) => (
        <mesh key={idx} position={[bx as number, by as number, -1.9]}>
          <circleGeometry args={[br as number, 20]} />
          <meshBasicMaterial color={col as string} transparent opacity={op as number} />
        </mesh>
      ))}

      {/* Tangkai besi krom spion motor */}
      <mesh position={[-0.38, -0.52, -0.12]} rotation={[0, 0, -0.45]} castShadow>
        <cylinderGeometry args={[0.024, 0.024, 0.85, 12]} />
        <meshToonMaterial color="#C8D0D8" gradientMap={gradientMap} />
      </mesh>

      {/* Rumah Spion Hitam (cangkang di z = -0.16 agar tidak pernah menutupi kaca & pantulan!) */}
      <group position={[0, 0.08, 0]} rotation={[0.02, -0.04, 0.01]}>
        {/* Cangkang belakang spion datar di z = -0.16 */}
        <mesh scale={[1.22, 0.88, 0.16]} position={[0, 0, -0.16]}>
          <sphereGeometry args={[0.48, 28, 22]} />
          <meshToonMaterial color="#1D2128" gradientMap={gradientMap} />
        </mesh>
        {/* Bingkai bevel hitam spion */}
        <mesh scale={[1.18, 0.85, 1]} position={[0, 0, 0.015]}>
          <torusGeometry args={[0.45, 0.034, 14, 36]} />
          <meshToonMaterial color="#2D333D" gradientMap={gradientMap} />
        </mesh>

        {/* Permukaan kaca cermin reflektif kebiruan hangat */}
        <mesh scale={[1.16, 0.83, 1]} position={[0, 0, 0.0]}>
          <circleGeometry args={[0.445, 36]} />
          <meshBasicMaterial color="#34435C" />
        </mesh>
        {/* Garis kilau kaca spion diagonal */}
        <mesh position={[0.22, 0.16, 0.008]} rotation={[0, 0, -0.55]}>
          <planeGeometry args={[0.07, 0.46]} />
          <meshBasicMaterial color="#E6F0FF" transparent opacity={0.18} />
        </mesh>

        {/* === PANTULAN WAJAH SUAMI DI DALAM KACA SPION (terang & tajam di depan kaca) === */}
        <group position={[0, -0.01 + inhaleLift, 0.06]} scale={[0.88, 0.88, 0.18]}>
          {/* Bahu & kerah jaket kerja (tetap rapi di dalam bingkai kaca spion) */}
          <mesh position={[0, -0.21, 0]} scale={[1.08, 0.52, 0.8]}>
            <sphereGeometry args={[0.21, 18, 14]} />
            <meshToonMaterial color="#324258" gradientMap={gradientMap} />
          </mesh>
          {/* Leher */}
          <mesh position={[0, -0.15, 0.02]}>
            <cylinderGeometry args={[0.072, 0.082, 0.11, 12]} />
            <meshToonMaterial color="#D9A37C" gradientMap={gradientMap} />
          </mesh>
          {/* Kepala */}
          <mesh position={[0, 0.05, 0.04]}>
            <sphereGeometry args={[0.21, 24, 20]} />
            <meshToonMaterial color="#E5B18B" gradientMap={gradientMap} />
          </mesh>
          {/* Rambut rapi gelap */}
          <mesh position={[0, 0.13, 0.02]} scale={[1.05, 0.72, 1.05]}>
            <sphereGeometry args={[0.21, 20, 16]} />
            <meshToonMaterial color="#231D1A" gradientMap={gradientMap} />
          </mesh>

          {/* Alis Kiri & Kanan */}
          <mesh position={[-0.075, 0.105, 0.24]} rotation={[0, 0, browAngle]}>
            <boxGeometry args={[0.072, 0.016, 0.015]} />
            <meshBasicMaterial color="#201A17" />
          </mesh>
          <mesh position={[0.075, 0.105, 0.24]} rotation={[0, 0, -browAngle]}>
            <boxGeometry args={[0.072, 0.016, 0.015]} />
            <meshBasicMaterial color="#201A17" />
          </mesh>

          {/* Mata Kiri & Kanan (putih mata + pupil ekspresif) */}
          <mesh position={[-0.072, 0.052, 0.235]}>
            <circleGeometry args={[0.032, 14]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0.072, 0.052, 0.235]}>
            <circleGeometry args={[0.032, 14]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-0.072, 0.05, 0.245]}>
            <circleGeometry args={[0.019, 12]} />
            <meshBasicMaterial color="#1C1614" />
          </mesh>
          <mesh position={[0.072, 0.05, 0.245]}>
            <circleGeometry args={[0.019, 12]} />
            <meshBasicMaterial color="#1C1614" />
          </mesh>
          {/* Kilau mata & tetes air mata tipis yang perlahan mereda */}
          <mesh position={[-0.065, 0.058, 0.252]}>
            <circleGeometry args={[0.006, 8]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0.079, 0.058, 0.252]}>
            <circleGeometry args={[0.006, 8]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0.088, 0.015, 0.248]}>
            <circleGeometry args={[0.012, 10]} />
            <meshBasicMaterial color="#AEE0FF" transparent opacity={tearOpacity} />
          </mesh>

          {/* Kumis tipis khas suami */}
          <mesh position={[0, -0.025, 0.242]}>
            <boxGeometry args={[0.068, 0.016, 0.01]} />
            <meshBasicMaterial color="#241C18" />
          </mesh>

          {/* Mulut yang perlahan dilatih dari sedih -> senyum hangat */}
          <mesh position={[0, mouthCenterY, 0.244]}>
            <boxGeometry args={[0.056, 0.014, 0.01]} />
            <meshBasicMaterial color="#5A2F22" />
          </mesh>
          <mesh
            position={[-0.038, (mouthCenterY + mouthCornerY) / 2, 0.244]}
            rotation={[0, 0, interpolate(smileProgress, [0, 1], [0.46, -0.5])]}
          >
            <boxGeometry args={[0.038, 0.013, 0.01]} />
            <meshBasicMaterial color="#5A2F22" />
          </mesh>
          <mesh
            position={[0.038, (mouthCenterY + mouthCornerY) / 2, 0.244]}
            rotation={[0, 0, interpolate(smileProgress, [0, 1], [-0.46, 0.5])]}
          >
            <boxGeometry args={[0.038, 0.013, 0.01]} />
            <meshBasicMaterial color="#5A2F22" />
          </mesh>
        </group>
      </group>

      {/* Cahaya fill hangat depan agar pantulan wajah di spion terlihat jelas & emosional */}
      <pointLight position={[0.25, 0.4, 1.8]} intensity={2.4} distance={6} color="#FFE5B8" />
    </group>
  );
};
