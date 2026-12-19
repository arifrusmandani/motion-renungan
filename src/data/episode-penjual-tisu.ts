import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 16 (Sinematik V4 Dynamic Motion): "BAPAK PENJUAL TISU DI LAMPU MERAH" (D1)
 * - 3 Set 3D Hidup: Perempatan Lampu Merah + Sedan Kaca Turun -> Kabin Mobil Interior -> Emperan Ruko Hujan + Kucing Jalanan
 */
export const EPISODE_PENJUAL_TISU: EpisodeConfig = {
  id: 'PenjualTisu',
  title: {
    line1: 'PENJUAL TISU',
    line2: 'Di Lampu Merah Malam Itu',
  },
  coverThumbnail: {
    src: 'assets/covers/ep016-bg.png',
    badge: 'EP 16 • EMPATI SOSIAL',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/penjual-tisu/vo.mp3',
  bgmSrc: 'assets/penjual-tisu/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat Bapak Tisu membagi lauk nasi bungkus ke kucing jalanan sampai berjalan pincang
  bgmSilenceRange: [1394, 2137],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..171): Perempatan lampu merah senja, Bapak tua penjual tisu ===
    {
      id: 's01-perempatan-lampu-merah-sore',
      durationInFrames: 171,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'perempatanLampuMerahV4',
        lighting: 'v4TwilightStreetCinema',
        ep16WindowRollDown: false,
        camFrom: [-0.85, 1.62, 4.15],
        camTo: [-0.58, 1.42, 3.25],
        camArcX: 0.1,
        lookFrom: [-0.48, 1.52, -0.95],
        lookTo: [-0.18, 1.12, -0.15],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tisu-lampu-merah-1',
            role: 'bapakTisu',
            walkFrom: [-0.65, 0, -0.55],
            position: [-0.18, 0, 0.25],
            walkRotationYFrom: 0.45,
            rotationY: 1.15,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            walkFrames: [8, 95],
            propHeld: 'tissuePack',
            mood: 'warmSmile',
            headPitch: 0.08,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 171..395): Dari balik kaca mobil tertutup rapat, lambaian menolak ===
    {
      id: 's02-kabin-mobil-tolak-tisu',
      durationInFrames: 224,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kabinMobilInteriorV4',
        lighting: 'v4TwilightStreetCinema',
        ep16RainyNightOutside: false,
        camFrom: [1.08, 1.24, 0.85],
        camTo: [0.88, 1.18, 0.68],
        camArcX: -0.04,
        lookFrom: [-0.15, 1.04, 0.02],
        lookTo: [-0.22, 1.04, 0.04],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pengendara-tolak-kaca',
            role: 'anakDewasa',
            position: [0.28, 0, -0.08],
            rotationY: 0.05,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitDismissWave',
            mood: 'neutral',
            headYaw: 0.12,
            blinkOffset: 30,
          },
          {
            id: 'bapak-tisu-luar-kaca',
            role: 'bapakTisu',
            position: [-0.98, 0, 0.12],
            rotationY: 1.48,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'tissuePack',
            mood: 'warmSmile',
            headPitch: 0.14,
            blinkOffset: 48,
          },
        ],
      },
    },

    // === SHOT 3 (Global 395..591): Pikiran buruk pengendara, Bapak Tisu mundur sopan ===
    {
      id: 's03-bapak-mundur-sopan',
      durationInFrames: 196,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'perempatanLampuMerahV4',
        lighting: 'v4TwilightStreetCinema',
        ep16WindowRollDown: false,
        camFrom: [-0.78, 1.28, 1.95],
        camTo: [-0.95, 1.32, 2.28],
        camArcY: 0.03,
        lookFrom: [-0.22, 0.98, 0.22],
        lookTo: [-0.35, 0.96, 0.05],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tisu-senyum-sabar',
            role: 'bapakTisu',
            position: [-0.22, 0, 0.25],
            rotationY: 0.95,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'tissuePack',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 65, mood: 'warmSmile' },
            headPitch: 0.16,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 4 (Global 591..817): Malam hujan deras, terjebak macet depan deretan ruko ===
    {
      id: 's04-kabin-malam-hujan-macet',
      durationInFrames: 226,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kabinMobilInteriorV4',
        lighting: 'cozyNight',
        ep16RainyNightOutside: true,
        camFrom: [1.02, 1.24, 0.82],
        camTo: [0.78, 1.18, 0.62],
        camArcX: -0.05,
        lookFrom: [-0.24, 1.06, -0.05],
        lookTo: [-0.36, 1.08, -0.1],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pengendara-lihat-ruko-hujan',
            role: 'anakDewasa',
            position: [0.28, 0, -0.08],
            rotationY: 0.05,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitDriveGripWheel',
            mood: 'thoughtful',
            headYaw: -0.45,
            blinkOffset: 38,
          },
        ],
      },
    },

    // === SHOT 5 (Global 817..1052): Bapak Tisu duduk kedinginan hitung recehan dua ribuan kusut ===
    {
      id: 's05-emperan-ruko-hitung-receh',
      durationInFrames: 235,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'trotoarHujanKucingV4',
        lighting: 'v4WarmPorchSanctuary',
        ep16ShowCatAndRice: false,
        ep16RainIntensity: 1.0,
        camFrom: [0.42, 1.34, 2.48],
        camTo: [0.12, 1.18, 1.88],
        camArcX: -0.08,
        lookFrom: [-0.28, 0.86, -0.68],
        lookTo: [-0.28, 0.84, -0.72],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-hitung-receh',
            role: 'bapakTisu',
            position: [-0.26, 0, -0.72],
            rotationY: 0.12,
            scale: 0.96,
            posture: 'sitChair',
            action: 'standCountWallet',
            propHeld: 'leatherWallet',
            mood: 'thoughtful',
            headPitch: 0.24,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1052..1312): Pemulung basah kuyup lewat -> Bapak beri 1 pak tisu gratis! ===
    {
      id: 's06-beri-tisu-gratis-ke-pemulung',
      durationInFrames: 260,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'trotoarHujanKucingV4',
        lighting: 'v4WarmPorchSanctuary',
        ep16ShowCatAndRice: false,
        ep16RainIntensity: 0.95,
        camFrom: [0.18, 1.32, 2.38],
        camTo: [0.05, 1.26, 1.98],
        camArcY: 0.04,
        lookFrom: [0.12, 0.96, -0.42],
        lookTo: [0.12, 0.96, -0.42],
        fov: 43,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-kasih-tisu-tulus',
            role: 'bapakTisu',
            position: [-0.22, 0.14, -0.42],
            rotationY: 1.05,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'tissuePack',
            mood: 'warmSmile',
            headPitch: 0.06,
            blinkOffset: 24,
          },
          {
            id: 'pemulung-basah-terima',
            role: 'pemulungBasah',
            walkFrom: [1.05, 0.14, -0.28],
            position: [0.46, 0.14, -0.35],
            walkRotationYFrom: -1.15,
            rotationY: -1.18,
            scale: 0.96,
            posture: 'stand',
            action: 'standShiverWet',
            walkFrames: [4, 72],
            drippingWet: true,
            mood: 'surprised',
            moodAfter: { atLocalFrame: 125, mood: 'warmSmile' },
            headPitch: 0.1,
            blinkOffset: 50,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1312..1591): REVEAL — Membagi separuh lauk nasi bungkus ke kucing jalanan! ===
    {
      id: 's07-bagi-lauk-ke-kucing-jalanan',
      durationInFrames: 279,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'trotoarHujanKucingV4',
        lighting: 'v4WarmPorchSanctuary',
        ep16ShowCatAndRice: true,
        ep16CatEating: true,
        ep16RainIntensity: 0.8,
        camFrom: [0.55, 0.98, 1.62],
        camTo: [0.32, 0.84, 1.24],
        camArcX: -0.06,
        lookFrom: [0.05, 0.42, -0.36],
        lookTo: [0.12, 0.36, -0.28],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-bagi-nasi-kucing',
            role: 'bapakTisu',
            position: [-0.22, 0, -0.68],
            rotationY: 0.55,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitPetCatStep',
            mood: 'warmSmile',
            headPitch: 0.28,
            headYaw: 0.18,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1591..1864): Dialog lembut Bapak mengelus kucing "Rezeki hari ini kita bagi dua" ===
    {
      id: 's08-dialog-bapak-elus-kucing',
      durationInFrames: 273,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'trotoarHujanKucingV4',
        lighting: 'v4WarmPorchSanctuary',
        ep16ShowCatAndRice: true,
        ep16CatEating: true,
        ep16RainIntensity: 0.65,
        camFrom: [0.42, 1.06, 1.36],
        camTo: [0.26, 0.98, 1.12],
        camArcY: 0.03,
        lookFrom: [-0.02, 0.62, -0.45],
        lookTo: [-0.04, 0.64, -0.48],
        fov: 38,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-dialog-ke-meng',
            role: 'bapakTisu',
            position: [-0.22, 0, -0.68],
            rotationY: 0.52,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitPetCatStep',
            speakingWindows: [[118, 257]],
            mood: 'warmSmile',
            headPitch: 0.24,
            headYaw: 0.16,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 9 (Global 1864..2137): Hujan reda, Bapak berjalan pulang dengan satu kaki pincang ===
    {
      id: 's09-bapak-jalan-pulang-pincang',
      durationInFrames: 273,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'trotoarHujanKucingV4',
        lighting: 'v4TwilightStreetCinema',
        ep16ShowCatAndRice: false,
        ep16RainIntensity: 0.25,
        camFrom: [-1.18, 1.24, 2.15],
        camTo: [-0.62, 1.22, 1.88],
        camArcX: 0.08,
        lookFrom: [0.15, 0.88, -0.25],
        lookTo: [0.75, 0.88, -0.25],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-langkah-pincang',
            role: 'bapakTisu',
            walkFrom: [-0.25, 0.14, -0.25],
            position: [1.35, 0.14, -0.25],
            walkRotationYFrom: 1.52,
            rotationY: 1.52,
            scale: 0.96,
            posture: 'stand',
            action: 'walk',
            walkFrames: [25, 258],
            limpWalk: true,
            propHeld: 'tissuePack',
            mood: 'peacefulSavor',
            headPitch: 0.12,
            blinkOffset: 36,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2137..2412): Di balik setir hangat, pengendara tertampar malu & terharu ===
    {
      id: 's10-pengendara-tertampar-haru',
      durationInFrames: 275,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kabinMobilInteriorV4',
        lighting: 'cozyNight',
        ep16RainyNightOutside: true,
        camFrom: [0.76, 1.18, 0.92],
        camTo: [0.58, 1.14, 0.72],
        camArcY: 0.02,
        lookFrom: [0.24, 1.04, -0.05],
        lookTo: [0.26, 1.04, -0.06],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pengendara-berkaca-kaca',
            role: 'anakDewasa',
            position: [0.28, 0, -0.08],
            rotationY: 0.08,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitDriveGripWheel',
            mood: 'moved',
            teary: true,
            headPitch: 0.14,
            headYaw: -0.22,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2412..2618): Sore besoknya — Menurunkan kaca mobil lebar-lebar! ===
    {
      id: 's11-turunkan-kaca-mobil-sapa-hangat',
      durationInFrames: 206,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'perempatanLampuMerahV4',
        lighting: 'v4GoldenAfternoon',
        ep16WindowRollDown: true,
        ep16RollStartFrame: 85,
        camFrom: [-0.95, 1.32, 2.28],
        camTo: [-0.66, 1.26, 1.84],
        camArcX: 0.06,
        lookFrom: [0.08, 1.02, 0.25],
        lookTo: [0.16, 1.02, 0.28],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tisu-disapa-hangat',
            role: 'bapakTisu',
            position: [-0.14, 0, 0.28],
            rotationY: 1.28,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'tissuePack',
            mood: 'surprised',
            moodAfter: { atLocalFrame: 120, mood: 'happy' },
            blinkOffset: 16,
          },
          {
            id: 'pengendara-dalam-mobil-buka-kaca',
            role: 'anakDewasa',
            position: [0.58, -0.02, 0.28],
            rotationY: -1.45,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'leatherWallet',
            mood: 'warmSmile',
            blinkOffset: 44,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2618..2865, dissolve 12f -> 259f): Penutup hangat memanusiakan sesama ===
    {
      id: 's12-penutup-berjuang-terhormat',
      durationInFrames: 259,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'perempatanLampuMerahV4',
        lighting: 'v4GoldenAfternoon',
        ep16WindowRollDown: true,
        ep16RollStartFrame: -100,
        camFrom: [-0.62, 1.28, 1.82],
        camTo: [-0.85, 1.56, 3.15],
        camArcY: 0.08,
        lookFrom: [0.05, 0.98, 0.22],
        lookTo: [-0.1, 1.08, -0.2],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-senyum-syukur-akhir',
            role: 'bapakTisu',
            position: [-0.12, 0, 0.28],
            rotationY: 1.15,
            scale: 0.96,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'warmSmile',
            headPitch: 0.08,
            blinkOffset: 24,
          },
          {
            id: 'pengendara-senyum-akhir',
            role: 'anakDewasa',
            position: [0.58, -0.02, 0.28],
            rotationY: -1.45,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            blinkOffset: 52,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-lampu-merah-kabin-1',
      src: 'assets/penjual-tisu/sfx/traffic_idle_muffled_cabin.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-hujan-emperan-1',
      src: 'assets/penjual-tisu/sfx/rain_shop_porch_night.mp3',
      startFrame: 591,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-hujan-emperan-2',
      src: 'assets/penjual-tisu/sfx/rain_shop_porch_night.mp3',
      startFrame: 1011,
      durationInFrames: 380,
      volume: 0.38,
    },
    {
      id: 'sfx-buka-kertas-nasi',
      src: 'assets/penjual-tisu/sfx/wax_paper_rice_unwrap.mp3',
      startFrame: 1320,
      durationInFrames: 66,
      volume: 0.54,
    },
    {
      id: 'sfx-meong-kucing-halus',
      src: 'assets/penjual-tisu/sfx/gentle_kitten_meow_purr.mp3',
      startFrame: 1692,
      durationInFrames: 60,
      volume: 0.56,
    },
    {
      id: 'sfx-langkah-pincang-basah',
      src: 'assets/penjual-tisu/sfx/limping_wet_footsteps.mp3',
      startFrame: 1982,
      durationInFrames: 82,
      volume: 0.56,
    },
    {
      id: 'sfx-kaca-mobil-turun',
      src: 'assets/penjual-tisu/sfx/car_power_window_roll_down.mp3',
      startFrame: 2498,
      durationInFrames: 66,
      volume: 0.55,
    },
  ],
  words: [
  {
    "text": "HAMPIR",
    "startFrame": 4,
    "endFrame": 14
  },
  {
    "text": "TIAP",
    "startFrame": 14,
    "endFrame": 20
  },
  {
    "text": "SORE",
    "startFrame": 20,
    "endFrame": 29
  },
  {
    "text": "PULANG",
    "startFrame": 29,
    "endFrame": 35
  },
  {
    "text": "KANTOR",
    "startFrame": 35,
    "endFrame": 62
  },
  {
    "text": "AKU",
    "startFrame": 62,
    "endFrame": 68
  },
  {
    "text": "SELALU",
    "startFrame": 68,
    "endFrame": 78
  },
  {
    "text": "KETEMU",
    "startFrame": 78,
    "endFrame": 86
  },
  {
    "text": "BAPAK",
    "startFrame": 86,
    "endFrame": 93
  },
  {
    "text": "TUA",
    "startFrame": 93,
    "endFrame": 101
  },
  {
    "text": "YANG",
    "startFrame": 101,
    "endFrame": 108
  },
  {
    "text": "SAMA",
    "startFrame": 108,
    "endFrame": 118
  },
  {
    "text": "DI",
    "startFrame": 118,
    "endFrame": 123
  },
  {
    "text": "LAMPU",
    "startFrame": 123,
    "endFrame": 129,
    "highlight": true
  },
  {
    "text": "MERAH",
    "startFrame": 129,
    "endFrame": 135,
    "highlight": true
  },
  {
    "text": "PEREMPATAN",
    "startFrame": 135,
    "endFrame": 148
  },
  {
    "text": "INI",
    "startFrame": 148,
    "endFrame": 171
  },
  {
    "text": "BEGITU",
    "startFrame": 171,
    "endFrame": 182
  },
  {
    "text": "DIA",
    "startFrame": 182,
    "endFrame": 185
  },
  {
    "text": "MENDEKAT",
    "startFrame": 185,
    "endFrame": 205
  },
  {
    "text": "MENYODORKAN",
    "startFrame": 205,
    "endFrame": 226
  },
  {
    "text": "DUA",
    "startFrame": 226,
    "endFrame": 235,
    "highlight": true
  },
  {
    "text": "BUNGKUS",
    "startFrame": 235,
    "endFrame": 243
  },
  {
    "text": "TISU",
    "startFrame": 243,
    "endFrame": 266,
    "highlight": true
  },
  {
    "text": "TANGANKU",
    "startFrame": 266,
    "endFrame": 280
  },
  {
    "text": "SELALU",
    "startFrame": 280,
    "endFrame": 293
  },
  {
    "text": "REFLEKS",
    "startFrame": 293,
    "endFrame": 302
  },
  {
    "text": "MELAMBAI",
    "startFrame": 302,
    "endFrame": 316
  },
  {
    "text": "MENOLAK",
    "startFrame": 316,
    "endFrame": 329,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 329,
    "endFrame": 334
  },
  {
    "text": "BALIK",
    "startFrame": 334,
    "endFrame": 341
  },
  {
    "text": "KACA",
    "startFrame": 341,
    "endFrame": 351
  },
  {
    "text": "YANG",
    "startFrame": 351,
    "endFrame": 356
  },
  {
    "text": "TERTUTUP",
    "startFrame": 356,
    "endFrame": 371,
    "highlight": true
  },
  {
    "text": "RAPAT",
    "startFrame": 371,
    "endFrame": 395
  },
  {
    "text": "DALAM",
    "startFrame": 395,
    "endFrame": 403
  },
  {
    "text": "HATIKU",
    "startFrame": 403,
    "endFrame": 422
  },
  {
    "text": "SEMPAT",
    "startFrame": 422,
    "endFrame": 435
  },
  {
    "text": "TERLINTAS",
    "startFrame": 435,
    "endFrame": 447
  },
  {
    "text": "PIKIRAN",
    "startFrame": 447,
    "endFrame": 458
  },
  {
    "text": "BURUK",
    "startFrame": 458,
    "endFrame": 489,
    "highlight": true
  },
  {
    "text": "PALING",
    "startFrame": 489,
    "endFrame": 497
  },
  {
    "text": "CUMA",
    "startFrame": 497,
    "endFrame": 506
  },
  {
    "text": "JUAL",
    "startFrame": 506,
    "endFrame": 511
  },
  {
    "text": "RASA",
    "startFrame": 511,
    "endFrame": 519
  },
  {
    "text": "KASIHAN",
    "startFrame": 519,
    "endFrame": 534,
    "highlight": true
  },
  {
    "text": "SUPAYA",
    "startFrame": 534,
    "endFrame": 542
  },
  {
    "text": "DIKASIH",
    "startFrame": 542,
    "endFrame": 552
  },
  {
    "text": "UANG",
    "startFrame": 552,
    "endFrame": 557
  },
  {
    "text": "LEBIH",
    "startFrame": 557,
    "endFrame": 568
  },
  {
    "text": "SAMPAI",
    "startFrame": 591,
    "endFrame": 602
  },
  {
    "text": "SUATU",
    "startFrame": 602,
    "endFrame": 611
  },
  {
    "text": "MALAM",
    "startFrame": 611,
    "endFrame": 623
  },
  {
    "text": "HUJAN",
    "startFrame": 623,
    "endFrame": 638,
    "highlight": true
  },
  {
    "text": "TURUN",
    "startFrame": 638,
    "endFrame": 648
  },
  {
    "text": "DERAS",
    "startFrame": 648,
    "endFrame": 672
  },
  {
    "text": "DAN",
    "startFrame": 672,
    "endFrame": 675
  },
  {
    "text": "MOBILKU",
    "startFrame": 675,
    "endFrame": 691
  },
  {
    "text": "TERJEBAK",
    "startFrame": 691,
    "endFrame": 703
  },
  {
    "text": "MACET",
    "startFrame": 703,
    "endFrame": 718
  },
  {
    "text": "PANJANG",
    "startFrame": 718,
    "endFrame": 735
  },
  {
    "text": "TEPAT",
    "startFrame": 735,
    "endFrame": 747
  },
  {
    "text": "DI",
    "startFrame": 747,
    "endFrame": 750
  },
  {
    "text": "DEPAN",
    "startFrame": 750,
    "endFrame": 756
  },
  {
    "text": "DERETAN",
    "startFrame": 756,
    "endFrame": 769
  },
  {
    "text": "RUKO",
    "startFrame": 769,
    "endFrame": 777
  },
  {
    "text": "YANG",
    "startFrame": 777,
    "endFrame": 781
  },
  {
    "text": "SUDAH",
    "startFrame": 781,
    "endFrame": 787
  },
  {
    "text": "TUTUP",
    "startFrame": 787,
    "endFrame": 805
  },
  {
    "text": "DI",
    "startFrame": 817,
    "endFrame": 824
  },
  {
    "text": "TERAS",
    "startFrame": 824,
    "endFrame": 830
  },
  {
    "text": "SEMPIT",
    "startFrame": 830,
    "endFrame": 841
  },
  {
    "text": "RUKO",
    "startFrame": 841,
    "endFrame": 852
  },
  {
    "text": "ITU",
    "startFrame": 852,
    "endFrame": 872
  },
  {
    "text": "KULIHAT",
    "startFrame": 872,
    "endFrame": 884
  },
  {
    "text": "BAPAK",
    "startFrame": 884,
    "endFrame": 891
  },
  {
    "text": "PENJUAL",
    "startFrame": 891,
    "endFrame": 902
  },
  {
    "text": "TISU",
    "startFrame": 902,
    "endFrame": 910,
    "highlight": true
  },
  {
    "text": "TADI",
    "startFrame": 910,
    "endFrame": 927
  },
  {
    "text": "DUDUK",
    "startFrame": 927,
    "endFrame": 939
  },
  {
    "text": "KEDINGINAN",
    "startFrame": 939,
    "endFrame": 959,
    "highlight": true
  },
  {
    "text": "MENGHITUNG",
    "startFrame": 959,
    "endFrame": 972
  },
  {
    "text": "BEBERAPA",
    "startFrame": 972,
    "endFrame": 982
  },
  {
    "text": "LEMBAR",
    "startFrame": 982,
    "endFrame": 993
  },
  {
    "text": "UANG",
    "startFrame": 993,
    "endFrame": 999
  },
  {
    "text": "DUA",
    "startFrame": 999,
    "endFrame": 1003,
    "highlight": true
  },
  {
    "text": "RIBUAN",
    "startFrame": 1003,
    "endFrame": 1016
  },
  {
    "text": "YANG",
    "startFrame": 1016,
    "endFrame": 1020
  },
  {
    "text": "KUSUT",
    "startFrame": 1020,
    "endFrame": 1052,
    "highlight": true
  },
  {
    "text": "WAKTU",
    "startFrame": 1052,
    "endFrame": 1060
  },
  {
    "text": "SEORANG",
    "startFrame": 1060,
    "endFrame": 1069
  },
  {
    "text": "PEMULUNG",
    "startFrame": 1069,
    "endFrame": 1083,
    "highlight": true
  },
  {
    "text": "LEWAT",
    "startFrame": 1083,
    "endFrame": 1093
  },
  {
    "text": "SAMBIL",
    "startFrame": 1093,
    "endFrame": 1102
  },
  {
    "text": "MENGUSAP",
    "startFrame": 1102,
    "endFrame": 1113
  },
  {
    "text": "WAJAHNYA",
    "startFrame": 1113,
    "endFrame": 1128
  },
  {
    "text": "YANG",
    "startFrame": 1128,
    "endFrame": 1132
  },
  {
    "text": "BASAH",
    "startFrame": 1132,
    "endFrame": 1141,
    "highlight": true
  },
  {
    "text": "KUYUP",
    "startFrame": 1141,
    "endFrame": 1172
  },
  {
    "text": "BAPAK",
    "startFrame": 1172,
    "endFrame": 1180
  },
  {
    "text": "ITU",
    "startFrame": 1180,
    "endFrame": 1185
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1185,
    "endFrame": 1199
  },
  {
    "text": "MEMBERIKAN",
    "startFrame": 1199,
    "endFrame": 1211
  },
  {
    "text": "SATU",
    "startFrame": 1211,
    "endFrame": 1217
  },
  {
    "text": "PAK",
    "startFrame": 1217,
    "endFrame": 1222
  },
  {
    "text": "TISUNYA",
    "startFrame": 1222,
    "endFrame": 1236
  },
  {
    "text": "BEGITU",
    "startFrame": 1236,
    "endFrame": 1244
  },
  {
    "text": "SAJA",
    "startFrame": 1244,
    "endFrame": 1266
  },
  {
    "text": "TANPA",
    "startFrame": 1266,
    "endFrame": 1274,
    "highlight": true
  },
  {
    "text": "MINTA",
    "startFrame": 1274,
    "endFrame": 1280
  },
  {
    "text": "BAYARAN",
    "startFrame": 1280,
    "endFrame": 1299,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 1312,
    "endFrame": 1323
  },
  {
    "text": "DIA",
    "startFrame": 1323,
    "endFrame": 1328
  },
  {
    "text": "MEMBUKA",
    "startFrame": 1328,
    "endFrame": 1339
  },
  {
    "text": "SEBUNGKUS",
    "startFrame": 1339,
    "endFrame": 1353
  },
  {
    "text": "NASI",
    "startFrame": 1353,
    "endFrame": 1363
  },
  {
    "text": "SEDERHANA",
    "startFrame": 1363,
    "endFrame": 1394
  },
  {
    "text": "BUKANNYA",
    "startFrame": 1394,
    "endFrame": 1406
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1406,
    "endFrame": 1413
  },
  {
    "text": "MAKAN",
    "startFrame": 1413,
    "endFrame": 1443
  },
  {
    "text": "SEPARUH",
    "startFrame": 1443,
    "endFrame": 1455
  },
  {
    "text": "LAUK",
    "startFrame": 1455,
    "endFrame": 1462
  },
  {
    "text": "KECILNYA",
    "startFrame": 1462,
    "endFrame": 1483
  },
  {
    "text": "DIA",
    "startFrame": 1483,
    "endFrame": 1489
  },
  {
    "text": "TARUH",
    "startFrame": 1489,
    "endFrame": 1498
  },
  {
    "text": "PELAN",
    "startFrame": 1498,
    "endFrame": 1508
  },
  {
    "text": "KE",
    "startFrame": 1508,
    "endFrame": 1513
  },
  {
    "text": "DEPAN",
    "startFrame": 1513,
    "endFrame": 1522
  },
  {
    "text": "SEEKOR",
    "startFrame": 1522,
    "endFrame": 1531
  },
  {
    "text": "KUCING",
    "startFrame": 1531,
    "endFrame": 1541,
    "highlight": true
  },
  {
    "text": "JALANAN",
    "startFrame": 1541,
    "endFrame": 1553
  },
  {
    "text": "YANG",
    "startFrame": 1553,
    "endFrame": 1556
  },
  {
    "text": "KELAPARAN",
    "startFrame": 1556,
    "endFrame": 1572,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 1591,
    "endFrame": 1600
  },
  {
    "text": "MENGELUS",
    "startFrame": 1600,
    "endFrame": 1613
  },
  {
    "text": "KEPALA",
    "startFrame": 1613,
    "endFrame": 1621
  },
  {
    "text": "KUCING",
    "startFrame": 1621,
    "endFrame": 1629,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1629,
    "endFrame": 1653
  },
  {
    "text": "BIBIRNYA",
    "startFrame": 1653,
    "endFrame": 1668
  },
  {
    "text": "BERGUMAM",
    "startFrame": 1668,
    "endFrame": 1682
  },
  {
    "text": "PELAN",
    "startFrame": 1682,
    "endFrame": 1709
  },
  {
    "text": "MAKAN",
    "startFrame": 1709,
    "endFrame": 1718
  },
  {
    "text": "YANG",
    "startFrame": 1718,
    "endFrame": 1721
  },
  {
    "text": "KENYANG",
    "startFrame": 1721,
    "endFrame": 1734,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 1734,
    "endFrame": 1740
  },
  {
    "text": "MENG",
    "startFrame": 1753,
    "endFrame": 1783
  },
  {
    "text": "REZEKI",
    "startFrame": 1783,
    "endFrame": 1792
  },
  {
    "text": "BAPAK",
    "startFrame": 1792,
    "endFrame": 1804
  },
  {
    "text": "HARI",
    "startFrame": 1804,
    "endFrame": 1810
  },
  {
    "text": "INI",
    "startFrame": 1810,
    "endFrame": 1819
  },
  {
    "text": "KITA",
    "startFrame": 1819,
    "endFrame": 1825
  },
  {
    "text": "BAGI",
    "startFrame": 1825,
    "endFrame": 1831,
    "highlight": true
  },
  {
    "text": "DUA",
    "startFrame": 1831,
    "endFrame": 1848,
    "highlight": true
  },
  {
    "text": "BEGITU",
    "startFrame": 1864,
    "endFrame": 1876
  },
  {
    "text": "HUJAN",
    "startFrame": 1876,
    "endFrame": 1886,
    "highlight": true
  },
  {
    "text": "REDA",
    "startFrame": 1886,
    "endFrame": 1893
  },
  {
    "text": "SEDIKIT",
    "startFrame": 1893,
    "endFrame": 1919
  },
  {
    "text": "BAPAK",
    "startFrame": 1919,
    "endFrame": 1929
  },
  {
    "text": "ITU",
    "startFrame": 1929,
    "endFrame": 1934
  },
  {
    "text": "BANGKIT",
    "startFrame": 1934,
    "endFrame": 1947
  },
  {
    "text": "PELAN",
    "startFrame": 1947,
    "endFrame": 1980
  },
  {
    "text": "LALU",
    "startFrame": 1980,
    "endFrame": 1988
  },
  {
    "text": "BERJALAN",
    "startFrame": 1988,
    "endFrame": 2000
  },
  {
    "text": "PULANG",
    "startFrame": 2000,
    "endFrame": 2013
  },
  {
    "text": "MENYUSURI",
    "startFrame": 2013,
    "endFrame": 2027
  },
  {
    "text": "TROTOAR",
    "startFrame": 2027,
    "endFrame": 2040
  },
  {
    "text": "BASAH",
    "startFrame": 2040,
    "endFrame": 2057,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 2057,
    "endFrame": 2067
  },
  {
    "text": "SATU",
    "startFrame": 2067,
    "endFrame": 2078
  },
  {
    "text": "KAKI",
    "startFrame": 2078,
    "endFrame": 2087
  },
  {
    "text": "YANG",
    "startFrame": 2087,
    "endFrame": 2091
  },
  {
    "text": "DISERET",
    "startFrame": 2091,
    "endFrame": 2101
  },
  {
    "text": "PINCANG",
    "startFrame": 2101,
    "endFrame": 2126,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2137,
    "endFrame": 2141
  },
  {
    "text": "BALIK",
    "startFrame": 2141,
    "endFrame": 2148
  },
  {
    "text": "SETIR",
    "startFrame": 2148,
    "endFrame": 2156
  },
  {
    "text": "MOBIL",
    "startFrame": 2156,
    "endFrame": 2165
  },
  {
    "text": "YANG",
    "startFrame": 2165,
    "endFrame": 2169
  },
  {
    "text": "HANGAT",
    "startFrame": 2169,
    "endFrame": 2190
  },
  {
    "text": "DADAKU",
    "startFrame": 2190,
    "endFrame": 2203
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2203,
    "endFrame": 2218
  },
  {
    "text": "TERASA",
    "startFrame": 2218,
    "endFrame": 2227
  },
  {
    "text": "TERTAMPAR",
    "startFrame": 2227,
    "endFrame": 2245,
    "highlight": true
  },
  {
    "text": "ORANG",
    "startFrame": 2262,
    "endFrame": 2270
  },
  {
    "text": "YANG",
    "startFrame": 2270,
    "endFrame": 2275
  },
  {
    "text": "SELAMA",
    "startFrame": 2275,
    "endFrame": 2283
  },
  {
    "text": "INI",
    "startFrame": 2283,
    "endFrame": 2289
  },
  {
    "text": "KUPANDANG",
    "startFrame": 2289,
    "endFrame": 2300
  },
  {
    "text": "SEBELAH",
    "startFrame": 2300,
    "endFrame": 2309
  },
  {
    "text": "MATA",
    "startFrame": 2309,
    "endFrame": 2332
  },
  {
    "text": "JUSTRU",
    "startFrame": 2332,
    "endFrame": 2344
  },
  {
    "text": "JAUH",
    "startFrame": 2344,
    "endFrame": 2355
  },
  {
    "text": "LEBIH",
    "startFrame": 2355,
    "endFrame": 2361
  },
  {
    "text": "KAYA",
    "startFrame": 2361,
    "endFrame": 2368,
    "highlight": true
  },
  {
    "text": "HATINYA",
    "startFrame": 2368,
    "endFrame": 2378,
    "highlight": true
  },
  {
    "text": "DARIKU",
    "startFrame": 2378,
    "endFrame": 2397
  },
  {
    "text": "SORE",
    "startFrame": 2412,
    "endFrame": 2422
  },
  {
    "text": "BESOKNYA",
    "startFrame": 2422,
    "endFrame": 2437
  },
  {
    "text": "DI",
    "startFrame": 2437,
    "endFrame": 2440
  },
  {
    "text": "LAMPU",
    "startFrame": 2440,
    "endFrame": 2446,
    "highlight": true
  },
  {
    "text": "MERAH",
    "startFrame": 2446,
    "endFrame": 2455,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2455,
    "endFrame": 2459
  },
  {
    "text": "SAMA",
    "startFrame": 2459,
    "endFrame": 2489
  },
  {
    "text": "SEBELUM",
    "startFrame": 2489,
    "endFrame": 2496
  },
  {
    "text": "BAPAK",
    "startFrame": 2496,
    "endFrame": 2504
  },
  {
    "text": "ITU",
    "startFrame": 2504,
    "endFrame": 2509
  },
  {
    "text": "SEMPAT",
    "startFrame": 2509,
    "endFrame": 2516
  },
  {
    "text": "MENGETUK",
    "startFrame": 2516,
    "endFrame": 2539
  },
  {
    "text": "KUTURUNKAN",
    "startFrame": 2539,
    "endFrame": 2556,
    "highlight": true
  },
  {
    "text": "KACA",
    "startFrame": 2556,
    "endFrame": 2563
  },
  {
    "text": "MOBILKU",
    "startFrame": 2563,
    "endFrame": 2575
  },
  {
    "text": "LEBAR-LEBAR",
    "startFrame": 2575,
    "endFrame": 2606
  },
  {
    "text": "KADANG",
    "startFrame": 2618,
    "endFrame": 2637
  },
  {
    "text": "KITA",
    "startFrame": 2637,
    "endFrame": 2643
  },
  {
    "text": "TERLALU",
    "startFrame": 2643,
    "endFrame": 2651
  },
  {
    "text": "CEPAT",
    "startFrame": 2651,
    "endFrame": 2664
  },
  {
    "text": "MENILAI",
    "startFrame": 2664,
    "endFrame": 2674
  },
  {
    "text": "DARI",
    "startFrame": 2674,
    "endFrame": 2679
  },
  {
    "text": "BALIK",
    "startFrame": 2679,
    "endFrame": 2684
  },
  {
    "text": "KACA",
    "startFrame": 2684,
    "endFrame": 2712
  },
  {
    "text": "SAMPAI",
    "startFrame": 2712,
    "endFrame": 2719
  },
  {
    "text": "LUPA",
    "startFrame": 2719,
    "endFrame": 2732
  },
  {
    "text": "MEMANUSIAKAN",
    "startFrame": 2732,
    "endFrame": 2753,
    "highlight": true
  },
  {
    "text": "MEREKA",
    "startFrame": 2753,
    "endFrame": 2770
  },
  {
    "text": "YANG",
    "startFrame": 2770,
    "endFrame": 2776
  },
  {
    "text": "SEDANG",
    "startFrame": 2776,
    "endFrame": 2788
  },
  {
    "text": "BERJUANG",
    "startFrame": 2788,
    "endFrame": 2799
  },
  {
    "text": "DENGAN",
    "startFrame": 2799,
    "endFrame": 2806
  },
  {
    "text": "TERHORMAT",
    "startFrame": 2806,
    "endFrame": 2827,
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
        "text": "Hampir",
        "highlight": false
      },
      {
        "text": "tiap",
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
    "startFrame": 29,
    "endFrame": 62,
    "tokens": [
      {
        "text": "pulang",
        "highlight": false
      },
      {
        "text": "kantor,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 62,
    "endFrame": 86,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "ketemu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 86,
    "endFrame": 108,
    "tokens": [
      {
        "text": "bapak",
        "highlight": false
      },
      {
        "text": "tua",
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
    "startFrame": 108,
    "endFrame": 129,
    "tokens": [
      {
        "text": "sama",
        "highlight": false
      },
      {
        "text": "di",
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
    "startFrame": 129,
    "endFrame": 171,
    "tokens": [
      {
        "text": "merah",
        "highlight": true
      },
      {
        "text": "perempatan",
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
    "startFrame": 171,
    "endFrame": 185,
    "tokens": [
      {
        "text": "Begitu",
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
    "startFrame": 185,
    "endFrame": 235,
    "tokens": [
      {
        "text": "mendekat",
        "highlight": false
      },
      {
        "text": "menyodorkan",
        "highlight": false
      },
      {
        "text": "dua",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 235,
    "endFrame": 266,
    "tokens": [
      {
        "text": "bungkus",
        "highlight": false
      },
      {
        "text": "tisu,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 266,
    "endFrame": 302,
    "tokens": [
      {
        "text": "tanganku",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "refleks",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 302,
    "endFrame": 334,
    "tokens": [
      {
        "text": "melambai",
        "highlight": false
      },
      {
        "text": "menolak",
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
    "startFrame": 334,
    "endFrame": 356,
    "tokens": [
      {
        "text": "balik",
        "highlight": false
      },
      {
        "text": "kaca",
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
    "startFrame": 356,
    "endFrame": 395,
    "tokens": [
      {
        "text": "tertutup",
        "highlight": true
      },
      {
        "text": "rapat.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 395,
    "endFrame": 435,
    "tokens": [
      {
        "text": "Dalam",
        "highlight": false
      },
      {
        "text": "hatiku",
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
    "startFrame": 435,
    "endFrame": 489,
    "tokens": [
      {
        "text": "terlintas",
        "highlight": false
      },
      {
        "text": "pikiran",
        "highlight": false
      },
      {
        "text": "buruk...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 489,
    "endFrame": 511,
    "tokens": [
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "jual",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 511,
    "endFrame": 542,
    "tokens": [
      {
        "text": "rasa",
        "highlight": false
      },
      {
        "text": "kasihan",
        "highlight": true
      },
      {
        "text": "supaya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 542,
    "endFrame": 574,
    "tokens": [
      {
        "text": "dikasih",
        "highlight": false
      },
      {
        "text": "uang",
        "highlight": false
      },
      {
        "text": "lebih.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 591,
    "endFrame": 623,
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
        "text": "malam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 623,
    "endFrame": 672,
    "tokens": [
      {
        "text": "hujan",
        "highlight": true
      },
      {
        "text": "turun",
        "highlight": false
      },
      {
        "text": "deras,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 672,
    "endFrame": 703,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "mobilku",
        "highlight": false
      },
      {
        "text": "terjebak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 703,
    "endFrame": 747,
    "tokens": [
      {
        "text": "macet",
        "highlight": false
      },
      {
        "text": "panjang",
        "highlight": false
      },
      {
        "text": "tepat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 747,
    "endFrame": 769,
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
        "text": "deretan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 769,
    "endFrame": 781,
    "tokens": [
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
    "startFrame": 781,
    "endFrame": 811,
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
    "startFrame": 817,
    "endFrame": 841,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "teras",
        "highlight": false
      },
      {
        "text": "sempit",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 841,
    "endFrame": 872,
    "tokens": [
      {
        "text": "ruko",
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
    "startFrame": 872,
    "endFrame": 902,
    "tokens": [
      {
        "text": "kulihat",
        "highlight": false
      },
      {
        "text": "bapak",
        "highlight": false
      },
      {
        "text": "penjual",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 902,
    "endFrame": 939,
    "tokens": [
      {
        "text": "tisu",
        "highlight": true
      },
      {
        "text": "tadi",
        "highlight": false
      },
      {
        "text": "duduk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 939,
    "endFrame": 982,
    "tokens": [
      {
        "text": "kedinginan",
        "highlight": true
      },
      {
        "text": "menghitung",
        "highlight": false
      },
      {
        "text": "beberapa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 982,
    "endFrame": 1003,
    "tokens": [
      {
        "text": "lembar",
        "highlight": false
      },
      {
        "text": "uang",
        "highlight": false
      },
      {
        "text": "dua",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1003,
    "endFrame": 1052,
    "tokens": [
      {
        "text": "ribuan",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kusut.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1052,
    "endFrame": 1083,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "pemulung",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1083,
    "endFrame": 1113,
    "tokens": [
      {
        "text": "lewat",
        "highlight": false
      },
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "mengusap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1113,
    "endFrame": 1132,
    "tokens": [
      {
        "text": "wajahnya",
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
    "startFrame": 1132,
    "endFrame": 1172,
    "tokens": [
      {
        "text": "basah",
        "highlight": true
      },
      {
        "text": "kuyup...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1172,
    "endFrame": 1199,
    "tokens": [
      {
        "text": "bapak",
        "highlight": false
      },
      {
        "text": "itu",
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
    "startFrame": 1199,
    "endFrame": 1222,
    "tokens": [
      {
        "text": "memberikan",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "pak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1222,
    "endFrame": 1266,
    "tokens": [
      {
        "text": "tisunya",
        "highlight": false
      },
      {
        "text": "begitu",
        "highlight": false
      },
      {
        "text": "saja,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1266,
    "endFrame": 1305,
    "tokens": [
      {
        "text": "tanpa",
        "highlight": true
      },
      {
        "text": "minta",
        "highlight": false
      },
      {
        "text": "bayaran.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1312,
    "endFrame": 1339,
    "tokens": [
      {
        "text": "Lalu",
        "highlight": false
      },
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "membuka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1339,
    "endFrame": 1394,
    "tokens": [
      {
        "text": "sebungkus",
        "highlight": false
      },
      {
        "text": "nasi",
        "highlight": false
      },
      {
        "text": "sederhana.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1394,
    "endFrame": 1443,
    "tokens": [
      {
        "text": "Bukannya",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "makan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1443,
    "endFrame": 1483,
    "tokens": [
      {
        "text": "separuh",
        "highlight": false
      },
      {
        "text": "lauk",
        "highlight": false
      },
      {
        "text": "kecilnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1483,
    "endFrame": 1508,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "taruh",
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
    "startFrame": 1508,
    "endFrame": 1531,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "seekor",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1531,
    "endFrame": 1553,
    "tokens": [
      {
        "text": "kucing",
        "highlight": true
      },
      {
        "text": "jalanan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1553,
    "endFrame": 1578,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kelaparan.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1591,
    "endFrame": 1621,
    "tokens": [
      {
        "text": "Sambil",
        "highlight": false
      },
      {
        "text": "mengelus",
        "highlight": false
      },
      {
        "text": "kepala",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1621,
    "endFrame": 1653,
    "tokens": [
      {
        "text": "kucing",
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
    "startFrame": 1653,
    "endFrame": 1709,
    "tokens": [
      {
        "text": "bibirnya",
        "highlight": false
      },
      {
        "text": "bergumam",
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
    "startFrame": 1709,
    "endFrame": 1746,
    "tokens": [
      {
        "text": "Makan",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kenyang",
        "highlight": true
      },
      {
        "text": "ya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1753,
    "endFrame": 1783,
    "tokens": [
      {
        "text": "Meng...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1783,
    "endFrame": 1804,
    "tokens": [
      {
        "text": "rezeki",
        "highlight": false
      },
      {
        "text": "Bapak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1804,
    "endFrame": 1825,
    "tokens": [
      {
        "text": "hari",
        "highlight": false
      },
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "kita",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1825,
    "endFrame": 1854,
    "tokens": [
      {
        "text": "bagi",
        "highlight": true
      },
      {
        "text": "dua.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1864,
    "endFrame": 1886,
    "tokens": [
      {
        "text": "Begitu",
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
    "startFrame": 1886,
    "endFrame": 1919,
    "tokens": [
      {
        "text": "reda",
        "highlight": false
      },
      {
        "text": "sedikit,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1919,
    "endFrame": 1934,
    "tokens": [
      {
        "text": "bapak",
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
    "startFrame": 1934,
    "endFrame": 1980,
    "tokens": [
      {
        "text": "bangkit",
        "highlight": false
      },
      {
        "text": "pelan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1980,
    "endFrame": 2013,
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
        "text": "pulang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2013,
    "endFrame": 2057,
    "tokens": [
      {
        "text": "menyusuri",
        "highlight": false
      },
      {
        "text": "trotoar",
        "highlight": false
      },
      {
        "text": "basah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2057,
    "endFrame": 2087,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "kaki",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2087,
    "endFrame": 2132,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "diseret",
        "highlight": false
      },
      {
        "text": "pincang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2137,
    "endFrame": 2156,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "balik",
        "highlight": false
      },
      {
        "text": "setir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2156,
    "endFrame": 2190,
    "tokens": [
      {
        "text": "mobil",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "hangat,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2190,
    "endFrame": 2218,
    "tokens": [
      {
        "text": "dadaku",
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
    "startFrame": 2218,
    "endFrame": 2251,
    "tokens": [
      {
        "text": "terasa",
        "highlight": false
      },
      {
        "text": "tertampar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2262,
    "endFrame": 2275,
    "tokens": [
      {
        "text": "Orang",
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
    "startFrame": 2275,
    "endFrame": 2300,
    "tokens": [
      {
        "text": "selama",
        "highlight": false
      },
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "kupandang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2300,
    "endFrame": 2332,
    "tokens": [
      {
        "text": "sebelah",
        "highlight": false
      },
      {
        "text": "mata,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2332,
    "endFrame": 2361,
    "tokens": [
      {
        "text": "justru",
        "highlight": false
      },
      {
        "text": "jauh",
        "highlight": false
      },
      {
        "text": "lebih",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2361,
    "endFrame": 2403,
    "tokens": [
      {
        "text": "kaya",
        "highlight": true
      },
      {
        "text": "hatinya",
        "highlight": true
      },
      {
        "text": "dariku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2412,
    "endFrame": 2437,
    "tokens": [
      {
        "text": "Sore",
        "highlight": false
      },
      {
        "text": "besoknya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2437,
    "endFrame": 2455,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "lampu",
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
    "startFrame": 2455,
    "endFrame": 2489,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sama...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2489,
    "endFrame": 2509,
    "tokens": [
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "bapak",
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
    "startFrame": 2509,
    "endFrame": 2539,
    "tokens": [
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "mengetuk,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2539,
    "endFrame": 2563,
    "tokens": [
      {
        "text": "kuturunkan",
        "highlight": true
      },
      {
        "text": "kaca",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2563,
    "endFrame": 2612,
    "tokens": [
      {
        "text": "mobilku",
        "highlight": false
      },
      {
        "text": "lebar-lebar.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2618,
    "endFrame": 2651,
    "tokens": [
      {
        "text": "Kadang",
        "highlight": false
      },
      {
        "text": "kita",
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
    "startFrame": 2651,
    "endFrame": 2679,
    "tokens": [
      {
        "text": "cepat",
        "highlight": false
      },
      {
        "text": "menilai",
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
    "startFrame": 2679,
    "endFrame": 2712,
    "tokens": [
      {
        "text": "balik",
        "highlight": false
      },
      {
        "text": "kaca...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2712,
    "endFrame": 2753,
    "tokens": [
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "lupa",
        "highlight": false
      },
      {
        "text": "memanusiakan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2753,
    "endFrame": 2788,
    "tokens": [
      {
        "text": "mereka",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sedang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2788,
    "endFrame": 2841,
    "tokens": [
      {
        "text": "berjuang",
        "highlight": false
      },
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "terhormat.",
        "highlight": true
      }
    ]
  }
],
};
