import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 26 (Empati Sosial Sinematik V5): "KURIR YANG SELALU TELAT" (D2)
 * - 3 Set 3D Baru: Teras Rumah Hujan -> Macro Layar HP Rating Bintang 1 & Balasan Foto Banjir -> Jalan Banjir Kurir Dorong Motor 2 Km
 * - Karakter Baru V5: kurirPaket (polo kurir oranye-navy basah kuyup) + prop kotakPaketKering
 */
export const EPISODE_KURIR_SELALU_TELAT: EpisodeConfig = {
  id: 'KurirSelaluTelat',
  title: {
    line1: 'RATING BINTANG SATU',
    line2: 'Di Balik Paket yang Telat Dua Jam',
  },
  coverThumbnail: {
    src: 'assets/covers/ep026-bg.png',
    badge: 'EP 26 • EMPATI SOSIAL',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/kurir-selalu-telat/vo.mp3',
  bgmSrc: 'assets/kurir-selalu-telat/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat membaca pesan balasan sopan kurir & melihat foto motor terendam banjir
  bgmSilenceRange: [1304, 1828],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..192): Sore hujan deras di teras — pelanggan menunggu paket dengan kesal ===
    {
      id: 's01-teras-hujan-menunggu-paket',
      durationInFrames: 192,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4RainySlateAfternoon',
        ep26ShowCourierBike: false,
        ep26ShowDryParcelOnTable: false,
        ep26EveningMood: 'rainyStorm',
        camFrom: [-0.95, 1.48, 2.05],
        camTo: [-0.52, 1.38, 1.48],
        camArcX: 0.05,
        lookFrom: [0.12, 1.06, 0.25],
        lookTo: [0.15, 1.06, 0.25],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pelanggan-tunggu-kesal-1',
            role: 'rekanKantor',
            position: [0.15, 0, 0.35],
            rotationY: Math.PI - 0.35,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            propHeld: 'flipPhone',
            mood: 'thoughtful',
            headPitch: 0.14,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 192..364): Lewat jam 6 sore, kurir tiba di depan pagar basah kuyup membawa paket kering ===
    {
      id: 's02-kurir-basah-kuyup-tiba-pagar',
      durationInFrames: 172,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4RainySlateAfternoon',
        ep26ShowCourierBike: true,
        ep26ShowDryParcelOnTable: false,
        ep26EveningMood: 'rainyStorm',
        camFrom: [0.85, 1.44, 0.72],
        camTo: [0.42, 1.34, 0.25],
        camArcX: -0.05,
        lookFrom: [-0.28, 1.04, -1.25],
        lookTo: [-0.12, 1.04, -0.95],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kurir-tiba-basah-2',
            role: 'kurirPaket',
            walkFrom: [-0.55, 0, -1.72],
            position: [-0.08, 0, -0.96],
            walkRotationYFrom: 0.35,
            rotationY: 0.18,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [6, 138],
            propHeld: 'kotakPaketKering',
            drippingWet: true,
            mood: 'warmSmile',
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 3 (Global 364..476): Pelanggan marah-marah: "Lama banget sih, Mas! Ini udah telat dua jam!" ===
    {
      id: 's03-pelanggan-marah-telat-dua-jam',
      durationInFrames: 112,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4RainySlateAfternoon',
        ep26ShowCourierBike: true,
        ep26ShowDryParcelOnTable: false,
        ep26EveningMood: 'rainyStorm',
        camFrom: [-0.32, 1.32, -0.82],
        camTo: [-0.14, 1.3, -0.58],
        camArcX: 0.02,
        lookFrom: [0.18, 1.18, 0.18],
        lookTo: [0.18, 1.18, 0.18],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pelanggan-marah-3',
            role: 'rekanKantor',
            position: [0.18, 0, 0.18],
            rotationY: Math.PI - 0.18,
            scale: 0.98,
            posture: 'stand',
            action: 'standOfferTissue',
            speakingWindows: [[5, 105]],
            mood: 'surprised',
            headPitch: 0.04,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 4 (Global 476..672): Kurir basah kuyup meminta maaf sopan sambil menyodorkan paket kering ===
    {
      id: 's04-kurir-minta-maaf-paket-kering',
      durationInFrames: 196,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4RainySlateAfternoon',
        ep26ShowCourierBike: true,
        ep26ShowDryParcelOnTable: false,
        ep26EveningMood: 'rainyStorm',
        camFrom: [0.35, 1.3, 0.18],
        camTo: [0.16, 1.26, -0.14],
        camArcX: -0.02,
        lookFrom: [-0.08, 1.14, -0.96],
        lookTo: [-0.08, 1.14, -0.96],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kurir-maaf-sopan-4',
            role: 'kurirPaket',
            position: [-0.08, 0, -0.96],
            rotationY: 0.16,
            scale: 0.98,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'kotakPaketKering',
            drippingWet: true,
            speakingWindows: [[5, 188]],
            mood: 'warmSmile',
            headPitch: 0.12,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 5 (Global 672..855): Pelanggan merampas paket lalu berjalan masuk rumah kesal, meninggalkan kurir di hujan ===
    {
      id: 's05-rampas-paket-masuk-kesal',
      durationInFrames: 183,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4RainySlateAfternoon',
        ep26ShowCourierBike: true,
        ep26ShowDryParcelOnTable: false,
        ep26EveningMood: 'rainyStorm',
        camFrom: [1.15, 1.48, 0.85],
        camTo: [0.75, 1.42, 1.35],
        camArcX: -0.05,
        lookFrom: [0.0, 1.04, -0.25],
        lookTo: [-0.25, 1.04, 0.85],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pelanggan-masuk-kesal-5',
            role: 'rekanKantor',
            walkFrom: [0.15, 0, -0.15],
            position: [-0.45, 0, 1.55],
            walkRotationYFrom: -0.35,
            rotationY: -0.35,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 155],
            propHeld: 'kotakPaketKering',
            mood: 'thoughtful',
            blinkOffset: 18,
          },
          {
            id: 'kurir-diam-hujan-5',
            role: 'kurirPaket',
            position: [-0.08, 0, -0.96],
            rotationY: 0.15,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            drippingWet: true,
            mood: 'thoughtful',
            headPitch: 0.14,
            blinkOffset: 32,
          },
        ],
      },
    },

    // === SHOT 6 (Global 855..1304): MACRO LAYAR HP — Klik rating ★☆☆☆☆ Bintang Satu + komentar pedas ===
    {
      id: 's06-macro-hp-rating-bintang-satu',
      durationInFrames: 449,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPRatingKurirMacroV4',
        lighting: 'cozyNight',
        ep26PhoneScreenMode: 'ratingBintangSatu',
        camFrom: [0.0, 0.12, 2.28],
        camTo: [0.0, -0.08, 1.78],
        camArcY: -0.02,
        lookFrom: [0.0, 0.08, 0.0],
        lookTo: [0.0, -0.08, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 7 (Global 1304..1828): TWIST MACRO HP — Pesan balasan sopan kurir & lampiran FOTO BANJIR! ===
    {
      id: 's07-macro-hp-balasan-foto-banjir',
      durationInFrames: 524,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPRatingKurirMacroV4',
        lighting: 'cozyNight',
        ep26PhoneScreenMode: 'balasanFotoBanjir',
        camFrom: [0.0, 0.14, 2.52],
        camTo: [0.0, -0.14, 2.32],
        camArcY: -0.02,
        lookFrom: [0.0, 0.12, 0.0],
        lookTo: [0.0, -0.14, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 8 (Global 1816..2053, dissolve 12f -> 237f): FLASHBACK BANJIR — Kurir dorong motor mogok 2 km di banjir setinggi lutut ===
    {
      id: 's08-flashback-banjir-dorong-motor',
      durationInFrames: 237,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanBanjirKurirDorongMotorV4',
        lighting: 'v4RainyRoadHeadlight',
        ep26MotorXFrom: -0.65,
        ep26MotorXTo: 0.35,
        ep26PushFrames: [0, 237],
        camFrom: [0.25, 1.52, 3.25],
        camTo: [0.68, 1.4, 2.85],
        camArcY: 0.03,
        lookFrom: [-0.15, 0.92, -0.15],
        lookTo: [0.32, 0.9, -0.15],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kurir-dorong-banjir-8',
            role: 'kurirPaket',
            walkFrom: [-0.45, 0, 0.28],
            position: [0.55, 0, 0.28],
            walkRotationYFrom: Math.PI / 2,
            rotationY: Math.PI / 2,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [0, 237],
            drippingWet: true,
            limpWalk: true,
            mood: 'thoughtful',
            headPitch: 0.18,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2053..2158): FLASHBACK CLOSE-UP — Jaket hujan biru dipakai membungkus paket kering sementara kurir kehujanan ===
    {
      id: 's09-flashback-closeup-jaket-hujan-bungkus-paket',
      durationInFrames: 105,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanBanjirKurirDorongMotorV4',
        lighting: 'v4RainyRoadHeadlight',
        ep26MotorXFrom: 0.0,
        ep26MotorXTo: 0.25,
        ep26PushFrames: [0, 105],
        camFrom: [0.05, 1.44, 2.15],
        camTo: [0.28, 1.36, 1.85],
        camArcX: 0.03,
        lookFrom: [0.1, 1.05, -0.1],
        lookTo: [0.22, 1.05, -0.1],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kurir-basah-tanpa-jas-9',
            role: 'kurirPaket',
            walkFrom: [0.22, 0, 0.28],
            position: [0.48, 0, 0.28],
            walkRotationYFrom: Math.PI / 2,
            rotationY: Math.PI / 2,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [0, 105],
            drippingWet: true,
            limpWalk: true,
            mood: 'moved',
            headPitch: 0.22,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2146..2293, dissolve 12f -> 147f): Kembali ke teras — Menatap kardus paket yang benar-benar kering di atas meja ===
    {
      id: 's10-kembali-meja-kardus-kering',
      durationInFrames: 147,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4WarmPorchSanctuary',
        ep26ShowCourierBike: false,
        ep26ShowDryParcelOnTable: true,
        ep26EveningMood: 'warmReflective',
        camFrom: [0.22, 1.26, 1.85],
        camTo: [0.55, 1.12, 1.48],
        camArcY: -0.02,
        lookFrom: [0.92, 0.8, 0.92],
        lookTo: [0.92, 0.78, 0.92],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pelanggan-tatap-kardus-10',
            role: 'rekanKantor',
            position: [0.25, 0, 0.92],
            rotationY: Math.PI / 2,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.22,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2293..2503): Close-up pelanggan berkaca-kaca penuh penyesalan menatap HP ===
    {
      id: 's11-menyesal-bintang-satu-potong-gaji',
      durationInFrames: 210,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4WarmPorchSanctuary',
        ep26ShowCourierBike: false,
        ep26ShowDryParcelOnTable: true,
        ep26EveningMood: 'warmReflective',
        camFrom: [0.95, 1.34, 1.55],
        camTo: [0.68, 1.28, 1.28],
        camArcX: -0.03,
        lookFrom: [0.25, 1.14, 0.92],
        lookTo: [0.25, 1.14, 0.92],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pelanggan-menyesal-haru-11',
            role: 'rekanKantor',
            position: [0.25, 0, 0.92],
            rotationY: 0.85,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            propHeld: 'flipPhone',
            mood: 'moved',
            teary: true,
            headPitch: 0.16,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2503..2744): Pull-back hangat reflektif — Kita tak pernah tahu badai apa yang baru ia lewati ===
    {
      id: 's12-penutup-jangan-cepat-marah-badai',
      durationInFrames: 241,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasRumahHujanKurirV4',
        lighting: 'v4WarmPorchSanctuary',
        ep26ShowCourierBike: false,
        ep26ShowDryParcelOnTable: true,
        ep26EveningMood: 'warmReflective',
        camFrom: [0.15, 1.38, 1.85],
        camTo: [-0.45, 1.58, 2.35],
        camArcY: 0.06,
        lookFrom: [0.35, 1.06, 0.25],
        lookTo: [0.25, 1.08, -0.45],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pelanggan-refleksi-akhir-12',
            role: 'rekanKantor',
            position: [0.22, 0, 0.88],
            rotationY: Math.PI - 0.25,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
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
      id: 'sfx-porch-rain-1',
      src: 'assets/kurir-selalu-telat/sfx/porch_rain_eaves.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-moped-stop',
      src: 'assets/kurir-selalu-telat/sfx/moped_stall_stop.mp3',
      startFrame: 210,
      durationInFrames: 82,
      volume: 0.44,
    },
    {
      id: 'sfx-wet-drip-courier',
      src: 'assets/kurir-selalu-telat/sfx/wet_courier_drip.mp3',
      startFrame: 476,
      durationInFrames: 185,
      volume: 0.42,
    },
    {
      id: 'sfx-porch-rain-2',
      src: 'assets/kurir-selalu-telat/sfx/porch_rain_eaves.mp3',
      startFrame: 424,
      durationInFrames: 420,
      volume: 0.34,
    },
    {
      id: 'sfx-app-reply-chime',
      src: 'assets/kurir-selalu-telat/sfx/app_reply_chime.mp3',
      startFrame: 1211,
      durationInFrames: 60,
      volume: 0.56,
    },
    {
      id: 'sfx-heavy-rain-flashback',
      src: 'assets/kurir-selalu-telat/sfx/heavy_rain_street.mp3',
      startFrame: 1816,
      durationInFrames: 345,
      volume: 0.46,
    },
    {
      id: 'sfx-flood-push-footsteps',
      src: 'assets/kurir-selalu-telat/sfx/flood_push_footsteps.mp3',
      startFrame: 1835,
      durationInFrames: 310,
      volume: 0.52,
    },
    {
      id: 'sfx-porch-rain-outro',
      src: 'assets/kurir-selalu-telat/sfx/porch_rain_eaves.mp3',
      startFrame: 2160,
      durationInFrames: 580,
      volume: 0.34,
    },
  ],
  words: [
  {
    "text": "SORE",
    "startFrame": 5,
    "endFrame": 19
  },
  {
    "text": "ITU",
    "startFrame": 19,
    "endFrame": 31
  },
  {
    "text": "HUJAN",
    "startFrame": 31,
    "endFrame": 52,
    "highlight": true
  },
  {
    "text": "TURUN",
    "startFrame": 52,
    "endFrame": 59
  },
  {
    "text": "DERAS",
    "startFrame": 59,
    "endFrame": 76,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 76,
    "endFrame": 102
  },
  {
    "text": "PAKET",
    "startFrame": 102,
    "endFrame": 111,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 111,
    "endFrame": 115
  },
  {
    "text": "KUTUNGGU",
    "startFrame": 115,
    "endFrame": 128
  },
  {
    "text": "SEJAK",
    "startFrame": 128,
    "endFrame": 138
  },
  {
    "text": "SIANG",
    "startFrame": 138,
    "endFrame": 148
  },
  {
    "text": "TAK",
    "startFrame": 148,
    "endFrame": 152
  },
  {
    "text": "KUNJUNG",
    "startFrame": 152,
    "endFrame": 165
  },
  {
    "text": "DATANG",
    "startFrame": 165,
    "endFrame": 180
  },
  {
    "text": "LEWAT",
    "startFrame": 196,
    "endFrame": 206
  },
  {
    "text": "JAM",
    "startFrame": 206,
    "endFrame": 209,
    "highlight": true
  },
  {
    "text": "ENAM",
    "startFrame": 209,
    "endFrame": 215
  },
  {
    "text": "SORE",
    "startFrame": 215,
    "endFrame": 242
  },
  {
    "text": "AKHIRNYA",
    "startFrame": 242,
    "endFrame": 253
  },
  {
    "text": "SEORANG",
    "startFrame": 253,
    "endFrame": 265
  },
  {
    "text": "KURIR",
    "startFrame": 265,
    "endFrame": 276,
    "highlight": true
  },
  {
    "text": "TIBA",
    "startFrame": 276,
    "endFrame": 287
  },
  {
    "text": "DI",
    "startFrame": 287,
    "endFrame": 291
  },
  {
    "text": "DEPAN",
    "startFrame": 291,
    "endFrame": 300
  },
  {
    "text": "PAGAR",
    "startFrame": 300,
    "endFrame": 311
  },
  {
    "text": "DENGAN",
    "startFrame": 311,
    "endFrame": 321
  },
  {
    "text": "TUBUH",
    "startFrame": 321,
    "endFrame": 333
  },
  {
    "text": "BASAH",
    "startFrame": 333,
    "endFrame": 341,
    "highlight": true
  },
  {
    "text": "KUYUP",
    "startFrame": 341,
    "endFrame": 357,
    "highlight": true
  },
  {
    "text": "LAMA",
    "startFrame": 369,
    "endFrame": 383,
    "highlight": true
  },
  {
    "text": "BANGET",
    "startFrame": 383,
    "endFrame": 395
  },
  {
    "text": "SIH",
    "startFrame": 395,
    "endFrame": 405
  },
  {
    "text": "MAS",
    "startFrame": 405,
    "endFrame": 409
  },
  {
    "text": "INI",
    "startFrame": 421,
    "endFrame": 427
  },
  {
    "text": "UDAH",
    "startFrame": 427,
    "endFrame": 433
  },
  {
    "text": "TELAT",
    "startFrame": 433,
    "endFrame": 440,
    "highlight": true
  },
  {
    "text": "DUA",
    "startFrame": 440,
    "endFrame": 449,
    "highlight": true
  },
  {
    "text": "JAM",
    "startFrame": 449,
    "endFrame": 468,
    "highlight": true
  },
  {
    "text": "MAAF",
    "startFrame": 481,
    "endFrame": 491,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 491,
    "endFrame": 505
  },
  {
    "text": "PAK",
    "startFrame": 505,
    "endFrame": 530
  },
  {
    "text": "PAKETNYA",
    "startFrame": 530,
    "endFrame": 544
  },
  {
    "text": "MASIH",
    "startFrame": 544,
    "endFrame": 551
  },
  {
    "text": "KERING",
    "startFrame": 551,
    "endFrame": 562,
    "highlight": true
  },
  {
    "text": "KOK",
    "startFrame": 562,
    "endFrame": 581
  },
  {
    "text": "TADI",
    "startFrame": 581,
    "endFrame": 595
  },
  {
    "text": "SAYA",
    "startFrame": 595,
    "endFrame": 602
  },
  {
    "text": "BUNGKUS",
    "startFrame": 602,
    "endFrame": 614
  },
  {
    "text": "PAKAI",
    "startFrame": 614,
    "endFrame": 621
  },
  {
    "text": "JAKET",
    "startFrame": 621,
    "endFrame": 629,
    "highlight": true
  },
  {
    "text": "HUJAN",
    "startFrame": 629,
    "endFrame": 637,
    "highlight": true
  },
  {
    "text": "SAYA",
    "startFrame": 637,
    "endFrame": 661
  },
  {
    "text": "AKU",
    "startFrame": 677,
    "endFrame": 687
  },
  {
    "text": "LANGSUNG",
    "startFrame": 687,
    "endFrame": 701
  },
  {
    "text": "MERAMPAS",
    "startFrame": 701,
    "endFrame": 714,
    "highlight": true
  },
  {
    "text": "PAKET",
    "startFrame": 714,
    "endFrame": 727,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 727,
    "endFrame": 734
  },
  {
    "text": "TANPA",
    "startFrame": 734,
    "endFrame": 746
  },
  {
    "text": "BILANG",
    "startFrame": 746,
    "endFrame": 753
  },
  {
    "text": "TERIMA",
    "startFrame": 753,
    "endFrame": 764,
    "highlight": true
  },
  {
    "text": "KASIH",
    "startFrame": 764,
    "endFrame": 784,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 784,
    "endFrame": 795
  },
  {
    "text": "MASUK",
    "startFrame": 795,
    "endFrame": 807
  },
  {
    "text": "RUMAH",
    "startFrame": 807,
    "endFrame": 814
  },
  {
    "text": "DENGAN",
    "startFrame": 814,
    "endFrame": 825
  },
  {
    "text": "KESAL",
    "startFrame": 825,
    "endFrame": 855,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 855,
    "endFrame": 866
  },
  {
    "text": "MASIH",
    "startFrame": 866,
    "endFrame": 873
  },
  {
    "text": "EMOSI",
    "startFrame": 873,
    "endFrame": 897
  },
  {
    "text": "KUBUKA",
    "startFrame": 897,
    "endFrame": 911
  },
  {
    "text": "APLIKASI",
    "startFrame": 911,
    "endFrame": 925
  },
  {
    "text": "BELANJA",
    "startFrame": 925,
    "endFrame": 956
  },
  {
    "text": "LALU",
    "startFrame": 956,
    "endFrame": 969
  },
  {
    "text": "KUTEKAN",
    "startFrame": 969,
    "endFrame": 982
  },
  {
    "text": "RATING",
    "startFrame": 982,
    "endFrame": 993
  },
  {
    "text": "BINTANG",
    "startFrame": 993,
    "endFrame": 1003,
    "highlight": true
  },
  {
    "text": "SATU",
    "startFrame": 1003,
    "endFrame": 1025,
    "highlight": true
  },
  {
    "text": "LENGKAP",
    "startFrame": 1025,
    "endFrame": 1039
  },
  {
    "text": "DENGAN",
    "startFrame": 1039,
    "endFrame": 1048
  },
  {
    "text": "KOMENTAR",
    "startFrame": 1048,
    "endFrame": 1060
  },
  {
    "text": "PEDAS",
    "startFrame": 1060,
    "endFrame": 1085,
    "highlight": true
  },
  {
    "text": "KURIR",
    "startFrame": 1085,
    "endFrame": 1100,
    "highlight": true
  },
  {
    "text": "SANGAT",
    "startFrame": 1100,
    "endFrame": 1112
  },
  {
    "text": "TIDAK",
    "startFrame": 1112,
    "endFrame": 1120
  },
  {
    "text": "PROFESIONAL",
    "startFrame": 1120,
    "endFrame": 1159,
    "highlight": true
  },
  {
    "text": "NAMUN",
    "startFrame": 1159,
    "endFrame": 1169
  },
  {
    "text": "SEPULUH",
    "startFrame": 1169,
    "endFrame": 1178
  },
  {
    "text": "MENIT",
    "startFrame": 1178,
    "endFrame": 1185
  },
  {
    "text": "KEMUDIAN",
    "startFrame": 1185,
    "endFrame": 1211
  },
  {
    "text": "MASUK",
    "startFrame": 1211,
    "endFrame": 1223
  },
  {
    "text": "SEBUAH",
    "startFrame": 1223,
    "endFrame": 1232
  },
  {
    "text": "PESAN",
    "startFrame": 1232,
    "endFrame": 1243,
    "highlight": true
  },
  {
    "text": "BALASAN",
    "startFrame": 1243,
    "endFrame": 1255,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1255,
    "endFrame": 1258
  },
  {
    "text": "APLIKASIKU",
    "startFrame": 1258,
    "endFrame": 1294
  },
  {
    "text": "MOHON",
    "startFrame": 1309,
    "endFrame": 1321
  },
  {
    "text": "MAAF",
    "startFrame": 1321,
    "endFrame": 1333,
    "highlight": true
  },
  {
    "text": "SEBESAR-BESARNYA",
    "startFrame": 1333,
    "endFrame": 1362
  },
  {
    "text": "ATAS",
    "startFrame": 1362,
    "endFrame": 1368
  },
  {
    "text": "KETERLAMBATANNYA",
    "startFrame": 1368,
    "endFrame": 1395
  },
  {
    "text": "PAK",
    "startFrame": 1395,
    "endFrame": 1423
  },
  {
    "text": "TADI",
    "startFrame": 1423,
    "endFrame": 1434
  },
  {
    "text": "MOTOR",
    "startFrame": 1434,
    "endFrame": 1444
  },
  {
    "text": "SAYA",
    "startFrame": 1444,
    "endFrame": 1453
  },
  {
    "text": "MOGOK",
    "startFrame": 1453,
    "endFrame": 1468,
    "highlight": true
  },
  {
    "text": "TERENDAM",
    "startFrame": 1468,
    "endFrame": 1479
  },
  {
    "text": "BANJIR",
    "startFrame": 1479,
    "endFrame": 1494,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1494,
    "endFrame": 1497
  },
  {
    "text": "JALAN",
    "startFrame": 1497,
    "endFrame": 1505
  },
  {
    "text": "RAYA",
    "startFrame": 1505,
    "endFrame": 1537
  },
  {
    "text": "SAYA",
    "startFrame": 1537,
    "endFrame": 1545
  },
  {
    "text": "DORONG",
    "startFrame": 1545,
    "endFrame": 1557,
    "highlight": true
  },
  {
    "text": "DUA",
    "startFrame": 1557,
    "endFrame": 1567,
    "highlight": true
  },
  {
    "text": "KILOMETER",
    "startFrame": 1567,
    "endFrame": 1590,
    "highlight": true
  },
  {
    "text": "SUPAYA",
    "startFrame": 1590,
    "endFrame": 1602
  },
  {
    "text": "PAKET",
    "startFrame": 1602,
    "endFrame": 1610,
    "highlight": true
  },
  {
    "text": "BAPAK",
    "startFrame": 1610,
    "endFrame": 1623
  },
  {
    "text": "TETAP",
    "startFrame": 1623,
    "endFrame": 1635
  },
  {
    "text": "SAMPAI",
    "startFrame": 1635,
    "endFrame": 1645
  },
  {
    "text": "HARI",
    "startFrame": 1645,
    "endFrame": 1649
  },
  {
    "text": "INI",
    "startFrame": 1649,
    "endFrame": 1666
  },
  {
    "text": "DI",
    "startFrame": 1684,
    "endFrame": 1690
  },
  {
    "text": "BAWAH",
    "startFrame": 1690,
    "endFrame": 1698
  },
  {
    "text": "PESAN",
    "startFrame": 1698,
    "endFrame": 1707,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1707,
    "endFrame": 1730
  },
  {
    "text": "ADA",
    "startFrame": 1730,
    "endFrame": 1736
  },
  {
    "text": "SATU",
    "startFrame": 1736,
    "endFrame": 1743,
    "highlight": true
  },
  {
    "text": "FOTO",
    "startFrame": 1743,
    "endFrame": 1755,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1755,
    "endFrame": 1758
  },
  {
    "text": "MEMBUAT",
    "startFrame": 1758,
    "endFrame": 1770
  },
  {
    "text": "TENGGOROKANKU",
    "startFrame": 1770,
    "endFrame": 1792
  },
  {
    "text": "TERCEKAT",
    "startFrame": 1792,
    "endFrame": 1828,
    "highlight": true
  },
  {
    "text": "MOTOR",
    "startFrame": 1828,
    "endFrame": 1840
  },
  {
    "text": "KURIR",
    "startFrame": 1840,
    "endFrame": 1851,
    "highlight": true
  },
  {
    "text": "PENUH",
    "startFrame": 1851,
    "endFrame": 1861
  },
  {
    "text": "PAKET",
    "startFrame": 1861,
    "endFrame": 1875,
    "highlight": true
  },
  {
    "text": "TERENDAM",
    "startFrame": 1875,
    "endFrame": 1893
  },
  {
    "text": "BANJIR",
    "startFrame": 1893,
    "endFrame": 1907,
    "highlight": true
  },
  {
    "text": "SETINGGI",
    "startFrame": 1907,
    "endFrame": 1922
  },
  {
    "text": "LUTUT",
    "startFrame": 1922,
    "endFrame": 1953,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1953,
    "endFrame": 1958
  },
  {
    "text": "IA",
    "startFrame": 1958,
    "endFrame": 1965
  },
  {
    "text": "MENDORONGNYA",
    "startFrame": 1965,
    "endFrame": 1984
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 1984,
    "endFrame": 2003
  },
  {
    "text": "DI",
    "startFrame": 2003,
    "endFrame": 2006
  },
  {
    "text": "TENGAH",
    "startFrame": 2006,
    "endFrame": 2014
  },
  {
    "text": "HUJAN",
    "startFrame": 2014,
    "endFrame": 2024,
    "highlight": true
  },
  {
    "text": "DERAS",
    "startFrame": 2024,
    "endFrame": 2036,
    "highlight": true
  },
  {
    "text": "TANPA",
    "startFrame": 2036,
    "endFrame": 2047
  },
  {
    "text": "JAS",
    "startFrame": 2047,
    "endFrame": 2053,
    "highlight": true
  },
  {
    "text": "HUJAN",
    "startFrame": 2053,
    "endFrame": 2076,
    "highlight": true
  },
  {
    "text": "KARENA",
    "startFrame": 2076,
    "endFrame": 2084
  },
  {
    "text": "JAKETNYA",
    "startFrame": 2084,
    "endFrame": 2099
  },
  {
    "text": "DIPAKAI",
    "startFrame": 2099,
    "endFrame": 2110
  },
  {
    "text": "MEMBUNGKUS",
    "startFrame": 2110,
    "endFrame": 2124
  },
  {
    "text": "PAKETKU",
    "startFrame": 2124,
    "endFrame": 2158
  },
  {
    "text": "TANGANKU",
    "startFrame": 2158,
    "endFrame": 2173
  },
  {
    "text": "GEMETAR",
    "startFrame": 2173,
    "endFrame": 2189,
    "highlight": true
  },
  {
    "text": "MENATAP",
    "startFrame": 2189,
    "endFrame": 2201
  },
  {
    "text": "KARDUS",
    "startFrame": 2201,
    "endFrame": 2216,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2216,
    "endFrame": 2223
  },
  {
    "text": "BENAR-BENAR",
    "startFrame": 2223,
    "endFrame": 2244
  },
  {
    "text": "KERING",
    "startFrame": 2244,
    "endFrame": 2253,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2253,
    "endFrame": 2255
  },
  {
    "text": "ATAS",
    "startFrame": 2255,
    "endFrame": 2265
  },
  {
    "text": "MEJA",
    "startFrame": 2265,
    "endFrame": 2293
  },
  {
    "text": "SATU",
    "startFrame": 2293,
    "endFrame": 2304,
    "highlight": true
  },
  {
    "text": "BINTANG",
    "startFrame": 2304,
    "endFrame": 2317,
    "highlight": true
  },
  {
    "text": "SATU",
    "startFrame": 2317,
    "endFrame": 2329,
    "highlight": true
  },
  {
    "text": "DARIKU",
    "startFrame": 2329,
    "endFrame": 2340
  },
  {
    "text": "BISA",
    "startFrame": 2340,
    "endFrame": 2345
  },
  {
    "text": "MEMOTONG",
    "startFrame": 2345,
    "endFrame": 2358,
    "highlight": true
  },
  {
    "text": "GAJINYA",
    "startFrame": 2358,
    "endFrame": 2395,
    "highlight": true
  },
  {
    "text": "PADAHAL",
    "startFrame": 2395,
    "endFrame": 2411
  },
  {
    "text": "IA",
    "startFrame": 2411,
    "endFrame": 2416
  },
  {
    "text": "BARU",
    "startFrame": 2416,
    "endFrame": 2423
  },
  {
    "text": "BERJUANG",
    "startFrame": 2423,
    "endFrame": 2437,
    "highlight": true
  },
  {
    "text": "DUA",
    "startFrame": 2437,
    "endFrame": 2447,
    "highlight": true
  },
  {
    "text": "KILOMETER",
    "startFrame": 2447,
    "endFrame": 2466,
    "highlight": true
  },
  {
    "text": "DEMI",
    "startFrame": 2466,
    "endFrame": 2475
  },
  {
    "text": "AMANAH",
    "startFrame": 2475,
    "endFrame": 2503,
    "highlight": true
  },
  {
    "text": "JANGAN",
    "startFrame": 2503,
    "endFrame": 2514
  },
  {
    "text": "TERLALU",
    "startFrame": 2514,
    "endFrame": 2525
  },
  {
    "text": "CEPAT",
    "startFrame": 2525,
    "endFrame": 2538
  },
  {
    "text": "MARAH",
    "startFrame": 2538,
    "endFrame": 2547,
    "highlight": true
  },
  {
    "text": "PADA",
    "startFrame": 2547,
    "endFrame": 2553
  },
  {
    "text": "KETERLAMBATAN",
    "startFrame": 2553,
    "endFrame": 2574
  },
  {
    "text": "SESEORANG",
    "startFrame": 2574,
    "endFrame": 2606
  },
  {
    "text": "KITA",
    "startFrame": 2606,
    "endFrame": 2613
  },
  {
    "text": "TAK",
    "startFrame": 2613,
    "endFrame": 2619
  },
  {
    "text": "PERNAH",
    "startFrame": 2619,
    "endFrame": 2630
  },
  {
    "text": "TAHU",
    "startFrame": 2630,
    "endFrame": 2640
  },
  {
    "text": "BADAI",
    "startFrame": 2640,
    "endFrame": 2652,
    "highlight": true
  },
  {
    "text": "APA",
    "startFrame": 2652,
    "endFrame": 2662
  },
  {
    "text": "YANG",
    "startFrame": 2662,
    "endFrame": 2666
  },
  {
    "text": "BARU",
    "startFrame": 2666,
    "endFrame": 2671
  },
  {
    "text": "IA",
    "startFrame": 2671,
    "endFrame": 2676
  },
  {
    "text": "LEWATI",
    "startFrame": 2676,
    "endFrame": 2702
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 5,
    "endFrame": 52,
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
        "text": "hujan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 52,
    "endFrame": 102,
    "tokens": [
      {
        "text": "turun",
        "highlight": false
      },
      {
        "text": "deras",
        "highlight": true
      },
      {
        "text": "sekali.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 102,
    "endFrame": 128,
    "tokens": [
      {
        "text": "Paket",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kutunggu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 128,
    "endFrame": 152,
    "tokens": [
      {
        "text": "sejak",
        "highlight": false
      },
      {
        "text": "siang",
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
    "startFrame": 152,
    "endFrame": 186,
    "tokens": [
      {
        "text": "kunjung",
        "highlight": false
      },
      {
        "text": "datang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 196,
    "endFrame": 242,
    "tokens": [
      {
        "text": "Lewat",
        "highlight": false
      },
      {
        "text": "jam",
        "highlight": true
      },
      {
        "text": "enam",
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
    "startFrame": 242,
    "endFrame": 276,
    "tokens": [
      {
        "text": "akhirnya",
        "highlight": false
      },
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "kurir",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 276,
    "endFrame": 300,
    "tokens": [
      {
        "text": "tiba",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "depan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 300,
    "endFrame": 333,
    "tokens": [
      {
        "text": "pagar",
        "highlight": false
      },
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "tubuh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 333,
    "endFrame": 363,
    "tokens": [
      {
        "text": "basah",
        "highlight": true
      },
      {
        "text": "kuyup.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 369,
    "endFrame": 415,
    "tokens": [
      {
        "text": "Lama",
        "highlight": true
      },
      {
        "text": "banget",
        "highlight": false
      },
      {
        "text": "sih,",
        "highlight": false
      },
      {
        "text": "Mas!",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 421,
    "endFrame": 440,
    "tokens": [
      {
        "text": "Ini",
        "highlight": false
      },
      {
        "text": "udah",
        "highlight": false
      },
      {
        "text": "telat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 440,
    "endFrame": 474,
    "tokens": [
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "jam!",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 481,
    "endFrame": 530,
    "tokens": [
      {
        "text": "Maaf",
        "highlight": true
      },
      {
        "text": "sekali,",
        "highlight": false
      },
      {
        "text": "Pak...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 530,
    "endFrame": 551,
    "tokens": [
      {
        "text": "paketnya",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 551,
    "endFrame": 581,
    "tokens": [
      {
        "text": "kering",
        "highlight": true
      },
      {
        "text": "kok,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 581,
    "endFrame": 602,
    "tokens": [
      {
        "text": "tadi",
        "highlight": false
      },
      {
        "text": "saya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 602,
    "endFrame": 629,
    "tokens": [
      {
        "text": "bungkus",
        "highlight": false
      },
      {
        "text": "pakai",
        "highlight": false
      },
      {
        "text": "jaket",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 629,
    "endFrame": 667,
    "tokens": [
      {
        "text": "hujan",
        "highlight": true
      },
      {
        "text": "saya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 677,
    "endFrame": 714,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "merampas",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 714,
    "endFrame": 746,
    "tokens": [
      {
        "text": "paket",
        "highlight": true
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "tanpa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 746,
    "endFrame": 784,
    "tokens": [
      {
        "text": "bilang",
        "highlight": false
      },
      {
        "text": "terima",
        "highlight": true
      },
      {
        "text": "kasih,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 784,
    "endFrame": 814,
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
        "text": "rumah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 814,
    "endFrame": 855,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "kesal.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 855,
    "endFrame": 897,
    "tokens": [
      {
        "text": "Sambil",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "emosi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 897,
    "endFrame": 956,
    "tokens": [
      {
        "text": "kubuka",
        "highlight": false
      },
      {
        "text": "aplikasi",
        "highlight": false
      },
      {
        "text": "belanja...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 956,
    "endFrame": 993,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "kutekan",
        "highlight": false
      },
      {
        "text": "rating",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 993,
    "endFrame": 1025,
    "tokens": [
      {
        "text": "bintang",
        "highlight": true
      },
      {
        "text": "satu,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1025,
    "endFrame": 1048,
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
    "startFrame": 1048,
    "endFrame": 1085,
    "tokens": [
      {
        "text": "komentar",
        "highlight": false
      },
      {
        "text": "pedas",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1085,
    "endFrame": 1112,
    "tokens": [
      {
        "text": "Kurir",
        "highlight": true
      },
      {
        "text": "sangat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1112,
    "endFrame": 1159,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "profesional.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1159,
    "endFrame": 1178,
    "tokens": [
      {
        "text": "Namun",
        "highlight": false
      },
      {
        "text": "sepuluh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1178,
    "endFrame": 1211,
    "tokens": [
      {
        "text": "menit",
        "highlight": false
      },
      {
        "text": "kemudian,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1211,
    "endFrame": 1243,
    "tokens": [
      {
        "text": "masuk",
        "highlight": false
      },
      {
        "text": "sebuah",
        "highlight": false
      },
      {
        "text": "pesan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1243,
    "endFrame": 1300,
    "tokens": [
      {
        "text": "balasan",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "aplikasiku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1309,
    "endFrame": 1362,
    "tokens": [
      {
        "text": "Mohon",
        "highlight": false
      },
      {
        "text": "maaf",
        "highlight": true
      },
      {
        "text": "sebesar-besarnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1362,
    "endFrame": 1423,
    "tokens": [
      {
        "text": "atas",
        "highlight": false
      },
      {
        "text": "keterlambatannya,",
        "highlight": false
      },
      {
        "text": "Pak.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1423,
    "endFrame": 1453,
    "tokens": [
      {
        "text": "Tadi",
        "highlight": false
      },
      {
        "text": "motor",
        "highlight": false
      },
      {
        "text": "saya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1453,
    "endFrame": 1494,
    "tokens": [
      {
        "text": "mogok",
        "highlight": true
      },
      {
        "text": "terendam",
        "highlight": false
      },
      {
        "text": "banjir",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1494,
    "endFrame": 1537,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "jalan",
        "highlight": false
      },
      {
        "text": "raya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1537,
    "endFrame": 1567,
    "tokens": [
      {
        "text": "saya",
        "highlight": false
      },
      {
        "text": "dorong",
        "highlight": true
      },
      {
        "text": "dua",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1567,
    "endFrame": 1610,
    "tokens": [
      {
        "text": "kilometer",
        "highlight": true
      },
      {
        "text": "supaya",
        "highlight": false
      },
      {
        "text": "paket",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1610,
    "endFrame": 1645,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "tetap",
        "highlight": false
      },
      {
        "text": "sampai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1645,
    "endFrame": 1672,
    "tokens": [
      {
        "text": "hari",
        "highlight": false
      },
      {
        "text": "ini.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1684,
    "endFrame": 1730,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "bawah",
        "highlight": false
      },
      {
        "text": "pesan",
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
    "startFrame": 1730,
    "endFrame": 1743,
    "tokens": [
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
    "startFrame": 1743,
    "endFrame": 1770,
    "tokens": [
      {
        "text": "foto",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "membuat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1770,
    "endFrame": 1828,
    "tokens": [
      {
        "text": "tenggorokanku",
        "highlight": false
      },
      {
        "text": "tercekat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1828,
    "endFrame": 1861,
    "tokens": [
      {
        "text": "Motor",
        "highlight": false
      },
      {
        "text": "kurir",
        "highlight": true
      },
      {
        "text": "penuh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1861,
    "endFrame": 1907,
    "tokens": [
      {
        "text": "paket",
        "highlight": true
      },
      {
        "text": "terendam",
        "highlight": false
      },
      {
        "text": "banjir",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1907,
    "endFrame": 1953,
    "tokens": [
      {
        "text": "setinggi",
        "highlight": false
      },
      {
        "text": "lutut...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1953,
    "endFrame": 1984,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "ia",
        "highlight": false
      },
      {
        "text": "mendorongnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1984,
    "endFrame": 2014,
    "tokens": [
      {
        "text": "sendirian",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "tengah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2014,
    "endFrame": 2047,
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
        "text": "tanpa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2047,
    "endFrame": 2076,
    "tokens": [
      {
        "text": "jas",
        "highlight": true
      },
      {
        "text": "hujan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2076,
    "endFrame": 2110,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "jaketnya",
        "highlight": false
      },
      {
        "text": "dipakai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2110,
    "endFrame": 2158,
    "tokens": [
      {
        "text": "membungkus",
        "highlight": false
      },
      {
        "text": "paketku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2158,
    "endFrame": 2201,
    "tokens": [
      {
        "text": "Tanganku",
        "highlight": false
      },
      {
        "text": "gemetar",
        "highlight": true
      },
      {
        "text": "menatap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2201,
    "endFrame": 2244,
    "tokens": [
      {
        "text": "kardus",
        "highlight": true
      },
      {
        "text": "yang",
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
    "startFrame": 2244,
    "endFrame": 2255,
    "tokens": [
      {
        "text": "kering",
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
    "startFrame": 2255,
    "endFrame": 2293,
    "tokens": [
      {
        "text": "atas",
        "highlight": false
      },
      {
        "text": "meja.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2293,
    "endFrame": 2317,
    "tokens": [
      {
        "text": "Satu",
        "highlight": true
      },
      {
        "text": "bintang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2317,
    "endFrame": 2345,
    "tokens": [
      {
        "text": "satu",
        "highlight": true
      },
      {
        "text": "dariku",
        "highlight": false
      },
      {
        "text": "bisa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2345,
    "endFrame": 2395,
    "tokens": [
      {
        "text": "memotong",
        "highlight": true
      },
      {
        "text": "gajinya...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2395,
    "endFrame": 2423,
    "tokens": [
      {
        "text": "padahal",
        "highlight": false
      },
      {
        "text": "ia",
        "highlight": false
      },
      {
        "text": "baru",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2423,
    "endFrame": 2466,
    "tokens": [
      {
        "text": "berjuang",
        "highlight": true
      },
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "kilometer",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2466,
    "endFrame": 2503,
    "tokens": [
      {
        "text": "demi",
        "highlight": false
      },
      {
        "text": "amanah.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2503,
    "endFrame": 2525,
    "tokens": [
      {
        "text": "Jangan",
        "highlight": false
      },
      {
        "text": "terlalu",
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
        "text": "cepat",
        "highlight": false
      },
      {
        "text": "marah",
        "highlight": true
      },
      {
        "text": "pada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2553,
    "endFrame": 2606,
    "tokens": [
      {
        "text": "keterlambatan",
        "highlight": false
      },
      {
        "text": "seseorang...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2606,
    "endFrame": 2630,
    "tokens": [
      {
        "text": "kita",
        "highlight": false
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
    "startFrame": 2630,
    "endFrame": 2662,
    "tokens": [
      {
        "text": "tahu",
        "highlight": false
      },
      {
        "text": "badai",
        "highlight": true
      },
      {
        "text": "apa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2662,
    "endFrame": 2671,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "baru",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2671,
    "endFrame": 2716,
    "tokens": [
      {
        "text": "ia",
        "highlight": false
      },
      {
        "text": "lewati.",
        "highlight": false
      }
    ]
  }
],
};
