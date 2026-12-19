import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 18 (Misteri & Horor Jawa V5 — Bahasa Indonesia Tutur Sepuh Kalem Ramah):
 * "GAMELAN TENGAH MALAM: HAJATAN MISTERIUS DI PINGGIR HUTAN" (G1)
 * - Bahasa Indonesia natural dengan sapaan hangat Jawa (Simbah, Le, Ngger, matur nuwun) & pembawaan kalem ramah
 * - 4 Set 3D: Jalan Hutan Jati -> Tenda Hajatan Jawa + Gamelan & Janur -> Ruang Tamu Joglo Simbah -> Macro Bungkusan Daun Jati & Kembang Setaman
 */
export const EPISODE_GAMELAN_TENGAH_WENGI: EpisodeConfig = {
  id: 'GamelanTengahWengi',
  title: {
    line1: 'GAMELAN TENGAH MALAM',
    line2: 'Hajatan Misterius di Pinggir Hutan',
  },
  coverThumbnail: {
    src: 'assets/covers/ep018-bg.png',
    badge: 'EP 18 • MISTERI JAWA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/gamelan-tengah-wengi/vo.mp3',
  bgmSrc: 'assets/gamelan-tengah-wengi/bgm.mp3',
  bgmVolume: 0.15,
  // Signature Silence Drop saat tangan gemetar membuka tali bambu bungkusan daun jati hingga gong twist
  bgmSilenceRange: [2762, 3195],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..359): Motor bebek membelah jalan sepi hutan jati jam 1 malam, suara gamelan pelan ===
    {
      id: 's01-jalan-alas-jati-suara-gamelan',
      durationInFrames: 359,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanAlasMalamJawaV4',
        lighting: 'v4RainyRoadHeadlight',
        ep18RoadSpeed: 1.0,
        ep18ShowDistantTent: true,
        camFrom: [1.65, 1.28, 1.38],
        camTo: [1.38, 1.2, 0.92],
        camArcY: 0.04,
        lookFrom: [0.0, 0.96, -0.08],
        lookTo: [0.0, 0.98, 0.08],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-mulih-rantau-1',
            role: 'pemudaRantauJawa',
            position: [0, 0, -0.04],
            rotationY: 0,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'thoughtful',
            headYaw: 0.16,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 2 (Global 359..682): Tiba di tikungan berkabut — tenda hajatan kuning & janur melengkung! ===
    {
      id: 's02-tenda-hajatan-pinggir-alas',
      durationInFrames: 323,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tendaHajatanAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep18ShowParkedMotor: true,
        camFrom: [-1.18, 1.65, 3.65],
        camTo: [-0.62, 1.5, 2.95],
        camArcX: 0.12,
        lookFrom: [-0.25, 1.25, -1.25],
        lookTo: [-0.2, 1.18, -1.15],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-berhenti-tenda-2',
            role: 'pemudaRantauJawa',
            position: [0.538, 0, 0.845],
            rotationY: -0.48,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'surprised',
            headYaw: 0.25,
            blinkOffset: 24,
          },
          {
            id: 'tamu-diam-1',
            role: 'tamuHajatanPucat',
            position: [-1.75, 0, -1.4],
            rotationY: 0.08,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            blinkOffset: 999,
          },
          {
            id: 'tamu-diam-2',
            role: 'tamuHajatanPucat',
            position: [-0.95, 0, -1.4],
            rotationY: 0.0,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            blinkOffset: 999,
          },
          {
            id: 'tamu-diam-3',
            role: 'tamuHajatanPucat',
            position: [-0.15, 0, -1.4],
            rotationY: -0.06,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 3 (Global 682..952): Tamu-tamu duduk kaku membisu di bawah bohlam kuning & gong gamelan ===
    {
      id: 's03-tamu-hajatan-meneng-kabeh',
      durationInFrames: 270,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tendaHajatanAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep18ShowParkedMotor: false,
        camFrom: [-1.45, 1.38, 1.25],
        camTo: [0.35, 1.34, 1.15],
        camArcZ: 0.12,
        lookFrom: [-0.85, 1.04, -1.45],
        lookTo: [0.25, 1.04, -1.55],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'tamu-diam-s3-1',
            role: 'tamuHajatanPucat',
            position: [-1.75, 0, -1.4],
            rotationY: 0.05,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            headPitch: 0.08,
            blinkOffset: 999,
          },
          {
            id: 'tamu-diam-s3-2',
            role: 'tamuHajatanPucat',
            position: [-0.95, 0, -1.4],
            rotationY: 0.0,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            headPitch: 0.08,
            blinkOffset: 999,
          },
          {
            id: 'tamu-diam-s3-3',
            role: 'tamuHajatanPucat',
            position: [-0.15, 0, -1.4],
            rotationY: -0.05,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            headPitch: 0.08,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 4 (Global 952..1306): Ibu Kebaya mendekati motor & menyapa "Mampir makan dulu ya, Le..." ===
    {
      id: 's04-ibu-kebaya-mendekat-nyapa',
      durationInFrames: 354,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tendaHajatanAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep18ShowParkedMotor: true,
        camFrom: [-0.62, 1.46, 3.22],
        camTo: [-0.28, 1.36, 2.88],
        camArcX: 0.06,
        lookFrom: [0.12, 1.05, 0.1],
        lookTo: [0.18, 1.04, 0.62],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-disapa-kebaya',
            role: 'pemudaRantauJawa',
            position: [0.538, 0, 0.845],
            rotationY: -0.48,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 215, mood: 'surprised' },
            headYaw: 0.52,
            blinkOffset: 30,
          },
          {
            id: 'ibu-kebaya-berjalan-mendekat',
            role: 'ibuKebayaPucat',
            walkFrom: [-0.45, 0, -0.95],
            position: [-0.18, 0, 0.62],
            walkRotationYFrom: 0.25,
            rotationY: 0.82,
            scale: 0.96,
            posture: 'stand',
            action: 'walk',
            walkFrames: [14, 215],
            propHeld: 'teakLeafBundle',
            speakingWindows: [[235, 342]],
            mood: 'warmSmile',
            headPitch: 0.06,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1306..1636): Ibu Kebaya menyerahkan bungkusan daun jati sedingin es ===
    {
      id: 's05-serahkan-bungkusan-godhong-jati',
      durationInFrames: 330,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tendaHajatanAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep18ShowParkedMotor: true,
        camFrom: [-0.25, 1.32, 2.38],
        camTo: [0.02, 1.24, 2.02],
        camArcY: 0.02,
        lookFrom: [0.16, 1.02, 0.65],
        lookTo: [0.2, 0.98, 0.72],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-terima-berkat-dingin',
            role: 'pemudaRantauJawa',
            position: [0.538, 0, 0.845],
            rotationY: -0.48,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'surprised',
            headYaw: 0.55,
            headPitch: 0.14,
            blinkOffset: 16,
          },
          {
            id: 'ibu-kebaya-ulurkan-berkat',
            role: 'ibuKebayaPucat',
            position: [-0.14, 0, 0.66],
            rotationY: 1.08,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'teakLeafBundle',
            mood: 'warmSmile',
            headPitch: 0.05,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1636..1986): Memacu motor pulang — saat melirik spion, tenda & lampu kuning hilang! ===
    {
      id: 's06-tancap-gas-tenda-ilang',
      durationInFrames: 350,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanAlasMalamJawaV4',
        lighting: 'v4RainyRoadHeadlight',
        ep18RoadSpeed: 1.75,
        ep18ShowDistantTent: false,
        camFrom: [-0.95, 1.36, 1.65],
        camTo: [-0.72, 1.28, 1.25],
        camArcX: -0.05,
        lookFrom: [0.05, 1.06, -0.45],
        lookTo: [0.15, 1.12, -2.5],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-ngebut-noleh-spion',
            role: 'pemudaRantauJawa',
            position: [0, 0, -0.04],
            rotationY: 0,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'surprised',
            headYaw: -0.35,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1986..2242): Sampai di rumah, Simbah Putri duduk sabar menunggu — bungkusan ditaruh meja ===
    {
      id: 's07-tekan-omah-ruang-tamu-simbah',
      durationInFrames: 256,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJogloSimbahV4',
        lighting: 'cozyNight',
        ep18TableBundleMode: 'closed',
        ep18WindowAjar: false,
        ep18ShowWindowGhost: false,
        camFrom: [0.95, 1.48, 2.38],
        camTo: [0.58, 1.36, 1.92],
        camArcX: -0.06,
        lookFrom: [-0.08, 0.96, -0.15],
        lookTo: [-0.1, 0.92, -0.12],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'simbah-putri-nunggu-7',
            role: 'simbahPutri',
            position: [-0.62, 0, -0.62],
            rotationY: 0.42,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            headPitch: 0.06,
            blinkOffset: 20,
          },
          {
            id: 'pemuda-selehake-berkat-7',
            role: 'pemudaRantauJawa',
            walkFrom: [1.12, 0, 0.65],
            position: [0.58, 0, 0.25],
            walkRotationYFrom: -1.25,
            rotationY: -1.18,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [6, 118],
            mood: 'thoughtful',
            headPitch: 0.14,
            blinkOffset: 38,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2242..2536): Cerita soal hajatan — seketika wajah Simbah pucat terpaku menatap bungkusan! ===
    {
      id: 's08-simbah-pucet-mendelik',
      durationInFrames: 294,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJogloSimbahV4',
        lighting: 'cozyNight',
        ep18TableBundleMode: 'closed',
        ep18WindowAjar: false,
        ep18ShowWindowGhost: false,
        camFrom: [0.22, 1.24, 1.05],
        camTo: [-0.08, 1.18, 0.72],
        camArcY: 0.02,
        lookFrom: [-0.52, 0.96, -0.52],
        lookTo: [-0.56, 0.98, -0.56],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'simbah-putri-kaget-pucet',
            role: 'simbahPutri',
            position: [-0.62, 0, -0.62],
            rotationY: 0.42,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitBedStartled',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 119, mood: 'surprised' },
            headPitch: 0.14,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2536..2762): Dialog Simbah — "Kamu tadi tidak makan di sana kan, Ngger?" ===
    {
      id: 's09-dialog-simbah-prapatan-alas',
      durationInFrames: 226,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJogloSimbahV4',
        lighting: 'cozyNight',
        ep18TableBundleMode: 'closed',
        ep18WindowAjar: false,
        ep18ShowWindowGhost: false,
        camFrom: [0.18, 1.2, 0.96],
        camTo: [0.02, 1.16, 0.78],
        camArcX: -0.02,
        lookFrom: [-0.56, 1.0, -0.58],
        lookTo: [-0.58, 1.02, -0.6],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'simbah-putri-dialog-ngger',
            role: 'simbahPutri',
            position: [-0.62, 0, -0.62],
            rotationY: 0.48,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[5, 213]],
            mood: 'surprised',
            headPitch: 0.04,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2762..2975): Tangan gemetar pelan-pelan membuka tali bambu bungkusan daun jati ===
    {
      id: 's10-macro-bukak-tali-pring',
      durationInFrames: 213,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'bungkusanDaunJatiMacroV4',
        lighting: 'cozyNight',
        ep18UnwrapFrames: [65, 206],
        camFrom: [0.0, 1.24, 0.82],
        camTo: [0.0, 1.04, 0.64],
        camArcX: 0.02,
        lookFrom: [0.0, 0.06, 0.0],
        lookTo: [0.0, 0.06, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 11 (Global 2975..3191): TWIST MACRO — Daun kering busuk & KEMBANG SETAMAN! ===
    {
      id: 's11-twist-kembang-setaman',
      durationInFrames: 216,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'bungkusanDaunJatiMacroV4',
        lighting: 'cozyNight',
        ep18UnwrapFrames: [-100, -10],
        camFrom: [0.0, 1.06, 0.62],
        camTo: [0.0, 0.84, 0.44],
        camArcY: -0.02,
        lookFrom: [0.0, 0.04, 0.0],
        lookTo: [0.0, 0.04, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 12 (Global 3179..3450, dissolve 12f -> 271f): STINGER — Jendela terbuka + sosok Ibu Kebaya menatap dari kabut ===
    {
      id: 's12-stinger-jendela-suara-gamelan-cedhak',
      durationInFrames: 271,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJogloSimbahV4',
        lighting: 'horrorFog',
        ep18TableBundleMode: 'openFlowers',
        ep18WindowAjar: true,
        ep18ShowWindowGhost: true,
        camFrom: [0.22, 1.48, 0.72],
        camTo: [0.32, 1.66, -0.45],
        camArcY: 0.03,
        lookFrom: [0.32, 1.56, -1.6],
        lookTo: [0.35, 1.62, -2.85],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-kebaya-intip-jendela-stinger',
            role: 'ibuKebayaPucat',
            position: [0.35, 0.34, -2.85],
            rotationY: 0.0,
            scale: 1.0,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            headPitch: 0.04,
            blinkOffset: 999,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-motor-alas-1',
      src: 'assets/gamelan-tengah-wengi/sfx/moped_forest_ride.mp3',
      startFrame: 4,
      durationInFrames: 375,
      volume: 0.36,
    },
    {
      id: 'sfx-gamelan-kabut-1',
      src: 'assets/gamelan-tengah-wengi/sfx/gamelan_distant_mist.mp3',
      startFrame: 225,
      durationInFrames: 420,
      volume: 0.46,
    },
    {
      id: 'sfx-gamelan-kabut-2',
      src: 'assets/gamelan-tengah-wengi/sfx/gamelan_distant_mist.mp3',
      startFrame: 645,
      durationInFrames: 420,
      volume: 0.48,
    },
    {
      id: 'sfx-alas-jangkrik-1',
      src: 'assets/gamelan-tengah-wengi/sfx/forest_night_crickets_wind.mp3',
      startFrame: 359,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-gamelan-kabut-3',
      src: 'assets/gamelan-tengah-wengi/sfx/gamelan_distant_mist.mp3',
      startFrame: 1065,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-motor-alas-ngebut',
      src: 'assets/gamelan-tengah-wengi/sfx/moped_forest_ride.mp3',
      startFrame: 1636,
      durationInFrames: 345,
      volume: 0.44,
    },
    {
      id: 'sfx-bukak-godhong-jati',
      src: 'assets/gamelan-tengah-wengi/sfx/teak_leaf_unwrap_crinkle.mp3',
      startFrame: 2828,
      durationInFrames: 82,
      volume: 0.62,
    },
    {
      id: 'sfx-gong-horror-kembang-setaman',
      src: 'assets/gamelan-tengah-wengi/sfx/javanese_gong_horror_sting.mp3',
      startFrame: 2975,
      durationInFrames: 102,
      volume: 0.68,
    },
    {
      id: 'sfx-angin-jendela-gamelan-cedhak',
      src: 'assets/gamelan-tengah-wengi/sfx/night_window_wind_gamelan.mp3',
      startFrame: 3205,
      durationInFrames: 112,
      volume: 0.62,
    },
  ],
  words: [
  {
    "text": "WAKTU",
    "startFrame": 5,
    "endFrame": 15
  },
  {
    "text": "ITU",
    "startFrame": 15,
    "endFrame": 26
  },
  {
    "text": "SEKITAR",
    "startFrame": 26,
    "endFrame": 38
  },
  {
    "text": "JAM",
    "startFrame": 38,
    "endFrame": 45
  },
  {
    "text": "SATU",
    "startFrame": 45,
    "endFrame": 52,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 52,
    "endFrame": 83,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 83,
    "endFrame": 90
  },
  {
    "text": "PULANG",
    "startFrame": 90,
    "endFrame": 101
  },
  {
    "text": "DARI",
    "startFrame": 101,
    "endFrame": 108
  },
  {
    "text": "RANTAU",
    "startFrame": 108,
    "endFrame": 124
  },
  {
    "text": "NAIK",
    "startFrame": 124,
    "endFrame": 132
  },
  {
    "text": "MOTOR",
    "startFrame": 132,
    "endFrame": 148
  },
  {
    "text": "MELEWATI",
    "startFrame": 148,
    "endFrame": 163
  },
  {
    "text": "JALAN",
    "startFrame": 163,
    "endFrame": 172
  },
  {
    "text": "SEPI",
    "startFrame": 172,
    "endFrame": 186
  },
  {
    "text": "DI",
    "startFrame": 186,
    "endFrame": 190
  },
  {
    "text": "PINGGIR",
    "startFrame": 190,
    "endFrame": 196
  },
  {
    "text": "HUTAN",
    "startFrame": 196,
    "endFrame": 205,
    "highlight": true
  },
  {
    "text": "JATI",
    "startFrame": 205,
    "endFrame": 237,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 237,
    "endFrame": 244
  },
  {
    "text": "KEJAUHAN",
    "startFrame": 244,
    "endFrame": 270
  },
  {
    "text": "TERDENGAR",
    "startFrame": 270,
    "endFrame": 284
  },
  {
    "text": "ALUNAN",
    "startFrame": 284,
    "endFrame": 296
  },
  {
    "text": "GAMELAN",
    "startFrame": 296,
    "endFrame": 312,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 312,
    "endFrame": 317
  },
  {
    "text": "PELAN",
    "startFrame": 317,
    "endFrame": 331
  },
  {
    "text": "SEKALI",
    "startFrame": 331,
    "endFrame": 359
  },
  {
    "text": "HATIKU",
    "startFrame": 359,
    "endFrame": 371
  },
  {
    "text": "SEMPAT",
    "startFrame": 371,
    "endFrame": 380
  },
  {
    "text": "HERAN",
    "startFrame": 380,
    "endFrame": 410
  },
  {
    "text": "MALAM",
    "startFrame": 410,
    "endFrame": 420,
    "highlight": true
  },
  {
    "text": "SELARUT",
    "startFrame": 420,
    "endFrame": 437
  },
  {
    "text": "INI",
    "startFrame": 437,
    "endFrame": 455
  },
  {
    "text": "KOK",
    "startFrame": 455,
    "endFrame": 460
  },
  {
    "text": "MASIH",
    "startFrame": 460,
    "endFrame": 467
  },
  {
    "text": "ADA",
    "startFrame": 467,
    "endFrame": 472
  },
  {
    "text": "WARGA",
    "startFrame": 472,
    "endFrame": 485
  },
  {
    "text": "PUNYA",
    "startFrame": 485,
    "endFrame": 492
  },
  {
    "text": "HAJATAN",
    "startFrame": 492,
    "endFrame": 505,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 505,
    "endFrame": 509
  },
  {
    "text": "DEKAT",
    "startFrame": 509,
    "endFrame": 517,
    "highlight": true
  },
  {
    "text": "HUTAN",
    "startFrame": 517,
    "endFrame": 548,
    "highlight": true
  },
  {
    "text": "BEGITU",
    "startFrame": 548,
    "endFrame": 560
  },
  {
    "text": "SAMPAI",
    "startFrame": 560,
    "endFrame": 572
  },
  {
    "text": "DI",
    "startFrame": 572,
    "endFrame": 575
  },
  {
    "text": "TIKUNGAN",
    "startFrame": 575,
    "endFrame": 605
  },
  {
    "text": "TERNYATA",
    "startFrame": 605,
    "endFrame": 623
  },
  {
    "text": "BENAR",
    "startFrame": 623,
    "endFrame": 635
  },
  {
    "text": "ADA",
    "startFrame": 635,
    "endFrame": 642
  },
  {
    "text": "TENDA",
    "startFrame": 642,
    "endFrame": 649,
    "highlight": true
  },
  {
    "text": "HAJATAN",
    "startFrame": 649,
    "endFrame": 670,
    "highlight": true
  },
  {
    "text": "LAMPUNYA",
    "startFrame": 685,
    "endFrame": 707
  },
  {
    "text": "KUNING",
    "startFrame": 707,
    "endFrame": 721,
    "highlight": true
  },
  {
    "text": "REMANG-REMANG",
    "startFrame": 721,
    "endFrame": 758
  },
  {
    "text": "TAMUNYA",
    "startFrame": 758,
    "endFrame": 772
  },
  {
    "text": "BANYAK",
    "startFrame": 772,
    "endFrame": 784
  },
  {
    "text": "YANG",
    "startFrame": 784,
    "endFrame": 790
  },
  {
    "text": "DUDUK",
    "startFrame": 790,
    "endFrame": 813
  },
  {
    "text": "TAPI",
    "startFrame": 813,
    "endFrame": 825
  },
  {
    "text": "ANEHNYA",
    "startFrame": 825,
    "endFrame": 855
  },
  {
    "text": "SEMUA",
    "startFrame": 855,
    "endFrame": 865
  },
  {
    "text": "DIAM",
    "startFrame": 865,
    "endFrame": 873,
    "highlight": true
  },
  {
    "text": "SAJA",
    "startFrame": 873,
    "endFrame": 899
  },
  {
    "text": "TIDAK",
    "startFrame": 899,
    "endFrame": 907
  },
  {
    "text": "ADA",
    "startFrame": 907,
    "endFrame": 911
  },
  {
    "text": "YANG",
    "startFrame": 911,
    "endFrame": 915
  },
  {
    "text": "MENGOBROL",
    "startFrame": 915,
    "endFrame": 952
  },
  {
    "text": "BELUM",
    "startFrame": 952,
    "endFrame": 959
  },
  {
    "text": "SEMPAT",
    "startFrame": 959,
    "endFrame": 969
  },
  {
    "text": "PUTAR",
    "startFrame": 969,
    "endFrame": 978
  },
  {
    "text": "BALIK",
    "startFrame": 978,
    "endFrame": 999
  },
  {
    "text": "SEORANG",
    "startFrame": 999,
    "endFrame": 1016
  },
  {
    "text": "IBU",
    "startFrame": 1016,
    "endFrame": 1023
  },
  {
    "text": "BERKEBAYA",
    "startFrame": 1023,
    "endFrame": 1040,
    "highlight": true
  },
  {
    "text": "LAWAS",
    "startFrame": 1040,
    "endFrame": 1053
  },
  {
    "text": "BERJALAN",
    "startFrame": 1053,
    "endFrame": 1069
  },
  {
    "text": "PELAN",
    "startFrame": 1069,
    "endFrame": 1080
  },
  {
    "text": "MENGHAMPIRIKU",
    "startFrame": 1080,
    "endFrame": 1114
  },
  {
    "text": "LALU",
    "startFrame": 1114,
    "endFrame": 1123
  },
  {
    "text": "MENYAPA",
    "startFrame": 1123,
    "endFrame": 1137
  },
  {
    "text": "DENGAN",
    "startFrame": 1137,
    "endFrame": 1144
  },
  {
    "text": "RAMAH",
    "startFrame": 1144,
    "endFrame": 1172
  },
  {
    "text": "MAMPIR",
    "startFrame": 1187,
    "endFrame": 1198
  },
  {
    "text": "MAKAN",
    "startFrame": 1198,
    "endFrame": 1206,
    "highlight": true
  },
  {
    "text": "DULU",
    "startFrame": 1206,
    "endFrame": 1215
  },
  {
    "text": "YA",
    "startFrame": 1215,
    "endFrame": 1224
  },
  {
    "text": "LE",
    "startFrame": 1224,
    "endFrame": 1240,
    "highlight": true
  },
  {
    "text": "MUMPUNG",
    "startFrame": 1240,
    "endFrame": 1250
  },
  {
    "text": "LAUKNYA",
    "startFrame": 1250,
    "endFrame": 1262
  },
  {
    "text": "MASIH",
    "startFrame": 1262,
    "endFrame": 1269
  },
  {
    "text": "HANGAT",
    "startFrame": 1269,
    "endFrame": 1292,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1310,
    "endFrame": 1319
  },
  {
    "text": "MENOLAK",
    "startFrame": 1319,
    "endFrame": 1335
  },
  {
    "text": "SECARA",
    "startFrame": 1335,
    "endFrame": 1345
  },
  {
    "text": "HALUS",
    "startFrame": 1345,
    "endFrame": 1363
  },
  {
    "text": "KARENA",
    "startFrame": 1363,
    "endFrame": 1372
  },
  {
    "text": "SUDAH",
    "startFrame": 1372,
    "endFrame": 1379
  },
  {
    "text": "KEMALAMAN",
    "startFrame": 1379,
    "endFrame": 1415
  },
  {
    "text": "NAMUN",
    "startFrame": 1415,
    "endFrame": 1432
  },
  {
    "text": "IBU",
    "startFrame": 1432,
    "endFrame": 1439
  },
  {
    "text": "ITU",
    "startFrame": 1439,
    "endFrame": 1447
  },
  {
    "text": "TETAP",
    "startFrame": 1447,
    "endFrame": 1459
  },
  {
    "text": "MEMBERIKAN",
    "startFrame": 1459,
    "endFrame": 1472
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 1472,
    "endFrame": 1488
  },
  {
    "text": "DAUN",
    "startFrame": 1488,
    "endFrame": 1497,
    "highlight": true
  },
  {
    "text": "JATI",
    "startFrame": 1497,
    "endFrame": 1507,
    "highlight": true
  },
  {
    "text": "KE",
    "startFrame": 1507,
    "endFrame": 1510
  },
  {
    "text": "TANGANKU",
    "startFrame": 1510,
    "endFrame": 1542
  },
  {
    "text": "RASANYA",
    "startFrame": 1542,
    "endFrame": 1559
  },
  {
    "text": "DINGIN",
    "startFrame": 1559,
    "endFrame": 1570,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 1570,
    "endFrame": 1594
  },
  {
    "text": "SEPERTI",
    "startFrame": 1594,
    "endFrame": 1607
  },
  {
    "text": "ES",
    "startFrame": 1607,
    "endFrame": 1636,
    "highlight": true
  },
  {
    "text": "SESUDAH",
    "startFrame": 1636,
    "endFrame": 1648
  },
  {
    "text": "MENGUCAP",
    "startFrame": 1648,
    "endFrame": 1662
  },
  {
    "text": "MATUR",
    "startFrame": 1662,
    "endFrame": 1673,
    "highlight": true
  },
  {
    "text": "NUWUN",
    "startFrame": 1673,
    "endFrame": 1694,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1694,
    "endFrame": 1703
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 1703,
    "endFrame": 1720
  },
  {
    "text": "MEMACU",
    "startFrame": 1720,
    "endFrame": 1736
  },
  {
    "text": "MOTOR",
    "startFrame": 1736,
    "endFrame": 1743
  },
  {
    "text": "PULANG",
    "startFrame": 1743,
    "endFrame": 1769
  },
  {
    "text": "TAPI",
    "startFrame": 1769,
    "endFrame": 1784
  },
  {
    "text": "WAKTU",
    "startFrame": 1784,
    "endFrame": 1792
  },
  {
    "text": "MELIRIK",
    "startFrame": 1792,
    "endFrame": 1804
  },
  {
    "text": "SPION",
    "startFrame": 1804,
    "endFrame": 1832,
    "highlight": true
  },
  {
    "text": "TENDA",
    "startFrame": 1832,
    "endFrame": 1846,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1846,
    "endFrame": 1854
  },
  {
    "text": "LAMPU",
    "startFrame": 1854,
    "endFrame": 1860
  },
  {
    "text": "KUNING",
    "startFrame": 1860,
    "endFrame": 1871,
    "highlight": true
  },
  {
    "text": "TADI",
    "startFrame": 1871,
    "endFrame": 1879
  },
  {
    "text": "SUDAH",
    "startFrame": 1879,
    "endFrame": 1890
  },
  {
    "text": "HILANG",
    "startFrame": 1890,
    "endFrame": 1909,
    "highlight": true
  },
  {
    "text": "TINGGAL",
    "startFrame": 1909,
    "endFrame": 1922
  },
  {
    "text": "GELAPNYA",
    "startFrame": 1922,
    "endFrame": 1935,
    "highlight": true
  },
  {
    "text": "HUTAN",
    "startFrame": 1935,
    "endFrame": 1946,
    "highlight": true
  },
  {
    "text": "JATI",
    "startFrame": 1946,
    "endFrame": 1975,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 1991,
    "endFrame": 2005
  },
  {
    "text": "DI",
    "startFrame": 2005,
    "endFrame": 2011
  },
  {
    "text": "RUMAH",
    "startFrame": 2011,
    "endFrame": 2032
  },
  {
    "text": "SIMBAH",
    "startFrame": 2032,
    "endFrame": 2041,
    "highlight": true
  },
  {
    "text": "PUTRI",
    "startFrame": 2041,
    "endFrame": 2055
  },
  {
    "text": "TERNYATA",
    "startFrame": 2055,
    "endFrame": 2072
  },
  {
    "text": "MASIH",
    "startFrame": 2072,
    "endFrame": 2079
  },
  {
    "text": "DUDUK",
    "startFrame": 2079,
    "endFrame": 2089
  },
  {
    "text": "SABAR",
    "startFrame": 2089,
    "endFrame": 2104
  },
  {
    "text": "MENUNGGUKU",
    "startFrame": 2104,
    "endFrame": 2123
  },
  {
    "text": "DI",
    "startFrame": 2123,
    "endFrame": 2126
  },
  {
    "text": "RUANG",
    "startFrame": 2126,
    "endFrame": 2134
  },
  {
    "text": "TAMU",
    "startFrame": 2134,
    "endFrame": 2161
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 2161,
    "endFrame": 2176
  },
  {
    "text": "BERKAT",
    "startFrame": 2176,
    "endFrame": 2188,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2188,
    "endFrame": 2197
  },
  {
    "text": "KULETAKKAN",
    "startFrame": 2197,
    "endFrame": 2216
  },
  {
    "text": "DI",
    "startFrame": 2216,
    "endFrame": 2221
  },
  {
    "text": "MEJA",
    "startFrame": 2221,
    "endFrame": 2242
  },
  {
    "text": "LALU",
    "startFrame": 2242,
    "endFrame": 2254
  },
  {
    "text": "AKU",
    "startFrame": 2254,
    "endFrame": 2262
  },
  {
    "text": "BERCERITA",
    "startFrame": 2262,
    "endFrame": 2279
  },
  {
    "text": "SOAL",
    "startFrame": 2279,
    "endFrame": 2289
  },
  {
    "text": "HAJATAN",
    "startFrame": 2289,
    "endFrame": 2305,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2305,
    "endFrame": 2309
  },
  {
    "text": "PEREMPATAN",
    "startFrame": 2309,
    "endFrame": 2323
  },
  {
    "text": "HUTAN",
    "startFrame": 2323,
    "endFrame": 2333,
    "highlight": true
  },
  {
    "text": "TADI",
    "startFrame": 2333,
    "endFrame": 2361
  },
  {
    "text": "SEKETIKA",
    "startFrame": 2361,
    "endFrame": 2381
  },
  {
    "text": "WAJAH",
    "startFrame": 2381,
    "endFrame": 2392
  },
  {
    "text": "SIMBAH",
    "startFrame": 2392,
    "endFrame": 2405,
    "highlight": true
  },
  {
    "text": "PUCAT",
    "startFrame": 2405,
    "endFrame": 2427,
    "highlight": true
  },
  {
    "text": "MATANYA",
    "startFrame": 2427,
    "endFrame": 2442
  },
  {
    "text": "TERPAKU",
    "startFrame": 2442,
    "endFrame": 2457,
    "highlight": true
  },
  {
    "text": "MENATAP",
    "startFrame": 2457,
    "endFrame": 2471
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 2471,
    "endFrame": 2485
  },
  {
    "text": "DAUN",
    "startFrame": 2485,
    "endFrame": 2492,
    "highlight": true
  },
  {
    "text": "JATI",
    "startFrame": 2492,
    "endFrame": 2502,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2502,
    "endFrame": 2525
  },
  {
    "text": "KAMU",
    "startFrame": 2541,
    "endFrame": 2552
  },
  {
    "text": "TADI",
    "startFrame": 2552,
    "endFrame": 2560
  },
  {
    "text": "TIDAK",
    "startFrame": 2560,
    "endFrame": 2566
  },
  {
    "text": "MAKAN",
    "startFrame": 2566,
    "endFrame": 2574,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2574,
    "endFrame": 2577
  },
  {
    "text": "SANA",
    "startFrame": 2577,
    "endFrame": 2588
  },
  {
    "text": "KAN",
    "startFrame": 2588,
    "endFrame": 2594
  },
  {
    "text": "NGGER",
    "startFrame": 2594,
    "endFrame": 2618,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2618,
    "endFrame": 2622
  },
  {
    "text": "PEREMPATAN",
    "startFrame": 2622,
    "endFrame": 2638
  },
  {
    "text": "HUTAN",
    "startFrame": 2638,
    "endFrame": 2651,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2651,
    "endFrame": 2668
  },
  {
    "text": "SUDAH",
    "startFrame": 2668,
    "endFrame": 2677
  },
  {
    "text": "PULUHAN",
    "startFrame": 2677,
    "endFrame": 2689,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 2689,
    "endFrame": 2703,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 2703,
    "endFrame": 2710
  },
  {
    "text": "ADA",
    "startFrame": 2710,
    "endFrame": 2714
  },
  {
    "text": "RUMAH",
    "startFrame": 2714,
    "endFrame": 2723
  },
  {
    "text": "WARGA",
    "startFrame": 2723,
    "endFrame": 2747
  },
  {
    "text": "TANGANKU",
    "startFrame": 2767,
    "endFrame": 2788
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2788,
    "endFrame": 2800
  },
  {
    "text": "GEMETAR",
    "startFrame": 2800,
    "endFrame": 2831,
    "highlight": true
  },
  {
    "text": "TALI",
    "startFrame": 2831,
    "endFrame": 2839
  },
  {
    "text": "BAMBU",
    "startFrame": 2839,
    "endFrame": 2851
  },
  {
    "text": "PADA",
    "startFrame": 2851,
    "endFrame": 2859
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 2859,
    "endFrame": 2872
  },
  {
    "text": "ITU",
    "startFrame": 2872,
    "endFrame": 2885
  },
  {
    "text": "KUBUKA",
    "startFrame": 2885,
    "endFrame": 2903
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 2903,
    "endFrame": 2925
  },
  {
    "text": "DI",
    "startFrame": 2925,
    "endFrame": 2928
  },
  {
    "text": "HADAPAN",
    "startFrame": 2928,
    "endFrame": 2940
  },
  {
    "text": "SIMBAH",
    "startFrame": 2940,
    "endFrame": 2975,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 2975,
    "endFrame": 2999
  },
  {
    "text": "ISINYA",
    "startFrame": 2999,
    "endFrame": 3013
  },
  {
    "text": "BUKAN",
    "startFrame": 3013,
    "endFrame": 3018
  },
  {
    "text": "NASI",
    "startFrame": 3018,
    "endFrame": 3027,
    "highlight": true
  },
  {
    "text": "BERKAT",
    "startFrame": 3027,
    "endFrame": 3053,
    "highlight": true
  },
  {
    "text": "MELAINKAN",
    "startFrame": 3053,
    "endFrame": 3069
  },
  {
    "text": "DAUN",
    "startFrame": 3069,
    "endFrame": 3077,
    "highlight": true
  },
  {
    "text": "KERING",
    "startFrame": 3077,
    "endFrame": 3088,
    "highlight": true
  },
  {
    "text": "BUSUK",
    "startFrame": 3088,
    "endFrame": 3107,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 3107,
    "endFrame": 3113
  },
  {
    "text": "KEMBANG",
    "startFrame": 3113,
    "endFrame": 3123,
    "highlight": true
  },
  {
    "text": "SETAMAN",
    "startFrame": 3123,
    "endFrame": 3141,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 3141,
    "endFrame": 3146
  },
  {
    "text": "BAUNYA",
    "startFrame": 3146,
    "endFrame": 3158
  },
  {
    "text": "MENYENGAT",
    "startFrame": 3158,
    "endFrame": 3191,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 3191,
    "endFrame": 3199
  },
  {
    "text": "LUAR",
    "startFrame": 3199,
    "endFrame": 3206
  },
  {
    "text": "JENDELA",
    "startFrame": 3206,
    "endFrame": 3230,
    "highlight": true
  },
  {
    "text": "ANGIN",
    "startFrame": 3230,
    "endFrame": 3243
  },
  {
    "text": "MALAM",
    "startFrame": 3243,
    "endFrame": 3251,
    "highlight": true
  },
  {
    "text": "BEREMBUS",
    "startFrame": 3251,
    "endFrame": 3270
  },
  {
    "text": "DINGIN",
    "startFrame": 3270,
    "endFrame": 3296,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 3296,
    "endFrame": 3303
  },
  {
    "text": "SUARA",
    "startFrame": 3303,
    "endFrame": 3312
  },
  {
    "text": "GAMELAN",
    "startFrame": 3312,
    "endFrame": 3326,
    "highlight": true
  },
  {
    "text": "TADI",
    "startFrame": 3326,
    "endFrame": 3338
  },
  {
    "text": "TERDENGAR",
    "startFrame": 3338,
    "endFrame": 3350
  },
  {
    "text": "LAGI",
    "startFrame": 3350,
    "endFrame": 3374
  },
  {
    "text": "SEMAKIN",
    "startFrame": 3374,
    "endFrame": 3385
  },
  {
    "text": "DEKAT",
    "startFrame": 3385,
    "endFrame": 3408,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 5,
    "endFrame": 38,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "sekitar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 38,
    "endFrame": 83,
    "tokens": [
      {
        "text": "jam",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": true
      },
      {
        "text": "malam,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 83,
    "endFrame": 108,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": false
      },
      {
        "text": "dari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 108,
    "endFrame": 148,
    "tokens": [
      {
        "text": "rantau",
        "highlight": false
      },
      {
        "text": "naik",
        "highlight": false
      },
      {
        "text": "motor",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 148,
    "endFrame": 186,
    "tokens": [
      {
        "text": "melewati",
        "highlight": false
      },
      {
        "text": "jalan",
        "highlight": false
      },
      {
        "text": "sepi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 186,
    "endFrame": 196,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "pinggir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 196,
    "endFrame": 237,
    "tokens": [
      {
        "text": "hutan",
        "highlight": true
      },
      {
        "text": "jati.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 237,
    "endFrame": 270,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "kejauhan,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 270,
    "endFrame": 312,
    "tokens": [
      {
        "text": "terdengar",
        "highlight": false
      },
      {
        "text": "alunan",
        "highlight": false
      },
      {
        "text": "gamelan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 312,
    "endFrame": 359,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "sekali.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 359,
    "endFrame": 410,
    "tokens": [
      {
        "text": "Hatiku",
        "highlight": false
      },
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "heran...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 410,
    "endFrame": 455,
    "tokens": [
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "selarut",
        "highlight": false
      },
      {
        "text": "ini,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 455,
    "endFrame": 472,
    "tokens": [
      {
        "text": "kok",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 472,
    "endFrame": 505,
    "tokens": [
      {
        "text": "warga",
        "highlight": false
      },
      {
        "text": "punya",
        "highlight": false
      },
      {
        "text": "hajatan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 505,
    "endFrame": 548,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dekat",
        "highlight": true
      },
      {
        "text": "hutan?",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 548,
    "endFrame": 572,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "sampai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 572,
    "endFrame": 605,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "tikungan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 605,
    "endFrame": 642,
    "tokens": [
      {
        "text": "ternyata",
        "highlight": false
      },
      {
        "text": "benar",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 642,
    "endFrame": 676,
    "tokens": [
      {
        "text": "tenda",
        "highlight": true
      },
      {
        "text": "hajatan.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 685,
    "endFrame": 758,
    "tokens": [
      {
        "text": "Lampunya",
        "highlight": false
      },
      {
        "text": "kuning",
        "highlight": true
      },
      {
        "text": "remang-remang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 758,
    "endFrame": 784,
    "tokens": [
      {
        "text": "Tamunya",
        "highlight": false
      },
      {
        "text": "banyak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 784,
    "endFrame": 813,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "duduk,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 813,
    "endFrame": 855,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "anehnya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 855,
    "endFrame": 899,
    "tokens": [
      {
        "text": "semua",
        "highlight": false
      },
      {
        "text": "diam",
        "highlight": true
      },
      {
        "text": "saja,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 899,
    "endFrame": 911,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 911,
    "endFrame": 952,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "mengobrol.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 952,
    "endFrame": 969,
    "tokens": [
      {
        "text": "Belum",
        "highlight": false
      },
      {
        "text": "sempat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 969,
    "endFrame": 999,
    "tokens": [
      {
        "text": "putar",
        "highlight": false
      },
      {
        "text": "balik,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 999,
    "endFrame": 1023,
    "tokens": [
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "ibu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1023,
    "endFrame": 1069,
    "tokens": [
      {
        "text": "berkebaya",
        "highlight": true
      },
      {
        "text": "lawas",
        "highlight": false
      },
      {
        "text": "berjalan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1069,
    "endFrame": 1114,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "menghampiriku,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1114,
    "endFrame": 1137,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "menyapa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1137,
    "endFrame": 1178,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "ramah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1187,
    "endFrame": 1215,
    "tokens": [
      {
        "text": "Mampir",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "dulu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1215,
    "endFrame": 1240,
    "tokens": [
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Le...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1240,
    "endFrame": 1262,
    "tokens": [
      {
        "text": "mumpung",
        "highlight": false
      },
      {
        "text": "lauknya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1262,
    "endFrame": 1298,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "hangat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1310,
    "endFrame": 1335,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "menolak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1335,
    "endFrame": 1372,
    "tokens": [
      {
        "text": "secara",
        "highlight": false
      },
      {
        "text": "halus",
        "highlight": false
      },
      {
        "text": "karena",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1372,
    "endFrame": 1415,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "kemalaman.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1415,
    "endFrame": 1447,
    "tokens": [
      {
        "text": "Namun",
        "highlight": false
      },
      {
        "text": "ibu",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1447,
    "endFrame": 1488,
    "tokens": [
      {
        "text": "tetap",
        "highlight": false
      },
      {
        "text": "memberikan",
        "highlight": false
      },
      {
        "text": "bungkusan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1488,
    "endFrame": 1507,
    "tokens": [
      {
        "text": "daun",
        "highlight": true
      },
      {
        "text": "jati",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1507,
    "endFrame": 1542,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "tanganku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1542,
    "endFrame": 1594,
    "tokens": [
      {
        "text": "Rasanya",
        "highlight": false
      },
      {
        "text": "dingin",
        "highlight": true
      },
      {
        "text": "sekali,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1594,
    "endFrame": 1636,
    "tokens": [
      {
        "text": "seperti",
        "highlight": false
      },
      {
        "text": "es.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1636,
    "endFrame": 1662,
    "tokens": [
      {
        "text": "Sesudah",
        "highlight": false
      },
      {
        "text": "mengucap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1662,
    "endFrame": 1694,
    "tokens": [
      {
        "text": "matur",
        "highlight": true
      },
      {
        "text": "nuwun,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1694,
    "endFrame": 1736,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "pelan-pelan",
        "highlight": false
      },
      {
        "text": "memacu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1736,
    "endFrame": 1769,
    "tokens": [
      {
        "text": "motor",
        "highlight": false
      },
      {
        "text": "pulang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1769,
    "endFrame": 1792,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "waktu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1792,
    "endFrame": 1832,
    "tokens": [
      {
        "text": "melirik",
        "highlight": false
      },
      {
        "text": "spion...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1832,
    "endFrame": 1854,
    "tokens": [
      {
        "text": "tenda",
        "highlight": true
      },
      {
        "text": "dan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1854,
    "endFrame": 1879,
    "tokens": [
      {
        "text": "lampu",
        "highlight": false
      },
      {
        "text": "kuning",
        "highlight": true
      },
      {
        "text": "tadi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1879,
    "endFrame": 1909,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "hilang,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1909,
    "endFrame": 1935,
    "tokens": [
      {
        "text": "tinggal",
        "highlight": false
      },
      {
        "text": "gelapnya",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1935,
    "endFrame": 1981,
    "tokens": [
      {
        "text": "hutan",
        "highlight": true
      },
      {
        "text": "jati.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1991,
    "endFrame": 2032,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "rumah,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2032,
    "endFrame": 2072,
    "tokens": [
      {
        "text": "Simbah",
        "highlight": true
      },
      {
        "text": "Putri",
        "highlight": false
      },
      {
        "text": "ternyata",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2072,
    "endFrame": 2104,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "sabar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2104,
    "endFrame": 2126,
    "tokens": [
      {
        "text": "menungguku",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2126,
    "endFrame": 2161,
    "tokens": [
      {
        "text": "ruang",
        "highlight": false
      },
      {
        "text": "tamu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2161,
    "endFrame": 2197,
    "tokens": [
      {
        "text": "Bungkusan",
        "highlight": false
      },
      {
        "text": "berkat",
        "highlight": true
      },
      {
        "text": "itu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2197,
    "endFrame": 2242,
    "tokens": [
      {
        "text": "kuletakkan",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "meja,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2242,
    "endFrame": 2279,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "bercerita",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2279,
    "endFrame": 2309,
    "tokens": [
      {
        "text": "soal",
        "highlight": false
      },
      {
        "text": "hajatan",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2309,
    "endFrame": 2361,
    "tokens": [
      {
        "text": "perempatan",
        "highlight": false
      },
      {
        "text": "hutan",
        "highlight": true
      },
      {
        "text": "tadi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2361,
    "endFrame": 2392,
    "tokens": [
      {
        "text": "Seketika",
        "highlight": false
      },
      {
        "text": "wajah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2392,
    "endFrame": 2427,
    "tokens": [
      {
        "text": "Simbah",
        "highlight": true
      },
      {
        "text": "pucat,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2427,
    "endFrame": 2457,
    "tokens": [
      {
        "text": "matanya",
        "highlight": false
      },
      {
        "text": "terpaku",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2457,
    "endFrame": 2492,
    "tokens": [
      {
        "text": "menatap",
        "highlight": false
      },
      {
        "text": "bungkusan",
        "highlight": false
      },
      {
        "text": "daun",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2492,
    "endFrame": 2531,
    "tokens": [
      {
        "text": "jati",
        "highlight": true
      },
      {
        "text": "itu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2541,
    "endFrame": 2566,
    "tokens": [
      {
        "text": "Kamu",
        "highlight": false
      },
      {
        "text": "tadi",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2566,
    "endFrame": 2588,
    "tokens": [
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sana",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2588,
    "endFrame": 2618,
    "tokens": [
      {
        "text": "kan,",
        "highlight": false
      },
      {
        "text": "Ngger?",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2618,
    "endFrame": 2638,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "perempatan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2638,
    "endFrame": 2668,
    "tokens": [
      {
        "text": "hutan",
        "highlight": true
      },
      {
        "text": "itu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2668,
    "endFrame": 2689,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "puluhan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2689,
    "endFrame": 2714,
    "tokens": [
      {
        "text": "tahun",
        "highlight": true
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2714,
    "endFrame": 2753,
    "tokens": [
      {
        "text": "rumah",
        "highlight": false
      },
      {
        "text": "warga...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2767,
    "endFrame": 2831,
    "tokens": [
      {
        "text": "Tanganku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "gemetar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2831,
    "endFrame": 2859,
    "tokens": [
      {
        "text": "Tali",
        "highlight": false
      },
      {
        "text": "bambu",
        "highlight": false
      },
      {
        "text": "pada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2859,
    "endFrame": 2903,
    "tokens": [
      {
        "text": "bungkusan",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "kubuka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2903,
    "endFrame": 2928,
    "tokens": [
      {
        "text": "pelan-pelan",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2928,
    "endFrame": 2975,
    "tokens": [
      {
        "text": "hadapan",
        "highlight": false
      },
      {
        "text": "Simbah...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2975,
    "endFrame": 3018,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "isinya",
        "highlight": false
      },
      {
        "text": "bukan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3018,
    "endFrame": 3053,
    "tokens": [
      {
        "text": "nasi",
        "highlight": true
      },
      {
        "text": "berkat,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3053,
    "endFrame": 3088,
    "tokens": [
      {
        "text": "melainkan",
        "highlight": false
      },
      {
        "text": "daun",
        "highlight": true
      },
      {
        "text": "kering",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3088,
    "endFrame": 3123,
    "tokens": [
      {
        "text": "busuk",
        "highlight": true
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kembang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3123,
    "endFrame": 3146,
    "tokens": [
      {
        "text": "setaman",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3146,
    "endFrame": 3191,
    "tokens": [
      {
        "text": "baunya",
        "highlight": false
      },
      {
        "text": "menyengat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3191,
    "endFrame": 3230,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "luar",
        "highlight": false
      },
      {
        "text": "jendela,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3230,
    "endFrame": 3251,
    "tokens": [
      {
        "text": "angin",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3251,
    "endFrame": 3296,
    "tokens": [
      {
        "text": "berembus",
        "highlight": false
      },
      {
        "text": "dingin...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3296,
    "endFrame": 3326,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "suara",
        "highlight": false
      },
      {
        "text": "gamelan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3326,
    "endFrame": 3374,
    "tokens": [
      {
        "text": "tadi",
        "highlight": false
      },
      {
        "text": "terdengar",
        "highlight": false
      },
      {
        "text": "lagi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3374,
    "endFrame": 3422,
    "tokens": [
      {
        "text": "semakin",
        "highlight": false
      },
      {
        "text": "dekat.",
        "highlight": true
      }
    ]
  }
],
};
