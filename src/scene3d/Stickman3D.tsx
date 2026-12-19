import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { Smartphone3D, type PhoneScreenMode } from './PhoneAndRooms3D';
import { getToonGradientMap } from './toonMaterials';

export type CharacterRole =
  | 'ayah'
  | 'anak'
  | 'anakTeal'
  | 'anakRantau'
  | 'anakRantauTeal'
  | 'adik'
  | 'adikTeal'
  | 'kakakOffice'
  | 'kakakOjol'
  | 'mahasiswa'
  | 'ibu';
export type CharacterMood = 'neutral' | 'stern' | 'sad' | 'warm' | 'shock';
export type ArmPose =
  | 'restTable'
  | 'sipCup'
  | 'sadDown'
  | 'holdPaper'
  | 'pourCoffee'
  | 'gentleTalk'
  | 'holdPhoneEar'
  | 'hangUpPhone'
  | 'lowerPhoneLook'
  | 'claspHands'
  | 'placePhoneDown'
  | 'holdSelfie'
  | 'scrollPhone'
  | 'touchChest';

export interface HeadMotionSpec {
  fromYaw?: number;
  toYaw?: number;
  fromPitch?: number;
  toPitch?: number;
  fromRoll?: number;
  toRoll?: number;
  startFrame?: number;
  endFrame?: number;
}

interface Stickman3DProps {
  role: CharacterRole;
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  mood: CharacterMood;
  armPose?: ArmPose;
  frame: number;
  blinkOffset?: number;
  isSpeaking?: boolean;
  headYaw?: number;
  headPitch?: number;
  headRoll?: number;
  headMotion?: HeadMotionSpec;
  eyeLookX?: number;
  eyeLookY?: number;
  bodyLeanX?: number;
  bodyLeanZ?: number;
  actionProgress?: number;
  aged?: boolean;
  /** Layar HP jika karakter memegang HP (holdPhoneEar / hangUpPhone / lowerPhoneLook). */
  heldPhoneScreen?: PhoneScreenMode;
  heldPhoneEndAtFrame?: number;
  /** Efek mata berkaca-kaca halus di momen emosional. */
  teary?: boolean;
  /** Tampilkan kaki stickman 3D & sepatu (penting untuk wide/medium-wide room shots!). */
  showLegs?: boolean;
  /** Pancaran cahaya layar HP biru-cyan dingin ke wajah (horor teknologi). */
  phoneCyanGlow?: boolean;
  /** Frame lokal saat karakter wajib berkedip jelas (6 frame, untuk efek telat berkedip di cermin!). */
  forcedBlinkAt?: number;
  /** Senyum lebar tak wajar (uncanny horror grin untuk pantulan cermin). */
  uncannyGrin?: boolean;
}

const OUTLINE_COLOR = DESIGN_TOKENS.colors.atmosphere.toonOutline;

