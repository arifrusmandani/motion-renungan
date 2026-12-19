import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import {
  KampungLivingRoomSet3D,
  KosRoomSet3D,
  Smartphone3D,
  type PhoneScreenMode,
} from './PhoneAndRooms3D';
import {
  RainyKosSet3D,
  ShiftNotebookSet3D,
  WetJacketDoorSet3D,
} from './Ep3Sets3D';
import {
  MistyBridgeFlashbackSet3D,
  NightRoadFogSet3D,
  WarungNightSet3D,
} from './Ep4Sets3D';
import { HorrorKosBedroom3D, type ShadowEntityStage } from './Ep5Sets3D';
import { KampungHouseHallway3D, type KitchenMimicStage } from './Ep6Sets3D';
import { KontrakanMirrorSet3D, type MirrorDoubleMode } from './Ep7Sets3D';
import {
  SleepParalysisKosSet3D,
  type SleeperMode,
  type WardrobeMode,
} from './Ep8Sets3D';
import {
  KamarLemariAyahSet3D,
  TerasRumahPagiSet3D,
  type PorchPropMode,
} from './Ep9Sets3D';
import {
  RuangMakanDapurIbuV4,
  type Ep10ActEra,
  type TableFoodState,
} from './Ep10Sets3D';
import {
  DompetKasirMacroSet3D,
  JalanPulangSenjaSet3D,
  RestoranHangatSet3D,
  WarungMakanSoreSet3D,
} from './Ep11Sets3D';
import {
  JalanHujanMotorMelajuSet3D,
  RukoHujanSoreSet3D,
  TerasRumahHangatHujanSet3D,
} from './Ep12Sets3D';
import {
  AmplopPHKMacroSet3D,
  RuangTamuTiraiSet3D,
  SpionLatihanSenyumSet3D,
  TerasMalamMotorSet3D,
} from './Ep13Sets3D';
import {
  DuaKamarBelahDindingSet3D,
  KamarKosMalamSet3D,
  KamarNenekTunanetraSet3D,
  LorongKosPintu04Set3D,
} from './Ep14Sets3D';
import {
  KamarRumahSakitKakekSet3D,
  LayarHPKakekMacroSet3D,
  RuangTamuKakekSoreSet3D,
  type KakekPhoneScreenMode,
} from './Ep15Sets3D';
import {
  KabinMobilInteriorSet3D,
  PerempatanLampuMerahSet3D,
  TrotoarHujanKucingSet3D,
} from './Ep16Sets3D';
import {
  GerbangPemakamanMalamSet3D,
  JalanSepiMalamOjolSet3D,
  LayarHPOjolMacroSet3D,
  LobiIGDRumahSakitSet3D,
  SpionHororKosongSet3D,
  type OjolPhoneScreenMode,
} from './Ep17Sets3D';
import {
  BungkusanDaunJatiMacroSet3D,
  JalanAlasMalamJawaSet3D,
  RuangTamuJogloSimbahSet3D,
  TendaHajatanAlasSet3D,
} from './Ep18Sets3D';
import {
  DapurKetelaRebusSet3D,
  KalenderLincakMacroSet3D,
  TerasJogloLincakSet3D,
} from './Ep19Sets3D';
import {
  IsiTasObatMacroSet3D,
  KafeKampusHangatSet3D,
  MinimarketGalonHujanSet3D,
} from './Ep20Sets3D';
import {
  AngkringanTeplokAlasSet3D,
  JalanAlasLongsorFajarSet3D,
  KabinTrukMalamAlasSet3D,
} from './Ep21Sets3D';
import {
  GangBeringinSandikalaSet3D,
  RumpunBambuKaliMalamSet3D,
  TerasJogloSurupSet3D,
} from './Ep22Sets3D';
import {
  DapurCCTVSudutAtasSet3D,
  KamarHotelMalamSet3D,
  LayarHPCCTVMacroSet3D,
  type CctvPhoneMode,
} from './Ep23Sets3D';
import {
  DepanRumahTerapiSoreSet3D,
  JamKantorMacroSet3D,
  KantorOpenSpaceSet3D,
} from './Ep24Sets3D';
import {
  InteriorLiftKoridor13Set3D,
  LobiSatpamKantorMalamSet3D,
  PanelTombolLiftMacroSet3D,
} from './Ep25Sets3D';
import {
  JalanBanjirKurirDorongMotorSet3D,
  LayarHPRatingKurirMacroSet3D,
  TerasRumahHujanKurirSet3D,
} from './Ep26Sets3D';
import {
  BukuCatatanSatpamMacroSet3D,
  GerbangPosSatpamKompleksSet3D,
  InteriorPosSatpamMejaSet3D,
} from './Ep27Sets3D';
import {
  KusenGarisTinggiMacroSet3D,
  RuangTamuJadulRumahKecilSet3D,
} from './Ep28Sets3D';
import {
  AulaReuniSMA10TahunSet3D,
  GudangKerjaSenjaBagasSet3D,
  KelasSMASoreSet3D,
  LayarHPChatCentangSatuMacroSet3D,
} from './Ep29Sets3D';
import {
  GudangBerdebuSoreSet3D,
  KamarMalamAyahRekamKasetSet3D,
  TapeRecorderKasetMacroSet3D,
} from './Ep30Sets3D';
import {
  JamMeja02PagiMacroSet3D,
  KamarTidurGelapJam2Set3D,
  LayarHPChatMamaMacroSet3D,
} from './Ep31Sets3D';
import {
  GangKampungMalamLampuTerasSet3D,
  RuangTamuKursiRotanIbuSet3D,
  SaklarLampuTerasMacroSet3D,
} from './Ep32Sets3D';
import {
  BukuTulisLamaIbuMacroSet3D,
  LemariKamarIbuDewasaSet3D,
  MejaBelajarSD2000anSet3D,
} from './Ep33Sets3D';
import {
  DapurSempitKontrakanSet3D,
  MejaMakanEmpatOrangKontrakanSet3D,
  PanciLaukKosongMacroSet3D,
} from './Ep34Sets3D';
import {
  BungkusanSapuTanganCatatanMacroSet3D,
  KamarKosSempitPerantauSet3D,
  TerminalBusMalamPerantauanSet3D,
} from './Ep35Sets3D';
import {
  Character3DV4,
  type CharacterV4Config,
} from './Character3DV4';
import {
  CalendarWallSet3D,
  CoffeeMug3D,
  DiningRoomSet3D,
  DoctorDeskSet3D,
  SugarJar3D,
} from './PropsAndSets3D';
import {
  Stickman3D,
  type ArmPose,
  type CharacterMood,
  type CharacterRole,
  type HeadMotionSpec,
} from './Stickman3D';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

export type LightingMood =
  | 'warmMorning'
  | 'overcastRain'
  | 'dramaticSpotlight'
  | 'nightFlashback'
  | 'cozyNight'
  | 'horrorFog'
  | 'techHorror'
  | 'villageHorror'
  | 'mirrorHorror'
  | 'sleepHorror'
  | 'v4GoldenAfternoon'
  | 'v4DaylightBright'
  | 'v4NightPendantWarm'
  | 'v4WarungDuskWarm'
  | 'v4TwilightStreetCinema'
  | 'v4RestaurantWarmModern'
  | 'v4RainySlateAfternoon'
  | 'v4RainyRoadHeadlight'
  | 'v4WarmPorchSanctuary';

export interface CharacterActorConfig {
  id: string;
  role: CharacterRole;
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  mood: CharacterMood;
  moodAfter?: { atLocalFrame: number; mood: CharacterMood };
  armPose?: ArmPose;
  blinkOffset?: number;
  headYaw?: number;
  headPitch?: number;
  headRoll?: number;
  headMotion?: HeadMotionSpec;
  eyeLookX?: number;
  eyeLookY?: number;
  bodyLeanX?: number;
  bodyLeanZ?: number;
  aged?: boolean;
  heldPhoneScreen?: PhoneScreenMode;
  heldPhoneEndAtFrame?: number;
  teary?: boolean;
  showLegs?: boolean;
  phoneCyanGlow?: boolean;
  forcedBlinkAt?: number;
  uncannyGrin?: boolean;
  speakingWindows?: Array<[number, number]>;
}

