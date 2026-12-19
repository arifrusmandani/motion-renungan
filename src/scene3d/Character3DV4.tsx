import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import {
  getFabricTexture,
  getSoftBlushTexture,
  getSoftContactShadowTexture,
  getToonGradientMap,
  type FabricVariant,
} from './toonMaterials';
import {
  CharacterHeadwearHair3D,
  HijabTorsoDrape3D,
  getChildTorsoGeometry,
  getFemaleTorsoGeometry,
  getFemaleTunicHemGeometry,
  getMaleTorsoGeometry,
  type HairStyleV6,
} from './CharacterAssets3D';

export type CharacterRoleV4 =
  | 'ibuMuda'
  | 'ibuDewasa'
  | 'anakKecil'
  | 'anakDewasa'
  | 'bapakMuda'
  | 'bapakTua'
  | 'bapakJaketTipis'
  | 'bapakBasahKuyup'
  | 'anakSeragamSD'
  | 'anakJasHujanBiru'
  | 'nenekTua'
  | 'kakekTua'
  | 'bapakTisu'
  | 'pemulungBasah'
  | 'driverOjol'
  | 'penumpangPucat'
  | 'satpamRS'
  | 'pemudaRantauJawa'
  | 'ibuKebayaPucat'
  | 'simbahPutri'
  | 'tamuHajatanPucat'
  | 'mbahKakungJawa'
  | 'buDheTetangga'
  | 'mahasiswaAlmamater'
  | 'temanKafeA'
  | 'temanKafeB'
  | 'sopirTrukJawa'
  | 'mbahAngkringanBlangkon'
  | 'bocahSandikala'
  | 'wargaRonda'
  | 'karyawanArif'
  | 'rekanKantor'
  | 'sosokKantorPucat'
  | 'kurirPaket'
  | 'siswaSMA'
  | 'siswaSMASahabat'
  | 'bagasPekerja'
  | 'istriMuda';

export type CharacterMoodV4 =
  | 'neutral'
  | 'warmSmile'
  | 'happy'
  | 'thoughtful'
  | 'surprised'
  | 'peacefulSavor'
  | 'moved';

export type CharacterPostureV4 = 'stand' | 'sitChair' | 'rideMoped' | 'sitFloor' | 'kneel';

export type CharacterActionV4 =
  | 'idle'
  | 'walk'
  | 'walkCarryPlatter'
  | 'placePlatterOnTable'
  | 'sitIdle'
  | 'sitHappyWait'
  | 'sitServeMiddleToChild'
  | 'sitTakeHeadToSelf'
  | 'sitSpeakWarm'
  | 'sitEatHappy'
  | 'sitObserveMom'
  | 'walkStopDoorway'
  | 'sitPinchAndTasteFish'
  | 'standTouchChest'
  | 'sitStirTea'
  | 'standCountWallet'
  | 'walkHoldHandLeft'
  | 'walkHoldHandRight'
  | 'sitPushPlateForward'
  | 'standDrapeRaincoat'
  | 'rideMopedDriver'
  | 'rideMopedPassenger'
  | 'standShiverWet'
  | 'standHideShiverHands'
  | 'sitMopedHunched'
  | 'sitMopedWipeFace'
  | 'standCoverMouth'
  | 'standHugShoulders'
  | 'sitBedStartled'
  | 'standListenWall'
  | 'standPushDoor'
  | 'kneelHelpUp'
  | 'sitFloorWeak'
  | 'sitHoldHandsWarm'
  | 'sitKnockWallLeft'
  | 'sitKnockWallRight'
  | 'sitOfferPhone'
  | 'sitPointImpatient'
  | 'sitSighLeanBack'
  | 'sitCryHoldPhone'
  | 'sitRestHeadOnBed'
  | 'standOfferTissue'
  | 'sitDismissWave'
  | 'sitPetCatStep'
  | 'sitDriveGripWheel'
  | 'rideMopedLookBack'
  | 'standCarryGallon';

export type PropHeldV4 =
  | 'none'
  | 'friedFishPlatter'
  | 'spoon'
  | 'spoonWithMeat'
  | 'spoonWithHead'
  | 'fishFlake'
  | 'leatherWallet'
  | 'flipPhone'
  | 'tissuePack'
  | 'teakLeafBundle'
  | 'foldedCalendar'
  | 'galonAirBiru'
  | 'gelasWedangJahe'
  | 'kentonganBambu'
  | 'senterMalam'
  | 'kotakPaketKering'
  | 'bukuCatatanCokelat'
  | 'nampanTehHangat'
  | 'pensilKayu'
  | 'kasetPitaTua';

export interface CharacterV4Config {
  id: string;
  role: CharacterRoleV4;
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  posture?: CharacterPostureV4;
  action?: CharacterActionV4;
  mood: CharacterMoodV4;
  moodAfter?: { atLocalFrame: number; mood: CharacterMoodV4 };
  /** Locomotion dari walkFrom -> position selama [startFrame, endFrame]. */
  walkFrom?: [number, number, number];
  walkRotationYFrom?: number;
  walkFrames?: [number, number];
  /** Rentang frame lokal untuk aksi utama tangan (mis. menyendok ikan, mencuil ikan). */
  actionFrames?: [number, number];
  propHeld?: PropHeldV4;
  /** Sembunyikan prop di tangan setelah frame lokal tertentu (saat ditaruh ke meja). */
  hidePropAfterFrame?: number;
  /** Tampilkan prop di tangan hanya mulai frame lokal tertentu. */
  showPropFromFrame?: number;
  headYaw?: number;
  headPitch?: number;
  headRoll?: number;
  eyeLookX?: number;
  eyeLookY?: number;
  eyesClosedFrames?: [number, number];
  teary?: boolean;
  blinkOffset?: number;
  speakingWindows?: Array<[number, number]>;
  /** Helm motor open-face hitam dengan kaca bening terangkat (wajah tetap 100% terlihat). */
  wearHelmet?: boolean;
  /** Tas ransel sekolah di punggung anak. */
  wearBackpack?: boolean;
  /** Tetesan air hujan jatuh deterministik dari ujung jaket & lengan yang basah kuyup. */
  drippingWet?: boolean;
  /** Cara jalan menyeret satu kaki pincang saat melangkah. */
  limpWalk?: boolean;
  /** Override gaya rambut / kerudung per aktor (mis. longFlowing, halfUpLong, shoulderBob, sideBraid, hijabPashmina, hijabSyari). */
  hairStyleOverride?: HairStyleV6;
  /** Override warna kerudung/hijab per aktor. */
  hijabColorOverride?: string;
  /** Override warna aksesoris rambut (jepit / pita / tusuk konde). */
  hairAccessoryColor?: string;
}

const OUTLINE_WARM = '#241610';

const FEMALE_ROLES = new Set<CharacterRoleV4>([
  'ibuMuda',
  'ibuDewasa',
  'nenekTua',
  'penumpangPucat',
  'ibuKebayaPucat',
  'simbahPutri',
  'buDheTetangga',
  'istriMuda',
]);

const CHILD_ROLES = new Set<CharacterRoleV4>([
  'anakKecil',
  'anakSeragamSD',
  'anakJasHujanBiru',
  'bocahSandikala',
]);

const FULL_LONG_SLEEVE_ROLES = new Set<CharacterRoleV4>([
  'istriMuda',
  'ibuMuda',
  'ibuDewasa',
  'nenekTua',
  'buDheTetangga',
  'simbahPutri',
  'ibuKebayaPucat',
  'penumpangPucat',
  'bapakJaketTipis',
  'bapakBasahKuyup',
  'driverOjol',
  'pemudaRantauJawa',
  'mahasiswaAlmamater',
  'temanKafeA',
  'temanKafeB',
  'wargaRonda',
  'mbahKakungJawa',
  'mbahAngkringanBlangkon',
]);

const HAIR_STYLE_BY_ROLE: Record<CharacterRoleV4, HairStyleV6> = {
  karyawanArif: 'sidePart',
  bapakMuda: 'sidePart',
  mahasiswaAlmamater: 'sidePart',
  anakDewasa: 'sidePart',
  rekanKantor: 'texturedCrop',
  pemudaRantauJawa: 'texturedCrop',
  temanKafeA: 'texturedCrop',
  temanKafeB: 'texturedCrop',
  driverOjol: 'texturedCrop',
  sopirTrukJawa: 'texturedCrop',
  wargaRonda: 'texturedCrop',
  satpamRS: 'texturedCrop',
  bapakJaketTipis: 'texturedCrop',
  bapakBasahKuyup: 'texturedCrop',
  anakKecil: 'childFringe',
  anakSeragamSD: 'childFringe',
  anakJasHujanBiru: 'childFringe',
  bocahSandikala: 'childFringe',
  bapakTua: 'elderSlick',
  kakekTua: 'elderSlick',
  bapakTisu: 'elderSlick',
  pemulungBasah: 'elderSlick',
  mbahKakungJawa: 'elderSlick',
  mbahAngkringanBlangkon: 'elderSlick',
  simbahPutri: 'classicBun',
  ibuKebayaPucat: 'classicBun',
  nenekTua: 'hijabSyari',
  ibuMuda: 'hijabSyari',
  ibuDewasa: 'hijabSyari',
  buDheTetangga: 'hijabSyari',
  penumpangPucat: 'longFlowing',
  tamuHajatanPucat: 'classicBun',
  sosokKantorPucat: 'sidePart',
  kurirPaket: 'texturedCrop',
  siswaSMA: 'sidePart',
  siswaSMASahabat: 'texturedCrop',
  bagasPekerja: 'texturedCrop',
  istriMuda: 'halfUpLong',
};

const FABRIC_BY_ROLE: Partial<Record<CharacterRoleV4, FabricVariant>> = {
  mbahAngkringanBlangkon: 'lurik',
  mbahKakungJawa: 'lurik',
  simbahPutri: 'batik',
  ibuKebayaPucat: 'batik',
  buDheTetangga: 'batik',
  nenekTua: 'batik',
  anakKecil: 'knit',
  temanKafeA: 'knit',
  bocahSandikala: 'knit',
};

const COLLARED_SHIRT_ROLES = new Set<CharacterRoleV4>([
  'karyawanArif',
  'rekanKantor',
  'bapakMuda',
  'bapakTua',
  'sopirTrukJawa',
  'mahasiswaAlmamater',
  'pemudaRantauJawa',
  'wargaRonda',
  'sosokKantorPucat',
  'kurirPaket',
  'siswaSMA',
  'siswaSMASahabat',
]);

const PALE_GHOST_ROLES = new Set<CharacterRoleV4>([
  'penumpangPucat',
  'ibuKebayaPucat',
  'bocahSandikala',
  'sosokKantorPucat',
]);

const NO_BELT_ROLES = new Set<CharacterRoleV4>([
  'anakJasHujanBiru',
  'penumpangPucat',
  'ibuKebayaPucat',
  'simbahPutri',
  'tamuHajatanPucat',
  'istriMuda',
]);

