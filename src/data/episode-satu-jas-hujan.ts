import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 12 (Sinematik V4 Dynamic Motion): "SATU JAS HUJAN DI MOTOR"
 * - 3 Set 3D Hidup: Teduhan Ruko Hujan Deras -> Motor Bebek Melaju Menembus Hujan -> Teras Rumah Lampu Kuning Hangat
 * - 100% Tanpa Adegan HP, Subtitle Frasa Pendek V4, Kontras Dingin Hujan vs Hangat Teras
 */
export const EPISODE_SATU_JAS_HUJAN: EpisodeConfig = {
  id: 'SatuJasHujan',
  title: {
    line1: 'SATU JAS HUJAN',
    line2: 'Di Jok Motor Bapak',
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/satu-jas-hujan/vo.mp3',
  bgmSrc: 'assets/satu-jas-hujan/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat air hujan menetes deras dari jaket tipis Bapak sampai selesai kalimat penghiburan Bapak
  bgmSilenceRange: [1468, 2312],
  blackHoldFrames: 18,
  shots: [
    // === BABAK 1: TEDUHAN RUKO PINGGIR JALAN SAAT HUJAN DERAS ===
    {
      // Global 0..443 (443f) — Motor menepi di depan ruko tutup, jok dibuka cuma ada satu jas hujan biru
      id: 's01-ruko-hujan-jok-dibuka',
      durationInFrames: 443,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'rukoHujanSoreV4',
        lighting: 'v4RainySlateAfternoon',
        ep12SeatOpen: true,
        ep12ShowBagasiRaincoat: true,
        camFrom: [0.32, 1.48, 3.88],
        camTo: [-0.08, 1.34, 3.22],
        camArcX: 0.16,
        lookFrom: [-0.08, 0.88, -0.58],
        lookTo: [-0.15, 0.82, -0.68],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-buka-jok',
            role: 'bapakJaketTipis',
            position: [-0.12, 0, -0.92],
            rotationY: -0.45,
            scale: 1.0,
            posture: 'stand',
            action: 'standCountWallet',
            mood: 'thoughtful',
            headPitch: 0.12,
            wearHelmet: true,
            blinkOffset: 16,
          },
          {
            id: 'anak-seragam-berteduh',
            role: 'anakSeragamSD',
            position: [0.52, 0, -0.82],
            rotationY: -0.65,
            scale: 0.74,
            posture: 'stand',
            action: 'idle',
            mood: 'neutral',
            wearBackpack: true,
            blinkOffset: 48,
          },
        ],
      },
    },
    {
      // Global 443..606 (163f) — Bapak memakaikan satu-satunya jas hujan biru rapat-rapat ke badan anaknya
      id: 's02-bapak-pakaikan-jas-hujan',
      durationInFrames: 163,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'rukoHujanSoreV4',
        lighting: 'v4RainySlateAfternoon',
        ep12SeatOpen: false,
        ep12ShowBagasiRaincoat: false,
        camFrom: [0.22, 1.34, 3.12],
        camTo: [0.16, 1.28, 2.86],
        camArcX: -0.08,
        lookFrom: [0.16, 0.88, -0.78],
        lookTo: [0.18, 0.88, -0.78],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-rapikan-jas-hujan',
            role: 'bapakJaketTipis',
            position: [-0.14, 0, -0.78],
            rotationY: 0.88,
            scale: 1.0,
            posture: 'stand',
            action: 'standDrapeRaincoat',
            mood: 'warmSmile',
            headPitch: 0.14,
            wearHelmet: true,
            blinkOffset: 22,
          },
          {
            id: 'anak-pakai-jas-hujan-biru',
            role: 'anakJasHujanBiru',
            position: [0.46, 0, -0.76],
            rotationY: -0.78,
            scale: 0.74,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            wearBackpack: true,
            blinkOffset: 55,
          },
        ],
      },
    },
    {
      // Global 606..845 (239f) — Dialog Bapak hangat ("Pakai yang rapat ya, Nak... Bapak mah jaketnya tebal, nggak tembus air kok.")
      id: 's03-dialog-bapak-jaket-tebal',
      durationInFrames: 239,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'rukoHujanSoreV4',
        lighting: 'v4RainySlateAfternoon',
        ep12SeatOpen: false,
        camFrom: [0.26, 1.28, 2.88],
        camTo: [0.08, 1.25, 2.68],
        camArcX: 0.1,
        lookFrom: [0.12, 0.9, -0.78],
        lookTo: [0.06, 0.92, -0.78],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-bicara-ruko',
            role: 'bapakJaketTipis',
            position: [-0.14, 0, -0.78],
            rotationY: 0.78,
            scale: 1.0,
            posture: 'stand',
            action: 'standDrapeRaincoat',
            mood: 'warmSmile',
            headYaw: -0.08,
            wearHelmet: true,
            speakingWindows: [
              [0, 128],
              [128, 226],
            ],
            blinkOffset: 18,
          },
          {
            id: 'anak-dengar-ruko',
            role: 'anakJasHujanBiru',
            position: [0.46, 0, -0.76],
            rotationY: -0.78,
            scale: 0.74,
            posture: 'stand',
            action: 'idle',
            mood: 'happy',
            headPitch: -0.08,
            wearBackpack: true,
            blinkOffset: 60,
          },
        ],
      },
    },

    // === BABAK 2: MOTOR MELAJU MENEMBUS HUJAN DERAS DI JALAN SORE ===
    {
      // Global 833..1055 (222f, dissolve 12f dari 845) — Wide Tracking Shot Motor Melaju Membelah Hujan dengan Lampu Kuning
      id: 's04-motor-melaju-hujan-wide',
      durationInFrames: 222,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanHujanMotorMelajuV4',
        lighting: 'v4RainyRoadHeadlight',
        camFrom: [0.55, 1.34, 3.38],
        camTo: [-0.15, 1.28, 3.05],
        camArcZ: 0.14,
        lookFrom: [0.05, 0.82, 0.0],
        lookTo: [-0.08, 0.84, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-setir-motor-1',
            role: 'bapakJaketTipis',
            position: [-0.04, 0, 0],
            rotationY: 1.5708,
            scale: 1.0,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            mood: 'thoughtful',
            wearHelmet: true,
            blinkOffset: 12,
          },
          {
            id: 'anak-bonceng-kering-1',
            role: 'anakJasHujanBiru',
            position: [-0.38, 0, 0],
            rotationY: 1.5708,
            scale: 0.74,
            posture: 'rideMoped',
            action: 'rideMopedPassenger',
            mood: 'warmSmile',
            headPitch: 0.08,
            blinkOffset: 46,
          },
        ],
      },
    },
    {
      // Global 1055..1222 (167f) — Closer Rear-3/4 Tracking: Anak berlindung hangat di balik punggung lebar Bapak
      id: 's05-anak-di-balik-punggung-bapak',
      durationInFrames: 167,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanHujanMotorMelajuV4',
        lighting: 'v4RainyRoadHeadlight',
        camFrom: [-1.38, 1.26, 2.38],
        camTo: [-1.05, 1.22, 2.12],
        camArcY: 0.06,
        lookFrom: [-0.16, 0.9, 0.0],
        lookTo: [-0.12, 0.92, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-setir-motor-2',
            role: 'bapakJaketTipis',
            position: [-0.04, 0, 0],
            rotationY: 1.5708,
            scale: 1.0,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            mood: 'warmSmile',
            wearHelmet: true,
            blinkOffset: 24,
          },
          {
            id: 'anak-bonceng-kering-2',
            role: 'anakJasHujanBiru',
            position: [-0.38, 0, 0],
            rotationY: 1.5708,
            scale: 0.74,
            posture: 'rideMoped',
            action: 'rideMopedPassenger',
            mood: 'happy',
            headYaw: -0.18,
            blinkOffset: 58,
          },
        ],
      },
    },

    // === BABAK 3: TERAS RUMAH LAMPU KUNING HANGAT — TWIST & EMOTIONAL SILENCE DROP ===
    {
      // Global 1210..1468 (258f, dissolve 12f dari 1222) — Sampai di teras rumah, seragam anak kering sama sekali
      id: 's06-sampai-teras-seragam-kering',
      durationInFrames: 258,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHangatHujanV4',
        lighting: 'v4WarmPorchSanctuary',
        ep12PuddleStartFrame: 80,
        camFrom: [0.18, 1.46, 3.68],
        camTo: [0.06, 1.38, 3.32],
        camArcX: 0.12,
        lookFrom: [0.04, 0.9, -0.35],
        lookTo: [0.0, 0.88, -0.25],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-mulai-menetes',
            role: 'bapakBasahKuyup',
            position: [-0.42, 0, -0.12],
            rotationY: 0.55,
            scale: 1.0,
            posture: 'stand',
            action: 'idle',
            drippingWet: true,
            mood: 'warmSmile',
            blinkOffset: 15,
          },
          {
            id: 'anak-seragam-kering-utuh',
            role: 'anakSeragamSD',
            position: [0.46, 0, -0.12],
            rotationY: -0.58,
            scale: 0.74,
            posture: 'stand',
            action: 'idle',
            wearBackpack: true,
            mood: 'happy',
            blinkOffset: 50,
          },
        ],
      },
    },
    {
      // Global 1468..1952 (484f) — SILENCE DROP: Air menetes deras dari jaket tipis Bapak ke keramik & kedua tangan Bapak gemetar dingin!
      id: 's07-silence-drop-jaket-basah-tangan-gemetar',
      durationInFrames: 484,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHangatHujanV4',
        lighting: 'v4WarmPorchSanctuary',
        ep12PuddleStartFrame: -60,
        camFrom: [0.06, 1.32, 3.18],
        camTo: [-0.14, 1.16, 2.48],
        camArcX: -0.1,
        lookFrom: [-0.12, 0.78, -0.15],
        lookTo: [-0.26, 0.76, -0.12],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-basah-menggigil',
            role: 'bapakBasahKuyup',
            position: [-0.42, 0, -0.12],
            rotationY: 0.52,
            scale: 1.0,
            posture: 'stand',
            action: 'standShiverWet',
            drippingWet: true,
            mood: 'thoughtful',
            headPitch: 0.12,
            blinkOffset: 20,
          },
          {
            id: 'anak-sadar-bapak-basah',
            role: 'anakSeragamSD',
            position: [0.46, 0, -0.12],
            rotationY: -0.78,
            scale: 0.74,
            posture: 'stand',
            action: 'idle',
            wearBackpack: true,
            mood: 'surprised',
            moodAfter: { atLocalFrame: 120, mood: 'moved' },
            headYaw: 0.1,
            blinkOffset: 54,
          },
        ],
      },
    },
    {
      // Global 1952..2312 (360f) — Bapak cepat-cepat menyembunyikan tangannya yang menggigil lalu tersenyum berbicara lembut
      id: 's08-bapak-sembunyikan-tangan-tersenyum',
      durationInFrames: 360,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHangatHujanV4',
        lighting: 'v4WarmPorchSanctuary',
        ep12PuddleStartFrame: -200,
        camFrom: [-0.1, 1.22, 2.68],
        camTo: [-0.04, 1.24, 2.86],
        lookFrom: [-0.16, 0.88, -0.14],
        lookTo: [-0.08, 0.88, -0.14],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-sembunyi-tangan-bicara',
            role: 'bapakBasahKuyup',
            position: [-0.42, 0, -0.12],
            rotationY: 0.62,
            scale: 1.0,
            posture: 'stand',
            action: 'standHideShiverHands',
            actionFrames: [65, 148],
            drippingWet: true,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 150, mood: 'warmSmile' },
            speakingWindows: [
              [217, 284],
              [284, 349],
            ],
            blinkOffset: 28,
          },
          {
            id: 'anak-terharu-dengar-bapak',
            role: 'anakSeragamSD',
            position: [0.44, 0, -0.12],
            rotationY: -0.78,
            scale: 0.74,
            posture: 'stand',
            action: 'idle',
            wearBackpack: true,
            mood: 'moved',
            teary: true,
            blinkOffset: 62,
          },
        ],
      },
    },
    {
      // Global 2312..2680 (368f) — Penutup Emosional: Anak melangkah mendekat ke sisi Bapak di bawah lampu teras hangat
      id: 's09-penutup-punggung-bapak-jadi-payung',
      durationInFrames: 368,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHangatHujanV4',
        lighting: 'v4WarmPorchSanctuary',
        ep12PuddleStartFrame: -300,
        camFrom: [0.0, 1.28, 2.96],
        camTo: [0.04, 1.44, 3.82],
        camArcX: 0.14,
        lookFrom: [-0.08, 0.88, -0.16],
        lookTo: [-0.04, 0.92, -0.25],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-akhir-hangat',
            role: 'bapakBasahKuyup',
            position: [-0.36, 0, -0.12],
            rotationY: 0.45,
            scale: 1.0,
            posture: 'stand',
            action: 'standHideShiverHands',
            actionFrames: [0, 10],
            drippingWet: true,
            mood: 'warmSmile',
            headPitch: 0.08,
            blinkOffset: 16,
          },
          {
            id: 'anak-melangkah-dekat-bapak',
            role: 'anakSeragamSD',
            walkFrom: [0.44, 0, -0.12],
            position: [0.06, 0, -0.08],
            walkRotationYFrom: -0.78,
            rotationY: -0.52,
            scale: 0.74,
            posture: 'stand',
            action: 'walk',
            walkFrames: [14, 102],
            wearBackpack: true,
            mood: 'moved',
            teary: true,
            headPitch: -0.08,
            blinkOffset: 49,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-hujan-ruko-1',
      src: 'assets/satu-jas-hujan/sfx/heavy_rain_ruko.mp3',
      startFrame: 0,
      durationInFrames: 420,
      volume: 0.44,
    },
    {
      id: 'sfx-hujan-ruko-2',
      src: 'assets/satu-jas-hujan/sfx/heavy_rain_ruko.mp3',
      startFrame: 420,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-pakaikan-jas-hujan',
      src: 'assets/satu-jas-hujan/sfx/raincoat_plastic_rustle.mp3',
      startFrame: 465,
      durationInFrames: 66,
      volume: 0.68,
    },
    {
      id: 'sfx-motor-jalan-hujan',
      src: 'assets/satu-jas-hujan/sfx/motorbike_steady_rain_ride.mp3',
      startFrame: 838,
      durationInFrames: 382,
      volume: 0.46,
    },
    {
      id: 'sfx-motor-berhenti-teras',
      src: 'assets/satu-jas-hujan/sfx/moped_engine_stop.mp3',
      startFrame: 1212,
      durationInFrames: 66,
      volume: 0.56,
    },
    {
      id: 'sfx-hujan-talang-teras-1',
      src: 'assets/satu-jas-hujan/sfx/porch_soft_rain_eaves.mp3',
      startFrame: 1235,
      durationInFrames: 420,
      volume: 0.32,
    },
    {
      id: 'sfx-tetesan-jaket-basah-1',
      src: 'assets/satu-jas-hujan/sfx/wet_jacket_water_drip.mp3',
      startFrame: 1555,
      durationInFrames: 96,
      volume: 0.85,
    },
    {
      id: 'sfx-hujan-talang-teras-2',
      src: 'assets/satu-jas-hujan/sfx/porch_soft_rain_eaves.mp3',
      startFrame: 1655,
      durationInFrames: 420,
      volume: 0.32,
    },
    {
      id: 'sfx-tetesan-jaket-basah-2',
      src: 'assets/satu-jas-hujan/sfx/wet_jacket_water_drip.mp3',
      startFrame: 1810,
      durationInFrames: 96,
      volume: 0.8,
    },
    {
      id: 'sfx-hujan-talang-teras-3',
      src: 'assets/satu-jas-hujan/sfx/porch_soft_rain_eaves.mp3',
      startFrame: 2075,
      durationInFrames: 420,
      volume: 0.28,
    },
  ],
  words: [
  {
    "text": "WAKTU",
    "startFrame": 3,
    "endFrame": 14
  },
  {
    "text": "SEKOLAH",
    "startFrame": 14,
    "endFrame": 23
  },
  {
    "text": "DULU",
    "startFrame": 23,
    "endFrame": 49
  },
  {
    "text": "SORE",
    "startFrame": 49,
    "endFrame": 59
  },
  {
    "text": "ITU",
    "startFrame": 59,
    "endFrame": 64
  },
  {
    "text": "HUJAN",
    "startFrame": 64,
    "endFrame": 77,
    "highlight": true
  },
  {
    "text": "TIBA-TIBA",
    "startFrame": 77,
    "endFrame": 92
  },
  {
    "text": "TURUN",
    "startFrame": 92,
    "endFrame": 101
  },
  {
    "text": "DERAS",
    "startFrame": 101,
    "endFrame": 119,
    "highlight": true
  },
  {
    "text": "BANGET",
    "startFrame": 119,
    "endFrame": 127
  },
  {
    "text": "DI",
    "startFrame": 127,
    "endFrame": 130
  },
  {
    "text": "TENGAH",
    "startFrame": 130,
    "endFrame": 137
  },
  {
    "text": "JALAN",
    "startFrame": 137,
    "endFrame": 166
  },
  {
    "text": "BAPAK",
    "startFrame": 166,
    "endFrame": 176
  },
  {
    "text": "BURU-BURU",
    "startFrame": 176,
    "endFrame": 193
  },
  {
    "text": "MENEPIKAN",
    "startFrame": 193,
    "endFrame": 208
  },
  {
    "text": "MOTOR",
    "startFrame": 208,
    "endFrame": 214
  },
  {
    "text": "TUANYA",
    "startFrame": 214,
    "endFrame": 230
  },
  {
    "text": "KE",
    "startFrame": 230,
    "endFrame": 233
  },
  {
    "text": "DEPAN",
    "startFrame": 233,
    "endFrame": 243
  },
  {
    "text": "RUKO",
    "startFrame": 243,
    "endFrame": 253
  },
  {
    "text": "YANG",
    "startFrame": 253,
    "endFrame": 256
  },
  {
    "text": "SUDAH",
    "startFrame": 256,
    "endFrame": 265
  },
  {
    "text": "TUTUP",
    "startFrame": 265,
    "endFrame": 293
  },
  {
    "text": "WAKTU",
    "startFrame": 293,
    "endFrame": 303
  },
  {
    "text": "JOK",
    "startFrame": 303,
    "endFrame": 311
  },
  {
    "text": "MOTOR",
    "startFrame": 311,
    "endFrame": 316
  },
  {
    "text": "DIBUKA",
    "startFrame": 316,
    "endFrame": 345
  },
  {
    "text": "TERNYATA",
    "startFrame": 345,
    "endFrame": 365
  },
  {
    "text": "DI",
    "startFrame": 365,
    "endFrame": 369
  },
  {
    "text": "DALAM",
    "startFrame": 369,
    "endFrame": 380
  },
  {
    "text": "CUMA",
    "startFrame": 380,
    "endFrame": 387
  },
  {
    "text": "ADA",
    "startFrame": 387,
    "endFrame": 394
  },
  {
    "text": "SATU",
    "startFrame": 394,
    "endFrame": 406,
    "highlight": true
  },
  {
    "text": "JAS",
    "startFrame": 406,
    "endFrame": 413,
    "highlight": true
  },
  {
    "text": "HUJAN",
    "startFrame": 413,
    "endFrame": 443,
    "highlight": true
  },
  {
    "text": "TANPA",
    "startFrame": 443,
    "endFrame": 451
  },
  {
    "text": "PIKIR",
    "startFrame": 451,
    "endFrame": 463
  },
  {
    "text": "PANJANG",
    "startFrame": 463,
    "endFrame": 485
  },
  {
    "text": "BAPAK",
    "startFrame": 485,
    "endFrame": 497
  },
  {
    "text": "LANGSUNG",
    "startFrame": 497,
    "endFrame": 512
  },
  {
    "text": "MEMAKAIKAN",
    "startFrame": 512,
    "endFrame": 529
  },
  {
    "text": "JAS",
    "startFrame": 529,
    "endFrame": 532,
    "highlight": true
  },
  {
    "text": "HUJAN",
    "startFrame": 532,
    "endFrame": 541,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 541,
    "endFrame": 550
  },
  {
    "text": "RAPAT-RAPAT",
    "startFrame": 550,
    "endFrame": 572
  },
  {
    "text": "KE",
    "startFrame": 572,
    "endFrame": 574
  },
  {
    "text": "BADANKU",
    "startFrame": 574,
    "endFrame": 606
  },
  {
    "text": "PAKAI",
    "startFrame": 606,
    "endFrame": 618
  },
  {
    "text": "YANG",
    "startFrame": 618,
    "endFrame": 624
  },
  {
    "text": "RAPAT",
    "startFrame": 624,
    "endFrame": 634
  },
  {
    "text": "YA",
    "startFrame": 634,
    "endFrame": 639
  },
  {
    "text": "NAK",
    "startFrame": 639,
    "endFrame": 657
  },
  {
    "text": "BIAR",
    "startFrame": 657,
    "endFrame": 664
  },
  {
    "text": "SERAGAM",
    "startFrame": 664,
    "endFrame": 677
  },
  {
    "text": "SAMA",
    "startFrame": 677,
    "endFrame": 684
  },
  {
    "text": "BUKUMU",
    "startFrame": 684,
    "endFrame": 696
  },
  {
    "text": "NGGAK",
    "startFrame": 696,
    "endFrame": 705
  },
  {
    "text": "BASAH",
    "startFrame": 705,
    "endFrame": 734,
    "highlight": true
  },
  {
    "text": "BAPAK",
    "startFrame": 734,
    "endFrame": 746
  },
  {
    "text": "MAH",
    "startFrame": 746,
    "endFrame": 752
  },
  {
    "text": "JAKETNYA",
    "startFrame": 752,
    "endFrame": 766
  },
  {
    "text": "TEBAL",
    "startFrame": 766,
    "endFrame": 792,
    "highlight": true
  },
  {
    "text": "NGGAK",
    "startFrame": 792,
    "endFrame": 798
  },
  {
    "text": "TEMBUS",
    "startFrame": 798,
    "endFrame": 808,
    "highlight": true
  },
  {
    "text": "AIR",
    "startFrame": 808,
    "endFrame": 818
  },
  {
    "text": "KOK",
    "startFrame": 818,
    "endFrame": 832
  },
  {
    "text": "SEPANJANG",
    "startFrame": 845,
    "endFrame": 864
  },
  {
    "text": "JALAN",
    "startFrame": 864,
    "endFrame": 876
  },
  {
    "text": "MENEMBUS",
    "startFrame": 876,
    "endFrame": 887
  },
  {
    "text": "HUJAN",
    "startFrame": 887,
    "endFrame": 897,
    "highlight": true
  },
  {
    "text": "DERAS",
    "startFrame": 897,
    "endFrame": 912,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 912,
    "endFrame": 917
  },
  {
    "text": "ANGIN",
    "startFrame": 917,
    "endFrame": 924
  },
  {
    "text": "DINGIN",
    "startFrame": 924,
    "endFrame": 955
  },
  {
    "text": "AKU",
    "startFrame": 955,
    "endFrame": 964
  },
  {
    "text": "DUDUK",
    "startFrame": 964,
    "endFrame": 975
  },
  {
    "text": "TENANG",
    "startFrame": 975,
    "endFrame": 986
  },
  {
    "text": "BERSEMBUNYI",
    "startFrame": 986,
    "endFrame": 1005
  },
  {
    "text": "DI",
    "startFrame": 1005,
    "endFrame": 1010
  },
  {
    "text": "BALIK",
    "startFrame": 1010,
    "endFrame": 1017
  },
  {
    "text": "PUNGGUNG",
    "startFrame": 1017,
    "endFrame": 1027,
    "highlight": true
  },
  {
    "text": "BAPAK",
    "startFrame": 1027,
    "endFrame": 1039
  },
  {
    "text": "YANG",
    "startFrame": 1039,
    "endFrame": 1047
  },
  {
    "text": "LEBAR",
    "startFrame": 1047,
    "endFrame": 1083
  },
  {
    "text": "PERCAYA",
    "startFrame": 1083,
    "endFrame": 1095
  },
  {
    "text": "PENUH",
    "startFrame": 1095,
    "endFrame": 1113
  },
  {
    "text": "KALAU",
    "startFrame": 1113,
    "endFrame": 1121
  },
  {
    "text": "JAKET",
    "startFrame": 1121,
    "endFrame": 1131
  },
  {
    "text": "LAMA",
    "startFrame": 1131,
    "endFrame": 1137
  },
  {
    "text": "BAPAK",
    "startFrame": 1137,
    "endFrame": 1154
  },
  {
    "text": "MEMANG",
    "startFrame": 1154,
    "endFrame": 1170
  },
  {
    "text": "BENERAN",
    "startFrame": 1170,
    "endFrame": 1181
  },
  {
    "text": "TAHAN",
    "startFrame": 1181,
    "endFrame": 1190,
    "highlight": true
  },
  {
    "text": "AIR",
    "startFrame": 1190,
    "endFrame": 1209
  },
  {
    "text": "SAMPAI",
    "startFrame": 1223,
    "endFrame": 1244
  },
  {
    "text": "AKHIRNYA",
    "startFrame": 1244,
    "endFrame": 1264
  },
  {
    "text": "MOTOR",
    "startFrame": 1264,
    "endFrame": 1276
  },
  {
    "text": "BERHENTI",
    "startFrame": 1276,
    "endFrame": 1291
  },
  {
    "text": "DI",
    "startFrame": 1291,
    "endFrame": 1295
  },
  {
    "text": "TERAS",
    "startFrame": 1295,
    "endFrame": 1306
  },
  {
    "text": "RUMAH",
    "startFrame": 1306,
    "endFrame": 1331
  },
  {
    "text": "BEGITU",
    "startFrame": 1331,
    "endFrame": 1343
  },
  {
    "text": "JAS",
    "startFrame": 1343,
    "endFrame": 1352,
    "highlight": true
  },
  {
    "text": "HUJANKU",
    "startFrame": 1352,
    "endFrame": 1365
  },
  {
    "text": "DILEPAS",
    "startFrame": 1365,
    "endFrame": 1391
  },
  {
    "text": "BAJU",
    "startFrame": 1391,
    "endFrame": 1401
  },
  {
    "text": "SERAGAMKU",
    "startFrame": 1401,
    "endFrame": 1418
  },
  {
    "text": "KERING",
    "startFrame": 1418,
    "endFrame": 1431,
    "highlight": true
  },
  {
    "text": "SAMA",
    "startFrame": 1431,
    "endFrame": 1439
  },
  {
    "text": "SEKALI",
    "startFrame": 1439,
    "endFrame": 1459
  },
  {
    "text": "TAPI",
    "startFrame": 1476,
    "endFrame": 1489
  },
  {
    "text": "WAKTU",
    "startFrame": 1489,
    "endFrame": 1496
  },
  {
    "text": "BAPAK",
    "startFrame": 1496,
    "endFrame": 1508
  },
  {
    "text": "BERDIRI",
    "startFrame": 1508,
    "endFrame": 1520
  },
  {
    "text": "DI",
    "startFrame": 1520,
    "endFrame": 1524
  },
  {
    "text": "DEKAT",
    "startFrame": 1524,
    "endFrame": 1531
  },
  {
    "text": "PINTU",
    "startFrame": 1531,
    "endFrame": 1567
  },
  {
    "text": "AIR",
    "startFrame": 1567,
    "endFrame": 1573
  },
  {
    "text": "HUJAN",
    "startFrame": 1573,
    "endFrame": 1586,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1586,
    "endFrame": 1603
  },
  {
    "text": "MENETES",
    "startFrame": 1603,
    "endFrame": 1615,
    "highlight": true
  },
  {
    "text": "DERAS",
    "startFrame": 1615,
    "endFrame": 1628,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 1628,
    "endFrame": 1636
  },
  {
    "text": "UJUNG",
    "startFrame": 1636,
    "endFrame": 1644
  },
  {
    "text": "JAKET",
    "startFrame": 1644,
    "endFrame": 1654
  },
  {
    "text": "TIPISNYA",
    "startFrame": 1654,
    "endFrame": 1677
  },
  {
    "text": "MEMBASAHI",
    "startFrame": 1677,
    "endFrame": 1699
  },
  {
    "text": "LANTAI",
    "startFrame": 1699,
    "endFrame": 1710
  },
  {
    "text": "TERAS",
    "startFrame": 1710,
    "endFrame": 1740
  },
  {
    "text": "KEDUA",
    "startFrame": 1740,
    "endFrame": 1749
  },
  {
    "text": "TANGAN",
    "startFrame": 1749,
    "endFrame": 1758
  },
  {
    "text": "BAPAK",
    "startFrame": 1758,
    "endFrame": 1773
  },
  {
    "text": "TAMPAK",
    "startFrame": 1773,
    "endFrame": 1785
  },
  {
    "text": "GEMETAR",
    "startFrame": 1785,
    "endFrame": 1804,
    "highlight": true
  },
  {
    "text": "MENAHAN",
    "startFrame": 1804,
    "endFrame": 1816
  },
  {
    "text": "DINGIN",
    "startFrame": 1816,
    "endFrame": 1840
  },
  {
    "text": "DAN",
    "startFrame": 1840,
    "endFrame": 1845
  },
  {
    "text": "KEMEJA",
    "startFrame": 1845,
    "endFrame": 1857
  },
  {
    "text": "DALAMNYA",
    "startFrame": 1857,
    "endFrame": 1879
  },
  {
    "text": "BASAH",
    "startFrame": 1879,
    "endFrame": 1893,
    "highlight": true
  },
  {
    "text": "KUYUP",
    "startFrame": 1893,
    "endFrame": 1908,
    "highlight": true
  },
  {
    "text": "MENEMPEL",
    "startFrame": 1908,
    "endFrame": 1918
  },
  {
    "text": "DI",
    "startFrame": 1918,
    "endFrame": 1922
  },
  {
    "text": "BADAN",
    "startFrame": 1922,
    "endFrame": 1934
  },
  {
    "text": "BEGITU",
    "startFrame": 1960,
    "endFrame": 1971
  },
  {
    "text": "SADAR",
    "startFrame": 1971,
    "endFrame": 1982
  },
  {
    "text": "AKU",
    "startFrame": 1982,
    "endFrame": 1987
  },
  {
    "text": "MEMPERHATIKANNYA",
    "startFrame": 1987,
    "endFrame": 2028
  },
  {
    "text": "BAPAK",
    "startFrame": 2028,
    "endFrame": 2037
  },
  {
    "text": "CEPAT-CEPAT",
    "startFrame": 2037,
    "endFrame": 2056
  },
  {
    "text": "MENYEMBUNYIKAN",
    "startFrame": 2056,
    "endFrame": 2076
  },
  {
    "text": "TANGANNYA",
    "startFrame": 2076,
    "endFrame": 2089
  },
  {
    "text": "YANG",
    "startFrame": 2089,
    "endFrame": 2092
  },
  {
    "text": "MENGGIGIL",
    "startFrame": 2092,
    "endFrame": 2124,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 2124,
    "endFrame": 2131
  },
  {
    "text": "TERSENYUM",
    "startFrame": 2131,
    "endFrame": 2155
  },
  {
    "text": "CEPAT",
    "startFrame": 2169,
    "endFrame": 2180
  },
  {
    "text": "MASUK",
    "startFrame": 2180,
    "endFrame": 2187
  },
  {
    "text": "GANTI",
    "startFrame": 2187,
    "endFrame": 2194
  },
  {
    "text": "BAJU",
    "startFrame": 2194,
    "endFrame": 2204
  },
  {
    "text": "GIH",
    "startFrame": 2204,
    "endFrame": 2211
  },
  {
    "text": "NAK",
    "startFrame": 2211,
    "endFrame": 2236
  },
  {
    "text": "BAPAK",
    "startFrame": 2236,
    "endFrame": 2243
  },
  {
    "text": "CUMA",
    "startFrame": 2243,
    "endFrame": 2251
  },
  {
    "text": "KENA",
    "startFrame": 2251,
    "endFrame": 2258
  },
  {
    "text": "CIPRATAN",
    "startFrame": 2258,
    "endFrame": 2270
  },
  {
    "text": "DIKIT",
    "startFrame": 2270,
    "endFrame": 2288
  },
  {
    "text": "KOK",
    "startFrame": 2288,
    "endFrame": 2301
  },
  {
    "text": "SORE",
    "startFrame": 2318,
    "endFrame": 2337
  },
  {
    "text": "ITU",
    "startFrame": 2337,
    "endFrame": 2354
  },
  {
    "text": "AKU",
    "startFrame": 2354,
    "endFrame": 2364
  },
  {
    "text": "BARU",
    "startFrame": 2364,
    "endFrame": 2376
  },
  {
    "text": "MENGERTI",
    "startFrame": 2376,
    "endFrame": 2407
  },
  {
    "text": "JAKET",
    "startFrame": 2407,
    "endFrame": 2418
  },
  {
    "text": "BAPAK",
    "startFrame": 2418,
    "endFrame": 2427
  },
  {
    "text": "NGGAK",
    "startFrame": 2427,
    "endFrame": 2433
  },
  {
    "text": "PERNAH",
    "startFrame": 2433,
    "endFrame": 2443
  },
  {
    "text": "TAHAN",
    "startFrame": 2443,
    "endFrame": 2455,
    "highlight": true
  },
  {
    "text": "AIR",
    "startFrame": 2455,
    "endFrame": 2477
  },
  {
    "text": "PUNGGUNG",
    "startFrame": 2477,
    "endFrame": 2486,
    "highlight": true
  },
  {
    "text": "BAPAKLAH",
    "startFrame": 2486,
    "endFrame": 2505
  },
  {
    "text": "YANG",
    "startFrame": 2505,
    "endFrame": 2510
  },
  {
    "text": "SELAMA",
    "startFrame": 2510,
    "endFrame": 2520
  },
  {
    "text": "INI",
    "startFrame": 2520,
    "endFrame": 2524
  },
  {
    "text": "JADI",
    "startFrame": 2524,
    "endFrame": 2532
  },
  {
    "text": "PAYUNG",
    "startFrame": 2532,
    "endFrame": 2564,
    "highlight": true
  },
  {
    "text": "SUPAYA",
    "startFrame": 2564,
    "endFrame": 2576
  },
  {
    "text": "AKU",
    "startFrame": 2576,
    "endFrame": 2582
  },
  {
    "text": "SAMPAI",
    "startFrame": 2582,
    "endFrame": 2593
  },
  {
    "text": "DI",
    "startFrame": 2593,
    "endFrame": 2597
  },
  {
    "text": "RUMAH",
    "startFrame": 2597,
    "endFrame": 2616
  },
  {
    "text": "TETAP",
    "startFrame": 2616,
    "endFrame": 2625
  },
  {
    "text": "HANGAT",
    "startFrame": 2625,
    "endFrame": 2640,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2640,
    "endFrame": 2644
  },
  {
    "text": "KERING",
    "startFrame": 2644,
    "endFrame": 2666,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 3,
    "endFrame": 49,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "sekolah",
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
    "startFrame": 49,
    "endFrame": 77,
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
        "text": "hujan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 77,
    "endFrame": 119,
    "tokens": [
      {
        "text": "tiba-tiba",
        "highlight": false
      },
      {
        "text": "turun",
        "highlight": false
      },
      {
        "text": "deras",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 119,
    "endFrame": 130,
    "tokens": [
      {
        "text": "banget",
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
    "startFrame": 130,
    "endFrame": 166,
    "tokens": [
      {
        "text": "tengah",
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
    "startFrame": 166,
    "endFrame": 208,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "buru-buru",
        "highlight": false
      },
      {
        "text": "menepikan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 208,
    "endFrame": 233,
    "tokens": [
      {
        "text": "motor",
        "highlight": false
      },
      {
        "text": "tuanya",
        "highlight": false
      },
      {
        "text": "ke",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 233,
    "endFrame": 256,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "ruko",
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
    "startFrame": 256,
    "endFrame": 293,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "tutup.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 293,
    "endFrame": 311,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "jok",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 311,
    "endFrame": 345,
    "tokens": [
      {
        "text": "motor",
        "highlight": false
      },
      {
        "text": "dibuka,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 345,
    "endFrame": 380,
    "tokens": [
      {
        "text": "ternyata",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dalam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 380,
    "endFrame": 406,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "ada",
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
    "startFrame": 406,
    "endFrame": 443,
    "tokens": [
      {
        "text": "jas",
        "highlight": true
      },
      {
        "text": "hujan.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 443,
    "endFrame": 485,
    "tokens": [
      {
        "text": "Tanpa",
        "highlight": false
      },
      {
        "text": "pikir",
        "highlight": false
      },
      {
        "text": "panjang,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 485,
    "endFrame": 529,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "memakaikan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 529,
    "endFrame": 550,
    "tokens": [
      {
        "text": "jas",
        "highlight": true
      },
      {
        "text": "hujan",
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
    "startFrame": 550,
    "endFrame": 606,
    "tokens": [
      {
        "text": "rapat-rapat",
        "highlight": false
      },
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "badanku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 606,
    "endFrame": 634,
    "tokens": [
      {
        "text": "Pakai",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "rapat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 634,
    "endFrame": 657,
    "tokens": [
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Nak,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 657,
    "endFrame": 684,
    "tokens": [
      {
        "text": "biar",
        "highlight": false
      },
      {
        "text": "seragam",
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
    "startFrame": 684,
    "endFrame": 734,
    "tokens": [
      {
        "text": "bukumu",
        "highlight": false
      },
      {
        "text": "nggak",
        "highlight": false
      },
      {
        "text": "basah.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 734,
    "endFrame": 752,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "mah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 752,
    "endFrame": 792,
    "tokens": [
      {
        "text": "jaketnya",
        "highlight": false
      },
      {
        "text": "tebal...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 792,
    "endFrame": 838,
    "tokens": [
      {
        "text": "nggak",
        "highlight": false
      },
      {
        "text": "tembus",
        "highlight": true
      },
      {
        "text": "air",
        "highlight": false
      },
      {
        "text": "kok.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 845,
    "endFrame": 887,
    "tokens": [
      {
        "text": "Sepanjang",
        "highlight": false
      },
      {
        "text": "jalan",
        "highlight": false
      },
      {
        "text": "menembus",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 887,
    "endFrame": 917,
    "tokens": [
      {
        "text": "hujan",
        "highlight": true
      },
      {
        "text": "deras",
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
    "startFrame": 917,
    "endFrame": 955,
    "tokens": [
      {
        "text": "angin",
        "highlight": false
      },
      {
        "text": "dingin,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 955,
    "endFrame": 986,
    "tokens": [
      {
        "text": "aku",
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
    "startFrame": 986,
    "endFrame": 1017,
    "tokens": [
      {
        "text": "bersembunyi",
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
    "startFrame": 1017,
    "endFrame": 1039,
    "tokens": [
      {
        "text": "punggung",
        "highlight": true
      },
      {
        "text": "Bapak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1039,
    "endFrame": 1083,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "lebar...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1083,
    "endFrame": 1121,
    "tokens": [
      {
        "text": "percaya",
        "highlight": false
      },
      {
        "text": "penuh",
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
    "startFrame": 1121,
    "endFrame": 1154,
    "tokens": [
      {
        "text": "jaket",
        "highlight": false
      },
      {
        "text": "lama",
        "highlight": false
      },
      {
        "text": "Bapak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1154,
    "endFrame": 1181,
    "tokens": [
      {
        "text": "memang",
        "highlight": false
      },
      {
        "text": "beneran",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1181,
    "endFrame": 1215,
    "tokens": [
      {
        "text": "tahan",
        "highlight": true
      },
      {
        "text": "air.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1223,
    "endFrame": 1264,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "akhirnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1264,
    "endFrame": 1295,
    "tokens": [
      {
        "text": "motor",
        "highlight": false
      },
      {
        "text": "berhenti",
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
    "startFrame": 1295,
    "endFrame": 1331,
    "tokens": [
      {
        "text": "teras",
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
    "startFrame": 1331,
    "endFrame": 1352,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "jas",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1352,
    "endFrame": 1391,
    "tokens": [
      {
        "text": "hujanku",
        "highlight": false
      },
      {
        "text": "dilepas,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1391,
    "endFrame": 1431,
    "tokens": [
      {
        "text": "baju",
        "highlight": false
      },
      {
        "text": "seragamku",
        "highlight": false
      },
      {
        "text": "kering",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1431,
    "endFrame": 1465,
    "tokens": [
      {
        "text": "sama",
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
    "startFrame": 1476,
    "endFrame": 1496,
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
    "startFrame": 1496,
    "endFrame": 1524,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "berdiri",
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
    "startFrame": 1524,
    "endFrame": 1567,
    "tokens": [
      {
        "text": "dekat",
        "highlight": false
      },
      {
        "text": "pintu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1567,
    "endFrame": 1603,
    "tokens": [
      {
        "text": "air",
        "highlight": false
      },
      {
        "text": "hujan",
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
    "startFrame": 1603,
    "endFrame": 1636,
    "tokens": [
      {
        "text": "menetes",
        "highlight": true
      },
      {
        "text": "deras",
        "highlight": true
      },
      {
        "text": "dari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1636,
    "endFrame": 1677,
    "tokens": [
      {
        "text": "ujung",
        "highlight": false
      },
      {
        "text": "jaket",
        "highlight": false
      },
      {
        "text": "tipisnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1677,
    "endFrame": 1740,
    "tokens": [
      {
        "text": "membasahi",
        "highlight": false
      },
      {
        "text": "lantai",
        "highlight": false
      },
      {
        "text": "teras.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1740,
    "endFrame": 1758,
    "tokens": [
      {
        "text": "Kedua",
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
    "startFrame": 1758,
    "endFrame": 1804,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "tampak",
        "highlight": false
      },
      {
        "text": "gemetar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1804,
    "endFrame": 1840,
    "tokens": [
      {
        "text": "menahan",
        "highlight": false
      },
      {
        "text": "dingin,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1840,
    "endFrame": 1879,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kemeja",
        "highlight": false
      },
      {
        "text": "dalamnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1879,
    "endFrame": 1918,
    "tokens": [
      {
        "text": "basah",
        "highlight": true
      },
      {
        "text": "kuyup",
        "highlight": true
      },
      {
        "text": "menempel",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1918,
    "endFrame": 1940,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "badan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1960,
    "endFrame": 1982,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "sadar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1982,
    "endFrame": 2028,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "memperhatikannya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2028,
    "endFrame": 2076,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "cepat-cepat",
        "highlight": false
      },
      {
        "text": "menyembunyikan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2076,
    "endFrame": 2124,
    "tokens": [
      {
        "text": "tangannya",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "menggigil,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2124,
    "endFrame": 2161,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "tersenyum",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2169,
    "endFrame": 2194,
    "tokens": [
      {
        "text": "Cepat",
        "highlight": false
      },
      {
        "text": "masuk",
        "highlight": false
      },
      {
        "text": "ganti",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2194,
    "endFrame": 2236,
    "tokens": [
      {
        "text": "baju",
        "highlight": false
      },
      {
        "text": "gih,",
        "highlight": false
      },
      {
        "text": "Nak...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2236,
    "endFrame": 2258,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "kena",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2258,
    "endFrame": 2307,
    "tokens": [
      {
        "text": "cipratan",
        "highlight": false
      },
      {
        "text": "dikit",
        "highlight": false
      },
      {
        "text": "kok.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2318,
    "endFrame": 2364,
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
        "text": "aku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2364,
    "endFrame": 2407,
    "tokens": [
      {
        "text": "baru",
        "highlight": false
      },
      {
        "text": "mengerti.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2407,
    "endFrame": 2433,
    "tokens": [
      {
        "text": "Jaket",
        "highlight": false
      },
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "nggak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2433,
    "endFrame": 2477,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "tahan",
        "highlight": true
      },
      {
        "text": "air.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2477,
    "endFrame": 2505,
    "tokens": [
      {
        "text": "Punggung",
        "highlight": true
      },
      {
        "text": "Bapaklah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2505,
    "endFrame": 2524,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "selama",
        "highlight": false
      },
      {
        "text": "ini",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2524,
    "endFrame": 2564,
    "tokens": [
      {
        "text": "jadi",
        "highlight": false
      },
      {
        "text": "payung...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2564,
    "endFrame": 2593,
    "tokens": [
      {
        "text": "supaya",
        "highlight": false
      },
      {
        "text": "aku",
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
    "startFrame": 2593,
    "endFrame": 2625,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "rumah",
        "highlight": false
      },
      {
        "text": "tetap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2625,
    "endFrame": 2678,
    "tokens": [
      {
        "text": "hangat",
        "highlight": true
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kering.",
        "highlight": true
      }
    ]
  }
],
};