export interface Scene3DConfig {
  set:
    | 'diningRoom'
    | 'coffeeInsert'
    | 'calendarWall'
    | 'doctorDesk'
    | 'kosRoom'
    | 'kampungLivingRoom'
    | 'phoneCloseUp'
    | 'wetJacketDoor'
    | 'shiftNotebook'
    | 'rainyKos'
    | 'nightRoadFog'
    | 'warungNight'
    | 'mistyBridgeFlashback'
    | 'horrorKosBedroom'
    | 'kampungHouseHallway'
    | 'kontrakanMirror'
    | 'sleepParalysisKos'
    | 'terasRumahPagi'
    | 'kamarLemariAyah'
    | 'ruangMakanDapurIbuV4'
    | 'warungMakanSoreV4'
    | 'dompetKasirMacroV4'
    | 'jalanPulangSenjaV4'
    | 'restoranHangatV4'
    | 'rukoHujanSoreV4'
    | 'jalanHujanMotorMelajuV4'
    | 'terasRumahHangatHujanV4'
    | 'terasMalamMotorV4'
    | 'ruangTamuTiraiV4'
    | 'amplopPHKMacroV4'
    | 'spionLatihanSenyumV4'
    | 'kamarKosMalamV4'
    | 'lorongKosPintu04V4'
    | 'duaKamarBelahDindingV4'
    | 'kamarNenekTunanetraV4'
    | 'ruangTamuKakekSoreV4'
    | 'kamarRumahSakitKakekV4'
    | 'layarHPKakekMacroV4'
    | 'perempatanLampuMerahV4'
    | 'kabinMobilInteriorV4'
    | 'trotoarHujanKucingV4'
    | 'layarHPOjolMacroV4'
    | 'gerbangPemakamanMalamV4'
    | 'jalanSepiMalamOjolV4'
    | 'spionHororKosongV4'
    | 'lobiIGDRumahSakitV4'
    | 'jalanAlasMalamJawaV4'
    | 'tendaHajatanAlasV4'
    | 'ruangTamuJogloSimbahV4'
    | 'bungkusanDaunJatiMacroV4'
    | 'terasJogloLincakV4'
    | 'kalenderLincakMacroV4'
    | 'dapurKetelaRebusV4'
    | 'kafeKampusHangatV4'
    | 'minimarketGalonHujanV4'
    | 'isiTasObatMacroV4'
    | 'kabinTrukMalamAlasV4'
    | 'angkringanTeplokAlasV4'
    | 'jalanAlasLongsorFajarV4'
    | 'terasJogloSurupV4'
    | 'gangBeringinSandikalaV4'
    | 'rumpunBambuKaliMalamV4'
    | 'kamarHotelMalamV4'
    | 'layarHPCCTVMacroV4'
    | 'dapurCCTVSudutAtasV4'
    | 'kantorOpenSpaceV4'
    | 'jamKantorMacroV4'
    | 'depanRumahTerapiSoreV4'
    | 'interiorLiftKoridor13V4'
    | 'panelTombolLiftMacroV4'
    | 'lobiSatpamKantorMalamV4'
    | 'terasRumahHujanKurirV4'
    | 'layarHPRatingKurirMacroV4'
    | 'jalanBanjirKurirDorongMotorV4'
    | 'gerbangPosSatpamKompleksV4'
    | 'interiorPosSatpamMejaV4'
    | 'bukuCatatanSatpamMacroV4'
    | 'ruangTamuJadulRumahKecilV4'
    | 'kusenGarisTinggiMacroV4'
    | 'kelasSMASoreV4'
    | 'layarHPChatCentangSatuMacroV4'
    | 'aulaReuniSMA10TahunV4'
    | 'gudangKerjaSenjaBagasV4'
    | 'gudangBerdebuSoreV4'
    | 'tapeRecorderKasetMacroV4'
    | 'kamarMalamAyahRekamKasetV4'
    | 'kamarTidurGelapJam2V4'
    | 'jamMeja02PagiMacroV4'
    | 'layarHPChatMamaMacroV4'
    | 'gangKampungMalamLampuTerasV4'
    | 'ruangTamuKursiRotanIbuV4'
    | 'saklarLampuTerasMacroV4'
    | 'mejaBelajarSD2000anV4'
    | 'lemariKamarIbuDewasaV4'
    | 'bukuTulisLamaIbuMacroV4'
    | 'mejaMakanEmpatOrangKontrakanV4'
    | 'dapurSempitKontrakanV4'
    | 'panciLaukKosongMacroV4'
    | 'terminalBusMalamPerantauanV4'
    | 'kamarKosSempitPerantauV4'
    | 'bungkusanSapuTanganCatatanMacroV4';
  lighting: LightingMood;
  weather?: 'morning' | 'rain' | 'night';
  camFrom: [number, number, number];
  camTo: [number, number, number];
  lookFrom: [number, number, number];
  lookTo: [number, number, number];
  /** Offset lengkung orbital kamera sinematik (sin(p * PI) * arc) agar dolly terasa seperti film layar lebar. */
  camArcX?: number;
  camArcY?: number;
  camArcZ?: number;
  /** Skala intensitas mikro-float steadicam/handheld V6 (0 = tripod mati, 1 = steadicam sinematik default). */
  camHandheld?: number;
  fov?: number;
  camEasing?: 'linear' | 'inOutQuad';
  actors?: CharacterActorConfig[];
  actorsV4?: CharacterV4Config[];
  ep10ActEra?: Ep10ActEra;
  ep10FoodState?: TableFoodState;
  ep10PlatterAppearFrame?: number;
  ep10StateTransitionFrame?: number;
  ep10ShowDoorwayFrame?: boolean;
  ep11CashierFocus?: boolean;
  ep11PayFrames?: [number, number];
  ep11SlidePlateFrames?: [number, number];
  ep12SeatOpen?: boolean;
  ep12ShowBagasiRaincoat?: boolean;
  ep12PuddleStartFrame?: number;
  ep13CurtainPeekOpen?: boolean;
  ep13SideDoorOpen?: boolean;
  ep13HelmetOnMirror?: boolean;
  ep13ShowBriefcaseOnMotor?: boolean;
  ep13MotorRotationY?: number;
  ep13WindowWarmGlow?: number;
  ep13CurtainParted?: boolean;
  ep13FrontDoorOpen?: boolean;
  ep13ShowTeaCupOnTable?: boolean;
  ep13ShowKitchenDoorwayFrame?: boolean;
  ep13SmileFrames?: [number, number];
  ep14ClockPastMidnight?: boolean;
  ep14KnockStartFrame?: number;
  ep14DoorPushOpen?: boolean;
  ep14PushStartFrame?: number;
  ep14SplitMode?: 'mysteryDark' | 'warmConnected';
  ep14KnockLeftStartFrame?: number;
  ep14KnockRightStartFrame?: number;
  ep14SpilledCupOnFloor?: boolean;
  ep15PhoneClosedOnTable?: boolean;
  ep15HandTwitchWarm?: boolean;
  ep15KakekScreenMode?: KakekPhoneScreenMode;
  ep16WindowRollDown?: boolean;
  ep16RollStartFrame?: number;
  ep16RainyNightOutside?: boolean;
  ep16ShowCatAndRice?: boolean;
  ep16CatEating?: boolean;
  ep16RainIntensity?: number;
  ep17PhoneScreenMode?: OjolPhoneScreenMode;
  ep17AlertRevealFrame?: number;
  ep17GateSlightlyOpen?: boolean;
  ep17RoadSpeed?: number;
  ep17ShowDistantER?: boolean;
  ep17ShowKambojaPetals?: boolean;
  ep18RoadSpeed?: number;
  ep18ShowDistantTent?: boolean;
  ep18ShowParkedMotor?: boolean;
  ep18TableBundleMode?: 'none' | 'closed' | 'openFlowers';
  ep18WindowAjar?: boolean;
  ep18ShowWindowGhost?: boolean;
  ep18UnwrapFrames?: [number, number];
  ep19TimeMood?: 'goldenAfternoon' | 'overcastQuiet' | 'warmSunset';
  ep19RadioPlaying?: boolean;
  ep19ShowTeloOnLincak?: boolean;
  ep20RainIntensity?: number;
  ep20ShowBackpackOnBench?: boolean;
  ep20ShowGorenganBag?: boolean;
  ep21CabinTimeMode?: 'midnightFog' | 'dawnMist';
  ep21CabinMoving?: boolean;
  ep21ShowWarung?: boolean;
  ep21WarungTimeMode?: 'midnightFog' | 'dawnEmpty' | 'goldenDawn';
  ep21ShowParkedTruck?: boolean;
  ep22TerasTimeMode?: 'sandikala' | 'nightReturn';
  ep22GangTimeMode?: 'sandikalaCrimson' | 'sandikalaDarkening' | 'nightSearch';
  ep22FlashlightSweep?: boolean;
  ep23PhoneGlowMode?: 'off' | 'alertRed' | 'cctvGreen';
  ep23PhoneScreenMode?: CctvPhoneMode;
  ep23FridgeOpenFrames?: [number, number];
  ep23FridgeCloseFrames?: [number, number];
  ep24OfficeTimeMode?: 'deadlineAfternoon' | 'warmMorning' | 'warmFivePm';
  ep24ShowCoffeeOnArifDesk?: boolean;
  ep24ArifLaptopClosed?: boolean;
  ep24TherapyDoorOpen?: boolean;
  ep25FloorLabel?: '16' | '15' | '14' | '13' | 'G' | 'countdownTo13';
  ep25DoorMode?: 'closed' | 'opening' | 'open' | 'closingJam';
  ep25DoorFrames?: [number, number];
  ep25FlickerLight?: boolean;
  ep25ShowCorridor?: boolean;
  ep25CctvMode?: boolean;
  ep25MashCloseButton?: boolean;
  ep26ShowCourierBike?: boolean;
  ep26ShowDryParcelOnTable?: boolean;
  ep26EveningMood?: 'rainyStorm' | 'warmReflective';
  ep26PhoneScreenMode?: 'ratingBintangSatu' | 'balasanFotoBanjir';
  ep26MotorXFrom?: number;
  ep26MotorXTo?: number;
  ep26PushFrames?: [number, number];
  ep27TimeMode?: 'brightMorning' | 'overcastEmpty' | 'goldenAfternoon';
  ep27ShowPassingCar?: boolean;
  ep27CarZFrom?: number;
  ep27CarZTo?: number;
  ep27CarFrames?: [number, number];
  ep27PortalOpen?: boolean;
  ep27DrawerOpen?: boolean;
  ep27ShowNotebookOnDesk?: boolean;
  ep28EraMode?: 'present' | 'childhood';
  ep28ShowTravelBag?: boolean;
  ep28ShowTeaOnTable?: boolean;
  ep29ChatHighlightEnd?: boolean;
  ep30TapePlaying?: boolean;
  ep30ShowBoxOpen?: boolean;
  ep31LampOn?: boolean;
  ep31PhoneGlowOn?: boolean;
  ep31ChatHighlightBottom?: boolean;
  ep32PorchLightOn?: boolean;
  ep32GateOpenFrames?: [number, number];
  ep32GateAlreadyOpen?: boolean;
  ep32TudungOpen?: boolean;
  ep32LockFrames?: [number, number];
  ep32SwitchOffFrame?: number;
  ep33DrawerOpen?: boolean;
  ep33ShowNotebookOnTable?: boolean;
  ep33HighlightTwist?: boolean;
  ep34FourFullPlates?: boolean;
  ep34ShowLoneBrothPlate?: boolean;
  ep34ScrapeFrames?: [number, number];
  ep35BusDeparting?: boolean;
  ep35ShowUnwrappedBundle?: boolean;
  ep35HighlightNote?: boolean;
  mugCount?: 0 | 1 | 2;
  mugSteam?: number;
  mugSpoon?: boolean;
  mugStirring?: boolean;
  showSugarJar?: boolean;
  showEmptyChair?: boolean;
  showTable?: boolean;
  showClock?: boolean;
  showHelmetOnDesk?: boolean;
  fogDensity?: number;
  showBridgeAhead?: boolean;
  entityStage?: ShadowEntityStage;
  entityEyeGlow?: number;
  lampFlicker?: boolean;
  clockText?: string;
  mimicStage?: KitchenMimicStage;
  mimicEyeGlow?: number;
  kitchenBulbOn?: boolean;
  platesClinking?: boolean;
  mirrorMode?: MirrorDoubleMode;
  showDroppedKey?: boolean;
  mirrorSpeakingWindows?: Array<[number, number]>;
  sleeperMode?: SleeperMode;
  wardrobeMode?: WardrobeMode;
  mattressSink?: boolean;
  deskPhoneProp?: boolean;
  porchPropMode?: PorchPropMode;
  porchDoorOpen?: boolean;
  ayahWardrobeState?: 'closed' | 'opening' | 'openFull';
  calendarMonth?: string;
  calendarCircledDays?: number[];
  calendarActiveDay?: number;
  phoneScreenMode?: PhoneScreenMode;
  phoneEndAtFrame?: number;
  phoneFaceDown?: boolean;
}

