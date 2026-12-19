import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 19 (Renungan Jawa V5 — Bahasa Indonesia Tutur Sepuh Kalem Ramah):
 * "LINCAK MBAH KAKUNG: SUDAH MAKAN BELUM, NGGER?" (G4)
 * - Bahasa Indonesia natural dengan sapaan hangat Jawa (Mbah Kakung, Ngger, lincak) & pembawaan kalem ramah
 * - 3 Set 3D: Teras Joglo Lincak Bambu + Radio Tua -> Macro Kalender "Cucuku pulang" -> Dapur Ubi Rebus Pagi
 */
export const EPISODE_LINCAK_MBAH_KAKUNG: EpisodeConfig = {
  id: 'LincakMbahKakung',
  title: {
    line1: 'LINCAK MBAH KAKUNG',
    line2: 'Sudah Makan Belum, Ngger?',
  },
  coverThumbnail: {
    src: 'assets/covers/ep019-bg.png',
    badge: 'EP 19 • RENUNGAN JAWA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/lincak-mbah-kakung/vo.mp3',
  bgmSrc: 'assets/lincak-mbah-kakung/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat menemukan kalender "Cucuku pulang" & mendengar penuturan Bu Dhe
  bgmSilenceRange: [1441, 2196],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..299): Sore emas di teras rumah Jawa — Mbah Kakung duduk tenang di lincak samping radio tua ===
    {
      id: 's01-mbah-kakung-lenggah-lincak',
      durationInFrames: 299,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4GoldenAfternoon',
        ep19TimeMood: 'goldenAfternoon',
        ep19RadioPlaying: true,
        ep19ShowTeloOnLincak: false,
        camFrom: [0.95, 1.48, 2.75],
        camTo: [0.42, 1.32, 2.15],
        camArcX: -0.08,
        lookFrom: [-0.22, 0.94, -0.45],
        lookTo: [-0.2, 0.92, -0.45],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-kakung-sore-1',
            role: 'mbahKakungJawa',
            position: [-0.28, 0, -0.46],
            rotationY: 0.18,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            headYaw: 0.14,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 2 (Global 299..605): Cucu datang — Mbah Kakung menyapa hangat "Sudah makan belum, Ngger?" ===
    {
      id: 's02-mbah-nyapa-wis-mangan-durung',
      durationInFrames: 306,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4GoldenAfternoon',
        ep19TimeMood: 'goldenAfternoon',
        ep19RadioPlaying: true,
        ep19ShowTeloOnLincak: true,
        camFrom: [1.18, 1.36, 2.38],
        camTo: [0.78, 1.28, 1.92],
        camArcY: 0.03,
        lookFrom: [-0.08, 0.96, -0.22],
        lookTo: [-0.14, 0.96, -0.35],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-kakung-nyapa-2',
            role: 'mbahKakungJawa',
            position: [-0.28, 0, -0.46],
            rotationY: 0.45,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[172, 295]],
            mood: 'happy',
            headYaw: 0.18,
            blinkOffset: 26,
          },
          {
            id: 'cucu-datang-kota-2',
            role: 'anakDewasa',
            walkFrom: [1.15, 0, 1.25],
            position: [0.55, 0, 0.42],
            walkRotationYFrom: -0.95,
            rotationY: -0.95,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 138],
            wearBackpack: true,
            mood: 'neutral',
            headPitch: 0.1,
            blinkOffset: 42,
          },
        ],
      },
    },

    // === SHOT 3 (Global 605..911): Cucu jawab singkat sambil melirik HP lalu masuk kamar; Mbah tersenyum sabar ===
    {
      id: 's03-cucu-mlebu-kamar-dolanan-hp',
      durationInFrames: 306,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4GoldenAfternoon',
        ep19TimeMood: 'goldenAfternoon',
        ep19RadioPlaying: true,
        ep19ShowTeloOnLincak: true,
        camFrom: [-0.45, 1.38, 2.35],
        camTo: [0.15, 1.32, 2.05],
        camArcX: 0.06,
        lookFrom: [0.22, 0.98, -0.58],
        lookTo: [0.35, 0.98, -0.78],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-kakung-senyum-sabar-3',
            role: 'mbahKakungJawa',
            position: [-0.28, 0, -0.46],
            rotationY: 0.72,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            moodAfter: { atLocalFrame: 175, mood: 'thoughtful' },
            headYaw: 0.25,
            blinkOffset: 22,
          },
          {
            id: 'cucu-jalan-masuk-pintu-3',
            role: 'anakDewasa',
            walkFrom: [0.55, 0, 0.35],
            position: [1.05, 0, -1.18],
            walkRotationYFrom: -2.8,
            rotationY: -2.85,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [20, 235],
            propHeld: 'flipPhone',
            wearBackpack: true,
            mood: 'neutral',
            headPitch: 0.24,
            blinkOffset: 38,
          },
        ],
      },
    },

    // === SHOT 4 (Global 899..1213, dissolve 12f -> 314f): TIME-SKIP — Lincak bambu kosong, Mbah Kakung sudah tiada ===
    {
      id: 's04-lincak-pring-katon-suwung',
      durationInFrames: 314,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4RainySlateAfternoon',
        ep19TimeMood: 'overcastQuiet',
        ep19RadioPlaying: false,
        ep19ShowTeloOnLincak: false,
        camFrom: [0.88, 1.48, 2.75],
        camTo: [0.38, 1.32, 2.08],
        camArcX: -0.05,
        lookFrom: [-0.22, 0.82, -0.48],
        lookTo: [-0.22, 0.76, -0.48],
        fov: 45,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 5 (Global 1213..1441): Cucu berdiri di dekat lincak kosong, menatap kalender di tiang kayu ===
    {
      id: 's05-mripat-mandheg-ning-kalender',
      durationInFrames: 228,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4RainySlateAfternoon',
        ep19TimeMood: 'overcastQuiet',
        ep19RadioPlaying: false,
        ep19ShowTeloOnLincak: false,
        camFrom: [0.45, 1.44, 1.98],
        camTo: [-0.32, 1.48, 1.42],
        camArcY: 0.04,
        lookFrom: [-0.95, 1.24, -0.35],
        lookTo: [-1.45, 1.46, -0.35],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-lihat-kalender-5',
            role: 'anakDewasa',
            walkFrom: [-0.35, 0, 0.42],
            position: [-0.92, 0, 0.18],
            walkRotationYFrom: -0.85,
            rotationY: -1.15,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 105],
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 135, mood: 'surprised' },
            headPitch: -0.1,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1441..1756): TWIST MACRO KALENDER — Tanggal merah dilingkari pensil: "Cucuku pulang" ===
    {
      id: 's06-macro-kalender-putuku-bali',
      durationInFrames: 315,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kalenderLincakMacroV4',
        lighting: 'overcastRain',
        camFrom: [0.02, 0.08, 2.02],
        camTo: [0.0, 0.04, 1.66],
        camArcX: -0.02,
        lookFrom: [0.0, 0.04, 0.0],
        lookTo: [0.0, 0.02, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 7 (Global 1756..2200): Bu Dhe tetangga menghampiri — "Setiap tanggal merah, Mbahmu bangun pagi merebus ubi..." ===
    {
      id: 's07-budhe-crita-tanggal-abang',
      durationInFrames: 444,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4RainySlateAfternoon',
        ep19TimeMood: 'overcastQuiet',
        ep19RadioPlaying: false,
        ep19ShowTeloOnLincak: false,
        camFrom: [-0.62, 1.38, 2.38],
        camTo: [-0.28, 1.32, 1.94],
        camArcX: 0.05,
        lookFrom: [-0.08, 1.04, 0.18],
        lookTo: [0.05, 1.04, 0.18],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-dengar-budhe-7',
            role: 'anakDewasa',
            position: [-0.55, 0, 0.18],
            rotationY: 1.15,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.08,
            blinkOffset: 20,
          },
          {
            id: 'budhe-tetangga-crita-7',
            role: 'buDheTetangga',
            walkFrom: [1.15, 0, 0.45],
            position: [0.35, 0, 0.22],
            walkRotationYFrom: -1.25,
            rotationY: -1.18,
            scale: 0.95,
            posture: 'stand',
            action: 'walk',
            walkFrames: [10, 145],
            speakingWindows: [[191, 430]],
            mood: 'thoughtful',
            headPitch: 0.05,
            blinkOffset: 36,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2188..2474, dissolve 12f -> 286f): FLASHBACK PAGI — Mbah Kakung menata ubi rebus hangat di dapur ===
    {
      id: 's08-flashback-pawon-telo-godhog',
      durationInFrames: 286,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'dapurKetelaRebusV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [0.95, 1.46, 2.08],
        camTo: [0.46, 1.24, 1.48],
        camArcX: -0.08,
        lookFrom: [-0.05, 0.92, -0.15],
        lookTo: [0.04, 0.84, 0.02],
        fov: 43,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-kakung-pawon-8',
            role: 'mbahKakungJawa',
            position: [-0.08, 0, -0.58],
            rotationY: 0.12,
            scale: 0.96,
            posture: 'stand',
            action: 'placePlatterOnTable',
            actionFrames: [20, 185],
            mood: 'warmSmile',
            headPitch: 0.2,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2474..2767): FLASHBACK SORE — Mbah Kakung duduk sendirian sampai maghrib, piring ubi masih utuh ===
    {
      id: 's09-flashback-mbah-nunggu-dhewekan',
      durationInFrames: 293,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4WarungDuskWarm',
        ep19TimeMood: 'warmSunset',
        ep19RadioPlaying: true,
        ep19ShowTeloOnLincak: true,
        camFrom: [-0.95, 1.38, 2.28],
        camTo: [-0.42, 1.24, 1.78],
        camArcX: 0.06,
        lookFrom: [-0.32, 0.88, -0.45],
        lookTo: [-0.38, 0.84, -0.45],
        fov: 43,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-kakung-nunggu-surup-9',
            role: 'mbahKakungJawa',
            position: [-0.22, 0, -0.46],
            rotationY: 0.16,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            headYaw: 0.24,
            headPitch: 0.08,
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2755..3056, dissolve 12f -> 301f): Kembali ke masa kini — Cucu menangis memeluk kalender di lincak kosong ===
    {
      id: 's10-cucu-nangis-meluk-kalender',
      durationInFrames: 301,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4RainySlateAfternoon',
        ep19TimeMood: 'overcastQuiet',
        ep19RadioPlaying: false,
        ep19ShowTeloOnLincak: false,
        camFrom: [0.42, 1.28, 1.56],
        camTo: [0.18, 1.18, 1.18],
        camArcY: 0.02,
        lookFrom: [-0.26, 0.92, -0.46],
        lookTo: [-0.26, 0.92, -0.46],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-nangis-lincak-10',
            role: 'anakDewasa',
            position: [-0.26, 0, -0.46],
            rotationY: 0.12,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitCryHoldPhone',
            propHeld: 'foldedCalendar',
            mood: 'moved',
            teary: true,
            headPitch: 0.2,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 11 (Global 3056..3277): Cucu menoleh haru menatap radio kayu tua di samping lincak ===
    {
      id: 's11-usap-radio-tuwa-kangen',
      durationInFrames: 221,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4WarungDuskWarm',
        ep19TimeMood: 'warmSunset',
        ep19RadioPlaying: false,
        ep19ShowTeloOnLincak: false,
        camFrom: [-0.32, 1.16, 1.48],
        camTo: [0.05, 1.08, 1.16],
        camArcX: 0.04,
        lookFrom: [0.12, 0.78, -0.48],
        lookTo: [0.22, 0.74, -0.48],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-tatap-radio-11',
            role: 'anakDewasa',
            position: [-0.22, 0, -0.46],
            rotationY: 0.55,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'moved',
            teary: true,
            headYaw: -0.25,
            headPitch: 0.18,
            blinkOffset: 36,
          },
        ],
      },
    },

    // === SHOT 12 (Global 3265..3612, dissolve 12f -> 347f): Pull-back senja emas hangat — Duduklah sebentar di sampingnya ===
    {
      id: 's12-penutup-senja-lincak-hangat',
      durationInFrames: 347,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloLincakV4',
        lighting: 'v4GoldenAfternoon',
        ep19TimeMood: 'warmSunset',
        ep19RadioPlaying: true,
        ep19ShowTeloOnLincak: false,
        camFrom: [0.35, 1.28, 1.92],
        camTo: [0.95, 1.62, 3.25],
        camArcY: 0.08,
        lookFrom: [-0.2, 0.92, -0.46],
        lookTo: [-0.15, 1.06, -0.65],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-duduk-tenang-akhir-12',
            role: 'anakDewasa',
            position: [-0.24, 0, -0.46],
            rotationY: 0.15,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            headYaw: 0.14,
            blinkOffset: 22,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-desa-sore-radio-1',
      src: 'assets/lincak-mbah-kakung/sfx/village_afternoon_birds_radio.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-desa-sore-radio-2',
      src: 'assets/lincak-mbah-kakung/sfx/village_afternoon_birds_radio.mp3',
      startFrame: 424,
      durationInFrames: 420,
      volume: 0.34,
    },
    {
      id: 'sfx-angin-teras-suwung-1',
      src: 'assets/lincak-mbah-kakung/sfx/quiet_empty_porch_breeze.mp3',
      startFrame: 911,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-sentuh-kalender-kertas',
      src: 'assets/lincak-mbah-kakung/sfx/paper_calendar_page_touch.mp3',
      startFrame: 1448,
      durationInFrames: 66,
      volume: 0.58,
    },
    {
      id: 'sfx-pawon-telo-mengukus',
      src: 'assets/lincak-mbah-kakung/sfx/morning_kitchen_kettle_steam.mp3',
      startFrame: 2215,
      durationInFrames: 82,
      volume: 0.52,
    },
    {
      id: 'sfx-derit-lincak-duduk',
      src: 'assets/lincak-mbah-kakung/sfx/bamboo_lincak_creak.mp3',
      startFrame: 2775,
      durationInFrames: 66,
      volume: 0.54,
    },
    {
      id: 'sfx-senja-jangkrik-hangat',
      src: 'assets/lincak-mbah-kakung/sfx/soft_evening_crickets_warm.mp3',
      startFrame: 3200,
      durationInFrames: 420,
      volume: 0.38,
    },
  ],
  words: [
  {
    "text": "SETIAP",
    "startFrame": 5,
    "endFrame": 19
  },
  {
    "text": "KALI",
    "startFrame": 19,
    "endFrame": 29
  },
  {
    "text": "AKU",
    "startFrame": 29,
    "endFrame": 36
  },
  {
    "text": "PULANG",
    "startFrame": 36,
    "endFrame": 44,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 44,
    "endFrame": 50
  },
  {
    "text": "KOTA",
    "startFrame": 50,
    "endFrame": 77
  },
  {
    "text": "MBAH",
    "startFrame": 77,
    "endFrame": 84,
    "highlight": true
  },
  {
    "text": "KAKUNG",
    "startFrame": 84,
    "endFrame": 101,
    "highlight": true
  },
  {
    "text": "PASTI",
    "startFrame": 101,
    "endFrame": 114
  },
  {
    "text": "SUDAH",
    "startFrame": 114,
    "endFrame": 122
  },
  {
    "text": "DUDUK",
    "startFrame": 122,
    "endFrame": 132
  },
  {
    "text": "TENANG",
    "startFrame": 132,
    "endFrame": 143
  },
  {
    "text": "DI",
    "startFrame": 143,
    "endFrame": 147
  },
  {
    "text": "LINCAK",
    "startFrame": 147,
    "endFrame": 157,
    "highlight": true
  },
  {
    "text": "BAMBU",
    "startFrame": 157,
    "endFrame": 168,
    "highlight": true
  },
  {
    "text": "DEPAN",
    "startFrame": 168,
    "endFrame": 175
  },
  {
    "text": "RUMAH",
    "startFrame": 175,
    "endFrame": 201
  },
  {
    "text": "MENYALAKAN",
    "startFrame": 201,
    "endFrame": 220
  },
  {
    "text": "RADIO",
    "startFrame": 220,
    "endFrame": 227,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 227,
    "endFrame": 243
  },
  {
    "text": "SAMBIL",
    "startFrame": 243,
    "endFrame": 255
  },
  {
    "text": "MEMANDANG",
    "startFrame": 255,
    "endFrame": 267
  },
  {
    "text": "JALAN",
    "startFrame": 267,
    "endFrame": 299
  },
  {
    "text": "BELUM",
    "startFrame": 299,
    "endFrame": 306
  },
  {
    "text": "SEMPAT",
    "startFrame": 306,
    "endFrame": 317
  },
  {
    "text": "AKU",
    "startFrame": 317,
    "endFrame": 323
  },
  {
    "text": "MELEPAS",
    "startFrame": 323,
    "endFrame": 334
  },
  {
    "text": "SEPATU",
    "startFrame": 334,
    "endFrame": 359
  },
  {
    "text": "KALIMAT",
    "startFrame": 359,
    "endFrame": 372
  },
  {
    "text": "PERTAMA",
    "startFrame": 372,
    "endFrame": 385
  },
  {
    "text": "YANG",
    "startFrame": 385,
    "endFrame": 390
  },
  {
    "text": "KELUAR",
    "startFrame": 390,
    "endFrame": 401
  },
  {
    "text": "DARI",
    "startFrame": 401,
    "endFrame": 408
  },
  {
    "text": "MULUT",
    "startFrame": 408,
    "endFrame": 417
  },
  {
    "text": "MBAH",
    "startFrame": 417,
    "endFrame": 427,
    "highlight": true
  },
  {
    "text": "SELALU",
    "startFrame": 427,
    "endFrame": 443
  },
  {
    "text": "SAMA",
    "startFrame": 443,
    "endFrame": 457
  },
  {
    "text": "SUDAH",
    "startFrame": 471,
    "endFrame": 481
  },
  {
    "text": "MAKAN",
    "startFrame": 481,
    "endFrame": 493,
    "highlight": true
  },
  {
    "text": "BELUM",
    "startFrame": 493,
    "endFrame": 498
  },
  {
    "text": "NGGER",
    "startFrame": 498,
    "endFrame": 523,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 523,
    "endFrame": 530
  },
  {
    "text": "MBAH",
    "startFrame": 530,
    "endFrame": 540,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 540,
    "endFrame": 549
  },
  {
    "text": "MEREBUSKAN",
    "startFrame": 549,
    "endFrame": 566
  },
  {
    "text": "UBI",
    "startFrame": 566,
    "endFrame": 574,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 574,
    "endFrame": 592,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 609,
    "endFrame": 617
  },
  {
    "text": "CUMA",
    "startFrame": 617,
    "endFrame": 625
  },
  {
    "text": "MENJAWAB",
    "startFrame": 625,
    "endFrame": 637
  },
  {
    "text": "SINGKAT",
    "startFrame": 637,
    "endFrame": 665
  },
  {
    "text": "SUDAH",
    "startFrame": 665,
    "endFrame": 674
  },
  {
    "text": "MBAH",
    "startFrame": 674,
    "endFrame": 702,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 702,
    "endFrame": 712
  },
  {
    "text": "MASUK",
    "startFrame": 712,
    "endFrame": 720
  },
  {
    "text": "KAMAR",
    "startFrame": 720,
    "endFrame": 730
  },
  {
    "text": "BERMAIN",
    "startFrame": 730,
    "endFrame": 742
  },
  {
    "text": "HP",
    "startFrame": 742,
    "endFrame": 774,
    "highlight": true
  },
  {
    "text": "KUKIRA",
    "startFrame": 774,
    "endFrame": 794
  },
  {
    "text": "ITU",
    "startFrame": 794,
    "endFrame": 800
  },
  {
    "text": "SEKADAR",
    "startFrame": 800,
    "endFrame": 811
  },
  {
    "text": "KEBIASAAN",
    "startFrame": 811,
    "endFrame": 828
  },
  {
    "text": "ORANG",
    "startFrame": 828,
    "endFrame": 836
  },
  {
    "text": "TUA",
    "startFrame": 836,
    "endFrame": 851
  },
  {
    "text": "YANG",
    "startFrame": 851,
    "endFrame": 860
  },
  {
    "text": "SENANG",
    "startFrame": 860,
    "endFrame": 867
  },
  {
    "text": "MENGULANG",
    "startFrame": 867,
    "endFrame": 880
  },
  {
    "text": "UCAPAN",
    "startFrame": 880,
    "endFrame": 911
  },
  {
    "text": "SAMPAI",
    "startFrame": 911,
    "endFrame": 922
  },
  {
    "text": "SUATU",
    "startFrame": 922,
    "endFrame": 933
  },
  {
    "text": "SORE",
    "startFrame": 933,
    "endFrame": 954
  },
  {
    "text": "AKU",
    "startFrame": 954,
    "endFrame": 960
  },
  {
    "text": "PULANG",
    "startFrame": 960,
    "endFrame": 971,
    "highlight": true
  },
  {
    "text": "LAGI",
    "startFrame": 971,
    "endFrame": 977
  },
  {
    "text": "KE",
    "startFrame": 977,
    "endFrame": 984
  },
  {
    "text": "DESA",
    "startFrame": 984,
    "endFrame": 1010
  },
  {
    "text": "NAMUN",
    "startFrame": 1010,
    "endFrame": 1019
  },
  {
    "text": "HARI",
    "startFrame": 1019,
    "endFrame": 1026
  },
  {
    "text": "ITU",
    "startFrame": 1026,
    "endFrame": 1052
  },
  {
    "text": "LINCAK",
    "startFrame": 1052,
    "endFrame": 1066,
    "highlight": true
  },
  {
    "text": "BAMBU",
    "startFrame": 1066,
    "endFrame": 1077,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1077,
    "endFrame": 1081
  },
  {
    "text": "DEPAN",
    "startFrame": 1081,
    "endFrame": 1093
  },
  {
    "text": "RUMAH",
    "startFrame": 1093,
    "endFrame": 1102
  },
  {
    "text": "TAMPAK",
    "startFrame": 1102,
    "endFrame": 1112
  },
  {
    "text": "KOSONG",
    "startFrame": 1112,
    "endFrame": 1145,
    "highlight": true
  },
  {
    "text": "MBAH",
    "startFrame": 1145,
    "endFrame": 1154,
    "highlight": true
  },
  {
    "text": "KAKUNG",
    "startFrame": 1154,
    "endFrame": 1168,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 1168,
    "endFrame": 1178
  },
  {
    "text": "TIADA",
    "startFrame": 1178,
    "endFrame": 1213,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 1213,
    "endFrame": 1222
  },
  {
    "text": "AKU",
    "startFrame": 1222,
    "endFrame": 1231
  },
  {
    "text": "MEMBERESKAN",
    "startFrame": 1231,
    "endFrame": 1251
  },
  {
    "text": "BARANG-BARANG",
    "startFrame": 1251,
    "endFrame": 1266
  },
  {
    "text": "MBAH",
    "startFrame": 1266,
    "endFrame": 1277,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1277,
    "endFrame": 1280
  },
  {
    "text": "DEKAT",
    "startFrame": 1280,
    "endFrame": 1288
  },
  {
    "text": "LINCAK",
    "startFrame": 1288,
    "endFrame": 1313,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 1313,
    "endFrame": 1327,
    "highlight": true
  },
  {
    "text": "TERHENTI",
    "startFrame": 1327,
    "endFrame": 1343
  },
  {
    "text": "PADA",
    "startFrame": 1343,
    "endFrame": 1350
  },
  {
    "text": "KALENDER",
    "startFrame": 1350,
    "endFrame": 1364,
    "highlight": true
  },
  {
    "text": "DINDING",
    "startFrame": 1364,
    "endFrame": 1380
  },
  {
    "text": "YANG",
    "startFrame": 1380,
    "endFrame": 1385
  },
  {
    "text": "TERGANTUNG",
    "startFrame": 1385,
    "endFrame": 1404
  },
  {
    "text": "DI",
    "startFrame": 1404,
    "endFrame": 1407
  },
  {
    "text": "TIANG",
    "startFrame": 1407,
    "endFrame": 1415
  },
  {
    "text": "KAYU",
    "startFrame": 1415,
    "endFrame": 1441
  },
  {
    "text": "SETIAP",
    "startFrame": 1441,
    "endFrame": 1455
  },
  {
    "text": "TANGGAL",
    "startFrame": 1455,
    "endFrame": 1468,
    "highlight": true
  },
  {
    "text": "MERAH",
    "startFrame": 1468,
    "endFrame": 1476,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1476,
    "endFrame": 1480
  },
  {
    "text": "KALENDER",
    "startFrame": 1480,
    "endFrame": 1492,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1492,
    "endFrame": 1507
  },
  {
    "text": "DILINGKARI",
    "startFrame": 1507,
    "endFrame": 1524
  },
  {
    "text": "PENSIL",
    "startFrame": 1524,
    "endFrame": 1541,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 1541,
    "endFrame": 1547
  },
  {
    "text": "TULISAN",
    "startFrame": 1547,
    "endFrame": 1561
  },
  {
    "text": "TANGAN",
    "startFrame": 1561,
    "endFrame": 1571
  },
  {
    "text": "YANG",
    "startFrame": 1571,
    "endFrame": 1578
  },
  {
    "text": "AGAK",
    "startFrame": 1578,
    "endFrame": 1588
  },
  {
    "text": "GEMETAR",
    "startFrame": 1588,
    "endFrame": 1618
  },
  {
    "text": "DI",
    "startFrame": 1618,
    "endFrame": 1621
  },
  {
    "text": "SAMPINGNYA",
    "startFrame": 1621,
    "endFrame": 1645,
    "highlight": true
  },
  {
    "text": "HANYA",
    "startFrame": 1645,
    "endFrame": 1653
  },
  {
    "text": "ADA",
    "startFrame": 1653,
    "endFrame": 1660
  },
  {
    "text": "DUA",
    "startFrame": 1660,
    "endFrame": 1667
  },
  {
    "text": "KATA",
    "startFrame": 1667,
    "endFrame": 1692
  },
  {
    "text": "CUCUKU",
    "startFrame": 1692,
    "endFrame": 1710,
    "highlight": true
  },
  {
    "text": "PULANG",
    "startFrame": 1710,
    "endFrame": 1741,
    "highlight": true
  },
  {
    "text": "TETANGGA",
    "startFrame": 1760,
    "endFrame": 1774
  },
  {
    "text": "SEBELAH",
    "startFrame": 1774,
    "endFrame": 1788
  },
  {
    "text": "YANG",
    "startFrame": 1788,
    "endFrame": 1797
  },
  {
    "text": "IKUT",
    "startFrame": 1797,
    "endFrame": 1804
  },
  {
    "text": "MEMBANTU",
    "startFrame": 1804,
    "endFrame": 1825
  },
  {
    "text": "LALU",
    "startFrame": 1825,
    "endFrame": 1834
  },
  {
    "text": "MENGHAMPIRIKU",
    "startFrame": 1834,
    "endFrame": 1872
  },
  {
    "text": "SUARANYA",
    "startFrame": 1872,
    "endFrame": 1892
  },
  {
    "text": "PELAN",
    "startFrame": 1892,
    "endFrame": 1902
  },
  {
    "text": "SEKALI",
    "startFrame": 1902,
    "endFrame": 1933
  },
  {
    "text": "SETIAP",
    "startFrame": 1947,
    "endFrame": 1963
  },
  {
    "text": "TANGGAL",
    "startFrame": 1963,
    "endFrame": 1970,
    "highlight": true
  },
  {
    "text": "MERAH",
    "startFrame": 1970,
    "endFrame": 1995,
    "highlight": true
  },
  {
    "text": "MBAHMU",
    "startFrame": 1995,
    "endFrame": 2012
  },
  {
    "text": "PASTI",
    "startFrame": 2012,
    "endFrame": 2026
  },
  {
    "text": "SUDAH",
    "startFrame": 2026,
    "endFrame": 2035
  },
  {
    "text": "BANGUN",
    "startFrame": 2035,
    "endFrame": 2042
  },
  {
    "text": "PAGI",
    "startFrame": 2042,
    "endFrame": 2055,
    "highlight": true
  },
  {
    "text": "MEREBUS",
    "startFrame": 2055,
    "endFrame": 2065
  },
  {
    "text": "UBI",
    "startFrame": 2065,
    "endFrame": 2096,
    "highlight": true
  },
  {
    "text": "WALAUPUN",
    "startFrame": 2096,
    "endFrame": 2119
  },
  {
    "text": "KAMU",
    "startFrame": 2119,
    "endFrame": 2128
  },
  {
    "text": "TIDAK",
    "startFrame": 2128,
    "endFrame": 2136
  },
  {
    "text": "MEMBERI",
    "startFrame": 2136,
    "endFrame": 2142
  },
  {
    "text": "KABAR",
    "startFrame": 2142,
    "endFrame": 2155
  },
  {
    "text": "MAU",
    "startFrame": 2155,
    "endFrame": 2162
  },
  {
    "text": "PULANG",
    "startFrame": 2162,
    "endFrame": 2184,
    "highlight": true
  },
  {
    "text": "TERBAYANG",
    "startFrame": 2204,
    "endFrame": 2221
  },
  {
    "text": "DI",
    "startFrame": 2221,
    "endFrame": 2225
  },
  {
    "text": "BENAKKU",
    "startFrame": 2225,
    "endFrame": 2255
  },
  {
    "text": "MBAH",
    "startFrame": 2255,
    "endFrame": 2263,
    "highlight": true
  },
  {
    "text": "KAKUNG",
    "startFrame": 2263,
    "endFrame": 2276,
    "highlight": true
  },
  {
    "text": "MENUNGGU",
    "startFrame": 2276,
    "endFrame": 2290
  },
  {
    "text": "DI",
    "startFrame": 2290,
    "endFrame": 2295
  },
  {
    "text": "DAPUR",
    "startFrame": 2295,
    "endFrame": 2307,
    "highlight": true
  },
  {
    "text": "PAGI-PAGI",
    "startFrame": 2307,
    "endFrame": 2337
  },
  {
    "text": "MENATA",
    "startFrame": 2337,
    "endFrame": 2351
  },
  {
    "text": "UBI",
    "startFrame": 2351,
    "endFrame": 2358,
    "highlight": true
  },
  {
    "text": "REBUS",
    "startFrame": 2358,
    "endFrame": 2367
  },
  {
    "text": "HANGAT",
    "startFrame": 2367,
    "endFrame": 2379,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2379,
    "endFrame": 2386
  },
  {
    "text": "ATAS",
    "startFrame": 2386,
    "endFrame": 2396
  },
  {
    "text": "PIRING",
    "startFrame": 2396,
    "endFrame": 2414
  },
  {
    "text": "LALU",
    "startFrame": 2414,
    "endFrame": 2422
  },
  {
    "text": "MEMBAWANYA",
    "startFrame": 2422,
    "endFrame": 2439
  },
  {
    "text": "KE",
    "startFrame": 2439,
    "endFrame": 2445
  },
  {
    "text": "LINCAK",
    "startFrame": 2445,
    "endFrame": 2474,
    "highlight": true
  },
  {
    "text": "MBAH",
    "startFrame": 2474,
    "endFrame": 2484,
    "highlight": true
  },
  {
    "text": "DUDUK",
    "startFrame": 2484,
    "endFrame": 2494
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2494,
    "endFrame": 2513
  },
  {
    "text": "SAMPAI",
    "startFrame": 2513,
    "endFrame": 2522
  },
  {
    "text": "SORE",
    "startFrame": 2522,
    "endFrame": 2533
  },
  {
    "text": "MENJELANG",
    "startFrame": 2533,
    "endFrame": 2547
  },
  {
    "text": "MAGHRIB",
    "startFrame": 2547,
    "endFrame": 2567,
    "highlight": true
  },
  {
    "text": "DITEMANI",
    "startFrame": 2567,
    "endFrame": 2584
  },
  {
    "text": "RADIO",
    "startFrame": 2584,
    "endFrame": 2594,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 2594,
    "endFrame": 2616
  },
  {
    "text": "HANYA",
    "startFrame": 2616,
    "endFrame": 2626
  },
  {
    "text": "BERHARAP",
    "startFrame": 2626,
    "endFrame": 2640
  },
  {
    "text": "TERDENGAR",
    "startFrame": 2640,
    "endFrame": 2656
  },
  {
    "text": "SUARA",
    "startFrame": 2656,
    "endFrame": 2668
  },
  {
    "text": "MOTOR",
    "startFrame": 2668,
    "endFrame": 2673
  },
  {
    "text": "CUCUNYA",
    "startFrame": 2673,
    "endFrame": 2697
  },
  {
    "text": "DATANG",
    "startFrame": 2697,
    "endFrame": 2707
  },
  {
    "text": "DARI",
    "startFrame": 2707,
    "endFrame": 2714
  },
  {
    "text": "UJUNG",
    "startFrame": 2714,
    "endFrame": 2721
  },
  {
    "text": "GANG",
    "startFrame": 2735,
    "endFrame": 2752
  },
  {
    "text": "DADAKU",
    "startFrame": 2771,
    "endFrame": 2789,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2789,
    "endFrame": 2799
  },
  {
    "text": "SESAK",
    "startFrame": 2799,
    "endFrame": 2831,
    "highlight": true
  },
  {
    "text": "AIR",
    "startFrame": 2831,
    "endFrame": 2838,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 2838,
    "endFrame": 2851,
    "highlight": true
  },
  {
    "text": "MENGALIR",
    "startFrame": 2851,
    "endFrame": 2870
  },
  {
    "text": "TAK",
    "startFrame": 2870,
    "endFrame": 2876
  },
  {
    "text": "TERTAHAN",
    "startFrame": 2876,
    "endFrame": 2909
  },
  {
    "text": "TERNYATA",
    "startFrame": 2909,
    "endFrame": 2936
  },
  {
    "text": "PERTANYAAN",
    "startFrame": 2936,
    "endFrame": 2953
  },
  {
    "text": "SUDAH",
    "startFrame": 2953,
    "endFrame": 2961
  },
  {
    "text": "MAKAN",
    "startFrame": 2961,
    "endFrame": 2975,
    "highlight": true
  },
  {
    "text": "BELUM",
    "startFrame": 2975,
    "endFrame": 2979
  },
  {
    "text": "NGGER",
    "startFrame": 2979,
    "endFrame": 3001,
    "highlight": true
  },
  {
    "text": "BUKAN",
    "startFrame": 3001,
    "endFrame": 3011
  },
  {
    "text": "SEKADAR",
    "startFrame": 3011,
    "endFrame": 3022
  },
  {
    "text": "BASA-BASI",
    "startFrame": 3022,
    "endFrame": 3046,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 3060,
    "endFrame": 3069
  },
  {
    "text": "CARA",
    "startFrame": 3069,
    "endFrame": 3077
  },
  {
    "text": "MBAH",
    "startFrame": 3077,
    "endFrame": 3084,
    "highlight": true
  },
  {
    "text": "KAKUNG",
    "startFrame": 3084,
    "endFrame": 3098,
    "highlight": true
  },
  {
    "text": "BILANG",
    "startFrame": 3098,
    "endFrame": 3113
  },
  {
    "text": "KALAU",
    "startFrame": 3113,
    "endFrame": 3120
  },
  {
    "text": "BELIAU",
    "startFrame": 3120,
    "endFrame": 3132
  },
  {
    "text": "RINDU",
    "startFrame": 3132,
    "endFrame": 3146,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 3146,
    "endFrame": 3170
  },
  {
    "text": "TAPI",
    "startFrame": 3170,
    "endFrame": 3179
  },
  {
    "text": "TAK",
    "startFrame": 3179,
    "endFrame": 3183
  },
  {
    "text": "INGIN",
    "startFrame": 3183,
    "endFrame": 3189
  },
  {
    "text": "MENGGANGGU",
    "startFrame": 3189,
    "endFrame": 3203
  },
  {
    "text": "WAKTUKU",
    "startFrame": 3203,
    "endFrame": 3220
  },
  {
    "text": "YANG",
    "startFrame": 3220,
    "endFrame": 3225
  },
  {
    "text": "SIBUK",
    "startFrame": 3225,
    "endFrame": 3236,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 3236,
    "endFrame": 3239
  },
  {
    "text": "KOTA",
    "startFrame": 3239,
    "endFrame": 3266
  },
  {
    "text": "KALAU",
    "startFrame": 3281,
    "endFrame": 3292
  },
  {
    "text": "ORANG",
    "startFrame": 3292,
    "endFrame": 3300
  },
  {
    "text": "TUA",
    "startFrame": 3300,
    "endFrame": 3311
  },
  {
    "text": "ATAU",
    "startFrame": 3311,
    "endFrame": 3318
  },
  {
    "text": "SIMBAHMU",
    "startFrame": 3318,
    "endFrame": 3338,
    "highlight": true
  },
  {
    "text": "MASIH",
    "startFrame": 3338,
    "endFrame": 3346
  },
  {
    "text": "ADA",
    "startFrame": 3346,
    "endFrame": 3373
  },
  {
    "text": "JANGAN",
    "startFrame": 3373,
    "endFrame": 3384
  },
  {
    "text": "BURU-BURU",
    "startFrame": 3384,
    "endFrame": 3398
  },
  {
    "text": "MASUK",
    "startFrame": 3398,
    "endFrame": 3405
  },
  {
    "text": "KAMAR",
    "startFrame": 3405,
    "endFrame": 3419
  },
  {
    "text": "DUDUKLAH",
    "startFrame": 3433,
    "endFrame": 3447
  },
  {
    "text": "SEBENTAR",
    "startFrame": 3447,
    "endFrame": 3460
  },
  {
    "text": "DI",
    "startFrame": 3460,
    "endFrame": 3464
  },
  {
    "text": "SAMPINGNYA",
    "startFrame": 3464,
    "endFrame": 3493,
    "highlight": true
  },
  {
    "text": "SEBELUM",
    "startFrame": 3493,
    "endFrame": 3504
  },
  {
    "text": "LINCAKNYA",
    "startFrame": 3504,
    "endFrame": 3523
  },
  {
    "text": "BENAR-BENAR",
    "startFrame": 3523,
    "endFrame": 3544
  },
  {
    "text": "KOSONG",
    "startFrame": 3544,
    "endFrame": 3568,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 5,
    "endFrame": 36,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "kali",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 36,
    "endFrame": 77,
    "tokens": [
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "kota,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 77,
    "endFrame": 114,
    "tokens": [
      {
        "text": "Mbah",
        "highlight": true
      },
      {
        "text": "Kakung",
        "highlight": true
      },
      {
        "text": "pasti",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 114,
    "endFrame": 143,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "tenang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 143,
    "endFrame": 168,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "lincak",
        "highlight": true
      },
      {
        "text": "bambu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 168,
    "endFrame": 201,
    "tokens": [
      {
        "text": "depan",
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
    "startFrame": 201,
    "endFrame": 243,
    "tokens": [
      {
        "text": "menyalakan",
        "highlight": false
      },
      {
        "text": "radio",
        "highlight": true
      },
      {
        "text": "tua",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 243,
    "endFrame": 299,
    "tokens": [
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "memandang",
        "highlight": false
      },
      {
        "text": "jalan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 299,
    "endFrame": 323,
    "tokens": [
      {
        "text": "Belum",
        "highlight": false
      },
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 323,
    "endFrame": 359,
    "tokens": [
      {
        "text": "melepas",
        "highlight": false
      },
      {
        "text": "sepatu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 359,
    "endFrame": 390,
    "tokens": [
      {
        "text": "kalimat",
        "highlight": false
      },
      {
        "text": "pertama",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 390,
    "endFrame": 417,
    "tokens": [
      {
        "text": "keluar",
        "highlight": false
      },
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "mulut",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 417,
    "endFrame": 463,
    "tokens": [
      {
        "text": "Mbah",
        "highlight": true
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "sama",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 471,
    "endFrame": 493,
    "tokens": [
      {
        "text": "Sudah",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 493,
    "endFrame": 523,
    "tokens": [
      {
        "text": "belum,",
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
    "startFrame": 523,
    "endFrame": 549,
    "tokens": [
      {
        "text": "Ini",
        "highlight": false
      },
      {
        "text": "Mbah",
        "highlight": true
      },
      {
        "text": "sudah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 549,
    "endFrame": 598,
    "tokens": [
      {
        "text": "merebuskan",
        "highlight": false
      },
      {
        "text": "ubi",
        "highlight": true
      },
      {
        "text": "hangat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 609,
    "endFrame": 625,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 625,
    "endFrame": 665,
    "tokens": [
      {
        "text": "menjawab",
        "highlight": false
      },
      {
        "text": "singkat,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 665,
    "endFrame": 702,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "Mbah...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 702,
    "endFrame": 730,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "masuk",
        "highlight": false
      },
      {
        "text": "kamar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 730,
    "endFrame": 774,
    "tokens": [
      {
        "text": "bermain",
        "highlight": false
      },
      {
        "text": "HP.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 774,
    "endFrame": 811,
    "tokens": [
      {
        "text": "Kukira",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "sekadar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 811,
    "endFrame": 851,
    "tokens": [
      {
        "text": "kebiasaan",
        "highlight": false
      },
      {
        "text": "orang",
        "highlight": false
      },
      {
        "text": "tua",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 851,
    "endFrame": 867,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "senang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 867,
    "endFrame": 911,
    "tokens": [
      {
        "text": "mengulang",
        "highlight": false
      },
      {
        "text": "ucapan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 911,
    "endFrame": 954,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "suatu",
        "highlight": false
      },
      {
        "text": "sore,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 954,
    "endFrame": 977,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "lagi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 977,
    "endFrame": 1010,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "desa.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1010,
    "endFrame": 1052,
    "tokens": [
      {
        "text": "Namun",
        "highlight": false
      },
      {
        "text": "hari",
        "highlight": false
      },
      {
        "text": "itu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1052,
    "endFrame": 1077,
    "tokens": [
      {
        "text": "lincak",
        "highlight": true
      },
      {
        "text": "bambu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1077,
    "endFrame": 1102,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "rumah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1102,
    "endFrame": 1145,
    "tokens": [
      {
        "text": "tampak",
        "highlight": false
      },
      {
        "text": "kosong.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1145,
    "endFrame": 1168,
    "tokens": [
      {
        "text": "Mbah",
        "highlight": true
      },
      {
        "text": "Kakung",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1168,
    "endFrame": 1213,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "tiada.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1213,
    "endFrame": 1251,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "membereskan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1251,
    "endFrame": 1280,
    "tokens": [
      {
        "text": "barang-barang",
        "highlight": false
      },
      {
        "text": "Mbah",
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
    "startFrame": 1280,
    "endFrame": 1313,
    "tokens": [
      {
        "text": "dekat",
        "highlight": false
      },
      {
        "text": "lincak,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1313,
    "endFrame": 1350,
    "tokens": [
      {
        "text": "mataku",
        "highlight": true
      },
      {
        "text": "terhenti",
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
    "startFrame": 1350,
    "endFrame": 1385,
    "tokens": [
      {
        "text": "kalender",
        "highlight": true
      },
      {
        "text": "dinding",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1385,
    "endFrame": 1407,
    "tokens": [
      {
        "text": "tergantung",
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
    "startFrame": 1407,
    "endFrame": 1441,
    "tokens": [
      {
        "text": "tiang",
        "highlight": false
      },
      {
        "text": "kayu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1441,
    "endFrame": 1476,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "tanggal",
        "highlight": true
      },
      {
        "text": "merah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1476,
    "endFrame": 1507,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kalender",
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
    "startFrame": 1507,
    "endFrame": 1547,
    "tokens": [
      {
        "text": "dilingkari",
        "highlight": false
      },
      {
        "text": "pensil",
        "highlight": true
      },
      {
        "text": "dengan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1547,
    "endFrame": 1578,
    "tokens": [
      {
        "text": "tulisan",
        "highlight": false
      },
      {
        "text": "tangan",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1578,
    "endFrame": 1618,
    "tokens": [
      {
        "text": "agak",
        "highlight": false
      },
      {
        "text": "gemetar...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1618,
    "endFrame": 1653,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sampingnya",
        "highlight": true
      },
      {
        "text": "hanya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1653,
    "endFrame": 1692,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "dua",
        "highlight": false
      },
      {
        "text": "kata",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1692,
    "endFrame": 1747,
    "tokens": [
      {
        "text": "Cucuku",
        "highlight": true
      },
      {
        "text": "pulang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1760,
    "endFrame": 1788,
    "tokens": [
      {
        "text": "Tetangga",
        "highlight": false
      },
      {
        "text": "sebelah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1788,
    "endFrame": 1825,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "ikut",
        "highlight": false
      },
      {
        "text": "membantu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1825,
    "endFrame": 1872,
    "tokens": [
      {
        "text": "lalu",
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
    "startFrame": 1872,
    "endFrame": 1939,
    "tokens": [
      {
        "text": "suaranya",
        "highlight": false
      },
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "sekali",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1947,
    "endFrame": 1995,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "tanggal",
        "highlight": true
      },
      {
        "text": "merah,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1995,
    "endFrame": 2026,
    "tokens": [
      {
        "text": "Mbahmu",
        "highlight": false
      },
      {
        "text": "pasti",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2026,
    "endFrame": 2055,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "bangun",
        "highlight": false
      },
      {
        "text": "pagi",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2055,
    "endFrame": 2096,
    "tokens": [
      {
        "text": "merebus",
        "highlight": false
      },
      {
        "text": "ubi...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2096,
    "endFrame": 2128,
    "tokens": [
      {
        "text": "walaupun",
        "highlight": false
      },
      {
        "text": "kamu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2128,
    "endFrame": 2155,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "memberi",
        "highlight": false
      },
      {
        "text": "kabar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2155,
    "endFrame": 2190,
    "tokens": [
      {
        "text": "mau",
        "highlight": false
      },
      {
        "text": "pulang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2204,
    "endFrame": 2255,
    "tokens": [
      {
        "text": "Terbayang",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "benakku,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2255,
    "endFrame": 2290,
    "tokens": [
      {
        "text": "Mbah",
        "highlight": true
      },
      {
        "text": "Kakung",
        "highlight": true
      },
      {
        "text": "menunggu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2290,
    "endFrame": 2337,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dapur",
        "highlight": true
      },
      {
        "text": "pagi-pagi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2337,
    "endFrame": 2358,
    "tokens": [
      {
        "text": "menata",
        "highlight": false
      },
      {
        "text": "ubi",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2358,
    "endFrame": 2386,
    "tokens": [
      {
        "text": "rebus",
        "highlight": false
      },
      {
        "text": "hangat",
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
    "startFrame": 2386,
    "endFrame": 2414,
    "tokens": [
      {
        "text": "atas",
        "highlight": false
      },
      {
        "text": "piring,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2414,
    "endFrame": 2439,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "membawanya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2439,
    "endFrame": 2474,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "lincak.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2474,
    "endFrame": 2494,
    "tokens": [
      {
        "text": "Mbah",
        "highlight": true
      },
      {
        "text": "duduk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2494,
    "endFrame": 2533,
    "tokens": [
      {
        "text": "sendirian",
        "highlight": false
      },
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "sore",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2533,
    "endFrame": 2567,
    "tokens": [
      {
        "text": "menjelang",
        "highlight": false
      },
      {
        "text": "maghrib,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2567,
    "endFrame": 2616,
    "tokens": [
      {
        "text": "ditemani",
        "highlight": false
      },
      {
        "text": "radio",
        "highlight": true
      },
      {
        "text": "tua,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2616,
    "endFrame": 2656,
    "tokens": [
      {
        "text": "hanya",
        "highlight": false
      },
      {
        "text": "berharap",
        "highlight": false
      },
      {
        "text": "terdengar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2656,
    "endFrame": 2697,
    "tokens": [
      {
        "text": "suara",
        "highlight": false
      },
      {
        "text": "motor",
        "highlight": false
      },
      {
        "text": "cucunya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2697,
    "endFrame": 2727,
    "tokens": [
      {
        "text": "datang",
        "highlight": false
      },
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "ujung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2735,
    "endFrame": 2758,
    "tokens": [
      {
        "text": "gang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2771,
    "endFrame": 2831,
    "tokens": [
      {
        "text": "Dadaku",
        "highlight": true
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "sesak,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2831,
    "endFrame": 2870,
    "tokens": [
      {
        "text": "air",
        "highlight": true
      },
      {
        "text": "mataku",
        "highlight": true
      },
      {
        "text": "mengalir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2870,
    "endFrame": 2909,
    "tokens": [
      {
        "text": "tak",
        "highlight": false
      },
      {
        "text": "tertahan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2909,
    "endFrame": 2961,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "pertanyaan",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2961,
    "endFrame": 3001,
    "tokens": [
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "belum",
        "highlight": false
      },
      {
        "text": "Ngger...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3001,
    "endFrame": 3052,
    "tokens": [
      {
        "text": "bukan",
        "highlight": false
      },
      {
        "text": "sekadar",
        "highlight": false
      },
      {
        "text": "basa-basi.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3060,
    "endFrame": 3084,
    "tokens": [
      {
        "text": "Itu",
        "highlight": false
      },
      {
        "text": "cara",
        "highlight": false
      },
      {
        "text": "Mbah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3084,
    "endFrame": 3120,
    "tokens": [
      {
        "text": "Kakung",
        "highlight": true
      },
      {
        "text": "bilang",
        "highlight": false
      },
      {
        "text": "kalau",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3120,
    "endFrame": 3170,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "rindu",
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
    "startFrame": 3170,
    "endFrame": 3189,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "tak",
        "highlight": false
      },
      {
        "text": "ingin",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3189,
    "endFrame": 3225,
    "tokens": [
      {
        "text": "mengganggu",
        "highlight": false
      },
      {
        "text": "waktuku",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3225,
    "endFrame": 3272,
    "tokens": [
      {
        "text": "sibuk",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kota.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3281,
    "endFrame": 3300,
    "tokens": [
      {
        "text": "Kalau",
        "highlight": false
      },
      {
        "text": "orang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3300,
    "endFrame": 3338,
    "tokens": [
      {
        "text": "tua",
        "highlight": false
      },
      {
        "text": "atau",
        "highlight": false
      },
      {
        "text": "simbahmu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3338,
    "endFrame": 3373,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "ada...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3373,
    "endFrame": 3398,
    "tokens": [
      {
        "text": "jangan",
        "highlight": false
      },
      {
        "text": "buru-buru",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3398,
    "endFrame": 3425,
    "tokens": [
      {
        "text": "masuk",
        "highlight": false
      },
      {
        "text": "kamar.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3433,
    "endFrame": 3460,
    "tokens": [
      {
        "text": "Duduklah",
        "highlight": false
      },
      {
        "text": "sebentar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3460,
    "endFrame": 3493,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sampingnya,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3493,
    "endFrame": 3523,
    "tokens": [
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "lincaknya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3523,
    "endFrame": 3582,
    "tokens": [
      {
        "text": "benar-benar",
        "highlight": false
      },
      {
        "text": "kosong.",
        "highlight": true
      }
    ]
  }
],
};
