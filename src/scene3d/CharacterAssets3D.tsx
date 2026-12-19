import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getHairSheenTexture, getToonGradientMap } from './toonMaterials';

const OUTLINE_WARM = '#241610';

export type HairStyleV6 =
  | 'sidePart'
  | 'texturedCrop'
  | 'childFringe'
  | 'elderSlick'
  | 'longFlowing'
  | 'halfUpLong'
  | 'shoulderBob'
  | 'sideBraid'
  | 'classicBun'
  | 'hijabSyari'
  | 'hijabPashmina';

// ============================================================================
// CACHED SCULPTED GEOMETRIES (LatheGeometry bottom-to-top => outward normals!)
// ============================================================================

let cachedMaleTorsoGeom: THREE.LatheGeometry | null = null;
let cachedFemaleTorsoGeom: THREE.LatheGeometry | null = null;
let cachedChildTorsoGeom: THREE.LatheGeometry | null = null;
let cachedTunicHemGeom: THREE.LatheGeometry | null = null;
let cachedBackLongHairGeom: THREE.LatheGeometry | null = null;
let cachedBobBackHairGeom: THREE.LatheGeometry | null = null;
let cachedSideLockGeom: THREE.LatheGeometry | null = null;
let cachedKhimarDrapeGeom: THREE.LatheGeometry | null = null;
let cachedPashminaChestGeom: THREE.LatheGeometry | null = null;

/** Torso Pria V6.5: bahu bidang proporsional, pinggang tegak rapi. */
export const getMaleTorsoGeometry = (): THREE.LatheGeometry => {
  if (cachedMaleTorsoGeom) return cachedMaleTorsoGeom;
  const pts = [
    new THREE.Vector2(0.0, -0.008),
    new THREE.Vector2(0.146, -0.008),
    new THREE.Vector2(0.154, 0.025),
    new THREE.Vector2(0.158, 0.12),
    new THREE.Vector2(0.168, 0.24),
    new THREE.Vector2(0.175, 0.335),
    new THREE.Vector2(0.17, 0.378),
    new THREE.Vector2(0.152, 0.41),
    new THREE.Vector2(0.12, 0.432),
    new THREE.Vector2(0.08, 0.445),
    new THREE.Vector2(0.048, 0.45),
    new THREE.Vector2(0.0, 0.45),
  ];
  const geom = new THREE.LatheGeometry(pts, 28);
  geom.computeVertexNormals();
  cachedMaleTorsoGeom = geom;
  return geom;
};

/** Torso Wanita V6.5: bahu lebih lembut & ramping, pinggang melengkung halus, keliman blus feminin. */
export const getFemaleTorsoGeometry = (): THREE.LatheGeometry => {
  if (cachedFemaleTorsoGeom) return cachedFemaleTorsoGeom;
  const pts = [
    new THREE.Vector2(0.0, -0.015),
    new THREE.Vector2(0.162, -0.015),
    new THREE.Vector2(0.158, 0.025),
    new THREE.Vector2(0.132, 0.12),
    new THREE.Vector2(0.148, 0.235),
    new THREE.Vector2(0.154, 0.325),
    new THREE.Vector2(0.148, 0.372),
    new THREE.Vector2(0.132, 0.408),
    new THREE.Vector2(0.104, 0.432),
    new THREE.Vector2(0.072, 0.444),
    new THREE.Vector2(0.045, 0.45),
    new THREE.Vector2(0.0, 0.45),
  ];
  const geom = new THREE.LatheGeometry(pts, 28);
  geom.computeVertexNormals();
  cachedFemaleTorsoGeom = geom;
  return geom;
};

/** Torso Anak V6.5: proporsi imut seimbang. */
export const getChildTorsoGeometry = (): THREE.LatheGeometry => {
  if (cachedChildTorsoGeom) return cachedChildTorsoGeom;
  const pts = [
    new THREE.Vector2(0.0, -0.008),
    new THREE.Vector2(0.148, -0.008),
    new THREE.Vector2(0.156, 0.04),
    new THREE.Vector2(0.16, 0.15),
    new THREE.Vector2(0.158, 0.27),
    new THREE.Vector2(0.152, 0.355),
    new THREE.Vector2(0.138, 0.402),
    new THREE.Vector2(0.11, 0.43),
    new THREE.Vector2(0.074, 0.444),
    new THREE.Vector2(0.046, 0.45),
    new THREE.Vector2(0.0, 0.45),
  ];
  const geom = new THREE.LatheGeometry(pts, 26);
  geom.computeVertexNormals();
  cachedChildTorsoGeom = geom;
  return geom;
};