const SyncCameraDolly3D: React.FC<{
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
  roll?: number;
}> = ({ position, lookAt, fov, roll = 0 }) => {
  const { camera } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  if (cam.fov !== fov) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  cam.position.set(position[0], position[1], position[2]);
  cam.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  if (roll !== 0) {
    cam.rotateZ(roll);
  }
  cam.updateMatrixWorld();
  return null;
};

const SHADOW_PROPS_V6 = {
  castShadow: true,
  'shadow-bias': -0.0008,
  'shadow-normalBias': 0.028,
  'shadow-radius': 3,
  'shadow-mapSize-width': 2048,
  'shadow-mapSize-height': 2048,
  'shadow-camera-left': -5.8,
  'shadow-camera-right': 5.8,
  'shadow-camera-top': 5.8,
  'shadow-camera-bottom': -5.8,
  'shadow-camera-near': 0.5,
  'shadow-camera-far': 22,
} as const;

const HORROR_MOODS = new Set<LightingMood>([
  'horrorFog',
  'techHorror',
  'villageHorror',
  'mirrorHorror',
  'sleepHorror',
]);

/**
 * Partikel debu emas / kabut udara halus 3D (V6 Atmosphere Layer — non-macro only).
 * Memberikan kedalaman ruang sinematik seperti film animasi layar lebar tanpa mengganggu keterbacaan.
 */