const ToonPart: React.FC<{
  geometry: React.ReactNode;
  color: string;
  outlineScale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
}> = ({
  geometry,
  color,
  outlineScale = 1.06,
  position,
  rotation,
  scale,
  castShadow = true,
  receiveShadow = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const oScale: [number, number, number] = Array.isArray(outlineScale)
    ? outlineScale
    : [outlineScale, outlineScale, outlineScale];

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        {geometry}
        <meshToonMaterial color={color} gradientMap={gradientMap} />
      </mesh>
      <mesh scale={oScale}>
        {geometry}
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/**
 * Karakter 3D Cel-Shaded Stickman V2:
 * - Eye catchlight (#FFFFFF) + arah tatapan dinamis (eyeLookX/Y) + efek berkaca-kaca (teary)
 * - Leher & kerah baju 3D + rambut side-part Anak Rantau + hijab berlapis dengan ciput & juntai bahu Ibu
 * - Keyframed head acting (yaw/pitch/roll), body lean, sigh/breathing, & koreografi lengan memegang HP 3D nyata!
 */
export const Stickman3D: React.FC<Stickman3DProps> = ({
  role,
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  mood,
  armPose = 'restTable',
  frame,
  blinkOffset = 0,
  isSpeaking = false,
  headYaw = 0,
  headPitch = 0,
  headRoll = 0,
  headMotion,
  eyeLookX = 0,
  eyeLookY = 0,
  bodyLeanX = 0,
  bodyLeanZ = 0,
  actionProgress = 0,
  aged = false,
  heldPhoneScreen = 'callActive',
  heldPhoneEndAtFrame = 35,
  teary = false,
  showLegs = false,
  phoneCyanGlow = false,
  forcedBlinkAt,
  uncannyGrin = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const { characters } = DESIGN_TOKENS.colors;

  const isMaleYoung =
    role === 'anakRantau' ||
    role === 'anakRantauTeal' ||
    role === 'adik' ||
    role === 'adikTeal' ||
    role === 'kakakOffice' ||
    role === 'kakakOjol' ||
    role === 'mahasiswa';
  const isHijab = role === 'ibu' || role === 'anak' || role === 'anakTeal';
  const isOjol = role === 'kakakOjol';
  const isHoodie = role === 'mahasiswa';

  const skinColor =
    role === 'ayah' || role === 'kakakOffice' || role === 'kakakOjol'
      ? aged
        ? '#BFA082'
        : characters.suami.skin
      : role === 'ibu'
        ? characters.ibu.skin
        : characters.istri.skin;

  const torsoColor =
    role === 'mahasiswa'
      ? '#2B3A4D'
      : role === 'kakakOjol'
        ? '#2D6B3C'
        : role === 'ayah' || role === 'anakRantau' || role === 'kakakOffice'
          ? characters.suami.shirt
          : role === 'ibu'
            ? characters.ibu.shirt
            : role === 'anakTeal' || role === 'anakRantauTeal' || role === 'adikTeal'
              ? characters.istri.dressTimeSkip
              : characters.istri.dressAct1;

  const collarColor =
    role === 'mahasiswa'
      ? '#1B2533'
      : role === 'kakakOjol'
        ? '#191D23'
        : role === 'anakRantauTeal' || role === 'adikTeal'
          ? '#0D4644'
          : role === 'adik'
            ? '#6E323F'
            : role === 'ibu'
              ? '#3E411E'
              : '#E8EEF5';

  const hijabColor =
    role === 'ibu'
      ? characters.ibu.hijab
      : role === 'anak' || role === 'anakTeal'
        ? characters.istri.hijab
        : null;

  const ciputColor = role === 'ibu' ? '#5A2C0E' : '#A6780E';

  // Pernapasan & ayunan badan organik yang lebih hidup
  const breath = Math.sin((frame + blinkOffset * 3) * 0.085) * 0.016;
  const microSway = Math.sin((frame + blinkOffset * 5) * 0.045) * 0.022;

  // Keyframed head motion (mengangguk, menoleh, miring penuh empati)
  const headProg = headMotion
    ? interpolate(
        frame,
        [headMotion.startFrame ?? 0, headMotion.endFrame ?? 60],
        [0, 1],
        {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        },
      )
    : 0;

  const curYaw =
    headMotion && headMotion.toYaw !== undefined
      ? (headMotion.fromYaw ?? headYaw) +
        (headMotion.toYaw - (headMotion.fromYaw ?? headYaw)) * headProg
      : headYaw + Math.sin(frame * 0.035 + blinkOffset) * 0.025;

  const curPitch =
    headMotion && headMotion.toPitch !== undefined
      ? (headMotion.fromPitch ?? headPitch) +
        (headMotion.toPitch - (headMotion.fromPitch ?? headPitch)) * headProg
      : headPitch + (isSpeaking ? Math.sin(frame * 0.22) * 0.025 : 0);

  const curRoll =
    headMotion && headMotion.toRoll !== undefined
      ? (headMotion.fromRoll ?? headRoll) +
        (headMotion.toRoll - (headMotion.fromRoll ?? headRoll)) * headProg
      : headRoll + microSway * 0.7;

  // Kedip mata alami tiap ~74 frame + kedip presisi forcedBlinkAt (6 frame jelas!)
  const blinkCycle = (frame + blinkOffset) % 74;
  const isForcedBlink =
    forcedBlinkAt !== undefined && frame >= forcedBlinkAt && frame <= forcedBlinkAt + 6;
  const forcedBlinkScale = isForcedBlink
    ? frame === forcedBlinkAt || frame === forcedBlinkAt + 6
      ? 0.38
      : 0.06
    : null;
  const eyeScaleY =
    forcedBlinkScale !== null
      ? forcedBlinkScale
      : uncannyGrin
        ? 1.16
        : blinkCycle === 69 || blinkCycle === 73
          ? 0.42
          : blinkCycle >= 70 && blinkCycle <= 72
            ? 0.08
            : mood === 'shock'
              ? 1.15
              : 1.0;

  // Lip-sync lebih natural (kombinasi 2 gelombang agar ritme vokal terasa organik)
  const mouthOpen = isSpeaking
    ? 0.28 +
      0.48 * Math.abs(Math.sin(frame * 0.58)) +
      0.24 * Math.abs(Math.sin(frame * 0.91 + 0.8))
    : 0;

  const browConfig = (() => {
    switch (mood) {
      case 'stern':
        return { y: 0.2, tilt: -0.24 };
      case 'sad':
        return { y: 0.215, tilt: 0.28 };
      case 'shock':
        return { y: 0.26, tilt: 0.24 };
      case 'warm':
        return { y: 0.23, tilt: 0.08 };
      default:
        return { y: 0.21, tilt: -0.04 };
    }
  })();

  const p = Math.min(1, Math.max(0, actionProgress));

  const arms = (() => {
    switch (armPose) {
      case 'holdPhoneEar': {
        const subtle = Math.sin(frame * 0.09) * 0.04;
        // Exact 2D/3D kinematics: elbow at (+0.81, +0.78), hand + phone flush against right ear (+0.59, +1.23)!
        return {
          lUpper: [-0.25, 0, -0.18] as [number, number, number],
          lFore: [-0.55, 0, 0.12] as [number, number, number],
          rUpper: [-0.14 + subtle, 0, 2.25] as [number, number, number],
          rFore: [-0.12, 0, 1.35] as [number, number, number],
          phoneInRightHand: true,
        };
      }
      case 'hangUpPhone': {
        // 0..0.52 HP menempel persis di telinga -> 0.52..0.94 turun ke depan dada untuk menekan tombol tutup!
        const drop = interpolate(p, [0.52, 0.94], [0, 1], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          lUpper: [-0.28 - drop * 0.55, 0, -0.18 + drop * 0.35] as [number, number, number],
          lFore: [-0.55 - drop * 0.45, 0, 0.12 + drop * 0.55] as [number, number, number],
          rUpper: [-0.14 - drop * 0.42, 0, 2.25 - drop * 1.65] as [number, number, number],
          rFore: [-0.12 - drop * 0.48, 0, 1.35 - drop * 0.45] as [number, number, number],
          phoneInRightHand: true,
        };
      }
      case 'lowerPhoneLook': {
        const drop = interpolate(p, [0.18, 0.76], [0, 1], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          lUpper: [-0.25, 0, -0.18] as [number, number, number],
          lFore: [-0.55, 0, 0.12] as [number, number, number],
          rUpper: [-0.14 - drop * 0.48, 0, 2.25 - drop * 1.72] as [number, number, number],
          rFore: [-0.12 - drop * 0.52, 0, 1.35 - drop * 0.52] as [number, number, number],
          phoneInRightHand: true,
        };
      }
      case 'claspHands': {
        const fidget = Math.sin(frame * 0.11) * 0.05;
        return {
          lUpper: [-0.45 + fidget, 0, -0.22] as [number, number, number],
          lFore: [-0.95, 0, 0.58] as [number, number, number],
          rUpper: [-0.45 - fidget, 0, 0.22] as [number, number, number],
          rFore: [-0.95, 0, -0.58] as [number, number, number],
          phoneInRightHand: false,
        };
      }
      case 'placePhoneDown': {
        const reach = Math.sin(p * Math.PI);
        return {
          lUpper: [-0.32, 0, -0.18] as [number, number, number],
          lFore: [-0.68, 0, 0.1] as [number, number, number],
          rUpper: [-0.42 - reach * 0.68, 0, 0.18] as [number, number, number],
          rFore: [-0.72 + reach * 0.35, 0, -0.12] as [number, number, number],
          phoneInRightHand: false,
        };
      }
      case 'sipCup': {
        const lift = Math.sin(p * Math.PI);
        return {
          lUpper: [0.35, 0, 0.28] as [number, number, number],
          lFore: [-0.95, 0, -0.15] as [number, number, number],
          rUpper: [0.45 + lift * 0.85, 0, -0.22 + lift * 0.14] as [number, number, number],
          rFore: [-0.95 - lift * 0.75, 0, 0.2] as [number, number, number],
          phoneInRightHand: false,
        };
      }
      case 'holdPaper':
        return {
          lUpper: [0.95, 0.25, 0.18] as [number, number, number],
          lFore: [-1.05, 0, -0.25] as [number, number, number],
          rUpper: [0.95, -0.25, -0.18] as [number, number, number],
          rFore: [-1.05, 0, 0.25] as [number, number, number],
          phoneInRightHand: false,
        };
      case 'pourCoffee': {
        const tilt = Math.sin(p * Math.PI);
        return {
          lUpper: [0.3, 0, 0.22] as [number, number, number],
          lFore: [-0.7, 0, -0.1] as [number, number, number],
          rUpper: [0.95 + tilt * 0.3, -0.2, -0.3] as [number, number, number],
          rFore: [-0.8 - tilt * 0.4, 0, 0.2] as [number, number, number],
          phoneInRightHand: false,
        };
      }
      case 'gentleTalk': {
        const gesture = Math.sin(frame * 0.12) * 0.09;
        return {
          lUpper: [0.24 + gesture, 0, 0.18] as [number, number, number],
          lFore: [-0.68, 0, -0.1] as [number, number, number],
          rUpper: [0.34 - gesture, 0, -0.18] as [number, number, number],
          rFore: [-0.78, 0, 0.1] as [number, number, number],
          phoneInRightHand: false,
        };
      }
      case 'holdSelfie': {
        const lift = Math.sin(frame * 0.08) * 0.03;
        // Lengan kanan terangkat ke depan memegang HP selfie setinggi wajah
        return {
          lUpper: [-0.22, 0, -0.18] as [number, number, number],
          lFore: [-0.48, 0, 0.14] as [number, number, number],
          rUpper: [-1.18 + lift, -0.18, 0.25] as [number, number, number],
          rFore: [-0.72, 0, 0.18] as [number, number, number],
          phoneInRightHand: true,
        };
      }
      case 'scrollPhone': {
        const tap = Math.sin(frame * 0.22) * 0.04;
        // Kedua tangan memegang & menatap layar HP di depan dada
        return {
          lUpper: [-0.62, 0.18, -0.22] as [number, number, number],
          lFore: [-0.92 + tap, 0, 0.44] as [number, number, number],
          rUpper: [-0.68, -0.14, 0.22] as [number, number, number],
          rFore: [-0.95, 0, -0.36] as [number, number, number],
          phoneInRightHand: true,
        };
      }
      case 'touchChest': {
        const gentleBreath = Math.sin(frame * 0.08) * 0.03;
        return {
          lUpper: [0.08, 0, 0.12] as [number, number, number],
          lFore: [-0.18, 0, -0.05] as [number, number, number],
          rUpper: [-0.58 + gentleBreath, -0.22, 0.28] as [number, number, number],
          rFore: [-1.45, 0, -0.68] as [number, number, number],
          phoneInRightHand: false,
        };
      }
      case 'sadDown':
        return {
          lUpper: [0.06, 0, 0.12] as [number, number, number],
          lFore: [-0.15, 0, -0.05] as [number, number, number],
          rUpper: [0.06, 0, -0.12] as [number, number, number],
          rFore: [-0.15, 0, 0.05] as [number, number, number],
          phoneInRightHand: false,
        };
      case 'restTable':
      default:
        return {
          lUpper: [0.38, 0, 0.24] as [number, number, number],
          lFore: [-0.88, 0, -0.14] as [number, number, number],
          rUpper: [0.38, 0, -0.24] as [number, number, number],
          rFore: [-0.88, 0, 0.14] as [number, number, number],
          phoneInRightHand: false,
        };
    }
  })();

  const headRadius = isHijab ? 0.56 : 0.62;

  return (
    <group
      position={position}
      rotation={[bodyLeanX, rotationY, bodyLeanZ + microSway * 0.35]}
      scale={scale}
    >
      {/* BADAN KAPSUL 3D + KERAH + LEHER */}
      <group position={[0, 0.52 + breath * 0.55, 0]}>
        <ToonPart
          color={torsoColor}
          outlineScale={[1.07, 1.03, 1.07]}
          geometry={<cylinderGeometry args={[0.37, 0.52, 1.38, 32]} />}
        />
        <ToonPart
          color={torsoColor}
          outlineScale={1.07}
          position={[0, 0.68, 0]}
          scale={[1, 0.65, 1]}
          geometry={<sphereGeometry args={[0.37, 28, 20]} />}
        />

        {/* Leher halus & kerah kemeja (membuat transisi kepala-bahu jauh lebih rapi!) */}
        {!isHijab ? (
          <>
            <ToonPart
              color={skinColor}
              outlineScale={1.12}
              position={[0, 0.85, 0]}
              geometry={<cylinderGeometry args={[0.14, 0.16, 0.24, 18]} />}
            />
            <ToonPart
              color={collarColor}
              outlineScale={1.12}
              position={[0, 0.77, 0.02]}
              rotation={[Math.PI / 2 + 0.15, 0, 0]}
              geometry={<torusGeometry args={[0.19, 0.048, 12, 24]} />}
            />
          </>
        ) : (
          /* Juntai lembut ujung kerudung Ibu/Anak ke dada atas */
          <ToonPart
            color={hijabColor!}
            outlineScale={1.07}
            position={[0, 0.64, 0.12]}
            scale={[1.08, 0.68, 0.82]}
            geometry={<sphereGeometry args={[0.38, 28, 20]} />}
          />
        )}

        {/* Strip reflektif perak melengkung & ritsleting mengikuti kontur Jaket Ojol Kakak */}
        {isOjol ? (
          <>
            <mesh position={[0, 0.40, 0]}>
              <cylinderGeometry
                args={[0.415, 0.426, 0.088, 28, 1, true, -Math.PI * 0.36, Math.PI * 0.72]}
              />
              <meshBasicMaterial color="#DCE4EA" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0.05, 0.455]} rotation={[-0.108, 0, 0]}>
              <boxGeometry args={[0.048, 1.22, 0.035]} />
              <meshBasicMaterial color="#181C21" />
            </mesh>
          </>
        ) : null}

        {/* Tali hoodie khusus mahasiswa */}
        {isHoodie ? (
          <>
            <mesh position={[-0.1, 0.44, 0.42]} rotation={[-0.08, 0, 0.04]}>
              <cylinderGeometry args={[0.015, 0.015, 0.42, 8]} />
              <meshBasicMaterial color="#E6EEF5" />
            </mesh>
            <mesh position={[0.1, 0.44, 0.42]} rotation={[-0.08, 0, -0.04]}>
              <cylinderGeometry args={[0.015, 0.015, 0.42, 8]} />
              <meshBasicMaterial color="#E6EEF5" />
            </mesh>
          </>
        ) : null}

        {/* Kancing kemeja (bukan jaket ojol & bukan hoodie) */}
        {!isOjol && !isHoodie && (role === 'ayah' || role === 'ibu' || isMaleYoung) ? (
          <>
            {[0.4, 0.1].map((by, i) => (
              <ToonPart
                key={i}
                color={
                  role === 'ibu'
                    ? '#3D401E'
                    : role === 'anakRantauTeal'
                      ? '#258783'
                      : '#F3F5FA'
                }
                outlineScale={1.32}
                position={[0, by, 0.42 + (i === 1 ? 0.035 : 0)]}
                scale={[1, 1, 0.5]}
                castShadow={false}
                geometry={<sphereGeometry args={[0.043, 14, 14]} />}
              />
            ))}
          </>
        ) : null}

        {/* LENGAN KIRI */}
        <group position={[-0.41, 0.45, 0.04]} rotation={arms.lUpper}>
          <mesh position={[0, -0.26, 0]} castShadow>
            <cylinderGeometry args={[0.042, 0.042, 0.52, 12]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          <mesh position={[0, -0.52, 0]}>
            <sphereGeometry args={[0.052, 12, 12]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          <group position={[0, -0.52, 0]} rotation={arms.lFore}>
            <mesh position={[0, -0.25, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.5, 12]} />
              <meshBasicMaterial color={OUTLINE_COLOR} />
            </mesh>
            <mesh position={[0, -0.51, 0]}>
              <sphereGeometry args={[0.068, 14, 14]} />
              <meshBasicMaterial color={OUTLINE_COLOR} />
            </mesh>
          </group>
        </group>

        {/* LENGAN KANAN (+ Smartphone 3D nyata di tangan!) */}
        <group position={[0.41, 0.45, 0.04]} rotation={arms.rUpper}>
          <mesh position={[0, -0.26, 0]} castShadow>
            <cylinderGeometry args={[0.042, 0.042, 0.52, 12]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          <mesh position={[0, -0.52, 0]}>
            <sphereGeometry args={[0.052, 12, 12]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          <group position={[0, -0.52, 0]} rotation={arms.rFore}>
            <mesh position={[0, -0.25, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.5, 12]} />
              <meshBasicMaterial color={OUTLINE_COLOR} />
            </mesh>
            <mesh position={[0, -0.51, 0]}>
              <sphereGeometry args={[0.068, 14, 14]} />
              <meshBasicMaterial color={OUTLINE_COLOR} />
            </mesh>
            {arms.phoneInRightHand ? (
              <group>
                <Smartphone3D
                  position={[0.02, -0.56, 0.06]}
                  rotation={[0.05, -0.55, -3.45]}
                  scale={0.38}
                  screenMode={heldPhoneScreen}
                  frame={frame}
                  endAtFrame={heldPhoneEndAtFrame}
                />
                {phoneCyanGlow ? (
                  <pointLight
                    position={[0.02, -0.5, 0.25]}
                    intensity={0.95}
                    distance={3.2}
                    color="#7CE0F4"
                  />
                ) : null}
              </group>
            ) : null}
          </group>
        </group>

        {/* Kertas catatan medis 3D */}
        {armPose === 'holdPaper' ? (
          <group position={[0, 0.2, 0.66]} rotation={[-0.32, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.62, 0.75, 0.025]} />
              <meshToonMaterial color="#EFE6D5" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.04, 1.03, 1.8]}>
              <boxGeometry args={[0.62, 0.75, 0.025]} />
              <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
            </mesh>
            <mesh position={[0, 0.14, 0.016]}>
              <planeGeometry args={[0.44, 0.06]} />
              <meshBasicMaterial color="#C30819" />
            </mesh>
          </group>
        ) : null}

        {/* Teko kopi 3D */}
        {armPose === 'pourCoffee' ? (
          <group
            position={[0.46, 0.52, 0.74]}
            rotation={[0.08, 0, 0.52 + Math.sin(p * Math.PI) * 0.35]}
          >
            <mesh castShadow>
              <cylinderGeometry args={[0.14, 0.2, 0.36, 18]} />
              <meshToonMaterial color="#8A8588" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.08, 1.05, 1.08]}>
              <cylinderGeometry args={[0.14, 0.2, 0.36, 18]} />
              <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
            </mesh>
            <mesh position={[-0.2, 0.06, 0]} rotation={[0, 0, 0.75]}>
              <cylinderGeometry args={[0.028, 0.05, 0.24, 10]} />
              <meshToonMaterial color="#8A8588" gradientMap={gradientMap} />
            </mesh>
          </group>
        ) : null}
      </group>

      {/* KEPALA 3D + WAJAH EKSPRESIF + HIJAB / RAMBUT */}
      <group
        position={[0, 1.9 + breath, 0.02]}
        rotation={[curPitch, curYaw, curRoll]}
      >
        <ToonPart
          color={skinColor}
          outlineScale={1.06}
          scale={[1.0, 1.03, 0.96]}
          geometry={<sphereGeometry args={[headRadius, 40, 32]} />}
        />

        {/* Hijab berlapis (Ciput dalam + Kerudung luar + Bingkai wajah mulus) */}
        {hijabColor ? (
          <group>
            {/* Outer rounded hood */}
            <ToonPart
              color={hijabColor}
              outlineScale={1.06}
              position={[0, 0.04, -0.18]}
              scale={[1.28, 1.32, 1.15]}
              geometry={<sphereGeometry args={[headRadius, 40, 32]} />}
            />
            {/* Ciput dalam tipis di atas dahi */}
            <mesh position={[0, 0.08, 0.02]} scale={[1.03, 1.04, 0.97]}>
              <sphereGeometry
                args={[headRadius * 1.01, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.34]}
              />
              <meshToonMaterial color={ciputColor} gradientMap={gradientMap} />
            </mesh>
            {/* Bingkai hijab mulus */}
            <ToonPart
              color={hijabColor}
              outlineScale={1.08}
              position={[0, 0.02, 0.04]}
              scale={[1.05, 1.1, 0.65]}
              geometry={<torusGeometry args={[headRadius * 1.0, 0.145, 24, 48]} />}
            />
            {/* Lipatan bawah dagu */}
            <ToonPart
              color={hijabColor}
              outlineScale={1.08}
              position={[0, -0.56, 0.06]}
              scale={[1.08, 0.52, 0.88]}
              geometry={<sphereGeometry args={[0.42, 28, 20]} />}
            />
          </group>
        ) : null}

        {/* Rambut Ayah (dome rapi + belahan) */}
        {role === 'ayah' ? (
          <group>
            <ToonPart
              color={characters.suami.hair}
              outlineScale={1.05}
              position={[0, 0.06, -0.02]}
              scale={[1.02, 1.04, 0.98]}
              geometry={
                <sphereGeometry
                  args={[headRadius * 1.01, 36, 22, 0, Math.PI * 2, 0, Math.PI * 0.36]}
                />
              }
            />
            <mesh position={[-0.22, 0.45, 0.38]} rotation={[0.35, -0.35, 0.25]}>
              <boxGeometry args={[0.045, 0.32, 0.04]} />
              <meshBasicMaterial color={aged ? '#9A938D' : '#6F635E'} />
            </mesh>
          </group>
        ) : null}

        {/* Rambut Anak Rantau (lebih muda, bervolume + poni samping rapi) */}
        {isMaleYoung ? (
          <group>
            <ToonPart
              color="#1A1216"
              outlineScale={1.06}
              position={[0, 0.1, -0.05]}
              scale={[1.05, 1.06, 1.03]}
              geometry={
                <sphereGeometry
                  args={[headRadius * 1.01, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.42]}
                />
              }
            />
            {/* Poni rambut miring lembut di dahi */}
            <ToonPart
              color="#1A1216"
              outlineScale={1.12}
              position={[-0.14, 0.42, 0.42]}
              rotation={[0.25, -0.2, 0.45]}
              scale={[1.5, 0.58, 0.55]}
              geometry={<sphereGeometry args={[0.17, 18, 14]} />}
            />
            <ToonPart
              color="#1A1216"
              outlineScale={1.12}
              position={[0.18, 0.44, 0.4]}
              rotation={[0.22, 0.2, -0.32]}
              scale={[1.35, 0.52, 0.5]}
              geometry={<sphereGeometry args={[0.15, 18, 14]} />}
            />
          </group>
        ) : null}

        {/* FITUR WAJAH EKSPRESIF (dengan Eye Catchlights + Gaze + Tear Glisten) */}
        <group position={[0, 0, headRadius * 0.95]}>
          {[-0.17, 0.17].map((ex, i) => (
            <group key={i} position={[ex + eyeLookX * 0.035, 0.03 + eyeLookY * 0.03, 0.01]}>
              {/* Bola mata gelap */}
              <mesh scale={[1, eyeScaleY, 0.42]}>
                <sphereGeometry args={[0.058, 18, 18]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
              {/* Eye catchlight putih kecil — membuat karakter langsung terasa hidup! */}
              {eyeScaleY > 0.3 ? (
                <mesh
                  position={[0.02, 0.022, 0.022]}
                  scale={[1, eyeScaleY, 0.5]}
                >
                  <sphereGeometry args={[0.017, 10, 10]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
              ) : null}
              {/* Kilau mata berkaca-kaca pada adegan haru */}
              {teary && eyeScaleY > 0.3 ? (
                <mesh position={[0, -0.048, 0.022]} scale={[1.5, 0.42, 0.5]}>
                  <sphereGeometry args={[0.022, 10, 10]} />
                  <meshBasicMaterial color="#CFE6FA" transparent opacity={0.78} />
                </mesh>
              ) : null}
            </group>
          ))}

          {/* Alis ekspresif */}
          <mesh
            position={[-0.18, browConfig.y, 0.016]}
            rotation={[0, 0, browConfig.tilt]}
          >
            <boxGeometry args={[0.2, 0.042, 0.035]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          <mesh
            position={[0.18, browConfig.y, 0.016]}
            rotation={[0, 0, -browConfig.tilt]}
          >
            <boxGeometry args={[0.2, 0.042, 0.035]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>

          {/* Kumis khusus Ayah */}
          {role === 'ayah' ? (
            <group position={[0, -0.14, 0.02]}>
              <mesh position={[-0.075, 0, 0]} rotation={[0, 0, 0.16]} scale={[1.4, 0.62, 0.4]}>
                <sphereGeometry args={[0.06, 14, 14]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
              <mesh position={[0.075, 0, 0]} rotation={[0, 0, -0.16]} scale={[1.4, 0.62, 0.4]}>
                <sphereGeometry args={[0.06, 14, 14]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            </group>
          ) : null}

          {/* Mulut + Lip-sync + Uncanny Grin (tetap menyeringai lebar bahkan saat berbisik!) */}
          <group position={[0, role === 'ayah' ? -0.25 : -0.2, 0.012]}>
            {uncannyGrin ? (
              <mesh
                rotation={[0, 0, Math.PI * 0.96]}
                position={[0, 0.065, 0.004]}
                scale={[
                  1.06 + (isSpeaking ? mouthOpen * 0.08 : 0),
                  isSpeaking ? 0.92 + mouthOpen * 0.45 : 1.0,
                  1,
                ]}
              >
                <torusGeometry args={[0.175, 0.028, 12, 24, Math.PI * 1.08]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            ) : isSpeaking ? (
              <mesh scale={[1.15 + mouthOpen * 0.15, 0.32 + mouthOpen * 0.88, 0.4]}>
                <sphereGeometry args={[0.068, 18, 14]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            ) : mood === 'warm' ? (
              <mesh rotation={[0, 0, Math.PI]} position={[0, 0.03, 0]}>
                <torusGeometry args={[0.095, 0.022, 10, 20, Math.PI]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            ) : mood === 'sad' ? (
              <mesh position={[0, -0.05, 0]}>
                <torusGeometry args={[0.088, 0.021, 10, 20, Math.PI]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            ) : mood === 'shock' ? (
              <mesh scale={[0.92, 0.9, 0.4]}>
                <sphereGeometry args={[0.056, 16, 14]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            ) : (
              <mesh>
                <boxGeometry args={[0.16, 0.036, 0.03]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            )}
          </group>
        </group>
      </group>
      {/* KAKI STICKMAN 3D & SEPATU (untuk wide / full-body room shots tanpa melayang!) */}
      {showLegs ? (
        <group position={[0, -0.15, 0]}>
          {[-0.2, 0.2].map((lx, idx) => (
            <group key={idx} position={[lx, 0, 0]}>
              <mesh position={[0, -0.34, 0]} castShadow>
                <cylinderGeometry args={[0.05, 0.045, 0.68, 12]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
              <mesh position={[0, -0.66, 0.07]} scale={[1, 0.62, 1.45]} castShadow>
                <sphereGeometry args={[0.09, 14, 12]} />
                <meshBasicMaterial color={OUTLINE_COLOR} />
              </mesh>
            </group>
          ))}
        </group>
      ) : null}
    </group>
  );
};
