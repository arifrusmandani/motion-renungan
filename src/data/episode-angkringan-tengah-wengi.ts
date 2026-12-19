import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 21 (Misteri Jawa + Haru V5 — Bahasa Indonesia Tutur Sepuh Kalem Ramah):
 * "ANGKRINGAN TENGAH HUTAN: WARUNG MALAM YANG TAK ADA DI PETA" (G3)
 * - Bahasa Indonesia natural dengan sapaan hangat Jawa (Mbah, Le, wedang jahe, matur nuwun) & pembawaan kalem ramah
 * - 3 Set 3D: Kabin Truk Malam/Fajar -> Gerobak Angkringan Teplok + Pohon Asem Besar -> Jalan Hutan Longsor Fajar
 */
export const EPISODE_ANGKRINGAN_TENGAH_WENGI: EpisodeConfig = {
  id: 'AngkringanTengahWengi',
  title: {
    line1: 'ANGKRINGAN TENGAH HUTAN',
    line2: 'Warung Malam yang Tak Ada di Peta',
  },
  coverThumbnail: {
    src: 'assets/covers/ep021-bg.png',
    badge: 'EP 21 • MISTERI JAWA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/angkringan-tengah-wengi/vo.mp3',
  bgmSrc: 'assets/angkringan-tengah-wengi/bgm.mp3',
  bgmVolume: 0.14,
  // Signature Silence Drop saat sopir turun subuh melihat warung angkringan & gerobak sudah lenyap total
  bgmSilenceRange: [1917, 2508],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..348): Kabin truk ekspedisi jam 01:42 — sopir sangat mengantuk di jalur hutan ===
    {
      id: 's01-kabin-truk-ngantuk-malam',
      durationInFrames: 348,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kabinTrukMalamAlasV4',
        lighting: 'v4RainyRoadHeadlight',
        ep21CabinTimeMode: 'midnightFog',
        ep21CabinMoving: true,
        camFrom: [-0.66, 1.24, 1.32],
        camTo: [-0.48, 1.18, 1.08],
        camArcX: 0.04,
        lookFrom: [0.18, 0.96, -0.04],
        lookTo: [0.22, 0.98, -0.06],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sopir-truk-ngantuk-1',
            role: 'sopirTrukJawa',
            position: [0.28, 0, -0.08],
            rotationY: 0.0,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitDriveGripWheel',
            mood: 'thoughtful',
            headPitch: 0.14,
            eyesClosedFrames: [195, 275],
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 348..624): Cahaya kuning teplok angkringan di bawah pohon asem besar ===
    {
      id: 's02-warung-angkringan-ngisor-wit-asem',
      durationInFrames: 276,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'angkringanTeplokAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep21ShowWarung: true,
        ep21WarungTimeMode: 'midnightFog',
        ep21ShowParkedTruck: true,
        camFrom: [-0.95, 1.46, 3.85],
        camTo: [-0.42, 1.36, 3.05],
        camArcX: 0.08,
        lookFrom: [-0.08, 0.98, -0.62],
        lookTo: [-0.32, 0.98, -0.78],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-angkringan-teplok-2',
            role: 'mbahAngkringanBlangkon',
            position: [-0.55, 0, -1.32],
            rotationY: 0.12,
            scale: 0.96,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 3 (Global 624..941): Sopir jalan mendekat ke gerobak — Kakek berblangkon berwajah teduh ===
    {
      id: 's03-sopir-mendekat-mbah-blangkon',
      durationInFrames: 317,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'angkringanTeplokAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep21ShowWarung: true,
        ep21WarungTimeMode: 'midnightFog',
        ep21ShowParkedTruck: true,
        camFrom: [-1.05, 1.34, 2.25],
        camTo: [-0.72, 1.28, 1.72],
        camArcX: 0.06,
        lookFrom: [-0.25, 1.02, -0.82],
        lookTo: [-0.46, 1.06, -1.18],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-angkringan-ayem-3',
            role: 'mbahAngkringanBlangkon',
            position: [-0.55, 0, -1.32],
            rotationY: 0.18,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'gelasWedangJahe',
            mood: 'warmSmile',
            blinkOffset: 20,
          },
          {
            id: 'sopir-jalan-angkringan-3',
            role: 'sopirTrukJawa',
            walkFrom: [0.92, 0, 0.45],
            position: [0.18, 0, 0.25],
            walkRotationYFrom: -1.25,
            rotationY: -2.45,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 175],
            mood: 'thoughtful',
            blinkOffset: 38,
          },
        ],
      },
    },

    // === SHOT 4 (Global 941..1319): Mbah menyuguhkan wedang jahe hangat — "Istirahat sebentar saja, Le..." ===
    {
      id: 's04-mbah-suguh-wedang-jahe-dialog',
      durationInFrames: 378,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'angkringanTeplokAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep21ShowWarung: true,
        ep21WarungTimeMode: 'midnightFog',
        ep21ShowParkedTruck: false,
        camFrom: [-0.96, 1.26, 0.85],
        camTo: [-0.78, 1.22, 0.45],
        camArcX: 0.04,
        lookFrom: [-0.52, 1.06, -1.25],
        lookTo: [-0.55, 1.08, -1.32],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'mbah-dialog-leren-4',
            role: 'mbahAngkringanBlangkon',
            position: [-0.55, 0, -1.32],
            rotationY: 0.22,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'gelasWedangJahe',
            speakingWindows: [[208, 364]],
            mood: 'warmSmile',
            headPitch: 0.05,
            blinkOffset: 28,
          },
          {
            id: 'sopir-duduk-bangku-4',
            role: 'sopirTrukJawa',
            position: [0.18, 0, 0.16],
            rotationY: -2.65,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            blinkOffset: 44,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1319..1612): Sopir minum wedang jahe lalu tertidur tenang di bangku kayu ===
    {
      id: 's05-sopir-ngombe-jahe-keturon',
      durationInFrames: 293,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'angkringanTeplokAlasV4',
        lighting: 'v4WarmPorchSanctuary',
        ep21ShowWarung: true,
        ep21WarungTimeMode: 'midnightFog',
        ep21ShowParkedTruck: true,
        camFrom: [-0.88, 1.24, 1.65],
        camTo: [-0.62, 1.16, 1.28],
        camArcY: 0.02,
        lookFrom: [-0.35, 0.94, 0.14],
        lookTo: [-0.38, 0.9, 0.14],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sopir-keturon-bangku-5',
            role: 'sopirTrukJawa',
            position: [-0.38, 0, 0.14],
            rotationY: -0.35,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'gelasWedangJahe',
            mood: 'peacefulSavor',
            headPitch: 0.22,
            eyesClosedFrames: [130, 288],
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1600..1917, dissolve 12f -> 317f): TIME-SKIP FAJAR SUBUH (04:48) — Kaget bangun di kabin truk! ===
    {
      id: 's06-kaget-tangi-kabin-subuh',
      durationInFrames: 317,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kabinTrukMalamAlasV4',
        lighting: 'v4RainySlateAfternoon',
        ep21CabinTimeMode: 'dawnMist',
        ep21CabinMoving: false,
        camFrom: [-0.68, 1.24, 1.34],
        camTo: [-0.48, 1.18, 1.08],
        camArcX: 0.03,
        lookFrom: [0.18, 0.96, -0.04],
        lookTo: [0.22, 0.98, -0.06],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sopir-kaget-tangi-6',
            role: 'sopirTrukJawa',
            position: [0.28, 0, -0.08],
            rotationY: 0.0,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitBedStartled',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 105, mood: 'surprised' },
            eyesClosedFrames: [0, 88],
            headYaw: 0.24,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1917..2197): Turun subuh — WARUNG ANGKRINGAN & GEROBAKNYA SUDAH TIDAK ADA! ===
    {
      id: 's07-warung-angkringan-ilang-total',
      durationInFrames: 280,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'angkringanTeplokAlasV4',
        lighting: 'v4RainySlateAfternoon',
        ep21ShowWarung: false,
        ep21WarungTimeMode: 'dawnEmpty',
        ep21ShowParkedTruck: true,
        camFrom: [0.68, 1.54, 3.25],
        camTo: [0.18, 1.42, 2.55],
        camArcX: -0.08,
        lookFrom: [-0.25, 1.04, -0.85],
        lookTo: [-0.45, 1.02, -0.95],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sopir-mrinding-warung-ilang-7',
            role: 'sopirTrukJawa',
            walkFrom: [0.85, 0, 0.55],
            position: [0.42, 0, 0.25],
            walkRotationYFrom: -1.35,
            rotationY: -2.2,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 105],
            mood: 'surprised',
            headYaw: 0.22,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2197..2509): Di bawah pohon asem cuma rumput basah & embun subuh ===
    {
      id: 's08-ngisor-wit-asem-mung-suket-teles',
      durationInFrames: 312,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'angkringanTeplokAlasV4',
        lighting: 'v4RainySlateAfternoon',
        ep21ShowWarung: false,
        ep21WarungTimeMode: 'dawnEmpty',
        ep21ShowParkedTruck: false,
        camFrom: [-1.45, 1.38, 1.95],
        camTo: [0.35, 1.44, 2.05],
        camArcZ: 0.14,
        lookFrom: [-0.65, 0.95, -1.35],
        lookTo: [-0.55, 1.05, -1.55],
        fov: 46,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 9 (Global 2509..2779): Lanjut nyetir di fajar subuh — belum sampai 100m langsung MENGEREM MENDADAK! ===
    {
      id: 's09-kabin-fajar-ngerem-ndadak',
      durationInFrames: 270,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kabinTrukMalamAlasV4',
        lighting: 'v4RainySlateAfternoon',
        ep21CabinTimeMode: 'dawnMist',
        ep21CabinMoving: true,
        camFrom: [-0.64, 1.22, 1.28],
        camTo: [-0.46, 1.18, 1.04],
        camArcY: 0.02,
        lookFrom: [0.18, 0.98, -0.04],
        lookTo: [0.22, 1.0, -0.06],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sopir-ngerem-ndadak-9',
            role: 'sopirTrukJawa',
            position: [0.28, 0, -0.08],
            rotationY: 0.0,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitDriveGripWheel',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 215, mood: 'surprised' },
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2779..3081): TWIST FAJAR — Tebing longsor & pohon tumbang menutup tikungan hutan! ===
    {
      id: 's10-twist-longsor-tikungan-alas',
      durationInFrames: 302,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanAlasLongsorFajarV4',
        lighting: 'v4RainySlateAfternoon',
        camFrom: [0.65, 1.82, 2.85],
        camTo: [0.18, 1.48, 1.65],
        camArcX: -0.08,
        lookFrom: [-0.15, 0.72, -2.25],
        lookTo: [-0.22, 0.68, -2.55],
        fov: 50,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 11 (Global 3081..3346): Sopir berkaca-kaca mengelus dada penuh syukur menatap longsoran ===
    {
      id: 's11-sopir-syukur-selamet-longsor',
      durationInFrames: 265,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanAlasLongsorFajarV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [-0.45, 1.36, 1.85],
        camTo: [-0.18, 1.3, 1.48],
        camArcX: 0.04,
        lookFrom: [0.22, 1.12, 0.45],
        lookTo: [0.24, 1.12, 0.45],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sopir-syukur-haru-11',
            role: 'sopirTrukJawa',
            position: [0.24, 0, 0.45],
            rotationY: -0.45,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.06,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 12 (Global 3334..3740, dissolve 12f -> 406f): FAJAR EMAS — Noleh penuh takzim ke Pohon Asem: "Matur nuwun ya, Mbah" ===
    {
      id: 's12-penutup-fajar-emas-matur-nuwun-mbah',
      durationInFrames: 406,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'angkringanTeplokAlasV4',
        lighting: 'v4GoldenAfternoon',
        ep21ShowWarung: false,
        ep21WarungTimeMode: 'goldenDawn',
        ep21ShowParkedTruck: true,
        camFrom: [0.55, 1.38, 2.15],
        camTo: [1.05, 1.68, 3.65],
        camArcY: 0.08,
        lookFrom: [-0.28, 1.08, -1.05],
        lookTo: [-0.52, 1.35, -1.75],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sopir-matur-nuwun-akhir-12',
            role: 'sopirTrukJawa',
            position: [0.32, 0, 0.35],
            rotationY: -2.15,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'warmSmile',
            headPitch: -0.06,
            blinkOffset: 30,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-truk-malam-1',
      src: 'assets/angkringan-tengah-wengi/sfx/truck_diesel_night_cabin.mp3',
      startFrame: 4,
      durationInFrames: 360,
      volume: 0.38,
    },
    {
      id: 'sfx-angkringan-arang-1',
      src: 'assets/angkringan-tengah-wengi/sfx/angkringan_charcoal_kettle.mp3',
      startFrame: 348,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-angkringan-arang-2',
      src: 'assets/angkringan-tengah-wengi/sfx/angkringan_charcoal_kettle.mp3',
      startFrame: 768,
      durationInFrames: 420,
      volume: 0.4,
    },
    {
      id: 'sfx-gelas-wedang-jahe',
      src: 'assets/angkringan-tengah-wengi/sfx/warm_sip_glass_place.mp3',
      startFrame: 1385,
      durationInFrames: 66,
      volume: 0.56,
    },
    {
      id: 'sfx-fajar-subuh-angin-1',
      src: 'assets/angkringan-tengah-wengi/sfx/dawn_village_breeze_rooster.mp3',
      startFrame: 1612,
      durationInFrames: 420,
      volume: 0.4,
    },
    {
      id: 'sfx-fajar-subuh-angin-2',
      src: 'assets/angkringan-tengah-wengi/sfx/dawn_village_breeze_rooster.mp3',
      startFrame: 2032,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-truk-rem-ndadak',
      src: 'assets/angkringan-tengah-wengi/sfx/truck_air_brake_sudden.mp3',
      startFrame: 2725,
      durationInFrames: 72,
      volume: 0.62,
    },
    {
      id: 'sfx-gong-syukur-fajar',
      src: 'assets/angkringan-tengah-wengi/sfx/mysterious_gamelan_dawn_swell.mp3',
      startFrame: 3355,
      durationInFrames: 96,
      volume: 0.58,
    },
    {
      id: 'sfx-fajar-emas-akhir',
      src: 'assets/angkringan-tengah-wengi/sfx/dawn_village_breeze_rooster.mp3',
      startFrame: 3280,
      durationInFrames: 420,
      volume: 0.36,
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
    "text": "HAMPIR",
    "startFrame": 26,
    "endFrame": 38
  },
  {
    "text": "JAM",
    "startFrame": 38,
    "endFrame": 46
  },
  {
    "text": "DUA",
    "startFrame": 46,
    "endFrame": 52,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 52,
    "endFrame": 82,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 82,
    "endFrame": 91
  },
  {
    "text": "MENYETIR",
    "startFrame": 91,
    "endFrame": 103
  },
  {
    "text": "TRUK",
    "startFrame": 103,
    "endFrame": 110,
    "highlight": true
  },
  {
    "text": "EKSPEDISI",
    "startFrame": 110,
    "endFrame": 133
  },
  {
    "text": "MELEWATI",
    "startFrame": 133,
    "endFrame": 150
  },
  {
    "text": "JALUR",
    "startFrame": 150,
    "endFrame": 159
  },
  {
    "text": "HUTAN",
    "startFrame": 159,
    "endFrame": 171,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 171,
    "endFrame": 175
  },
  {
    "text": "GELAP",
    "startFrame": 175,
    "endFrame": 189,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 189,
    "endFrame": 194
  },
  {
    "text": "SEPI",
    "startFrame": 194,
    "endFrame": 224
  },
  {
    "text": "MATAKU",
    "startFrame": 224,
    "endFrame": 239
  },
  {
    "text": "SUDAH",
    "startFrame": 239,
    "endFrame": 248
  },
  {
    "text": "BERAT",
    "startFrame": 248,
    "endFrame": 259
  },
  {
    "text": "SEKALI",
    "startFrame": 259,
    "endFrame": 285
  },
  {
    "text": "RASANYA",
    "startFrame": 285,
    "endFrame": 300
  },
  {
    "text": "HAMPIR",
    "startFrame": 300,
    "endFrame": 310
  },
  {
    "text": "TERTIDUR",
    "startFrame": 310,
    "endFrame": 348,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 348,
    "endFrame": 356
  },
  {
    "text": "MENCARI",
    "startFrame": 356,
    "endFrame": 370
  },
  {
    "text": "TEMPAT",
    "startFrame": 370,
    "endFrame": 378
  },
  {
    "text": "UNTUK",
    "startFrame": 378,
    "endFrame": 385
  },
  {
    "text": "BERHENTI",
    "startFrame": 385,
    "endFrame": 411
  },
  {
    "text": "TIBA-TIBA",
    "startFrame": 427,
    "endFrame": 453
  },
  {
    "text": "DI",
    "startFrame": 453,
    "endFrame": 457
  },
  {
    "text": "PINGGIR",
    "startFrame": 457,
    "endFrame": 467
  },
  {
    "text": "JALAN",
    "startFrame": 467,
    "endFrame": 478
  },
  {
    "text": "TAMPAK",
    "startFrame": 478,
    "endFrame": 490
  },
  {
    "text": "CAHAYA",
    "startFrame": 490,
    "endFrame": 502
  },
  {
    "text": "KUNING",
    "startFrame": 502,
    "endFrame": 511
  },
  {
    "text": "REMANG",
    "startFrame": 511,
    "endFrame": 525
  },
  {
    "text": "DARI",
    "startFrame": 525,
    "endFrame": 532
  },
  {
    "text": "WARUNG",
    "startFrame": 532,
    "endFrame": 541
  },
  {
    "text": "ANGKRINGAN",
    "startFrame": 541,
    "endFrame": 555,
    "highlight": true
  },
  {
    "text": "KECIL",
    "startFrame": 555,
    "endFrame": 569
  },
  {
    "text": "DI",
    "startFrame": 569,
    "endFrame": 573
  },
  {
    "text": "BAWAH",
    "startFrame": 573,
    "endFrame": 581
  },
  {
    "text": "POHON",
    "startFrame": 581,
    "endFrame": 590,
    "highlight": true
  },
  {
    "text": "ASEM",
    "startFrame": 590,
    "endFrame": 598,
    "highlight": true
  },
  {
    "text": "BESAR",
    "startFrame": 598,
    "endFrame": 613
  },
  {
    "text": "AKU",
    "startFrame": 628,
    "endFrame": 637
  },
  {
    "text": "LANGSUNG",
    "startFrame": 637,
    "endFrame": 649
  },
  {
    "text": "MENEPI",
    "startFrame": 649,
    "endFrame": 675
  },
  {
    "text": "LALU",
    "startFrame": 675,
    "endFrame": 685
  },
  {
    "text": "BERJALAN",
    "startFrame": 685,
    "endFrame": 700
  },
  {
    "text": "MENUJU",
    "startFrame": 700,
    "endFrame": 712
  },
  {
    "text": "GEROBAK",
    "startFrame": 712,
    "endFrame": 723
  },
  {
    "text": "ITU",
    "startFrame": 723,
    "endFrame": 751
  },
  {
    "text": "YANG",
    "startFrame": 751,
    "endFrame": 760
  },
  {
    "text": "BERJAGA",
    "startFrame": 760,
    "endFrame": 777
  },
  {
    "text": "SEORANG",
    "startFrame": 777,
    "endFrame": 788
  },
  {
    "text": "KAKEK",
    "startFrame": 788,
    "endFrame": 800
  },
  {
    "text": "BERBLANGKON",
    "startFrame": 800,
    "endFrame": 826,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 826,
    "endFrame": 831
  },
  {
    "text": "BERBAJU",
    "startFrame": 831,
    "endFrame": 846
  },
  {
    "text": "SURJAN",
    "startFrame": 846,
    "endFrame": 856,
    "highlight": true
  },
  {
    "text": "LAWAS",
    "startFrame": 856,
    "endFrame": 882
  },
  {
    "text": "WAJAHNYA",
    "startFrame": 882,
    "endFrame": 902
  },
  {
    "text": "TEDUH",
    "startFrame": 902,
    "endFrame": 913
  },
  {
    "text": "SEKALI",
    "startFrame": 913,
    "endFrame": 941
  },
  {
    "text": "BELUM",
    "startFrame": 941,
    "endFrame": 950
  },
  {
    "text": "SEMPAT",
    "startFrame": 950,
    "endFrame": 961
  },
  {
    "text": "AKU",
    "startFrame": 961,
    "endFrame": 966
  },
  {
    "text": "MEMESAN",
    "startFrame": 966,
    "endFrame": 991
  },
  {
    "text": "MBAH",
    "startFrame": 991,
    "endFrame": 998,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 998,
    "endFrame": 1007
  },
  {
    "text": "SUDAH",
    "startFrame": 1007,
    "endFrame": 1015
  },
  {
    "text": "MENYUGUHKAN",
    "startFrame": 1015,
    "endFrame": 1036
  },
  {
    "text": "SEGELAS",
    "startFrame": 1036,
    "endFrame": 1049
  },
  {
    "text": "WEDANG",
    "startFrame": 1049,
    "endFrame": 1059,
    "highlight": true
  },
  {
    "text": "JAHE",
    "startFrame": 1059,
    "endFrame": 1070,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 1070,
    "endFrame": 1087
  },
  {
    "text": "LALU",
    "startFrame": 1087,
    "endFrame": 1096
  },
  {
    "text": "BERKATA",
    "startFrame": 1096,
    "endFrame": 1110
  },
  {
    "text": "PELAN",
    "startFrame": 1110,
    "endFrame": 1136
  },
  {
    "text": "ISTIRAHAT",
    "startFrame": 1149,
    "endFrame": 1165,
    "highlight": true
  },
  {
    "text": "SEBENTAR",
    "startFrame": 1165,
    "endFrame": 1177
  },
  {
    "text": "SAJA",
    "startFrame": 1177,
    "endFrame": 1196
  },
  {
    "text": "LE",
    "startFrame": 1196,
    "endFrame": 1217,
    "highlight": true
  },
  {
    "text": "JALAN",
    "startFrame": 1217,
    "endFrame": 1224
  },
  {
    "text": "DI",
    "startFrame": 1224,
    "endFrame": 1228
  },
  {
    "text": "DEPAN",
    "startFrame": 1228,
    "endFrame": 1237
  },
  {
    "text": "LAGI",
    "startFrame": 1237,
    "endFrame": 1244
  },
  {
    "text": "GELAP",
    "startFrame": 1244,
    "endFrame": 1269,
    "highlight": true
  },
  {
    "text": "JANGAN",
    "startFrame": 1269,
    "endFrame": 1277
  },
  {
    "text": "BURU-BURU",
    "startFrame": 1277,
    "endFrame": 1303,
    "highlight": true
  },
  {
    "text": "ANEHNYA",
    "startFrame": 1323,
    "endFrame": 1356
  },
  {
    "text": "SETELAH",
    "startFrame": 1356,
    "endFrame": 1370
  },
  {
    "text": "MEMINUM",
    "startFrame": 1370,
    "endFrame": 1381
  },
  {
    "text": "WEDANG",
    "startFrame": 1381,
    "endFrame": 1393,
    "highlight": true
  },
  {
    "text": "JAHE",
    "startFrame": 1393,
    "endFrame": 1402,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 1402,
    "endFrame": 1411
  },
  {
    "text": "ITU",
    "startFrame": 1411,
    "endFrame": 1432
  },
  {
    "text": "BADANKU",
    "startFrame": 1432,
    "endFrame": 1451
  },
  {
    "text": "YANG",
    "startFrame": 1451,
    "endFrame": 1456
  },
  {
    "text": "TADINYA",
    "startFrame": 1456,
    "endFrame": 1467
  },
  {
    "text": "PEGAL",
    "startFrame": 1467,
    "endFrame": 1488
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1488,
    "endFrame": 1505
  },
  {
    "text": "TERASA",
    "startFrame": 1505,
    "endFrame": 1514
  },
  {
    "text": "NYAMAN",
    "startFrame": 1514,
    "endFrame": 1537
  },
  {
    "text": "LALU",
    "startFrame": 1537,
    "endFrame": 1551
  },
  {
    "text": "AKU",
    "startFrame": 1551,
    "endFrame": 1559
  },
  {
    "text": "TERTIDUR",
    "startFrame": 1559,
    "endFrame": 1572,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1572,
    "endFrame": 1577
  },
  {
    "text": "BANGKU",
    "startFrame": 1577,
    "endFrame": 1585
  },
  {
    "text": "KAYU",
    "startFrame": 1585,
    "endFrame": 1612
  },
  {
    "text": "SAAT",
    "startFrame": 1612,
    "endFrame": 1623
  },
  {
    "text": "MENDENGAR",
    "startFrame": 1623,
    "endFrame": 1637
  },
  {
    "text": "SAYUP-SAYUP",
    "startFrame": 1637,
    "endFrame": 1656
  },
  {
    "text": "ADZAN",
    "startFrame": 1656,
    "endFrame": 1665,
    "highlight": true
  },
  {
    "text": "SUBUH",
    "startFrame": 1665,
    "endFrame": 1686,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1686,
    "endFrame": 1695
  },
  {
    "text": "TERSENTAK",
    "startFrame": 1695,
    "endFrame": 1707
  },
  {
    "text": "BANGUN",
    "startFrame": 1707,
    "endFrame": 1735
  },
  {
    "text": "TERNYATA",
    "startFrame": 1735,
    "endFrame": 1756
  },
  {
    "text": "AKU",
    "startFrame": 1756,
    "endFrame": 1762
  },
  {
    "text": "SUDAH",
    "startFrame": 1762,
    "endFrame": 1774
  },
  {
    "text": "TIDUR",
    "startFrame": 1774,
    "endFrame": 1783
  },
  {
    "text": "DI",
    "startFrame": 1783,
    "endFrame": 1787
  },
  {
    "text": "DALAM",
    "startFrame": 1787,
    "endFrame": 1795
  },
  {
    "text": "KABIN",
    "startFrame": 1795,
    "endFrame": 1804,
    "highlight": true
  },
  {
    "text": "TRUKKU",
    "startFrame": 1804,
    "endFrame": 1816
  },
  {
    "text": "SENDIRI",
    "startFrame": 1816,
    "endFrame": 1836
  },
  {
    "text": "YANG",
    "startFrame": 1836,
    "endFrame": 1843
  },
  {
    "text": "TERPARKIR",
    "startFrame": 1843,
    "endFrame": 1857
  },
  {
    "text": "RAPI",
    "startFrame": 1857,
    "endFrame": 1868
  },
  {
    "text": "DI",
    "startFrame": 1868,
    "endFrame": 1872
  },
  {
    "text": "BAHU",
    "startFrame": 1872,
    "endFrame": 1879
  },
  {
    "text": "JALAN",
    "startFrame": 1879,
    "endFrame": 1905
  },
  {
    "text": "AKU",
    "startFrame": 1921,
    "endFrame": 1930
  },
  {
    "text": "BURU-BURU",
    "startFrame": 1930,
    "endFrame": 1947,
    "highlight": true
  },
  {
    "text": "TURUN",
    "startFrame": 1947,
    "endFrame": 1958
  },
  {
    "text": "HENDAK",
    "startFrame": 1958,
    "endFrame": 1968
  },
  {
    "text": "MEMBAYAR",
    "startFrame": 1968,
    "endFrame": 1982
  },
  {
    "text": "WEDANG",
    "startFrame": 1982,
    "endFrame": 1995,
    "highlight": true
  },
  {
    "text": "JAHE",
    "startFrame": 1995,
    "endFrame": 2004,
    "highlight": true
  },
  {
    "text": "TADI",
    "startFrame": 2004,
    "endFrame": 2031
  },
  {
    "text": "TAPI",
    "startFrame": 2031,
    "endFrame": 2039
  },
  {
    "text": "TENGKUKKU",
    "startFrame": 2039,
    "endFrame": 2059
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2059,
    "endFrame": 2070
  },
  {
    "text": "MERINDING",
    "startFrame": 2070,
    "endFrame": 2103,
    "highlight": true
  },
  {
    "text": "WARUNG",
    "startFrame": 2103,
    "endFrame": 2116
  },
  {
    "text": "ANGKRINGAN",
    "startFrame": 2116,
    "endFrame": 2133,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2133,
    "endFrame": 2138
  },
  {
    "text": "GEROBAKNYA",
    "startFrame": 2138,
    "endFrame": 2155
  },
  {
    "text": "SUDAH",
    "startFrame": 2155,
    "endFrame": 2163
  },
  {
    "text": "TIDAK",
    "startFrame": 2163,
    "endFrame": 2170,
    "highlight": true
  },
  {
    "text": "ADA",
    "startFrame": 2170,
    "endFrame": 2197,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2197,
    "endFrame": 2201
  },
  {
    "text": "BAWAH",
    "startFrame": 2201,
    "endFrame": 2209
  },
  {
    "text": "POHON",
    "startFrame": 2209,
    "endFrame": 2217,
    "highlight": true
  },
  {
    "text": "ASEM",
    "startFrame": 2217,
    "endFrame": 2226,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2226,
    "endFrame": 2239
  },
  {
    "text": "CUMA",
    "startFrame": 2239,
    "endFrame": 2249
  },
  {
    "text": "TERSISA",
    "startFrame": 2249,
    "endFrame": 2261
  },
  {
    "text": "RUMPUT",
    "startFrame": 2261,
    "endFrame": 2275
  },
  {
    "text": "BASAH",
    "startFrame": 2275,
    "endFrame": 2289
  },
  {
    "text": "DAN",
    "startFrame": 2289,
    "endFrame": 2294
  },
  {
    "text": "EMBUN",
    "startFrame": 2294,
    "endFrame": 2304,
    "highlight": true
  },
  {
    "text": "SUBUH",
    "startFrame": 2304,
    "endFrame": 2331,
    "highlight": true
  },
  {
    "text": "BAHKAN",
    "startFrame": 2331,
    "endFrame": 2345
  },
  {
    "text": "KULIHAT",
    "startFrame": 2345,
    "endFrame": 2357
  },
  {
    "text": "DI",
    "startFrame": 2357,
    "endFrame": 2362
  },
  {
    "text": "PETA",
    "startFrame": 2362,
    "endFrame": 2370,
    "highlight": true
  },
  {
    "text": "HP",
    "startFrame": 2370,
    "endFrame": 2393
  },
  {
    "text": "SEPANJANG",
    "startFrame": 2393,
    "endFrame": 2408
  },
  {
    "text": "JALUR",
    "startFrame": 2408,
    "endFrame": 2415
  },
  {
    "text": "HUTAN",
    "startFrame": 2415,
    "endFrame": 2427,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 2427,
    "endFrame": 2436
  },
  {
    "text": "MEMANG",
    "startFrame": 2436,
    "endFrame": 2445
  },
  {
    "text": "TAK",
    "startFrame": 2445,
    "endFrame": 2450
  },
  {
    "text": "PERNAH",
    "startFrame": 2450,
    "endFrame": 2462
  },
  {
    "text": "ADA",
    "startFrame": 2462,
    "endFrame": 2466,
    "highlight": true
  },
  {
    "text": "WARUNG",
    "startFrame": 2466,
    "endFrame": 2497
  },
  {
    "text": "SAMBIL",
    "startFrame": 2513,
    "endFrame": 2527
  },
  {
    "text": "SEDIKIT",
    "startFrame": 2527,
    "endFrame": 2539
  },
  {
    "text": "GEMETAR",
    "startFrame": 2539,
    "endFrame": 2564
  },
  {
    "text": "AKU",
    "startFrame": 2564,
    "endFrame": 2571
  },
  {
    "text": "KEMBALI",
    "startFrame": 2571,
    "endFrame": 2585
  },
  {
    "text": "MENJALANKAN",
    "startFrame": 2585,
    "endFrame": 2604
  },
  {
    "text": "TRUK",
    "startFrame": 2604,
    "endFrame": 2613,
    "highlight": true
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 2613,
    "endFrame": 2650
  },
  {
    "text": "BELUM",
    "startFrame": 2650,
    "endFrame": 2660
  },
  {
    "text": "SAMPAI",
    "startFrame": 2660,
    "endFrame": 2671
  },
  {
    "text": "SERATUS",
    "startFrame": 2671,
    "endFrame": 2681
  },
  {
    "text": "METER",
    "startFrame": 2681,
    "endFrame": 2692
  },
  {
    "text": "DI",
    "startFrame": 2692,
    "endFrame": 2697
  },
  {
    "text": "DEPAN",
    "startFrame": 2697,
    "endFrame": 2724
  },
  {
    "text": "AKU",
    "startFrame": 2724,
    "endFrame": 2730
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2730,
    "endFrame": 2740
  },
  {
    "text": "MENGEREM",
    "startFrame": 2740,
    "endFrame": 2752,
    "highlight": true
  },
  {
    "text": "MENDADAK",
    "startFrame": 2752,
    "endFrame": 2769,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2783,
    "endFrame": 2789
  },
  {
    "text": "TIKUNGAN",
    "startFrame": 2789,
    "endFrame": 2801
  },
  {
    "text": "HUTAN",
    "startFrame": 2801,
    "endFrame": 2811,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2811,
    "endFrame": 2830
  },
  {
    "text": "TEBING",
    "startFrame": 2830,
    "endFrame": 2843
  },
  {
    "text": "BARU",
    "startFrame": 2843,
    "endFrame": 2847
  },
  {
    "text": "SAJA",
    "startFrame": 2847,
    "endFrame": 2860
  },
  {
    "text": "LONGSOR",
    "startFrame": 2860,
    "endFrame": 2872,
    "highlight": true
  },
  {
    "text": "MENUTUP",
    "startFrame": 2872,
    "endFrame": 2886
  },
  {
    "text": "SEPARUH",
    "startFrame": 2886,
    "endFrame": 2897
  },
  {
    "text": "JALAN",
    "startFrame": 2897,
    "endFrame": 2925
  },
  {
    "text": "WARGA",
    "startFrame": 2925,
    "endFrame": 2937
  },
  {
    "text": "YANG",
    "startFrame": 2937,
    "endFrame": 2943
  },
  {
    "text": "BERJAGA",
    "startFrame": 2943,
    "endFrame": 2959
  },
  {
    "text": "BERCERITA",
    "startFrame": 2959,
    "endFrame": 2984
  },
  {
    "text": "LONGSORNYA",
    "startFrame": 2984,
    "endFrame": 3002
  },
  {
    "text": "TERJADI",
    "startFrame": 3002,
    "endFrame": 3016
  },
  {
    "text": "TEPAT",
    "startFrame": 3016,
    "endFrame": 3028
  },
  {
    "text": "JAM",
    "startFrame": 3028,
    "endFrame": 3034
  },
  {
    "text": "DUA",
    "startFrame": 3034,
    "endFrame": 3040,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 3040,
    "endFrame": 3065,
    "highlight": true
  },
  {
    "text": "PERSIS",
    "startFrame": 3085,
    "endFrame": 3101
  },
  {
    "text": "DI",
    "startFrame": 3101,
    "endFrame": 3106
  },
  {
    "text": "JAM",
    "startFrame": 3106,
    "endFrame": 3113
  },
  {
    "text": "SEHARUSNYA",
    "startFrame": 3113,
    "endFrame": 3130
  },
  {
    "text": "TRUKKU",
    "startFrame": 3130,
    "endFrame": 3141
  },
  {
    "text": "MELINTAS",
    "startFrame": 3141,
    "endFrame": 3157
  },
  {
    "text": "DI",
    "startFrame": 3157,
    "endFrame": 3161
  },
  {
    "text": "SANA",
    "startFrame": 3161,
    "endFrame": 3190
  },
  {
    "text": "KALAU",
    "startFrame": 3190,
    "endFrame": 3199
  },
  {
    "text": "TADI",
    "startFrame": 3199,
    "endFrame": 3209
  },
  {
    "text": "AKU",
    "startFrame": 3209,
    "endFrame": 3216
  },
  {
    "text": "TIDAK",
    "startFrame": 3216,
    "endFrame": 3226,
    "highlight": true
  },
  {
    "text": "SINGGAH",
    "startFrame": 3226,
    "endFrame": 3234
  },
  {
    "text": "DI",
    "startFrame": 3234,
    "endFrame": 3239
  },
  {
    "text": "ANGKRINGAN",
    "startFrame": 3239,
    "endFrame": 3253,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 3253,
    "endFrame": 3272
  },
  {
    "text": "ENTAH",
    "startFrame": 3272,
    "endFrame": 3278
  },
  {
    "text": "BAGAIMANA",
    "startFrame": 3278,
    "endFrame": 3295
  },
  {
    "text": "NASIBKU",
    "startFrame": 3295,
    "endFrame": 3308,
    "highlight": true
  },
  {
    "text": "SEKARANG",
    "startFrame": 3308,
    "endFrame": 3346
  },
  {
    "text": "AKU",
    "startFrame": 3346,
    "endFrame": 3355
  },
  {
    "text": "MENOLEH",
    "startFrame": 3355,
    "endFrame": 3368
  },
  {
    "text": "LAGI",
    "startFrame": 3368,
    "endFrame": 3376
  },
  {
    "text": "KE",
    "startFrame": 3376,
    "endFrame": 3382
  },
  {
    "text": "ARAH",
    "startFrame": 3382,
    "endFrame": 3388
  },
  {
    "text": "POHON",
    "startFrame": 3388,
    "endFrame": 3397,
    "highlight": true
  },
  {
    "text": "ASEM",
    "startFrame": 3397,
    "endFrame": 3410,
    "highlight": true
  },
  {
    "text": "BESAR",
    "startFrame": 3410,
    "endFrame": 3418
  },
  {
    "text": "DI",
    "startFrame": 3418,
    "endFrame": 3423
  },
  {
    "text": "BELAKANG",
    "startFrame": 3423,
    "endFrame": 3446
  },
  {
    "text": "LALU",
    "startFrame": 3446,
    "endFrame": 3457
  },
  {
    "text": "MENGUCAP",
    "startFrame": 3457,
    "endFrame": 3470
  },
  {
    "text": "PELAN",
    "startFrame": 3470,
    "endFrame": 3502
  },
  {
    "text": "MATUR",
    "startFrame": 3502,
    "endFrame": 3514,
    "highlight": true
  },
  {
    "text": "NUWUN",
    "startFrame": 3514,
    "endFrame": 3523,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 3523,
    "endFrame": 3528
  },
  {
    "text": "MBAH",
    "startFrame": 3528,
    "endFrame": 3560,
    "highlight": true
  },
  {
    "text": "TERKADANG",
    "startFrame": 3560,
    "endFrame": 3581
  },
  {
    "text": "PERTOLONGAN",
    "startFrame": 3581,
    "endFrame": 3598,
    "highlight": true
  },
  {
    "text": "TUHAN",
    "startFrame": 3598,
    "endFrame": 3610,
    "highlight": true
  },
  {
    "text": "DATANG",
    "startFrame": 3610,
    "endFrame": 3621
  },
  {
    "text": "LEWAT",
    "startFrame": 3621,
    "endFrame": 3629
  },
  {
    "text": "CARA",
    "startFrame": 3629,
    "endFrame": 3637
  },
  {
    "text": "YANG",
    "startFrame": 3637,
    "endFrame": 3643
  },
  {
    "text": "TAK",
    "startFrame": 3643,
    "endFrame": 3649
  },
  {
    "text": "PERNAH",
    "startFrame": 3649,
    "endFrame": 3659
  },
  {
    "text": "KITA",
    "startFrame": 3659,
    "endFrame": 3668
  },
  {
    "text": "DUGA",
    "startFrame": 3668,
    "endFrame": 3696,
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
        "text": "hampir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 38,
    "endFrame": 82,
    "tokens": [
      {
        "text": "jam",
        "highlight": false
      },
      {
        "text": "dua",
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
    "startFrame": 82,
    "endFrame": 110,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "menyetir",
        "highlight": false
      },
      {
        "text": "truk",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 110,
    "endFrame": 159,
    "tokens": [
      {
        "text": "ekspedisi",
        "highlight": false
      },
      {
        "text": "melewati",
        "highlight": false
      },
      {
        "text": "jalur",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 159,
    "endFrame": 189,
    "tokens": [
      {
        "text": "hutan",
        "highlight": true
      },
      {
        "text": "yang",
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
    "startFrame": 189,
    "endFrame": 224,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "sepi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 224,
    "endFrame": 248,
    "tokens": [
      {
        "text": "Mataku",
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
    "startFrame": 248,
    "endFrame": 285,
    "tokens": [
      {
        "text": "berat",
        "highlight": false
      },
      {
        "text": "sekali,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 285,
    "endFrame": 348,
    "tokens": [
      {
        "text": "rasanya",
        "highlight": false
      },
      {
        "text": "hampir",
        "highlight": false
      },
      {
        "text": "tertidur.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 348,
    "endFrame": 378,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "mencari",
        "highlight": false
      },
      {
        "text": "tempat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 378,
    "endFrame": 417,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "berhenti...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 427,
    "endFrame": 467,
    "tokens": [
      {
        "text": "tiba-tiba",
        "highlight": false
      },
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
    "startFrame": 467,
    "endFrame": 502,
    "tokens": [
      {
        "text": "jalan",
        "highlight": false
      },
      {
        "text": "tampak",
        "highlight": false
      },
      {
        "text": "cahaya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 502,
    "endFrame": 532,
    "tokens": [
      {
        "text": "kuning",
        "highlight": false
      },
      {
        "text": "remang",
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
    "startFrame": 532,
    "endFrame": 569,
    "tokens": [
      {
        "text": "warung",
        "highlight": false
      },
      {
        "text": "angkringan",
        "highlight": true
      },
      {
        "text": "kecil",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 569,
    "endFrame": 590,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "bawah",
        "highlight": false
      },
      {
        "text": "pohon",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 590,
    "endFrame": 619,
    "tokens": [
      {
        "text": "asem",
        "highlight": true
      },
      {
        "text": "besar.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 628,
    "endFrame": 675,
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
        "text": "menepi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 675,
    "endFrame": 712,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "berjalan",
        "highlight": false
      },
      {
        "text": "menuju",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 712,
    "endFrame": 751,
    "tokens": [
      {
        "text": "gerobak",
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
    "startFrame": 751,
    "endFrame": 788,
    "tokens": [
      {
        "text": "Yang",
        "highlight": false
      },
      {
        "text": "berjaga",
        "highlight": false
      },
      {
        "text": "seorang",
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
        "text": "kakek",
        "highlight": false
      },
      {
        "text": "berblangkon",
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
    "startFrame": 831,
    "endFrame": 882,
    "tokens": [
      {
        "text": "berbaju",
        "highlight": false
      },
      {
        "text": "surjan",
        "highlight": true
      },
      {
        "text": "lawas,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 882,
    "endFrame": 941,
    "tokens": [
      {
        "text": "wajahnya",
        "highlight": false
      },
      {
        "text": "teduh",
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
    "startFrame": 941,
    "endFrame": 966,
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
    "startFrame": 966,
    "endFrame": 1007,
    "tokens": [
      {
        "text": "memesan,",
        "highlight": false
      },
      {
        "text": "Mbah",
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
    "startFrame": 1007,
    "endFrame": 1049,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "menyuguhkan",
        "highlight": false
      },
      {
        "text": "segelas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1049,
    "endFrame": 1087,
    "tokens": [
      {
        "text": "wedang",
        "highlight": true
      },
      {
        "text": "jahe",
        "highlight": true
      },
      {
        "text": "hangat,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1087,
    "endFrame": 1142,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "berkata",
        "highlight": false
      },
      {
        "text": "pelan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1149,
    "endFrame": 1177,
    "tokens": [
      {
        "text": "Istirahat",
        "highlight": true
      },
      {
        "text": "sebentar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1177,
    "endFrame": 1217,
    "tokens": [
      {
        "text": "saja,",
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
    "startFrame": 1217,
    "endFrame": 1237,
    "tokens": [
      {
        "text": "jalan",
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
    "speaker": "dialogue",
    "startFrame": 1237,
    "endFrame": 1269,
    "tokens": [
      {
        "text": "lagi",
        "highlight": false
      },
      {
        "text": "gelap,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1269,
    "endFrame": 1309,
    "tokens": [
      {
        "text": "jangan",
        "highlight": false
      },
      {
        "text": "buru-buru.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1323,
    "endFrame": 1356,
    "tokens": [
      {
        "text": "Anehnya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1356,
    "endFrame": 1393,
    "tokens": [
      {
        "text": "setelah",
        "highlight": false
      },
      {
        "text": "meminum",
        "highlight": false
      },
      {
        "text": "wedang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1393,
    "endFrame": 1432,
    "tokens": [
      {
        "text": "jahe",
        "highlight": true
      },
      {
        "text": "hangat",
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
    "startFrame": 1432,
    "endFrame": 1456,
    "tokens": [
      {
        "text": "badanku",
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
    "startFrame": 1456,
    "endFrame": 1505,
    "tokens": [
      {
        "text": "tadinya",
        "highlight": false
      },
      {
        "text": "pegal",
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
    "startFrame": 1505,
    "endFrame": 1537,
    "tokens": [
      {
        "text": "terasa",
        "highlight": false
      },
      {
        "text": "nyaman,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1537,
    "endFrame": 1572,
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
        "text": "tertidur",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1572,
    "endFrame": 1612,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "bangku",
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
    "startFrame": 1612,
    "endFrame": 1656,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "mendengar",
        "highlight": false
      },
      {
        "text": "sayup-sayup",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1656,
    "endFrame": 1686,
    "tokens": [
      {
        "text": "adzan",
        "highlight": true
      },
      {
        "text": "subuh,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1686,
    "endFrame": 1735,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "tersentak",
        "highlight": false
      },
      {
        "text": "bangun...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1735,
    "endFrame": 1774,
    "tokens": [
      {
        "text": "ternyata",
        "highlight": false
      },
      {
        "text": "aku",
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
    "startFrame": 1774,
    "endFrame": 1795,
    "tokens": [
      {
        "text": "tidur",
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
    "startFrame": 1795,
    "endFrame": 1836,
    "tokens": [
      {
        "text": "kabin",
        "highlight": true
      },
      {
        "text": "trukku",
        "highlight": false
      },
      {
        "text": "sendiri",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1836,
    "endFrame": 1868,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "terparkir",
        "highlight": false
      },
      {
        "text": "rapi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1868,
    "endFrame": 1911,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "bahu",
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
    "startFrame": 1921,
    "endFrame": 1958,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "buru-buru",
        "highlight": true
      },
      {
        "text": "turun",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1958,
    "endFrame": 1995,
    "tokens": [
      {
        "text": "hendak",
        "highlight": false
      },
      {
        "text": "membayar",
        "highlight": false
      },
      {
        "text": "wedang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1995,
    "endFrame": 2031,
    "tokens": [
      {
        "text": "jahe",
        "highlight": true
      },
      {
        "text": "tadi...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2031,
    "endFrame": 2059,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "tengkukku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2059,
    "endFrame": 2103,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "merinding.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2103,
    "endFrame": 2133,
    "tokens": [
      {
        "text": "Warung",
        "highlight": false
      },
      {
        "text": "angkringan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2133,
    "endFrame": 2163,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "gerobaknya",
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
    "startFrame": 2163,
    "endFrame": 2197,
    "tokens": [
      {
        "text": "tidak",
        "highlight": true
      },
      {
        "text": "ada.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2197,
    "endFrame": 2217,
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
        "text": "pohon",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2217,
    "endFrame": 2249,
    "tokens": [
      {
        "text": "asem",
        "highlight": true
      },
      {
        "text": "itu",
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
    "startFrame": 2249,
    "endFrame": 2289,
    "tokens": [
      {
        "text": "tersisa",
        "highlight": false
      },
      {
        "text": "rumput",
        "highlight": false
      },
      {
        "text": "basah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2289,
    "endFrame": 2331,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "embun",
        "highlight": true
      },
      {
        "text": "subuh.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2331,
    "endFrame": 2362,
    "tokens": [
      {
        "text": "Bahkan",
        "highlight": false
      },
      {
        "text": "kulihat",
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
    "startFrame": 2362,
    "endFrame": 2393,
    "tokens": [
      {
        "text": "peta",
        "highlight": true
      },
      {
        "text": "HP,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2393,
    "endFrame": 2427,
    "tokens": [
      {
        "text": "sepanjang",
        "highlight": false
      },
      {
        "text": "jalur",
        "highlight": false
      },
      {
        "text": "hutan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2427,
    "endFrame": 2450,
    "tokens": [
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "memang",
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
    "startFrame": 2450,
    "endFrame": 2503,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": true
      },
      {
        "text": "warung.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2513,
    "endFrame": 2564,
    "tokens": [
      {
        "text": "Sambil",
        "highlight": false
      },
      {
        "text": "sedikit",
        "highlight": false
      },
      {
        "text": "gemetar,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2564,
    "endFrame": 2604,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "kembali",
        "highlight": false
      },
      {
        "text": "menjalankan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2604,
    "endFrame": 2650,
    "tokens": [
      {
        "text": "truk",
        "highlight": true
      },
      {
        "text": "pelan-pelan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2650,
    "endFrame": 2681,
    "tokens": [
      {
        "text": "Belum",
        "highlight": false
      },
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "seratus",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2681,
    "endFrame": 2724,
    "tokens": [
      {
        "text": "meter",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "depan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2724,
    "endFrame": 2740,
    "tokens": [
      {
        "text": "aku",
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
    "startFrame": 2740,
    "endFrame": 2775,
    "tokens": [
      {
        "text": "mengerem",
        "highlight": true
      },
      {
        "text": "mendadak!",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2783,
    "endFrame": 2830,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "tikungan",
        "highlight": false
      },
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
    "speaker": "narrator",
    "startFrame": 2830,
    "endFrame": 2847,
    "tokens": [
      {
        "text": "tebing",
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
    "startFrame": 2847,
    "endFrame": 2886,
    "tokens": [
      {
        "text": "saja",
        "highlight": false
      },
      {
        "text": "longsor",
        "highlight": true
      },
      {
        "text": "menutup",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2886,
    "endFrame": 2925,
    "tokens": [
      {
        "text": "separuh",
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
    "startFrame": 2925,
    "endFrame": 2959,
    "tokens": [
      {
        "text": "Warga",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "berjaga",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2959,
    "endFrame": 3016,
    "tokens": [
      {
        "text": "bercerita",
        "highlight": false
      },
      {
        "text": "longsornya",
        "highlight": false
      },
      {
        "text": "terjadi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3016,
    "endFrame": 3034,
    "tokens": [
      {
        "text": "tepat",
        "highlight": false
      },
      {
        "text": "jam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3034,
    "endFrame": 3071,
    "tokens": [
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "malam...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3085,
    "endFrame": 3113,
    "tokens": [
      {
        "text": "Persis",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "jam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3113,
    "endFrame": 3157,
    "tokens": [
      {
        "text": "seharusnya",
        "highlight": false
      },
      {
        "text": "trukku",
        "highlight": false
      },
      {
        "text": "melintas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3157,
    "endFrame": 3190,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sana.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3190,
    "endFrame": 3216,
    "tokens": [
      {
        "text": "Kalau",
        "highlight": false
      },
      {
        "text": "tadi",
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
    "startFrame": 3216,
    "endFrame": 3239,
    "tokens": [
      {
        "text": "tidak",
        "highlight": true
      },
      {
        "text": "singgah",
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
    "startFrame": 3239,
    "endFrame": 3272,
    "tokens": [
      {
        "text": "angkringan",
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
    "startFrame": 3272,
    "endFrame": 3295,
    "tokens": [
      {
        "text": "entah",
        "highlight": false
      },
      {
        "text": "bagaimana",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3295,
    "endFrame": 3346,
    "tokens": [
      {
        "text": "nasibku",
        "highlight": true
      },
      {
        "text": "sekarang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3346,
    "endFrame": 3376,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "menoleh",
        "highlight": false
      },
      {
        "text": "lagi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3376,
    "endFrame": 3397,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "arah",
        "highlight": false
      },
      {
        "text": "pohon",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3397,
    "endFrame": 3418,
    "tokens": [
      {
        "text": "asem",
        "highlight": true
      },
      {
        "text": "besar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3418,
    "endFrame": 3446,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "belakang,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3446,
    "endFrame": 3502,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "mengucap",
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
    "startFrame": 3502,
    "endFrame": 3560,
    "tokens": [
      {
        "text": "Matur",
        "highlight": true
      },
      {
        "text": "nuwun",
        "highlight": true
      },
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Mbah.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3560,
    "endFrame": 3610,
    "tokens": [
      {
        "text": "Terkadang",
        "highlight": false
      },
      {
        "text": "pertolongan",
        "highlight": true
      },
      {
        "text": "Tuhan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3610,
    "endFrame": 3637,
    "tokens": [
      {
        "text": "datang",
        "highlight": false
      },
      {
        "text": "lewat",
        "highlight": false
      },
      {
        "text": "cara",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3637,
    "endFrame": 3659,
    "tokens": [
      {
        "text": "yang",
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
    "startFrame": 3659,
    "endFrame": 3710,
    "tokens": [
      {
        "text": "kita",
        "highlight": false
      },
      {
        "text": "duga.",
        "highlight": true
      }
    ]
  }
],
};