const SceneAtmosphereParticles3D: React.FC<{
  mood: LightingMood;
  frame: number;
  center: [number, number, number];
}> = ({ mood, frame, center }) => {
  const isCool =
    HORROR_MOODS.has(mood) ||
    mood === 'v4TwilightStreetCinema' ||
    mood === 'v4RainySlateAfternoon' ||
    mood === 'v4RainyRoadHeadlight' ||
    mood === 'v4NightPendantWarm' ||
    mood === 'overcastRain';
  const moteColor = isCool ? '#BFD8F5' : '#FFF0C4';
  const baseOpacity = isCool ? 0.24 : 0.34;

  return (
    <group position={[center[0], 0, center[2]]}>
      {Array.from({ length: 16 }).map((_, i) => {
        const seedA = i * 1.73 + 0.4;
        const seedB = i * 2.41 + 1.1;
        const rx = Math.sin(seedA * 3.1) * 2.1 + Math.sin(frame * 0.015 + seedA) * 0.16;
        const ry = 0.55 + ((i * 0.29 + frame * 0.0022) % 2.15);
        const rz = Math.cos(seedB * 2.7) * 1.85 + Math.cos(frame * 0.013 + seedB) * 0.14;
        const twinkle = 0.55 + 0.45 * Math.sin(frame * 0.045 + i * 1.9);
        const rad = 0.009 + (i % 3) * 0.004;
        return (
          <mesh key={i} position={[rx, ry, rz]}>
            <sphereGeometry args={[rad, 6, 6]} />
            <meshBasicMaterial
              color={moteColor}
              transparent
              opacity={baseOpacity * twinkle}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const SceneLights: React.FC<{ mood: LightingMood; enableFog?: boolean }> = ({
  mood,
  enableFog = true,
}) => {
  switch (mood) {
    case 'v4GoldenAfternoon':
      return (
        <>
          <color attach="background" args={['#E8CFA8']} />
          {enableFog ? <fog attach="fog" args={['#E5CBA3', 8.5, 25]} /> : null}
          <ambientLight intensity={0.74} color="#FFF2DC" />
          <hemisphereLight args={['#FFF5E0', '#8C6245', 0.68]} />
          <directionalLight
            position={[-3.2, 4.8, 3.6]}
            intensity={1.55}
            color="#FFD788"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[3.2, 2.8, 2.2]} intensity={0.44} color="#FCEBD4" />
          <directionalLight position={[1.4, 2.8, -3.8]} intensity={0.68} color="#FFE0A6" />
        </>
      );
    case 'v4DaylightBright':
      return (
        <>
          <color attach="background" args={['#DCECE6']} />
          {enableFog ? <fog attach="fog" args={['#DCEAE5', 9.5, 28]} /> : null}
          <ambientLight intensity={0.82} color="#F7FBF8" />
          <hemisphereLight args={['#FFFFFF', '#817468', 0.72]} />
          <directionalLight
            position={[-2.6, 5.6, 4.2]}
            intensity={1.48}
            color="#FFF9EC"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[3.4, 2.6, 2.0]} intensity={0.46} color="#D4EAFC" />
          <directionalLight position={[1.2, 2.8, -3.8]} intensity={0.56} color="#FFEBD0" />
        </>
      );
    case 'v4NightPendantWarm':
      return (
        <>
          <color attach="background" args={['#152234']} />
          {enableFog ? <fog attach="fog" args={['#152234', 6.8, 20]} /> : null}
          <ambientLight intensity={0.46} color="#7B97BE" />
          <hemisphereLight args={['#89A8D0', '#182230', 0.54]} />
          <directionalLight
            position={[-2.8, 4.4, 3.4]}
            intensity={0.62}
            color="#9EC0EB"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[1.6, 2.8, -3.6]} intensity={0.58} color="#FFD89B" />
        </>
      );
    case 'v4WarungDuskWarm':
      return (
        <>
          <color attach="background" args={['#E7C598']} />
          {enableFog ? <fog attach="fog" args={['#E2BE8E', 8.0, 24]} /> : null}
          <ambientLight intensity={0.7} color="#FCEBD2" />
          <hemisphereLight args={['#FFEBC6', '#82563A', 0.66]} />
          <directionalLight
            position={[-3.4, 4.6, 3.4]}
            intensity={1.6}
            color="#FFCC73"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[3.2, 2.4, -1.6]} intensity={0.48} color="#9BBCE6" />
          <directionalLight position={[-1.6, 2.8, -3.8]} intensity={0.68} color="#FFE0A3" />
        </>
      );
    case 'v4TwilightStreetCinema':
      return (
        <>
          <color attach="background" args={['#1D2D46']} />
          {enableFog ? <fog attach="fog" args={['#1D2D46', 7.2, 22]} /> : null}
          <ambientLight intensity={0.52} color="#8BA6CC" />
          <hemisphereLight args={['#89A8D6', '#2D2732', 0.58]} />
          <directionalLight
            position={[-3.0, 3.8, 2.4]}
            intensity={0.98}
            color="#FFCF7C"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[3.2, 2.4, -2.5]} intensity={0.58} color="#7FA8DB" />
          <directionalLight position={[-1.4, 2.8, -3.8]} intensity={0.62} color="#96C8F8" />
        </>
      );
    case 'v4RestaurantWarmModern':
      return (
        <>
          <color attach="background" args={['#E4EFE9']} />
          {enableFog ? <fog attach="fog" args={['#DCE8E2', 9.2, 26]} /> : null}
          <ambientLight intensity={0.8} color="#FAFDF9" />
          <hemisphereLight args={['#FFFDF6', '#7A6C5E', 0.72]} />
          <directionalLight
            position={[-2.4, 5.4, 4.2]}
            intensity={1.5}
            color="#FFF6E2"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[3.2, 2.6, 1.8]} intensity={0.44} color="#CFE8DF" />
          <directionalLight position={[1.4, 2.8, -3.6]} intensity={0.62} color="#FFE3B3" />
        </>
      );
    case 'v4RainySlateAfternoon':
      return (
        <>
          <color attach="background" args={['#465C73']} />
          {enableFog ? <fog attach="fog" args={['#4A6077', 7.4, 22]} /> : null}
          <ambientLight intensity={0.7} color="#D4E3F2" />
          <hemisphereLight args={['#C6DBF0', '#4A4644', 0.68]} />
          <directionalLight
            position={[2.8, 5.2, 3.8]}
            intensity={1.26}
            color="#DFECF8"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[-2.6, 2.5, 1.4]} intensity={0.46} color="#F5DCBA" />
          <directionalLight position={[-1.4, 2.8, -3.8]} intensity={0.58} color="#96C8F8" />
        </>
      );
    case 'v4RainyRoadHeadlight':
      return (
        <>
          <color attach="background" args={['#24374D']} />
          {enableFog ? <fog attach="fog" args={['#24374D', 6.8, 21]} /> : null}
          <ambientLight intensity={0.56} color="#9BB6D6" />
          <hemisphereLight args={['#94B2D8', '#222B38', 0.6]} />
          <directionalLight
            position={[-2.4, 4.4, 3.4]}
            intensity={1.1}
            color="#C4DCF5"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[3.2, 2.2, 1.8]} intensity={0.64} color="#FFD27A" />
          <directionalLight position={[-1.4, 2.8, -3.8]} intensity={0.62} color="#96C8F8" />
        </>
      );
    case 'v4WarmPorchSanctuary':
      return (
        <>
          <color attach="background" args={['#1B2A3E']} />
          {enableFog ? <fog attach="fog" args={['#1B2A3E', 7.2, 22]} /> : null}
          <ambientLight intensity={0.55} color="#A6BDD8" />
          <hemisphereLight args={['#B8CBE2', '#2E2622', 0.58]} />
          <directionalLight
            position={[1.8, 4.6, 3.2]}
            intensity={1.18}
            color="#FFE2AD"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[-3.0, 2.4, 2.2]} intensity={0.46} color="#8FB4DC" />
          <directionalLight position={[-1.2, 2.8, -3.8]} intensity={0.66} color="#FFD89B" />
        </>
      );
    case 'overcastRain':
      return (
        <>
          <color attach="background" args={['#4D505C']} />
          {enableFog ? <fog attach="fog" args={['#4D505C', 7.5, 22]} /> : null}
          <ambientLight intensity={0.62} color="#B8C7D9" />
          <hemisphereLight args={['#B3C7DC', '#453F45', 0.65]} />
          <directionalLight
            position={[3.2, 5.5, 4.2]}
            intensity={1.18}
            color="#DCE7F5"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[-1.4, 2.8, -3.6]} intensity={0.5} color="#A8C4E2" />
        </>
      );
    case 'cozyNight':
      return (
        <>
          <color attach="background" args={['#383642']} />
          {enableFog ? <fog attach="fog" args={['#383642', 7.5, 22]} /> : null}
          <ambientLight intensity={0.5} color="#D2C7BE" />
          <hemisphereLight args={['#DFCBB2', '#2C2A3B', 0.58]} />
          <directionalLight
            position={[2.8, 5.4, 4.4]}
            intensity={1.34}
            color="#FFE6C2"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[-3.2, 2.2, -1.2]} intensity={0.42} color="#7C98C4" />
          <directionalLight position={[1.4, 2.8, -3.6]} intensity={0.56} color="#FFDBA3" />
        </>
      );
    case 'dramaticSpotlight':
      return (
        <>
          <color attach="background" args={['#35323B']} />
          {enableFog ? <fog attach="fog" args={['#35323B', 7.0, 21]} /> : null}
          <ambientLight intensity={0.44} color="#C9C0B8" />
          <hemisphereLight args={['#D8CFC7', '#2B242B', 0.48]} />
          <directionalLight
            position={[2.0, 5.2, 4.6]}
            intensity={1.58}
            color="#FFF2DC"
            {...SHADOW_PROPS_V6}
          />
          <pointLight position={[-2.2, 2.4, 1.5]} intensity={0.48} color="#A6B4CC" />
        </>
      );
    case 'sleepHorror':
      return (
        <>
          <color attach="background" args={['#080C15']} />
          {enableFog ? <fog attach="fog" args={['#080C15', 5.8, 17]} /> : null}
          <ambientLight intensity={0.36} color="#8298BC" />
          <hemisphereLight args={['#94B2DC', '#0D121D', 0.46]} />
          <directionalLight
            position={[-2.6, 4.8, 3.8]}
            intensity={1.1}
            color="#C8E0FA"
            {...SHADOW_PROPS_V6}
          />
          <pointLight position={[1.6, 1.8, 1.8]} intensity={0.46} color="#79B4D8" />
        </>
      );
    case 'mirrorHorror':
      return (
        <>
          <color attach="background" args={['#0B100E']} />
          {enableFog ? <fog attach="fog" args={['#0B100E', 5.8, 17]} /> : null}
          <ambientLight intensity={0.35} color="#8BA098" />
          <hemisphereLight args={['#9CB4AA', '#101614', 0.44]} />
          <directionalLight
            position={[2.2, 4.8, 4.4]}
            intensity={1.1}
            color="#DCEEE8"
            {...SHADOW_PROPS_V6}
          />
          <pointLight position={[-2.0, 1.8, 2.0]} intensity={0.46} color="#89C4D8" />
        </>
      );
    case 'villageHorror':
      return (
        <>
          <color attach="background" args={['#0E0D12']} />
          {enableFog ? <fog attach="fog" args={['#0E0D12', 5.8, 17]} /> : null}
          <ambientLight intensity={0.32} color="#8A827A" />
          <hemisphereLight args={['#94897B', '#121015', 0.42]} />
          <directionalLight
            position={[2.0, 4.6, 4.2]}
            intensity={0.98}
            color="#D2D8E6"
            {...SHADOW_PROPS_V6}
          />
          <pointLight position={[-1.8, 1.8, 2.2]} intensity={0.44} color="#8BA6C8" />
        </>
      );
    case 'techHorror':
      return (
        <>
          <color attach="background" args={['#090D16']} />
          {enableFog ? <fog attach="fog" args={['#090D16', 6.2, 18]} /> : null}
          <ambientLight intensity={0.34} color="#7693B5" />
          <hemisphereLight args={['#8CB4D8', '#0D111B', 0.44]} />
          <directionalLight
            position={[2.4, 4.8, 4.4]}
            intensity={1.14}
            color="#BFE2FA"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[1.4, 2.8, -3.8]} intensity={0.56} color="#96C8F8" />
          <pointLight position={[0.0, 1.5, 2.2]} intensity={0.62} color="#6CD6EC" />
        </>
      );
    case 'horrorFog':
      return (
        <>
          <color attach="background" args={['#101824']} />
          {enableFog ? <fog attach="fog" args={['#101824', 5.5, 16.5]} /> : null}
          <ambientLight intensity={0.42} color="#8BA6C6" />
          <hemisphereLight args={['#94B5D8', '#141B26', 0.48]} />
          <directionalLight
            position={[2.2, 5.0, 4.2]}
            intensity={1.2}
            color="#C9DCF2"
            {...SHADOW_PROPS_V6}
          />
          <pointLight position={[-2.2, 1.8, 2.2]} intensity={0.56} color="#FFE0A6" />
        </>
      );
    case 'nightFlashback':
      return (
        <>
          <color attach="background" args={['#242638']} />
          {enableFog ? <fog attach="fog" args={['#242638', 7.2, 22]} /> : null}
          <ambientLight intensity={0.5} color="#8E9BC4" />
          <hemisphereLight args={['#94A6D6', '#211E33', 0.55]} />
          <directionalLight
            position={[2.4, 4.8, 3.8]}
            intensity={1.28}
            color="#FFDFA8"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[-1.6, 2.6, -3.4]} intensity={0.52} color="#9EB4E2" />
        </>
      );
    case 'warmMorning':
    default:
      return (
        <>
          <color attach="background" args={['#6D676D']} />
          {enableFog ? <fog attach="fog" args={['#756D72', 8.8, 26]} /> : null}
          <ambientLight intensity={0.62} color="#F2E7DC" />
          <hemisphereLight args={['#FFF4E6', '#594D4A', 0.65]} />
          <directionalLight
            position={[3.4, 5.8, 4.5]}
            intensity={1.4}
            color="#FFF3DE"
            {...SHADOW_PROPS_V6}
          />
          <directionalLight position={[-3.5, 2.5, -1.5]} intensity={0.36} color="#B5C8E0" />
          <directionalLight position={[1.4, 2.8, -3.6]} intensity={0.5} color="#FFE7C4" />
        </>
      );
  }
};