/** Keliman tunik/rok A-line halus untuk wanita (aman saat berdiri maupun duduk di kursi). */
export const getFemaleTunicHemGeometry = (): THREE.LatheGeometry => {
  if (cachedTunicHemGeom) return cachedTunicHemGeom;
  const pts = [
    new THREE.Vector2(0.0, -0.145),
    new THREE.Vector2(0.205, -0.145),
    new THREE.Vector2(0.198, -0.09),
    new THREE.Vector2(0.178, -0.025),
    new THREE.Vector2(0.155, 0.032),
    new THREE.Vector2(0.136, 0.055),
    new THREE.Vector2(0.0, 0.055),
  ];
  const geom = new THREE.LatheGeometry(pts, 28);
  geom.computeVertexNormals();
  cachedTunicHemGeom = geom;
  return geom;
};

/** Tirai rambut panjang wanita (volume mulus bergelombang lembut hingga punggung tengah). */
const getBackLongHairGeometry = (): THREE.LatheGeometry => {
  if (cachedBackLongHairGeom) return cachedBackLongHairGeom;
  const pts = [
    new THREE.Vector2(0.0, -0.46),
    new THREE.Vector2(0.185, -0.455),
    new THREE.Vector2(0.228, -0.405),
    new THREE.Vector2(0.246, -0.30),
    new THREE.Vector2(0.24, -0.17),
    new THREE.Vector2(0.224, -0.04),
    new THREE.Vector2(0.208, 0.075),
    new THREE.Vector2(0.178, 0.16),
    new THREE.Vector2(0.11, 0.21),
    new THREE.Vector2(0.0, 0.225),
  ];
  const geom = new THREE.LatheGeometry(pts, 32);
  geom.computeVertexNormals();
  cachedBackLongHairGeom = geom;
  return geom;
};

/** Volume rambut bob sebahu bersih di belakang kepala & leher (0% menembus dagu!). */
const getBobBackHairGeometry = (): THREE.LatheGeometry => {
  if (cachedBobBackHairGeom) return cachedBobBackHairGeom;
  const pts = [
    new THREE.Vector2(0.0, -0.225),
    new THREE.Vector2(0.188, -0.22),
    new THREE.Vector2(0.226, -0.17),
    new THREE.Vector2(0.236, -0.075),
    new THREE.Vector2(0.222, 0.03),
    new THREE.Vector2(0.204, 0.118),
    new THREE.Vector2(0.162, 0.182),
    new THREE.Vector2(0.095, 0.218),
    new THREE.Vector2(0.0, 0.226),
  ];
  const geom = new THREE.LatheGeometry(pts, 30);
  geom.computeVertexNormals();
  cachedBobBackHairGeom = geom;
  return geom;
};

/** Helai rambut depan menjuntai meruncing lembut ke bahu/dada (bebas blok kotak!). */
const getSideLockGeometry = (): THREE.LatheGeometry => {
  if (cachedSideLockGeom) return cachedSideLockGeom;
  const pts = [
    new THREE.Vector2(0.0, -0.34),
    new THREE.Vector2(0.014, -0.31),
    new THREE.Vector2(0.032, -0.24),
    new THREE.Vector2(0.042, -0.14),
    new THREE.Vector2(0.044, -0.04),
    new THREE.Vector2(0.036, 0.035),
    new THREE.Vector2(0.018, 0.075),
    new THREE.Vector2(0.0, 0.088),
  ];
  const geom = new THREE.LatheGeometry(pts, 18);
  geom.computeVertexNormals();
  cachedSideLockGeom = geom;
  return geom;
};

/** Juntai khimar / kerudung syar'i lembut menutupi bahu & dada atas secara mulus. */
export const getKhimarDrapeGeometry = (): THREE.LatheGeometry => {
  if (cachedKhimarDrapeGeom) return cachedKhimarDrapeGeom;
  const pts = [
    new THREE.Vector2(0.0, 0.145),
    new THREE.Vector2(0.218, 0.155),
    new THREE.Vector2(0.232, 0.21),
    new THREE.Vector2(0.226, 0.295),
    new THREE.Vector2(0.205, 0.365),
    new THREE.Vector2(0.158, 0.415),
    new THREE.Vector2(0.105, 0.448),
    new THREE.Vector2(0.068, 0.468),
    new THREE.Vector2(0.0, 0.472),
  ];
  const geom = new THREE.LatheGeometry(pts, 30);
  geom.computeVertexNormals();
  cachedKhimarDrapeGeom = geom;
  return geom;
};

