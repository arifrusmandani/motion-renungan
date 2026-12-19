import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 29 (Persahabatan Sinematik V5): "SAHABAT YANG HILANG KABAR SETELAH LULUS" (C3)
 * - 4 Set 3D Baru: KelasSMASoreSet3D -> LayarHPChatCentangSatuMacroSet3D -> AulaReuniSMA10TahunSet3D -> GudangKerjaSenjaBagasSet3D
 * - 3 Peran Baru V5: siswaSMA, siswaSMASahabat, bagasPekerja
 */
export const EPISODE_SAHABAT_HILANG_KABAR: EpisodeConfig = {
  id: 'SahabatHilangKabar',
  title: {
    line1: 'CHAT CENTANG SATU',
    line2: 'Sepuluh Tahun Tanpa Kabar',
  },
  coverThumbnail: {
    src: 'assets/covers/ep029-bg.jpg',
    badge: 'EP 29 • PERSAHABATAN',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/sahabat-hilang-kabar/vo.mp3',
  bgmSrc: 'assets/sahabat-hilang-kabar/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat menatap kembali layar HP chat centang satu setelah mendengar kebenaran
  bgmSilenceRange: [2443, 2720],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..332): Flashback Kelas SMA sore — Raka & Bagas sebangku penuh tawa & mimpi kuliah ===
    {
      id: 's01-kelas-sma-sebangku-raka-bagas',
      durationInFrames: 332,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kelasSMASoreV4',
        lighting: 'v4DaylightBright',
        camFrom: [0.42, 1.52, 2.72],
        camTo: [-0.12, 1.42, 2.02],
        camArcX: -0.05,
        lookFrom: [0.0, 1.15, -0.75],
        lookTo: [0.0, 1.18, -0.85],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-sma-1',
            role: 'siswaSMA',
            position: [-0.36, 0.04, -0.84],
            rotationY: 0.24,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'happy',
            blinkOffset: 16,
          },
          {
            id: 'bagas-sma-1',
            role: 'siswaSMASahabat',
            position: [0.38, 0.04, -0.84],
            rotationY: -0.26,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitHappyWait',
            mood: 'happy',
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 2 (Global 332..872): MACRO LAYAR HP — Chat ke Bagas (SMA) 2016..2022 semuanya cuma centang satu (✓) ===
    {
      id: 's02-macro-hp-chat-centang-satu',
      durationInFrames: 540,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPChatCentangSatuMacroV4',
        lighting: 'v4NightPendantWarm',
        ep29ChatHighlightEnd: false,
        camFrom: [0.0, 0.36, 3.88],
        camTo: [0.0, -0.34, 3.74],
        camArcY: -0.02,
        lookFrom: [0.0, 0.36, 0.0],
        lookTo: [0.0, -0.34, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 3 (Global 860..1138, dissolve 12f -> 278f): 10 Tahun Kemudian — Aula Reuni Akbar SMA penuh lampu hangat ===
    {
      id: 's03-aula-reuni-akbar-10-tahun',
      durationInFrames: 278,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'aulaReuniSMA10TahunV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [0.18, 1.78, 4.18],
        camTo: [0.05, 1.52, 3.22],
        camArcX: -0.04,
        lookFrom: [0.0, 1.42, -1.2],
        lookTo: [0.0, 1.18, -0.65],
        fov: 52,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-reuni-3',
            role: 'anakDewasa',
            position: [-0.86, 0.04, -0.35],
            rotationY: Math.PI / 2 - 0.18,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            blinkOffset: 20,
          },
          {
            id: 'dito-reuni-3',
            role: 'rekanKantor',
            position: [0.86, 0.04, -0.35],
            rotationY: -Math.PI / 2 + 0.18,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            blinkOffset: 34,
          },
        ],
      },
    },

    // === SHOT 4 (Global 1138..1386): Raka bertanya pelan pada Dito kenapa Bagas tidak datang dan sombong sekali ===
    {
      id: 's04-raka-tanya-dito-soal-bagas',
      durationInFrames: 248,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'aulaReuniSMA10TahunV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [0.65, 1.38, 1.88],
        camTo: [0.42, 1.32, 1.52],
        camArcX: -0.03,
        lookFrom: [-0.25, 1.06, -0.35],
        lookTo: [-0.32, 1.06, -0.35],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-tanya-4',
            role: 'anakDewasa',
            position: [-0.86, 0.04, -0.35],
            rotationY: Math.PI / 2 - 0.35,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'thoughtful',
            blinkOffset: 18,
          },
          {
            id: 'dito-dengar-4',
            role: 'rekanKantor',
            position: [0.86, 0.04, -0.35],
            rotationY: -Math.PI / 2 + 0.35,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            headPitch: 0.08,
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1386..1709): DIALOG DITO — "Dia nggak sombong, Ka... ayahnya stroke, Bagas jual HP & batal kuliah." ===
    {
      id: 's05-dito-ungkap-kenyataan-bagas',
      durationInFrames: 323,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'aulaReuniSMA10TahunV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [-0.22, 1.24, 1.18],
        camTo: [0.04, 1.22, 0.92],
        camArcX: 0.02,
        lookFrom: [0.84, 1.05, -0.35],
        lookTo: [0.84, 1.05, -0.35],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dito-cerita-5',
            role: 'rekanKantor',
            position: [0.86, 0.04, -0.35],
            rotationY: -Math.PI / 2 + 0.65,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[0, 306]],
            mood: 'thoughtful',
            headPitch: 0.06,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1709..1895): Raka langsung terdiam membeku mendengar cerita Dito ===
    {
      id: 's06-raka-terdiam-membeku',
      durationInFrames: 186,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'aulaReuniSMA10TahunV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [0.18, 1.24, 1.12],
        camTo: [-0.04, 1.22, 0.88],
        camArcX: -0.02,
        lookFrom: [-0.84, 1.05, -0.35],
        lookTo: [-0.84, 1.05, -0.35],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-membeku-6',
            role: 'anakDewasa',
            position: [-0.86, 0.04, -0.35],
            rotationY: Math.PI / 2 - 0.62,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'surprised',
            moodAfter: { atLocalFrame: 68, mood: 'moved' },
            headPitch: 0.12,
            blinkOffset: 26,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1883..2168, dissolve 12f -> 285f): FLASHBACK — Bagas memikul beban keluarga mengangkat barang dari pagi sampai malam ===
    {
      id: 's07-flashback-bagas-angkat-barang-senja',
      durationInFrames: 285,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gudangKerjaSenjaBagasV4',
        lighting: 'v4WarungDuskWarm',
        camFrom: [0.92, 1.48, 2.48],
        camTo: [0.38, 1.38, 1.78],
        camArcX: -0.05,
        lookFrom: [-0.22, 1.05, -0.35],
        lookTo: [-0.05, 1.05, -0.35],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bagas-kerja-serabutan-7',
            role: 'bagasPekerja',
            walkFrom: [-0.72, 0, -0.35],
            position: [0.18, 0, -0.35],
            walkRotationYFrom: 0.72,
            rotationY: 0.55,
            scale: 0.98,
            posture: 'stand',
            action: 'standCarryGallon',
            walkFrames: [12, 245],
            propHeld: 'kotakPaketKering',
            mood: 'thoughtful',
            headPitch: 0.16,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2156..2443, dissolve 12f -> 287f): DIALOG DITO 2 — "Dia malu ketemu lagi, Ka. Takut kelihatan tertinggal." ===
    {
      id: 's08-dito-bagas-malu-ketemu',
      durationInFrames: 287,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'aulaReuniSMA10TahunV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [-0.18, 1.24, 1.15],
        camTo: [0.06, 1.22, 0.88],
        camArcX: 0.02,
        lookFrom: [0.84, 1.05, -0.35],
        lookTo: [0.84, 1.05, -0.35],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dito-lanjut-8',
            role: 'rekanKantor',
            position: [0.86, 0.04, -0.35],
            rotationY: -Math.PI / 2 + 0.65,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[12, 272]],
            mood: 'thoughtful',
            headPitch: 0.1,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2443..2715): KLIMAKS — Menatap kembali chat centang satu yang dulu sempat dibenci ===
    {
      id: 's09-raka-berkaca-tatap-chat-centang-satu',
      durationInFrames: 272,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPChatCentangSatuMacroV4',
        lighting: 'v4NightPendantWarm',
        ep29ChatHighlightEnd: true,
        camFrom: [0.0, -0.24, 3.84],
        camTo: [0.0, -0.44, 3.56],
        camArcY: -0.01,
        lookFrom: [0.0, -0.24, 0.0],
        lookTo: [0.0, -0.44, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 10 (Global 2703..3095, dissolve 12f -> 392f): PENUTUP — Raka berkaca-kaca bangkit mencari sahabatnya malam itu juga ===
    {
      id: 's10-penutup-raka-berjalan-mencari-bagas',
      durationInFrames: 392,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'aulaReuniSMA10TahunV4',
        lighting: 'v4WarungDuskWarm',
        camFrom: [0.32, 1.38, 1.56],
        camTo: [0.75, 1.66, 2.85],
        camArcY: 0.06,
        lookFrom: [-0.28, 1.14, 0.15],
        lookTo: [-0.15, 1.24, -0.45],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-tegar-mencari-10',
            role: 'anakDewasa',
            position: [-0.28, 0, 0.35],
            rotationY: 0.32,
            scale: 1.0,
            posture: 'stand',
            action: 'standTouchChest',
            propHeld: 'flipPhone',
            mood: 'moved',
            moodAfter: { atLocalFrame: 210, mood: 'peacefulSavor' },
            teary: true,
            headPitch: 0.08,
            blinkOffset: 22,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-school-classroom-1',
      src: 'assets/sahabat-hilang-kabar/sfx/school_afternoon_classroom.mp3',
      startFrame: 4,
      durationInFrames: 330,
      volume: 0.4,
    },
    {
      id: 'sfx-phone-send-1',
      src: 'assets/sahabat-hilang-kabar/sfx/phone_message_send_soft.mp3',
      startFrame: 420,
      durationInFrames: 60,
      volume: 0.56,
    },
    {
      id: 'sfx-phone-send-2',
      src: 'assets/sahabat-hilang-kabar/sfx/phone_message_send_soft.mp3',
      startFrame: 615,
      durationInFrames: 60,
      volume: 0.52,
    },
    {
      id: 'sfx-reunion-hall-1',
      src: 'assets/sahabat-hilang-kabar/sfx/reunion_hall_murmur_warm.mp3',
      startFrame: 865,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-reunion-hall-2',
      src: 'assets/sahabat-hilang-kabar/sfx/reunion_hall_murmur_warm.mp3',
      startFrame: 1285,
      durationInFrames: 420,
      volume: 0.32,
    },
    {
      id: 'sfx-heavy-box-thud',
      src: 'assets/sahabat-hilang-kabar/sfx/heavy_box_set_down_evening.mp3',
      startFrame: 1960,
      durationInFrames: 66,
      volume: 0.58,
    },
    {
      id: 'sfx-reunion-hall-3',
      src: 'assets/sahabat-hilang-kabar/sfx/reunion_hall_murmur_warm.mp3',
      startFrame: 2160,
      durationInFrames: 290,
      volume: 0.28,
    },
    {
      id: 'sfx-night-resolve-outro',
      src: 'assets/sahabat-hilang-kabar/sfx/night_quiet_street_resolve.mp3',
      startFrame: 2710,
      durationInFrames: 360,
      volume: 0.38,
    },
  ],
  words: [
  {
    "text": "WAKTU",
    "startFrame": 4,
    "endFrame": 16
  },
  {
    "text": "SMA",
    "startFrame": 16,
    "endFrame": 27,
    "highlight": true
  },
  {
    "text": "DULU",
    "startFrame": 27,
    "endFrame": 51
  },
  {
    "text": "AKU",
    "startFrame": 51,
    "endFrame": 60
  },
  {
    "text": "DAN",
    "startFrame": 60,
    "endFrame": 64
  },
  {
    "text": "BAGAS",
    "startFrame": 64,
    "endFrame": 80,
    "highlight": true
  },
  {
    "text": "HAMPIR",
    "startFrame": 80,
    "endFrame": 94
  },
  {
    "text": "TAK",
    "startFrame": 94,
    "endFrame": 99
  },
  {
    "text": "PERNAH",
    "startFrame": 99,
    "endFrame": 107
  },
  {
    "text": "TERPISAH",
    "startFrame": 107,
    "endFrame": 136,
    "highlight": true
  },
  {
    "text": "DUDUK",
    "startFrame": 136,
    "endFrame": 144
  },
  {
    "text": "SEBANGKU",
    "startFrame": 144,
    "endFrame": 156,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 156,
    "endFrame": 167
  },
  {
    "text": "KELAS",
    "startFrame": 167,
    "endFrame": 184,
    "highlight": true
  },
  {
    "text": "JAJAN",
    "startFrame": 184,
    "endFrame": 193
  },
  {
    "text": "BARENG",
    "startFrame": 193,
    "endFrame": 200
  },
  {
    "text": "DI",
    "startFrame": 200,
    "endFrame": 204
  },
  {
    "text": "KANTIN",
    "startFrame": 204,
    "endFrame": 233
  },
  {
    "text": "SAMPAI",
    "startFrame": 233,
    "endFrame": 241
  },
  {
    "text": "SAMA-SAMA",
    "startFrame": 241,
    "endFrame": 257
  },
  {
    "text": "BERMIMPI",
    "startFrame": 257,
    "endFrame": 273
  },
  {
    "text": "INGIN",
    "startFrame": 273,
    "endFrame": 280
  },
  {
    "text": "KULIAH",
    "startFrame": 280,
    "endFrame": 290,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 290,
    "endFrame": 293
  },
  {
    "text": "KOTA",
    "startFrame": 293,
    "endFrame": 300
  },
  {
    "text": "YANG",
    "startFrame": 300,
    "endFrame": 304
  },
  {
    "text": "SAMA",
    "startFrame": 304,
    "endFrame": 320
  },
  {
    "text": "TAPI",
    "startFrame": 332,
    "endFrame": 345
  },
  {
    "text": "ANEHNYA",
    "startFrame": 345,
    "endFrame": 378
  },
  {
    "text": "SEMINGGU",
    "startFrame": 378,
    "endFrame": 394
  },
  {
    "text": "SETELAH",
    "startFrame": 394,
    "endFrame": 403
  },
  {
    "text": "KELULUSAN",
    "startFrame": 403,
    "endFrame": 432,
    "highlight": true
  },
  {
    "text": "BAGAS",
    "startFrame": 432,
    "endFrame": 443,
    "highlight": true
  },
  {
    "text": "TIBA-TIBA",
    "startFrame": 443,
    "endFrame": 456
  },
  {
    "text": "MENGHILANG",
    "startFrame": 456,
    "endFrame": 474,
    "highlight": true
  },
  {
    "text": "TANPA",
    "startFrame": 474,
    "endFrame": 482
  },
  {
    "text": "KABAR",
    "startFrame": 482,
    "endFrame": 509,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 509,
    "endFrame": 523
  },
  {
    "text": "PESAN",
    "startFrame": 523,
    "endFrame": 529
  },
  {
    "text": "YANG",
    "startFrame": 529,
    "endFrame": 534
  },
  {
    "text": "KUKIRIM",
    "startFrame": 534,
    "endFrame": 554
  },
  {
    "text": "SELALU",
    "startFrame": 554,
    "endFrame": 569
  },
  {
    "text": "CUMA",
    "startFrame": 569,
    "endFrame": 576
  },
  {
    "text": "BERUJUNG",
    "startFrame": 576,
    "endFrame": 585
  },
  {
    "text": "CENTANG",
    "startFrame": 585,
    "endFrame": 594,
    "highlight": true
  },
  {
    "text": "SATU",
    "startFrame": 594,
    "endFrame": 623,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 623,
    "endFrame": 632
  },
  {
    "text": "BULAN",
    "startFrame": 632,
    "endFrame": 643
  },
  {
    "text": "BERGANTI",
    "startFrame": 643,
    "endFrame": 652
  },
  {
    "text": "TAHUN",
    "startFrame": 664,
    "endFrame": 678,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 678,
    "endFrame": 691
  },
  {
    "text": "PERNAH",
    "startFrame": 691,
    "endFrame": 701
  },
  {
    "text": "SEKALI",
    "startFrame": 701,
    "endFrame": 708
  },
  {
    "text": "PUN",
    "startFrame": 708,
    "endFrame": 711
  },
  {
    "text": "DIBALAS",
    "startFrame": 711,
    "endFrame": 743,
    "highlight": true
  },
  {
    "text": "LAMA-LAMA",
    "startFrame": 743,
    "endFrame": 761
  },
  {
    "text": "AKU",
    "startFrame": 761,
    "endFrame": 765
  },
  {
    "text": "MERASA",
    "startFrame": 765,
    "endFrame": 773
  },
  {
    "text": "DILUPAKAN",
    "startFrame": 773,
    "endFrame": 803,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 803,
    "endFrame": 809
  },
  {
    "text": "BERHENTI",
    "startFrame": 809,
    "endFrame": 822
  },
  {
    "text": "MENGHUBUNGINYA",
    "startFrame": 822,
    "endFrame": 858
  },
  {
    "text": "SEPULUH",
    "startFrame": 872,
    "endFrame": 885,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 885,
    "endFrame": 893,
    "highlight": true
  },
  {
    "text": "KEMUDIAN",
    "startFrame": 893,
    "endFrame": 921
  },
  {
    "text": "SAAT",
    "startFrame": 921,
    "endFrame": 928
  },
  {
    "text": "MENGHADIRI",
    "startFrame": 928,
    "endFrame": 945
  },
  {
    "text": "REUNI",
    "startFrame": 945,
    "endFrame": 956,
    "highlight": true
  },
  {
    "text": "AKBAR",
    "startFrame": 956,
    "endFrame": 969
  },
  {
    "text": "SMA",
    "startFrame": 969,
    "endFrame": 996,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 996,
    "endFrame": 1003
  },
  {
    "text": "MELIHAT",
    "startFrame": 1003,
    "endFrame": 1014
  },
  {
    "text": "KURSI-KURSI",
    "startFrame": 1014,
    "endFrame": 1032
  },
  {
    "text": "AULA",
    "startFrame": 1032,
    "endFrame": 1042
  },
  {
    "text": "DIPENUHI",
    "startFrame": 1042,
    "endFrame": 1058
  },
  {
    "text": "WAJAH",
    "startFrame": 1058,
    "endFrame": 1073
  },
  {
    "text": "LAMA",
    "startFrame": 1073,
    "endFrame": 1082
  },
  {
    "text": "YANG",
    "startFrame": 1082,
    "endFrame": 1087
  },
  {
    "text": "KINI",
    "startFrame": 1087,
    "endFrame": 1095
  },
  {
    "text": "SUDAH",
    "startFrame": 1095,
    "endFrame": 1103
  },
  {
    "text": "SUKSES",
    "startFrame": 1103,
    "endFrame": 1134,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1134,
    "endFrame": 1137
  },
  {
    "text": "SUDUT",
    "startFrame": 1137,
    "endFrame": 1148
  },
  {
    "text": "MEJA",
    "startFrame": 1148,
    "endFrame": 1167
  },
  {
    "text": "AKU",
    "startFrame": 1167,
    "endFrame": 1175
  },
  {
    "text": "BERTANYA",
    "startFrame": 1175,
    "endFrame": 1187
  },
  {
    "text": "PELAN",
    "startFrame": 1187,
    "endFrame": 1195
  },
  {
    "text": "PADA",
    "startFrame": 1195,
    "endFrame": 1202
  },
  {
    "text": "DITO",
    "startFrame": 1202,
    "endFrame": 1224,
    "highlight": true
  },
  {
    "text": "TEMAN",
    "startFrame": 1224,
    "endFrame": 1228
  },
  {
    "text": "SEKELAS",
    "startFrame": 1228,
    "endFrame": 1237
  },
  {
    "text": "KAMI",
    "startFrame": 1237,
    "endFrame": 1244
  },
  {
    "text": "DULU",
    "startFrame": 1244,
    "endFrame": 1272
  },
  {
    "text": "KENAPA",
    "startFrame": 1272,
    "endFrame": 1284
  },
  {
    "text": "BAGAS",
    "startFrame": 1284,
    "endFrame": 1292,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 1292,
    "endFrame": 1297
  },
  {
    "text": "PERNAH",
    "startFrame": 1297,
    "endFrame": 1307
  },
  {
    "text": "DATANG",
    "startFrame": 1307,
    "endFrame": 1325
  },
  {
    "text": "DAN",
    "startFrame": 1325,
    "endFrame": 1334
  },
  {
    "text": "SOMBONG",
    "startFrame": 1334,
    "endFrame": 1347,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 1347,
    "endFrame": 1386
  },
  {
    "text": "DIA",
    "startFrame": 1386,
    "endFrame": 1394
  },
  {
    "text": "NGGAK",
    "startFrame": 1394,
    "endFrame": 1399
  },
  {
    "text": "SOMBONG",
    "startFrame": 1399,
    "endFrame": 1419,
    "highlight": true
  },
  {
    "text": "KA",
    "startFrame": 1419,
    "endFrame": 1444
  },
  {
    "text": "SEMINGGU",
    "startFrame": 1444,
    "endFrame": 1455
  },
  {
    "text": "SETELAH",
    "startFrame": 1455,
    "endFrame": 1463
  },
  {
    "text": "LULUS",
    "startFrame": 1463,
    "endFrame": 1486
  },
  {
    "text": "AYAHNYA",
    "startFrame": 1486,
    "endFrame": 1501,
    "highlight": true
  },
  {
    "text": "STROKE",
    "startFrame": 1501,
    "endFrame": 1511,
    "highlight": true
  },
  {
    "text": "BAGAS",
    "startFrame": 1526,
    "endFrame": 1541,
    "highlight": true
  },
  {
    "text": "JUAL",
    "startFrame": 1541,
    "endFrame": 1546,
    "highlight": true
  },
  {
    "text": "HP-NYA",
    "startFrame": 1546,
    "endFrame": 1563,
    "highlight": true
  },
  {
    "text": "BUAT",
    "startFrame": 1563,
    "endFrame": 1567
  },
  {
    "text": "BIAYA",
    "startFrame": 1567,
    "endFrame": 1575
  },
  {
    "text": "BEROBAT",
    "startFrame": 1575,
    "endFrame": 1596,
    "highlight": true
  },
  {
    "text": "BATAL",
    "startFrame": 1596,
    "endFrame": 1606,
    "highlight": true
  },
  {
    "text": "KULIAH",
    "startFrame": 1606,
    "endFrame": 1633,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 1633,
    "endFrame": 1642
  },
  {
    "text": "KERJA",
    "startFrame": 1642,
    "endFrame": 1648
  },
  {
    "text": "SERABUTAN",
    "startFrame": 1648,
    "endFrame": 1664,
    "highlight": true
  },
  {
    "text": "GANTIIN",
    "startFrame": 1664,
    "endFrame": 1675
  },
  {
    "text": "AYAHNYA",
    "startFrame": 1675,
    "endFrame": 1693,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1709,
    "endFrame": 1718
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1718,
    "endFrame": 1729
  },
  {
    "text": "TERDIAM",
    "startFrame": 1729,
    "endFrame": 1746,
    "highlight": true
  },
  {
    "text": "MEMBEKU",
    "startFrame": 1746,
    "endFrame": 1760,
    "highlight": true
  },
  {
    "text": "MENDENGAR",
    "startFrame": 1760,
    "endFrame": 1771
  },
  {
    "text": "CERITA",
    "startFrame": 1771,
    "endFrame": 1780
  },
  {
    "text": "ITU",
    "startFrame": 1780,
    "endFrame": 1804
  },
  {
    "text": "TERNYATA",
    "startFrame": 1804,
    "endFrame": 1822
  },
  {
    "text": "SELAMA",
    "startFrame": 1822,
    "endFrame": 1834
  },
  {
    "text": "BERTAHUN-TAHUN",
    "startFrame": 1834,
    "endFrame": 1861
  },
  {
    "text": "SAAT",
    "startFrame": 1861,
    "endFrame": 1868
  },
  {
    "text": "KAMI",
    "startFrame": 1868,
    "endFrame": 1874
  },
  {
    "text": "SIBUK",
    "startFrame": 1874,
    "endFrame": 1886
  },
  {
    "text": "KULIAH",
    "startFrame": 1886,
    "endFrame": 1898,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1898,
    "endFrame": 1902
  },
  {
    "text": "MERAYAKAN",
    "startFrame": 1902,
    "endFrame": 1917
  },
  {
    "text": "WISUDA",
    "startFrame": 1917,
    "endFrame": 1949,
    "highlight": true
  },
  {
    "text": "BAGAS",
    "startFrame": 1949,
    "endFrame": 1962,
    "highlight": true
  },
  {
    "text": "MEMIKUL",
    "startFrame": 1962,
    "endFrame": 1973
  },
  {
    "text": "BEBAN",
    "startFrame": 1973,
    "endFrame": 1982,
    "highlight": true
  },
  {
    "text": "KELUARGANYA",
    "startFrame": 1982,
    "endFrame": 1999
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 1999,
    "endFrame": 2027,
    "highlight": true
  },
  {
    "text": "MENGANGKAT",
    "startFrame": 2027,
    "endFrame": 2042
  },
  {
    "text": "BARANG",
    "startFrame": 2042,
    "endFrame": 2052
  },
  {
    "text": "DARI",
    "startFrame": 2052,
    "endFrame": 2064
  },
  {
    "text": "PAGI",
    "startFrame": 2064,
    "endFrame": 2073
  },
  {
    "text": "SAMPAI",
    "startFrame": 2073,
    "endFrame": 2086
  },
  {
    "text": "MALAM",
    "startFrame": 2086,
    "endFrame": 2101
  },
  {
    "text": "DEMI",
    "startFrame": 2101,
    "endFrame": 2109
  },
  {
    "text": "BIAYA",
    "startFrame": 2109,
    "endFrame": 2122
  },
  {
    "text": "OBAT",
    "startFrame": 2122,
    "endFrame": 2129,
    "highlight": true
  },
  {
    "text": "AYAHNYA",
    "startFrame": 2129,
    "endFrame": 2168,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 2168,
    "endFrame": 2177
  },
  {
    "text": "SERING",
    "startFrame": 2177,
    "endFrame": 2184
  },
  {
    "text": "LIHAT",
    "startFrame": 2184,
    "endFrame": 2191
  },
  {
    "text": "KABAR",
    "startFrame": 2191,
    "endFrame": 2199,
    "highlight": true
  },
  {
    "text": "KALIAN",
    "startFrame": 2199,
    "endFrame": 2209
  },
  {
    "text": "DARI",
    "startFrame": 2209,
    "endFrame": 2214
  },
  {
    "text": "JAUH",
    "startFrame": 2214,
    "endFrame": 2247,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 2247,
    "endFrame": 2268
  },
  {
    "text": "DIA",
    "startFrame": 2268,
    "endFrame": 2274
  },
  {
    "text": "MALU",
    "startFrame": 2274,
    "endFrame": 2286,
    "highlight": true
  },
  {
    "text": "KETEMU",
    "startFrame": 2286,
    "endFrame": 2296
  },
  {
    "text": "LAGI",
    "startFrame": 2296,
    "endFrame": 2304
  },
  {
    "text": "KA",
    "startFrame": 2304,
    "endFrame": 2312
  },
  {
    "text": "KATANYA",
    "startFrame": 2328,
    "endFrame": 2346
  },
  {
    "text": "TAKUT",
    "startFrame": 2346,
    "endFrame": 2356
  },
  {
    "text": "JADI",
    "startFrame": 2356,
    "endFrame": 2362
  },
  {
    "text": "BEBAN",
    "startFrame": 2362,
    "endFrame": 2379,
    "highlight": true
  },
  {
    "text": "ATAU",
    "startFrame": 2379,
    "endFrame": 2390
  },
  {
    "text": "KELIHATAN",
    "startFrame": 2390,
    "endFrame": 2401
  },
  {
    "text": "TERTINGGAL",
    "startFrame": 2401,
    "endFrame": 2428,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 2443,
    "endFrame": 2458
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2458,
    "endFrame": 2472
  },
  {
    "text": "MEMANAS",
    "startFrame": 2472,
    "endFrame": 2487,
    "highlight": true
  },
  {
    "text": "MENATAP",
    "startFrame": 2487,
    "endFrame": 2498
  },
  {
    "text": "LAYAR",
    "startFrame": 2498,
    "endFrame": 2509
  },
  {
    "text": "HP",
    "startFrame": 2509,
    "endFrame": 2525
  },
  {
    "text": "BERISI",
    "startFrame": 2525,
    "endFrame": 2536
  },
  {
    "text": "CHAT",
    "startFrame": 2536,
    "endFrame": 2544
  },
  {
    "text": "CENTANG",
    "startFrame": 2544,
    "endFrame": 2553,
    "highlight": true
  },
  {
    "text": "SATU",
    "startFrame": 2553,
    "endFrame": 2572,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2572,
    "endFrame": 2576
  },
  {
    "text": "DULU",
    "startFrame": 2576,
    "endFrame": 2584
  },
  {
    "text": "SEMPAT",
    "startFrame": 2584,
    "endFrame": 2592
  },
  {
    "text": "KUBENCI",
    "startFrame": 2592,
    "endFrame": 2629,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 2629,
    "endFrame": 2638
  },
  {
    "text": "ITU",
    "startFrame": 2638,
    "endFrame": 2644
  },
  {
    "text": "JUGA",
    "startFrame": 2644,
    "endFrame": 2665
  },
  {
    "text": "AKU",
    "startFrame": 2665,
    "endFrame": 2672
  },
  {
    "text": "MEMUTUSKAN",
    "startFrame": 2672,
    "endFrame": 2689
  },
  {
    "text": "MENCARI",
    "startFrame": 2689,
    "endFrame": 2703
  },
  {
    "text": "ALAMAT",
    "startFrame": 2703,
    "endFrame": 2709,
    "highlight": true
  },
  {
    "text": "RUMAHNYA",
    "startFrame": 2709,
    "endFrame": 2743
  },
  {
    "text": "KARENA",
    "startFrame": 2743,
    "endFrame": 2752
  },
  {
    "text": "TERKADANG",
    "startFrame": 2752,
    "endFrame": 2778
  },
  {
    "text": "SAHABAT",
    "startFrame": 2778,
    "endFrame": 2792,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2792,
    "endFrame": 2795
  },
  {
    "text": "MENGHILANG",
    "startFrame": 2795,
    "endFrame": 2807,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 2807,
    "endFrame": 2814
  },
  {
    "text": "HIDUP",
    "startFrame": 2814,
    "endFrame": 2821
  },
  {
    "text": "KITA",
    "startFrame": 2821,
    "endFrame": 2852
  },
  {
    "text": "BUKAN",
    "startFrame": 2852,
    "endFrame": 2858
  },
  {
    "text": "KARENA",
    "startFrame": 2858,
    "endFrame": 2865
  },
  {
    "text": "DIA",
    "startFrame": 2865,
    "endFrame": 2869
  },
  {
    "text": "LUPA",
    "startFrame": 2869,
    "endFrame": 2896,
    "highlight": true
  },
  {
    "text": "MELAINKAN",
    "startFrame": 2896,
    "endFrame": 2911
  },
  {
    "text": "KARENA",
    "startFrame": 2911,
    "endFrame": 2922
  },
  {
    "text": "DIA",
    "startFrame": 2922,
    "endFrame": 2927
  },
  {
    "text": "SEDANG",
    "startFrame": 2927,
    "endFrame": 2936
  },
  {
    "text": "BERJUANG",
    "startFrame": 2936,
    "endFrame": 2949,
    "highlight": true
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2949,
    "endFrame": 2976,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2976,
    "endFrame": 2983
  },
  {
    "text": "TERLALU",
    "startFrame": 2983,
    "endFrame": 2997
  },
  {
    "text": "MALU",
    "startFrame": 2997,
    "endFrame": 3005,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 3005,
    "endFrame": 3012
  },
  {
    "text": "MEMINTA",
    "startFrame": 3012,
    "endFrame": 3024
  },
  {
    "text": "TOLONG",
    "startFrame": 3024,
    "endFrame": 3045,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 51,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "SMA",
        "highlight": true
      },
      {
        "text": "dulu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 51,
    "endFrame": 64,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 64,
    "endFrame": 99,
    "tokens": [
      {
        "text": "Bagas",
        "highlight": true
      },
      {
        "text": "hampir",
        "highlight": false
      },
      {
        "text": "tak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 99,
    "endFrame": 136,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "terpisah.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 136,
    "endFrame": 156,
    "tokens": [
      {
        "text": "Duduk",
        "highlight": false
      },
      {
        "text": "sebangku",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 156,
    "endFrame": 184,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kelas,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 184,
    "endFrame": 200,
    "tokens": [
      {
        "text": "jajan",
        "highlight": false
      },
      {
        "text": "bareng",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 200,
    "endFrame": 233,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kantin,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 233,
    "endFrame": 273,
    "tokens": [
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "sama-sama",
        "highlight": false
      },
      {
        "text": "bermimpi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 273,
    "endFrame": 293,
    "tokens": [
      {
        "text": "ingin",
        "highlight": false
      },
      {
        "text": "kuliah",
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
    "startFrame": 293,
    "endFrame": 326,
    "tokens": [
      {
        "text": "kota",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sama.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 332,
    "endFrame": 378,
    "tokens": [
      {
        "text": "Tapi",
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
    "startFrame": 378,
    "endFrame": 432,
    "tokens": [
      {
        "text": "seminggu",
        "highlight": false
      },
      {
        "text": "setelah",
        "highlight": false
      },
      {
        "text": "kelulusan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 432,
    "endFrame": 474,
    "tokens": [
      {
        "text": "Bagas",
        "highlight": true
      },
      {
        "text": "tiba-tiba",
        "highlight": false
      },
      {
        "text": "menghilang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 474,
    "endFrame": 509,
    "tokens": [
      {
        "text": "tanpa",
        "highlight": false
      },
      {
        "text": "kabar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 509,
    "endFrame": 534,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "pesan",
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
    "startFrame": 534,
    "endFrame": 576,
    "tokens": [
      {
        "text": "kukirim",
        "highlight": false
      },
      {
        "text": "selalu",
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
    "startFrame": 576,
    "endFrame": 623,
    "tokens": [
      {
        "text": "berujung",
        "highlight": false
      },
      {
        "text": "centang",
        "highlight": true
      },
      {
        "text": "satu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 623,
    "endFrame": 658,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "bulan",
        "highlight": false
      },
      {
        "text": "berganti",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 664,
    "endFrame": 678,
    "tokens": [
      {
        "text": "tahun...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 678,
    "endFrame": 708,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "sekali",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 708,
    "endFrame": 743,
    "tokens": [
      {
        "text": "pun",
        "highlight": false
      },
      {
        "text": "dibalas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 743,
    "endFrame": 765,
    "tokens": [
      {
        "text": "Lama-lama",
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
    "startFrame": 765,
    "endFrame": 803,
    "tokens": [
      {
        "text": "merasa",
        "highlight": false
      },
      {
        "text": "dilupakan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 803,
    "endFrame": 864,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "berhenti",
        "highlight": false
      },
      {
        "text": "menghubunginya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 872,
    "endFrame": 921,
    "tokens": [
      {
        "text": "Sepuluh",
        "highlight": true
      },
      {
        "text": "tahun",
        "highlight": true
      },
      {
        "text": "kemudian,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 921,
    "endFrame": 956,
    "tokens": [
      {
        "text": "saat",
        "highlight": false
      },
      {
        "text": "menghadiri",
        "highlight": false
      },
      {
        "text": "reuni",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 956,
    "endFrame": 996,
    "tokens": [
      {
        "text": "akbar",
        "highlight": false
      },
      {
        "text": "SMA,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 996,
    "endFrame": 1032,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "melihat",
        "highlight": false
      },
      {
        "text": "kursi-kursi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1032,
    "endFrame": 1073,
    "tokens": [
      {
        "text": "aula",
        "highlight": false
      },
      {
        "text": "dipenuhi",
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
    "startFrame": 1073,
    "endFrame": 1095,
    "tokens": [
      {
        "text": "lama",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kini",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1095,
    "endFrame": 1134,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "sukses.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1134,
    "endFrame": 1167,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "sudut",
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
    "startFrame": 1167,
    "endFrame": 1195,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "bertanya",
        "highlight": false
      },
      {
        "text": "pelan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1195,
    "endFrame": 1224,
    "tokens": [
      {
        "text": "pada",
        "highlight": false
      },
      {
        "text": "Dito,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1224,
    "endFrame": 1237,
    "tokens": [
      {
        "text": "teman",
        "highlight": false
      },
      {
        "text": "sekelas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1237,
    "endFrame": 1272,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "dulu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1272,
    "endFrame": 1297,
    "tokens": [
      {
        "text": "kenapa",
        "highlight": false
      },
      {
        "text": "Bagas",
        "highlight": true
      },
      {
        "text": "tidak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1297,
    "endFrame": 1334,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "datang",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1334,
    "endFrame": 1386,
    "tokens": [
      {
        "text": "sombong",
        "highlight": true
      },
      {
        "text": "sekali.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1386,
    "endFrame": 1399,
    "tokens": [
      {
        "text": "Dia",
        "highlight": false
      },
      {
        "text": "nggak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1399,
    "endFrame": 1444,
    "tokens": [
      {
        "text": "sombong,",
        "highlight": true
      },
      {
        "text": "Ka...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1444,
    "endFrame": 1486,
    "tokens": [
      {
        "text": "seminggu",
        "highlight": false
      },
      {
        "text": "setelah",
        "highlight": false
      },
      {
        "text": "lulus,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1486,
    "endFrame": 1517,
    "tokens": [
      {
        "text": "ayahnya",
        "highlight": true
      },
      {
        "text": "stroke.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1526,
    "endFrame": 1563,
    "tokens": [
      {
        "text": "Bagas",
        "highlight": true
      },
      {
        "text": "jual",
        "highlight": true
      },
      {
        "text": "HP-nya",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1563,
    "endFrame": 1596,
    "tokens": [
      {
        "text": "buat",
        "highlight": false
      },
      {
        "text": "biaya",
        "highlight": false
      },
      {
        "text": "berobat,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1596,
    "endFrame": 1633,
    "tokens": [
      {
        "text": "batal",
        "highlight": true
      },
      {
        "text": "kuliah,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1633,
    "endFrame": 1664,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "kerja",
        "highlight": false
      },
      {
        "text": "serabutan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1664,
    "endFrame": 1699,
    "tokens": [
      {
        "text": "gantiin",
        "highlight": false
      },
      {
        "text": "ayahnya.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1709,
    "endFrame": 1729,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1729,
    "endFrame": 1771,
    "tokens": [
      {
        "text": "terdiam",
        "highlight": true
      },
      {
        "text": "membeku",
        "highlight": true
      },
      {
        "text": "mendengar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1771,
    "endFrame": 1804,
    "tokens": [
      {
        "text": "cerita",
        "highlight": false
      },
      {
        "text": "itu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1804,
    "endFrame": 1861,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "selama",
        "highlight": false
      },
      {
        "text": "bertahun-tahun",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1861,
    "endFrame": 1886,
    "tokens": [
      {
        "text": "saat",
        "highlight": false
      },
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "sibuk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1886,
    "endFrame": 1902,
    "tokens": [
      {
        "text": "kuliah",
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
    "startFrame": 1902,
    "endFrame": 1949,
    "tokens": [
      {
        "text": "merayakan",
        "highlight": false
      },
      {
        "text": "wisuda...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1949,
    "endFrame": 1982,
    "tokens": [
      {
        "text": "Bagas",
        "highlight": true
      },
      {
        "text": "memikul",
        "highlight": false
      },
      {
        "text": "beban",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1982,
    "endFrame": 2027,
    "tokens": [
      {
        "text": "keluarganya",
        "highlight": false
      },
      {
        "text": "sendirian,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2027,
    "endFrame": 2064,
    "tokens": [
      {
        "text": "mengangkat",
        "highlight": false
      },
      {
        "text": "barang",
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
    "startFrame": 2064,
    "endFrame": 2101,
    "tokens": [
      {
        "text": "pagi",
        "highlight": false
      },
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2101,
    "endFrame": 2122,
    "tokens": [
      {
        "text": "demi",
        "highlight": false
      },
      {
        "text": "biaya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2122,
    "endFrame": 2168,
    "tokens": [
      {
        "text": "obat",
        "highlight": true
      },
      {
        "text": "ayahnya.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2168,
    "endFrame": 2184,
    "tokens": [
      {
        "text": "Dia",
        "highlight": false
      },
      {
        "text": "sering",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2184,
    "endFrame": 2209,
    "tokens": [
      {
        "text": "lihat",
        "highlight": false
      },
      {
        "text": "kabar",
        "highlight": true
      },
      {
        "text": "kalian",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2209,
    "endFrame": 2247,
    "tokens": [
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "jauh...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2247,
    "endFrame": 2286,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "malu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2286,
    "endFrame": 2318,
    "tokens": [
      {
        "text": "ketemu",
        "highlight": false
      },
      {
        "text": "lagi,",
        "highlight": false
      },
      {
        "text": "Ka.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2328,
    "endFrame": 2356,
    "tokens": [
      {
        "text": "Katanya",
        "highlight": false
      },
      {
        "text": "takut",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2356,
    "endFrame": 2390,
    "tokens": [
      {
        "text": "jadi",
        "highlight": false
      },
      {
        "text": "beban",
        "highlight": true
      },
      {
        "text": "atau",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2390,
    "endFrame": 2434,
    "tokens": [
      {
        "text": "kelihatan",
        "highlight": false
      },
      {
        "text": "tertinggal.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2443,
    "endFrame": 2487,
    "tokens": [
      {
        "text": "Mataku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "memanas",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2487,
    "endFrame": 2525,
    "tokens": [
      {
        "text": "menatap",
        "highlight": false
      },
      {
        "text": "layar",
        "highlight": false
      },
      {
        "text": "HP",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2525,
    "endFrame": 2553,
    "tokens": [
      {
        "text": "berisi",
        "highlight": false
      },
      {
        "text": "chat",
        "highlight": false
      },
      {
        "text": "centang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2553,
    "endFrame": 2584,
    "tokens": [
      {
        "text": "satu",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "dulu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2584,
    "endFrame": 2629,
    "tokens": [
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "kubenci.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2629,
    "endFrame": 2665,
    "tokens": [
      {
        "text": "Malam",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "juga,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2665,
    "endFrame": 2703,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "memutuskan",
        "highlight": false
      },
      {
        "text": "mencari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2703,
    "endFrame": 2743,
    "tokens": [
      {
        "text": "alamat",
        "highlight": true
      },
      {
        "text": "rumahnya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2743,
    "endFrame": 2778,
    "tokens": [
      {
        "text": "Karena",
        "highlight": false
      },
      {
        "text": "terkadang,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2778,
    "endFrame": 2807,
    "tokens": [
      {
        "text": "sahabat",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "menghilang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2807,
    "endFrame": 2852,
    "tokens": [
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "hidup",
        "highlight": false
      },
      {
        "text": "kita...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2852,
    "endFrame": 2896,
    "tokens": [
      {
        "text": "bukan",
        "highlight": false
      },
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "lupa,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2896,
    "endFrame": 2927,
    "tokens": [
      {
        "text": "melainkan",
        "highlight": false
      },
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "dia",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2927,
    "endFrame": 2976,
    "tokens": [
      {
        "text": "sedang",
        "highlight": false
      },
      {
        "text": "berjuang",
        "highlight": true
      },
      {
        "text": "sendirian",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2976,
    "endFrame": 3005,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "terlalu",
        "highlight": false
      },
      {
        "text": "malu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3005,
    "endFrame": 3059,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "meminta",
        "highlight": false
      },
      {
        "text": "tolong.",
        "highlight": true
      }
    ]
  }
],
};
