import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 30 (Nostalgia Keluarga Sinematik V5): "KASET REKAMAN SUARA AYAH" (E3)
 * - 3 Set 3D Baru: GudangBerdebuSoreSet3D -> TapeRecorderKasetMacroSet3D -> KamarMalamAyahRekamKasetSet3D
 * - Prop Baru V5: kasetPitaTua
 * - Audio DSP khusus: suara almarhum Ayah di p4 & p6 diproses efek speaker kaset pita analog + desis pita halus
 */
export const EPISODE_KASET_SUARA_AYAH: EpisodeConfig = {
  id: 'KasetSuaraAyah',
  title: {
    line1: 'KASET SUARA AYAH',
    line2: 'Dongeng Terakhir Sebelum Pergi',
  },
  coverThumbnail: {
    src: 'assets/covers/ep030-bg.jpg',
    badge: 'EP 30 • NOSTALGIA AYAH',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/kaset-suara-ayah/vo.mp3',
  bgmSrc: 'assets/kaset-suara-ayah/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat kaset diputar & suara almarhum Ayah pertama kali terdengar ("Halo, Nak... ini Ayah.")
  bgmSilenceRange: [1265, 1610],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..260): Gudang berdebu sore hari — Dimas berlutut menemukan kardus & tape recorder tua ===
    {
      id: 's01-gudang-berdebu-temukan-kardus',
      durationInFrames: 260,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gudangBerdebuSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep30TapePlaying: false,
        ep30ShowBoxOpen: true,
        camFrom: [1.45, 1.56, 2.15],
        camTo: [0.75, 1.28, 1.48],
        camArcX: -0.05,
        lookFrom: [-0.15, 0.72, -0.22],
        lookTo: [-0.1, 0.68, -0.18],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-berlutut-gudang-1',
            role: 'anakDewasa',
            position: [-0.18, 0, 0.48],
            rotationY: Math.PI - 0.18,
            scale: 1.0,
            posture: 'kneel',
            action: 'idle',
            mood: 'thoughtful',
            headPitch: 0.18,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 260..471): MACRO KASET TUA — Stiker tulisan tangan Ayah "Untuk Dimas — 2008" ===
    {
      id: 's02-macro-kaset-stiker-untuk-dimas',
      durationInFrames: 211,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tapeRecorderKasetMacroV4',
        lighting: 'v4GoldenAfternoon',
        ep30TapePlaying: false,
        camFrom: [0.0, 0.08, 5.28],
        camTo: [0.0, 0.14, 4.78],
        camArcY: 0.01,
        lookFrom: [0.0, 0.08, 0.0],
        lookTo: [0.0, 0.14, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 3 (Global 471..796): Dimas mengernyit bingung memandangi kaset pita di tangannya ===
    {
      id: 's03-dimas-bingung-pegang-kaset',
      durationInFrames: 325,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gudangBerdebuSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep30TapePlaying: false,
        ep30ShowBoxOpen: true,
        camFrom: [-0.52, 1.18, 1.98],
        camTo: [-0.26, 1.12, 1.58],
        camArcX: 0.04,
        lookFrom: [0.04, 0.84, 0.42],
        lookTo: [0.04, 0.84, 0.42],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-pegang-kaset-3',
            role: 'anakDewasa',
            position: [0.04, 0, 0.42],
            rotationY: -0.25,
            scale: 1.0,
            posture: 'kneel',
            action: 'standOfferTissue',
            propHeld: 'kasetPitaTua',
            mood: 'thoughtful',
            headPitch: 0.16,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 4 (Global 796..1060): Dengan tangan gemetar memasukkan pita lalu menekan tombol putar ===
    {
      id: 's04-masukkan-pita-tekan-tombol-putar',
      durationInFrames: 264,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gudangBerdebuSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep30TapePlaying: true,
        ep30ShowBoxOpen: true,
        camFrom: [1.05, 1.12, 1.38],
        camTo: [0.62, 0.96, 0.92],
        camArcX: -0.04,
        lookFrom: [0.02, 0.56, -0.22],
        lookTo: [0.02, 0.56, -0.22],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-tekan-play-4',
            role: 'anakDewasa',
            position: [-0.22, 0, 0.48],
            rotationY: Math.PI - 0.25,
            scale: 1.0,
            posture: 'kneel',
            action: 'standOfferTissue',
            mood: 'thoughtful',
            headPitch: 0.2,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1060..1270): MACRO TAPE RECORDER — Tombol PLAY tertekan, kumparan pita mulai berputar ===
    {
      id: 's05-macro-kumparan-pita-berputar',
      durationInFrames: 210,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tapeRecorderKasetMacroV4',
        lighting: 'v4WarungDuskWarm',
        ep30TapePlaying: true,
        camFrom: [0.0, 0.04, 5.18],
        camTo: [0.0, 0.14, 4.55],
        camArcY: 0.01,
        lookFrom: [0.0, 0.04, 0.0],
        lookTo: [0.0, 0.14, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 6 (Global 1270..1610): SUARA KASET AYAH — "Halo, Nak... ini Ayah. Putar saja kaset ini ya." ===
    {
      id: 's06-suara-kaset-ayah-halo-nak',
      durationInFrames: 340,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tapeRecorderKasetMacroV4',
        lighting: 'v4WarungDuskWarm',
        ep30TapePlaying: true,
        camFrom: [0.0, 0.14, 4.55],
        camTo: [0.0, 0.14, 4.22],
        camArcX: 0.02,
        lookFrom: [0.0, 0.14, 0.0],
        lookTo: [0.0, 0.14, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 7 (Global 1610..1805): Air mata Dimas langsung tumpah di lantai gudang mendengar suara almarhum Ayah ===
    {
      id: 's07-dimas-menangis-lantai-gudang',
      durationInFrames: 195,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gudangBerdebuSoreV4',
        lighting: 'v4WarungDuskWarm',
        ep30TapePlaying: true,
        ep30ShowBoxOpen: true,
        camFrom: [-0.52, 1.16, 2.02],
        camTo: [-0.28, 1.12, 1.72],
        camArcX: 0.03,
        lookFrom: [0.04, 0.86, 0.42],
        lookTo: [0.04, 0.86, 0.42],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-menangis-gudang-7',
            role: 'anakDewasa',
            position: [0.04, 0, 0.42],
            rotationY: -0.22,
            scale: 1.0,
            posture: 'kneel',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.14,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1793..2138, dissolve 12f -> 345f): FLASHBACK MALAM 2008 — Ayah duduk sendirian merekam dongeng di bawah lampu meja ===
    {
      id: 's08-flashback-ayah-rekam-dongeng-malam',
      durationInFrames: 345,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarMalamAyahRekamKasetV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [0.85, 1.54, 2.32],
        camTo: [0.32, 1.40, 1.76],
        camArcX: -0.04,
        lookFrom: [0.02, 1.04, -0.45],
        lookTo: [0.02, 1.04, -0.52],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ayah-rekam-dongeng-8',
            role: 'bapakMuda',
            position: [0.0, 0.04, -0.88],
            rotationY: 0.12,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[16, 330]],
            mood: 'warmSmile',
            headPitch: 0.16,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2126..2346, dissolve 12f -> 220f): SUARA AKHIR AYAH — "Tidur yang nyenyak, jagoan Ayah..." ===
    {
      id: 's09-suara-akhir-ayah-tidur-nyenyak',
      durationInFrames: 220,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tapeRecorderKasetMacroV4',
        lighting: 'v4WarungDuskWarm',
        ep30TapePlaying: true,
        camFrom: [0.0, 0.14, 4.68],
        camTo: [0.0, 0.14, 4.35],
        camArcX: -0.02,
        lookFrom: [0.0, 0.14, 0.0],
        lookTo: [0.0, 0.14, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 10 (Global 2346..2565): KLIK STOP — Kaset berhenti pelan, tapi hangatnya masih memenuhi ruangan ===
    {
      id: 's10-kaset-berhenti-hangat-memenuhi-ruangan',
      durationInFrames: 219,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'tapeRecorderKasetMacroV4',
        lighting: 'v4GoldenAfternoon',
        ep30TapePlaying: false,
        camFrom: [0.0, 0.14, 4.55],
        camTo: [0.0, 0.08, 5.15],
        camArcY: 0.02,
        lookFrom: [0.0, 0.14, 0.0],
        lookTo: [0.0, 0.08, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 11 (Global 2553..2938, dissolve 12f -> 385f): PENUTUP HANGAT — Dimas memeluk kaset di dada diterpa sinar emas gudang ===
    {
      id: 's11-penutup-dimas-peluk-kaset-gudang-emas',
      durationInFrames: 385,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gudangBerdebuSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep30TapePlaying: false,
        ep30ShowBoxOpen: true,
        camFrom: [-0.36, 1.12, 1.72],
        camTo: [0.78, 1.52, 2.68],
        camArcY: 0.06,
        lookFrom: [0.04, 0.84, 0.35],
        lookTo: [-0.04, 0.92, -0.12],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-peluk-kaset-11',
            role: 'anakDewasa',
            position: [0.04, 0, 0.42],
            rotationY: -0.18,
            scale: 1.0,
            posture: 'kneel',
            action: 'standTouchChest',
            propHeld: 'kasetPitaTua',
            mood: 'moved',
            moodAfter: { atLocalFrame: 180, mood: 'peacefulSavor' },
            teary: true,
            headPitch: 0.06,
            blinkOffset: 26,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-attic-dust-1',
      src: 'assets/kaset-suara-ayah/sfx/quiet_dusty_attic_afternoon.mp3',
      startFrame: 4,
      durationInFrames: 360,
      volume: 0.38,
    },
    {
      id: 'sfx-attic-dust-2',
      src: 'assets/kaset-suara-ayah/sfx/quiet_dusty_attic_afternoon.mp3',
      startFrame: 364,
      durationInFrames: 360,
      volume: 0.36,
    },
    {
      id: 'sfx-attic-dust-3',
      src: 'assets/kaset-suara-ayah/sfx/quiet_dusty_attic_afternoon.mp3',
      startFrame: 724,
      durationInFrames: 300,
      volume: 0.34,
    },
    {
      id: 'sfx-cassette-insert-play',
      src: 'assets/kaset-suara-ayah/sfx/cassette_insert_press_play.mp3',
      startFrame: 1005,
      durationInFrames: 72,
      volume: 0.62,
    },
    {
      id: 'sfx-night-lamp-desk',
      src: 'assets/kaset-suara-ayah/sfx/quiet_night_lamp_desk.mp3',
      startFrame: 1800,
      durationInFrames: 300,
      volume: 0.42,
    },
    {
      id: 'sfx-cassette-click-stop',
      src: 'assets/kaset-suara-ayah/sfx/vintage_tape_click_stop.mp3',
      startFrame: 2338,
      durationInFrames: 52,
      volume: 0.6,
    },
    {
      id: 'sfx-attic-dust-outro',
      src: 'assets/kaset-suara-ayah/sfx/quiet_dusty_attic_afternoon.mp3',
      startFrame: 2540,
      durationInFrames: 360,
      volume: 0.38,
    },
  ],
  words: [
  {
    "text": "SORE",
    "startFrame": 5,
    "endFrame": 16
  },
  {
    "text": "ITU",
    "startFrame": 16,
    "endFrame": 28
  },
  {
    "text": "SAAT",
    "startFrame": 28,
    "endFrame": 40
  },
  {
    "text": "MEMBERESKAN",
    "startFrame": 40,
    "endFrame": 56
  },
  {
    "text": "GUDANG",
    "startFrame": 56,
    "endFrame": 66,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 66,
    "endFrame": 80
  },
  {
    "text": "YANG",
    "startFrame": 80,
    "endFrame": 87
  },
  {
    "text": "SUDAH",
    "startFrame": 87,
    "endFrame": 102
  },
  {
    "text": "BERTAHUN-TAHUN",
    "startFrame": 102,
    "endFrame": 120
  },
  {
    "text": "BERDEBU",
    "startFrame": 120,
    "endFrame": 153,
    "highlight": true
  },
  {
    "text": "TANGANKU",
    "startFrame": 153,
    "endFrame": 169
  },
  {
    "text": "MENYENTUH",
    "startFrame": 169,
    "endFrame": 181
  },
  {
    "text": "SEBUAH",
    "startFrame": 181,
    "endFrame": 190
  },
  {
    "text": "KARDUS",
    "startFrame": 190,
    "endFrame": 202,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 202,
    "endFrame": 210
  },
  {
    "text": "DI",
    "startFrame": 210,
    "endFrame": 214
  },
  {
    "text": "SUDUT",
    "startFrame": 214,
    "endFrame": 223
  },
  {
    "text": "RAK",
    "startFrame": 223,
    "endFrame": 249
  },
  {
    "text": "DI",
    "startFrame": 249,
    "endFrame": 253
  },
  {
    "text": "DALAMNYA",
    "startFrame": 253,
    "endFrame": 273
  },
  {
    "text": "ADA",
    "startFrame": 273,
    "endFrame": 277
  },
  {
    "text": "PEMUTAR",
    "startFrame": 277,
    "endFrame": 289,
    "highlight": true
  },
  {
    "text": "KASET",
    "startFrame": 289,
    "endFrame": 299,
    "highlight": true
  },
  {
    "text": "LAMA",
    "startFrame": 299,
    "endFrame": 317
  },
  {
    "text": "DAN",
    "startFrame": 317,
    "endFrame": 327
  },
  {
    "text": "SATU",
    "startFrame": 327,
    "endFrame": 336
  },
  {
    "text": "KASET",
    "startFrame": 336,
    "endFrame": 346,
    "highlight": true
  },
  {
    "text": "PITA",
    "startFrame": 346,
    "endFrame": 356,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 356,
    "endFrame": 364
  },
  {
    "text": "STIKER",
    "startFrame": 364,
    "endFrame": 376
  },
  {
    "text": "TULISAN",
    "startFrame": 376,
    "endFrame": 388
  },
  {
    "text": "TANGAN",
    "startFrame": 388,
    "endFrame": 395
  },
  {
    "text": "AYAH",
    "startFrame": 395,
    "endFrame": 423,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 423,
    "endFrame": 437,
    "highlight": true
  },
  {
    "text": "DIMAS",
    "startFrame": 437,
    "endFrame": 458,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 471,
    "endFrame": 478
  },
  {
    "text": "SEMPAT",
    "startFrame": 478,
    "endFrame": 491
  },
  {
    "text": "MENGERNYIT",
    "startFrame": 491,
    "endFrame": 506
  },
  {
    "text": "BINGUNG",
    "startFrame": 506,
    "endFrame": 541,
    "highlight": true
  },
  {
    "text": "AYAH",
    "startFrame": 541,
    "endFrame": 549,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 549,
    "endFrame": 559
  },
  {
    "text": "BERPULANG",
    "startFrame": 559,
    "endFrame": 574,
    "highlight": true
  },
  {
    "text": "SEJAK",
    "startFrame": 574,
    "endFrame": 585
  },
  {
    "text": "AKU",
    "startFrame": 585,
    "endFrame": 591
  },
  {
    "text": "MASIH",
    "startFrame": 591,
    "endFrame": 599
  },
  {
    "text": "DUDUK",
    "startFrame": 599,
    "endFrame": 609
  },
  {
    "text": "DI",
    "startFrame": 609,
    "endFrame": 614
  },
  {
    "text": "BANGKU",
    "startFrame": 614,
    "endFrame": 626
  },
  {
    "text": "SD",
    "startFrame": 626,
    "endFrame": 652,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 652,
    "endFrame": 659
  },
  {
    "text": "AKU",
    "startFrame": 659,
    "endFrame": 668
  },
  {
    "text": "SAMA",
    "startFrame": 668,
    "endFrame": 680
  },
  {
    "text": "SEKALI",
    "startFrame": 680,
    "endFrame": 689
  },
  {
    "text": "TIDAK",
    "startFrame": 689,
    "endFrame": 699
  },
  {
    "text": "INGAT",
    "startFrame": 699,
    "endFrame": 709
  },
  {
    "text": "BELIAU",
    "startFrame": 709,
    "endFrame": 719
  },
  {
    "text": "PERNAH",
    "startFrame": 719,
    "endFrame": 727
  },
  {
    "text": "MEREKAM",
    "startFrame": 727,
    "endFrame": 738,
    "highlight": true
  },
  {
    "text": "KASET",
    "startFrame": 738,
    "endFrame": 750,
    "highlight": true
  },
  {
    "text": "UNTUKKU",
    "startFrame": 750,
    "endFrame": 783
  },
  {
    "text": "DENGAN",
    "startFrame": 796,
    "endFrame": 807
  },
  {
    "text": "TANGAN",
    "startFrame": 807,
    "endFrame": 817
  },
  {
    "text": "SEDIKIT",
    "startFrame": 817,
    "endFrame": 829
  },
  {
    "text": "GEMETAR",
    "startFrame": 829,
    "endFrame": 857,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 857,
    "endFrame": 868
  },
  {
    "text": "MEMBERSIHKAN",
    "startFrame": 868,
    "endFrame": 886
  },
  {
    "text": "DEBU",
    "startFrame": 886,
    "endFrame": 897
  },
  {
    "text": "DI",
    "startFrame": 897,
    "endFrame": 901
  },
  {
    "text": "PEMUTAR",
    "startFrame": 901,
    "endFrame": 911,
    "highlight": true
  },
  {
    "text": "KASET",
    "startFrame": 911,
    "endFrame": 921,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 921,
    "endFrame": 944
  },
  {
    "text": "MEMASUKKAN",
    "startFrame": 944,
    "endFrame": 962
  },
  {
    "text": "PITANYA",
    "startFrame": 962,
    "endFrame": 989
  },
  {
    "text": "LALU",
    "startFrame": 989,
    "endFrame": 998
  },
  {
    "text": "MENEKAN",
    "startFrame": 998,
    "endFrame": 1010
  },
  {
    "text": "TOMBOL",
    "startFrame": 1010,
    "endFrame": 1020
  },
  {
    "text": "PUTAR",
    "startFrame": 1020,
    "endFrame": 1050,
    "highlight": true
  },
  {
    "text": "TERDENGAR",
    "startFrame": 1050,
    "endFrame": 1067
  },
  {
    "text": "DESIS",
    "startFrame": 1067,
    "endFrame": 1081,
    "highlight": true
  },
  {
    "text": "PITA",
    "startFrame": 1081,
    "endFrame": 1090,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 1090,
    "endFrame": 1123
  },
  {
    "text": "LALU",
    "startFrame": 1123,
    "endFrame": 1132
  },
  {
    "text": "SUARA",
    "startFrame": 1132,
    "endFrame": 1143,
    "highlight": true
  },
  {
    "text": "LEMBUT",
    "startFrame": 1143,
    "endFrame": 1156,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1156,
    "endFrame": 1165
  },
  {
    "text": "SUDAH",
    "startFrame": 1165,
    "endFrame": 1179
  },
  {
    "text": "BELASAN",
    "startFrame": 1179,
    "endFrame": 1191,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 1191,
    "endFrame": 1205,
    "highlight": true
  },
  {
    "text": "TAK",
    "startFrame": 1205,
    "endFrame": 1216
  },
  {
    "text": "PERNAH",
    "startFrame": 1216,
    "endFrame": 1225
  },
  {
    "text": "KUDENGAR",
    "startFrame": 1225,
    "endFrame": 1239
  },
  {
    "text": "LAGI",
    "startFrame": 1239,
    "endFrame": 1250
  },
  {
    "text": "HALO",
    "startFrame": 1270,
    "endFrame": 1286,
    "highlight": true
  },
  {
    "text": "NAK",
    "startFrame": 1298,
    "endFrame": 1328,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 1328,
    "endFrame": 1335
  },
  {
    "text": "AYAH",
    "startFrame": 1335,
    "endFrame": 1364,
    "highlight": true
  },
  {
    "text": "KALAU",
    "startFrame": 1364,
    "endFrame": 1373
  },
  {
    "text": "SUATU",
    "startFrame": 1373,
    "endFrame": 1383
  },
  {
    "text": "MALAM",
    "startFrame": 1383,
    "endFrame": 1404,
    "highlight": true
  },
  {
    "text": "KAMU",
    "startFrame": 1404,
    "endFrame": 1412
  },
  {
    "text": "KANGEN",
    "startFrame": 1412,
    "endFrame": 1422,
    "highlight": true
  },
  {
    "text": "DENGAR",
    "startFrame": 1422,
    "endFrame": 1430
  },
  {
    "text": "DONGENG",
    "startFrame": 1430,
    "endFrame": 1442,
    "highlight": true
  },
  {
    "text": "SEBELUM",
    "startFrame": 1442,
    "endFrame": 1451
  },
  {
    "text": "TIDUR",
    "startFrame": 1451,
    "endFrame": 1478,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 1478,
    "endFrame": 1498
  },
  {
    "text": "AYAH",
    "startFrame": 1498,
    "endFrame": 1506,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 1506,
    "endFrame": 1514
  },
  {
    "text": "TIDAK",
    "startFrame": 1514,
    "endFrame": 1521
  },
  {
    "text": "ADA",
    "startFrame": 1521,
    "endFrame": 1550
  },
  {
    "text": "PUTAR",
    "startFrame": 1550,
    "endFrame": 1558,
    "highlight": true
  },
  {
    "text": "SAJA",
    "startFrame": 1558,
    "endFrame": 1565
  },
  {
    "text": "KASET",
    "startFrame": 1565,
    "endFrame": 1577,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 1577,
    "endFrame": 1583
  },
  {
    "text": "YA",
    "startFrame": 1583,
    "endFrame": 1592
  },
  {
    "text": "AIR",
    "startFrame": 1610,
    "endFrame": 1616,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 1616,
    "endFrame": 1631,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1631,
    "endFrame": 1647
  },
  {
    "text": "TUMPAH",
    "startFrame": 1647,
    "endFrame": 1664,
    "highlight": true
  },
  {
    "text": "BEGITU",
    "startFrame": 1664,
    "endFrame": 1675
  },
  {
    "text": "SAJA",
    "startFrame": 1675,
    "endFrame": 1685
  },
  {
    "text": "DI",
    "startFrame": 1685,
    "endFrame": 1689
  },
  {
    "text": "LANTAI",
    "startFrame": 1689,
    "endFrame": 1698
  },
  {
    "text": "GUDANG",
    "startFrame": 1698,
    "endFrame": 1729,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 1729,
    "endFrame": 1754
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 1754,
    "endFrame": 1782,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 1782,
    "endFrame": 1790
  },
  {
    "text": "DULU",
    "startFrame": 1790,
    "endFrame": 1798
  },
  {
    "text": "DOKTER",
    "startFrame": 1798,
    "endFrame": 1811,
    "highlight": true
  },
  {
    "text": "MEMVONIS",
    "startFrame": 1811,
    "endFrame": 1824
  },
  {
    "text": "SAKITNYA",
    "startFrame": 1824,
    "endFrame": 1837,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 1837,
    "endFrame": 1849
  },
  {
    "text": "PARAH",
    "startFrame": 1849,
    "endFrame": 1879,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 1879,
    "endFrame": 1890
  },
  {
    "text": "MALAM",
    "startFrame": 1890,
    "endFrame": 1909,
    "highlight": true
  },
  {
    "text": "AYAH",
    "startFrame": 1909,
    "endFrame": 1917,
    "highlight": true
  },
  {
    "text": "DUDUK",
    "startFrame": 1917,
    "endFrame": 1925
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 1925,
    "endFrame": 1940,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1940,
    "endFrame": 1944
  },
  {
    "text": "MEJA",
    "startFrame": 1944,
    "endFrame": 1952
  },
  {
    "text": "KAMAR",
    "startFrame": 1952,
    "endFrame": 1978
  },
  {
    "text": "MEREKAM",
    "startFrame": 1978,
    "endFrame": 1992,
    "highlight": true
  },
  {
    "text": "SUARANYA",
    "startFrame": 1992,
    "endFrame": 2014
  },
  {
    "text": "MEMBACAKAN",
    "startFrame": 2014,
    "endFrame": 2033
  },
  {
    "text": "DONGENG",
    "startFrame": 2033,
    "endFrame": 2054,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 2054,
    "endFrame": 2066
  },
  {
    "text": "MENAHAN",
    "startFrame": 2066,
    "endFrame": 2083
  },
  {
    "text": "SESAK",
    "startFrame": 2083,
    "endFrame": 2092,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2092,
    "endFrame": 2098
  },
  {
    "text": "DADANYA",
    "startFrame": 2098,
    "endFrame": 2127,
    "highlight": true
  },
  {
    "text": "TIDUR",
    "startFrame": 2138,
    "endFrame": 2150,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2150,
    "endFrame": 2154
  },
  {
    "text": "NYENYAK",
    "startFrame": 2154,
    "endFrame": 2178,
    "highlight": true
  },
  {
    "text": "JAGOAN",
    "startFrame": 2178,
    "endFrame": 2193,
    "highlight": true
  },
  {
    "text": "AYAH",
    "startFrame": 2193,
    "endFrame": 2228,
    "highlight": true
  },
  {
    "text": "AYAH",
    "startFrame": 2228,
    "endFrame": 2240,
    "highlight": true
  },
  {
    "text": "SELALU",
    "startFrame": 2240,
    "endFrame": 2258
  },
  {
    "text": "SAYANG",
    "startFrame": 2258,
    "endFrame": 2268,
    "highlight": true
  },
  {
    "text": "KAMU",
    "startFrame": 2268,
    "endFrame": 2289
  },
  {
    "text": "SAMPAI",
    "startFrame": 2289,
    "endFrame": 2302
  },
  {
    "text": "KAPAN",
    "startFrame": 2302,
    "endFrame": 2316
  },
  {
    "text": "PUN",
    "startFrame": 2316,
    "endFrame": 2329
  },
  {
    "text": "KASET",
    "startFrame": 2346,
    "endFrame": 2360,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2360,
    "endFrame": 2367
  },
  {
    "text": "BERHENTI",
    "startFrame": 2367,
    "endFrame": 2382
  },
  {
    "text": "DENGAN",
    "startFrame": 2382,
    "endFrame": 2392
  },
  {
    "text": "BUNYI",
    "startFrame": 2392,
    "endFrame": 2405
  },
  {
    "text": "KLIK",
    "startFrame": 2405,
    "endFrame": 2416,
    "highlight": true
  },
  {
    "text": "PELAN",
    "startFrame": 2416,
    "endFrame": 2446
  },
  {
    "text": "TAPI",
    "startFrame": 2446,
    "endFrame": 2458
  },
  {
    "text": "HANGATNYA",
    "startFrame": 2458,
    "endFrame": 2480,
    "highlight": true
  },
  {
    "text": "MASIH",
    "startFrame": 2480,
    "endFrame": 2494
  },
  {
    "text": "MEMENUHI",
    "startFrame": 2494,
    "endFrame": 2510
  },
  {
    "text": "SELURUH",
    "startFrame": 2510,
    "endFrame": 2527
  },
  {
    "text": "RUANGAN",
    "startFrame": 2527,
    "endFrame": 2549
  },
  {
    "text": "TERNYATA",
    "startFrame": 2560,
    "endFrame": 2581
  },
  {
    "text": "KASIH",
    "startFrame": 2581,
    "endFrame": 2593,
    "highlight": true
  },
  {
    "text": "SEORANG",
    "startFrame": 2593,
    "endFrame": 2605
  },
  {
    "text": "AYAH",
    "startFrame": 2605,
    "endFrame": 2616,
    "highlight": true
  },
  {
    "text": "TAK",
    "startFrame": 2616,
    "endFrame": 2627
  },
  {
    "text": "PERNAH",
    "startFrame": 2627,
    "endFrame": 2637
  },
  {
    "text": "BENAR-BENAR",
    "startFrame": 2637,
    "endFrame": 2652
  },
  {
    "text": "PERGI",
    "startFrame": 2652,
    "endFrame": 2663,
    "highlight": true
  },
  {
    "text": "BAHKAN",
    "startFrame": 2682,
    "endFrame": 2696
  },
  {
    "text": "SAAT",
    "startFrame": 2696,
    "endFrame": 2703
  },
  {
    "text": "WAKTUNYA",
    "startFrame": 2703,
    "endFrame": 2716,
    "highlight": true
  },
  {
    "text": "HAMPIR",
    "startFrame": 2716,
    "endFrame": 2727
  },
  {
    "text": "HABIS",
    "startFrame": 2727,
    "endFrame": 2755,
    "highlight": true
  },
  {
    "text": "IA",
    "startFrame": 2755,
    "endFrame": 2760
  },
  {
    "text": "MASIH",
    "startFrame": 2760,
    "endFrame": 2769
  },
  {
    "text": "MEMIKIRKAN",
    "startFrame": 2769,
    "endFrame": 2788
  },
  {
    "text": "CARA",
    "startFrame": 2788,
    "endFrame": 2804
  },
  {
    "text": "AGAR",
    "startFrame": 2804,
    "endFrame": 2814
  },
  {
    "text": "ANAKNYA",
    "startFrame": 2814,
    "endFrame": 2828
  },
  {
    "text": "TAK",
    "startFrame": 2828,
    "endFrame": 2837
  },
  {
    "text": "PERNAH",
    "startFrame": 2837,
    "endFrame": 2847
  },
  {
    "text": "MERASA",
    "startFrame": 2847,
    "endFrame": 2858
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2858,
    "endFrame": 2882,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 5,
    "endFrame": 40,
    "tokens": [
      {
        "text": "Sore",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "saat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 40,
    "endFrame": 80,
    "tokens": [
      {
        "text": "membereskan",
        "highlight": false
      },
      {
        "text": "gudang",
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
    "startFrame": 80,
    "endFrame": 102,
    "tokens": [
      {
        "text": "yang",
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
    "startFrame": 102,
    "endFrame": 153,
    "tokens": [
      {
        "text": "bertahun-tahun",
        "highlight": false
      },
      {
        "text": "berdebu,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 153,
    "endFrame": 190,
    "tokens": [
      {
        "text": "tanganku",
        "highlight": false
      },
      {
        "text": "menyentuh",
        "highlight": false
      },
      {
        "text": "sebuah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 190,
    "endFrame": 214,
    "tokens": [
      {
        "text": "kardus",
        "highlight": true
      },
      {
        "text": "tua",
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
    "startFrame": 214,
    "endFrame": 249,
    "tokens": [
      {
        "text": "sudut",
        "highlight": false
      },
      {
        "text": "rak.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 249,
    "endFrame": 277,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "dalamnya",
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
    "startFrame": 277,
    "endFrame": 317,
    "tokens": [
      {
        "text": "pemutar",
        "highlight": true
      },
      {
        "text": "kaset",
        "highlight": true
      },
      {
        "text": "lama",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 317,
    "endFrame": 346,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "kaset",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 346,
    "endFrame": 376,
    "tokens": [
      {
        "text": "pita",
        "highlight": true
      },
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "stiker",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 376,
    "endFrame": 423,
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
        "text": "Ayah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 423,
    "endFrame": 464,
    "tokens": [
      {
        "text": "Untuk",
        "highlight": true
      },
      {
        "text": "Dimas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 471,
    "endFrame": 491,
    "tokens": [
      {
        "text": "Aku",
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
    "startFrame": 491,
    "endFrame": 541,
    "tokens": [
      {
        "text": "mengernyit",
        "highlight": false
      },
      {
        "text": "bingung.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 541,
    "endFrame": 574,
    "tokens": [
      {
        "text": "Ayah",
        "highlight": true
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "berpulang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 574,
    "endFrame": 599,
    "tokens": [
      {
        "text": "sejak",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 599,
    "endFrame": 614,
    "tokens": [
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
    "startFrame": 614,
    "endFrame": 652,
    "tokens": [
      {
        "text": "bangku",
        "highlight": false
      },
      {
        "text": "SD,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 652,
    "endFrame": 680,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "sama",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 680,
    "endFrame": 709,
    "tokens": [
      {
        "text": "sekali",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "ingat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 709,
    "endFrame": 738,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "merekam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 738,
    "endFrame": 789,
    "tokens": [
      {
        "text": "kaset",
        "highlight": true
      },
      {
        "text": "untukku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 796,
    "endFrame": 817,
    "tokens": [
      {
        "text": "Dengan",
        "highlight": false
      },
      {
        "text": "tangan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 817,
    "endFrame": 857,
    "tokens": [
      {
        "text": "sedikit",
        "highlight": false
      },
      {
        "text": "gemetar,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 857,
    "endFrame": 886,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "membersihkan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 886,
    "endFrame": 911,
    "tokens": [
      {
        "text": "debu",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "pemutar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 911,
    "endFrame": 944,
    "tokens": [
      {
        "text": "kaset",
        "highlight": true
      },
      {
        "text": "itu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 944,
    "endFrame": 989,
    "tokens": [
      {
        "text": "memasukkan",
        "highlight": false
      },
      {
        "text": "pitanya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 989,
    "endFrame": 1010,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "menekan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1010,
    "endFrame": 1050,
    "tokens": [
      {
        "text": "tombol",
        "highlight": false
      },
      {
        "text": "putar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1050,
    "endFrame": 1081,
    "tokens": [
      {
        "text": "Terdengar",
        "highlight": false
      },
      {
        "text": "desis",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1081,
    "endFrame": 1123,
    "tokens": [
      {
        "text": "pita",
        "highlight": true
      },
      {
        "text": "tua...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1123,
    "endFrame": 1156,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "suara",
        "highlight": true
      },
      {
        "text": "lembut",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1156,
    "endFrame": 1191,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "belasan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1191,
    "endFrame": 1225,
    "tokens": [
      {
        "text": "tahun",
        "highlight": true
      },
      {
        "text": "tak",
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
    "startFrame": 1225,
    "endFrame": 1256,
    "tokens": [
      {
        "text": "kudengar",
        "highlight": false
      },
      {
        "text": "lagi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1270,
    "endFrame": 1292,
    "tokens": [
      {
        "text": "Halo,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1298,
    "endFrame": 1328,
    "tokens": [
      {
        "text": "Nak...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1328,
    "endFrame": 1364,
    "tokens": [
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "Ayah.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1364,
    "endFrame": 1404,
    "tokens": [
      {
        "text": "Kalau",
        "highlight": false
      },
      {
        "text": "suatu",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1404,
    "endFrame": 1430,
    "tokens": [
      {
        "text": "kamu",
        "highlight": false
      },
      {
        "text": "kangen",
        "highlight": true
      },
      {
        "text": "dengar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1430,
    "endFrame": 1478,
    "tokens": [
      {
        "text": "dongeng",
        "highlight": true
      },
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "tidur,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1478,
    "endFrame": 1514,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "Ayah",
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
    "startFrame": 1514,
    "endFrame": 1550,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "ada...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1550,
    "endFrame": 1577,
    "tokens": [
      {
        "text": "putar",
        "highlight": true
      },
      {
        "text": "saja",
        "highlight": false
      },
      {
        "text": "kaset",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1577,
    "endFrame": 1598,
    "tokens": [
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "ya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1610,
    "endFrame": 1647,
    "tokens": [
      {
        "text": "Air",
        "highlight": true
      },
      {
        "text": "mataku",
        "highlight": true
      },
      {
        "text": "langsung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1647,
    "endFrame": 1685,
    "tokens": [
      {
        "text": "tumpah",
        "highlight": true
      },
      {
        "text": "begitu",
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
    "startFrame": 1685,
    "endFrame": 1729,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "lantai",
        "highlight": false
      },
      {
        "text": "gudang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1729,
    "endFrame": 1790,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "diam-diam",
        "highlight": true
      },
      {
        "text": "saat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1790,
    "endFrame": 1824,
    "tokens": [
      {
        "text": "dulu",
        "highlight": false
      },
      {
        "text": "dokter",
        "highlight": true
      },
      {
        "text": "memvonis",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1824,
    "endFrame": 1879,
    "tokens": [
      {
        "text": "sakitnya",
        "highlight": true
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "parah...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1879,
    "endFrame": 1917,
    "tokens": [
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "Ayah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1917,
    "endFrame": 1944,
    "tokens": [
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "sendirian",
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
    "startFrame": 1944,
    "endFrame": 1978,
    "tokens": [
      {
        "text": "meja",
        "highlight": false
      },
      {
        "text": "kamar,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1978,
    "endFrame": 2033,
    "tokens": [
      {
        "text": "merekam",
        "highlight": true
      },
      {
        "text": "suaranya",
        "highlight": false
      },
      {
        "text": "membacakan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2033,
    "endFrame": 2083,
    "tokens": [
      {
        "text": "dongeng",
        "highlight": true
      },
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "menahan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2083,
    "endFrame": 2133,
    "tokens": [
      {
        "text": "sesak",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dadanya.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2138,
    "endFrame": 2178,
    "tokens": [
      {
        "text": "Tidur",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "nyenyak,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2178,
    "endFrame": 2228,
    "tokens": [
      {
        "text": "jagoan",
        "highlight": true
      },
      {
        "text": "Ayah...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2228,
    "endFrame": 2258,
    "tokens": [
      {
        "text": "Ayah",
        "highlight": true
      },
      {
        "text": "selalu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2258,
    "endFrame": 2289,
    "tokens": [
      {
        "text": "sayang",
        "highlight": true
      },
      {
        "text": "kamu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2289,
    "endFrame": 2335,
    "tokens": [
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "kapan",
        "highlight": false
      },
      {
        "text": "pun.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2346,
    "endFrame": 2367,
    "tokens": [
      {
        "text": "Kaset",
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
    "startFrame": 2367,
    "endFrame": 2405,
    "tokens": [
      {
        "text": "berhenti",
        "highlight": false
      },
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "bunyi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2405,
    "endFrame": 2446,
    "tokens": [
      {
        "text": "klik",
        "highlight": true
      },
      {
        "text": "pelan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2446,
    "endFrame": 2494,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "hangatnya",
        "highlight": true
      },
      {
        "text": "masih",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2494,
    "endFrame": 2555,
    "tokens": [
      {
        "text": "memenuhi",
        "highlight": false
      },
      {
        "text": "seluruh",
        "highlight": false
      },
      {
        "text": "ruangan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2560,
    "endFrame": 2605,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "kasih",
        "highlight": true
      },
      {
        "text": "seorang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2605,
    "endFrame": 2637,
    "tokens": [
      {
        "text": "ayah",
        "highlight": true
      },
      {
        "text": "tak",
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
    "startFrame": 2637,
    "endFrame": 2669,
    "tokens": [
      {
        "text": "benar-benar",
        "highlight": false
      },
      {
        "text": "pergi.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2682,
    "endFrame": 2716,
    "tokens": [
      {
        "text": "Bahkan",
        "highlight": false
      },
      {
        "text": "saat",
        "highlight": false
      },
      {
        "text": "waktunya",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2716,
    "endFrame": 2755,
    "tokens": [
      {
        "text": "hampir",
        "highlight": false
      },
      {
        "text": "habis,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2755,
    "endFrame": 2788,
    "tokens": [
      {
        "text": "ia",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "memikirkan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2788,
    "endFrame": 2828,
    "tokens": [
      {
        "text": "cara",
        "highlight": false
      },
      {
        "text": "agar",
        "highlight": false
      },
      {
        "text": "anaknya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2828,
    "endFrame": 2847,
    "tokens": [
      {
        "text": "tak",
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
    "startFrame": 2847,
    "endFrame": 2896,
    "tokens": [
      {
        "text": "merasa",
        "highlight": false
      },
      {
        "text": "sendirian.",
        "highlight": true
      }
    ]
  }
],
};