const PhoneCloseUpDesk: React.FC<{
  screenMode: PhoneScreenMode;
  frame: number;
  endAtFrame: number;
}> = ({ screenMode, frame, endAtFrame }) => {
  const gradientMap = getToonGradientMap();
  const wood = getWoodTexture();
  return (
    <group>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshToonMaterial map={wood} gradientMap={gradientMap} />
      </mesh>
      <Smartphone3D
        position={[0, 0.06, 0.04]}
        rotation={[-Math.PI / 2, 0, -0.05]}
        scale={1.85}
        screenMode={screenMode}
        frame={frame}
        endAtFrame={endAtFrame}
      />
      {/* Cahaya tipis dari layar HP memantul ke meja kayu */}
      <pointLight position={[0, 0.75, 0.08]} intensity={0.85} distance={3.5} color="#A6D9D5" />
    </group>
  );
};

export const Scene3DStage: React.FC<{
  config: Scene3DConfig;
  durationInFrames: number;
}> = ({ config, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = DESIGN_TOKENS.canvas;

  // Deteksi shot macro/teks/CCTV agar tetap terkunci tajam (tanpa handheld drift, kabut, atau debu di atas teks)
  const isMacroSet =
    config.set.toLowerCase().includes('macro') ||
    config.set === 'phoneCloseUp' ||
    config.set === 'calendarWall' ||
    config.set === 'doctorDesk' ||
    config.set === 'shiftNotebook' ||
    config.set === 'coffeeInsert';
  const isCctvSet =
    config.set === 'dapurCCTVSudutAtasV4' || Boolean(config.ep25CctvMode);

  // V6 Hybrid Cinema Easing: gerak kamera sudah mengalir halus sejak frame 0 (tanpa efek beku kaku saat hard-cut)
  const linProgress = interpolate(
    frame,
    [0, Math.max(1, durationInFrames)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const cubicProgress = Easing.inOut(Easing.cubic)(linProgress);
  const camProgress =
    config.camEasing === 'inOutQuad'
      ? linProgress * 0.45 + cubicProgress * 0.55
      : linProgress;

  // V6 Organic Steadicam / Handheld Micro-Float (terkunci 0 pada shot macro/CCTV)
  const isHorrorMood = HORROR_MOODS.has(config.lighting);
  const handheldScale =
    isMacroSet || isCctvSet
      ? 0
      : config.camHandheld ?? (isHorrorMood ? 1.45 : 1.0);
  const floatX =
    handheldScale > 0
      ? (Math.sin(frame * 0.032) * 0.011 + Math.sin(frame * 0.071 + 1.2) * 0.004) *
        handheldScale
      : 0;
  const floatY =
    handheldScale > 0
      ? (Math.cos(frame * 0.041 + 0.5) * 0.009 + Math.sin(frame * 0.089) * 0.0035) *
        handheldScale
      : 0;
  const camRoll =
    handheldScale > 0
      ? (Math.sin(frame * 0.027 + 0.8) * 0.0036 +
          Math.cos(frame * 0.064) * 0.0014) *
        handheldScale
      : 0;

  const arcWave = Math.sin(camProgress * Math.PI);
  const curCamPos: [number, number, number] = [
    config.camFrom[0] +
      (config.camTo[0] - config.camFrom[0]) * camProgress +
      (config.camArcX ?? 0) * arcWave +
      floatX,
    config.camFrom[1] +
      (config.camTo[1] - config.camFrom[1]) * camProgress +
      (config.camArcY ?? 0) * arcWave +
      floatY,
    config.camFrom[2] +
      (config.camTo[2] - config.camFrom[2]) * camProgress +
      (config.camArcZ ?? 0) * arcWave,
  ];
  const curLookAt: [number, number, number] = [
    config.lookFrom[0] +
      (config.lookTo[0] - config.lookFrom[0]) * camProgress +
      floatX * 0.35,
    config.lookFrom[1] +
      (config.lookTo[1] - config.lookFrom[1]) * camProgress +
      floatY * 0.35,
    config.lookFrom[2] + (config.lookTo[2] - config.lookFrom[2]) * camProgress,
  ];
  const fov = config.fov ?? 38;

  const actionProgress = interpolate(
    frame,
    [6, Math.max(12, durationInFrames - 10)],
    [0, 1],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const TABLE_TOP_Y = 0.63;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows="soft"
      dpr={1}
      camera={{ fov, position: curCamPos, near: 0.1, far: 50 }}
      gl={{
        antialias: true,
        preserveDrawingBuffer: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
    >
      <SyncCameraDolly3D
        position={curCamPos}
        lookAt={curLookAt}
        fov={fov}
        roll={camRoll}
      />
      <SceneLights mood={config.lighting} enableFog={!isMacroSet} />
      {!isMacroSet && !isCctvSet ? (
        <SceneAtmosphereParticles3D
          mood={config.lighting}
          frame={frame}
          center={curLookAt}
        />
      ) : null}

      {config.set === 'diningRoom' || config.set === 'coffeeInsert' ? (
        <>
          <DiningRoomSet3D
            frame={frame}
            weather={config.weather ?? 'morning'}
            showEmptyChair={config.showEmptyChair}
            showTable={config.showTable ?? true}
          />
          {(config.mugCount ?? 1) >= 1 ? (
            <CoffeeMug3D
              position={
                config.mugCount === 2
                  ? [-0.36, TABLE_TOP_Y, 0.72]
                  : [0.06, TABLE_TOP_Y, 0.72]
              }
              frame={frame}
              steamStrength={config.mugSteam ?? 0.9}
              showSpoon={config.mugSpoon}
              stirring={config.mugStirring}
            />
          ) : null}
          {config.mugCount === 2 ? (
            <CoffeeMug3D
              position={[0.38, TABLE_TOP_Y, 0.58]}
              rotationY={-0.6}
              frame={frame + 18}
              steamStrength={config.mugSteam ?? 0.9}
            />
          ) : null}
          {config.showSugarJar ? (
            <SugarJar3D position={[0.72, TABLE_TOP_Y, 0.62]} />
          ) : null}
        </>
      ) : null}

      {config.set === 'kosRoom' ? (
        <KosRoomSet3D frame={frame} showDesk={config.showTable ?? true} />
      ) : null}

      {config.set === 'kampungLivingRoom' ? (
        <KampungLivingRoomSet3D
          frame={frame}
          showTable={config.showTable ?? true}
          showClock={config.showClock ?? true}
          tablePhoneMode={config.phoneScreenMode}
          tablePhoneFaceDown={config.phoneFaceDown}
          tablePhoneEndAtFrame={config.phoneEndAtFrame}
        />
      ) : null}

      {config.set === 'phoneCloseUp' ? (
        <PhoneCloseUpDesk
          screenMode={config.phoneScreenMode ?? 'callEnded'}
          frame={frame}
          endAtFrame={config.phoneEndAtFrame ?? 30}
        />
      ) : null}

      {config.set === 'calendarWall' ? (
        <CalendarWallSet3D
          monthLabel={config.calendarMonth ?? 'MARET 2026'}
          circledDays={config.calendarCircledDays ?? []}
          activeDay={config.calendarActiveDay}
          circleProgress={interpolate(
            frame,
            [8, Math.max(20, durationInFrames - 8)],
            [0, 1],
            {
              easing: Easing.inOut(Easing.cubic),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            },
          )}
        />
      ) : null}

      {config.set === 'doctorDesk' ? (
        <DoctorDeskSet3D
          highlightProgress={interpolate(frame, [10, 36], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
        />
      ) : null}

      {config.set === 'wetJacketDoor' ? (
        <WetJacketDoorSet3D frame={frame} />
      ) : null}

      {config.set === 'shiftNotebook' ? (
        <ShiftNotebookSet3D
          highlightProgress={interpolate(frame, [12, 42], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
        />
      ) : null}

      {config.set === 'rainyKos' ? (
        <RainyKosSet3D
          frame={frame}
          showTable={config.showTable ?? true}
          showHelmetOnDesk={config.showHelmetOnDesk}
        />
      ) : null}

      {config.set === 'nightRoadFog' ? (
        <NightRoadFogSet3D
          frame={frame}
          fogDensity={config.fogDensity ?? 1}
          showBridgeAhead={config.showBridgeAhead ?? true}
        />
      ) : null}

      {config.set === 'warungNight' ? (
        <WarungNightSet3D
          frame={frame}
          showTable={config.showTable ?? true}
          tablePhoneMode={config.phoneScreenMode}
        />
      ) : null}

      {config.set === 'mistyBridgeFlashback' ? (
        <MistyBridgeFlashbackSet3D frame={frame} />
      ) : null}

      {config.set === 'horrorKosBedroom' ? (
        <HorrorKosBedroom3D
          frame={frame}
          entityStage={config.entityStage ?? 'none'}
          entityEyeGlow={config.entityEyeGlow ?? 0.75}
          lampFlicker={config.lampFlicker ?? false}
          clockText={config.clockText ?? '01:04'}
          showDesk={config.showTable ?? true}
          deskPhoneMode={config.phoneScreenMode}
        />
      ) : null}

      {config.set === 'kampungHouseHallway' ? (
        <KampungHouseHallway3D
          frame={frame}
          mimicStage={config.mimicStage ?? 'none'}
          mimicEyeGlow={config.mimicEyeGlow ?? 0.9}
          kitchenBulbOn={config.kitchenBulbOn ?? true}
          kitchenFlicker={config.lampFlicker ?? false}
          platesClinking={config.platesClinking ?? false}
        />
      ) : null}

      {config.set === 'kontrakanMirror' ? (
        <KontrakanMirrorSet3D
          frame={frame}
          mirrorMode={config.mirrorMode ?? 'synced'}
          bulbOn={config.kitchenBulbOn ?? true}
          bulbFlicker={config.lampFlicker ?? false}
          showDroppedKey={config.showDroppedKey ?? false}
          mirrorSpeakingWindows={config.mirrorSpeakingWindows}
        />
      ) : null}

      {config.set === 'sleepParalysisKos' ? (
        <SleepParalysisKosSet3D
          frame={frame}
          sleeperMode={config.sleeperMode ?? 'paralyzedDarting'}
          wardrobeMode={config.wardrobeMode ?? 'closed'}
          mattressSink={config.mattressSink ?? false}
          deskPhoneProp={config.deskPhoneProp ?? true}
          clockText={config.clockText ?? '03:15'}
        />
      ) : null}

      {config.set === 'terasRumahPagi' ? (
        <TerasRumahPagiSet3D
          frame={frame}
          propMode={config.porchPropMode ?? 'oldShoesAtDoor'}
          doorOpen={config.porchDoorOpen ?? false}
        />
      ) : null}

      {config.set === 'kamarLemariAyah' ? (
        <KamarLemariAyahSet3D
          frame={frame}
          wardrobeState={config.ayahWardrobeState ?? 'openFull'}
        />
      ) : null}

      {config.set === 'ruangMakanDapurIbuV4' ? (
        <RuangMakanDapurIbuV4
          frame={frame}
          actEra={config.ep10ActEra ?? 'act1Afternoon'}
          foodState={config.ep10FoodState ?? 'wholeFishOnCenter'}
          platterAppearAtFrame={config.ep10PlatterAppearFrame ?? 0}
          stateTransitionFrame={config.ep10StateTransitionFrame ?? 35}
          showDoorwayFrame={config.ep10ShowDoorwayFrame ?? false}
        />
      ) : null}

      {config.set === 'warungMakanSoreV4' ? (
        <WarungMakanSoreSet3D
          frame={frame}
          showCashierFocus={config.ep11CashierFocus ?? false}
        />
      ) : null}

      {config.set === 'dompetKasirMacroV4' ? (
        <DompetKasirMacroSet3D
          frame={frame}
          payStartFrame={config.ep11PayFrames?.[0] ?? 42}
          payEndFrame={config.ep11PayFrames?.[1] ?? 175}
        />
      ) : null}

      {config.set === 'jalanPulangSenjaV4' ? (
        <JalanPulangSenjaSet3D frame={frame} />
      ) : null}

      {config.set === 'restoranHangatV4' ? (
        <RestoranHangatSet3D
          frame={frame}
          slidePlateFrames={config.ep11SlidePlateFrames ?? [250, 340]}
        />
      ) : null}

      {config.set === 'rukoHujanSoreV4' ? (
        <RukoHujanSoreSet3D
          frame={frame}
          seatOpen={config.ep12SeatOpen ?? false}
          showBagasiRaincoat={config.ep12ShowBagasiRaincoat ?? false}
        />
      ) : null}

      {config.set === 'jalanHujanMotorMelajuV4' ? (
        <JalanHujanMotorMelajuSet3D frame={frame}>
          {(config.actorsV4 ?? []).map((actorV4) => (
            <Character3DV4 key={actorV4.id} config={actorV4} frame={frame} />
          ))}
        </JalanHujanMotorMelajuSet3D>
      ) : null}

      {config.set === 'terasRumahHangatHujanV4' ? (
        <TerasRumahHangatHujanSet3D
          frame={frame}
          puddleGrowStartFrame={config.ep12PuddleStartFrame ?? 0}
        />
      ) : null}

      {config.set === 'terasMalamMotorV4' ? (
        <TerasMalamMotorSet3D
          frame={frame}
          curtainPeekOpen={config.ep13CurtainPeekOpen ?? false}
          sideDoorOpen={config.ep13SideDoorOpen ?? false}
          helmetOnMirror={config.ep13HelmetOnMirror ?? false}
          showBriefcaseOnMotor={config.ep13ShowBriefcaseOnMotor ?? true}
          motorRotationY={config.ep13MotorRotationY ?? 0.52}
          windowWarmGlow={config.ep13WindowWarmGlow ?? 0.85}
        />
      ) : null}

      {config.set === 'ruangTamuTiraiV4' ? (
        <RuangTamuTiraiSet3D
          frame={frame}
          curtainParted={config.ep13CurtainParted ?? false}
          frontDoorOpen={config.ep13FrontDoorOpen ?? false}
          showTeaCupOnTable={config.ep13ShowTeaCupOnTable ?? false}
          showKitchenDoorwayFrame={config.ep13ShowKitchenDoorwayFrame ?? false}
        />
      ) : null}

      {config.set === 'amplopPHKMacroV4' ? (
        <AmplopPHKMacroSet3D frame={frame} />
      ) : null}

      {config.set === 'spionLatihanSenyumV4' ? (
        <SpionLatihanSenyumSet3D
          frame={frame}
          smileStartFrame={config.ep13SmileFrames?.[0] ?? 108}
          smileEndFrame={config.ep13SmileFrames?.[1] ?? 218}
        />
      ) : null}

      {config.set === 'kamarKosMalamV4' ? (
        <KamarKosMalamSet3D
          frame={frame}
          clockPastMidnight={config.ep14ClockPastMidnight ?? false}
          knockStartFrame={config.ep14KnockStartFrame}
        />
      ) : null}

      {config.set === 'lorongKosPintu04V4' ? (
        <LorongKosPintu04Set3D
          frame={frame}
          doorPushOpen={config.ep14DoorPushOpen ?? false}
          pushStartFrame={config.ep14PushStartFrame ?? 38}
        />
      ) : null}

      {config.set === 'duaKamarBelahDindingV4' ? (
        <DuaKamarBelahDindingSet3D
          frame={frame}
          splitMode={config.ep14SplitMode ?? 'warmConnected'}
          knockLeftStartFrame={config.ep14KnockLeftStartFrame}
          knockRightStartFrame={config.ep14KnockRightStartFrame}
        />
      ) : null}

      {config.set === 'kamarNenekTunanetraV4' ? (
        <KamarNenekTunanetraSet3D
          frame={frame}
          spilledCupOnFloor={config.ep14SpilledCupOnFloor ?? true}
        />
      ) : null}

      {config.set === 'ruangTamuKakekSoreV4' ? (
        <RuangTamuKakekSoreSet3D
          frame={frame}
          phoneClosedOnTable={config.ep15PhoneClosedOnTable ?? false}
        />
      ) : null}

      {config.set === 'kamarRumahSakitKakekV4' ? (
        <KamarRumahSakitKakekSet3D
          frame={frame}
          handTwitchWarm={config.ep15HandTwitchWarm ?? false}
        />
      ) : null}

      {config.set === 'layarHPKakekMacroV4' ? (
        <LayarHPKakekMacroSet3D
          frame={frame}
          screenMode={config.ep15KakekScreenMode ?? 'noteFocus'}
        />
      ) : null}

      {config.set === 'perempatanLampuMerahV4' ? (
        <PerempatanLampuMerahSet3D
          frame={frame}
          windowRollDown={config.ep16WindowRollDown ?? false}
          rollStartFrame={config.ep16RollStartFrame ?? 18}
        />
      ) : null}

      {config.set === 'kabinMobilInteriorV4' ? (
        <KabinMobilInteriorSet3D
          frame={frame}
          rainyNightOutside={config.ep16RainyNightOutside ?? false}
        />
      ) : null}

      {config.set === 'trotoarHujanKucingV4' ? (
        <TrotoarHujanKucingSet3D
          frame={frame}
          showCatAndRice={config.ep16ShowCatAndRice ?? false}
          catEating={config.ep16CatEating ?? true}
          rainIntensity={config.ep16RainIntensity ?? 1.0}
        />
      ) : null}

      {config.set === 'layarHPOjolMacroV4' ? (
        <LayarHPOjolMacroSet3D
          frame={frame}
          screenMode={config.ep17PhoneScreenMode ?? 'orderIncoming'}
          alertRevealFrame={config.ep17AlertRevealFrame ?? 0}
        />
      ) : null}

      {config.set === 'gerbangPemakamanMalamV4' ? (
        <GerbangPemakamanMalamSet3D
          frame={frame}
          gateSlightlyOpen={config.ep17GateSlightlyOpen ?? true}
        />
      ) : null}

      {config.set === 'jalanSepiMalamOjolV4' ? (
        <JalanSepiMalamOjolSet3D
          frame={frame}
          speed={config.ep17RoadSpeed ?? 1.0}
          showDistantER={config.ep17ShowDistantER ?? false}
        />
      ) : null}

      {config.set === 'spionHororKosongV4' ? (
        <SpionHororKosongSet3D frame={frame} />
      ) : null}

      {config.set === 'lobiIGDRumahSakitV4' ? (
        <LobiIGDRumahSakitSet3D
          frame={frame}
          showKambojaPetals={config.ep17ShowKambojaPetals ?? false}
        />
      ) : null}

      {config.set === 'jalanAlasMalamJawaV4' ? (
        <JalanAlasMalamJawaSet3D
          frame={frame}
          speed={config.ep18RoadSpeed ?? 1.0}
          showDistantTent={config.ep18ShowDistantTent ?? false}
        />
      ) : null}

      {config.set === 'tendaHajatanAlasV4' ? (
        <TendaHajatanAlasSet3D
          frame={frame}
          showParkedMotor={config.ep18ShowParkedMotor ?? true}
        />
      ) : null}

      {config.set === 'ruangTamuJogloSimbahV4' ? (
        <RuangTamuJogloSimbahSet3D
          frame={frame}
          tableBundleMode={config.ep18TableBundleMode ?? 'closed'}
          windowAjar={config.ep18WindowAjar ?? false}
          showWindowGhost={config.ep18ShowWindowGhost ?? false}
        />
      ) : null}

      {config.set === 'bungkusanDaunJatiMacroV4' ? (
        <BungkusanDaunJatiMacroSet3D
          frame={frame}
          unwrapStartFrame={config.ep18UnwrapFrames?.[0] ?? 15}
          unwrapEndFrame={config.ep18UnwrapFrames?.[1] ?? 140}
        />
      ) : null}

      {config.set === 'terasJogloLincakV4' ? (
        <TerasJogloLincakSet3D
          frame={frame}
          timeMood={config.ep19TimeMood ?? 'goldenAfternoon'}
          radioPlaying={config.ep19RadioPlaying ?? true}
          showTeloOnLincak={config.ep19ShowTeloOnLincak ?? false}
        />
      ) : null}

      {config.set === 'kalenderLincakMacroV4' ? (
        <KalenderLincakMacroSet3D frame={frame} />
      ) : null}

      {config.set === 'dapurKetelaRebusV4' ? (
        <DapurKetelaRebusSet3D frame={frame} />
      ) : null}

      {config.set === 'kafeKampusHangatV4' ? (
        <KafeKampusHangatSet3D frame={frame} />
      ) : null}

      {config.set === 'minimarketGalonHujanV4' ? (
        <MinimarketGalonHujanSet3D
          frame={frame}
          rainIntensity={config.ep20RainIntensity ?? 1.0}
          showBackpackOnBench={config.ep20ShowBackpackOnBench ?? true}
          showGorenganBag={config.ep20ShowGorenganBag ?? false}
        />
      ) : null}

      {config.set === 'isiTasObatMacroV4' ? (
        <IsiTasObatMacroSet3D frame={frame} />
      ) : null}

      {config.set === 'kabinTrukMalamAlasV4' ? (
        <KabinTrukMalamAlasSet3D
          frame={frame}
          timeMode={config.ep21CabinTimeMode ?? 'midnightFog'}
          moving={config.ep21CabinMoving ?? true}
        />
      ) : null}

      {config.set === 'angkringanTeplokAlasV4' ? (
        <AngkringanTeplokAlasSet3D
          frame={frame}
          showWarung={config.ep21ShowWarung ?? true}
          timeMode={config.ep21WarungTimeMode ?? 'midnightFog'}
          showParkedTruck={config.ep21ShowParkedTruck ?? true}
        />
      ) : null}

      {config.set === 'jalanAlasLongsorFajarV4' ? (
        <JalanAlasLongsorFajarSet3D frame={frame} />
      ) : null}

      {config.set === 'terasJogloSurupV4' ? (
        <TerasJogloSurupSet3D
          frame={frame}
          timeMode={config.ep22TerasTimeMode ?? 'sandikala'}
        />
      ) : null}

      {config.set === 'gangBeringinSandikalaV4' ? (
        <GangBeringinSandikalaSet3D
          frame={frame}
          timeMode={config.ep22GangTimeMode ?? 'sandikalaCrimson'}
        />
      ) : null}

      {config.set === 'rumpunBambuKaliMalamV4' ? (
        <RumpunBambuKaliMalamSet3D
          frame={frame}
          flashlightSweep={config.ep22FlashlightSweep ?? true}
        />
      ) : null}

      {config.set === 'kamarHotelMalamV4' ? (
        <KamarHotelMalamSet3D
          frame={frame}
          phoneGlowMode={config.ep23PhoneGlowMode ?? 'cctvGreen'}
        />
      ) : null}

      {config.set === 'layarHPCCTVMacroV4' ? (
        <LayarHPCCTVMacroSet3D
          frame={frame}
          screenMode={config.ep23PhoneScreenMode ?? 'alertNotif'}
        />
      ) : null}

      {config.set === 'dapurCCTVSudutAtasV4' ? (
        <DapurCCTVSudutAtasSet3D
          frame={frame}
          fridgeOpenFrames={config.ep23FridgeOpenFrames}
          fridgeCloseFrames={config.ep23FridgeCloseFrames}
        />
      ) : null}

      {config.set === 'kantorOpenSpaceV4' ? (
        <KantorOpenSpaceSet3D
          frame={frame}
          timeMode={config.ep24OfficeTimeMode ?? 'deadlineAfternoon'}
          showCoffeeOnArifDesk={config.ep24ShowCoffeeOnArifDesk ?? false}
          arifLaptopClosed={config.ep24ArifLaptopClosed ?? false}
        />
      ) : null}

      {config.set === 'jamKantorMacroV4' ? (
        <JamKantorMacroSet3D frame={frame} />
      ) : null}

      {config.set === 'depanRumahTerapiSoreV4' ? (
        <DepanRumahTerapiSoreSet3D
          frame={frame}
          doorOpen={config.ep24TherapyDoorOpen ?? true}
        />
      ) : null}

      {config.set === 'interiorLiftKoridor13V4' ? (
        <InteriorLiftKoridor13Set3D
          frame={frame}
          floorLabel={config.ep25FloorLabel ?? '13'}
          doorMode={config.ep25DoorMode ?? 'closed'}
          doorFrames={config.ep25DoorFrames}
          flickerLight={config.ep25FlickerLight ?? false}
          showCorridor={config.ep25ShowCorridor ?? true}
          cctvMode={config.ep25CctvMode ?? false}
        />
      ) : null}

      {config.set === 'panelTombolLiftMacroV4' ? (
        <PanelTombolLiftMacroSet3D
          frame={frame}
          mashCloseButton={config.ep25MashCloseButton ?? false}
        />
      ) : null}

      {config.set === 'lobiSatpamKantorMalamV4' ? (
        <LobiSatpamKantorMalamSet3D frame={frame} />
      ) : null}

      {config.set === 'terasRumahHujanKurirV4' ? (
        <TerasRumahHujanKurirSet3D
          frame={frame}
          showCourierBike={config.ep26ShowCourierBike ?? true}
          showDryParcelOnTable={config.ep26ShowDryParcelOnTable ?? false}
          eveningMood={config.ep26EveningMood ?? 'rainyStorm'}
        />
      ) : null}

      {config.set === 'layarHPRatingKurirMacroV4' ? (
        <LayarHPRatingKurirMacroSet3D
          frame={frame}
          screenMode={config.ep26PhoneScreenMode ?? 'ratingBintangSatu'}
        />
      ) : null}

      {config.set === 'jalanBanjirKurirDorongMotorV4' ? (
        <JalanBanjirKurirDorongMotorSet3D
          frame={frame}
          motorXFrom={config.ep26MotorXFrom ?? -0.65}
          motorXTo={config.ep26MotorXTo ?? 0.45}
          pushFrames={config.ep26PushFrames}
        />
      ) : null}

      {config.set === 'gerbangPosSatpamKompleksV4' ? (
        <GerbangPosSatpamKompleksSet3D
          frame={frame}
          timeMode={config.ep27TimeMode ?? 'brightMorning'}
          showPassingCar={config.ep27ShowPassingCar ?? false}
          carZFrom={config.ep27CarZFrom}
          carZTo={config.ep27CarZTo}
          carFrames={config.ep27CarFrames}
          portalOpen={config.ep27PortalOpen ?? true}
        />
      ) : null}

      {config.set === 'interiorPosSatpamMejaV4' ? (
        <InteriorPosSatpamMejaSet3D
          frame={frame}
          drawerOpen={config.ep27DrawerOpen ?? true}
          showNotebookOnDesk={config.ep27ShowNotebookOnDesk ?? true}
        />
      ) : null}

      {config.set === 'bukuCatatanSatpamMacroV4' ? (
        <BukuCatatanSatpamMacroSet3D frame={frame} />
      ) : null}

      {config.set === 'ruangTamuJadulRumahKecilV4' ? (
        <RuangTamuJadulRumahKecilSet3D
          frame={frame}
          eraMode={config.ep28EraMode ?? 'present'}
          showTravelBag={config.ep28ShowTravelBag ?? true}
          showTeaOnTable={config.ep28ShowTeaOnTable ?? false}
        />
      ) : null}

      {config.set === 'kusenGarisTinggiMacroV4' ? (
        <KusenGarisTinggiMacroSet3D frame={frame} />
      ) : null}

      {config.set === 'kelasSMASoreV4' ? (
        <KelasSMASoreSet3D frame={frame} />
      ) : null}

      {config.set === 'layarHPChatCentangSatuMacroV4' ? (
        <LayarHPChatCentangSatuMacroSet3D
          frame={frame}
          highlightEnd={config.ep29ChatHighlightEnd ?? false}
        />
      ) : null}

      {config.set === 'aulaReuniSMA10TahunV4' ? (
        <AulaReuniSMA10TahunSet3D frame={frame} />
      ) : null}

      {config.set === 'gudangKerjaSenjaBagasV4' ? (
        <GudangKerjaSenjaBagasSet3D frame={frame} />
      ) : null}

      {config.set === 'gudangBerdebuSoreV4' ? (
        <GudangBerdebuSoreSet3D
          frame={frame}
          tapePlaying={config.ep30TapePlaying ?? false}
          showBoxOpen={config.ep30ShowBoxOpen ?? true}
        />
      ) : null}

      {config.set === 'tapeRecorderKasetMacroV4' ? (
        <TapeRecorderKasetMacroSet3D
          frame={frame}
          isPlaying={config.ep30TapePlaying ?? true}
        />
      ) : null}

      {config.set === 'kamarMalamAyahRekamKasetV4' ? (
        <KamarMalamAyahRekamKasetSet3D frame={frame} />
      ) : null}

      {config.set === 'kamarTidurGelapJam2V4' ? (
        <KamarTidurGelapJam2Set3D
          frame={frame}
          lampOn={config.ep31LampOn ?? false}
          phoneGlowOn={config.ep31PhoneGlowOn ?? true}
        />
      ) : null}

      {config.set === 'jamMeja02PagiMacroV4' ? (
        <JamMeja02PagiMacroSet3D frame={frame} />
      ) : null}

      {config.set === 'layarHPChatMamaMacroV4' ? (
        <LayarHPChatMamaMacroSet3D
          frame={frame}
          highlightBottom={config.ep31ChatHighlightBottom ?? false}
        />
      ) : null}

      {config.set === 'gangKampungMalamLampuTerasV4' ? (
        <GangKampungMalamLampuTerasSet3D
          frame={frame}
          porchLightOn={config.ep32PorchLightOn ?? true}
          gateOpenFrames={config.ep32GateOpenFrames}
          gateAlreadyOpen={config.ep32GateAlreadyOpen ?? false}
        />
      ) : null}

      {config.set === 'ruangTamuKursiRotanIbuV4' ? (
        <RuangTamuKursiRotanIbuSet3D
          frame={frame}
          tudungOpen={config.ep32TudungOpen ?? false}
        />
      ) : null}

      {config.set === 'saklarLampuTerasMacroV4' ? (
        <SaklarLampuTerasMacroSet3D
          frame={frame}
          lockFrames={config.ep32LockFrames}
          switchOffFrame={config.ep32SwitchOffFrame}
        />
      ) : null}

      {config.set === 'mejaBelajarSD2000anV4' ? (
        <MejaBelajarSD2000anSet3D frame={frame} />
      ) : null}

      {config.set === 'lemariKamarIbuDewasaV4' ? (
        <LemariKamarIbuDewasaSet3D
          frame={frame}
          drawerOpen={config.ep33DrawerOpen ?? true}
          showNotebookOnTable={config.ep33ShowNotebookOnTable ?? true}
        />
      ) : null}

      {config.set === 'bukuTulisLamaIbuMacroV4' ? (
        <BukuTulisLamaIbuMacroSet3D
          frame={frame}
          highlightTwist={config.ep33HighlightTwist ?? true}
        />
      ) : null}

      {config.set === 'mejaMakanEmpatOrangKontrakanV4' ? (
        <MejaMakanEmpatOrangKontrakanSet3D
          frame={frame}
          fourFullPlates={config.ep34FourFullPlates ?? false}
        />
      ) : null}

      {config.set === 'dapurSempitKontrakanV4' ? (
        <DapurSempitKontrakanSet3D
          frame={frame}
          showLoneBrothPlate={config.ep34ShowLoneBrothPlate ?? false}
        />
      ) : null}

      {config.set === 'panciLaukKosongMacroV4' ? (
        <PanciLaukKosongMacroSet3D
          frame={frame}
          scrapeFrames={config.ep34ScrapeFrames}
        />
      ) : null}

      {config.set === 'terminalBusMalamPerantauanV4' ? (
        <TerminalBusMalamPerantauanSet3D
          frame={frame}
          busDeparting={config.ep35BusDeparting ?? false}
        />
      ) : null}

      {config.set === 'kamarKosSempitPerantauV4' ? (
        <KamarKosSempitPerantauSet3D
          frame={frame}
          showUnwrappedBundle={config.ep35ShowUnwrappedBundle ?? false}
        />
      ) : null}

      {config.set === 'bungkusanSapuTanganCatatanMacroV4' ? (
        <BungkusanSapuTanganCatatanMacroSet3D
          frame={frame}
          highlightNote={config.ep35HighlightNote ?? true}
        />
      ) : null}

      {config.set !== 'jalanHujanMotorMelajuV4'
        ? (config.actorsV4 ?? []).map((actorV4) => (
            <Character3DV4 key={actorV4.id} config={actorV4} frame={frame} />
          ))
        : null}

      {(config.actors ?? []).map((actor) => {
        const currentMood =
          actor.moodAfter && frame >= actor.moodAfter.atLocalFrame
            ? actor.moodAfter.mood
            : actor.mood;
        const isSpeaking = (actor.speakingWindows ?? []).some(
          ([s, e]) => frame >= s && frame <= e,
        );
        return (
          <Stickman3D
            key={actor.id}
            role={actor.role}
            position={actor.position}
            rotationY={actor.rotationY}
            scale={actor.scale}
            mood={currentMood}
            armPose={actor.armPose}
            frame={frame}
            blinkOffset={actor.blinkOffset}
            isSpeaking={isSpeaking}
            headYaw={actor.headYaw}
            headPitch={actor.headPitch}
            headRoll={actor.headRoll}
            headMotion={actor.headMotion}
            eyeLookX={actor.eyeLookX}
            eyeLookY={actor.eyeLookY}
            bodyLeanX={actor.bodyLeanX}
            bodyLeanZ={actor.bodyLeanZ}
            actionProgress={actionProgress}
            aged={actor.aged}
            heldPhoneScreen={actor.heldPhoneScreen}
            heldPhoneEndAtFrame={actor.heldPhoneEndAtFrame}
            teary={actor.teary}
            showLegs={actor.showLegs}
            phoneCyanGlow={actor.phoneCyanGlow}
            forcedBlinkAt={actor.forcedBlinkAt}
            uncannyGrin={actor.uncannyGrin}
          />
        );
      })}
    </ThreeCanvas>
  );
};