/** Juntai pashmina lilit modern (lebih ramping di bahu, draping elegan di dada). */
export const getPashminaChestGeometry = (): THREE.LatheGeometry => {
  if (cachedPashminaChestGeom) return cachedPashminaChestGeom;
  const pts = [
    new THREE.Vector2(0.0, 0.21),
    new THREE.Vector2(0.188, 0.22),
    new THREE.Vector2(0.198, 0.285),
    new THREE.Vector2(0.186, 0.355),
    new THREE.Vector2(0.148, 0.412),
    new THREE.Vector2(0.102, 0.448),
    new THREE.Vector2(0.068, 0.468),
    new THREE.Vector2(0.0, 0.472),
  ];
  const geom = new THREE.LatheGeometry(pts, 28);
  geom.computeVertexNormals();
  cachedPashminaChestGeom = geom;
  return geom;
};

// ============================================================================
// HELPER TOON MESH
// ============================================================================

const AssetToonMesh: React.FC<{
  geometry: React.ReactNode;
  color: string;
  outline?: boolean;
  outlineScale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}> = ({
  geometry,
  color,
  outline = true,
  outlineScale = 1.044,
  position,
  rotation,
  scale,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const oScale: [number, number, number] = Array.isArray(outlineScale)
    ? outlineScale
    : [outlineScale, outlineScale, outlineScale];
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow>
        {geometry}
        <meshToonMaterial color={color} gradientMap={gradientMap} />
      </mesh>
      {outline ? (
        <mesh scale={oScale}>
          {geometry}
          <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

// ============================================================================
// HIJAB / KERUDUNG TORSO DRAPE (dipasang di Torso agar bahu & dada tertutup alami)
// ============================================================================

export const HijabTorsoDrape3D: React.FC<{
  variant: 'hijabSyari' | 'hijabPashmina';
  color: string;
  accentColor: string;
  broochColor?: string;
}> = ({ variant, color, accentColor, broochColor = '#F2D89B' }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const khimarGeom = useMemo(() => getKhimarDrapeGeometry(), []);
  const pashminaGeom = useMemo(() => getPashminaChestGeometry(), []);

  if (variant === 'hijabPashmina') {
    return (
      <group>
        {/* Lipatan bahu & leher pashmina rapi */}
        <group scale={[1.05, 1, 0.88]}>
          <mesh geometry={pashminaGeom} castShadow receiveShadow>
            <meshToonMaterial color={color} gradientMap={gradientMap} />
          </mesh>
          <mesh geometry={pashminaGeom} scale={[1.04, 1.018, 1.045]}>
            <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
          </mesh>
        </group>
        {/* Juntai ujung pashmina asimetris menyilang elegan ke sisi dada kiri (tanpa outline internal => mulus!) */}
        <AssetToonMesh
          geometry={<capsuleGeometry args={[0.068, 0.185, 10, 16]} />}
          color={color}
          position={[0.068, 0.245, 0.122]}
          rotation={[0.08, 0.14, 0.34]}
          scale={[1.06, 1.0, 0.38]}
          outline={false}
        />
        {/* Garis keliman halus tepi pashmina */}
        <mesh position={[0.082, 0.158, 0.138]} rotation={[0.08, 0.14, 0.34]}>
          <boxGeometry args={[0.105, 0.01, 0.01]} />
          <meshToonMaterial color={accentColor} gradientMap={gradientMap} />
        </mesh>
        {/* Bros mutiara/emas kecil manis di bawah leher */}
        <mesh position={[0.0, 0.415, 0.128]}>
          <sphereGeometry args={[0.015, 12, 10]} />
          <meshBasicMaterial color={broochColor} />
        </mesh>
      </group>
    );
  }

  // hijabSyari: Khimar lembut mengalir menutupi bahu & dada atas
  return (
    <group>
      <group scale={[1.04, 1, 0.88]}>
        <mesh geometry={khimarGeom} castShadow receiveShadow>
          <meshToonMaterial color={color} gradientMap={gradientMap} />
        </mesh>
        <mesh geometry={khimarGeom} scale={[1.04, 1.018, 1.046]}>
          <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
        </mesh>
      </group>
      {/* List tepi bawah khimar halus */}
      <mesh position={[0, 0.162, 0.008]} rotation={[Math.PI / 2, 0, 0]} scale={[1.04, 0.88, 1]}>
        <torusGeometry args={[0.214, 0.0085, 8, 28]} />
        <meshToonMaterial color={accentColor} gradientMap={gradientMap} />
      </mesh>
      {/* Bros mutiara kecil rapi di bawah dagu */}
      <mesh position={[0, 0.415, 0.134]}>
        <sphereGeometry args={[0.015, 12, 10]} />
        <meshBasicMaterial color={broochColor} />
      </mesh>
    </group>
  );
};

// ============================================================================
// HEAD HAIR & HIJAB ASSETS (dipasang di grup Head agar mengikuti gerakan kepala)
// ============================================================================

export const CharacterHeadwearHair3D: React.FC<{
  style: HairStyleV6;
  hairColor: string;
  hijabColor: string;
  hijabInnerColor: string;
  accessoryColor?: string;
  showSheen?: boolean;
  hideFrontBangs?: boolean;
  frame: number;
  ghostPale?: boolean;
}> = ({
  style,
  hairColor,
  hijabColor,
  hijabInnerColor,
  accessoryColor = '#E6A8B8',
  showSheen = true,
  hideFrontBangs = false,
  frame,
  ghostPale = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const hairSheenTex = useMemo(() => getHairSheenTexture(), []);
  const backLongHairGeom = useMemo(() => getBackLongHairGeometry(), []);
  const bobBackHairGeom = useMemo(() => getBobBackHairGeometry(), []);
  const sideLockGeom = useMemo(() => getSideLockGeometry(), []);

  // Ayunan super halus & organik pada rambut panjang saat bernapas/bergerak
  const gentleHairSway = Math.sin(frame * 0.055) * 0.018;

  // === 1. HIJAB / KERUDUNG (Syari & Pashmina Modern) ===
  if (style === 'hijabSyari' || style === 'hijabPashmina') {
    const isPashmina = style === 'hijabPashmina';
    return (
      <group>
        {/* Ciput tipis rapi memeluk dahi atas secara rata & natural di close-up */}
        <mesh position={[0, 0.116, 0.016]} rotation={[-0.22, 0, 0]} scale={[0.93, 0.48, 0.9]}>
          <sphereGeometry args={[0.185, 24, 16]} />
          <meshToonMaterial color={hijabInnerColor} gradientMap={gradientMap} />
        </mesh>

        {/* Kubah kerudung utama membingkai penuh belakang & samping kepala */}
        <AssetToonMesh
          geometry={<sphereGeometry args={[0.206, 28, 22]} />}
          color={hijabColor}
          position={[0, 0.026, -0.048]}
          scale={[1.03, 1.07, 1.0]}
          outlineScale={1.044}
        />

        {/* Lipatan dahi atas / pet lembut khas kerudung Indonesia */}
        <AssetToonMesh
          geometry={<torusGeometry args={[0.182, isPashmina ? 0.026 : 0.03, 12, 28, Math.PI * 1.18]} />}
          color={hijabColor}
          position={[0, 0.012, 0.042]}
          rotation={[-0.12, 0, -Math.PI * 0.09]}
          scale={[0.98, 1.07, 1.02]}
          outline={false}
        />

        {/* Bingkai kain lembut sisi pipi hingga bawah dagu (halus menyatu ke drape dada!) */}
        <AssetToonMesh
          geometry={<capsuleGeometry args={[0.042, 0.16, 8, 14]} />}
          color={hijabColor}
          position={[-0.156, -0.095, 0.0]}
          rotation={[0.08, 0, 0.24]}
          scale={[0.74, 1.0, 1.04]}
          outline={false}
        />
        <AssetToonMesh
          geometry={<capsuleGeometry args={[0.042, 0.16, 8, 14]} />}
          color={hijabColor}
          position={[0.156, -0.095, 0.0]}
          rotation={[0.08, 0, -0.24]}
          scale={[0.74, 1.0, 1.04]}
          outline={false}
        />
        {/* Lipatan kain rapi tepat di bawah dagu menutup leher */}
        <mesh position={[0, -0.184, 0.034]} rotation={[0.2, 0, 0]} scale={[1.02, 0.42, 0.62]}>
          <sphereGeometry args={[0.112, 18, 12]} />
          <meshToonMaterial color={hijabColor} gradientMap={gradientMap} />
        </mesh>
        {/* Sanggul ciput lembut di belakang kerudung (siluet natural dari samping!) */}
        <AssetToonMesh
          geometry={<sphereGeometry args={[0.082, 16, 12]} />}
          color={hijabColor}
          position={[0, -0.01, -0.205]}
          scale={[1.05, 0.9, 0.82]}
          outlineScale={1.04}
        />
      </group>
    );
  }

  // === 2. RAMBUT PANJANG TERGERAI & IKAT SETENGAH BERPITA (Wanita Muda / Istri) ===
  if (style === 'longFlowing' || style === 'halfUpLong') {
    const isHalfUp = style === 'halfUpLong';
    return (
      <group>
        {/* Kubah rambut atas halus */}
        <AssetToonMesh
          geometry={<sphereGeometry args={[0.198, 32, 24]} />}
          color={hairColor}
          position={[0, 0.056, -0.026]}
          scale={[1.0, 0.97, 1.0]}
          outlineScale={1.042}
        />

        {/* Tirai rambut panjang bergelombang lembut di belakang kepala & bahu */}
        <group
          position={[0, 0.015, -0.098]}
          rotation={[0.1, 0, gentleHairSway * 0.5]}
          scale={[1.06, 1.0, 0.54]}
        >
          <mesh geometry={backLongHairGeom} castShadow receiveShadow>
            <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
          </mesh>
          <mesh geometry={backLongHairGeom} scale={[1.042, 1.018, 1.065]}>
            <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
          </mesh>
        </group>

        {/* Poni belah samping mulus (resolusi halus, bebas zigzag & 0% bayangan/noda gelap!) */}
        <mesh
          position={[-0.056, 0.132, 0.122]}
          rotation={[0.18, -0.14, -0.28]}
          scale={[1.06, 0.36, 0.52]}
        >
          <sphereGeometry args={[0.088, 24, 18]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>
        <mesh
          position={[0.068, 0.128, 0.118]}
          rotation={[0.18, 0.16, 0.34]}
          scale={[0.98, 0.34, 0.5]}
        >
          <sphereGeometry args={[0.082, 24, 18]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>
        {/* Lengkung poni tengah halus agar garis dahi mulus tanpa gerigi */}
        <mesh position={[-0.004, 0.142, 0.126]} rotation={[0.2, 0, 0]} scale={[1.18, 0.3, 0.44]}>
          <sphereGeometry args={[0.072, 22, 16]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>

        {/* Helai rambut panjang membingkai pipi & menjuntai manis ke depan bahu kiri-kanan */}
        {([-1, 1] as const).map((side) => (
          <group
            key={side}
            position={[side * 0.168, -0.025, 0.036]}
            rotation={[0.08, side * -0.1, side * -0.09 + gentleHairSway]}
            scale={[0.92, ghostPale ? 1.15 : 1.0, 0.82]}
          >
            <mesh geometry={sideLockGeom} castShadow>
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
            <mesh geometry={sideLockGeom} scale={[1.1, 1.015, 1.1]}>
              <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
            </mesh>
          </group>
        ))}

        {/* Helai lapis kedua lembut di belakang telinga menjuntai ke sisi bahu */}
        {([-1, 1] as const).map((side) => (
          <group
            key={`outer_${side}`}
            position={[side * 0.19, -0.045, -0.032]}
            rotation={[0.04, side * -0.14, side * -0.06 - gentleHairSway * 0.7]}
            scale={[1.08, 1.12, 0.9]}
          >
            <mesh geometry={sideLockGeom} castShadow>
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
            <mesh geometry={sideLockGeom} scale={[1.08, 1.015, 1.08]}>
              <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
            </mesh>
          </group>
        ))}

        {/* Aksen jepit mutiara (longFlowing) atau bando pita manis terlihat jelas dari depan (halfUpLong) */}
        {!ghostPale ? (
          isHalfUp ? (
            <group>
              {/* Bando pita pastel lembut melingkar rapi di mahkota rambut */}
              <mesh position={[0, 0.088, 0.022]} rotation={[-0.36, 0, 0]} scale={[1.02, 1.0, 0.96]}>
                <torusGeometry args={[0.186, 0.012, 10, 28, Math.PI]} />
                <meshToonMaterial color={accessoryColor} gradientMap={gradientMap} />
              </mesh>
              {/* Pita manis di atas sisi kanan-atas kepala (terbaca jelas & imut dari kamera depan!) */}
              <group position={[0.128, 0.188, 0.056]} rotation={[0.15, 0.35, -0.52]}>
                <AssetToonMesh
                  geometry={<sphereGeometry args={[0.018, 12, 10]} />}
                  color={accessoryColor}
                  outlineScale={1.08}
                />
                <AssetToonMesh
                  geometry={<sphereGeometry args={[0.038, 14, 10]} />}
                  color={accessoryColor}
                  position={[-0.042, 0.008, 0]}
                  rotation={[0, 0, 0.22]}
                  scale={[1.22, 0.62, 0.45]}
                  outlineScale={1.06}
                />
                <AssetToonMesh
                  geometry={<sphereGeometry args={[0.038, 14, 10]} />}
                  color={accessoryColor}
                  position={[0.042, 0.008, 0]}
                  rotation={[0, 0, -0.22]}
                  scale={[1.22, 0.62, 0.45]}
                  outlineScale={1.06}
                />
              </group>
            </group>
          ) : (
            /* Jepit rambut pastel kecil manis di pelipis kiri (bebas bayangan gelap!) */
            <mesh position={[0.118, 0.118, 0.132]} rotation={[0.14, 0.48, -0.32]}>
              <capsuleGeometry args={[0.007, 0.028, 6, 8]} />
              <meshBasicMaterial color={accessoryColor} />
            </mesh>
          )
        ) : null}

        {/* Kilau sutera rambut lembut */}
        {showSheen && !ghostPale ? (
          <mesh position={[-0.015, 0.186, 0.105]} rotation={[-0.64, -0.1, 0.06]}>
            <planeGeometry args={[0.16, 0.042]} />
            <meshBasicMaterial
              map={hairSheenTex}
              transparent
              opacity={0.34}
              depthWrite={false}
            />
          </mesh>
        ) : null}
      </group>
    );
  }

  // === 3. RAMBUT BOB SEBAHU MODERN (0% menembus dagu!) ===
  if (style === 'shoulderBob') {
    return (
      <group>
        {/* Kubah atas kepala bersih */}
        <AssetToonMesh
          geometry={<sphereGeometry args={[0.198, 30, 22]} />}
          color={hairColor}
          position={[0, 0.056, -0.028]}
          scale={[1.0, 0.97, 1.0]}
          outlineScale={1.042}
        />
        {/* Volume bob belakang berada 100% di belakang leher & dagu */}
        <group position={[0, 0.02, -0.106]} scale={[1.04, 1.0, 0.56]}>
          <mesh geometry={bobBackHairGeom} castShadow receiveShadow>
            <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
          </mesh>
          <mesh geometry={bobBackHairGeom} scale={[1.044, 1.022, 1.055]}>
            <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
          </mesh>
        </group>

        {/* Poni samping halus */}
        <mesh
          position={[-0.052, 0.132, 0.122]}
          rotation={[0.18, -0.12, -0.26]}
          scale={[1.08, 0.36, 0.52]}
        >
          <sphereGeometry args={[0.088, 22, 16]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>
        <mesh
          position={[0.078, 0.124, 0.116]}
          rotation={[0.18, 0.18, 0.38]}
          scale={[0.92, 0.34, 0.5]}
        >
          <sphereGeometry args={[0.078, 20, 14]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>

        {/* Helai bob melengkung manis di kiri-kanan pipi (berhenti anggun setinggi dagu!) */}
        {([-1, 1] as const).map((side) => (
          <group
            key={side}
            position={[side * 0.168, -0.008, 0.036]}
            rotation={[0.04, side * -0.1, side * 0.06]}
            scale={[0.92, 0.6, 0.84]}
          >
            <mesh geometry={sideLockGeom} castShadow>
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
            <mesh geometry={sideLockGeom} scale={[1.1, 1.025, 1.1]}>
              <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
            </mesh>
          </group>
        ))}

        {/* Jepit kecil di sisi kiri */}
        <mesh position={[0.118, 0.115, 0.132]} rotation={[0.14, 0.48, -0.32]}>
          <capsuleGeometry args={[0.007, 0.028, 6, 8]} />
          <meshBasicMaterial color={accessoryColor} />
        </mesh>

        {showSheen ? (
          <mesh position={[-0.015, 0.186, 0.105]} rotation={[-0.64, -0.1, 0.06]}>
            <planeGeometry args={[0.16, 0.042]} />
            <meshBasicMaterial map={hairSheenTex} transparent opacity={0.34} depthWrite={false} />
          </mesh>
        ) : null}
      </group>
    );
  }

  // === 4. RAMBUT KEPANG SAMPING JATUH KE BAHU DEPAN (100% terbaca dari depan!) ===
  if (style === 'sideBraid') {
    return (
      <group>
        <AssetToonMesh
          geometry={<sphereGeometry args={[0.198, 28, 22]} />}
          color={hairColor}
          position={[0, 0.056, -0.028]}
          scale={[1.01, 0.97, 1.0]}
          outlineScale={1.042}
        />
        {/* Poni belah lembut */}
        <mesh
          position={[-0.072, 0.128, 0.114]}
          rotation={[0.18, -0.16, -0.36]}
          scale={[1.16, 0.4, 0.56]}
        >
          <sphereGeometry args={[0.086, 16, 12]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>
        <mesh
          position={[0.078, 0.126, 0.112]}
          rotation={[0.18, 0.18, 0.38]}
          scale={[1.12, 0.4, 0.56]}
        >
          <sphereGeometry args={[0.084, 16, 12]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>
        {/* Anak rambut tipis di kedua pelipis */}
        {([-1, 1] as const).map((side) => (
          <group
            key={side}
            position={[side * 0.166, -0.015, 0.048]}
            rotation={[0.05, side * -0.1, side * -0.05]}
            scale={[0.52, 0.46, 0.52]}
          >
            <mesh geometry={sideLockGeom}>
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
          </group>
        ))}

        {/* Kepang 5 ruas mengalir dari belakang telinga kiri ke depan bahu-dada */}
        <group rotation={[0, 0, gentleHairSway * 0.8]}>
          {[
            [0.188, -0.075, -0.02, 0.044],
            [0.184, -0.135, 0.025, 0.042],
            [0.172, -0.195, 0.068, 0.039],
            [0.158, -0.252, 0.105, 0.036],
            [0.146, -0.305, 0.132, 0.032],
          ].map(([bx, by, bz, br], idx) => (
            <AssetToonMesh
              key={idx}
              geometry={<sphereGeometry args={[br, 14, 12]} />}
              color={hairColor}
              position={[bx, by, bz]}
              scale={[1.02, 1.18, 0.92]}
              outlineScale={1.07}
            />
          ))}
          {/* Ikat pita manis di ujung kepang */}
          <AssetToonMesh
            geometry={<torusGeometry args={[0.024, 0.009, 8, 14]} />}
            color={accessoryColor}
            position={[0.142, -0.34, 0.144]}
            rotation={[Math.PI / 2 - 0.25, 0, 0]}
            outlineScale={1.08}
          />
          {/* Ujung rumbai kepang meruncing */}
          <AssetToonMesh
            geometry={<coneGeometry args={[0.026, 0.075, 12]} />}
            color={hairColor}
            position={[0.138, -0.382, 0.156]}
            rotation={[Math.PI - 0.25, 0, -0.12]}
            outlineScale={1.08}
          />
        </group>

        {showSheen ? (
          <mesh position={[-0.015, 0.182, 0.088]} rotation={[-0.66, -0.12, 0.06]}>
            <planeGeometry args={[0.165, 0.044]} />
            <meshBasicMaterial map={hairSheenTex} transparent opacity={0.4} depthWrite={false} />
          </mesh>
        ) : null}
      </group>
    );
  }

  // === 5. SANGGUL JAWA / CEPOL RAPI ELEGAN (Simbah Putri / Ibu Kebaya) ===
  if (style === 'classicBun') {
    return (
      <group>
        <AssetToonMesh
          geometry={<sphereGeometry args={[0.198, 28, 22]} />}
          color={hairColor}
          position={[0, 0.055, -0.028]}
          scale={[1.01, 0.96, 1.0]}
          outlineScale={1.042}
        />
        {/* Gelombang belah tengah rapi memeluk pelipis (0% menonjol di samping) */}
        <mesh
          position={[-0.072, 0.124, 0.106]}
          rotation={[0.14, -0.16, -0.34]}
          scale={[0.96, 0.34, 0.56]}
        >
          <sphereGeometry args={[0.084, 18, 14]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>
        <mesh
          position={[0.072, 0.124, 0.106]}
          rotation={[0.14, 0.16, 0.34]}
          scale={[0.96, 0.34, 0.56]}
        >
          <sphereGeometry args={[0.084, 18, 14]} />
          <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
        </mesh>
        {/* Sanggul penuh & sedikit lebih tinggi agar tusuk konde emas terbaca anggun */}
        <group position={[0, 0.085, -0.188]}>
          <AssetToonMesh
            geometry={<sphereGeometry args={[0.108, 18, 14]} />}
            color={hairColor}
            scale={[1.24, 0.94, 0.84]}
            outlineScale={1.042}
          />
          {/* Tusuk konde diagonal dengan hiasan ujung emas/mutiara */}
          <mesh position={[0, 0.042, -0.008]} rotation={[0, 0, 0.34]}>
            <cylinderGeometry args={[0.008, 0.008, 0.32, 8]} />
            <meshBasicMaterial color={accessoryColor} />
          </mesh>
          <mesh position={[-0.056, 0.192, -0.008]}>
            <sphereGeometry args={[0.018, 10, 8]} />
            <meshBasicMaterial color={accessoryColor} />
          </mesh>
        </group>
      </group>
    );
  }

  // === 6. GAYA RAMBUT PRIA & ANAK UPGRADED (0% noda gelap di dahi!) ===
  return (
    <group>
      <AssetToonMesh
        geometry={<sphereGeometry args={[0.202, 28, 22]} />}
        color={hairColor}
        position={[0, 0.058, -0.032]}
        scale={[1.01, 0.96, 1.0]}
        outlineScale={1.044}
      />
      {showSheen ? (
        <mesh position={[-0.02, 0.186, 0.088]} rotation={[-0.68, -0.14, 0.08]}>
          <planeGeometry args={[0.165, 0.044]} />
          <meshBasicMaterial map={hairSheenTex} transparent opacity={0.36} depthWrite={false} />
        </mesh>
      ) : null}

      {!hideFrontBangs ? (
        style === 'sidePart' ? (
          <>
            {/* Belah samping rapi halus (tanpa BackSide outline internal => bersih total!) */}
            <mesh
              position={[-0.035, 0.142, 0.106]}
              rotation={[0.2, 0, -0.14]}
              scale={[1.26, 0.36, 0.6]}
            >
              <sphereGeometry args={[0.102, 18, 12]} />
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
            <mesh
              position={[0.102, 0.128, 0.094]}
              rotation={[0.18, 0, 0.28]}
              scale={[0.92, 0.34, 0.56]}
            >
              <sphereGeometry args={[0.074, 16, 12]} />
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
          </>
        ) : style === 'texturedCrop' ? (
          <>
            <mesh
              position={[-0.078, 0.14, 0.112]}
              rotation={[0.24, -0.15, -0.22]}
              scale={[0.88, 0.4, 0.56]}
            >
              <sphereGeometry args={[0.072, 14, 10]} />
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
            <mesh
              position={[0.0, 0.148, 0.118]}
              rotation={[0.22, 0, 0.05]}
              scale={[0.95, 0.42, 0.58]}
            >
              <sphereGeometry args={[0.078, 14, 10]} />
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
            <mesh
              position={[0.08, 0.136, 0.108]}
              rotation={[0.24, 0.15, 0.24]}
              scale={[0.86, 0.38, 0.55]}
            >
              <sphereGeometry args={[0.07, 14, 10]} />
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
          </>
        ) : style === 'childFringe' ? (
          <>
            <mesh
              position={[-0.064, 0.136, 0.116]}
              rotation={[0.22, 0, -0.26]}
              scale={[1.05, 0.4, 0.58]}
            >
              <sphereGeometry args={[0.094, 16, 12]} />
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
            <mesh
              position={[0.064, 0.136, 0.116]}
              rotation={[0.22, 0, 0.26]}
              scale={[1.05, 0.4, 0.58]}
            >
              <sphereGeometry args={[0.094, 16, 12]} />
              <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
            </mesh>
          </>
        ) : null
      ) : null}

      {/* Cambang rapi di depan telinga pria */}
      <mesh position={[-0.175, 0.044, 0.036]} scale={[0.34, 0.82, 0.5]}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.175, 0.044, 0.036]} scale={[0.34, 0.82, 0.5]}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshToonMaterial color={hairColor} gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};
