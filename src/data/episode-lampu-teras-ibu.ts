import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 32 (Engine V6 + Karakter V6.5 — Renungan Keluarga): "LAMPU TERAS YANG TIDAK PERNAH DIMATIKAN" (A1)
 * - 3 Set 3D Baru: GangKampungMalamLampuTerasSet3D, RuangTamuKursiRotanIbuSet3D, SaklarLampuTerasMacroSet3D
 * - Debut penuh Karakter V6.5 (ibuDewasa hijabSyari khimar lembut + karyawanArif kapsul mulus)
 */
export const EPISODE_LAMPU_TERAS_IBU: EpisodeConfig = {
  id: 'LampuTerasIbu',
  title: {
    line1: 'LAMPU TERAS',
    line2: 'Yang Tak Pernah Mati',
  },
  coverThumbnail: {
    src: 'assets/covers/ep032-bg.jpg',
    badge: 'EP 32 • RENUNGAN KELUARGA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/lampu-teras-ibu/vo.mp3',
  bgmSrc: 'assets/lampu-teras-ibu/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat momen grendel dikunci & klik saklar LAMPU TERAS padam
  bgmSilenceRange: [2288, 2522],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..450): Gang kampung gelap jam 1 malam — hanya 1 lampu teras di ujung menyala terang ===
    {
      id: 's01-gang-gelap-satu-lampu-teras',
      durationInFrames: 450,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangKampungMalamLampuTerasV4',
        lighting: 'v4TwilightStreetCinema',
        ep32PorchLightOn: true,
        camFrom: [-0.25, 1.88, 6.25],
        camTo: [0.18, 1.62, 3.05],
        camArcX: 0.08,
        lookFrom: [0.1, 1.48, -2.2],
        lookTo: [0.12, 1.38, -2.2],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-pulang-lembur-1',
            role: 'karyawanArif',
            walkFrom: [-0.15, 0, 4.45],
            position: [0.12, 0, 0.92],
            walkRotationYFrom: Math.PI,
            rotationY: Math.PI,
            scale: 1.0,
            posture: 'stand',
            action: 'walk',
            walkFrames: [18, 420],
            wearBackpack: true,
            mood: 'thoughtful',
            headPitch: 0.08,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 2 (Global 450..885): Membuka pagar besi pelan-pelan di depan teras yang hangat ===
    {
      id: 's02-buka-pagar-besi-pelan',
      durationInFrames: 435,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangKampungMalamLampuTerasV4',
        lighting: 'v4TwilightStreetCinema',
        ep32PorchLightOn: true,
        ep32GateOpenFrames: [195, 340],
        camFrom: [-1.45, 1.56, 2.38],
        camTo: [-0.88, 1.46, 1.35],
        camArcX: -0.06,
        lookFrom: [0.42, 1.18, -0.35],
        lookTo: [0.48, 1.16, -0.55],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-buka-pagar-2',
            role: 'karyawanArif',
            walkFrom: [0.35, 0, 1.42],
            position: [0.55, 0, 0.35],
            walkRotationYFrom: Math.PI - 0.18,
            rotationY: Math.PI - 0.25,
            scale: 1.0,
            posture: 'stand',
            action: 'walk',
            walkFrames: [15, 185],
            wearBackpack: true,
            mood: 'thoughtful',
            headPitch: 0.06,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 3 (Global 885..1055): Di teras depan — kaki terhenti menoleh ke balik kaca jendela ruang tamu ===
    {
      id: 's03-teras-terhenti-di-jendela',
      durationInFrames: 170,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangKampungMalamLampuTerasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep32PorchLightOn: true,
        ep32GateAlreadyOpen: true,
        camFrom: [-1.52, 1.52, -0.25],
        camTo: [-1.05, 1.44, -0.78],
        camArcX: -0.04,
        lookFrom: [0.65, 1.38, -2.0],
        lookTo: [0.85, 1.4, -2.18],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-intip-jendela-3',
            role: 'karyawanArif',
            walkFrom: [0.52, 0, -0.35],
            position: [0.22, 0, -1.08],
            walkRotationYFrom: Math.PI + 0.25,
            rotationY: Math.PI - 0.65,
            scale: 1.0,
            posture: 'stand',
            action: 'walk',
            walkFrames: [5, 76],
            wearBackpack: true,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 84, mood: 'surprised' },
            headYaw: -0.32,
            headPitch: 0.04,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 4 (Global 1055..1345): REVEAL RUANG TAMU — Ibu tertidur duduk di kursi rotan sambil menunggu ===
    {
      id: 's04-ibu-tertidur-kursi-rotan',
      durationInFrames: 290,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKursiRotanIbuV4',
        lighting: 'v4WarungDuskWarm',
        ep32TudungOpen: false,
        camFrom: [0.65, 1.38, 1.55],
        camTo: [0.08, 1.24, 0.82],
        camArcX: 0.04,
        lookFrom: [-0.78, 1.06, -0.58],
        lookTo: [-0.82, 1.08, -0.58],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-tertidur-4',
            role: 'ibuDewasa',
            position: [-0.82, 0.04, -0.56],
            rotationY: 0.42,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            eyesClosedFrames: [0, 290],
            headPitch: 0.22,
            headRoll: 0.14,
            blinkOffset: 99,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1345..1780): Meja makan bertudung saji & lauk hangat + jam dinding 01:15 ===
    {
      id: 's05-tudung-saji-dan-jam-01-15',
      durationInFrames: 435,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKursiRotanIbuV4',
        lighting: 'v4WarungDuskWarm',
        ep32TudungOpen: false,
        camFrom: [0.55, 1.28, 1.35],
        camTo: [0.18, 1.72, 1.62],
        camArcY: 0.04,
        lookFrom: [0.46, 0.96, -0.36],
        lookTo: [0.18, 1.78, -2.05],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-tertidur-5',
            role: 'ibuDewasa',
            position: [-0.82, 0.04, -0.56],
            rotationY: 0.42,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            eyesClosedFrames: [0, 435],
            headPitch: 0.22,
            headRoll: 0.14,
            blinkOffset: 99,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1780..2032): DIALOG IBU — "Eh, baru pulang ya, Nak? Lauknya masih Ibu tutup di meja..." ===
    {
      id: 's06-dialog-ibu-bangun-menyambut',
      durationInFrames: 252,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKursiRotanIbuV4',
        lighting: 'v4WarungDuskWarm',
        ep32TudungOpen: false,
        camFrom: [0.05, 1.28, 0.72],
        camTo: [-0.18, 1.22, 0.42],
        camArcX: -0.02,
        lookFrom: [-0.82, 1.08, -0.56],
        lookTo: [-0.82, 1.08, -0.56],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-menyambut-6',
            role: 'ibuDewasa',
            position: [-0.82, 0.04, -0.56],
            rotationY: 0.48,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[6, 242]],
            eyesClosedFrames: [0, 12],
            mood: 'warmSmile',
            headPitch: 0.04,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 7 (Global 2032..2288): Anak berdiri di ruang tamu, mata berkaca-kaca sadar arti pengorbanan Ibu ===
    {
      id: 's07-anak-berkaca-kaca-sadar',
      durationInFrames: 256,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKursiRotanIbuV4',
        lighting: 'v4WarungDuskWarm',
        ep32TudungOpen: false,
        camFrom: [-0.72, 1.44, 1.48],
        camTo: [-0.42, 1.38, 1.14],
        camArcX: 0.03,
        lookFrom: [0.22, 1.24, 0.35],
        lookTo: [0.22, 1.24, 0.35],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-terharu-7',
            role: 'karyawanArif',
            position: [0.22, 0, 0.35],
            rotationY: -0.62,
            scale: 1.0,
            posture: 'stand',
            action: 'standTouchChest',
            wearBackpack: false,
            mood: 'moved',
            teary: true,
            headPitch: 0.1,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2288..2522): TWIST MACRO + BGM SILENCE DROP — Kunci grendel pintu & KLIK saklar LAMPU TERAS OFF! ===
    {
      id: 's08-macro-kunci-pintu-saklar-off',
      durationInFrames: 234,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'saklarLampuTerasMacroV4',
        lighting: 'v4WarungDuskWarm',
        ep32LockFrames: [34, 88],
        ep32SwitchOffFrame: 144,
        camFrom: [-0.36, 0.16, 2.78],
        camTo: [0.36, 0.12, 2.42],
        camArcY: 0.02,
        lookFrom: [-0.22, 0.14, -0.15],
        lookTo: [0.38, 0.12, -0.22],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 9 (Global 2522..2825): Duduk hangat berdua di ruang tamu, tudung saji dibuka, penuh syukur ===
    {
      id: 's09-makan-malam-hangat-berdua',
      durationInFrames: 303,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKursiRotanIbuV4',
        lighting: 'v4GoldenAfternoon',
        ep32TudungOpen: true,
        camFrom: [-0.08, 1.56, 3.88],
        camTo: [-0.05, 1.46, 3.25],
        camArcX: -0.04,
        lookFrom: [-0.08, 1.04, -0.18],
        lookTo: [-0.08, 1.04, -0.22],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-hangat-9',
            role: 'ibuDewasa',
            position: [-0.82, 0.04, -0.56],
            rotationY: 0.56,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 22,
          },
          {
            id: 'anak-makan-hangat-9',
            role: 'karyawanArif',
            position: [0.64, 0.04, 0.30],
            rotationY: -0.58,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            wearBackpack: false,
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2813..3125, dissolve 12f -> 312f): PENUTUP TENANG — Gang malam sunyi, lampu teras akhirnya padam ===
    {
      id: 's10-penutup-lampu-teras-padam-tenang',
      durationInFrames: 312,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangKampungMalamLampuTerasV4',
        lighting: 'v4TwilightStreetCinema',
        ep32PorchLightOn: false,
        ep32GateAlreadyOpen: false,
        camFrom: [0.12, 1.62, 2.85],
        camTo: [-0.18, 2.08, 5.95],
        camArcY: 0.08,
        lookFrom: [0.08, 1.48, -2.2],
        lookTo: [0.05, 1.62, -2.2],
        fov: 48,
        camEasing: 'inOutQuad',
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-alley-crickets-1',
      src: 'assets/lampu-teras-ibu/sfx/midnight_alley_crickets_footsteps.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.44,
    },
    {
      id: 'sfx-alley-crickets-2',
      src: 'assets/lampu-teras-ibu/sfx/midnight_alley_crickets_footsteps.mp3',
      startFrame: 424,
      durationInFrames: 420,
      volume: 0.40,
    },
    {
      id: 'sfx-iron-gate-creak',
      src: 'assets/lampu-teras-ibu/sfx/iron_gate_latch_quiet_creak.mp3',
      startFrame: 642,
      durationInFrames: 82,
      volume: 0.65,
    },
    {
      id: 'sfx-home-stillness-1',
      src: 'assets/lampu-teras-ibu/sfx/warm_home_night_stillness.mp3',
      startFrame: 1060,
      durationInFrames: 360,
      volume: 0.45,
    },
    {
      id: 'sfx-home-stillness-2',
      src: 'assets/lampu-teras-ibu/sfx/warm_home_night_stillness.mp3',
      startFrame: 1420,
      durationInFrames: 360,
      volume: 0.44,
    },
    {
      id: 'sfx-home-stillness-3',
      src: 'assets/lampu-teras-ibu/sfx/warm_home_night_stillness.mp3',
      startFrame: 1780,
      durationInFrames: 360,
      volume: 0.40,
    },
    {
      id: 'sfx-door-lock-click',
      src: 'assets/lampu-teras-ibu/sfx/door_key_lock_click_soft.mp3',
      startFrame: 2322,
      durationInFrames: 72,
      volume: 0.70,
    },
    {
      id: 'sfx-porch-switch-off',
      src: 'assets/lampu-teras-ibu/sfx/light_switch_click_porch.mp3',
      startFrame: 2430,
      durationInFrames: 40,
      volume: 0.85,
    },
    {
      id: 'sfx-home-stillness-outro',
      src: 'assets/lampu-teras-ibu/sfx/warm_home_night_stillness.mp3',
      startFrame: 2525,
      durationInFrames: 300,
      volume: 0.44,
    },
    {
      id: 'sfx-alley-crickets-end',
      src: 'assets/lampu-teras-ibu/sfx/midnight_alley_crickets_footsteps.mp3',
      startFrame: 2820,
      durationInFrames: 300,
      volume: 0.42,
    },
  ],
  words: [
  {
    "text": "SETIAP",
    "startFrame": 4,
    "endFrame": 17
  },
  {
    "text": "KALI",
    "startFrame": 17,
    "endFrame": 24
  },
  {
    "text": "AKU",
    "startFrame": 24,
    "endFrame": 31
  },
  {
    "text": "PULANG",
    "startFrame": 31,
    "endFrame": 38,
    "highlight": true
  },
  {
    "text": "LEMBUR",
    "startFrame": 38,
    "endFrame": 47,
    "highlight": true
  },
  {
    "text": "JAM",
    "startFrame": 47,
    "endFrame": 53,
    "highlight": true
  },
  {
    "text": "SATU",
    "startFrame": 53,
    "endFrame": 58,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 58,
    "endFrame": 84,
    "highlight": true
  },
  {
    "text": "GANG",
    "startFrame": 84,
    "endFrame": 91
  },
  {
    "text": "KAMPUNG",
    "startFrame": 91,
    "endFrame": 100
  },
  {
    "text": "KAMI",
    "startFrame": 100,
    "endFrame": 109
  },
  {
    "text": "SELALU",
    "startFrame": 109,
    "endFrame": 123
  },
  {
    "text": "SUDAH",
    "startFrame": 123,
    "endFrame": 131
  },
  {
    "text": "GELAP",
    "startFrame": 131,
    "endFrame": 142,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 142,
    "endFrame": 147
  },
  {
    "text": "SUNYI",
    "startFrame": 147,
    "endFrame": 173,
    "highlight": true
  },
  {
    "text": "SEMUA",
    "startFrame": 173,
    "endFrame": 182
  },
  {
    "text": "RUMAH",
    "startFrame": 182,
    "endFrame": 189
  },
  {
    "text": "TETANGGA",
    "startFrame": 189,
    "endFrame": 203
  },
  {
    "text": "SUDAH",
    "startFrame": 203,
    "endFrame": 211
  },
  {
    "text": "MEMATIKAN",
    "startFrame": 211,
    "endFrame": 228
  },
  {
    "text": "LAMPU",
    "startFrame": 228,
    "endFrame": 233,
    "highlight": true
  },
  {
    "text": "DEPAN",
    "startFrame": 233,
    "endFrame": 244
  },
  {
    "text": "SEJAK",
    "startFrame": 244,
    "endFrame": 253
  },
  {
    "text": "LAMA",
    "startFrame": 253,
    "endFrame": 282
  },
  {
    "text": "KECUALI",
    "startFrame": 282,
    "endFrame": 307
  },
  {
    "text": "SATU",
    "startFrame": 307,
    "endFrame": 318,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 318,
    "endFrame": 327
  },
  {
    "text": "PALING",
    "startFrame": 327,
    "endFrame": 333
  },
  {
    "text": "UJUNG",
    "startFrame": 333,
    "endFrame": 342
  },
  {
    "text": "LAMPU",
    "startFrame": 358,
    "endFrame": 367,
    "highlight": true
  },
  {
    "text": "TERAS",
    "startFrame": 367,
    "endFrame": 376,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 376,
    "endFrame": 382
  },
  {
    "text": "KAMI",
    "startFrame": 382,
    "endFrame": 393
  },
  {
    "text": "SELALU",
    "startFrame": 393,
    "endFrame": 410
  },
  {
    "text": "SAJA",
    "startFrame": 410,
    "endFrame": 418
  },
  {
    "text": "MENYALA",
    "startFrame": 418,
    "endFrame": 427,
    "highlight": true
  },
  {
    "text": "TERANG",
    "startFrame": 427,
    "endFrame": 440,
    "highlight": true
  },
  {
    "text": "AWALNYA",
    "startFrame": 453,
    "endFrame": 473
  },
  {
    "text": "AKU",
    "startFrame": 473,
    "endFrame": 479
  },
  {
    "text": "MENGIRA",
    "startFrame": 479,
    "endFrame": 493
  },
  {
    "text": "IBU",
    "startFrame": 493,
    "endFrame": 499,
    "highlight": true
  },
  {
    "text": "CUMA",
    "startFrame": 499,
    "endFrame": 508
  },
  {
    "text": "SERING",
    "startFrame": 508,
    "endFrame": 515
  },
  {
    "text": "LUPA",
    "startFrame": 515,
    "endFrame": 526,
    "highlight": true
  },
  {
    "text": "MEMATIKANNYA",
    "startFrame": 526,
    "endFrame": 545
  },
  {
    "text": "SEBELUM",
    "startFrame": 545,
    "endFrame": 556
  },
  {
    "text": "TIDUR",
    "startFrame": 556,
    "endFrame": 585,
    "highlight": true
  },
  {
    "text": "SEPERTI",
    "startFrame": 585,
    "endFrame": 598
  },
  {
    "text": "BIASA",
    "startFrame": 598,
    "endFrame": 618
  },
  {
    "text": "MALAM",
    "startFrame": 618,
    "endFrame": 626,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 626,
    "endFrame": 639
  },
  {
    "text": "AKU",
    "startFrame": 639,
    "endFrame": 647
  },
  {
    "text": "MELANGKAH",
    "startFrame": 647,
    "endFrame": 662
  },
  {
    "text": "MENYUSURI",
    "startFrame": 662,
    "endFrame": 681
  },
  {
    "text": "GANG",
    "startFrame": 681,
    "endFrame": 686
  },
  {
    "text": "YANG",
    "startFrame": 686,
    "endFrame": 691
  },
  {
    "text": "DINGIN",
    "startFrame": 691,
    "endFrame": 722
  },
  {
    "text": "LALU",
    "startFrame": 722,
    "endFrame": 733
  },
  {
    "text": "MEMBUKA",
    "startFrame": 733,
    "endFrame": 746
  },
  {
    "text": "PAGAR",
    "startFrame": 746,
    "endFrame": 753,
    "highlight": true
  },
  {
    "text": "BESI",
    "startFrame": 753,
    "endFrame": 764,
    "highlight": true
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 764,
    "endFrame": 792
  },
  {
    "text": "SUPAYA",
    "startFrame": 792,
    "endFrame": 802
  },
  {
    "text": "TIDAK",
    "startFrame": 802,
    "endFrame": 808
  },
  {
    "text": "BERISIK",
    "startFrame": 808,
    "endFrame": 826
  },
  {
    "text": "DAN",
    "startFrame": 826,
    "endFrame": 829
  },
  {
    "text": "MEMBANGUNKAN",
    "startFrame": 829,
    "endFrame": 849
  },
  {
    "text": "ORANG",
    "startFrame": 849,
    "endFrame": 856
  },
  {
    "text": "RUMAH",
    "startFrame": 856,
    "endFrame": 879
  },
  {
    "text": "TAPI",
    "startFrame": 891,
    "endFrame": 902
  },
  {
    "text": "BEGITU",
    "startFrame": 902,
    "endFrame": 913
  },
  {
    "text": "MELANGKAH",
    "startFrame": 913,
    "endFrame": 928
  },
  {
    "text": "MELEWATI",
    "startFrame": 928,
    "endFrame": 943
  },
  {
    "text": "JENDELA",
    "startFrame": 943,
    "endFrame": 953,
    "highlight": true
  },
  {
    "text": "RUANG",
    "startFrame": 953,
    "endFrame": 961
  },
  {
    "text": "TAMU",
    "startFrame": 961,
    "endFrame": 982
  },
  {
    "text": "KAKIKU",
    "startFrame": 982,
    "endFrame": 997
  },
  {
    "text": "LANGSUNG",
    "startFrame": 997,
    "endFrame": 1011
  },
  {
    "text": "TERHENTI",
    "startFrame": 1011,
    "endFrame": 1042,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 1042,
    "endFrame": 1051
  },
  {
    "text": "BALIK",
    "startFrame": 1051,
    "endFrame": 1056
  },
  {
    "text": "KACA",
    "startFrame": 1056,
    "endFrame": 1064
  },
  {
    "text": "JENDELA",
    "startFrame": 1064,
    "endFrame": 1079,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1079,
    "endFrame": 1085
  },
  {
    "text": "TIRAINYA",
    "startFrame": 1085,
    "endFrame": 1101
  },
  {
    "text": "SEDIKIT",
    "startFrame": 1101,
    "endFrame": 1113
  },
  {
    "text": "TERBUKA",
    "startFrame": 1113,
    "endFrame": 1137
  },
  {
    "text": "KULIHAT",
    "startFrame": 1137,
    "endFrame": 1151
  },
  {
    "text": "IBU",
    "startFrame": 1151,
    "endFrame": 1161,
    "highlight": true
  },
  {
    "text": "TERTIDUR",
    "startFrame": 1161,
    "endFrame": 1178,
    "highlight": true
  },
  {
    "text": "DUDUK",
    "startFrame": 1178,
    "endFrame": 1186
  },
  {
    "text": "DI",
    "startFrame": 1186,
    "endFrame": 1189
  },
  {
    "text": "KURSI",
    "startFrame": 1189,
    "endFrame": 1197,
    "highlight": true
  },
  {
    "text": "ROTAN",
    "startFrame": 1197,
    "endFrame": 1224,
    "highlight": true
  },
  {
    "text": "KEPALANYA",
    "startFrame": 1224,
    "endFrame": 1243
  },
  {
    "text": "BERSANDAR",
    "startFrame": 1243,
    "endFrame": 1258
  },
  {
    "text": "PELAN",
    "startFrame": 1258,
    "endFrame": 1274
  },
  {
    "text": "SAMBIL",
    "startFrame": 1274,
    "endFrame": 1285
  },
  {
    "text": "MEMELUK",
    "startFrame": 1285,
    "endFrame": 1296
  },
  {
    "text": "JAKET",
    "startFrame": 1296,
    "endFrame": 1304
  },
  {
    "text": "TIPISNYA",
    "startFrame": 1304,
    "endFrame": 1337
  },
  {
    "text": "DI",
    "startFrame": 1351,
    "endFrame": 1355
  },
  {
    "text": "MEJA",
    "startFrame": 1355,
    "endFrame": 1365
  },
  {
    "text": "DI",
    "startFrame": 1365,
    "endFrame": 1368
  },
  {
    "text": "SAMPINGNYA",
    "startFrame": 1368,
    "endFrame": 1396
  },
  {
    "text": "TUDUNG",
    "startFrame": 1396,
    "endFrame": 1405,
    "highlight": true
  },
  {
    "text": "SAJI",
    "startFrame": 1405,
    "endFrame": 1417,
    "highlight": true
  },
  {
    "text": "MASIH",
    "startFrame": 1417,
    "endFrame": 1426
  },
  {
    "text": "RAPI",
    "startFrame": 1426,
    "endFrame": 1439
  },
  {
    "text": "MENUTUPI",
    "startFrame": 1439,
    "endFrame": 1455
  },
  {
    "text": "SEPIRING",
    "startFrame": 1455,
    "endFrame": 1465
  },
  {
    "text": "NASI",
    "startFrame": 1465,
    "endFrame": 1488
  },
  {
    "text": "LAUK",
    "startFrame": 1488,
    "endFrame": 1497,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 1497,
    "endFrame": 1517,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1517,
    "endFrame": 1522
  },
  {
    "text": "SEGELAS",
    "startFrame": 1522,
    "endFrame": 1533
  },
  {
    "text": "TEH",
    "startFrame": 1533,
    "endFrame": 1561
  },
  {
    "text": "JAM",
    "startFrame": 1561,
    "endFrame": 1565,
    "highlight": true
  },
  {
    "text": "DINDING",
    "startFrame": 1565,
    "endFrame": 1576,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 1576,
    "endFrame": 1584
  },
  {
    "text": "MENUNJUKKAN",
    "startFrame": 1584,
    "endFrame": 1601
  },
  {
    "text": "PUKUL",
    "startFrame": 1601,
    "endFrame": 1609
  },
  {
    "text": "SATU",
    "startFrame": 1609,
    "endFrame": 1619,
    "highlight": true
  },
  {
    "text": "LEWAT",
    "startFrame": 1619,
    "endFrame": 1628
  },
  {
    "text": "LIMA",
    "startFrame": 1628,
    "endFrame": 1633,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 1633,
    "endFrame": 1663,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 1663,
    "endFrame": 1673
  },
  {
    "text": "IBU",
    "startFrame": 1673,
    "endFrame": 1682,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 1682,
    "endFrame": 1697
  },
  {
    "text": "TIDAK",
    "startFrame": 1697,
    "endFrame": 1707
  },
  {
    "text": "PERNAH",
    "startFrame": 1707,
    "endFrame": 1717
  },
  {
    "text": "BENAR-BENAR",
    "startFrame": 1717,
    "endFrame": 1733
  },
  {
    "text": "TIDUR",
    "startFrame": 1733,
    "endFrame": 1743,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1743,
    "endFrame": 1746
  },
  {
    "text": "KAMAR",
    "startFrame": 1746,
    "endFrame": 1771
  },
  {
    "text": "EH",
    "startFrame": 1786,
    "endFrame": 1802
  },
  {
    "text": "BARU",
    "startFrame": 1802,
    "endFrame": 1808
  },
  {
    "text": "PULANG",
    "startFrame": 1808,
    "endFrame": 1821,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 1821,
    "endFrame": 1825
  },
  {
    "text": "NAK",
    "startFrame": 1825,
    "endFrame": 1842,
    "highlight": true
  },
  {
    "text": "CAPEK",
    "startFrame": 1842,
    "endFrame": 1853,
    "highlight": true
  },
  {
    "text": "BANGET",
    "startFrame": 1853,
    "endFrame": 1864
  },
  {
    "text": "HARI",
    "startFrame": 1864,
    "endFrame": 1873
  },
  {
    "text": "INI",
    "startFrame": 1873,
    "endFrame": 1893
  },
  {
    "text": "LAUKNYA",
    "startFrame": 1893,
    "endFrame": 1908
  },
  {
    "text": "MASIH",
    "startFrame": 1908,
    "endFrame": 1914
  },
  {
    "text": "IBU",
    "startFrame": 1914,
    "endFrame": 1921,
    "highlight": true
  },
  {
    "text": "TUTUP",
    "startFrame": 1921,
    "endFrame": 1928
  },
  {
    "text": "DI",
    "startFrame": 1928,
    "endFrame": 1934
  },
  {
    "text": "MEJA",
    "startFrame": 1934,
    "endFrame": 1961
  },
  {
    "text": "KAMU",
    "startFrame": 1961,
    "endFrame": 1968
  },
  {
    "text": "MAKAN",
    "startFrame": 1968,
    "endFrame": 1975,
    "highlight": true
  },
  {
    "text": "DULU",
    "startFrame": 1975,
    "endFrame": 1982
  },
  {
    "text": "YA",
    "startFrame": 1982,
    "endFrame": 1993
  },
  {
    "text": "SEBELUM",
    "startFrame": 1993,
    "endFrame": 2002
  },
  {
    "text": "TIDUR",
    "startFrame": 2002,
    "endFrame": 2022,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 2036,
    "endFrame": 2047
  },
  {
    "text": "ITULAH",
    "startFrame": 2047,
    "endFrame": 2063
  },
  {
    "text": "MATAKU",
    "startFrame": 2063,
    "endFrame": 2078
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2078,
    "endFrame": 2091
  },
  {
    "text": "BERKACA-KACA",
    "startFrame": 2091,
    "endFrame": 2124,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2124,
    "endFrame": 2131
  },
  {
    "text": "AKU",
    "startFrame": 2131,
    "endFrame": 2140
  },
  {
    "text": "BARU",
    "startFrame": 2140,
    "endFrame": 2149
  },
  {
    "text": "MENYADARI",
    "startFrame": 2149,
    "endFrame": 2167
  },
  {
    "text": "SATU",
    "startFrame": 2167,
    "endFrame": 2179,
    "highlight": true
  },
  {
    "text": "HAL",
    "startFrame": 2179,
    "endFrame": 2184
  },
  {
    "text": "YANG",
    "startFrame": 2184,
    "endFrame": 2192
  },
  {
    "text": "SELAMA",
    "startFrame": 2192,
    "endFrame": 2206
  },
  {
    "text": "BERTAHUN-TAHUN",
    "startFrame": 2206,
    "endFrame": 2231,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 2231,
    "endFrame": 2242
  },
  {
    "text": "PERNAH",
    "startFrame": 2242,
    "endFrame": 2250
  },
  {
    "text": "KUPERHATIKAN",
    "startFrame": 2250,
    "endFrame": 2288
  },
  {
    "text": "BEGITU",
    "startFrame": 2288,
    "endFrame": 2301
  },
  {
    "text": "AKU",
    "startFrame": 2301,
    "endFrame": 2307
  },
  {
    "text": "MASUK",
    "startFrame": 2307,
    "endFrame": 2317
  },
  {
    "text": "RUMAH",
    "startFrame": 2317,
    "endFrame": 2329
  },
  {
    "text": "DAN",
    "startFrame": 2329,
    "endFrame": 2333
  },
  {
    "text": "MENGUNCI",
    "startFrame": 2333,
    "endFrame": 2344,
    "highlight": true
  },
  {
    "text": "PINTU",
    "startFrame": 2344,
    "endFrame": 2353,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 2353,
    "endFrame": 2361
  },
  {
    "text": "DALAM",
    "startFrame": 2361,
    "endFrame": 2389,
    "highlight": true
  },
  {
    "text": "BARULAH",
    "startFrame": 2389,
    "endFrame": 2407
  },
  {
    "text": "IBU",
    "startFrame": 2407,
    "endFrame": 2413,
    "highlight": true
  },
  {
    "text": "MELANGKAH",
    "startFrame": 2413,
    "endFrame": 2430
  },
  {
    "text": "PELAN",
    "startFrame": 2430,
    "endFrame": 2442
  },
  {
    "text": "MENEKAN",
    "startFrame": 2442,
    "endFrame": 2457
  },
  {
    "text": "SAKLAR",
    "startFrame": 2457,
    "endFrame": 2470,
    "highlight": true
  },
  {
    "text": "LAMPU",
    "startFrame": 2470,
    "endFrame": 2478,
    "highlight": true
  },
  {
    "text": "TERAS",
    "startFrame": 2478,
    "endFrame": 2484,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2497,
    "endFrame": 2511
  },
  {
    "text": "TERNYATA",
    "startFrame": 2526,
    "endFrame": 2553
  },
  {
    "text": "IBU",
    "startFrame": 2553,
    "endFrame": 2562,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 2562,
    "endFrame": 2568
  },
  {
    "text": "PERNAH",
    "startFrame": 2568,
    "endFrame": 2577
  },
  {
    "text": "LUPA",
    "startFrame": 2577,
    "endFrame": 2588,
    "highlight": true
  },
  {
    "text": "MEMATIKAN",
    "startFrame": 2588,
    "endFrame": 2606
  },
  {
    "text": "LAMPU",
    "startFrame": 2606,
    "endFrame": 2633,
    "highlight": true
  },
  {
    "text": "BERTAHUN-TAHUN",
    "startFrame": 2633,
    "endFrame": 2671,
    "highlight": true
  },
  {
    "text": "BELIAU",
    "startFrame": 2671,
    "endFrame": 2682
  },
  {
    "text": "TIDAK",
    "startFrame": 2682,
    "endFrame": 2688
  },
  {
    "text": "PERNAH",
    "startFrame": 2688,
    "endFrame": 2697
  },
  {
    "text": "BISA",
    "startFrame": 2697,
    "endFrame": 2704
  },
  {
    "text": "TIDUR",
    "startFrame": 2704,
    "endFrame": 2714,
    "highlight": true
  },
  {
    "text": "TENANG",
    "startFrame": 2714,
    "endFrame": 2726,
    "highlight": true
  },
  {
    "text": "SEBELUM",
    "startFrame": 2726,
    "endFrame": 2737
  },
  {
    "text": "ANAKNYA",
    "startFrame": 2737,
    "endFrame": 2754
  },
  {
    "text": "BENAR-BENAR",
    "startFrame": 2754,
    "endFrame": 2773
  },
  {
    "text": "PULANG",
    "startFrame": 2773,
    "endFrame": 2784,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 2784,
    "endFrame": 2791
  },
  {
    "text": "SELAMAT",
    "startFrame": 2791,
    "endFrame": 2815,
    "highlight": true
  },
  {
    "text": "KALAU",
    "startFrame": 2828,
    "endFrame": 2835
  },
  {
    "text": "MALAM",
    "startFrame": 2835,
    "endFrame": 2844,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 2844,
    "endFrame": 2851
  },
  {
    "text": "LAMPU",
    "startFrame": 2851,
    "endFrame": 2859,
    "highlight": true
  },
  {
    "text": "TERAS",
    "startFrame": 2859,
    "endFrame": 2868,
    "highlight": true
  },
  {
    "text": "RUMAHMU",
    "startFrame": 2868,
    "endFrame": 2882
  },
  {
    "text": "MASIH",
    "startFrame": 2882,
    "endFrame": 2888
  },
  {
    "text": "MENYALA",
    "startFrame": 2888,
    "endFrame": 2902,
    "highlight": true
  },
  {
    "text": "MENUNGGUMU",
    "startFrame": 2902,
    "endFrame": 2936,
    "highlight": true
  },
  {
    "text": "PULANGLAH",
    "startFrame": 2936,
    "endFrame": 2952
  },
  {
    "text": "DENGAN",
    "startFrame": 2952,
    "endFrame": 2959
  },
  {
    "text": "RINDU",
    "startFrame": 2959,
    "endFrame": 2984,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2984,
    "endFrame": 2991
  },
  {
    "text": "PELUKLAH",
    "startFrame": 2991,
    "endFrame": 3006,
    "highlight": true
  },
  {
    "text": "IBUMU",
    "startFrame": 3006,
    "endFrame": 3024,
    "highlight": true
  },
  {
    "text": "SELAGI",
    "startFrame": 3024,
    "endFrame": 3037
  },
  {
    "text": "BELIAU",
    "startFrame": 3037,
    "endFrame": 3048
  },
  {
    "text": "MASIH",
    "startFrame": 3048,
    "endFrame": 3055
  },
  {
    "text": "ADA",
    "startFrame": 3055,
    "endFrame": 3071
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 31,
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
    "startFrame": 31,
    "endFrame": 53,
    "tokens": [
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "lembur",
        "highlight": true
      },
      {
        "text": "jam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 53,
    "endFrame": 84,
    "tokens": [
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
    "startFrame": 84,
    "endFrame": 109,
    "tokens": [
      {
        "text": "gang",
        "highlight": false
      },
      {
        "text": "kampung",
        "highlight": false
      },
      {
        "text": "kami",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 109,
    "endFrame": 142,
    "tokens": [
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "gelap",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 142,
    "endFrame": 173,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "sunyi.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 173,
    "endFrame": 203,
    "tokens": [
      {
        "text": "Semua",
        "highlight": false
      },
      {
        "text": "rumah",
        "highlight": false
      },
      {
        "text": "tetangga",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 203,
    "endFrame": 233,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "mematikan",
        "highlight": false
      },
      {
        "text": "lampu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 233,
    "endFrame": 282,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "sejak",
        "highlight": false
      },
      {
        "text": "lama...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 282,
    "endFrame": 327,
    "tokens": [
      {
        "text": "kecuali",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": true
      },
      {
        "text": "rumah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 327,
    "endFrame": 348,
    "tokens": [
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "ujung.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 358,
    "endFrame": 382,
    "tokens": [
      {
        "text": "Lampu",
        "highlight": true
      },
      {
        "text": "teras",
        "highlight": true
      },
      {
        "text": "rumah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 382,
    "endFrame": 418,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "saja",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 418,
    "endFrame": 446,
    "tokens": [
      {
        "text": "menyala",
        "highlight": true
      },
      {
        "text": "terang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 453,
    "endFrame": 493,
    "tokens": [
      {
        "text": "Awalnya",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "mengira",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 493,
    "endFrame": 515,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "sering",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 515,
    "endFrame": 545,
    "tokens": [
      {
        "text": "lupa",
        "highlight": true
      },
      {
        "text": "mematikannya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 545,
    "endFrame": 585,
    "tokens": [
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "tidur.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 585,
    "endFrame": 618,
    "tokens": [
      {
        "text": "Seperti",
        "highlight": false
      },
      {
        "text": "biasa,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 618,
    "endFrame": 647,
    "tokens": [
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "itu",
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
    "startFrame": 647,
    "endFrame": 686,
    "tokens": [
      {
        "text": "melangkah",
        "highlight": false
      },
      {
        "text": "menyusuri",
        "highlight": false
      },
      {
        "text": "gang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 686,
    "endFrame": 722,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "dingin...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 722,
    "endFrame": 753,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "membuka",
        "highlight": false
      },
      {
        "text": "pagar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 753,
    "endFrame": 802,
    "tokens": [
      {
        "text": "besi",
        "highlight": true
      },
      {
        "text": "pelan-pelan",
        "highlight": false
      },
      {
        "text": "supaya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 802,
    "endFrame": 829,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "berisik",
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
    "startFrame": 829,
    "endFrame": 885,
    "tokens": [
      {
        "text": "membangunkan",
        "highlight": false
      },
      {
        "text": "orang",
        "highlight": false
      },
      {
        "text": "rumah.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 891,
    "endFrame": 913,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "begitu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 913,
    "endFrame": 953,
    "tokens": [
      {
        "text": "melangkah",
        "highlight": false
      },
      {
        "text": "melewati",
        "highlight": false
      },
      {
        "text": "jendela",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 953,
    "endFrame": 982,
    "tokens": [
      {
        "text": "ruang",
        "highlight": false
      },
      {
        "text": "tamu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 982,
    "endFrame": 1042,
    "tokens": [
      {
        "text": "kakiku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "terhenti.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1042,
    "endFrame": 1064,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "balik",
        "highlight": false
      },
      {
        "text": "kaca",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1064,
    "endFrame": 1101,
    "tokens": [
      {
        "text": "jendela",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "tirainya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1101,
    "endFrame": 1137,
    "tokens": [
      {
        "text": "sedikit",
        "highlight": false
      },
      {
        "text": "terbuka,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1137,
    "endFrame": 1161,
    "tokens": [
      {
        "text": "kulihat",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1161,
    "endFrame": 1189,
    "tokens": [
      {
        "text": "tertidur",
        "highlight": true
      },
      {
        "text": "duduk",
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
    "startFrame": 1189,
    "endFrame": 1224,
    "tokens": [
      {
        "text": "kursi",
        "highlight": true
      },
      {
        "text": "rotan...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1224,
    "endFrame": 1258,
    "tokens": [
      {
        "text": "kepalanya",
        "highlight": false
      },
      {
        "text": "bersandar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1258,
    "endFrame": 1296,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "memeluk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1296,
    "endFrame": 1343,
    "tokens": [
      {
        "text": "jaket",
        "highlight": false
      },
      {
        "text": "tipisnya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1351,
    "endFrame": 1396,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "meja",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sampingnya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1396,
    "endFrame": 1417,
    "tokens": [
      {
        "text": "tudung",
        "highlight": true
      },
      {
        "text": "saji",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1417,
    "endFrame": 1455,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "rapi",
        "highlight": false
      },
      {
        "text": "menutupi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1455,
    "endFrame": 1488,
    "tokens": [
      {
        "text": "sepiring",
        "highlight": false
      },
      {
        "text": "nasi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1488,
    "endFrame": 1517,
    "tokens": [
      {
        "text": "lauk",
        "highlight": true
      },
      {
        "text": "hangat,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1517,
    "endFrame": 1561,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "segelas",
        "highlight": false
      },
      {
        "text": "teh.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1561,
    "endFrame": 1584,
    "tokens": [
      {
        "text": "Jam",
        "highlight": true
      },
      {
        "text": "dinding",
        "highlight": true
      },
      {
        "text": "sudah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1584,
    "endFrame": 1619,
    "tokens": [
      {
        "text": "menunjukkan",
        "highlight": false
      },
      {
        "text": "pukul",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1619,
    "endFrame": 1663,
    "tokens": [
      {
        "text": "lewat",
        "highlight": false
      },
      {
        "text": "lima",
        "highlight": true
      },
      {
        "text": "belas...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1663,
    "endFrame": 1697,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "ternyata",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1697,
    "endFrame": 1733,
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
        "text": "benar-benar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1733,
    "endFrame": 1777,
    "tokens": [
      {
        "text": "tidur",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kamar.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1786,
    "endFrame": 1802,
    "tokens": [
      {
        "text": "Eh,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1802,
    "endFrame": 1842,
    "tokens": [
      {
        "text": "baru",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Nak?",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1842,
    "endFrame": 1893,
    "tokens": [
      {
        "text": "Capek",
        "highlight": true
      },
      {
        "text": "banget",
        "highlight": false
      },
      {
        "text": "hari",
        "highlight": false
      },
      {
        "text": "ini?",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1893,
    "endFrame": 1921,
    "tokens": [
      {
        "text": "Lauknya",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1921,
    "endFrame": 1961,
    "tokens": [
      {
        "text": "tutup",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "meja...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1961,
    "endFrame": 1993,
    "tokens": [
      {
        "text": "kamu",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "dulu",
        "highlight": false
      },
      {
        "text": "ya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1993,
    "endFrame": 2028,
    "tokens": [
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "tidur.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2036,
    "endFrame": 2078,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "itulah",
        "highlight": false
      },
      {
        "text": "mataku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2078,
    "endFrame": 2131,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "berkaca-kaca",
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
    "startFrame": 2131,
    "endFrame": 2167,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "baru",
        "highlight": false
      },
      {
        "text": "menyadari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2167,
    "endFrame": 2192,
    "tokens": [
      {
        "text": "satu",
        "highlight": true
      },
      {
        "text": "hal",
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
    "startFrame": 2192,
    "endFrame": 2242,
    "tokens": [
      {
        "text": "selama",
        "highlight": false
      },
      {
        "text": "bertahun-tahun",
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
    "startFrame": 2242,
    "endFrame": 2288,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "kuperhatikan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2288,
    "endFrame": 2317,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "masuk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2317,
    "endFrame": 2344,
    "tokens": [
      {
        "text": "rumah",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "mengunci",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2344,
    "endFrame": 2389,
    "tokens": [
      {
        "text": "pintu",
        "highlight": true
      },
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "dalam...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2389,
    "endFrame": 2430,
    "tokens": [
      {
        "text": "barulah",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "melangkah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2430,
    "endFrame": 2470,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "menekan",
        "highlight": false
      },
      {
        "text": "saklar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2470,
    "endFrame": 2490,
    "tokens": [
      {
        "text": "lampu",
        "highlight": true
      },
      {
        "text": "teras",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2497,
    "endFrame": 2517,
    "tokens": [
      {
        "text": "itu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2526,
    "endFrame": 2562,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2562,
    "endFrame": 2588,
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
        "text": "lupa",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2588,
    "endFrame": 2633,
    "tokens": [
      {
        "text": "mematikan",
        "highlight": false
      },
      {
        "text": "lampu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2633,
    "endFrame": 2671,
    "tokens": [
      {
        "text": "Bertahun-tahun,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2671,
    "endFrame": 2697,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "pernah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2697,
    "endFrame": 2726,
    "tokens": [
      {
        "text": "bisa",
        "highlight": false
      },
      {
        "text": "tidur",
        "highlight": true
      },
      {
        "text": "tenang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2726,
    "endFrame": 2773,
    "tokens": [
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "anaknya",
        "highlight": false
      },
      {
        "text": "benar-benar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2773,
    "endFrame": 2821,
    "tokens": [
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "selamat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2828,
    "endFrame": 2851,
    "tokens": [
      {
        "text": "Kalau",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "ini",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2851,
    "endFrame": 2882,
    "tokens": [
      {
        "text": "lampu",
        "highlight": true
      },
      {
        "text": "teras",
        "highlight": true
      },
      {
        "text": "rumahmu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2882,
    "endFrame": 2936,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "menyala",
        "highlight": true
      },
      {
        "text": "menunggumu...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2936,
    "endFrame": 2984,
    "tokens": [
      {
        "text": "pulanglah",
        "highlight": false
      },
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "rindu,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2984,
    "endFrame": 3006,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "peluklah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3006,
    "endFrame": 3048,
    "tokens": [
      {
        "text": "ibumu",
        "highlight": true
      },
      {
        "text": "selagi",
        "highlight": false
      },
      {
        "text": "beliau",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3048,
    "endFrame": 3085,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "ada.",
        "highlight": false
      }
    ]
  }
],
};
