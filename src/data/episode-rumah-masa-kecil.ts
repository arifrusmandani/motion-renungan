import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 28 (Nostalgia Keluarga Sinematik V5): "RUMAH MASA KECIL TERASA SEMPIT" (E1)
 * - Teknik visual skala kamera: Satu set ruang tamu jadul dengan kamera TINGGI (dewasa -> sempit & rendah)
 *   vs kamera RENDAH (masa kecil -> ruangan luas, langit-langit tinggi, Bapak terasa setinggi langit)
 * - 2 Set 3D Baru: RuangTamuJadulRumahKecilSet3D + KusenGarisTinggiMacroSet3D
 * - 2 Prop Baru V5: nampanTehHangat + pensilKayu
 */
export const EPISODE_RUMAH_MASA_KECIL: EpisodeConfig = {
  id: 'RumahMasaKecil',
  title: {
    line1: 'RUMAH MASA KECIL',
    line2: 'Bukan Rumahnya yang Mengecil',
  },
  coverThumbnail: {
    src: 'assets/covers/ep028-bg.jpg',
    badge: 'EP 28 • NOSTALGIA KELUARGA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/rumah-masa-kecil/vo.mp3',
  bgmSrc: 'assets/rumah-masa-kecil/bgm.mp3',
  bgmVolume: 0.15,
  // Emotional Silence Drop saat berdiri sejajar dengan Bapak & menyadari bukan rumahnya yang mengecil
  bgmSilenceRange: [2235, 2515],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..200): Pulang merantau 5 tahun — KAMERA TINGGI menyorot ruang tamu yang terasa sempit ===
    {
      id: 's01-pulang-merantau-masuk-ruang-tamu',
      durationInFrames: 200,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4GoldenAfternoon',
        ep28EraMode: 'present',
        ep28ShowTravelBag: false,
        ep28ShowTeaOnTable: false,
        camFrom: [0.35, 1.76, 2.55],
        camTo: [-0.08, 1.68, 1.92],
        camArcX: -0.05,
        lookFrom: [-0.35, 1.04, -0.95],
        lookTo: [-0.38, 1.06, -0.45],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-masuk-1',
            role: 'anakDewasa',
            walkFrom: [-0.95, 0, -1.75],
            position: [-0.42, 0, 0.25],
            walkRotationYFrom: 0.25,
            rotationY: 0.35,
            scale: 1.02,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 160],
            wearBackpack: true,
            mood: 'thoughtful',
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 2 (Global 200..445): Ruang tamu yang dulu luas kini terasa sempit, rendah, dan terlalu sunyi ===
    {
      id: 's02-ruangan-terasa-sempit-rendah-sunyi',
      durationInFrames: 245,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4GoldenAfternoon',
        ep28EraMode: 'present',
        ep28ShowTravelBag: false,
        ep28ShowTeaOnTable: false,
        camFrom: [1.35, 1.78, 1.55],
        camTo: [0.88, 1.72, 1.24],
        camArcX: 0.04,
        lookFrom: [-0.38, 1.18, 0.22],
        lookTo: [-0.38, 1.18, 0.22],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-tertegun-2',
            role: 'anakDewasa',
            position: [-0.42, 0, 0.25],
            rotationY: 0.72,
            scale: 1.02,
            posture: 'stand',
            action: 'idle',
            wearBackpack: true,
            mood: 'thoughtful',
            headPitch: 0.04,
            headYaw: -0.12,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 3 (Global 445..835): Pan hangat kursi kayu tua, meja kaca, foto keluarga, dan jam dinding kayu ===
    {
      id: 's03-kursi-kayu-meja-kaca-jam-dinding',
      durationInFrames: 390,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4GoldenAfternoon',
        ep28EraMode: 'present',
        ep28ShowTravelBag: true,
        ep28ShowTeaOnTable: false,
        camFrom: [-0.32, 1.56, 1.92],
        camTo: [0.38, 1.48, 1.48],
        camArcX: 0.06,
        lookFrom: [0.85, 1.08, -1.15],
        lookTo: [1.18, 1.26, -1.52],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-lihat-ruangan-3',
            role: 'anakDewasa',
            position: [-0.72, 0, 0.55],
            rotationY: 1.05,
            scale: 1.02,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 4 (Global 835..1005): Mata tertuju pada kusen pintu kayu di sebelah ruang tamu ===
    {
      id: 's04-mata-tertuju-kusen-pintu',
      durationInFrames: 170,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4GoldenAfternoon',
        ep28EraMode: 'present',
        ep28ShowTravelBag: true,
        ep28ShowTeaOnTable: false,
        camFrom: [0.68, 1.52, 0.85],
        camTo: [0.28, 1.44, -0.05],
        camArcX: -0.04,
        lookFrom: [-0.52, 1.18, -1.95],
        lookTo: [-0.42, 1.18, -2.01],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-dekat-kusen-4',
            role: 'anakDewasa',
            position: [-0.28, 0, -0.88],
            rotationY: Math.PI + 0.12,
            scale: 1.02,
            posture: 'stand',
            action: 'idle',
            mood: 'surprised',
            headPitch: -0.04,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1005..1386): MACRO KUSEN PINTU — Garis pensil tinggi badan dari 2007 (6 th) berhenti di 2021 ===
    {
      id: 's05-macro-kusen-garis-pensil-tinggi',
      durationInFrames: 381,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kusenGarisTinggiMacroV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [0.16, -0.34, 3.52],
        camTo: [0.16, 0.36, 3.36],
        camArcY: 0.02,
        lookFrom: [0.16, -0.34, 0.0],
        lookTo: [0.16, 0.36, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 6 (Global 1374..1841, dissolve 12f -> 467f): FLASHBACK MASA KECIL — KAMERA RENDAH (ruangan terasa luas & Bapak setinggi langit!) ===
    {
      id: 's06-flashback-masa-kecil-kamera-rendah',
      durationInFrames: 467,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4DaylightBright',
        ep28EraMode: 'childhood',
        ep28ShowTravelBag: false,
        ep28ShowTeaOnTable: false,
        camFrom: [0.85, 0.68, 0.95],
        camTo: [0.24, 0.82, 0.32],
        camArcX: -0.05,
        lookFrom: [-0.08, 1.12, -1.68],
        lookTo: [-0.08, 1.18, -1.68],
        fov: 52,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-kecil-ukur-tinggi-6',
            role: 'anakKecil',
            position: [-0.46, 0, -1.72],
            rotationY: 0.16,
            scale: 0.68,
            posture: 'stand',
            action: 'idle',
            mood: 'happy',
            headPitch: -0.1,
            blinkOffset: 16,
          },
          {
            id: 'bapak-muda-tandai-pensil-6',
            role: 'bapakMuda',
            position: [0.34, 0, -1.56],
            rotationY: -0.45,
            scale: 1.08,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'pensilKayu',
            mood: 'happy',
            headPitch: 0.18,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1829..2092, dissolve 12f -> 263f): KEMBALI KE MASA KINI — Bapak tua melangkah pelan membawa 2 cangkir teh hangat ===
    {
      id: 's07-kembali-masa-kini-bapak-datang-teh',
      durationInFrames: 263,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4GoldenAfternoon',
        ep28EraMode: 'present',
        ep28ShowTravelBag: true,
        ep28ShowTeaOnTable: false,
        camFrom: [1.18, 1.54, 1.48],
        camTo: [0.72, 1.44, 0.98],
        camArcX: -0.04,
        lookFrom: [-0.68, 1.04, -1.28],
        lookTo: [-0.56, 1.06, -0.85],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tua-bawa-teh-7',
            role: 'bapakTua',
            walkFrom: [-1.05, 0, -2.25],
            position: [-0.84, 0, -0.82],
            walkRotationYFrom: 0.12,
            rotationY: 0.35,
            scale: 0.87,
            posture: 'stand',
            action: 'walkCarryPlatter',
            walkFrames: [18, 225],
            propHeld: 'nampanTehHangat',
            mood: 'warmSmile',
            blinkOffset: 20,
          },
          {
            id: 'anak-dewasa-menoleh-7',
            role: 'anakDewasa',
            position: [0.02, 0, -0.62],
            rotationY: -1.18,
            scale: 1.03,
            posture: 'stand',
            action: 'idle',
            mood: 'surprised',
            blinkOffset: 34,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2092..2235): DIALOG BAPAK — "Sudah sampai, Nak? Sini duduk... Bapak baru saja bikin teh hangat." ===
    {
      id: 's08-dialog-bapak-sudah-sampai-nak',
      durationInFrames: 143,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4GoldenAfternoon',
        ep28EraMode: 'present',
        ep28ShowTravelBag: true,
        ep28ShowTeaOnTable: false,
        camFrom: [0.22, 1.24, 0.68],
        camTo: [-0.04, 1.22, 0.42],
        camArcX: -0.02,
        lookFrom: [-0.84, 1.06, -0.82],
        lookTo: [-0.84, 1.06, -0.82],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tua-menyapa-8',
            role: 'bapakTua',
            position: [-0.84, 0, -0.82],
            rotationY: 0.56,
            scale: 0.87,
            posture: 'stand',
            action: 'walkCarryPlatter',
            propHeld: 'nampanTehHangat',
            mood: 'warmSmile',
            speakingWindows: [[0, 128]],
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2235..2665): KLIMAKS — Berdiri sejajar di depan kusen: Bapak pelan-pelan menua hingga kepalanya di bawah bahu anaknya ===
    {
      id: 's09-klimaks-berdiri-sejajar-bapak-lebih-pendek',
      durationInFrames: 430,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4WarungDuskWarm',
        ep28EraMode: 'present',
        ep28ShowTravelBag: true,
        ep28ShowTeaOnTable: false,
        camFrom: [0.18, 1.38, 1.48],
        camTo: [-0.18, 1.32, 0.82],
        camArcX: -0.03,
        lookFrom: [-0.48, 1.12, -1.36],
        lookTo: [-0.48, 1.14, -1.36],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-dewasa-sejajar-haru-9',
            role: 'anakDewasa',
            position: [-0.18, 0, -1.32],
            rotationY: -0.24,
            scale: 1.04,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.14,
            blinkOffset: 26,
          },
          {
            id: 'bapak-tua-sejajar-senyum-9',
            role: 'bapakTua',
            position: [-0.82, 0, -1.36],
            rotationY: 0.28,
            scale: 0.85,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            headPitch: -0.08,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2653..2938, dissolve 12f -> 285f): PENUTUP HANGAT — Duduk bersama minum teh sore di ruang tamu ===
    {
      id: 's10-penutup-duduk-hangat-minum-teh-bersama',
      durationInFrames: 285,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuJadulRumahKecilV4',
        lighting: 'v4GoldenAfternoon',
        ep28EraMode: 'present',
        ep28ShowTravelBag: true,
        ep28ShowTeaOnTable: true,
        camFrom: [0.42, 1.32, 1.05],
        camTo: [0.08, 1.54, 2.38],
        camArcY: 0.06,
        lookFrom: [1.05, 0.96, -1.25],
        lookTo: [0.45, 1.12, -1.45],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tua-duduk-sofa-10',
            role: 'bapakTua',
            position: [0.85, 0.04, -1.35],
            rotationY: 0.18,
            scale: 0.86,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'warmSmile',
            blinkOffset: 18,
          },
          {
            id: 'anak-dewasa-duduk-sofa-10',
            role: 'anakDewasa',
            position: [1.46, 0.04, -1.35],
            rotationY: -0.24,
            scale: 1.02,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            headPitch: 0.04,
            blinkOffset: 30,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-wooden-door-open',
      src: 'assets/rumah-masa-kecil/sfx/wooden_door_open_step_in.mp3',
      startFrame: 4,
      durationInFrames: 76,
      volume: 0.56,
    },
    {
      id: 'sfx-house-clock-1',
      src: 'assets/rumah-masa-kecil/sfx/quiet_old_house_clock_tick.mp3',
      startFrame: 60,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-house-clock-2',
      src: 'assets/rumah-masa-kecil/sfx/quiet_old_house_clock_tick.mp3',
      startFrame: 480,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-house-clock-3',
      src: 'assets/rumah-masa-kecil/sfx/quiet_old_house_clock_tick.mp3',
      startFrame: 900,
      durationInFrames: 460,
      volume: 0.34,
    },
    {
      id: 'sfx-childhood-breeze',
      src: 'assets/rumah-masa-kecil/sfx/childhood_warm_afternoon_breeze.mp3',
      startFrame: 1380,
      durationInFrames: 360,
      volume: 0.42,
    },
    {
      id: 'sfx-pencil-mark-wood',
      src: 'assets/rumah-masa-kecil/sfx/pencil_mark_wood_soft.mp3',
      startFrame: 1650,
      durationInFrames: 60,
      volume: 0.58,
    },
    {
      id: 'sfx-tea-cups-walk',
      src: 'assets/rumah-masa-kecil/sfx/tea_cup_saucer_gentle.mp3',
      startFrame: 1890,
      durationInFrames: 72,
      volume: 0.56,
    },
    {
      id: 'sfx-house-clock-outro',
      src: 'assets/rumah-masa-kecil/sfx/quiet_old_house_clock_tick.mp3',
      startFrame: 2240,
      durationInFrames: 420,
      volume: 0.32,
    },
    {
      id: 'sfx-warm-breeze-outro',
      src: 'assets/rumah-masa-kecil/sfx/childhood_warm_afternoon_breeze.mp3',
      startFrame: 2660,
      durationInFrames: 270,
      volume: 0.36,
    },
  ],
  words: [
  {
    "text": "PULANG",
    "startFrame": 5,
    "endFrame": 16,
    "highlight": true
  },
  {
    "text": "KE",
    "startFrame": 16,
    "endFrame": 18
  },
  {
    "text": "RUMAH",
    "startFrame": 18,
    "endFrame": 29
  },
  {
    "text": "SETELAH",
    "startFrame": 29,
    "endFrame": 41
  },
  {
    "text": "LIMA",
    "startFrame": 41,
    "endFrame": 50,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 50,
    "endFrame": 59,
    "highlight": true
  },
  {
    "text": "MERANTAU",
    "startFrame": 59,
    "endFrame": 71,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 71,
    "endFrame": 75
  },
  {
    "text": "KOTA",
    "startFrame": 75,
    "endFrame": 103
  },
  {
    "text": "AKU",
    "startFrame": 103,
    "endFrame": 108
  },
  {
    "text": "SEMPAT",
    "startFrame": 108,
    "endFrame": 116
  },
  {
    "text": "TERTEGUN",
    "startFrame": 116,
    "endFrame": 136
  },
  {
    "text": "BEGITU",
    "startFrame": 136,
    "endFrame": 145
  },
  {
    "text": "MELANGKAH",
    "startFrame": 145,
    "endFrame": 156
  },
  {
    "text": "MASUK",
    "startFrame": 156,
    "endFrame": 164
  },
  {
    "text": "RUANG",
    "startFrame": 164,
    "endFrame": 170,
    "highlight": true
  },
  {
    "text": "TAMU",
    "startFrame": 170,
    "endFrame": 199,
    "highlight": true
  },
  {
    "text": "RUANGAN",
    "startFrame": 199,
    "endFrame": 213
  },
  {
    "text": "YANG",
    "startFrame": 213,
    "endFrame": 219
  },
  {
    "text": "DULU",
    "startFrame": 219,
    "endFrame": 229
  },
  {
    "text": "TERASA",
    "startFrame": 229,
    "endFrame": 241
  },
  {
    "text": "BEGITU",
    "startFrame": 241,
    "endFrame": 256
  },
  {
    "text": "LUAS",
    "startFrame": 256,
    "endFrame": 266,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 266,
    "endFrame": 272
  },
  {
    "text": "BERLARI",
    "startFrame": 272,
    "endFrame": 306
  },
  {
    "text": "SORE",
    "startFrame": 306,
    "endFrame": 317
  },
  {
    "text": "ITU",
    "startFrame": 317,
    "endFrame": 323
  },
  {
    "text": "MENDADAK",
    "startFrame": 323,
    "endFrame": 335
  },
  {
    "text": "TERASA",
    "startFrame": 335,
    "endFrame": 347
  },
  {
    "text": "SEMPIT",
    "startFrame": 347,
    "endFrame": 376,
    "highlight": true
  },
  {
    "text": "RENDAH",
    "startFrame": 376,
    "endFrame": 399,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 399,
    "endFrame": 403
  },
  {
    "text": "TERLALU",
    "startFrame": 403,
    "endFrame": 415
  },
  {
    "text": "SUNYI",
    "startFrame": 415,
    "endFrame": 433,
    "highlight": true
  },
  {
    "text": "KURSI",
    "startFrame": 445,
    "endFrame": 455,
    "highlight": true
  },
  {
    "text": "KAYU",
    "startFrame": 455,
    "endFrame": 463,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 463,
    "endFrame": 472
  },
  {
    "text": "DI",
    "startFrame": 472,
    "endFrame": 475
  },
  {
    "text": "SUDUT",
    "startFrame": 475,
    "endFrame": 486
  },
  {
    "text": "MASIH",
    "startFrame": 486,
    "endFrame": 495
  },
  {
    "text": "SAMA",
    "startFrame": 495,
    "endFrame": 524
  },
  {
    "text": "MEJA",
    "startFrame": 524,
    "endFrame": 537
  },
  {
    "text": "KACA",
    "startFrame": 537,
    "endFrame": 547
  },
  {
    "text": "DAN",
    "startFrame": 547,
    "endFrame": 554
  },
  {
    "text": "JAM",
    "startFrame": 554,
    "endFrame": 558,
    "highlight": true
  },
  {
    "text": "DINDINGNYA",
    "startFrame": 558,
    "endFrame": 574,
    "highlight": true
  },
  {
    "text": "PUN",
    "startFrame": 574,
    "endFrame": 581
  },
  {
    "text": "TIDAK",
    "startFrame": 581,
    "endFrame": 588
  },
  {
    "text": "BERUBAH",
    "startFrame": 588,
    "endFrame": 619
  },
  {
    "text": "SAMBIL",
    "startFrame": 619,
    "endFrame": 627
  },
  {
    "text": "MELETAKKAN",
    "startFrame": 627,
    "endFrame": 653
  },
  {
    "text": "TAS",
    "startFrame": 653,
    "endFrame": 667
  },
  {
    "text": "AKU",
    "startFrame": 667,
    "endFrame": 670
  },
  {
    "text": "SEMPAT",
    "startFrame": 670,
    "endFrame": 680
  },
  {
    "text": "BERGUMAM",
    "startFrame": 680,
    "endFrame": 694
  },
  {
    "text": "DALAM",
    "startFrame": 694,
    "endFrame": 704
  },
  {
    "text": "HATI",
    "startFrame": 704,
    "endFrame": 726
  },
  {
    "text": "KENAPA",
    "startFrame": 726,
    "endFrame": 739
  },
  {
    "text": "RUMAH",
    "startFrame": 739,
    "endFrame": 746
  },
  {
    "text": "MASA",
    "startFrame": 746,
    "endFrame": 755,
    "highlight": true
  },
  {
    "text": "KECILKU",
    "startFrame": 755,
    "endFrame": 768
  },
  {
    "text": "SEKARANG",
    "startFrame": 768,
    "endFrame": 778
  },
  {
    "text": "TERASA",
    "startFrame": 778,
    "endFrame": 788
  },
  {
    "text": "SEKECIL",
    "startFrame": 788,
    "endFrame": 801,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 801,
    "endFrame": 825
  },
  {
    "text": "SAMPAI",
    "startFrame": 837,
    "endFrame": 851
  },
  {
    "text": "MATAKU",
    "startFrame": 851,
    "endFrame": 866
  },
  {
    "text": "TERTUJU",
    "startFrame": 866,
    "endFrame": 883
  },
  {
    "text": "PADA",
    "startFrame": 883,
    "endFrame": 893
  },
  {
    "text": "KUSEN",
    "startFrame": 893,
    "endFrame": 903,
    "highlight": true
  },
  {
    "text": "PINTU",
    "startFrame": 903,
    "endFrame": 912,
    "highlight": true
  },
  {
    "text": "KAYU",
    "startFrame": 912,
    "endFrame": 922,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 922,
    "endFrame": 926
  },
  {
    "text": "SEBELAH",
    "startFrame": 926,
    "endFrame": 935
  },
  {
    "text": "RUANG",
    "startFrame": 935,
    "endFrame": 942,
    "highlight": true
  },
  {
    "text": "TAMU",
    "startFrame": 942,
    "endFrame": 973,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 973,
    "endFrame": 978
  },
  {
    "text": "SANA",
    "startFrame": 978,
    "endFrame": 987
  },
  {
    "text": "MASIH",
    "startFrame": 987,
    "endFrame": 996
  },
  {
    "text": "TERTINGGAL",
    "startFrame": 996,
    "endFrame": 1012
  },
  {
    "text": "DERETAN",
    "startFrame": 1012,
    "endFrame": 1023
  },
  {
    "text": "GARIS",
    "startFrame": 1023,
    "endFrame": 1032,
    "highlight": true
  },
  {
    "text": "PENSIL",
    "startFrame": 1032,
    "endFrame": 1044,
    "highlight": true
  },
  {
    "text": "TIPIS",
    "startFrame": 1044,
    "endFrame": 1069
  },
  {
    "text": "YANG",
    "startFrame": 1069,
    "endFrame": 1076
  },
  {
    "text": "DULU",
    "startFrame": 1076,
    "endFrame": 1087
  },
  {
    "text": "SELALU",
    "startFrame": 1087,
    "endFrame": 1103
  },
  {
    "text": "BAPAK",
    "startFrame": 1103,
    "endFrame": 1112,
    "highlight": true
  },
  {
    "text": "BUAT",
    "startFrame": 1112,
    "endFrame": 1121
  },
  {
    "text": "SETIAP",
    "startFrame": 1121,
    "endFrame": 1131
  },
  {
    "text": "ULANG",
    "startFrame": 1131,
    "endFrame": 1138,
    "highlight": true
  },
  {
    "text": "TAHUNKU",
    "startFrame": 1138,
    "endFrame": 1174,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 1174,
    "endFrame": 1182
  },
  {
    "text": "UMUR",
    "startFrame": 1182,
    "endFrame": 1191
  },
  {
    "text": "ENAM",
    "startFrame": 1191,
    "endFrame": 1198,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 1212,
    "endFrame": 1229,
    "highlight": true
  },
  {
    "text": "SEPULUH",
    "startFrame": 1229,
    "endFrame": 1245,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 1245,
    "endFrame": 1273,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 1273,
    "endFrame": 1282
  },
  {
    "text": "TERAKHIR",
    "startFrame": 1282,
    "endFrame": 1297
  },
  {
    "text": "BERHENTI",
    "startFrame": 1297,
    "endFrame": 1310,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1310,
    "endFrame": 1313
  },
  {
    "text": "TAHUN",
    "startFrame": 1313,
    "endFrame": 1322,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1322,
    "endFrame": 1327
  },
  {
    "text": "BERANGKAT",
    "startFrame": 1327,
    "endFrame": 1336
  },
  {
    "text": "MERANTAU",
    "startFrame": 1336,
    "endFrame": 1372,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1386,
    "endFrame": 1396
  },
  {
    "text": "TERINGAT",
    "startFrame": 1396,
    "endFrame": 1405
  },
  {
    "text": "JELAS",
    "startFrame": 1405,
    "endFrame": 1418
  },
  {
    "text": "MASA",
    "startFrame": 1418,
    "endFrame": 1424,
    "highlight": true
  },
  {
    "text": "KECIL",
    "startFrame": 1424,
    "endFrame": 1433,
    "highlight": true
  },
  {
    "text": "DULU",
    "startFrame": 1433,
    "endFrame": 1464
  },
  {
    "text": "SETIAP",
    "startFrame": 1464,
    "endFrame": 1472
  },
  {
    "text": "KALI",
    "startFrame": 1472,
    "endFrame": 1481
  },
  {
    "text": "BERDIRI",
    "startFrame": 1481,
    "endFrame": 1492
  },
  {
    "text": "MENYANDAR",
    "startFrame": 1492,
    "endFrame": 1506
  },
  {
    "text": "DI",
    "startFrame": 1506,
    "endFrame": 1510
  },
  {
    "text": "KUSEN",
    "startFrame": 1510,
    "endFrame": 1527,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1527,
    "endFrame": 1540
  },
  {
    "text": "RUANGAN",
    "startFrame": 1540,
    "endFrame": 1554
  },
  {
    "text": "INI",
    "startFrame": 1554,
    "endFrame": 1560
  },
  {
    "text": "TERASA",
    "startFrame": 1560,
    "endFrame": 1574
  },
  {
    "text": "LUAS",
    "startFrame": 1574,
    "endFrame": 1589,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 1589,
    "endFrame": 1622
  },
  {
    "text": "DAN",
    "startFrame": 1622,
    "endFrame": 1625
  },
  {
    "text": "BAHU",
    "startFrame": 1625,
    "endFrame": 1634,
    "highlight": true
  },
  {
    "text": "BAPAK",
    "startFrame": 1634,
    "endFrame": 1649,
    "highlight": true
  },
  {
    "text": "SELALU",
    "startFrame": 1649,
    "endFrame": 1667
  },
  {
    "text": "TERASA",
    "startFrame": 1667,
    "endFrame": 1678
  },
  {
    "text": "SETINGGI",
    "startFrame": 1678,
    "endFrame": 1690
  },
  {
    "text": "LANGIT",
    "startFrame": 1690,
    "endFrame": 1710,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 1710,
    "endFrame": 1721
  },
  {
    "text": "KALI",
    "startFrame": 1721,
    "endFrame": 1730
  },
  {
    "text": "BELIAU",
    "startFrame": 1730,
    "endFrame": 1742
  },
  {
    "text": "MENANDAI",
    "startFrame": 1742,
    "endFrame": 1755
  },
  {
    "text": "KEPALAKU",
    "startFrame": 1755,
    "endFrame": 1778
  },
  {
    "text": "SAMBIL",
    "startFrame": 1778,
    "endFrame": 1792
  },
  {
    "text": "TERTAWA",
    "startFrame": 1792,
    "endFrame": 1804,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 1804,
    "endFrame": 1828,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 1841,
    "endFrame": 1852
  },
  {
    "text": "SUARA",
    "startFrame": 1852,
    "endFrame": 1861,
    "highlight": true
  },
  {
    "text": "LANGKAH",
    "startFrame": 1861,
    "endFrame": 1873,
    "highlight": true
  },
  {
    "text": "PELAN",
    "startFrame": 1873,
    "endFrame": 1887
  },
  {
    "text": "TERDENGAR",
    "startFrame": 1887,
    "endFrame": 1902
  },
  {
    "text": "DARI",
    "startFrame": 1902,
    "endFrame": 1909
  },
  {
    "text": "BELAKANG",
    "startFrame": 1909,
    "endFrame": 1940
  },
  {
    "text": "BAPAK",
    "startFrame": 1940,
    "endFrame": 1950,
    "highlight": true
  },
  {
    "text": "DATANG",
    "startFrame": 1950,
    "endFrame": 1962
  },
  {
    "text": "MEMBAWAKAN",
    "startFrame": 1962,
    "endFrame": 1981
  },
  {
    "text": "DUA",
    "startFrame": 1981,
    "endFrame": 1990
  },
  {
    "text": "CANGKIR",
    "startFrame": 1990,
    "endFrame": 2002,
    "highlight": true
  },
  {
    "text": "TEH",
    "startFrame": 2002,
    "endFrame": 2006,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 2006,
    "endFrame": 2022,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 2022,
    "endFrame": 2031
  },
  {
    "text": "TERSENYUM",
    "startFrame": 2031,
    "endFrame": 2047
  },
  {
    "text": "MENYAMBUTKU",
    "startFrame": 2047,
    "endFrame": 2092
  },
  {
    "text": "SUDAH",
    "startFrame": 2092,
    "endFrame": 2104
  },
  {
    "text": "SAMPAI",
    "startFrame": 2104,
    "endFrame": 2113
  },
  {
    "text": "NAK",
    "startFrame": 2113,
    "endFrame": 2120,
    "highlight": true
  },
  {
    "text": "SINI",
    "startFrame": 2131,
    "endFrame": 2138
  },
  {
    "text": "DUDUK",
    "startFrame": 2138,
    "endFrame": 2160
  },
  {
    "text": "BAPAK",
    "startFrame": 2160,
    "endFrame": 2169,
    "highlight": true
  },
  {
    "text": "BARU",
    "startFrame": 2169,
    "endFrame": 2181
  },
  {
    "text": "SAJA",
    "startFrame": 2181,
    "endFrame": 2189
  },
  {
    "text": "BIKIN",
    "startFrame": 2189,
    "endFrame": 2197
  },
  {
    "text": "TEH",
    "startFrame": 2197,
    "endFrame": 2203,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 2203,
    "endFrame": 2219,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 2235,
    "endFrame": 2246
  },
  {
    "text": "AKU",
    "startFrame": 2246,
    "endFrame": 2256
  },
  {
    "text": "BERDIRI",
    "startFrame": 2256,
    "endFrame": 2266
  },
  {
    "text": "SEJAJAR",
    "startFrame": 2266,
    "endFrame": 2284,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2284,
    "endFrame": 2288
  },
  {
    "text": "SEBELAH",
    "startFrame": 2288,
    "endFrame": 2296
  },
  {
    "text": "BELIAU",
    "startFrame": 2296,
    "endFrame": 2331
  },
  {
    "text": "DADAKU",
    "startFrame": 2331,
    "endFrame": 2344
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2344,
    "endFrame": 2357
  },
  {
    "text": "SESAK",
    "startFrame": 2357,
    "endFrame": 2388,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 2388,
    "endFrame": 2402
  },
  {
    "text": "BUKAN",
    "startFrame": 2402,
    "endFrame": 2409,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 2409,
    "endFrame": 2422
  },
  {
    "text": "INI",
    "startFrame": 2422,
    "endFrame": 2426
  },
  {
    "text": "YANG",
    "startFrame": 2426,
    "endFrame": 2429
  },
  {
    "text": "MENGECIL",
    "startFrame": 2429,
    "endFrame": 2465,
    "highlight": true
  },
  {
    "text": "AKULAH",
    "startFrame": 2465,
    "endFrame": 2477
  },
  {
    "text": "YANG",
    "startFrame": 2477,
    "endFrame": 2484
  },
  {
    "text": "TUMBUH",
    "startFrame": 2484,
    "endFrame": 2496
  },
  {
    "text": "MAKIN",
    "startFrame": 2496,
    "endFrame": 2504
  },
  {
    "text": "TINGGI",
    "startFrame": 2504,
    "endFrame": 2516,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2516,
    "endFrame": 2522
  },
  {
    "text": "LAMA",
    "startFrame": 2522,
    "endFrame": 2536
  },
  {
    "text": "PERGI",
    "startFrame": 2536,
    "endFrame": 2564,
    "highlight": true
  },
  {
    "text": "SEMENTARA",
    "startFrame": 2564,
    "endFrame": 2578
  },
  {
    "text": "BAPAK",
    "startFrame": 2578,
    "endFrame": 2594,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2594,
    "endFrame": 2598
  },
  {
    "text": "DULU",
    "startFrame": 2598,
    "endFrame": 2607
  },
  {
    "text": "BEGITU",
    "startFrame": 2607,
    "endFrame": 2619
  },
  {
    "text": "GAGAH",
    "startFrame": 2619,
    "endFrame": 2647,
    "highlight": true
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 2647,
    "endFrame": 2669
  },
  {
    "text": "MENUA",
    "startFrame": 2669,
    "endFrame": 2687,
    "highlight": true
  },
  {
    "text": "HINGGA",
    "startFrame": 2687,
    "endFrame": 2697
  },
  {
    "text": "KEPALANYA",
    "startFrame": 2697,
    "endFrame": 2712
  },
  {
    "text": "KINI",
    "startFrame": 2712,
    "endFrame": 2720
  },
  {
    "text": "TAK",
    "startFrame": 2720,
    "endFrame": 2727
  },
  {
    "text": "LAGI",
    "startFrame": 2727,
    "endFrame": 2735
  },
  {
    "text": "SETINGGI",
    "startFrame": 2735,
    "endFrame": 2747
  },
  {
    "text": "BAHUKU",
    "startFrame": 2747,
    "endFrame": 2778,
    "highlight": true
  },
  {
    "text": "PULANGLAH",
    "startFrame": 2778,
    "endFrame": 2799,
    "highlight": true
  },
  {
    "text": "SELAGI",
    "startFrame": 2799,
    "endFrame": 2808
  },
  {
    "text": "RUMAH",
    "startFrame": 2808,
    "endFrame": 2815
  },
  {
    "text": "ITU",
    "startFrame": 2815,
    "endFrame": 2824
  },
  {
    "text": "MASIH",
    "startFrame": 2824,
    "endFrame": 2833
  },
  {
    "text": "PUNYA",
    "startFrame": 2833,
    "endFrame": 2842
  },
  {
    "text": "SUARA",
    "startFrame": 2842,
    "endFrame": 2851,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2851,
    "endFrame": 2856
  },
  {
    "text": "MENUNGGUMU",
    "startFrame": 2856,
    "endFrame": 2883,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 5,
    "endFrame": 29,
    "tokens": [
      {
        "text": "Pulang",
        "highlight": true
      },
      {
        "text": "ke",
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
    "startFrame": 29,
    "endFrame": 59,
    "tokens": [
      {
        "text": "setelah",
        "highlight": false
      },
      {
        "text": "lima",
        "highlight": true
      },
      {
        "text": "tahun",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 59,
    "endFrame": 103,
    "tokens": [
      {
        "text": "merantau",
        "highlight": true
      },
      {
        "text": "di",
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
    "startFrame": 103,
    "endFrame": 136,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "tertegun",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 136,
    "endFrame": 164,
    "tokens": [
      {
        "text": "begitu",
        "highlight": false
      },
      {
        "text": "melangkah",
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
    "startFrame": 164,
    "endFrame": 199,
    "tokens": [
      {
        "text": "ruang",
        "highlight": true
      },
      {
        "text": "tamu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 199,
    "endFrame": 229,
    "tokens": [
      {
        "text": "Ruangan",
        "highlight": false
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
    "startFrame": 229,
    "endFrame": 266,
    "tokens": [
      {
        "text": "terasa",
        "highlight": false
      },
      {
        "text": "begitu",
        "highlight": false
      },
      {
        "text": "luas",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 266,
    "endFrame": 306,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "berlari...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 306,
    "endFrame": 335,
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
        "text": "mendadak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 335,
    "endFrame": 376,
    "tokens": [
      {
        "text": "terasa",
        "highlight": false
      },
      {
        "text": "sempit,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 376,
    "endFrame": 399,
    "tokens": [
      {
        "text": "rendah,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 399,
    "endFrame": 439,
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
        "text": "sunyi.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 445,
    "endFrame": 463,
    "tokens": [
      {
        "text": "Kursi",
        "highlight": true
      },
      {
        "text": "kayu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 463,
    "endFrame": 486,
    "tokens": [
      {
        "text": "tua",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sudut",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 486,
    "endFrame": 524,
    "tokens": [
      {
        "text": "masih",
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
    "startFrame": 524,
    "endFrame": 554,
    "tokens": [
      {
        "text": "Meja",
        "highlight": false
      },
      {
        "text": "kaca",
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
    "startFrame": 554,
    "endFrame": 581,
    "tokens": [
      {
        "text": "jam",
        "highlight": true
      },
      {
        "text": "dindingnya",
        "highlight": true
      },
      {
        "text": "pun",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 581,
    "endFrame": 619,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "berubah.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 619,
    "endFrame": 667,
    "tokens": [
      {
        "text": "Sambil",
        "highlight": false
      },
      {
        "text": "meletakkan",
        "highlight": false
      },
      {
        "text": "tas,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 667,
    "endFrame": 694,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "bergumam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 694,
    "endFrame": 726,
    "tokens": [
      {
        "text": "dalam",
        "highlight": false
      },
      {
        "text": "hati...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 726,
    "endFrame": 755,
    "tokens": [
      {
        "text": "kenapa",
        "highlight": false
      },
      {
        "text": "rumah",
        "highlight": false
      },
      {
        "text": "masa",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 755,
    "endFrame": 788,
    "tokens": [
      {
        "text": "kecilku",
        "highlight": false
      },
      {
        "text": "sekarang",
        "highlight": false
      },
      {
        "text": "terasa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 788,
    "endFrame": 831,
    "tokens": [
      {
        "text": "sekecil",
        "highlight": true
      },
      {
        "text": "ini?",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 837,
    "endFrame": 883,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "mataku",
        "highlight": false
      },
      {
        "text": "tertuju",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 883,
    "endFrame": 912,
    "tokens": [
      {
        "text": "pada",
        "highlight": false
      },
      {
        "text": "kusen",
        "highlight": true
      },
      {
        "text": "pintu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 912,
    "endFrame": 935,
    "tokens": [
      {
        "text": "kayu",
        "highlight": true
      },
      {
        "text": "di",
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
    "startFrame": 935,
    "endFrame": 973,
    "tokens": [
      {
        "text": "ruang",
        "highlight": true
      },
      {
        "text": "tamu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 973,
    "endFrame": 996,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "sana",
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
    "startFrame": 996,
    "endFrame": 1032,
    "tokens": [
      {
        "text": "tertinggal",
        "highlight": false
      },
      {
        "text": "deretan",
        "highlight": false
      },
      {
        "text": "garis",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1032,
    "endFrame": 1076,
    "tokens": [
      {
        "text": "pensil",
        "highlight": true
      },
      {
        "text": "tipis",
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
    "startFrame": 1076,
    "endFrame": 1112,
    "tokens": [
      {
        "text": "dulu",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "Bapak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1112,
    "endFrame": 1131,
    "tokens": [
      {
        "text": "buat",
        "highlight": false
      },
      {
        "text": "setiap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1131,
    "endFrame": 1174,
    "tokens": [
      {
        "text": "ulang",
        "highlight": true
      },
      {
        "text": "tahunku.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1174,
    "endFrame": 1204,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "umur",
        "highlight": false
      },
      {
        "text": "enam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1212,
    "endFrame": 1229,
    "tokens": [
      {
        "text": "tahun...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1229,
    "endFrame": 1273,
    "tokens": [
      {
        "text": "sepuluh",
        "highlight": true
      },
      {
        "text": "tahun...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1273,
    "endFrame": 1310,
    "tokens": [
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "terakhir",
        "highlight": false
      },
      {
        "text": "berhenti",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1310,
    "endFrame": 1327,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "tahun",
        "highlight": true
      },
      {
        "text": "aku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1327,
    "endFrame": 1378,
    "tokens": [
      {
        "text": "berangkat",
        "highlight": false
      },
      {
        "text": "merantau.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1386,
    "endFrame": 1418,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "teringat",
        "highlight": false
      },
      {
        "text": "jelas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1418,
    "endFrame": 1464,
    "tokens": [
      {
        "text": "masa",
        "highlight": true
      },
      {
        "text": "kecil",
        "highlight": true
      },
      {
        "text": "dulu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1464,
    "endFrame": 1481,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "kali",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1481,
    "endFrame": 1510,
    "tokens": [
      {
        "text": "berdiri",
        "highlight": false
      },
      {
        "text": "menyandar",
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
    "startFrame": 1510,
    "endFrame": 1540,
    "tokens": [
      {
        "text": "kusen",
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
    "startFrame": 1540,
    "endFrame": 1574,
    "tokens": [
      {
        "text": "ruangan",
        "highlight": false
      },
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "terasa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1574,
    "endFrame": 1622,
    "tokens": [
      {
        "text": "luas",
        "highlight": true
      },
      {
        "text": "sekali...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1622,
    "endFrame": 1649,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "bahu",
        "highlight": true
      },
      {
        "text": "Bapak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1649,
    "endFrame": 1690,
    "tokens": [
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "terasa",
        "highlight": false
      },
      {
        "text": "setinggi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1690,
    "endFrame": 1730,
    "tokens": [
      {
        "text": "langit",
        "highlight": true
      },
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "kali",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1730,
    "endFrame": 1778,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "menandai",
        "highlight": false
      },
      {
        "text": "kepalaku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1778,
    "endFrame": 1834,
    "tokens": [
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "tertawa",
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
    "startFrame": 1841,
    "endFrame": 1861,
    "tokens": [
      {
        "text": "Lalu",
        "highlight": false
      },
      {
        "text": "suara",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1861,
    "endFrame": 1902,
    "tokens": [
      {
        "text": "langkah",
        "highlight": true
      },
      {
        "text": "pelan",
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
    "startFrame": 1902,
    "endFrame": 1940,
    "tokens": [
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "belakang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1940,
    "endFrame": 1981,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": true
      },
      {
        "text": "datang",
        "highlight": false
      },
      {
        "text": "membawakan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1981,
    "endFrame": 2006,
    "tokens": [
      {
        "text": "dua",
        "highlight": false
      },
      {
        "text": "cangkir",
        "highlight": true
      },
      {
        "text": "teh",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2006,
    "endFrame": 2031,
    "tokens": [
      {
        "text": "hangat",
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
    "startFrame": 2031,
    "endFrame": 2092,
    "tokens": [
      {
        "text": "tersenyum",
        "highlight": false
      },
      {
        "text": "menyambutku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2092,
    "endFrame": 2126,
    "tokens": [
      {
        "text": "Sudah",
        "highlight": false
      },
      {
        "text": "sampai,",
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
    "startFrame": 2131,
    "endFrame": 2160,
    "tokens": [
      {
        "text": "Sini",
        "highlight": false
      },
      {
        "text": "duduk...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2160,
    "endFrame": 2189,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": true
      },
      {
        "text": "baru",
        "highlight": false
      },
      {
        "text": "saja",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2189,
    "endFrame": 2225,
    "tokens": [
      {
        "text": "bikin",
        "highlight": false
      },
      {
        "text": "teh",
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
    "startFrame": 2235,
    "endFrame": 2256,
    "tokens": [
      {
        "text": "Saat",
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
    "startFrame": 2256,
    "endFrame": 2288,
    "tokens": [
      {
        "text": "berdiri",
        "highlight": false
      },
      {
        "text": "sejajar",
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
    "startFrame": 2288,
    "endFrame": 2331,
    "tokens": [
      {
        "text": "sebelah",
        "highlight": false
      },
      {
        "text": "beliau...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2331,
    "endFrame": 2388,
    "tokens": [
      {
        "text": "dadaku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "sesak.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2388,
    "endFrame": 2422,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "bukan",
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
    "startFrame": 2422,
    "endFrame": 2465,
    "tokens": [
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "mengecil.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2465,
    "endFrame": 2496,
    "tokens": [
      {
        "text": "Akulah",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "tumbuh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2496,
    "endFrame": 2522,
    "tokens": [
      {
        "text": "makin",
        "highlight": false
      },
      {
        "text": "tinggi",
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
    "startFrame": 2522,
    "endFrame": 2564,
    "tokens": [
      {
        "text": "lama",
        "highlight": false
      },
      {
        "text": "pergi...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2564,
    "endFrame": 2598,
    "tokens": [
      {
        "text": "sementara",
        "highlight": false
      },
      {
        "text": "Bapak",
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
    "startFrame": 2598,
    "endFrame": 2647,
    "tokens": [
      {
        "text": "dulu",
        "highlight": false
      },
      {
        "text": "begitu",
        "highlight": false
      },
      {
        "text": "gagah,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2647,
    "endFrame": 2697,
    "tokens": [
      {
        "text": "pelan-pelan",
        "highlight": false
      },
      {
        "text": "menua",
        "highlight": true
      },
      {
        "text": "hingga",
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
        "text": "kepalanya",
        "highlight": false
      },
      {
        "text": "kini",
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
    "startFrame": 2727,
    "endFrame": 2778,
    "tokens": [
      {
        "text": "lagi",
        "highlight": false
      },
      {
        "text": "setinggi",
        "highlight": false
      },
      {
        "text": "bahuku.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2778,
    "endFrame": 2815,
    "tokens": [
      {
        "text": "Pulanglah",
        "highlight": true
      },
      {
        "text": "selagi",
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
    "startFrame": 2815,
    "endFrame": 2842,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "punya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2842,
    "endFrame": 2897,
    "tokens": [
      {
        "text": "suara",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "menunggumu.",
        "highlight": true
      }
    ]
  }
],
};