const ToonMeshV4: React.FC<{
  geometry: React.ReactNode;
  color: string;
  map?: THREE.Texture;
  outlineScale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
}> = ({
  geometry,
  color,
  map,
  outlineScale = 1.055,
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
        <meshToonMaterial
          color={map ? '#FFFFFF' : color}
          map={map}
          gradientMap={gradientMap}
        />
      </mesh>
      <mesh scale={oScale}>
        {geometry}
        <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/**
 * Prop yang menempel langsung pada socket tangan Character3DV4.
 */
const HandPropSocketV4: React.FC<{
  prop: PropHeldV4;
  frame: number;
}> = ({ prop, frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  if (prop === 'none') return null;

  if (prop === 'spoon' || prop === 'spoonWithMeat' || prop === 'spoonWithHead') {
    // Dalam ruang lokal tangan (saat siku menekuk ke depan -85°):
    // -Y mengarah ke depan jari, +Z menghadap ke langit-langit (atas), +X mengarah ke tengah tubuh.
    return (
      <group position={[0.02, -0.03, 0.01]} rotation={[Math.PI / 2 - 0.12, 0, -0.18]}>
        {/* Gagang sendok perak memanjang ke depan (+Z setelah rotasi X +90°) */}
        <mesh position={[0, 0, 0.055]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.008, 0.01, 0.16, 10]} />
          <meshToonMaterial color="#D8DFE6" gradientMap={gradientMap} />
        </mesh>
        {/* Cekungan sendok menghadap ke atas (+Y setelah rotasi) */}
        <mesh position={[0, -0.004, 0.145]} scale={[1.05, 0.35, 1.38]} castShadow>
          <sphereGeometry args={[0.03, 12, 10]} />
          <meshToonMaterial color="#E6ECF2" gradientMap={gradientMap} />
        </mesh>
        {prop === 'spoonWithMeat' ? (
          <group position={[0, 0.02, 0.148]}>
            {/* Potongan daging tengah ikan goreng keemasan + daging putih */}
            <ToonMeshV4
              geometry={<boxGeometry args={[0.072, 0.04, 0.06]} />}
              color="#C87A28"
              outlineScale={1.06}
            />
            <mesh position={[0, 0.018, 0]}>
              <boxGeometry args={[0.056, 0.015, 0.045]} />
              <meshToonMaterial color="#FFF6E5" gradientMap={gradientMap} />
            </mesh>
          </group>
        ) : null}
        {prop === 'spoonWithHead' ? (
          <group position={[0, 0.022, 0.15]} rotation={[0, 0.3, 0]}>
            {/* Potongan kepala ikan goreng */}
            <ToonMeshV4
              geometry={<coneGeometry args={[0.045, 0.08, 10]} />}
              color="#A8611E"
              rotation={[0, 0, -Math.PI / 2]}
              outlineScale={1.06}
            />
          </group>
        ) : null}
      </group>
    );
  }

  if (prop === 'fishFlake') {
    return (
      <group position={[0.015, -0.042, 0.018]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <dodecahedronGeometry args={[0.024, 0]} />
          <meshToonMaterial color="#FFF5E0" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.006, 0.006]}>
          <boxGeometry args={[0.028, 0.012, 0.024]} />
          <meshToonMaterial color="#C97B2B" gradientMap={gradientMap} />
        </mesh>
      </group>
    );
  }

  if (prop === 'leatherWallet') {
    return (
      <group position={[0.075, -0.045, 0.025]} rotation={[1.38, 0.15, 0]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.13, 0.024, 0.095]} />}
          color="#5C3620"
          outlineScale={1.06}
        />
        <mesh position={[0, 0.014, -0.01]}>
          <boxGeometry args={[0.105, 0.008, 0.068]} />
          <meshToonMaterial color="#3E2314" gradientMap={gradientMap} />
        </mesh>
      </group>
    );
  }

  if (prop === 'flipPhone') {
    // HP lama Kakek dengan sampul kulit cokelat tua terbuka sedikit & layar menyala
    return (
      <group position={[0.065, -0.055, 0.035]} rotation={[1.32, 0.12, -0.08]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.088, 0.02, 0.155]} />}
          color="#5A3924"
          outlineScale={1.06}
        />
        <mesh position={[0.005, 0.012, 0]}>
          <boxGeometry args={[0.072, 0.004, 0.138]} />
          <meshBasicMaterial color="#DCEEFF" />
        </mesh>
      </group>
    );
  }

  if (prop === 'tissuePack') {
    // Dua bungkus tisu wajah putih-biru yang ditawarkan dengan sopan
    return (
      <group position={[0.055, -0.055, 0.035]} rotation={[1.35, 0.1, 0]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.13, 0.055, 0.085]} />}
          color="#F7FAFC"
          outlineScale={1.05}
        />
        <mesh position={[0, 0.029, 0]}>
          <boxGeometry args={[0.095, 0.005, 0.042]} />
          <meshBasicMaterial color="#3685D6" />
        </mesh>
      </group>
    );
  }

  if (prop === 'teakLeafBundle') {
    // Bungkusan berkat godhong jati (daun jati hijau-cokelat tua terikat tali pring)
    return (
      <group position={[0.06, -0.058, 0.038]} rotation={[1.38, 0.08, 0]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.155, 0.068, 0.125]} />}
          color="#4F6339"
          outlineScale={1.05}
        />
        {/* Lipatan daun atas lebih gelap */}
        <mesh position={[0, 0.036, 0]}>
          <boxGeometry args={[0.14, 0.01, 0.11]} />
          <meshToonMaterial color="#3F502D" gradientMap={gradientMap} />
        </mesh>
        {/* Tali pring (tali bambu krem tipis melingkar silang) */}
        <mesh position={[0, 0.002, 0]}>
          <boxGeometry args={[0.162, 0.075, 0.014]} />
          <meshBasicMaterial color="#D8C28B" />
        </mesh>
        <mesh position={[0, 0.002, 0]}>
          <boxGeometry args={[0.014, 0.075, 0.132]} />
          <meshBasicMaterial color="#D8C28B" />
        </mesh>
      </group>
    );
  }

  if (prop === 'bukuCatatanCokelat') {
    // Buku tulis bersampul cokelat tebal milik Pak Budi si satpam kompleks
    return (
      <group position={[0.06, -0.04, 0.04]} rotation={[1.42, 0.14, 0]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.17, 0.028, 0.22]} />}
          color="#7D4E2D"
          outlineScale={1.06}
        />
        <mesh position={[0, 0.016, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.11, 0.055]} />
          <meshBasicMaterial color="#F7F1E1" />
        </mesh>
      </group>
    );
  }

  if (prop === 'kotakPaketKering') {
    // Kardus paket kurir kering utuh dengan lakban & stiker resi putih
    return (
      <group position={[0.12, -0.04, 0.05]} rotation={[1.42, 0.08, 0]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.24, 0.18, 0.2]} />}
          color="#CFA269"
          outlineScale={1.05}
        />
        <mesh position={[0, 0.093, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.24, 0.042]} />
          <meshBasicMaterial color="#E6CE9E" />
        </mesh>
        <mesh position={[0.055, 0.094, 0.045]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.08, 0.06]} />
          <meshBasicMaterial color="#FAF8F4" />
        </mesh>
      </group>
    );
  }

  if (prop === 'foldedCalendar') {
    // Kalender kertas dinding merah-krem milik Mbah Kakung yang dipeluk erat cucu
    return (
      <group position={[0.05, -0.04, 0.035]} rotation={[1.42, 0.12, 0]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.16, 0.014, 0.21]} />}
          color="#F5EEDB"
          outlineScale={1.05}
        />
        <mesh position={[0, 0.009, -0.068]}>
          <boxGeometry args={[0.152, 0.004, 0.052]} />
          <meshBasicMaterial color="#B8322E" />
        </mesh>
      </group>
    );
  }

  if (prop === 'galonAirBiru') {
    // Galon air minum biru 19L diangkat kedua tangan di depan dada
    return (
      <group position={[0.165, -0.04, 0.045]} rotation={[1.42, 0, 0]}>
        <ToonMeshV4
          geometry={<cylinderGeometry args={[0.125, 0.125, 0.29, 18]} />}
          color="#5CB6E8"
          outlineScale={1.04}
        />
        {/* Garis rib galon */}
        <mesh position={[0, 0.04, 0]}>
          <torusGeometry args={[0.126, 0.009, 8, 18]} />
          <meshBasicMaterial color="#8BD2F7" />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <torusGeometry args={[0.126, 0.009, 8, 18]} />
          <meshBasicMaterial color="#8BD2F7" />
        </mesh>
        {/* Leher & tutup biru tua galon */}
        <mesh position={[0, 0.175, 0]}>
          <cylinderGeometry args={[0.042, 0.088, 0.07, 14]} />
          <meshToonMaterial color="#52A9DB" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.218, 0]}>
          <cylinderGeometry args={[0.046, 0.046, 0.028, 14]} />
          <meshBasicMaterial color="#1B5EA8" />
        </mesh>
      </group>
    );
  }

  if (prop === 'gelasWedangJahe') {
    // Segelas wedang jahe hangat keemasan mengepul
    return (
      <group position={[0.048, -0.045, 0.032]} rotation={[1.42, 0, 0]}>
        <ToonMeshV4
          geometry={<cylinderGeometry args={[0.042, 0.036, 0.095, 14]} />}
          color="#D89238"
          outlineScale={1.06}
        />
        <mesh position={[0, 0.048, 0]}>
          <cylinderGeometry args={[0.044, 0.044, 0.008, 14]} />
          <meshBasicMaterial color="#F5E6C8" />
        </mesh>
        {[0, 1].map((s) => {
          const p = (frame * 0.04 + s * 0.5) % 1;
          return (
            <mesh key={s} position={[-0.01 + s * 0.02, 0.075 + p * 0.12, 0]}>
              <sphereGeometry args={[0.016, 8, 8]} />
              <meshBasicMaterial
                color="#FFFDF5"
                transparent
                opacity={Math.sin(p * Math.PI) * 0.55}
                depthWrite={false}
              />
            </mesh>
          );
        })}
      </group>
    );
  }

  if (prop === 'kentonganBambu') {
    // Kentongan bambu tradisional Jawa + pemukul kayu (ronda malam pencarian warga)
    return (
      <group position={[0.045, -0.055, 0.05]} rotation={[1.38, 0.2, 0.15]}>
        <ToonMeshV4
          geometry={<cylinderGeometry args={[0.048, 0.052, 0.34, 12]} />}
          color="#9A7B48"
          outlineScale={1.06}
        />
        {/* Celah suara hitam khas kentongan bambu */}
        <mesh position={[0, 0, 0.051]}>
          <boxGeometry args={[0.024, 0.21, 0.008]} />
          <meshBasicMaterial color="#1E1710" />
        </mesh>
        {/* Pemukul kayu kecil di samping */}
        <mesh position={[0.072, -0.02, 0.02]} rotation={[0, 0, -0.35]}>
          <cylinderGeometry args={[0.014, 0.014, 0.2, 8]} />
          <meshToonMaterial color="#5A3C22" gradientMap={gradientMap} />
        </mesh>
      </group>
    );
  }

  if (prop === 'senterMalam') {
    // Senter ronda warga dengan cahaya sorot hangat
    return (
      <group position={[0.04, -0.04, 0.04]} rotation={[1.52, 0, 0]}>
        <ToonMeshV4
          geometry={<cylinderGeometry args={[0.028, 0.024, 0.17, 12]} />}
          color="#2B333C"
          outlineScale={1.06}
        />
        <mesh position={[0, 0.095, 0]}>
          <cylinderGeometry args={[0.042, 0.028, 0.042, 12]} />
          <meshToonMaterial color="#404A54" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.118, 0]}>
          <cylinderGeometry args={[0.036, 0.036, 0.008, 12]} />
          <meshBasicMaterial color="#FFF4C2" />
        </mesh>
        <pointLight position={[0, 0.28, 0]} intensity={1.8} distance={6.5} color="#FFF0B8" />
      </group>
    );
  }

  if (prop === 'nampanTehHangat') {
    // Nampan kayu hangat berisi dua cangkir teh mengepul dibawa Bapak menyambut anak merantau
    return (
      <group position={[0.185, -0.065, 0.03]} rotation={[1.46, 0, 0]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.36, 0.028, 0.24]} />}
          color="#5C3A21"
          outlineScale={1.04}
        />
        {[-0.082, 0.082].map((cx, ci) => (
          <group key={ci} position={[cx, 0.056, 0]}>
            <ToonMeshV4
              geometry={<cylinderGeometry args={[0.044, 0.036, 0.084, 14]} />}
              color="#F5EDE0"
              outlineScale={1.06}
            />
            <mesh position={[0, 0.042, 0]}>
              <cylinderGeometry args={[0.038, 0.038, 0.008, 12]} />
              <meshBasicMaterial color="#9E5624" />
            </mesh>
            {[0, 1].map((s) => {
              const p = (frame * 0.038 + s * 0.5 + ci * 0.25) % 1;
              return (
                <mesh key={s} position={[0, 0.065 + p * 0.11, 0]}>
                  <sphereGeometry args={[0.015, 8, 8]} />
                  <meshBasicMaterial
                    color="#FFFDF5"
                    transparent
                    opacity={Math.sin(p * Math.PI) * 0.5}
                    depthWrite={false}
                  />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>
    );
  }

  if (prop === 'pensilKayu') {
    // Pensil kayu kuning-cokelat untuk Bapak menandai garis tinggi badan di kusen pintu
    return (
      <group position={[0.02, -0.04, 0.055]} rotation={[0.25, 0.12, -1.15]}>
        <ToonMeshV4
          geometry={<cylinderGeometry args={[0.011, 0.011, 0.16, 8]} />}
          color="#D9A338"
          outlineScale={1.08}
        />
        <mesh position={[0, 0.095, 0]}>
          <coneGeometry args={[0.011, 0.034, 8]} />
          <meshToonMaterial color="#E6CBA5" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.11, 0]}>
          <coneGeometry args={[0.005, 0.012, 8]} />
          <meshBasicMaterial color="#2C2724" />
        </mesh>
        <mesh position={[0, -0.088, 0]}>
          <cylinderGeometry args={[0.0115, 0.0115, 0.02, 8]} />
          <meshToonMaterial color="#D67B7B" gradientMap={gradientMap} />
        </mesh>
      </group>
    );
  }

  if (prop === 'kasetPitaTua') {
    // Kaset pita analog klasik dengan stiker krem-oranye "Untuk Dimas"
    return (
      <group position={[0.04, -0.045, 0.045]} rotation={[1.25, 0.12, 0.18]}>
        <ToonMeshV4
          geometry={<boxGeometry args={[0.14, 0.024, 0.092]} />}
          color="#262B31"
          outlineScale={1.06}
        />
        <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.118, 0.068]} />
          <meshBasicMaterial color="#F2E4C8" />
        </mesh>
        <mesh position={[0, 0.014, -0.022]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.118, 0.016]} />
          <meshBasicMaterial color="#D96B38" />
        </mesh>
        {[-0.026, 0.026].map((rx, ri) => (
          <mesh key={ri} position={[rx, 0.0145, 0.008]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.011, 10]} />
            <meshBasicMaterial color="#1F2429" />
          </mesh>
        ))}
      </group>
    );
  }

  if (prop === 'friedFishPlatter') {
    // Saat siku menekuk ~-84° ke depan, rotasi X +84° membuat piring rata horizontal menghadap ke atas (+Y dunia),
    // dan offset X +0.155 menempatkannya tepat di tengah kedua telapak tangan!
    return (
      <group position={[0.155, -0.065, 0.025]} rotation={[1.46, 0, 0]}>
        {/* Piring saji oval keramik putih hangat */}
        <ToonMeshV4
          geometry={<cylinderGeometry args={[0.19, 0.14, 0.028, 22]} />}
          color="#FAF3E6"
          scale={[1.25, 1, 0.88]}
          outlineScale={1.04}
        />
        {/* Ikan goreng utuh garing keemasan */}
        <group position={[0, 0.028, 0]} rotation={[0, 0.12, 0]}>
          <ToonMeshV4
            geometry={<sphereGeometry args={[0.095, 16, 12]} />}
            color="#C67624"
            scale={[1.65, 0.42, 0.78]}
            outlineScale={1.05}
          />
          {/* Ekor ikan */}
          <ToonMeshV4
            geometry={<coneGeometry args={[0.055, 0.08, 6]} />}
            color="#AD621B"
            position={[-0.17, 0.005, 0]}
            rotation={[0, 0, -Math.PI / 2]}
            scale={[1, 1, 0.35]}
          />
          {/* Irisan jeruk nipis hijau segar */}
          <mesh position={[0.08, 0.035, 0.055]}>
            <cylinderGeometry args={[0.024, 0.024, 0.012, 12]} />
            <meshToonMaterial color="#76B041" gradientMap={gradientMap} />
          </mesh>
          {/* Kepulan uap panas naik deterministik */}
          {[0, 1, 2].map((i) => {
            const p = ((frame * 0.035 + i * 0.33) % 1);
            const sy = 0.05 + p * 0.18;
            const op = Math.sin(p * Math.PI) * 0.55;
            return (
              <mesh
                key={i}
                position={[-0.05 + i * 0.055, sy, Math.sin(frame * 0.08 + i) * 0.015]}
                scale={[1 + p * 0.6, 1 + p * 0.8, 1]}
              >
                <sphereGeometry args={[0.022, 8, 8]} />
                <meshBasicMaterial color="#FFFDF8" transparent opacity={op} />
              </mesh>
            );
          })}
        </group>
      </group>
    );
  }

  return null;
};

/**
 * Character3DV4 — Karakter 3D Toon Bersendi Penuh (Engine V4):
 * Hierarki sendi:
 * Root [x,y,z] -> ContactShadow + Pelvis -> (HipL/R -> Thigh -> Knee -> Shin -> Ankle/Shoe)
 *                                        -> (Torso + Costume -> ShoulderL/R -> UpperArm -> Elbow -> Forearm -> Hand + PropSocket)
 *                                        -> (Neck -> Head + Ears + Nose + Brows + Eyelids + Mouth + Volumetric Hair/Hijab)
 */
