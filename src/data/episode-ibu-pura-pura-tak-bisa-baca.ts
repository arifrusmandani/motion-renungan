import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 33 (Engine V6 + Karakter V6.5 — Renungan Keluarga): "IBU YANG PURA-PURA TIDAK BISA BACA" (A3)
 * - 3 Set 3D Baru: MejaBelajarSD2000anSet3D, LemariKamarIbuDewasaSet3D, BukuTulisLamaIbuMacroSet3D
 */
export const EPISODE_IBU_PURA_PURA_TAK_BISA_BACA: EpisodeConfig = {
  id: 'IbuPuraPuraTakBisaBaca',
  title: {
    line1: 'IBU PURA-PURA',
    line2: 'Tak Bisa Membaca',
  },
  coverThumbnail: {
    src: 'assets/covers/ep033-bg.jpg',
    badge: 'EP 33 • RENUNGAN KELUARGA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/ibu-pura-pura-tak-bisa-baca/vo.mp3',
  bgmSrc: 'assets/ibu-pura-pura-tak-bisa-baca/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat membaca kalimat inti di buku tulis lama 14 Agustus 2004
  bgmSilenceRange: [1858, 2244],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..482): FLASHBACK SD 2004 — Anak SD bangga membaca surat & label obat di samping Ibu Muda ===
    {
      id: 's01-flashback-meja-belajar-2004',
      durationInFrames: 482,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaBelajarSD2000anV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [-0.22, 1.56, 3.05],
        camTo: [0.16, 1.44, 2.52],
        camArcX: 0.08,
        lookFrom: [0.08, 1.0, -0.25],
        lookTo: [0.12, 1.0, -0.25],
        fov: 49,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-sd-bangga-1',
            role: 'anakSeragamSD',
            position: [-0.32, 0.04, -0.14],
            rotationY: 0.25,
            scale: 0.84,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[140, 440]],
            mood: 'happy',
            blinkOffset: 16,
          },
          {
            id: 'ibu-muda-dengar-1',
            role: 'ibuMuda',
            position: [0.56, 0.04, 0.08],
            rotationY: -0.62,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            blinkOffset: 26,
          },
        ],
      },
    },

    // === SHOT 2 (Global 482..662): DIALOG IBU MUDA — "Coba tolong bacain label obat ini dong, Nak..." ===
    {
      id: 's02-dialog-ibu-minta-bacakan',
      durationInFrames: 180,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaBelajarSD2000anV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [-0.45, 1.24, 1.28],
        camTo: [-0.22, 1.2, 0.96],
        camArcX: 0.02,
        lookFrom: [0.54, 1.08, 0.06],
        lookTo: [0.54, 1.08, 0.06],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-muda-bicara-2',
            role: 'ibuMuda',
            position: [0.56, 0.04, 0.08],
            rotationY: -0.62,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[4, 172]],
            mood: 'warmSmile',
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 3 (Global 662..884): Anak SD semangat mengeja kalimat dengan bangga ===
    {
      id: 's03-anak-sd-semangat-mengeja',
      durationInFrames: 222,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaBelajarSD2000anV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [0.35, 1.18, 1.15],
        camTo: [0.16, 1.12, 0.85],
        camArcX: -0.02,
        lookFrom: [-0.32, 0.94, -0.14],
        lookTo: [-0.32, 0.94, -0.14],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-sd-mengeja-3',
            role: 'anakSeragamSD',
            position: [-0.32, 0.04, -0.14],
            rotationY: 0.28,
            scale: 0.84,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[18, 200]],
            mood: 'happy',
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 4 (Global 884..1064): Ibu tersenyum bangga & mengangguk pelan di samping anak ===
    {
      id: 's04-ibu-tersenyum-bangga-mengangguk',
      durationInFrames: 180,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaBelajarSD2000anV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [-0.15, 1.44, 2.38],
        camTo: [0.12, 1.38, 1.98],
        camArcX: 0.03,
        lookFrom: [0.12, 1.0, -0.12],
        lookTo: [0.16, 1.02, -0.1],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-sd-baca-4',
            role: 'anakSeragamSD',
            position: [-0.32, 0.04, -0.14],
            rotationY: 0.25,
            scale: 0.84,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'happy',
            blinkOffset: 14,
          },
          {
            id: 'ibu-muda-senyum-4',
            role: 'ibuMuda',
            position: [0.56, 0.04, 0.08],
            rotationY: -0.62,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            headPitch: 0.06,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1052..1452, dissolve 12f -> 400f): MASA KINI DEWASA — Bereskan laci lemari kayu tua, temukan buku menguning ===
    {
      id: 's05-dewasa-temukan-buku-di-lemari',
      durationInFrames: 400,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lemariKamarIbuDewasaV4',
        lighting: 'v4WarungDuskWarm',
        ep33DrawerOpen: true,
        ep33ShowNotebookOnTable: false,
        camFrom: [0.95, 1.56, 1.55],
        camTo: [0.32, 1.38, 0.92],
        camArcX: -0.05,
        lookFrom: [-0.72, 1.08, -0.82],
        lookTo: [-0.62, 1.12, -0.68],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-lemari-5',
            role: 'anakDewasa',
            position: [-0.52, 0, -0.52],
            rotationY: 0.72,
            scale: 1.0,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'bukuCatatanCokelat',
            showPropFromFrame: 150,
            mood: 'thoughtful',
            headPitch: 0.14,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1452..1858): Membuka halaman buku di meja — kaget melihat tulisan tangan rapi Ibu sendiri! ===
    {
      id: 's06-kaget-tulisan-tangan-rapi-ibu',
      durationInFrames: 406,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lemariKamarIbuDewasaV4',
        lighting: 'v4WarungDuskWarm',
        ep33DrawerOpen: true,
        ep33ShowNotebookOnTable: true,
        camFrom: [-0.45, 1.38, 1.42],
        camTo: [-0.15, 1.3, 1.05],
        camArcX: 0.03,
        lookFrom: [0.72, 1.06, 0.22],
        lookTo: [0.72, 1.06, 0.22],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-kaget-6',
            role: 'anakDewasa',
            position: [0.72, 0.04, 0.24],
            rotationY: -0.58,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'bukuCatatanCokelat',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 65, mood: 'surprised' },
            teary: true,
            headPitch: 0.16,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1858..2244): TWIST MACRO BUKU TULIS 14 AGUSTUS 2004 + BGM SILENCE DROP! ===
    {
      id: 's07-macro-buku-tulis-ibu-2004',
      durationInFrames: 386,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'bukuTulisLamaIbuMacroV4',
        lighting: 'v4GoldenAfternoon',
        ep33HighlightTwist: true,
        camFrom: [0.0, 0.34, 3.85],
        camTo: [0.0, -0.26, 3.55],
        camArcY: -0.02,
        lookFrom: [0.0, 0.34, 0.0],
        lookTo: [0.0, -0.26, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 8 (Global 2244..2576): Anak dewasa berkaca-kaca menyadari kebijaksanaan Ibu ===
    {
      id: 's08-anak-dewasa-haru-sadar',
      durationInFrames: 332,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lemariKamarIbuDewasaV4',
        lighting: 'v4GoldenAfternoon',
        ep33DrawerOpen: false,
        ep33ShowNotebookOnTable: true,
        camFrom: [-0.35, 1.44, 1.48],
        camTo: [-0.08, 1.38, 1.12],
        camArcX: 0.02,
        lookFrom: [0.58, 1.24, 0.25],
        lookTo: [0.58, 1.24, 0.25],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-haru-8',
            role: 'anakDewasa',
            position: [0.58, 0, 0.25],
            rotationY: -0.54,
            scale: 1.0,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.1,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2564..2888, dissolve 12f -> 324f): PENUTUP HANGAT — Duduk bersama Ibu yang kini menua dengan senyum syukur ===
    {
      id: 's09-penutup-duduk-hangat-ibu-anak',
      durationInFrames: 324,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lemariKamarIbuDewasaV4',
        lighting: 'v4GoldenAfternoon',
        ep33DrawerOpen: false,
        ep33ShowNotebookOnTable: true,
        camFrom: [0.2, 1.5, 3.45],
        camTo: [0.2, 1.44, 2.95],
        camArcY: 0.04,
        lookFrom: [0.2, 1.06, 0.22],
        lookTo: [0.2, 1.06, 0.22],
        fov: 49,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-dewasa-penutup-9',
            role: 'ibuDewasa',
            position: [-0.32, 0.04, 0.22],
            rotationY: 0.44,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 20,
          },
          {
            id: 'anak-dewasa-penutup-9',
            role: 'anakDewasa',
            position: [0.72, 0.04, 0.24],
            rotationY: -0.44,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 30,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-room-amb-1',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/warm_home_afternoon_room.mp3',
      startFrame: 4,
      durationInFrames: 360,
      volume: 0.42,
    },
    {
      id: 'sfx-paper-letter-1',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/paper_letter_rustle.mp3',
      startFrame: 125,
      durationInFrames: 72,
      volume: 0.65,
    },
    {
      id: 'sfx-room-amb-2',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/warm_home_afternoon_room.mp3',
      startFrame: 364,
      durationInFrames: 360,
      volume: 0.38,
    },
    {
      id: 'sfx-paper-letter-2',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/paper_letter_rustle.mp3',
      startFrame: 505,
      durationInFrames: 72,
      volume: 0.58,
    },
    {
      id: 'sfx-room-amb-3',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/warm_home_afternoon_room.mp3',
      startFrame: 724,
      durationInFrames: 330,
      volume: 0.38,
    },
    {
      id: 'sfx-drawer-open',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/wooden_drawer_slide_open.mp3',
      startFrame: 1120,
      durationInFrames: 72,
      volume: 0.72,
    },
    {
      id: 'sfx-notebook-flip-1',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/old_notebook_pages_turn.mp3',
      startFrame: 1462,
      durationInFrames: 76,
      volume: 0.85,
    },
    {
      id: 'sfx-notebook-flip-2',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/old_notebook_pages_turn.mp3',
      startFrame: 1875,
      durationInFrames: 76,
      volume: 0.85,
    },
    {
      id: 'sfx-room-amb-outro',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/warm_home_afternoon_room.mp3',
      startFrame: 2260,
      durationInFrames: 360,
      volume: 0.42,
    },
    {
      id: 'sfx-room-amb-end',
      src: 'assets/ibu-pura-pura-tak-bisa-baca/sfx/warm_home_afternoon_room.mp3',
      startFrame: 2620,
      durationInFrames: 280,
      volume: 0.40,
    },
  ],
  words: [
  {
    "text": "WAKTU",
    "startFrame": 4,
    "endFrame": 17
  },
  {
    "text": "AKU",
    "startFrame": 17,
    "endFrame": 22
  },
  {
    "text": "MASIH",
    "startFrame": 22,
    "endFrame": 29
  },
  {
    "text": "SD",
    "startFrame": 29,
    "endFrame": 38,
    "highlight": true
  },
  {
    "text": "DULU",
    "startFrame": 38,
    "endFrame": 64
  },
  {
    "text": "IBU",
    "startFrame": 64,
    "endFrame": 74,
    "highlight": true
  },
  {
    "text": "SELALU",
    "startFrame": 74,
    "endFrame": 88
  },
  {
    "text": "MINTA",
    "startFrame": 88,
    "endFrame": 96
  },
  {
    "text": "TOLONG",
    "startFrame": 96,
    "endFrame": 104
  },
  {
    "text": "AKU",
    "startFrame": 104,
    "endFrame": 112
  },
  {
    "text": "MEMBACAKAN",
    "startFrame": 112,
    "endFrame": 129
  },
  {
    "text": "SURAT",
    "startFrame": 129,
    "endFrame": 136,
    "highlight": true
  },
  {
    "text": "UNDANGAN",
    "startFrame": 136,
    "endFrame": 164,
    "highlight": true
  },
  {
    "text": "PENGUMUMAN",
    "startFrame": 164,
    "endFrame": 180
  },
  {
    "text": "SEKOLAH",
    "startFrame": 180,
    "endFrame": 204
  },
  {
    "text": "SAMPAI",
    "startFrame": 204,
    "endFrame": 216
  },
  {
    "text": "LABEL",
    "startFrame": 216,
    "endFrame": 222,
    "highlight": true
  },
  {
    "text": "OBAT",
    "startFrame": 222,
    "endFrame": 231,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 231,
    "endFrame": 236
  },
  {
    "text": "RUMAH",
    "startFrame": 236,
    "endFrame": 260
  },
  {
    "text": "SETIAP",
    "startFrame": 260,
    "endFrame": 273
  },
  {
    "text": "KALI",
    "startFrame": 273,
    "endFrame": 281
  },
  {
    "text": "MEMBACAKANNYA",
    "startFrame": 281,
    "endFrame": 299
  },
  {
    "text": "DENGAN",
    "startFrame": 299,
    "endFrame": 307
  },
  {
    "text": "LANTANG",
    "startFrame": 307,
    "endFrame": 332,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 332,
    "endFrame": 338
  },
  {
    "text": "MERASA",
    "startFrame": 338,
    "endFrame": 351
  },
  {
    "text": "SANGAT",
    "startFrame": 351,
    "endFrame": 366
  },
  {
    "text": "BANGGA",
    "startFrame": 366,
    "endFrame": 391,
    "highlight": true
  },
  {
    "text": "KARENA",
    "startFrame": 391,
    "endFrame": 399
  },
  {
    "text": "MENGIRA",
    "startFrame": 399,
    "endFrame": 413
  },
  {
    "text": "DIRIKU",
    "startFrame": 413,
    "endFrame": 428
  },
  {
    "text": "JAUH",
    "startFrame": 428,
    "endFrame": 441
  },
  {
    "text": "LEBIH",
    "startFrame": 441,
    "endFrame": 448
  },
  {
    "text": "PINTAR",
    "startFrame": 448,
    "endFrame": 458,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 458,
    "endFrame": 463
  },
  {
    "text": "IBU",
    "startFrame": 463,
    "endFrame": 473,
    "highlight": true
  },
  {
    "text": "COBA",
    "startFrame": 486,
    "endFrame": 499
  },
  {
    "text": "TOLONG",
    "startFrame": 499,
    "endFrame": 511
  },
  {
    "text": "BACAIN",
    "startFrame": 511,
    "endFrame": 522,
    "highlight": true
  },
  {
    "text": "LABEL",
    "startFrame": 522,
    "endFrame": 528,
    "highlight": true
  },
  {
    "text": "OBAT",
    "startFrame": 528,
    "endFrame": 538,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 538,
    "endFrame": 543
  },
  {
    "text": "DONG",
    "startFrame": 543,
    "endFrame": 549
  },
  {
    "text": "NAK",
    "startFrame": 549,
    "endFrame": 572,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 572,
    "endFrame": 578,
    "highlight": true
  },
  {
    "text": "NGGAK",
    "startFrame": 578,
    "endFrame": 583
  },
  {
    "text": "BISA",
    "startFrame": 583,
    "endFrame": 596
  },
  {
    "text": "BACA",
    "startFrame": 596,
    "endFrame": 602
  },
  {
    "text": "TULISAN",
    "startFrame": 602,
    "endFrame": 612,
    "highlight": true
  },
  {
    "text": "KECIL-KECIL",
    "startFrame": 612,
    "endFrame": 632
  },
  {
    "text": "BEGINI",
    "startFrame": 632,
    "endFrame": 654
  },
  {
    "text": "MENDENGAR",
    "startFrame": 665,
    "endFrame": 684
  },
  {
    "text": "ITU",
    "startFrame": 684,
    "endFrame": 701
  },
  {
    "text": "AKU",
    "startFrame": 701,
    "endFrame": 712
  },
  {
    "text": "YANG",
    "startFrame": 712,
    "endFrame": 717
  },
  {
    "text": "BIASANYA",
    "startFrame": 717,
    "endFrame": 729
  },
  {
    "text": "MALAS",
    "startFrame": 729,
    "endFrame": 743,
    "highlight": true
  },
  {
    "text": "BELAJAR",
    "startFrame": 743,
    "endFrame": 754,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 765,
    "endFrame": 781
  },
  {
    "text": "BERSEMANGAT",
    "startFrame": 781,
    "endFrame": 801,
    "highlight": true
  },
  {
    "text": "MENGEJA",
    "startFrame": 801,
    "endFrame": 816,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 816,
    "endFrame": 829
  },
  {
    "text": "KALIMAT",
    "startFrame": 829,
    "endFrame": 843
  },
  {
    "text": "SAMPAI",
    "startFrame": 843,
    "endFrame": 854
  },
  {
    "text": "SELESAI",
    "startFrame": 854,
    "endFrame": 884
  },
  {
    "text": "SEMENTARA",
    "startFrame": 884,
    "endFrame": 898
  },
  {
    "text": "IBU",
    "startFrame": 898,
    "endFrame": 909,
    "highlight": true
  },
  {
    "text": "CUMA",
    "startFrame": 909,
    "endFrame": 917
  },
  {
    "text": "DUDUK",
    "startFrame": 917,
    "endFrame": 926
  },
  {
    "text": "DI",
    "startFrame": 926,
    "endFrame": 929
  },
  {
    "text": "SAMPINGKU",
    "startFrame": 929,
    "endFrame": 964
  },
  {
    "text": "TERSENYUM",
    "startFrame": 964,
    "endFrame": 981,
    "highlight": true
  },
  {
    "text": "BANGGA",
    "startFrame": 981,
    "endFrame": 998,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 998,
    "endFrame": 1009
  },
  {
    "text": "MENGANGGUK",
    "startFrame": 1009,
    "endFrame": 1021
  },
  {
    "text": "PELAN",
    "startFrame": 1021,
    "endFrame": 1038
  },
  {
    "text": "BERTAHUN-TAHUN",
    "startFrame": 1054,
    "endFrame": 1080
  },
  {
    "text": "KEMUDIAN",
    "startFrame": 1080,
    "endFrame": 1101
  },
  {
    "text": "SETELAH",
    "startFrame": 1101,
    "endFrame": 1112
  },
  {
    "text": "AKU",
    "startFrame": 1112,
    "endFrame": 1116
  },
  {
    "text": "DEWASA",
    "startFrame": 1116,
    "endFrame": 1146,
    "highlight": true
  },
  {
    "text": "SORE",
    "startFrame": 1146,
    "endFrame": 1154
  },
  {
    "text": "ITU",
    "startFrame": 1154,
    "endFrame": 1166
  },
  {
    "text": "AKU",
    "startFrame": 1166,
    "endFrame": 1174
  },
  {
    "text": "MEMBERESKAN",
    "startFrame": 1174,
    "endFrame": 1190
  },
  {
    "text": "LACI",
    "startFrame": 1190,
    "endFrame": 1201
  },
  {
    "text": "LEMARI",
    "startFrame": 1201,
    "endFrame": 1211,
    "highlight": true
  },
  {
    "text": "KAYU",
    "startFrame": 1211,
    "endFrame": 1219,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 1219,
    "endFrame": 1228
  },
  {
    "text": "MILIK",
    "startFrame": 1228,
    "endFrame": 1234
  },
  {
    "text": "IBU",
    "startFrame": 1234,
    "endFrame": 1261,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1261,
    "endFrame": 1264
  },
  {
    "text": "TUMPUKAN",
    "startFrame": 1264,
    "endFrame": 1279
  },
  {
    "text": "PALING",
    "startFrame": 1279,
    "endFrame": 1284
  },
  {
    "text": "BAWAH",
    "startFrame": 1284,
    "endFrame": 1306
  },
  {
    "text": "AKU",
    "startFrame": 1306,
    "endFrame": 1312
  },
  {
    "text": "MENEMUKAN",
    "startFrame": 1312,
    "endFrame": 1328
  },
  {
    "text": "SEBUAH",
    "startFrame": 1328,
    "endFrame": 1337
  },
  {
    "text": "BUKU",
    "startFrame": 1337,
    "endFrame": 1344,
    "highlight": true
  },
  {
    "text": "TULIS",
    "startFrame": 1344,
    "endFrame": 1352,
    "highlight": true
  },
  {
    "text": "BERGARIS",
    "startFrame": 1352,
    "endFrame": 1379
  },
  {
    "text": "YANG",
    "startFrame": 1379,
    "endFrame": 1387
  },
  {
    "text": "KERTASNYA",
    "startFrame": 1387,
    "endFrame": 1400
  },
  {
    "text": "SUDAH",
    "startFrame": 1400,
    "endFrame": 1408
  },
  {
    "text": "MULAI",
    "startFrame": 1408,
    "endFrame": 1414
  },
  {
    "text": "MENGUNING",
    "startFrame": 1414,
    "endFrame": 1446,
    "highlight": true
  },
  {
    "text": "BEGITU",
    "startFrame": 1457,
    "endFrame": 1469
  },
  {
    "text": "KUBUKA",
    "startFrame": 1469,
    "endFrame": 1484
  },
  {
    "text": "HALAMANNYA",
    "startFrame": 1484,
    "endFrame": 1514
  },
  {
    "text": "TANGANKU",
    "startFrame": 1514,
    "endFrame": 1535
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1535,
    "endFrame": 1546
  },
  {
    "text": "TERHENTI",
    "startFrame": 1546,
    "endFrame": 1577,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1577,
    "endFrame": 1582
  },
  {
    "text": "DALAMNYA",
    "startFrame": 1582,
    "endFrame": 1597
  },
  {
    "text": "PENUH",
    "startFrame": 1597,
    "endFrame": 1607
  },
  {
    "text": "TULISAN",
    "startFrame": 1607,
    "endFrame": 1619,
    "highlight": true
  },
  {
    "text": "TANGAN",
    "startFrame": 1619,
    "endFrame": 1629,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1629,
    "endFrame": 1635
  },
  {
    "text": "SANGAT",
    "startFrame": 1635,
    "endFrame": 1646
  },
  {
    "text": "RAPI",
    "startFrame": 1646,
    "endFrame": 1671,
    "highlight": true
  },
  {
    "text": "LENGKAP",
    "startFrame": 1671,
    "endFrame": 1685
  },
  {
    "text": "DENGAN",
    "startFrame": 1685,
    "endFrame": 1697
  },
  {
    "text": "TANGGAL",
    "startFrame": 1697,
    "endFrame": 1706
  },
  {
    "text": "SEJAK",
    "startFrame": 1706,
    "endFrame": 1717
  },
  {
    "text": "AKU",
    "startFrame": 1717,
    "endFrame": 1724
  },
  {
    "text": "MASIH",
    "startFrame": 1724,
    "endFrame": 1735
  },
  {
    "text": "SD",
    "startFrame": 1735,
    "endFrame": 1766,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1766,
    "endFrame": 1773
  },
  {
    "text": "ITU",
    "startFrame": 1773,
    "endFrame": 1784
  },
  {
    "text": "JELAS",
    "startFrame": 1784,
    "endFrame": 1798
  },
  {
    "text": "TULISAN",
    "startFrame": 1798,
    "endFrame": 1809,
    "highlight": true
  },
  {
    "text": "TANGAN",
    "startFrame": 1809,
    "endFrame": 1816,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 1816,
    "endFrame": 1822,
    "highlight": true
  },
  {
    "text": "SENDIRI",
    "startFrame": 1822,
    "endFrame": 1848,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1864,
    "endFrame": 1871
  },
  {
    "text": "HALAMAN",
    "startFrame": 1871,
    "endFrame": 1883
  },
  {
    "text": "BERTANGGAL",
    "startFrame": 1883,
    "endFrame": 1898
  },
  {
    "text": "TAHUN",
    "startFrame": 1898,
    "endFrame": 1909
  },
  {
    "text": "DUA",
    "startFrame": 1909,
    "endFrame": 1916,
    "highlight": true
  },
  {
    "text": "RIBU",
    "startFrame": 1916,
    "endFrame": 1922,
    "highlight": true
  },
  {
    "text": "EMPAT",
    "startFrame": 1922,
    "endFrame": 1931,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1931,
    "endFrame": 1944
  },
  {
    "text": "TERTULIS",
    "startFrame": 1944,
    "endFrame": 1958
  },
  {
    "text": "SATU",
    "startFrame": 1958,
    "endFrame": 1967
  },
  {
    "text": "KALIMAT",
    "startFrame": 1967,
    "endFrame": 1983
  },
  {
    "text": "YANG",
    "startFrame": 1983,
    "endFrame": 1989
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1989,
    "endFrame": 2004
  },
  {
    "text": "MERUNTUHKAN",
    "startFrame": 2004,
    "endFrame": 2020
  },
  {
    "text": "AIR",
    "startFrame": 2020,
    "endFrame": 2027,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 2027,
    "endFrame": 2040,
    "highlight": true
  },
  {
    "text": "BIAR",
    "startFrame": 2064,
    "endFrame": 2072
  },
  {
    "text": "IBU",
    "startFrame": 2072,
    "endFrame": 2080,
    "highlight": true
  },
  {
    "text": "SAJA",
    "startFrame": 2080,
    "endFrame": 2091
  },
  {
    "text": "YANG",
    "startFrame": 2091,
    "endFrame": 2096
  },
  {
    "text": "PURA-PURA",
    "startFrame": 2096,
    "endFrame": 2109,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 2109,
    "endFrame": 2116
  },
  {
    "text": "BISA",
    "startFrame": 2116,
    "endFrame": 2144
  },
  {
    "text": "ASAL",
    "startFrame": 2144,
    "endFrame": 2153
  },
  {
    "text": "ANAK",
    "startFrame": 2153,
    "endFrame": 2162
  },
  {
    "text": "IBU",
    "startFrame": 2162,
    "endFrame": 2173,
    "highlight": true
  },
  {
    "text": "TIAP",
    "startFrame": 2173,
    "endFrame": 2182
  },
  {
    "text": "HARI",
    "startFrame": 2182,
    "endFrame": 2191
  },
  {
    "text": "MAU",
    "startFrame": 2191,
    "endFrame": 2198
  },
  {
    "text": "BERLATIH",
    "startFrame": 2198,
    "endFrame": 2210,
    "highlight": true
  },
  {
    "text": "MEMBACA",
    "startFrame": 2210,
    "endFrame": 2231,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 2248,
    "endFrame": 2268
  },
  {
    "text": "SEJAK",
    "startFrame": 2268,
    "endFrame": 2278
  },
  {
    "text": "DULU",
    "startFrame": 2278,
    "endFrame": 2297
  },
  {
    "text": "IBU",
    "startFrame": 2297,
    "endFrame": 2306,
    "highlight": true
  },
  {
    "text": "BISA",
    "startFrame": 2306,
    "endFrame": 2313
  },
  {
    "text": "MEMBACA",
    "startFrame": 2313,
    "endFrame": 2326,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 2326,
    "endFrame": 2337
  },
  {
    "text": "SANGAT",
    "startFrame": 2337,
    "endFrame": 2348
  },
  {
    "text": "LANCAR",
    "startFrame": 2348,
    "endFrame": 2377,
    "highlight": true
  },
  {
    "text": "BELIAU",
    "startFrame": 2377,
    "endFrame": 2391
  },
  {
    "text": "RELA",
    "startFrame": 2391,
    "endFrame": 2399
  },
  {
    "text": "MERENDAHKAN",
    "startFrame": 2399,
    "endFrame": 2415,
    "highlight": true
  },
  {
    "text": "DIRINYA",
    "startFrame": 2415,
    "endFrame": 2427
  },
  {
    "text": "SENDIRI",
    "startFrame": 2427,
    "endFrame": 2453,
    "highlight": true
  },
  {
    "text": "HANYA",
    "startFrame": 2453,
    "endFrame": 2462
  },
  {
    "text": "SUPAYA",
    "startFrame": 2462,
    "endFrame": 2475
  },
  {
    "text": "ANAKNYA",
    "startFrame": 2475,
    "endFrame": 2488
  },
  {
    "text": "TUMBUH",
    "startFrame": 2488,
    "endFrame": 2499
  },
  {
    "text": "PERCAYA",
    "startFrame": 2499,
    "endFrame": 2514,
    "highlight": true
  },
  {
    "text": "DIRI",
    "startFrame": 2514,
    "endFrame": 2528
  },
  {
    "text": "DAN",
    "startFrame": 2528,
    "endFrame": 2533
  },
  {
    "text": "MENCINTAI",
    "startFrame": 2533,
    "endFrame": 2548
  },
  {
    "text": "ILMU",
    "startFrame": 2548,
    "endFrame": 2577,
    "highlight": true
  },
  {
    "text": "HORMATILAH",
    "startFrame": 2577,
    "endFrame": 2597,
    "highlight": true
  },
  {
    "text": "IBUMU",
    "startFrame": 2597,
    "endFrame": 2623,
    "highlight": true
  },
  {
    "text": "KARENA",
    "startFrame": 2623,
    "endFrame": 2633
  },
  {
    "text": "DI",
    "startFrame": 2633,
    "endFrame": 2637
  },
  {
    "text": "BALIK",
    "startFrame": 2637,
    "endFrame": 2646
  },
  {
    "text": "SETIAP",
    "startFrame": 2646,
    "endFrame": 2657
  },
  {
    "text": "LANGKAH",
    "startFrame": 2657,
    "endFrame": 2666
  },
  {
    "text": "HEBATMU",
    "startFrame": 2666,
    "endFrame": 2683
  },
  {
    "text": "HARI",
    "startFrame": 2683,
    "endFrame": 2696
  },
  {
    "text": "INI",
    "startFrame": 2696,
    "endFrame": 2711
  },
  {
    "text": "ADA",
    "startFrame": 2711,
    "endFrame": 2715
  },
  {
    "text": "KEBIJAKSANAAN",
    "startFrame": 2715,
    "endFrame": 2739,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 2739,
    "endFrame": 2756,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2756,
    "endFrame": 2762
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 2762,
    "endFrame": 2779
  },
  {
    "text": "MENGALAH",
    "startFrame": 2779,
    "endFrame": 2802,
    "highlight": true
  },
  {
    "text": "DEMI",
    "startFrame": 2802,
    "endFrame": 2811
  },
  {
    "text": "MELIHATMU",
    "startFrame": 2811,
    "endFrame": 2825
  },
  {
    "text": "BESAR",
    "startFrame": 2825,
    "endFrame": 2839,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 29,
    "tokens": [
      {
        "text": "Waktu",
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
    "startFrame": 29,
    "endFrame": 74,
    "tokens": [
      {
        "text": "SD",
        "highlight": true
      },
      {
        "text": "dulu,",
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
    "startFrame": 74,
    "endFrame": 104,
    "tokens": [
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "minta",
        "highlight": false
      },
      {
        "text": "tolong",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 104,
    "endFrame": 129,
    "tokens": [
      {
        "text": "aku",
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
    "startFrame": 129,
    "endFrame": 164,
    "tokens": [
      {
        "text": "surat",
        "highlight": true
      },
      {
        "text": "undangan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 164,
    "endFrame": 204,
    "tokens": [
      {
        "text": "pengumuman",
        "highlight": false
      },
      {
        "text": "sekolah,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 204,
    "endFrame": 231,
    "tokens": [
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "label",
        "highlight": true
      },
      {
        "text": "obat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 231,
    "endFrame": 260,
    "tokens": [
      {
        "text": "di",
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
    "startFrame": 260,
    "endFrame": 299,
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
        "text": "membacakannya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 299,
    "endFrame": 332,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "lantang,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 332,
    "endFrame": 351,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "merasa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 351,
    "endFrame": 391,
    "tokens": [
      {
        "text": "sangat",
        "highlight": false
      },
      {
        "text": "bangga...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 391,
    "endFrame": 428,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "mengira",
        "highlight": false
      },
      {
        "text": "diriku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 428,
    "endFrame": 458,
    "tokens": [
      {
        "text": "jauh",
        "highlight": false
      },
      {
        "text": "lebih",
        "highlight": false
      },
      {
        "text": "pintar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 458,
    "endFrame": 479,
    "tokens": [
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "Ibu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 486,
    "endFrame": 522,
    "tokens": [
      {
        "text": "Coba",
        "highlight": false
      },
      {
        "text": "tolong",
        "highlight": false
      },
      {
        "text": "bacain",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 522,
    "endFrame": 543,
    "tokens": [
      {
        "text": "label",
        "highlight": true
      },
      {
        "text": "obat",
        "highlight": true
      },
      {
        "text": "ini",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 543,
    "endFrame": 572,
    "tokens": [
      {
        "text": "dong,",
        "highlight": false
      },
      {
        "text": "Nak...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 572,
    "endFrame": 583,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "nggak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 583,
    "endFrame": 612,
    "tokens": [
      {
        "text": "bisa",
        "highlight": false
      },
      {
        "text": "baca",
        "highlight": false
      },
      {
        "text": "tulisan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 612,
    "endFrame": 660,
    "tokens": [
      {
        "text": "kecil-kecil",
        "highlight": false
      },
      {
        "text": "begini.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 665,
    "endFrame": 701,
    "tokens": [
      {
        "text": "Mendengar",
        "highlight": false
      },
      {
        "text": "itu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 701,
    "endFrame": 729,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "biasanya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 729,
    "endFrame": 760,
    "tokens": [
      {
        "text": "malas",
        "highlight": true
      },
      {
        "text": "belajar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 765,
    "endFrame": 801,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "bersemangat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 801,
    "endFrame": 843,
    "tokens": [
      {
        "text": "mengeja",
        "highlight": true
      },
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "kalimat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 843,
    "endFrame": 884,
    "tokens": [
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "selesai.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 884,
    "endFrame": 917,
    "tokens": [
      {
        "text": "Sementara",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "cuma",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 917,
    "endFrame": 964,
    "tokens": [
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sampingku...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 964,
    "endFrame": 1009,
    "tokens": [
      {
        "text": "tersenyum",
        "highlight": true
      },
      {
        "text": "bangga",
        "highlight": true
      },
      {
        "text": "sambil",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1009,
    "endFrame": 1044,
    "tokens": [
      {
        "text": "mengangguk",
        "highlight": false
      },
      {
        "text": "pelan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1054,
    "endFrame": 1112,
    "tokens": [
      {
        "text": "Bertahun-tahun",
        "highlight": false
      },
      {
        "text": "kemudian",
        "highlight": false
      },
      {
        "text": "setelah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1112,
    "endFrame": 1146,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "dewasa,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1146,
    "endFrame": 1174,
    "tokens": [
      {
        "text": "sore",
        "highlight": false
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
    "startFrame": 1174,
    "endFrame": 1211,
    "tokens": [
      {
        "text": "membereskan",
        "highlight": false
      },
      {
        "text": "laci",
        "highlight": false
      },
      {
        "text": "lemari",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1211,
    "endFrame": 1228,
    "tokens": [
      {
        "text": "kayu",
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
    "startFrame": 1228,
    "endFrame": 1261,
    "tokens": [
      {
        "text": "milik",
        "highlight": false
      },
      {
        "text": "Ibu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1261,
    "endFrame": 1279,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "tumpukan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1279,
    "endFrame": 1306,
    "tokens": [
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "bawah,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1306,
    "endFrame": 1337,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "menemukan",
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
    "startFrame": 1337,
    "endFrame": 1379,
    "tokens": [
      {
        "text": "buku",
        "highlight": true
      },
      {
        "text": "tulis",
        "highlight": true
      },
      {
        "text": "bergaris",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1379,
    "endFrame": 1408,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kertasnya",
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
    "startFrame": 1408,
    "endFrame": 1452,
    "tokens": [
      {
        "text": "mulai",
        "highlight": false
      },
      {
        "text": "menguning.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1457,
    "endFrame": 1514,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "kubuka",
        "highlight": false
      },
      {
        "text": "halamannya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1514,
    "endFrame": 1577,
    "tokens": [
      {
        "text": "tanganku",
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
    "startFrame": 1577,
    "endFrame": 1607,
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
        "text": "penuh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1607,
    "endFrame": 1635,
    "tokens": [
      {
        "text": "tulisan",
        "highlight": true
      },
      {
        "text": "tangan",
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
    "startFrame": 1635,
    "endFrame": 1671,
    "tokens": [
      {
        "text": "sangat",
        "highlight": false
      },
      {
        "text": "rapi,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1671,
    "endFrame": 1697,
    "tokens": [
      {
        "text": "lengkap",
        "highlight": false
      },
      {
        "text": "dengan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1697,
    "endFrame": 1724,
    "tokens": [
      {
        "text": "tanggal",
        "highlight": false
      },
      {
        "text": "sejak",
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
    "startFrame": 1724,
    "endFrame": 1766,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "SD...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1766,
    "endFrame": 1784,
    "tokens": [
      {
        "text": "dan",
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
    "startFrame": 1784,
    "endFrame": 1816,
    "tokens": [
      {
        "text": "jelas",
        "highlight": false
      },
      {
        "text": "tulisan",
        "highlight": true
      },
      {
        "text": "tangan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1816,
    "endFrame": 1854,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "sendiri.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1864,
    "endFrame": 1898,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "halaman",
        "highlight": false
      },
      {
        "text": "bertanggal",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1898,
    "endFrame": 1922,
    "tokens": [
      {
        "text": "tahun",
        "highlight": false
      },
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "ribu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1922,
    "endFrame": 1958,
    "tokens": [
      {
        "text": "empat",
        "highlight": true
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "tertulis",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1958,
    "endFrame": 1989,
    "tokens": [
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "kalimat",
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
    "startFrame": 1989,
    "endFrame": 2020,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "meruntuhkan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2020,
    "endFrame": 2046,
    "tokens": [
      {
        "text": "air",
        "highlight": true
      },
      {
        "text": "mataku",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2064,
    "endFrame": 2080,
    "tokens": [
      {
        "text": "Biar",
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
    "startFrame": 2080,
    "endFrame": 2109,
    "tokens": [
      {
        "text": "saja",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "pura-pura",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2109,
    "endFrame": 2144,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "bisa...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2144,
    "endFrame": 2173,
    "tokens": [
      {
        "text": "asal",
        "highlight": false
      },
      {
        "text": "anak",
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
    "startFrame": 2173,
    "endFrame": 2198,
    "tokens": [
      {
        "text": "tiap",
        "highlight": false
      },
      {
        "text": "hari",
        "highlight": false
      },
      {
        "text": "mau",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2198,
    "endFrame": 2237,
    "tokens": [
      {
        "text": "berlatih",
        "highlight": true
      },
      {
        "text": "membaca.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2248,
    "endFrame": 2297,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "sejak",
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
    "startFrame": 2297,
    "endFrame": 2326,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "bisa",
        "highlight": false
      },
      {
        "text": "membaca",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2326,
    "endFrame": 2377,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "sangat",
        "highlight": false
      },
      {
        "text": "lancar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2377,
    "endFrame": 2415,
    "tokens": [
      {
        "text": "Beliau",
        "highlight": false
      },
      {
        "text": "rela",
        "highlight": false
      },
      {
        "text": "merendahkan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2415,
    "endFrame": 2453,
    "tokens": [
      {
        "text": "dirinya",
        "highlight": false
      },
      {
        "text": "sendiri...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2453,
    "endFrame": 2488,
    "tokens": [
      {
        "text": "hanya",
        "highlight": false
      },
      {
        "text": "supaya",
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
    "startFrame": 2488,
    "endFrame": 2528,
    "tokens": [
      {
        "text": "tumbuh",
        "highlight": false
      },
      {
        "text": "percaya",
        "highlight": true
      },
      {
        "text": "diri",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2528,
    "endFrame": 2577,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "mencintai",
        "highlight": false
      },
      {
        "text": "ilmu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2577,
    "endFrame": 2623,
    "tokens": [
      {
        "text": "Hormatilah",
        "highlight": true
      },
      {
        "text": "ibumu,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2623,
    "endFrame": 2646,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "balik",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2646,
    "endFrame": 2683,
    "tokens": [
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "langkah",
        "highlight": false
      },
      {
        "text": "hebatmu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2683,
    "endFrame": 2711,
    "tokens": [
      {
        "text": "hari",
        "highlight": false
      },
      {
        "text": "ini...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2711,
    "endFrame": 2756,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "kebijaksanaan",
        "highlight": true
      },
      {
        "text": "ibu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2756,
    "endFrame": 2802,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "diam-diam",
        "highlight": false
      },
      {
        "text": "mengalah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2802,
    "endFrame": 2853,
    "tokens": [
      {
        "text": "demi",
        "highlight": false
      },
      {
        "text": "melihatmu",
        "highlight": false
      },
      {
        "text": "besar.",
        "highlight": true
      }
    ]
  }
],
};