export const Character3DV4: React.FC<{
  config: CharacterV4Config;
  frame: number;
}> = ({ config, frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const contactShadowTex = useMemo(() => getSoftContactShadowTexture(), []);
  const softBlushTex = useMemo(() => getSoftBlushTexture(), []);
  const maleTorsoGeom = useMemo(() => getMaleTorsoGeometry(), []);
  const femaleTorsoGeom = useMemo(() => getFemaleTorsoGeometry(), []);
  const childTorsoGeom = useMemo(() => getChildTorsoGeometry(), []);
  const femaleTunicHemGeom = useMemo(() => getFemaleTunicHemGeometry(), []);

  const {
    role,
    position,
    rotationY = 0,
    scale = 1,
    posture = 'stand',
    action = 'idle',
    mood,
    moodAfter,
    walkFrom,
    walkRotationYFrom,
    walkFrames,
    actionFrames = [15, 75],
    propHeld = 'none',
    hidePropAfterFrame,
    showPropFromFrame,
    headYaw = 0,
    headPitch = 0,
    headRoll = 0,
    eyeLookX = 0,
    eyeLookY = 0,
    eyesClosedFrames,
    teary = false,
    blinkOffset = 0,
    speakingWindows = [],
    wearHelmet = false,
    wearBackpack = false,
    drippingWet = false,
    limpWalk = false,
    hairStyleOverride,
    hijabColorOverride,
    hairAccessoryColor,
  } = config;

  const activeMood: CharacterMoodV4 =
    moodAfter && frame >= moodAfter.atLocalFrame ? moodAfter.mood : mood;

  const isSpeaking = speakingWindows.some(([s, e]) => frame >= s && frame <= e);

  // Palet per karakter (cerah, hangat, kontras jelas)
  const palette = useMemo(() => {
    switch (role) {
      case 'ibuMuda':
        return {
          skin: '#D79E72',
          skinBlush: '#DF8B76',
          top: '#5A8054', // Sage green home blouse
          topAccent: '#DFCCB3', // Warm cream kerudung
          hijabInner: '#BFA78B',
          bottom: '#7B4B36', // Warm batik brown kulot/skirt
          shoe: '#5B3E2B',
          hair: '#241B17',
          hasHijab: true,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'ibuDewasa':
        return {
          skin: '#D2986C',
          skinBlush: '#D88773',
          top: '#4F726B', // Mature calm sage-teal home tunic
          topAccent: '#D7C5AE', // Soft warm cream-taupe kerudung
          hijabInner: '#B49F86',
          bottom: '#6B4333',
          shoe: '#543928',
          hair: '#3A322E',
          hasHijab: true,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: false,
        };
      case 'nenekTua':
        return {
          skin: '#CFA07D',
          skinBlush: '#D58C79',
          top: '#7B5B67', // Warm muted plum/mauve home cardigan
          topAccent: '#E4DACB', // Soft warm ivory headscarf
          hijabInner: '#BFB09C',
          bottom: '#5D4037',
          shoe: '#4D372B',
          hair: '#8A837E',
          hasHijab: true,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: false,
        };
      case 'kakekTua':
        return {
          skin: '#C8926A',
          skinBlush: '#CF8471',
          top: '#766953', // Kemeja batik/flanel hangat cokelat-zaitun tua
          topAccent: '#DFD4C0',
          hijabInner: '#5E5340',
          bottom: '#3C3631',
          shoe: '#423124',
          hair: '#A8A39D', // Rambut perak keputihan Kakek
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: true,
        };
      case 'bapakTisu':
        return {
          skin: '#BA8258',
          skinBlush: '#C47764',
          top: '#6E7F8C', // Kemeja lusuh biru-abu pudar lengan pendek
          topAccent: '#D8D4CA',
          hijabInner: '#54636E',
          bottom: '#3B3732',
          shoe: '#3B2F26',
          hair: '#9E9992', // Rambut beruban Bapak tua penjual tisu
          hasHijab: false,
          isShortPants: false,
          shortSleeve: true,
          agedLines: true,
          hasMoustache: true,
        };
      case 'pemulungBasah':
        return {
          skin: '#C28A60',
          skinBlush: '#C87C68',
          top: '#4A4E48', // Jaket lusuh gelap basah
          topAccent: '#8C887E',
          hijabInner: '#3A3D38',
          bottom: '#303338',
          shoe: '#2B2825',
          hair: '#221C18',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'driverOjol':
        return {
          skin: '#CE9267',
          skinBlush: '#D3826D',
          top: '#246E43', // Jaket ojol hijau tua khas
          topAccent: '#1B2026', // Kerah & aksen hitam jaket ojol
          hijabInner: '#184A2D',
          bottom: '#242B35', // Celana jeans gelap
          shoe: '#1E2228',
          hair: '#1C1715',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'penumpangPucat':
        return {
          skin: '#DDDCD9', // Kulit sangat pucat dingin tak bernyawa
          skinBlush: '#C7C6C4',
          top: '#D4DAE0', // Gaun panjang pucat abu-putih redup
          topAccent: '#E4E9EE',
          hijabInner: '#BCC4CC',
          bottom: '#C9D0D8',
          shoe: '#555A60',
          hair: '#121114', // Rambut hitam lurus panjang
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'satpamRS':
        return {
          skin: '#C88D63',
          skinBlush: '#CF816D',
          top: '#8EB5D8', // Seragam satpam rumah sakit biru muda rapi
          topAccent: '#1E2C42', // Kerah & badge biru dongker
          hijabInner: '#1E2C42',
          bottom: '#1D293B', // Celana dinas biru tua
          shoe: '#1B1E24',
          hair: '#241E1A',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: true,
        };
      case 'pemudaRantauJawa':
        return {
          skin: '#D1966A',
          skinBlush: '#D6846F',
          top: '#2C3D52', // Jaket touring biru-dongker anak rantau
          topAccent: '#E7DEC9',
          hijabInner: '#1E2A38',
          bottom: '#262B34',
          shoe: '#2B241E',
          hair: '#1D1715',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'ibuKebayaPucat':
        return {
          skin: '#DEDCD7', // Wajah pucat dingin mistis
          skinBlush: '#C4C2BD',
          top: '#C2C8BA', // Kebaya lawas pucat hijau-krem kusam
          topAccent: '#DCE0D4',
          hijabInner: '#A8B0A0',
          bottom: '#4C3627', // Jarik batik sogan gelap
          shoe: '#35271E',
          hair: '#141315', // Rambut hitam bersanggul Jawa
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'simbahPutri':
        return {
          skin: '#C99672',
          skinBlush: '#CF8572',
          top: '#755D4A', // Kebaya lurik cokelat hangat Simbah Jawa
          topAccent: '#DFD0BA',
          hijabInner: '#5E4B3B',
          bottom: '#4B3424', // Jarik batik sogan klasik
          shoe: '#3F2D22',
          hair: '#9A9590', // Rambut beruban perak bersanggul rapi
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: false,
        };
      case 'tamuHajatanPucat':
        return {
          skin: '#D3D1CC',
          skinBlush: '#BEBDB8',
          top: '#443B35', // Batik gelap redup tamu hajatan misterius
          topAccent: '#695C52',
          hijabInner: '#362F2A',
          bottom: '#252427',
          shoe: '#201E20',
          hair: '#1A1818',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'mbahKakungJawa':
        return {
          skin: '#C69069',
          skinBlush: '#CE8470',
          top: '#755D43', // Baju lurik cokelat hangat khas Mbah Kakung Jawa
          topAccent: '#E7DCC6',
          hijabInner: '#5E4A35',
          bottom: '#2E2926', // Sarung / celana gelap rapi
          shoe: '#3D2E23',
          hair: '#ABA6A0', // Rambut perak keputihan
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: true,
        };
      case 'buDheTetangga':
        return {
          skin: '#CE9873',
          skinBlush: '#D68976',
          top: '#5A7B7D', // Baju daster/blus rumahan hijau-toska lembut
          topAccent: '#E7DDD0', // Kerudung krem hangat
          hijabInner: '#C6B7A4',
          bottom: '#46372D',
          shoe: '#3B2D24',
          hair: '#352D29',
          hasHijab: true,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: false,
        };
      case 'mahasiswaAlmamater':
        return {
          skin: '#CF9368',
          skinBlush: '#D4836E',
          top: '#1E3354', // Jas almamater biru dongker kampus
          topAccent: '#F3EFE6', // Kemeja putih di dalam almamater
          hijabInner: '#162640',
          bottom: '#242A34',
          shoe: '#2B2B30',
          hair: '#1D1715',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'temanKafeA':
        return {
          skin: '#D69C72',
          skinBlush: '#DC8974',
          top: '#D2C09E', // Hoodie krem-sand santai anak kampus
          topAccent: '#EFE6D5',
          hijabInner: '#B8A684',
          bottom: '#2C333E',
          shoe: '#EDEAE4',
          hair: '#241B17',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'temanKafeB':
        return {
          skin: '#CC9166',
          skinBlush: '#D3826D',
          top: '#4E6B85', // Jaket denim biru pudar santai
          topAccent: '#EAEFF5',
          hijabInner: '#3B5266',
          bottom: '#7D6B55', // Celana chino khaki
          shoe: '#3A322C',
          hair: '#1C1614',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'sopirTrukJawa':
        return {
          skin: '#C88E63',
          skinBlush: '#CE816C',
          top: '#4E6359', // Kemeja/jaket kerja sopir ekspedisi hijau-abu tua
          topAccent: '#F0ECE0', // Handuk kecil putih di kerah sopir
          hijabInner: '#3A4B43',
          bottom: '#252B34',
          shoe: '#2B241E',
          hair: '#1D1715',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'mbahAngkringanBlangkon':
        return {
          skin: '#C48D66',
          skinBlush: '#CA806B',
          top: '#4B3C30', // Surjan lurik gelap tradisional Jawa
          topAccent: '#D2C0A0',
          hijabInner: '#382C22',
          bottom: '#24201E',
          shoe: '#35271E',
          hair: '#ABA6A0',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: true,
        };
      case 'bocahSandikala':
        return {
          skin: '#CFD4CE', // Pucat dingin mistis senja sandikala
          skinBlush: '#A7AEAA',
          top: '#B8B5A8', // Kaus/baju lusuh pudar kusam
          topAccent: '#9A9688',
          hijabInner: '#807D72',
          bottom: '#3A3A3D', // Celana pendek gelap pudar
          shoe: '#6E6962',
          hair: '#1A181B',
          hasHijab: false,
          isShortPants: true,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'wargaRonda':
        return {
          skin: '#C99068',
          skinBlush: '#CE826D',
          top: '#3B4854', // Jaket ronda gelap warga desa
          topAccent: '#D9CBB4',
          hijabInner: '#2A343E',
          bottom: '#26382E', // Sarung kotak gelap khas ronda malam
          shoe: '#2E251F',
          hair: '#1E1A18',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: true,
        };
      case 'karyawanArif':
        return {
          skin: '#D49A70',
          skinBlush: '#DB8A74',
          top: '#7CA6CC', // Kemeja kantor biru muda rapi & bersih
          topAccent: '#EFF5FA', // Kerah kemeja cerah
          hijabInner: '#5E85A8',
          bottom: '#262C36', // Celana bahan kantor gelap
          shoe: '#2B2520',
          hair: '#1D1715',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'rekanKantor':
        return {
          skin: '#CE9369',
          skinBlush: '#D58470',
          top: '#525C68', // Kemeja kasual kerja abu-abu slate
          topAccent: '#E4E8EC',
          hijabInner: '#3E4650',
          bottom: '#2A3038',
          shoe: '#2C2A28',
          hair: '#221B18',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'anakKecil':
        return {
          skin: '#DCA376',
          skinBlush: '#E48F7B',
          top: '#5294D6', // Cheerful sky-blue t-shirt
          topAccent: '#F8D36B', // Warm yellow chest stripe
          hijabInner: '#F5ECDD',
          bottom: '#384C65', // Navy short pants
          shoe: '#4A5D73',
          hair: '#1E1614',
          hasHijab: false,
          isShortPants: true,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'bapakMuda':
        return {
          skin: '#CF9264',
          skinBlush: '#D6846F',
          top: '#5A738C', // Kemeja kerja biru-abu pudar hangat
          topAccent: '#E9E0D2',
          hijabInner: '#485E73',
          bottom: '#3C332D', // Celana bahan cokelat gelap
          shoe: '#3D2B1F',
          hair: '#241C18',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: true,
        };
      case 'bapakTua':
        return {
          skin: '#CA8E62',
          skinBlush: '#CF816E',
          top: '#A59276', // Kemeja linen krem-khaki matang (15 tahun kemudian)
          topAccent: '#F3ECE0',
          hijabInner: '#8B7960',
          bottom: '#37322E',
          shoe: '#3A291E',
          hair: '#6B6561', // Rambut mulai beruban lembut
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: true,
          hasMoustache: true,
        };
      case 'bapakJaketTipis':
        return {
          skin: '#CF9264',
          skinBlush: '#D6846F',
          top: '#665D54', // Jaket kain tipis cokelat-abu Bapak
          topAccent: '#B5CBE0', // Kerah kemeja biru muda di dalam jaket
          hijabInner: '#4C453E',
          bottom: '#35302B',
          shoe: '#3B2B20',
          hair: '#241C18',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: true,
        };
      case 'bapakBasahKuyup':
        return {
          skin: '#C88D62',
          skinBlush: '#C97B6C',
          top: '#3B3631', // Jaket kain menjadi gelap pekat karena basah kuyup!
          topAccent: '#68839B', // Kerah kemeja dalam ikut basah lembap
          hijabInner: '#2B2723',
          bottom: '#26221F',
          shoe: '#2E2118',
          hair: '#1A1412',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: true,
        };
      case 'anakSeragamSD':
        return {
          skin: '#DCA376',
          skinBlush: '#E48F7B',
          top: '#FAF8F4', // Kemeja seragam SD putih bersih & kering!
          topAccent: '#A62928', // Dasi/emblem merah SD
          hijabInner: '#FFFFFF',
          bottom: '#8C2323', // Celana pendek merah SD
          shoe: '#2B313B', // Sepatu sekolah hitam
          hair: '#1E1614',
          hasHijab: false,
          isShortPants: true,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'anakJasHujanBiru':
        return {
          skin: '#DCA376',
          skinBlush: '#E48F7B',
          top: '#2979C4', // Ponco jas hujan biru cerah melindungi seluruh badan!
          topAccent: '#3B8EDB', // Tudung jas hujan biru
          hijabInner: '#1E5F9E',
          bottom: '#8C2323',
          shoe: '#2B313B',
          hair: '#1E1614',
          hasHijab: false,
          isShortPants: true,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'sosokKantorPucat':
        return {
          skin: '#CFD6DB', // Kulit sangat pucat kebiruan (sosok lantai 13)
          skinBlush: '#B8C2CA',
          top: '#848E96', // Kemeja kantor usang pudar abu-abu pucat
          topAccent: '#B8C0C8',
          hijabInner: '#687178',
          bottom: '#323840', // Celana bahan kantor gelap usang
          shoe: '#1E2228',
          hair: '#1A1D22',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'kurirPaket':
        return {
          skin: '#C89066',
          skinBlush: '#D2826E',
          top: '#D86828', // Seragam polo kurir oranye hangat (basah kuyup)
          topAccent: '#22324A', // Kerah & strip biru dongker seragam kurir
          hijabInner: '#A84E1B',
          bottom: '#2C3440', // Celana kerja gelap
          shoe: '#262B32',
          hair: '#1A1614',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'siswaSMA':
        return {
          skin: '#D69B6E',
          skinBlush: '#DF8B76',
          top: '#F5F6F8', // Kemeja putih seragam SMA Indonesia
          topAccent: '#6C7A89', // Dasi & badge abu-abu SMA
          hijabInner: '#DCE1E6',
          bottom: '#76828E', // Celana panjang abu-abu SMA
          shoe: '#24282E',
          hair: '#1B1614',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'siswaSMASahabat':
        return {
          skin: '#CB9065',
          skinBlush: '#D68470',
          top: '#EBF0F5', // Kemeja putih SMA (Bagas — sedikit lebih hangat & beda potongan rambut)
          topAccent: '#485A70', // Dasi abu tua SMA + badge OSIS
          hijabInner: '#D0D8E0',
          bottom: '#6C7884', // Celana panjang abu-abu SMA
          shoe: '#24282E',
          hair: '#221B17',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'bagasPekerja':
        return {
          skin: '#C48A5E',
          skinBlush: '#CE7D68',
          top: '#647066', // Kaos/kemeja kerja kusam pudar abu-zaitun (kerja serabutan)
          topAccent: '#4B554D',
          hijabInner: '#4F5A51',
          bottom: '#34383C', // Celana kerja gelap
          shoe: '#2B2520',
          hair: '#201A16',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: true,
          agedLines: false,
          hasMoustache: false,
        };
      case 'istriMuda':
        return {
          skin: '#DDA47C',
          skinBlush: '#E49080',
          top: '#9F6A76', // Piyama/baju rumah katun dusty-rose lembut
          topAccent: '#F3E6E2', // Kerah krem halus
          hijabInner: '#82525E',
          bottom: '#4B3E4A', // Celana piyama rumah plum gelap
          shoe: '#544242',
          hair: '#1D1514', // Rambut hitam rapi disanggul rendah
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
      case 'anakDewasa':
      default:
        return {
          skin: '#D59A6D',
          skinBlush: '#DA8672',
          top: '#B85B41', // Warm terracotta rolled-sleeve shirt
          topAccent: '#F2E5D4', // Cream inner collar
          hijabInner: '#9C4830',
          bottom: '#313C4A', // Dark slate trousers
          shoe: '#463224',
          hair: '#1B1513',
          hasHijab: false,
          isShortPants: false,
          shortSleeve: false,
          agedLines: false,
          hasMoustache: false,
        };
    }
  }, [role]);

  const isFemale = FEMALE_ROLES.has(role);
  const isChild = CHILD_ROLES.has(role);
  const hairStyle: HairStyleV6 = hairStyleOverride ?? HAIR_STYLE_BY_ROLE[role];
  const effectiveHasHijab =
    hairStyle === 'hijabSyari' ||
    hairStyle === 'hijabPashmina' ||
    (palette.hasHijab && !hairStyleOverride);
  const effectiveHijabColor = hijabColorOverride ?? palette.topAccent;
  const effectiveHijabInnerColor = hijabColorOverride ? '#CBB8A8' : palette.hijabInner;
  const hasFullLongSleeve =
    effectiveHasHijab || (!palette.shortSleeve && FULL_LONG_SLEEVE_ROLES.has(role));
  const sculptedTorsoGeom = isFemale
    ? femaleTorsoGeom
    : isChild
      ? childTorsoGeom
      : maleTorsoGeom;
  const shoulderX = isFemale ? 0.156 : isChild ? 0.16 : 0.178;
  const shoulderY = isFemale ? 0.34 : 0.346;
  const upperArmRadius = isFemale ? 0.044 : 0.049;
  const forearmRadius = isFemale ? 0.039 : 0.042;
  const resolvedHairAccessoryColor =
    hairAccessoryColor ??
    (role === 'simbahPutri'
      ? '#DFC27A'
      : role === 'ibuKebayaPucat'
        ? '#D6D9CE'
        : role === 'istriMuda'
          ? '#F0C6D0'
          : '#E8B8C4');
  const fabricVariant: FabricVariant = FABRIC_BY_ROLE[role] ?? 'cotton';
  const topFabricTex = useMemo(
    () => getFabricTexture(palette.top, fabricVariant),
    [palette.top, fabricVariant],
  );
  const armFabricTex = useMemo(
    () => getFabricTexture(palette.top, 'cotton'),
    [palette.top],
  );
  const bottomFabricTex = useMemo(
    () =>
      getFabricTexture(
        palette.bottom,
        role === 'simbahPutri' || role === 'ibuKebayaPucat' ? 'batik' : 'cotton',
      ),
    [palette.bottom, role],
  );
  const isCollaredShirt = COLLARED_SHIRT_ROLES.has(role);
  const showWaistBelt =
    !effectiveHasHijab && !isFemale && !palette.isShortPants && !NO_BELT_ROLES.has(role);

  // 1. Locomotion (Walk Interpolation + Stride Phase)
  const isWalkingWindow =
    Boolean(walkFrom && walkFrames) &&
    frame >= (walkFrames?.[0] ?? 0) &&
    frame <= (walkFrames?.[1] ?? 0);

  const walkProg =
    walkFrom && walkFrames
      ? interpolate(frame, [walkFrames[0], walkFrames[1]], [0, 1], {
          easing:
            action === 'walkStopDoorway'
              ? Easing.out(Easing.cubic)
              : Easing.inOut(Easing.quad),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const curPos: [number, number, number] = walkFrom
    ? [
        walkFrom[0] + (position[0] - walkFrom[0]) * walkProg,
        walkFrom[1] + (position[1] - walkFrom[1]) * walkProg,
        walkFrom[2] + (position[2] - walkFrom[2]) * walkProg,
      ]
    : position;

  const curRotY =
    walkRotationYFrom !== undefined
      ? walkRotationYFrom + (rotationY - walkRotationYFrom) * walkProg
      : rotationY;

  // Amplop langkah kaki halus (0 saat diam, 1 saat berjalan)
  const strideEnvelope =
    walkFrom && walkFrames
      ? interpolate(
          frame,
          [
            walkFrames[0],
            walkFrames[0] + 6,
            Math.max(walkFrames[0] + 7, walkFrames[1] - 7),
            walkFrames[1],
          ],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        )
      : 0;

  const stridePhase = frame * (limpWalk ? 0.17 : 0.24);
  const strideSin = Math.sin(stridePhase) * strideEnvelope;
  const strideCos = Math.cos(stridePhase) * strideEnvelope;
  const limpDip =
    limpWalk && strideEnvelope > 0.001
      ? Math.max(0, strideSin) * 0.055 * strideEnvelope
      : 0;

  // 2. Pelvis & Lower Body Kinematics
  // Tinggi hip saat berdiri = 0.76 (thigh 0.35 + shin 0.34 + foot 0.07 = 0.76)
  // Saat duduk di kursi makan (seatTopY = 0.44 world), hip disesuaikan agar tepat menempel di dudukan kursi!
  const CHAIR_SEAT_WORLD_Y = 0.44;
  const MOPED_SEAT_WORLD_Y = 0.66;
  const standingPelvisY =
    0.76 + Math.abs(strideCos) * 0.022 * strideEnvelope - limpDip;
  const sittingPelvisY = CHAIR_SEAT_WORLD_Y / scale + 0.055;
  const mopedPelvisY = MOPED_SEAT_WORLD_Y / scale + 0.05;
  const pelvisY =
    posture === 'sitChair'
      ? sittingPelvisY
      : posture === 'rideMoped'
        ? mopedPelvisY
        : posture === 'sitFloor'
          ? 0.16 / scale
          : posture === 'kneel'
            ? 0.405 / scale
            : standingPelvisY;

  // Ingat aturan koordinat: tungkai menggantung ke -Y, maka rotasi X negatif mengayun paha ke DEPAN (+Z);
  // lutut menekuk ke BELAKANG dengan rotasi X positif!
  let thighLRotX = 0;
  let thighRRotX = 0;
  let thighLRotZ = 0;
  let thighRRotZ = 0;
  let kneeLRotX = 0.03;
  let kneeRRotX = 0.03;
  let ankleLRotX = 0;
  let ankleRRotX = 0;

  if (posture === 'sitChair') {
    thighLRotX = -Math.PI * 0.49;
    thighRRotX = -Math.PI * 0.49;
    if (role === 'anakKecil') {
      // Kaki anak kecil sedikit menggantung dan berayun senang pelan
      const swing =
        action === 'sitHappyWait' || action === 'sitEatHappy'
          ? Math.sin(frame * 0.13) * 0.16
          : Math.sin(frame * 0.07) * 0.06;
      kneeLRotX = Math.PI * 0.48 + swing;
      kneeRRotX = Math.PI * 0.48 - swing;
      ankleLRotX = 0.12;
      ankleRRotX = 0.12;
    } else {
      kneeLRotX = Math.PI * 0.49;
      kneeRRotX = Math.PI * 0.49;
      ankleLRotX = 0;
      ankleRRotX = 0;
    }
  } else if (posture === 'sitFloor') {
    thighLRotX = -Math.PI * 0.45;
    thighRRotX = -Math.PI * 0.4;
    thighLRotZ = 0.14;
    thighRRotZ = -0.14;
    kneeLRotX = Math.PI * 0.18;
    kneeRRotX = Math.PI * 0.26;
  } else if (posture === 'kneel') {
    thighLRotX = -Math.PI * 0.46;
    kneeLRotX = Math.PI * 0.48;
    thighRRotX = 0.15;
    kneeRRotX = Math.PI * 0.46;
    ankleRRotX = 0.35;
  } else if (posture === 'rideMoped') {
    thighLRotX = -Math.PI * 0.42;
    thighRRotX = -Math.PI * 0.42;
    thighLRotZ = 0.16;
    thighRRotZ = -0.16;
    kneeLRotX = Math.PI * 0.48;
    kneeRRotX = Math.PI * 0.48;
    ankleLRotX = 0.06;
    ankleRRotX = 0.06;
  } else if (strideEnvelope > 0.001) {
    if (limpWalk) {
      // Kaki kanan normal melangkah, kaki kiri agak kaku diseret pelan (pincang)
      thighRRotX = strideSin * 0.42;
      kneeRRotX = Math.max(0.06, -strideCos * 0.4);
      thighLRotX = -strideSin * 0.18 + 0.08;
      kneeLRotX = 0.14;
      ankleLRotX = 0.12;
      ankleRRotX = -strideSin * 0.12;
    } else {
      thighLRotX = -strideSin * 0.46;
      thighRRotX = strideSin * 0.46;
      kneeLRotX = Math.max(0.04, strideCos * 0.42);
      kneeRRotX = Math.max(0.04, -strideCos * 0.42);
      ankleLRotX = strideSin * 0.14;
      ankleRRotX = -strideSin * 0.14;
    }
  }

  // 3. Torso, Secondary Life & Upper Body Kinematics V6
  const isGhostRole = PALE_GHOST_ROLES.has(role);
  const lifeMult = isGhostRole ? 0.18 : 1.0;
  const emotionalBreathBoost = activeMood === 'moved' || teary ? 1.45 : 1.0;
  const breathWave = Math.sin(frame * 0.078 + blinkOffset * 0.25);
  const breath = breathWave * 0.0065 * emotionalBreathBoost * lifeMult;

  // Pergeseran berat badan & rotasi pinggul-torso organik (idle weight-shift & walk counter-twist)
  const idleSwayPhase = frame * 0.036 + blinkOffset * 0.42;
  const isStandingIdle = posture === 'stand' && strideEnvelope < 0.05;
  const pelvisShiftX = isStandingIdle
    ? Math.sin(idleSwayPhase) * 0.0085 * lifeMult
    : strideEnvelope > 0.01
      ? strideSin * 0.012
      : 0;
  const pelvisRollZ =
    strideEnvelope > 0.01
      ? strideSin * 0.032
      : isStandingIdle
        ? Math.sin(idleSwayPhase) * 0.014 * lifeMult
        : 0;
  const pelvisYawY = strideEnvelope > 0.01 ? -strideSin * 0.075 : 0;

  let waistLeanX = 0;
  let waistYawY = 0;
  const waistRollZ =
    strideEnvelope > 0.01
      ? -strideSin * 0.022
      : Math.sin(idleSwayPhase + 0.5) * 0.01 * lifeMult;

  // Bahu & siku default
  // Ingat: lengan menggantung ke -Y; shoulderRotX negatif mengangkat lengan ke DEPAN (+Z),
  // elbowRotX negatif menekuk siku ke DEPAN/ATAS!
  let shL: [number, number, number] = [-0.08, 0, 0.07];
  let elL: [number, number, number] = [-0.14, 0, 0];
  let shR: [number, number, number] = [-0.08, 0, -0.07];
  let elR: [number, number, number] = [-0.14, 0, 0];

  const [actStart, actEnd] = actionFrames;
  const actMid = (actStart + actEnd) * 0.5;

  if (action === 'walk' || action === 'walkStopDoorway') {
    shL = [strideSin * 0.34 - 0.06, 0, 0.07];
    elL = [-0.22 - Math.max(0, -strideSin) * 0.15, 0, 0];
    shR = [-strideSin * 0.34 - 0.06, 0, -0.07];
    elR = [-0.22 - Math.max(0, strideSin) * 0.15, 0, 0];

    if (action === 'walkStopDoorway' && walkFrames && frame >= walkFrames[1] - 4) {
      const settle = interpolate(frame, [walkFrames[1] - 4, walkFrames[1] + 10], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      waistLeanX = 0.06 * settle; // Condong sedikit memperhatikan ke dalam dapur
      shR = [-0.18 * settle, 0, -0.06];
      elR = [-0.32 * settle, 0, 0];
    }
  } else if (action === 'walkCarryPlatter') {
    // Kedua tangan menyangga sisi kanan & kiri piring saji ikan goreng di depan dada/perut
    const bob = Math.sin(stridePhase * 2) * 0.022 * strideEnvelope;
    waistLeanX = 0.04;
    shR = [-0.56 + bob, -0.22, 0.14];
    elR = [-1.02, 0, -0.22];
    shL = [-0.56 + bob, 0.22, -0.14];
    elL = [-1.02, 0, 0.22];
  } else if (action === 'placePlatterOnTable') {
    // Membungkuk halus meletakkan piring ke tengah meja lalu kembali tegak
    const reach = interpolate(
      frame,
      [actStart, actMid, actEnd],
      [0.35, 1.0, 0.0],
      {
        easing: Easing.inOut(Easing.quad),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      },
    );
    waistLeanX = reach * 0.24;
    shR = [-0.38 - reach * 0.38, -0.16 * reach, 0.1];
    elR = [-0.52 - reach * 0.42, 0, -0.14 * reach];
    shL = [-0.38 - reach * 0.38, 0.16 * reach, -0.1];
    elL = [-0.52 - reach * 0.42, 0, 0.14 * reach];
  } else if (action === 'sitIdle' || action === 'sitObserveMom') {
    waistLeanX = action === 'sitObserveMom' ? 0.07 : 0.04;
    shL = [-0.54, 0.12, -0.06];
    elL = [-1.08, 0, 0.18];
    shR = [-0.56, -0.12, 0.06];
    elR = [-1.1, 0, -0.18];
  } else if (action === 'sitHappyWait') {
    const excited = Math.sin(frame * 0.12) * 0.04;
    waistLeanX = 0.06;
    shL = [-0.56 + excited, 0.1, -0.06];
    elL = [-1.12, 0, 0.16];
    shR = [-0.58 - excited, -0.1, 0.06];
    elR = [-1.14, 0, -0.16];
  } else if (action === 'sitServeMiddleToChild') {
    // Ibu duduk di kursi kiri, menyendok daging tengah dari piring tengah -> menaruh ke piring anak di kanan/depan!
    const p = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const lean = Math.sin(p * Math.PI) * 0.18;
    const sweepYaw = interpolate(p, [0, 0.35, 0.75, 1], [0, 0.04, -0.34, -0.06]);
    const liftArm = interpolate(p, [0, 0.3, 0.55, 0.78, 1], [-0.56, -0.84, -0.98, -0.88, -0.56]);
    const bendElbow = interpolate(p, [0, 0.3, 0.55, 0.78, 1], [-1.06, -0.58, -0.48, -0.44, -1.06]);

    waistLeanX = 0.05 + lean;
    waistYawY = sweepYaw * 0.45;
    shR = [liftArm, sweepYaw, 0.05];
    elR = [bendElbow, 0, -0.12];
    shL = [-0.54, 0.12, -0.06];
    elL = [-1.08, 0, 0.18];
  } else if (action === 'sitTakeHeadToSelf') {
    // Ibu mengambil potongan kepala ikan dari piring tengah -> menaruh ke piringnya sendiri di depannya
    const p = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const lean = Math.sin(p * Math.PI) * 0.13;
    const liftArm = interpolate(p, [0, 0.35, 0.72, 1], [-0.56, -0.82, -0.64, -0.56]);
    const bendElbow = interpolate(p, [0, 0.35, 0.72, 1], [-1.06, -0.56, -1.12, -1.06]);
    const yawArm = interpolate(p, [0, 0.35, 0.75, 1], [-0.06, 0.06, -0.18, -0.08]);

    waistLeanX = 0.04 + lean;
    shR = [liftArm, yawArm, 0.05];
    elR = [bendElbow, 0, -0.14];
    shL = [-0.54, 0.12, -0.06];
    elL = [-1.08, 0, 0.18];
  } else if (action === 'sitSpeakWarm') {
    const gesture = Math.sin(frame * 0.14) * 0.06;
    waistLeanX = 0.05;
    shR = [-0.62 + gesture, -0.14, 0.05];
    elR = [-1.08 - gesture * 0.6, 0, -0.18];
    shL = [-0.54, 0.12, -0.06];
    elL = [-1.08, 0, 0.18];
  } else if (action === 'sitEatHappy') {
    // Anak menyendok nasi & daging ikan dari piring ke mulut dengan gembira
    const cycle = (Math.sin((frame - actStart) * 0.11) + 1) * 0.5;
    waistLeanX = 0.06 + cycle * 0.04;
    shR = [-0.58 - cycle * 0.42, -0.14, 0.06];
    elR = [-1.04 - cycle * 0.58, 0, -0.24];
    shL = [-0.54, 0.12, -0.06];
    elL = [-1.08, 0, 0.18];
  } else if (action === 'sitPinchAndTasteFish') {
    // Momen klimaks malam: tangan kanan Ibu pelan-pelan mencuil sisa daging tengah -> diangkat ke bibir -> menikmati
    const p = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const shPitch = interpolate(
      p,
      [0, 0.25, 0.56, 0.84, 1],
      [-0.54, -0.82, -1.16, -1.08, -0.62],
    );
    const elBend = interpolate(
      p,
      [0, 0.25, 0.56, 0.84, 1],
      [-1.06, -0.58, -1.58, -1.48, -1.08],
    );
    const armInward = interpolate(
      p,
      [0, 0.25, 0.56, 1],
      [-0.08, 0.02, -0.38, -0.18],
    );
    waistLeanX = interpolate(p, [0, 0.25, 0.6, 1], [0.05, 0.15, 0.04, 0.05]);
    shR = [shPitch, armInward, 0.12];
    elR = [elBend, 0, -0.32];
    shL = [-0.54, 0.12, -0.06];
    elL = [-1.08, 0, 0.2];
  } else if (action === 'standTouchChest') {
    const raise = interpolate(frame, [actStart, actEnd], [0.4, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    waistLeanX = 0.05;
    shR = [-0.46 * raise, -0.28 * raise, 0.18 * raise];
    elR = [-1.52 * raise, 0, 0.64 * raise];
    shL = [-0.08, 0, 0.07];
    elL = [-0.18, 0, 0];
  } else if (action === 'sitStirTea') {
    // Bapak duduk santai mengaduk gelas teh tawar pelan dengan sendok
    const stir = Math.sin(frame * 0.16);
    waistLeanX = 0.05;
    shL = [-0.54, 0.12, -0.06];
    elL = [-1.08, 0, 0.18];
    shR = [-0.62 + stir * 0.04, -0.1 + Math.cos(frame * 0.16) * 0.06, 0.05];
    elR = [-1.08 + stir * 0.06, 0, -0.14];
  } else if (action === 'standCountWallet') {
    // Bapak berdiri di kasir membuka & menghitung lembaran uang di dompet kulit
    const countBob = Math.sin(frame * 0.12) * 0.03;
    waistLeanX = 0.08;
    shR = [-0.58 + countBob, -0.22, 0.12];
    elR = [-1.04, 0, -0.2];
    shL = [-0.58 - countBob, 0.22, -0.12];
    elL = [-1.04, 0, 0.2];
  } else if (action === 'walkHoldHandLeft' || action === 'walkHoldHandRight') {
    // Berjalan berdampingan bergandengan tangan di jalan senja
    const isLeftPartner = action === 'walkHoldHandLeft'; // Berada di sisi kiri, mengulurkan lengan kiri (+X) ke kanan
    if (isLeftPartner) {
      shR = [-strideSin * 0.3 - 0.06, 0, -0.07];
      elR = [-0.2, 0, 0];
      shL = [-0.16, 0, 0.34];
      elL = [-0.18, 0, 0.06];
    } else {
      shL = [strideSin * 0.3 - 0.06, 0, 0.07];
      elL = [-0.2, 0, 0];
      shR = [-0.22, 0, -0.38];
      elR = [-0.22, 0, -0.06];
    }
  } else if (action === 'sitPushPlateForward') {
    // Anak dewasa mendorong piring makanan paling penuh ke depan Bapak di restoran
    const p = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const reach = interpolate(p, [0, 0.65, 1], [0.1, 1.0, 0.45]);
    waistLeanX = 0.04 + reach * 0.16;
    shL = [-0.56 - reach * 0.34, 0.12, -0.05];
    elL = [-1.08 + reach * 0.44, 0, 0.14];
    shR = [-0.56 - reach * 0.34, -0.12, 0.05];
    elR = [-1.08 + reach * 0.44, 0, -0.14];
  } else if (action === 'standDrapeRaincoat') {
    // Bapak membungkuk hangat merapikan jas hujan biru di bahu anaknya
    const pat = Math.sin(frame * 0.18) * 0.05;
    waistLeanX = 0.16;
    shL = [-0.68 + pat, 0.18, -0.08];
    elL = [-0.72, 0, 0.18];
    shR = [-0.68 - pat, -0.18, 0.08];
    elR = [-0.72, 0, -0.18];
  } else if (action === 'rideMopedDriver') {
    // Bapak menyetir motor bebek condong sedikit menahan terpaan hujan
    waistLeanX = 0.13;
    shL = [-0.68, 0.1, -0.05];
    elL = [-0.56, 0, 0.1];
    shR = [-0.68, -0.1, 0.05];
    elR = [-0.56, 0, -0.1];
  } else if (action === 'rideMopedLookBack') {
    // Driver berhenti di IGD lalu pelan-pelan memutar bahu & menoleh ke jok belakang yang kosong
    const turnP = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    waistLeanX = 0.08;
    waistYawY = -0.62 * turnP;
    shL = [-0.62, 0.12, -0.05];
    elL = [-0.58, 0, 0.1];
    shR = [-0.54, -0.14, 0.06];
    elR = [-0.62, 0, -0.12];
  } else if (action === 'standCarryGallon') {
    // Kedua tangan memeluk & mengangkat galon air 19L berat di depan dada dengan ayunan napas pelan
    const heft = Math.sin(frame * 0.11) * 0.035;
    waistLeanX = 0.14 + heft * 0.5;
    shR = [-0.62 + heft, -0.24, 0.16];
    elR = [-0.98, 0, -0.22];
    shL = [-0.62 + heft, 0.24, -0.16];
    elL = [-0.98, 0, 0.22];
  } else if (action === 'rideMopedPassenger') {
    // Anak duduk rapat di boncengan belakang memegang pinggang jaket Bapak
    waistLeanX = 0.11;
    shL = [-0.58, 0.18, -0.08];
    elL = [-0.54, 0, 0.24];
    shR = [-0.58, -0.18, 0.08];
    elR = [-0.54, 0, -0.24];
  } else if (action === 'standShiverWet') {
    // Kedua tangan & bahu Bapak bergetar halus kedinginan saat jaketnya basah kuyup
    const shiver = Math.sin(frame * 1.45) * 0.042;
    const shiverFast = Math.cos(frame * 1.85) * 0.032;
    waistLeanX = 0.07;
    shL = [-0.28 + shiver, 0.1, -0.04 + shiverFast];
    elL = [-0.68 + shiverFast, 0, 0.18];
    shR = [-0.28 - shiver, -0.1, 0.04 - shiverFast];
    elR = [-0.68 - shiverFast, 0, -0.18];
  } else if (action === 'standHideShiverHands') {
    // Bapak cepat-cepat menyembunyikan kedua tangannya yang menggigil ke belakang punggung sambil tersenyum menenangkan
    const hideP = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const remShiver = Math.sin(frame * 1.45) * 0.035 * (1 - hideP * 0.85);
    waistLeanX = 0.06 * (1 - hideP * 0.6);
    shL = [-0.28 + hideP * 0.62 + remShiver, 0.18 * hideP, -0.14 * hideP];
    elL = [-0.68 + hideP * 0.25, 0, -0.38 * hideP];
    shR = [-0.28 + hideP * 0.62 - remShiver, -0.18 * hideP, 0.14 * hideP];
    elR = [-0.68 + hideP * 0.25, 0, 0.38 * hideP];
  } else if (action === 'sitMopedHunched') {
    // Suami duduk diam membungkuk di atas jok motor, tangan tertumpu di pangkuan
    const breath = Math.sin(frame * 0.08) * 0.025;
    waistLeanX = 0.22 + breath;
    shL = [-0.46, 0.18, -0.06];
    elL = [-0.88, 0, 0.26];
    shR = [-0.46, -0.18, 0.06];
    elR = [-0.88, 0, -0.26];
  } else if (action === 'sitMopedWipeFace') {
    // Suami mengusap wajah menahan air mata di atas motor, bahu bergetar pelan
    const sob = Math.sin(frame * 0.24) * 0.035;
    const wipe = Math.sin(frame * 0.14) * 0.08;
    waistLeanX = 0.24 + sob;
    shL = [-1.18 + wipe, 0.28, -0.12];
    elL = [-1.42, 0, 0.34];
    shR = [-1.18 - wipe * 0.6, -0.28, 0.12];
    elR = [-1.42, 0, -0.34];
  } else if (action === 'standCoverMouth') {
    // Istri berdiri lemas menutup mulut dengan tangan kanan, tangan kiri di dada
    const tremble = Math.sin(frame * 0.22) * 0.015;
    waistLeanX = 0.04;
    shR = [-1.16 + tremble, -0.28, 0.18];
    elR = [-1.45, 0, -0.32];
    shL = [-0.54, 0.26, -0.14];
    elL = [-1.12, 0, 0.36];
  } else if (action === 'standHugShoulders') {
    // Istri memeluk hangat pundak suami dari belakang
    const gentle = Math.sin(frame * 0.09) * 0.02;
    waistLeanX = 0.12 + gentle;
    shL = [-0.74, 0.16, -0.08];
    elL = [-0.58, 0, 0.22];
    shR = [-0.74, -0.16, 0.08];
    elR = [-0.58, 0, -0.22];
  } else if (action === 'sitBedStartled') {
    // Pemuda duduk tegang di kasur menarik selimut ke dada saat dengar ketukan tengah malam
    const tense = Math.sin(frame * 0.28) * 0.018;
    waistLeanX = -0.04 + tense;
    shL = [-0.62, 0.24, -0.1];
    elL = [-1.18, 0, 0.34];
    shR = [-0.62, -0.24, 0.1];
    elR = [-1.18, 0, -0.34];
  } else if (action === 'standListenWall') {
    // Menempelkan telinga & telapak tangan ke dinding mendengarkan suara dari sebelah
    waistLeanX = 0.14;
    shL = [-0.95, 0.12, 0.22];
    elL = [-0.88, 0, 0.12];
    shR = [-0.32, -0.14, 0.08];
    elR = [-0.55, 0, -0.14];
  } else if (action === 'standPushDoor') {
    // Mendorong paksa pintu kayu kamar sebelah
    const pushP = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    waistLeanX = 0.18 + pushP * 0.1;
    shR = [-0.95 - pushP * 0.28, -0.12, 0.06];
    elR = [-0.78 + pushP * 0.55, 0, -0.1];
    shL = [-0.65 - pushP * 0.18, 0.12, -0.06];
    elL = [-0.72 + pushP * 0.3, 0, 0.1];
  } else if (action === 'kneelHelpUp') {
    // Berlutut menolong Nenek bangun dengan kedua tangan terulur lembut
    waistLeanX = 0.24;
    shL = [-0.78, 0.14, -0.06];
    elL = [-0.54, 0, 0.18];
    shR = [-0.78, -0.14, 0.06];
    elR = [-0.54, 0, -0.18];
  } else if (action === 'sitFloorWeak') {
    // Nenek terduduk lemah di lantai berusaha meraih meja/tangan
    const tremble = Math.sin(frame * 0.2) * 0.02;
    waistLeanX = 0.22 + tremble;
    shR = [-0.58 + tremble, -0.12, 0.1];
    elR = [-0.68, 0, -0.14];
    shL = [-0.24, 0.08, -0.18];
    elL = [-0.38, 0, 0.08];
  } else if (action === 'sitHoldHandsWarm') {
    // Duduk di tepi kasur menggenggam tangan hangat sambil berbicara pelan
    const gentle = Math.sin(frame * 0.1) * 0.025;
    waistLeanX = 0.08;
    shL = [-0.56 + gentle, 0.16, -0.05];
    elL = [-0.88, 0, 0.22];
    shR = [-0.56 - gentle, -0.16, 0.05];
    elR = [-0.88, 0, -0.22];
  } else if (action === 'sitKnockWallLeft' || action === 'sitKnockWallRight') {
    // Mengetuk dinding pelan dengan kepalan tangan (irama lembut 2-3 kali)
    const isLeftArm = action === 'sitKnockWallLeft';
    const tapWindow = frame >= actStart && frame <= actEnd;
    const tapWave = tapWindow ? Math.max(0, Math.sin((frame - actStart) * 0.34)) : 0;
    if (isLeftArm) {
      shL = [-1.05 - tapWave * 0.16, 0.15, 0.42];
      elL = [-0.95 + tapWave * 0.22, 0, 0.12];
      shR = [-0.35, -0.15, 0.06];
      elR = [-0.78, 0, -0.18];
    } else {
      shR = [-1.05 - tapWave * 0.16, -0.15, -0.42];
      elR = [-0.95 + tapWave * 0.22, 0, -0.12];
      shL = [-0.35, 0.15, -0.06];
      elL = [-0.78, 0, 0.18];
    }
  } else if (action === 'sitOfferPhone') {
    // Kakek duduk menyodorkan HP tuanya pelan sambil bertanya dengan segan
    const askBob = Math.sin(frame * 0.1) * 0.03;
    waistLeanX = 0.12;
    shR = [-0.66 + askBob, -0.18, 0.12];
    elR = [-0.96, 0, -0.18];
    shL = [-0.58 - askBob, 0.18, -0.08];
    elL = [-0.94, 0, 0.18];
  } else if (action === 'sitPointImpatient') {
    // Cucu menunjuk cepat-cepat ke layar HP Kakek dengan kurang sabar
    const tap = Math.sin(frame * 0.36) * 0.06;
    waistLeanX = 0.08;
    shL = [-0.72 + tap, 0.22, 0.24];
    elL = [-0.84 - tap * 0.8, 0, 0.14];
    shR = [-0.32, -0.14, 0.05];
    elR = [-0.78, 0, -0.16];
  } else if (action === 'sitSighLeanBack') {
    // Cucu menghela napas kesal lalu menyandarkan punggung menjauh
    const p = interpolate(frame, [actStart, actEnd], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    waistLeanX = 0.08 - p * 0.18;
    shL = [-0.42 + p * 0.16, 0.18, -0.08];
    elL = [-0.88 + p * 0.22, 0, 0.28];
    shR = [-0.42 + p * 0.16, -0.18, 0.08];
    elR = [-0.88 + p * 0.22, 0, -0.28];
  } else if (action === 'sitCryHoldPhone') {
    // Cucu menangis tertahan memeluk HP tua Kakek di dadanya
    const sob = Math.sin(frame * 0.24) * 0.03;
    waistLeanX = 0.2 + sob;
    shR = [-0.76 + sob, -0.26, 0.18];
    elR = [-1.28, 0, -0.34];
    shL = [-0.76 - sob * 0.5, 0.26, -0.18];
    elL = [-1.28, 0, 0.34];
  } else if (action === 'sitRestHeadOnBed') {
    // Cucu membungkuk dalam menggenggam tangan Kakek di tepi ranjang rumah sakit
    const gentle = Math.sin(frame * 0.09) * 0.02;
    waistLeanX = 0.34 + gentle;
    shL = [-0.86, 0.15, -0.06];
    elL = [-0.62, 0, 0.2];
    shR = [-0.86, -0.15, 0.06];
    elR = [-0.62, 0, -0.2];
  } else if (action === 'standOfferTissue') {
    // Bapak tua membungkuk sopan menyodorkan 2 bungkus tisu dengan tangan kanan
    const polite = Math.sin(frame * 0.1) * 0.03;
    waistLeanX = 0.16 + polite * 0.4;
    shR = [-0.78 + polite, -0.14, 0.08];
    elR = [-0.82, 0, -0.16];
    shL = [-0.48, 0.18, -0.1];
    elL = [-1.05, 0, 0.28];
  } else if (action === 'sitDismissWave') {
    // Pengendara mobil melambaikan tangan kiri menolak tanpa menoleh
    const wave = Math.sin(frame * 0.34) * 0.18;
    waistLeanX = -0.02;
    shL = [-0.76, 0.24, 0.18 + wave];
    elL = [-1.08, 0, 0.12 + wave * 0.6];
    shR = [-0.62, -0.12, 0.06];
    elR = [-0.68, 0, -0.14];
  } else if (action === 'sitPetCatStep') {
    // Bapak duduk di undakan toko mengelus lembut kepala kucing jalanan di samping kanannya
    const pet = Math.sin(frame * 0.15) * 0.08;
    waistLeanX = 0.22;
    shR = [-0.68 + pet, -0.22, -0.18];
    elR = [-0.52 - pet * 0.5, 0, -0.1];
    shL = [-0.46, 0.16, -0.06];
    elL = [-0.88, 0, 0.2];
  } else if (action === 'sitDriveGripWheel') {
    // Pengendara memegang setir mobil dengan kedua tangan, terdiam merenung
    waistLeanX = 0.06;
    shL = [-0.72, 0.14, -0.06];
    elL = [-0.62, 0, 0.16];
    shR = [-0.72, -0.14, 0.06];
    elR = [-0.62, 0, -0.16];
  }

  // V6 Secondary Motion Overlay: walk counter-twist, mood posture nuance, breathing shoulder lift, speech emphasis
  if (strideEnvelope > 0.01) {
    waistYawY += strideSin * 0.085;
    waistLeanX += 0.045 * strideEnvelope;
  } else {
    waistYawY += Math.sin(frame * 0.028 + blinkOffset * 0.7) * 0.016 * lifeMult;
  }
  if (activeMood === 'moved' || teary) {
    waistLeanX += 0.026 + Math.max(0, breathWave) * 0.014;
  } else if (activeMood === 'happy' || activeMood === 'warmSmile') {
    waistLeanX -= 0.012;
  }

  // Napas halus mengangkat bahu & sedikit membuka lengan saat idle/berbicara
  const shBreathOffset = breathWave * 0.018 * lifeMult;
  shL = [shL[0] - shBreathOffset, shL[1], shL[2] + shBreathOffset * 0.5];
  shR = [shR[0] - shBreathOffset, shR[1], shR[2] - shBreathOffset * 0.5];

  // Gestur tangan halus saat berbicara (khusus aksi idle/sitIdle/sitSpeakWarm tanpa membawa nampan/properti)
  const canAddSpeakGesture =
    isSpeaking &&
    propHeld === 'none' &&
    (action === 'idle' || action === 'sitIdle' || action === 'sitSpeakWarm');
  if (canAddSpeakGesture) {
    const g1 = Math.sin(frame * 0.24 + blinkOffset) * 0.075;
    const g2 = Math.cos(frame * 0.15 + blinkOffset * 0.5) * 0.045;
    shR = [shR[0] - 0.14 + g1, shR[1] - 0.05, shR[2] + 0.03];
    elR = [elR[0] - 0.18 - g1 * 0.65, elR[1], elR[2] - 0.06];
    shL = [shL[0] - 0.06 + g2, shL[1] + 0.04, shL[2] - 0.02];
    elL = [elL[0] - 0.08 - g2 * 0.5, elL[1], elL[2] + 0.04];
  }

  // Visibilitas prop di tangan kanan
  const isPropVisible =
    propHeld !== 'none' &&
    (hidePropAfterFrame === undefined || frame < hidePropAfterFrame) &&
    (showPropFromFrame === undefined || frame >= showPropFromFrame);

  // 4. Head, Smooth Blink, Eye Saccades & Facial Expressions V6
  const blinkCycle = (frame + blinkOffset) % 98;
  const blinkPhase =
    blinkCycle >= 90 && blinkCycle <= 96
      ? Math.sin(((blinkCycle - 90) / 6) * Math.PI)
      : 0;
  const forcedEyesClosed =
    eyesClosedFrames !== undefined &&
    frame >= eyesClosedFrames[0] &&
    frame <= eyesClosedFrames[1];
  const blinkAmount = forcedEyesClosed ? 1 : blinkPhase;
  const isBlinking = blinkAmount > 0.72;

  // Eye saccades organik (lirikan mikro alami tiap ~2.5 detik agar tatapan tidak kaku seperti patung)
  const saccadeBucket = Math.floor((frame + blinkOffset * 5) / 76);
  const saccadeSeedX = Math.sin(saccadeBucket * 12.9898 + blinkOffset) * 43758.5453;
  const saccadeSeedY = Math.sin(saccadeBucket * 78.233 + blinkOffset) * 24634.6345;
  const saccadeFracX = (saccadeSeedX - Math.floor(saccadeSeedX)) * 2 - 1;
  const saccadeFracY = (saccadeSeedY - Math.floor(saccadeSeedY)) * 2 - 1;
  const saccadeLocal = (frame + blinkOffset * 5) % 76;
  const saccadeBlend = interpolate(saccadeLocal, [0, 5, 68, 76], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeEyeLookX =
    eyeLookX + (isGhostRole ? 0 : saccadeFracX * 0.16 * saccadeBlend);
  const activeEyeLookY =
    eyeLookY + (isGhostRole ? 0 : saccadeFracY * 0.09 * saccadeBlend);

  // Micro-motion kepala alami + anggukan bicara multi-frekuensi
  const microHeadPitch =
    Math.sin(frame * 0.048 + blinkOffset * 0.5) * 0.017 * lifeMult;
  const microHeadYaw =
    Math.sin(frame * 0.029 + blinkOffset * 1.1) * 0.026 * lifeMult;
  const microHeadRoll =
    Math.sin(frame * 0.035 + blinkOffset * 0.8) * 0.016 * lifeMult;

  const speakEnergy = isSpeaking
    ? Math.min(
        1,
        0.52 * Math.abs(Math.sin(frame * 0.56 + 0.3)) +
          0.32 * Math.abs(Math.sin(frame * 0.89 + 1.1)) +
          0.16 * Math.abs(Math.cos(frame * 0.31)),
      )
    : 0;
  const speakNod = isSpeaking
    ? Math.sin(frame * 0.38) * 0.026 + Math.sin(frame * 0.19) * 0.018
    : 0;
  const speakRoll = isSpeaking ? Math.sin(frame * 0.21 + 0.7) * 0.024 : 0;
  const mouthOpen = isSpeaking ? 0.16 + 0.84 * speakEnergy : 0;

  const browTilt =
    activeMood === 'moved' || activeMood === 'thoughtful'
      ? -0.17
      : activeMood === 'surprised'
        ? -0.08
        : activeMood === 'warmSmile' || activeMood === 'happy' || activeMood === 'peacefulSavor'
          ? -0.05
          : 0;

  const browLift =
    (activeMood === 'surprised'
      ? 0.022
      : activeMood === 'warmSmile' || activeMood === 'happy'
        ? 0.01
        : 0) + (isSpeaking ? speakEnergy * 0.0065 : 0);

  const shadowScale = 1 - Math.abs(strideCos) * 0.1 * strideEnvelope;

  return (
    <group position={curPos} rotation={[0, curRotY, 0]} scale={scale}>
      {/* Bayangan kontak lantai lembut (Contact Shadow V6) */}
      {posture !== 'rideMoped' ? (
        <mesh
          position={[pelvisShiftX, 0.008, posture === 'sitChair' ? 0.12 : 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[shadowScale, shadowScale * (posture === 'sitChair' ? 1.25 : 1), 1]}
        >
          <planeGeometry args={[0.56, 0.46]} />
          <meshBasicMaterial
            map={contactShadowTex}
            transparent
            opacity={0.8}
            depthWrite={false}
          />
        </mesh>
      ) : null}

      {/* ROOT PELVIS (dengan idle weight-shift & walk hip-twist) */}
      <group
        position={[pelvisShiftX, pelvisY, 0]}
        rotation={[0, pelvisYawY, pelvisRollZ]}
      >
        {/* Pinggul / Celana atas / Rok atas */}
        <ToonMeshV4
          geometry={<cylinderGeometry args={[0.148, 0.162, 0.14, 18]} />}
          color={palette.bottom}
          map={bottomFabricTex}
          scale={[1.04, 1, 0.8]}
        />

        {/* Keliman tunik/rok A-line halus untuk tokoh wanita (transisi pinggang -> kulot/rok feminin & tetap rapi saat duduk) */}
        {isFemale ? (
          <group position={[0, -0.015, 0]} scale={[1.03, 1, 0.86]}>
            <mesh geometry={femaleTunicHemGeom} castShadow receiveShadow>
              <meshToonMaterial
                color={topFabricTex ? '#FFFFFF' : palette.top}
                map={topFabricTex}
                gradientMap={gradientMap}
              />
            </mesh>
            <mesh geometry={femaleTunicHemGeom} scale={[1.044, 1.022, 1.05]}>
              <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
            </mesh>
          </group>
        ) : null}

        {/* === KAKI KIRI (+X) === */}
        <group position={[0.095, -0.02, 0]} rotation={[thighLRotX, 0, thighLRotZ]}>
          {palette.isShortPants ? (
            <>
              {/* Celana pendek anak */}
              <ToonMeshV4
                geometry={<cylinderGeometry args={[0.078, 0.072, 0.2, 14]} />}
                color={palette.bottom}
                position={[0, -0.1, 0]}
              />
              {/* Paha bawah kulit */}
              <ToonMeshV4
                geometry={<cylinderGeometry args={[0.064, 0.058, 0.16, 14]} />}
                color={palette.skin}
                position={[0, -0.27, 0]}
              />
            </>
          ) : (
            <ToonMeshV4
              geometry={<capsuleGeometry args={[0.072, 0.22, 8, 16]} />}
              color={palette.bottom}
              position={[0, -0.175, 0]}
            />
          )}
          {/* Sendi Lutut Kiri (halus tanpa garis potong!) */}
          <group position={[0, -0.35, 0]} rotation={[kneeLRotX, 0, 0]}>
            <mesh>
              <sphereGeometry args={[0.062, 12, 10]} />
              <meshToonMaterial
                color={palette.isShortPants ? palette.skin : palette.bottom}
                gradientMap={gradientMap}
              />
            </mesh>
            {/* Betis Kiri Kapsul Mulus */}
            <ToonMeshV4
              geometry={<capsuleGeometry args={[0.056, 0.24, 8, 14]} />}
              color={palette.isShortPants ? palette.skin : palette.bottom}
              position={[0, -0.17, 0]}
            />
            {/* Pergelangan & Sepatu/Sandal Kiri Membulat V6.5 */}
            <group position={[0, -0.34, 0]} rotation={[ankleLRotX, 0, 0]}>
              <ToonMeshV4
                geometry={<capsuleGeometry args={[0.044, 0.088, 8, 14]} />}
                color={palette.shoe}
                position={[0, -0.028, 0.036]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.08, 1, 0.78]}
                outlineScale={1.065}
              />
              <mesh
                position={[0, -0.056, 0.036]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.12, 1.02, 0.32]}
              >
                <capsuleGeometry args={[0.044, 0.088, 6, 12]} />
                <meshToonMaterial color="#E8DEC8" gradientMap={gradientMap} />
              </mesh>
            </group>
          </group>
        </group>

        {/* === KAKI KANAN (-X) === */}
        <group position={[-0.095, -0.02, 0]} rotation={[thighRRotX, 0, thighRRotZ]}>
          {palette.isShortPants ? (
            <>
              <ToonMeshV4
                geometry={<cylinderGeometry args={[0.078, 0.072, 0.2, 14]} />}
                color={palette.bottom}
                position={[0, -0.1, 0]}
              />
              <ToonMeshV4
                geometry={<cylinderGeometry args={[0.064, 0.058, 0.16, 14]} />}
                color={palette.skin}
                position={[0, -0.27, 0]}
              />
            </>
          ) : (
            <ToonMeshV4
              geometry={<capsuleGeometry args={[0.072, 0.22, 8, 16]} />}
              color={palette.bottom}
              position={[0, -0.175, 0]}
            />
          )}
          {/* Sendi Lutut Kanan (halus tanpa garis potong!) */}
          <group position={[0, -0.35, 0]} rotation={[kneeRRotX, 0, 0]}>
            <mesh>
              <sphereGeometry args={[0.062, 12, 10]} />
              <meshToonMaterial
                color={palette.isShortPants ? palette.skin : palette.bottom}
                gradientMap={gradientMap}
              />
            </mesh>
            {/* Betis Kanan Kapsul Mulus */}
            <ToonMeshV4
              geometry={<capsuleGeometry args={[0.056, 0.24, 8, 14]} />}
              color={palette.isShortPants ? palette.skin : palette.bottom}
              position={[0, -0.17, 0]}
            />
            {/* Pergelangan & Sepatu/Sandal Kanan Membulat V6.5 */}
            <group position={[0, -0.34, 0]} rotation={[ankleRRotX, 0, 0]}>
              <ToonMeshV4
                geometry={<capsuleGeometry args={[0.044, 0.088, 8, 14]} />}
                color={palette.shoe}
                position={[0, -0.028, 0.036]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.08, 1, 0.78]}
                outlineScale={1.065}
              />
              <mesh
                position={[0, -0.056, 0.036]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.12, 1.02, 0.32]}
              >
                <capsuleGeometry args={[0.044, 0.088, 6, 12]} />
                <meshToonMaterial color="#E8DEC8" gradientMap={gradientMap} />
              </mesh>
            </group>
          </group>
        </group>

        {/* === TORSO & UPPER BODY V6 (Unified Sculpted Torso — 0% seam/ring artifact!) === */}
        <group
          position={[0, 0.04 + breath, 0]}
          rotation={[waistLeanX, waistYawY, waistRollZ]}
        >
          {/* Satu mesh LatheGeometry mulus dari pinggang hingga kubah bahu & pangkal leher */}
          <group scale={[1.09, 1, 0.84]}>
            <mesh geometry={sculptedTorsoGeom} castShadow receiveShadow>
              <meshToonMaterial
                color={topFabricTex ? '#FFFFFF' : palette.top}
                map={topFabricTex}
                gradientMap={gradientMap}
              />
            </mesh>
            <mesh geometry={sculptedTorsoGeom} scale={[1.044, 1.022, 1.052]}>
              <meshBasicMaterial color={OUTLINE_WARM} side={THREE.BackSide} />
            </mesh>
          </group>

          {/* Ikat Pinggang + Kepala Sabuk untuk Celana Dewasa (radius bersih di luar torso & pelvis) */}
          {showWaistBelt ? (
            <group position={[0, 0.022, 0]}>
              <mesh scale={[1.105, 1, 0.875]}>
                <cylinderGeometry args={[0.166, 0.166, 0.036, 24]} />
                <meshToonMaterial color="#231D19" gradientMap={gradientMap} />
              </mesh>
              <mesh position={[0, 0, 0.15]}>
                <boxGeometry args={[0.044, 0.034, 0.012]} />
                <meshBasicMaterial color="#C8A86B" />
              </mesh>
            </group>
          ) : null}

          {/* Detail Kostum Per Peran */}
          {effectiveHasHijab ? (
            /* Juntai kerudung Syar'i atau Pashmina Modern menutup bahu & dada atas secara halus */
            <HijabTorsoDrape3D
              variant={hairStyle === 'hijabPashmina' ? 'hijabPashmina' : 'hijabSyari'}
              color={effectiveHijabColor}
              accentColor={effectiveHijabInnerColor}
            />
          ) : role === 'anakJasHujanBiru' ? (
            /* Jubah Ponco Jas Hujan Biru Lebar (menutupi baju & tas dari hujan!) */
            <>
              <ToonMeshV4
                geometry={<cylinderGeometry args={[0.185, 0.275, 0.48, 22]} />}
                color="#2E82D1"
                position={[0, 0.16, -0.01]}
                scale={[1.12, 1, 0.96]}
                outlineScale={1.04}
              />
              {/* Strip reflektif putih tipis di dada jas hujan */}
              <mesh position={[0, 0.23, 0.175]}>
                <boxGeometry args={[0.24, 0.022, 0.01]} />
                <meshBasicMaterial color="#DDF0FF" />
              </mesh>
            </>
          ) : role === 'anakSeragamSD' ? (
            /* Seragam SD Putih-Merah bersih & kering (dasi merah + emblem saku) */
            <>
              <mesh position={[0, 0.415, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.075, 0.016, 10, 18]} />
                <meshToonMaterial color="#FFFFFF" gradientMap={gradientMap} />
              </mesh>
              <mesh position={[0, 0.28, 0.145]}>
                <boxGeometry args={[0.042, 0.2, 0.012]} />
                <meshToonMaterial color="#A82424" gradientMap={gradientMap} />
              </mesh>
              <mesh position={[-0.085, 0.28, 0.138]}>
                <boxGeometry args={[0.048, 0.052, 0.01]} />
                <meshToonMaterial color="#C83432" gradientMap={gradientMap} />
              </mesh>
            </>
          ) : role === 'anakKecil' ? (
            /* Garis dada ceria & kerah bulat kaos anak */
            <>
              <mesh position={[0, 0.25, 0.005]} scale={[1.09, 1, 0.82]}>
                <cylinderGeometry args={[0.171, 0.165, 0.055, 20]} />
                <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
              </mesh>
              <mesh position={[0, 0.415, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.075, 0.016, 10, 18]} />
                <meshToonMaterial color="#F5ECDD" gradientMap={gradientMap} />
              </mesh>
            </>
          ) : isFemale && role !== 'penumpangPucat' ? (
            /* Kerah Peter-Pan duduk rapi di garis bahu + 2 kancing mutiara halus untuk wanita non-hijab */
            <>
              <mesh position={[0, 0.422, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.074, 0.015, 10, 22]} />
                <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
              </mesh>
              {/* Daun kerah membulat rapi menyatu dengan pangkal leher */}
              <mesh position={[-0.048, 0.408, 0.092]} rotation={[0.56, -0.24, 0.32]} scale={[1.38, 0.56, 0.38]}>
                <sphereGeometry args={[0.036, 16, 12]} />
                <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
              </mesh>
              <mesh position={[0.048, 0.408, 0.092]} rotation={[0.56, 0.24, -0.32]} scale={[1.38, 0.56, 0.38]}>
                <sphereGeometry args={[0.036, 16, 12]} />
                <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
              </mesh>
              {/* 2 kancing mutiara manis di bagian atas blus/piyama */}
              {[
                [0.342, 0.132],
                [0.272, 0.134],
              ].map(([by, bz], idx) => (
                <mesh key={idx} position={[0, by, bz]}>
                  <sphereGeometry args={[0.0085, 10, 8]} />
                  <meshBasicMaterial color={palette.topAccent} />
                </mesh>
              ))}
            </>
          ) : (
            /* Kerah lipat, saku dada, kancing kemeja, & lanyard ID kantor */
            <>
              <mesh position={[0, 0.41, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.078, 0.018, 10, 18]} />
                <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
              </mesh>
              {isCollaredShirt ? (
                <>
                  {/* Sayap Kerah Lipat Kemeja Kiri & Kanan (duduk rapi & jelas di kurva bahu V6) */}
                  <mesh position={[-0.056, 0.422, 0.088]} rotation={[0.52, -0.22, 0.34]}>
                    <boxGeometry args={[0.064, 0.032, 0.018]} />
                    <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
                  </mesh>
                  <mesh position={[0.056, 0.422, 0.088]} rotation={[0.52, 0.22, -0.34]}>
                    <boxGeometry args={[0.064, 0.032, 0.018]} />
                    <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
                  </mesh>
                  {/* Plaket & 3 Kancing Kemeja Halus (mengikuti kontur dada sculpted V6) */}
                  <mesh position={[0, 0.21, 0.148]} rotation={[-0.035, 0, 0]}>
                    <boxGeometry args={[0.024, 0.31, 0.01]} />
                    <meshToonMaterial color={palette.top} gradientMap={gradientMap} />
                  </mesh>
                  {[
                    [0.31, 0.155],
                    [0.215, 0.152],
                    [0.12, 0.146],
                  ].map(([by, bz], idx) => (
                    <mesh key={idx} position={[0, by, bz]}>
                      <sphereGeometry args={[0.0085, 8, 8]} />
                      <meshBasicMaterial color={palette.topAccent} />
                    </mesh>
                  ))}
                  {/* Saku Dada Kiri (bersih di luar kontur dada sculpted V6) */}
                  <mesh position={[0.095, 0.275, 0.142]} rotation={[0, 0.28, 0]}>
                    <boxGeometry args={[0.052, 0.06, 0.01]} />
                    <meshToonMaterial color={palette.hijabInner} gradientMap={gradientMap} />
                  </mesh>
                  {/* Tali Lanyard Bentuk-V dari Kerah & Kartu ID Kantor untuk Arif */}
                  {role === 'karyawanArif' ? (
                    <group position={[0, 0.29, 0.146]} rotation={[-0.05, 0, 0]}>
                      <mesh position={[-0.028, 0.04, 0]} rotation={[0, 0, 0.24]}>
                        <boxGeometry args={[0.013, 0.165, 0.007]} />
                        <meshBasicMaterial color="#1E3A5F" />
                      </mesh>
                      <mesh position={[0.028, 0.04, 0]} rotation={[0, 0, -0.24]}>
                        <boxGeometry args={[0.013, 0.165, 0.007]} />
                        <meshBasicMaterial color="#1E3A5F" />
                      </mesh>
                      <mesh position={[0, -0.062, 0.008]}>
                        <boxGeometry args={[0.054, 0.072, 0.01]} />
                        <meshBasicMaterial color="#FFFFFF" />
                      </mesh>
                      <mesh position={[0, -0.044, 0.014]}>
                        <boxGeometry args={[0.044, 0.014, 0.004]} />
                        <meshBasicMaterial color="#2D6AA8" />
                      </mesh>
                    </group>
                  ) : null}
                </>
              ) : role !== 'penumpangPucat' &&
                role !== 'tamuHajatanPucat' &&
                role !== 'bocahSandikala' ? (
                /* Henley/ritsleting halus proporsional — bebas garis kontras kasar di dada! */
                role === 'bapakJaketTipis' ||
                role === 'bapakBasahKuyup' ||
                role === 'driverOjol' ||
                role === 'mbahKakungJawa' ||
                role === 'mbahAngkringanBlangkon' ||
                role === 'satpamRS' ||
                role === 'temanKafeA' ||
                role === 'temanKafeB' ? (
                  <mesh position={[0, 0.21, 0.148]} rotation={[-0.04, 0, 0]}>
                    <boxGeometry args={[0.018, 0.31, 0.008]} />
                    <meshToonMaterial
                      color={
                        role === 'bapakJaketTipis' ||
                        role === 'bapakBasahKuyup' ||
                        role === 'driverOjol'
                          ? '#1C2026'
                          : role === 'mbahKakungJawa' || role === 'mbahAngkringanBlangkon'
                            ? '#3B2D20'
                            : role === 'satpamRS' || role === 'temanKafeB'
                              ? '#2B3833'
                              : '#B6A382'
                      }
                      gradientMap={gradientMap}
                    />
                  </mesh>
                ) : (
                  /* Henley kasual bersih untuk anakDewasa / pria santai: plaket atas halus + 2 kancing rapi */
                  <>
                    <mesh position={[0, 0.325, 0.146]} rotation={[-0.08, 0, 0]}>
                      <boxGeometry args={[0.02, 0.115, 0.007]} />
                      <meshToonMaterial color={palette.hijabInner} gradientMap={gradientMap} />
                    </mesh>
                    {[
                      [0.352, 0.151],
                      [0.296, 0.153],
                    ].map(([by, bz], idx) => (
                      <mesh key={idx} position={[0, by, bz]}>
                        <sphereGeometry args={[0.0072, 8, 8]} />
                        <meshBasicMaterial color={palette.topAccent} />
                      </mesh>
                    ))}
                  </>
                )
              ) : null}
            </>
          )}

          {/* Tas Ransel Sekolah di Punggung Anak */}
          {wearBackpack ? (
            <group position={[0, 0.22, -0.175]}>
              <ToonMeshV4
                geometry={<boxGeometry args={[0.25, 0.3, 0.12]} />}
                color="#2C3E56"
                outlineScale={1.05}
              />
              <mesh position={[0, -0.05, -0.065]}>
                <boxGeometry args={[0.19, 0.13, 0.03]} />
                <meshToonMaterial color="#3B5373" gradientMap={gradientMap} />
              </mesh>
            </group>
          ) : null}

          {/* Tetesan Air Hujan Jatuh Nyata dari Ujung Jaket Bapak yang Basah Kuyup */}
          {drippingWet ? (
            <group>
              {[0, 1, 2, 3, 4, 5].map((d) => {
                const dp = (frame * 0.048 + d * 0.17) % 1;
                const dx = -0.17 + d * 0.068;
                const dz = d % 2 === 0 ? 0.12 : -0.08;
                const dy = 0.02 - dp * 0.78;
                return (
                  <mesh
                    key={d}
                    position={[dx, dy, dz]}
                    scale={[0.8, 1.45, 0.8]}
                  >
                    <sphereGeometry args={[0.014, 8, 8]} />
                    <meshBasicMaterial
                      color="#BFE6FF"
                      transparent
                      opacity={(1 - dp * 0.65) * 0.85}
                    />
                  </mesh>
                );
              })}
            </group>
          ) : null}

          {/* === LENGAN KIRI (+X) V6.5 — Kapsul Mulus Tanpa Garis Potong Bahu === */}
          <group position={[shoulderX, shoulderY, 0]} rotation={shL}>
            {palette.shortSleeve ? (
              <>
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[upperArmRadius, 0.075, 10, 16]} />}
                  color={palette.top}
                  map={armFabricTex}
                  position={[0, -0.045, 0]}
                  outlineScale={1.06}
                />
                {/* Keliman lipatan ujung lengan pendek */}
                <mesh position={[0, -0.105, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[upperArmRadius * 0.96, 0.007, 8, 16]} />
                  <meshToonMaterial color={palette.top} map={armFabricTex} gradientMap={gradientMap} />
                </mesh>
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[forearmRadius, 0.09, 8, 14]} />}
                  color={palette.skin}
                  position={[0, -0.168, 0]}
                  outlineScale={1.06}
                />
              </>
            ) : (
              <>
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[upperArmRadius, 0.165, 10, 16]} />}
                  color={palette.top}
                  map={armFabricTex}
                  position={[0, -0.105, 0]}
                  outlineScale={1.055}
                />
                {!hasFullLongSleeve ? (
                  <mesh position={[0, -0.215, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[upperArmRadius * 0.92, 0.0085, 8, 16]} />
                    <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
                  </mesh>
                ) : null}
              </>
            )}
            {/* Sendi Siku & Lengan Bawah Kiri Kapsul Mulus (bebas lekukan tajam!) */}
            <group position={[0, -0.23, 0]} rotation={elL}>
              <mesh>
                <sphereGeometry args={[forearmRadius * 1.04, 12, 10]} />
                <meshToonMaterial
                  color={hasFullLongSleeve ? '#FFFFFF' : palette.skin}
                  map={hasFullLongSleeve ? armFabricTex : undefined}
                  gradientMap={gradientMap}
                />
              </mesh>
              <ToonMeshV4
                geometry={<capsuleGeometry args={[forearmRadius, 0.155, 8, 14]} />}
                color={hasFullLongSleeve ? palette.top : palette.skin}
                map={hasFullLongSleeve ? armFabricTex : undefined}
                position={[0, -0.1, 0]}
                outlineScale={1.055}
              />
              {hasFullLongSleeve ? (
                <mesh position={[0, -0.198, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[forearmRadius * 0.98, 0.007, 8, 14]} />
                  <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
                </mesh>
              ) : null}
              {/* Telapak Tangan Kiri Sculpted V6 */}
              <group position={[0, -0.222, 0]} scale={isFemale ? [0.9, 0.92, 0.9] : [1, 1, 1]}>
                <ToonMeshV4
                  geometry={<sphereGeometry args={[0.042, 14, 12]} />}
                  color={palette.skin}
                  scale={[0.84, 1.08, 0.88]}
                />
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[0.027, 0.025, 6, 10]} />}
                  color={palette.skin}
                  position={[0, -0.026, 0.012]}
                  rotation={[0.22, 0, 0]}
                  scale={[0.92, 0.88, 0.65]}
                  outlineScale={1.06}
                />
                <mesh position={[-0.034, 0.004, 0.024]} rotation={[0.22, 0, 0.48]} scale={[0.82, 1.28, 0.88]}>
                  <sphereGeometry args={[0.016, 10, 8]} />
                  <meshToonMaterial color={palette.skin} gradientMap={gradientMap} />
                </mesh>
              </group>
            </group>
          </group>

          {/* === LENGAN KANAN (-X) V6.5 — Kapsul Mulus Tanpa Garis Potong Bahu === */}
          <group position={[-shoulderX, shoulderY, 0]} rotation={shR}>
            {palette.shortSleeve ? (
              <>
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[upperArmRadius, 0.075, 10, 16]} />}
                  color={palette.top}
                  map={armFabricTex}
                  position={[0, -0.045, 0]}
                  outlineScale={1.06}
                />
                <mesh position={[0, -0.105, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[upperArmRadius * 0.96, 0.007, 8, 16]} />
                  <meshToonMaterial color={palette.top} map={armFabricTex} gradientMap={gradientMap} />
                </mesh>
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[forearmRadius, 0.09, 8, 14]} />}
                  color={palette.skin}
                  position={[0, -0.168, 0]}
                  outlineScale={1.06}
                />
              </>
            ) : (
              <>
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[upperArmRadius, 0.165, 10, 16]} />}
                  color={palette.top}
                  map={armFabricTex}
                  position={[0, -0.105, 0]}
                  outlineScale={1.055}
                />
                {!hasFullLongSleeve ? (
                  <mesh position={[0, -0.215, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[upperArmRadius * 0.92, 0.0085, 8, 16]} />
                    <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
                  </mesh>
                ) : null}
              </>
            )}
            {/* Sendi Siku & Lengan Bawah Kanan Kapsul Mulus (bebas lekukan tajam!) */}
            <group position={[0, -0.23, 0]} rotation={elR}>
              <mesh>
                <sphereGeometry args={[forearmRadius * 1.04, 12, 10]} />
                <meshToonMaterial
                  color={hasFullLongSleeve ? '#FFFFFF' : palette.skin}
                  map={hasFullLongSleeve ? armFabricTex : undefined}
                  gradientMap={gradientMap}
                />
              </mesh>
              <ToonMeshV4
                geometry={<capsuleGeometry args={[forearmRadius, 0.155, 8, 14]} />}
                color={hasFullLongSleeve ? palette.top : palette.skin}
                map={hasFullLongSleeve ? armFabricTex : undefined}
                position={[0, -0.1, 0]}
                outlineScale={1.055}
              />
              {hasFullLongSleeve ? (
                <mesh position={[0, -0.198, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[forearmRadius * 0.98, 0.007, 8, 14]} />
                  <meshToonMaterial color={palette.topAccent} gradientMap={gradientMap} />
                </mesh>
              ) : null}
              {/* Telapak Tangan Kanan Sculpted V6 + PROP SOCKET */}
              <group position={[0, -0.222, 0]} scale={isFemale ? [0.9, 0.92, 0.9] : [1, 1, 1]}>
                <ToonMeshV4
                  geometry={<sphereGeometry args={[0.042, 14, 12]} />}
                  color={palette.skin}
                  scale={[0.84, 1.08, 0.88]}
                />
                <ToonMeshV4
                  geometry={<capsuleGeometry args={[0.027, 0.025, 6, 10]} />}
                  color={palette.skin}
                  position={[0, -0.026, 0.012]}
                  rotation={[0.22, 0, 0]}
                  scale={[0.92, 0.88, 0.65]}
                  outlineScale={1.06}
                />
                <mesh position={[0.034, 0.004, 0.024]} rotation={[0.22, 0, -0.48]} scale={[0.82, 1.28, 0.88]}>
                  <sphereGeometry args={[0.016, 10, 8]} />
                  <meshToonMaterial color={palette.skin} gradientMap={gradientMap} />
                </mesh>
                {isPropVisible ? (
                  <HandPropSocketV4 prop={propHeld} frame={frame} />
                ) : null}
              </group>
            </group>
          </group>

          {/* === LEHER & KEPALA EKSPRESIF V6.5 === */}
          <group position={[0, 0.43, 0]}>
            {/* Leher */}
            <ToonMeshV4
              geometry={<cylinderGeometry args={[isFemale ? 0.048 : 0.054, isFemale ? 0.056 : 0.062, 0.1, 16]} />}
              color={effectiveHasHijab ? effectiveHijabColor : palette.skin}
              position={[0, 0.04, 0]}
            />

            {/* Kepala (dengan micro-life organik & anggukan bicara ekspresif) */}
            <group
              position={[0, 0.22, 0]}
              rotation={[
                headPitch + speakNod + microHeadPitch,
                headYaw + microHeadYaw,
                headRoll + speakRoll + microHeadRoll,
              ]}
            >
              {/* Bentuk wajah oval lembut (sedikit lebih tirus lembut untuk wanita) */}
              <ToonMeshV4
                geometry={<sphereGeometry args={[0.195, 28, 22]} />}
                color={palette.skin}
                scale={isFemale ? [0.93, 1.02, 0.92] : [0.96, 1.03, 0.94]}
                outlineScale={1.046}
              />

              {/* Hidung kecil 3D Toon (sedikit lebih mungil untuk wanita) */}
              <mesh
                position={[0, -0.014, isFemale ? 0.18 : 0.184]}
                scale={isFemale ? [0.78, 0.95, 0.95] : [0.85, 1.05, 1.1]}
              >
                <sphereGeometry args={[isFemale ? 0.019 : 0.022, 14, 12]} />
                <meshToonMaterial color={palette.skinBlush} gradientMap={gradientMap} />
              </mesh>

              {/* Kumis tipis hangat khas Bapak Indonesia */}
              {palette.hasMoustache ? (
                <mesh position={[0, -0.047, 0.178]} scale={[1.25, 0.45, 0.5]}>
                  <sphereGeometry args={[0.032, 14, 10]} />
                  <meshToonMaterial color={palette.hair} gradientMap={gradientMap} />
                </mesh>
              ) : null}

              {/* Rona pipi radial lembut V6 (menempel tangensial di luar kontur pipi — 0% clipping!) */}
              <mesh position={[-0.088, -0.036, 0.162]} rotation={[-0.14, -0.52, 0]}>
                <planeGeometry args={[0.072, 0.048]} />
                <meshBasicMaterial
                  color={palette.skinBlush}
                  map={softBlushTex}
                  transparent
                  opacity={isFemale ? 0.56 : 0.46}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[0.088, -0.036, 0.162]} rotation={[-0.14, 0.52, 0]}>
                <planeGeometry args={[0.072, 0.048]} />
                <meshBasicMaterial
                  color={palette.skinBlush}
                  map={softBlushTex}
                  transparent
                  opacity={isFemale ? 0.56 : 0.46}
                  depthWrite={false}
                />
              </mesh>

              {/* Telinga kiri & kanan + anting mutiara manis untuk tokoh wanita non-hijab */}
              {!effectiveHasHijab ? (
                <>
                  <ToonMeshV4
                    geometry={<sphereGeometry args={[0.036, 12, 10]} />}
                    color={palette.skin}
                    position={[isFemale ? -0.178 : -0.185, -0.01, -0.01]}
                    scale={[0.55, 1.08, 0.8]}
                  />
                  <ToonMeshV4
                    geometry={<sphereGeometry args={[0.036, 12, 10]} />}
                    color={palette.skin}
                    position={[isFemale ? 0.178 : 0.185, -0.01, -0.01]}
                    scale={[0.55, 1.08, 0.8]}
                  />
                  {isFemale && !isGhostRole ? (
                    <>
                      <mesh position={[-0.178, -0.032, 0.008]}>
                        <sphereGeometry args={[0.011, 10, 8]} />
                        <meshBasicMaterial color="#FFF6E5" />
                      </mesh>
                      <mesh position={[0.178, -0.032, 0.008]}>
                        <sphereGeometry args={[0.011, 10, 8]} />
                        <meshBasicMaterial color="#FFF6E5" />
                      </mesh>
                    </>
                  ) : null}
                </>
              ) : null}

              {/* === ASET RAMBUT & KERUDUNG MODULAR V6.5 === */}
              <CharacterHeadwearHair3D
                style={hairStyle}
                hairColor={palette.hair}
                hijabColor={effectiveHijabColor}
                hijabInnerColor={effectiveHijabInnerColor}
                accessoryColor={resolvedHairAccessoryColor}
                showSheen={
                  !palette.agedLines &&
                  !isGhostRole &&
                  !wearHelmet &&
                  role !== 'satpamRS' &&
                  role !== 'mbahKakungJawa' &&
                  role !== 'mbahAngkringanBlangkon'
                }
                hideFrontBangs={
                  role === 'mbahKakungJawa' || role === 'mbahAngkringanBlangkon'
                }
                frame={frame}
                ghostPale={isGhostRole}
              />

              {/* Tudung Jas Hujan Biru untuk Anak (membingkai kepala tanpa menutup wajah) */}
              {role === 'anakJasHujanBiru' ? (
                <ToonMeshV4
                  geometry={<sphereGeometry args={[0.214, 22, 18]} />}
                  color="#2E82D1"
                  position={[0, 0.032, -0.058]}
                  scale={[1.05, 1.06, 0.98]}
                  outlineScale={1.042}
                />
              ) : null}

              {/* Peci hitam beludru tradisional untuk Mbah Kakung Jawa */}
              {role === 'mbahKakungJawa' ? (
                <group position={[0, 0.215, -0.015]} rotation={[-0.08, 0, 0]}>
                  <ToonMeshV4
                    geometry={<cylinderGeometry args={[0.194, 0.204, 0.15, 22]} />}
                    color="#1B1B1E"
                    scale={[0.96, 1, 1.12]}
                    outlineScale={1.04}
                  />
                </group>
              ) : null}

              {/* Blangkon Jawa Sogan Tradisional untuk Mbah Angkringan */}
              {role === 'mbahAngkringanBlangkon' ? (
                <group position={[0, 0.142, -0.012]} rotation={[-0.06, 0, 0]}>
                  <ToonMeshV4
                    geometry={<sphereGeometry args={[0.208, 22, 16]} />}
                    color="#6B4426"
                    scale={[0.99, 0.56, 1.03]}
                    outlineScale={1.04}
                  />
                  <mesh position={[0, -0.025, 0.006]} rotation={[Math.PI / 2 + 0.08, 0, 0]}>
                    <torusGeometry args={[0.194, 0.02, 10, 24]} />
                    <meshToonMaterial color="#A87A48" gradientMap={gradientMap} />
                  </mesh>
                  <mesh position={[0, 0.002, 0.004]} rotation={[Math.PI / 2 + 0.08, 0, 0]}>
                    <torusGeometry args={[0.186, 0.012, 8, 24]} />
                    <meshToonMaterial color="#4A2E18" gradientMap={gradientMap} />
                  </mesh>
                  <ToonMeshV4
                    geometry={<sphereGeometry args={[0.074, 14, 12]} />}
                    color="#59381E"
                    position={[0, -0.022, -0.212]}
                    outlineScale={1.04}
                  />
                </group>
              ) : null}

              {/* Topi dinas biru dongker untuk Satpam IGD */}
              {role === 'satpamRS' ? (
                <group position={[0, 0.135, 0.01]}>
                  <ToonMeshV4
                    geometry={<cylinderGeometry args={[0.185, 0.195, 0.09, 18]} />}
                    color="#1C2A40"
                    position={[0, 0.03, -0.01]}
                    outlineScale={1.04}
                  />
                  <mesh position={[0, -0.01, 0.145]} rotation={[0.18, 0, 0]} scale={[1.1, 0.25, 0.9]}>
                    <sphereGeometry args={[0.14, 14, 8]} />
                    <meshToonMaterial color="#141E2E" gradientMap={gradientMap} />
                  </mesh>
                  <mesh position={[0, 0.03, 0.188]}>
                    <circleGeometry args={[0.024, 10]} />
                    <meshBasicMaterial color="#E6C35C" />
                  </mesh>
                </group>
              ) : null}

              {/* Helm Motor Open-Face */}
              {wearHelmet ? (
                <group>
                  <ToonMeshV4
                    geometry={<sphereGeometry args={[0.222, 24, 18]} />}
                    color={role === 'driverOjol' ? '#1E5E39' : '#242930'}
                    position={[0, 0.045, -0.048]}
                    scale={[1.05, 1.04, 1.02]}
                    outlineScale={1.045}
                  />
                  <mesh position={[0, 0.055, -0.05]} rotation={[0.18, 0, 0]}>
                    <torusGeometry args={[0.224, 0.01, 8, 22]} />
                    <meshBasicMaterial color={role === 'driverOjol' ? '#1A2026' : '#DCE4EC'} />
                  </mesh>
                  <mesh position={[0, 0.165, 0.145]} rotation={[-0.35, 0, 0]} scale={[1.1, 0.42, 0.5]}>
                    <sphereGeometry args={[0.155, 16, 10]} />
                    <meshBasicMaterial color="#BFE2FA" transparent opacity={0.45} />
                  </mesh>
                </group>
              ) : null}

              {/* === MATA, KELOPAK, BULU MATA, AIR MATA & ALIS EKSPRESIF V6.5 === */}
              {[-1, 1].map((side) => {
                const ex = side * (isFemale ? 0.064 : 0.068);
                const ey = 0.026;
                const browColor = palette.agedLines ? '#5B524A' : '#261A14';
                const irisColor = isGhostRole ? '#606B6E' : '#4A2C1B';
                const showDroopEyelid =
                  activeMood === 'thoughtful' ||
                  activeMood === 'moved' ||
                  headPitch > 0.12 ||
                  blinkAmount > 0.08;
                const eyelidY =
                  (headPitch > 0.12 ? 0.017 : 0.021) - blinkAmount * 0.022;
                const tearRoll = ((frame + blinkOffset * 3 + (side > 0 ? 31 : 0)) % 76) / 76;
                const tearOpacity = Math.sin(tearRoll * Math.PI) * 0.88;
                return (
                  <group key={side} position={[ex, ey, isFemale ? 0.163 : 0.168]}>
                    {/* Alis kapsul membulat alami (lebih ramping & melengkung lembut untuk wanita) */}
                    <mesh
                      position={[0, 0.049 + browLift, 0.008]}
                      rotation={[0, 0, Math.PI / 2 + side * (browTilt + (isFemale ? -0.05 : 0))]}
                    >
                      <capsuleGeometry args={[isFemale ? 0.004 : 0.0058, isFemale ? 0.038 : 0.042, 4, 8]} />
                      <meshBasicMaterial color={browColor} />
                    </mesh>

                    {isBlinking ? (
                      /* Garis kelopak mata terpejam lembut */
                      <mesh
                        position={[0, -0.004, 0.01]}
                        rotation={[0, 0, activeMood === 'peacefulSavor' ? Math.PI : 0]}
                      >
                        <torusGeometry args={[0.022, 0.0045, 8, 16, Math.PI]} />
                        <meshBasicMaterial color="#241610" />
                      </mesh>
                    ) : (
                      <>
                        {/* Sklera putih lembut */}
                        <mesh scale={[1.05, isFemale ? 1.2 : 1.15, 0.5]}>
                          <sphereGeometry args={[0.025, 16, 12]} />
                          <meshBasicMaterial color="#FFFDF9" />
                        </mesh>
                        {/* Iris Hangat (dengan eye saccades V6) */}
                        <mesh
                          position={[
                            activeEyeLookX * 0.008,
                            activeEyeLookY * 0.008,
                            0.01,
                          ]}
                          scale={[1, isFemale ? 1.16 : 1.12, 0.5]}
                        >
                          <sphereGeometry args={[0.0175, 14, 10]} />
                          <meshBasicMaterial color={irisColor} />
                        </mesh>
                        {/* Pupil Hitam Tajam */}
                        <mesh
                          position={[
                            activeEyeLookX * 0.008,
                            activeEyeLookY * 0.008,
                            0.015,
                          ]}
                          scale={[1, 1.1, 0.5]}
                        >
                          <sphereGeometry args={[0.0105, 12, 8]} />
                          <meshBasicMaterial color="#120B08" />
                        </mesh>
                        {/* Catchlight Utama + Sekunder */}
                        <mesh
                          position={[
                            activeEyeLookX * 0.008 + 0.006,
                            activeEyeLookY * 0.008 + 0.007,
                            0.021,
                          ]}
                        >
                          <sphereGeometry args={[0.0054, 8, 8]} />
                          <meshBasicMaterial color="#FFFFFF" />
                        </mesh>
                        <mesh
                          position={[
                            activeEyeLookX * 0.008 - 0.0045,
                            activeEyeLookY * 0.008 - 0.0055,
                            0.021,
                          ]}
                        >
                          <sphereGeometry args={[0.0028, 6, 6]} />
                          <meshBasicMaterial color="#FFFFFF" />
                        </mesh>
                        {/* Garis bulu mata atas + lentikan bulu mata luar feminin untuk tokoh wanita */}
                        <mesh position={[0, 0.004, 0.019]} rotation={[0, 0, 0]}>
                          <torusGeometry args={[0.0245, isFemale ? 0.0036 : 0.0028, 6, 16, Math.PI]} />
                          <meshBasicMaterial color="#241610" />
                        </mesh>
                        {isFemale ? (
                          <>
                            <mesh
                              position={[side * 0.025, 0.013, 0.018]}
                              rotation={[0, 0, side * -0.95]}
                            >
                              <capsuleGeometry args={[0.0026, 0.012, 4, 6]} />
                              <meshBasicMaterial color="#241610" />
                            </mesh>
                            <mesh
                              position={[side * 0.027, 0.005, 0.018]}
                              rotation={[0, 0, side * -1.32]}
                            >
                              <capsuleGeometry args={[0.0022, 0.01, 4, 6]} />
                              <meshBasicMaterial color="#241610" />
                            </mesh>
                          </>
                        ) : null}
                        {/* Kelopak Mata Atas Sayu / Berkedip Halus V6 */}
                        {showDroopEyelid ? (
                          <group>
                            <mesh
                              position={[0, eyelidY, 0.016]}
                              scale={[1.08, 0.4 + blinkAmount * 0.45, 0.5]}
                            >
                              <sphereGeometry args={[0.025, 12, 8]} />
                              <meshToonMaterial color={palette.skin} gradientMap={gradientMap} />
                            </mesh>
                            <mesh
                              position={[0, eyelidY - 0.005, 0.022]}
                              rotation={[0, 0, Math.PI]}
                            >
                              <torusGeometry args={[0.022, 0.003, 6, 14, Math.PI]} />
                              <meshBasicMaterial color="#241610" />
                            </mesh>
                          </group>
                        ) : null}
                        {/* Air mata berkaca-kaca + tetes air mata bergulir lembut V6 */}
                        {teary ? (
                          <group>
                            <mesh position={[0, -0.016, 0.019]} rotation={[0, 0, Math.PI]}>
                              <torusGeometry args={[0.019, 0.0038, 8, 14, Math.PI]} />
                              <meshBasicMaterial
                                color="#E4F5FF"
                                transparent
                                opacity={0.82}
                              />
                            </mesh>
                            <mesh
                              position={[
                                side * (0.008 + tearRoll * 0.006),
                                -0.022 - tearRoll * 0.056,
                                0.018 - tearRoll * 0.004,
                              ]}
                              scale={[0.78, 1.35, 0.78]}
                            >
                              <sphereGeometry args={[0.0058, 10, 8]} />
                              <meshBasicMaterial
                                color="#DDF2FF"
                                transparent
                                opacity={tearOpacity}
                              />
                            </mesh>
                          </group>
                        ) : null}
                      </>
                    )}

                    {/* Garis senyum/usia halus di sudut mata untuk tokoh senior */}
                    {palette.agedLines ? (
                      <mesh
                        position={[side * 0.032, -0.012, 0.002]}
                        rotation={[0, 0, side * -0.25]}
                      >
                        <boxGeometry args={[0.018, 0.0035, 0.004]} />
                        <meshBasicMaterial color="#9E6B47" transparent opacity={0.45} />
                      </mesh>
                    ) : null}
                  </group>
                );
              })}

              {/* === MULUT & LIP-SYNC BERLAPIS V6.5 === */}
              <group position={[0, -0.072, isFemale ? 0.168 : 0.174]}>
                {isSpeaking ? (
                  <group>
                    {/* Rongga mulut utama dengan variasi lebar-tinggi fonem */}
                    <mesh
                      scale={[
                        0.82 + 0.34 * Math.abs(Math.cos(frame * 0.29 + 0.4)),
                        0.42 + mouthOpen * 0.78,
                        0.55,
                      ]}
                    >
                      <sphereGeometry args={[0.023, 16, 12]} />
                      <meshBasicMaterial color="#59211C" />
                    </mesh>
                    {/* Aksen gigi atas halus & rata di depan rongga mulut */}
                    {mouthOpen > 0.36 ? (
                      <mesh position={[0, 0.004 + mouthOpen * 0.005, 0.0138]}>
                        <boxGeometry args={[0.018, 0.0046, 0.003]} />
                        <meshBasicMaterial color="#FFFDF7" />
                      </mesh>
                    ) : null}
                    {/* Aksen lidah hangat di bagian bawah rongga mulut */}
                    {mouthOpen > 0.4 ? (
                      <mesh position={[0, -0.006 - mouthOpen * 0.004, 0.012]} scale={[0.82, 0.42, 0.35]}>
                        <sphereGeometry args={[0.012, 10, 8]} />
                        <meshBasicMaterial color="#B84F47" />
                      </mesh>
                    ) : null}
                  </group>
                ) : activeMood === 'warmSmile' ||
                  activeMood === 'happy' ||
                  activeMood === 'peacefulSavor' ? (
                  <mesh rotation={[0, 0, Math.PI]}>
                    <torusGeometry args={[0.027, 0.005, 8, 18, Math.PI]} />
                    <meshBasicMaterial color={isFemale && !isGhostRole ? '#9E4650' : '#3B2219'} />
                  </mesh>
                ) : activeMood === 'moved' || activeMood === 'thoughtful' ? (
                  <mesh position={[0, -0.008, 0]}>
                    <torusGeometry args={[0.021, 0.0045, 8, 16, Math.PI * 0.85]} />
                    <meshBasicMaterial color={isFemale && !isGhostRole ? '#9E4650' : '#3B2219'} />
                  </mesh>
                ) : activeMood === 'surprised' ? (
                  <mesh scale={[0.85, 1.1, 0.5]}>
                    <sphereGeometry args={[0.016, 14, 10]} />
                    <meshBasicMaterial color="#5B2620" />
                  </mesh>
                ) : (
                  <mesh>
                    <boxGeometry args={[0.036, 0.006, 0.006]} />
                    <meshBasicMaterial color={isFemale && !isGhostRole ? '#9E4650' : '#3B2219'} />
                  </mesh>
                )}
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};
