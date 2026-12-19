import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 20 (Renungan Persahabatan Sinematik V4 Dynamic Motion): "TEMAN YANG SELALU NOLAK DIAJAK NONGKRONG" (C1)
 * - 3 Set 3D Baru: Kafe Kampus Hangat -> Teras Minimarket Sore Hujan + Rak Galon -> Macro Isi Tas "OBAT IBU" & Uang Pas Rp 7.000
 */
export const EPISODE_TEMAN_NOLAK_NONGKRONG: EpisodeConfig = {
  id: 'TemanNolakNongkrong',
  title: {
    line1: 'SELALU NOLAK NONGKRONG',
    line2: 'Dikira Pelit, Ternyata...',
  },
  coverThumbnail: {
    src: 'assets/covers/ep020-bg.png',
    badge: 'EP 20 • PERSAHABATAN',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/teman-nolak-nongkrong/vo.mp3',
  bgmSrc: 'assets/teman-nolak-nongkrong/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat isi ransel Raka ("OBAT IBU" + Rp 7.000 pas) terlihat hingga dialog tulus Raka
  bgmSilenceRange: [1410, 2185],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..198): Kafe kampus hangat — 2 teman ngopi, 1 kursi kosong ===
    {
      id: 's01-kafe-kampus-kursi-kosong',
      durationInFrames: 198,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kafeKampusHangatV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [0.18, 1.56, 3.45],
        camTo: [0.0, 1.44, 2.95],
        camArcX: -0.06,
        lookFrom: [0.0, 1.02, -0.15],
        lookTo: [0.0, 1.0, -0.2],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'teman-kafe-a-1',
            role: 'temanKafeA',
            position: [-0.72, 0, 0.05],
            rotationY: Math.PI / 2,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitStirTea',
            mood: 'warmSmile',
            blinkOffset: 18,
          },
          {
            id: 'teman-kafe-b-1',
            role: 'temanKafeB',
            position: [0.72, 0, 0.05],
            rotationY: -Math.PI / 2,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'warmSmile',
            blinkOffset: 36,
          },
        ],
      },
    },

    // === SHOT 2 (Global 198..462): Raka berjas almamater nolak halus — "Duluan aja ya, aku lagi diet..." ===
    {
      id: 's02-raka-nolak-halus-senyum-canggung',
      durationInFrames: 264,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kafeKampusHangatV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [-0.55, 1.4, 2.25],
        camTo: [-0.18, 1.32, 1.78],
        camArcY: 0.03,
        lookFrom: [0.22, 1.06, -0.35],
        lookTo: [0.16, 1.06, -0.45],
        fov: 43,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-pamit-kafe-2',
            role: 'mahasiswaAlmamater',
            position: [0.15, 0, -0.58],
            rotationY: 0.18,
            scale: 0.98,
            posture: 'stand',
            action: 'sitDismissWave',
            wearBackpack: true,
            speakingWindows: [[154, 257]],
            mood: 'warmSmile',
            headPitch: 0.06,
            blinkOffset: 24,
          },
          {
            id: 'teman-kafe-a-2',
            role: 'temanKafeA',
            position: [-0.86, 0, 0.05],
            rotationY: 1.15,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            blinkOffset: 40,
          },
        ],
      },
    },

    // === SHOT 3 (Global 462..665): Dua teman berbisik skeptis mengira Raka pelit & perhitungan ===
    {
      id: 's03-teman-bisik-dikira-pelit',
      durationInFrames: 203,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kafeKampusHangatV4',
        lighting: 'v4RestaurantWarmModern',
        camFrom: [0.05, 1.38, 2.58],
        camTo: [0.0, 1.32, 2.24],
        camArcX: 0.04,
        lookFrom: [0.0, 0.98, 0.04],
        lookTo: [0.0, 0.98, 0.04],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'teman-kafe-a-3',
            role: 'temanKafeA',
            position: [-0.72, 0, 0.05],
            rotationY: 1.25,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'thoughtful',
            headYaw: -0.1,
            blinkOffset: 16,
          },
          {
            id: 'teman-kafe-b-3',
            role: 'temanKafeB',
            position: [0.72, 0, 0.05],
            rotationY: -1.25,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitSighLeanBack',
            mood: 'thoughtful',
            headYaw: 0.1,
            blinkOffset: 34,
          },
        ],
      },
    },

    // === SHOT 4 (Global 665..902): Sore hujan deras — Dua teman berteduh di minimarket, langkah terhenti ===
    {
      id: 's04-berteduh-minimarket-hujan-berhenti',
      durationInFrames: 237,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4RainySlateAfternoon',
        ep20RainIntensity: 1.0,
        ep20ShowBackpackOnBench: true,
        ep20ShowGorenganBag: false,
        camFrom: [-0.25, 1.48, 2.75],
        camTo: [0.22, 1.38, 2.22],
        camArcX: 0.08,
        lookFrom: [0.65, 1.08, 0.15],
        lookTo: [0.45, 1.08, 0.05],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'teman-kafe-a-berteduh-4',
            role: 'temanKafeA',
            walkFrom: [1.55, 0, 0.72],
            position: [0.68, 0, 0.28],
            walkRotationYFrom: -1.35,
            rotationY: -1.32,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 128],
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 155, mood: 'surprised' },
            blinkOffset: 22,
          },
          {
            id: 'teman-kafe-b-berteduh-4',
            role: 'temanKafeB',
            walkFrom: [1.98, 0, 0.42],
            position: [1.18, 0, 0.12],
            walkRotationYFrom: -1.35,
            rotationY: -1.28,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [14, 138],
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 162, mood: 'surprised' },
            blinkOffset: 40,
          },
        ],
      },
    },

    // === SHOT 5 (Global 902..1163): REVEAL — Raka masih pakai almamater basah mengangkat galon air biru! ===
    {
      id: 's05-raka-almamater-angkat-galon',
      durationInFrames: 261,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4RainySlateAfternoon',
        ep20RainIntensity: 1.0,
        ep20ShowBackpackOnBench: true,
        ep20ShowGorenganBag: false,
        camFrom: [0.35, 1.38, 2.28],
        camTo: [-0.22, 1.28, 1.72],
        camArcX: -0.06,
        lookFrom: [-0.62, 0.98, -0.35],
        lookTo: [-0.72, 0.96, -0.45],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-angkat-galon-5',
            role: 'mahasiswaAlmamater',
            walkFrom: [-0.18, 0, -0.05],
            position: [-0.72, 0, -0.35],
            walkRotationYFrom: -0.95,
            rotationY: -0.82,
            scale: 0.98,
            posture: 'stand',
            action: 'standCarryGallon',
            walkFrames: [10, 155],
            propHeld: 'galonAirBiru',
            drippingWet: true,
            mood: 'thoughtful',
            headPitch: 0.12,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1163..1410): Raka kerja paruh waktu jaga gudang & galon sambil tetap tersenyum sabar ===
    {
      id: 's06-raka-kerja-paruh-waktu-sabar',
      durationInFrames: 247,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4RainySlateAfternoon',
        ep20RainIntensity: 0.9,
        ep20ShowBackpackOnBench: true,
        ep20ShowGorenganBag: false,
        camFrom: [-0.12, 1.32, 1.68],
        camTo: [-0.35, 1.26, 1.36],
        camArcY: 0.03,
        lookFrom: [-0.55, 1.04, -0.32],
        lookTo: [-0.55, 1.06, -0.32],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-lap-keringat-6',
            role: 'mahasiswaAlmamater',
            position: [-0.58, 0, -0.34],
            rotationY: 0.35,
            scale: 0.98,
            posture: 'stand',
            action: 'standCarryGallon',
            propHeld: 'galonAirBiru',
            drippingWet: true,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 120, mood: 'warmSmile' },
            headPitch: 0.08,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1410..1625): Kamera mendekat ke ransel Raka yang setengah terbuka di bangku teras ===
    {
      id: 's07-ransel-raka-setengah-terbuka',
      durationInFrames: 215,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4RainySlateAfternoon',
        ep20RainIntensity: 0.8,
        ep20ShowBackpackOnBench: true,
        ep20ShowGorenganBag: false,
        camFrom: [0.65, 1.18, 1.28],
        camTo: [1.02, 0.96, 0.35],
        camArcX: 0.04,
        lookFrom: [1.15, 0.72, -0.58],
        lookTo: [1.24, 0.68, -0.6],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 8 (Global 1625..1881): TWIST MACRO ISI TAS — "OBAT IBU (3x1)" & Uang Pas Rp 5.000 + Rp 2.000! ===
    {
      id: 's08-macro-obat-ibu-uang-tujuh-ribu',
      durationInFrames: 256,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'isiTasObatMacroV4',
        lighting: 'overcastRain',
        camFrom: [0.04, 1.82, 0.88],
        camTo: [0.04, 1.54, 0.72],
        camArcY: -0.02,
        lookFrom: [0.04, 0.2, 0.08],
        lookTo: [0.04, 0.2, 0.08],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 9 (Global 1881..2185): Raka sadar dilihat teman, tersenyum tulus — "Habis ini langsung anter obat Ibu." ===
    {
      id: 's09-raka-senyum-tulus-anter-obat-ibu',
      durationInFrames: 304,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4RainySlateAfternoon',
        ep20RainIntensity: 0.65,
        ep20ShowBackpackOnBench: true,
        ep20ShowGorenganBag: false,
        camFrom: [0.22, 1.32, 1.62],
        camTo: [-0.08, 1.26, 1.28],
        camArcX: -0.04,
        lookFrom: [-0.45, 1.08, -0.25],
        lookTo: [-0.48, 1.1, -0.25],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-senyum-tulus-9',
            role: 'mahasiswaAlmamater',
            position: [-0.48, 0, -0.26],
            rotationY: 0.72,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            speakingWindows: [[184, 296]],
            mood: 'surprised',
            moodAfter: { atLocalFrame: 120, mood: 'warmSmile' },
            headPitch: 0.06,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2185..2455): Dua teman tertampar malu & berkaca-kaca menatap Raka ===
    {
      id: 's10-dua-teman-tertampar-malu',
      durationInFrames: 270,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4RainySlateAfternoon',
        ep20RainIntensity: 0.45,
        ep20ShowBackpackOnBench: true,
        ep20ShowGorenganBag: false,
        camFrom: [-0.15, 1.32, 1.68],
        camTo: [0.12, 1.26, 1.38],
        camArcX: 0.04,
        lookFrom: [0.78, 1.08, 0.18],
        lookTo: [0.82, 1.08, 0.18],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'teman-kafe-a-haru-10',
            role: 'temanKafeA',
            position: [0.58, 0, 0.22],
            rotationY: -0.82,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.14,
            blinkOffset: 18,
          },
          {
            id: 'teman-kafe-b-haru-10',
            role: 'temanKafeB',
            position: [1.08, 0, 0.08],
            rotationY: -0.95,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            mood: 'moved',
            teary: true,
            headPitch: 0.16,
            blinkOffset: 38,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2455..2718): Kedua teman maju ikut bantu angkat sisa galon bersama Raka! ===
    {
      id: 's11-bantu-angkat-galon-bareng',
      durationInFrames: 263,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4GoldenAfternoon',
        ep20RainIntensity: 0.18,
        ep20ShowBackpackOnBench: true,
        ep20ShowGorenganBag: false,
        camFrom: [0.35, 1.46, 2.75],
        camTo: [0.02, 1.38, 2.38],
        camArcX: -0.06,
        lookFrom: [-0.08, 1.0, -0.22],
        lookTo: [-0.12, 0.98, -0.25],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-senyum-dibantu-11',
            role: 'mahasiswaAlmamater',
            position: [-0.72, 0, -0.24],
            rotationY: 0.45,
            scale: 0.98,
            posture: 'stand',
            action: 'standCarryGallon',
            propHeld: 'galonAirBiru',
            mood: 'happy',
            blinkOffset: 20,
          },
          {
            id: 'teman-kafe-a-bantu-galon-11',
            role: 'temanKafeA',
            walkFrom: [0.68, 0, 0.14],
            position: [0.08, 0, -0.22],
            walkRotationYFrom: -1.15,
            rotationY: -0.45,
            scale: 0.98,
            posture: 'stand',
            action: 'standCarryGallon',
            walkFrames: [6, 115],
            propHeld: 'galonAirBiru',
            mood: 'warmSmile',
            blinkOffset: 36,
          },
          {
            id: 'teman-kafe-b-bantu-11',
            role: 'temanKafeB',
            walkFrom: [1.18, 0, 0.25],
            position: [0.68, 0, -0.08],
            walkRotationYFrom: -1.1,
            rotationY: -0.68,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [10, 125],
            mood: 'warmSmile',
            blinkOffset: 48,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2718..3026, dissolve 12f -> 320f): Penutup hangat — Duduk bareng makan gorengan di teras sore emas ===
    {
      id: 's12-penutup-makan-gorengan-bareng-teras',
      durationInFrames: 320,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'minimarketGalonHujanV4',
        lighting: 'v4GoldenAfternoon',
        ep20RainIntensity: 0.0,
        ep20ShowBackpackOnBench: false,
        ep20ShowGorenganBag: true,
        camFrom: [0.55, 1.28, 1.72],
        camTo: [0.32, 1.54, 3.05],
        camArcY: 0.08,
        lookFrom: [0.68, 0.94, -0.6],
        lookTo: [0.45, 1.04, -0.75],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'teman-kafe-a-akhir-12',
            role: 'temanKafeA',
            position: [0.16, 0, -0.6],
            rotationY: 0.22,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'warmSmile',
            blinkOffset: 16,
          },
          {
            id: 'raka-akhir-bahagia-12',
            role: 'mahasiswaAlmamater',
            position: [0.68, 0, -0.6],
            rotationY: 0.0,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'happy',
            blinkOffset: 30,
          },
          {
            id: 'teman-kafe-b-akhir-12',
            role: 'temanKafeB',
            position: [1.2, 0, -0.6],
            rotationY: -0.22,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            blinkOffset: 44,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-kafe-kampus-1',
      src: 'assets/teman-nolak-nongkrong/sfx/cafe_campus_chatter_ice.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-kafe-kampus-2',
      src: 'assets/teman-nolak-nongkrong/sfx/cafe_campus_chatter_ice.mp3',
      startFrame: 424,
      durationInFrames: 240,
      volume: 0.32,
    },
    {
      id: 'sfx-hujan-minimarket-1',
      src: 'assets/teman-nolak-nongkrong/sfx/rain_minimarket_canopy.mp3',
      startFrame: 665,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-pintu-minimarket-chime',
      src: 'assets/teman-nolak-nongkrong/sfx/minimarket_door_chime.mp3',
      startFrame: 720,
      durationInFrames: 60,
      volume: 0.48,
    },
    {
      id: 'sfx-galon-diangkat-thud',
      src: 'assets/teman-nolak-nongkrong/sfx/heavy_water_gallon_thud.mp3',
      startFrame: 965,
      durationInFrames: 66,
      volume: 0.56,
    },
    {
      id: 'sfx-hujan-minimarket-2',
      src: 'assets/teman-nolak-nongkrong/sfx/rain_minimarket_canopy.mp3',
      startFrame: 1085,
      durationInFrames: 325,
      volume: 0.36,
    },
    {
      id: 'sfx-ransel-terbuka',
      src: 'assets/teman-nolak-nongkrong/sfx/backpack_zipper_soft.mp3',
      startFrame: 1445,
      durationInFrames: 60,
      volume: 0.52,
    },
    {
      id: 'sfx-galon-bareng-thud',
      src: 'assets/teman-nolak-nongkrong/sfx/heavy_water_gallon_thud.mp3',
      startFrame: 2525,
      durationInFrames: 66,
      volume: 0.52,
    },
    {
      id: 'sfx-sore-reda-hangat',
      src: 'assets/teman-nolak-nongkrong/sfx/after_rain_evening_breeze.mp3',
      startFrame: 2660,
      durationInFrames: 380,
      volume: 0.38,
    },
  ],
  words: [
  {
    "text": "DI",
    "startFrame": 4,
    "endFrame": 10
  },
  {
    "text": "TONGKRONGAN",
    "startFrame": 10,
    "endFrame": 22
  },
  {
    "text": "KAMPUS",
    "startFrame": 22,
    "endFrame": 51
  },
  {
    "text": "ADA",
    "startFrame": 51,
    "endFrame": 57
  },
  {
    "text": "SATU",
    "startFrame": 57,
    "endFrame": 63
  },
  {
    "text": "TEMAN",
    "startFrame": 63,
    "endFrame": 70
  },
  {
    "text": "KAMI",
    "startFrame": 70,
    "endFrame": 80
  },
  {
    "text": "BERNAMA",
    "startFrame": 80,
    "endFrame": 91
  },
  {
    "text": "RAKA",
    "startFrame": 91,
    "endFrame": 110,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 110,
    "endFrame": 118
  },
  {
    "text": "HAMPIR",
    "startFrame": 118,
    "endFrame": 132
  },
  {
    "text": "NGGAK",
    "startFrame": 132,
    "endFrame": 140
  },
  {
    "text": "PERNAH",
    "startFrame": 140,
    "endFrame": 150
  },
  {
    "text": "MAU",
    "startFrame": 150,
    "endFrame": 156
  },
  {
    "text": "DIAJAK",
    "startFrame": 156,
    "endFrame": 164
  },
  {
    "text": "NONGKRONG",
    "startFrame": 164,
    "endFrame": 176,
    "highlight": true
  },
  {
    "text": "KE",
    "startFrame": 176,
    "endFrame": 180
  },
  {
    "text": "KAFE",
    "startFrame": 180,
    "endFrame": 190,
    "highlight": true
  },
  {
    "text": "TIAP",
    "startFrame": 205,
    "endFrame": 212
  },
  {
    "text": "PULANG",
    "startFrame": 212,
    "endFrame": 223,
    "highlight": true
  },
  {
    "text": "KELAS",
    "startFrame": 223,
    "endFrame": 229
  },
  {
    "text": "KAMI",
    "startFrame": 229,
    "endFrame": 236
  },
  {
    "text": "AJAK",
    "startFrame": 236,
    "endFrame": 242
  },
  {
    "text": "NGOPI",
    "startFrame": 242,
    "endFrame": 264
  },
  {
    "text": "JAWABANNYA",
    "startFrame": 264,
    "endFrame": 281
  },
  {
    "text": "SELALU",
    "startFrame": 281,
    "endFrame": 291
  },
  {
    "text": "SAMA",
    "startFrame": 291,
    "endFrame": 307
  },
  {
    "text": "SAMBIL",
    "startFrame": 307,
    "endFrame": 315
  },
  {
    "text": "SENYUM",
    "startFrame": 315,
    "endFrame": 322
  },
  {
    "text": "CANGGUNG",
    "startFrame": 322,
    "endFrame": 352
  },
  {
    "text": "DULUAN",
    "startFrame": 352,
    "endFrame": 364
  },
  {
    "text": "AJA",
    "startFrame": 364,
    "endFrame": 373
  },
  {
    "text": "YA",
    "startFrame": 373,
    "endFrame": 390
  },
  {
    "text": "AKU",
    "startFrame": 390,
    "endFrame": 396
  },
  {
    "text": "LAGI",
    "startFrame": 396,
    "endFrame": 408
  },
  {
    "text": "DIET",
    "startFrame": 408,
    "endFrame": 414,
    "highlight": true
  },
  {
    "text": "SAMA",
    "startFrame": 414,
    "endFrame": 420
  },
  {
    "text": "NGURANGIN",
    "startFrame": 420,
    "endFrame": 431
  },
  {
    "text": "KOPI",
    "startFrame": 431,
    "endFrame": 445,
    "highlight": true
  },
  {
    "text": "NIH",
    "startFrame": 445,
    "endFrame": 455
  },
  {
    "text": "LAMA-LAMA",
    "startFrame": 468,
    "endFrame": 481
  },
  {
    "text": "KAMI",
    "startFrame": 481,
    "endFrame": 488
  },
  {
    "text": "SEMPAT",
    "startFrame": 488,
    "endFrame": 496
  },
  {
    "text": "BERBISIK",
    "startFrame": 496,
    "endFrame": 509
  },
  {
    "text": "DI",
    "startFrame": 509,
    "endFrame": 512
  },
  {
    "text": "BELAKANG",
    "startFrame": 512,
    "endFrame": 543
  },
  {
    "text": "DIKIRA",
    "startFrame": 543,
    "endFrame": 552
  },
  {
    "text": "RAKA",
    "startFrame": 552,
    "endFrame": 560,
    "highlight": true
  },
  {
    "text": "CUMA",
    "startFrame": 560,
    "endFrame": 567
  },
  {
    "text": "PELIT",
    "startFrame": 567,
    "endFrame": 586,
    "highlight": true
  },
  {
    "text": "PERHITUNGAN",
    "startFrame": 586,
    "endFrame": 615,
    "highlight": true
  },
  {
    "text": "ATAU",
    "startFrame": 615,
    "endFrame": 620
  },
  {
    "text": "MALAS",
    "startFrame": 620,
    "endFrame": 631
  },
  {
    "text": "BERGAUL",
    "startFrame": 631,
    "endFrame": 641
  },
  {
    "text": "SAMA",
    "startFrame": 641,
    "endFrame": 646
  },
  {
    "text": "KAMI",
    "startFrame": 646,
    "endFrame": 656
  },
  {
    "text": "SAMPAI",
    "startFrame": 673,
    "endFrame": 681
  },
  {
    "text": "SUATU",
    "startFrame": 681,
    "endFrame": 690
  },
  {
    "text": "SORE",
    "startFrame": 690,
    "endFrame": 704
  },
  {
    "text": "HUJAN",
    "startFrame": 704,
    "endFrame": 717,
    "highlight": true
  },
  {
    "text": "TURUN",
    "startFrame": 717,
    "endFrame": 726
  },
  {
    "text": "DERAS",
    "startFrame": 726,
    "endFrame": 740
  },
  {
    "text": "BANGET",
    "startFrame": 740,
    "endFrame": 761
  },
  {
    "text": "WAKTU",
    "startFrame": 761,
    "endFrame": 770,
    "highlight": true
  },
  {
    "text": "KAMI",
    "startFrame": 770,
    "endFrame": 776
  },
  {
    "text": "BERTEDUH",
    "startFrame": 776,
    "endFrame": 788
  },
  {
    "text": "DI",
    "startFrame": 788,
    "endFrame": 791
  },
  {
    "text": "DEPAN",
    "startFrame": 791,
    "endFrame": 800
  },
  {
    "text": "MINIMARKET",
    "startFrame": 800,
    "endFrame": 814,
    "highlight": true
  },
  {
    "text": "UJUNG",
    "startFrame": 814,
    "endFrame": 821
  },
  {
    "text": "JALAN",
    "startFrame": 821,
    "endFrame": 847
  },
  {
    "text": "LANGKAH",
    "startFrame": 847,
    "endFrame": 855
  },
  {
    "text": "KAMI",
    "startFrame": 855,
    "endFrame": 864
  },
  {
    "text": "MENDADAK",
    "startFrame": 864,
    "endFrame": 876
  },
  {
    "text": "BERHENTI",
    "startFrame": 876,
    "endFrame": 895,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 908,
    "endFrame": 914
  },
  {
    "text": "DEPAN",
    "startFrame": 914,
    "endFrame": 921
  },
  {
    "text": "RAK",
    "startFrame": 921,
    "endFrame": 927
  },
  {
    "text": "GALON",
    "startFrame": 927,
    "endFrame": 933,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 933,
    "endFrame": 954
  },
  {
    "text": "KAMI",
    "startFrame": 954,
    "endFrame": 961
  },
  {
    "text": "LIHAT",
    "startFrame": 961,
    "endFrame": 968
  },
  {
    "text": "RAKA",
    "startFrame": 968,
    "endFrame": 999,
    "highlight": true
  },
  {
    "text": "MASIH",
    "startFrame": 999,
    "endFrame": 1004
  },
  {
    "text": "LENGKAP",
    "startFrame": 1004,
    "endFrame": 1016
  },
  {
    "text": "PAKAI",
    "startFrame": 1016,
    "endFrame": 1023
  },
  {
    "text": "JAS",
    "startFrame": 1023,
    "endFrame": 1028
  },
  {
    "text": "ALMAMATER",
    "startFrame": 1028,
    "endFrame": 1041,
    "highlight": true
  },
  {
    "text": "KAMPUS",
    "startFrame": 1041,
    "endFrame": 1054
  },
  {
    "text": "YANG",
    "startFrame": 1054,
    "endFrame": 1058
  },
  {
    "text": "UJUNGNYA",
    "startFrame": 1058,
    "endFrame": 1071
  },
  {
    "text": "BASAH",
    "startFrame": 1071,
    "endFrame": 1094,
    "highlight": true
  },
  {
    "text": "SEDANG",
    "startFrame": 1094,
    "endFrame": 1099
  },
  {
    "text": "MENGANGKAT",
    "startFrame": 1099,
    "endFrame": 1113
  },
  {
    "text": "GALON",
    "startFrame": 1113,
    "endFrame": 1121,
    "highlight": true
  },
  {
    "text": "AIR",
    "startFrame": 1121,
    "endFrame": 1132
  },
  {
    "text": "SATU",
    "startFrame": 1132,
    "endFrame": 1141
  },
  {
    "text": "PER",
    "startFrame": 1141,
    "endFrame": 1146
  },
  {
    "text": "SATU",
    "startFrame": 1146,
    "endFrame": 1155
  },
  {
    "text": "DIA",
    "startFrame": 1170,
    "endFrame": 1179
  },
  {
    "text": "KERJA",
    "startFrame": 1179,
    "endFrame": 1185
  },
  {
    "text": "PARUH",
    "startFrame": 1185,
    "endFrame": 1190,
    "highlight": true
  },
  {
    "text": "WAKTU",
    "startFrame": 1190,
    "endFrame": 1203,
    "highlight": true
  },
  {
    "text": "JADI",
    "startFrame": 1203,
    "endFrame": 1207
  },
  {
    "text": "KULI",
    "startFrame": 1207,
    "endFrame": 1215
  },
  {
    "text": "ANGKUT",
    "startFrame": 1215,
    "endFrame": 1229
  },
  {
    "text": "DAN",
    "startFrame": 1229,
    "endFrame": 1236
  },
  {
    "text": "BANTU",
    "startFrame": 1236,
    "endFrame": 1248
  },
  {
    "text": "JAGA",
    "startFrame": 1248,
    "endFrame": 1256
  },
  {
    "text": "GUDANG",
    "startFrame": 1256,
    "endFrame": 1263
  },
  {
    "text": "MINIMARKET",
    "startFrame": 1263,
    "endFrame": 1282,
    "highlight": true
  },
  {
    "text": "TIAP",
    "startFrame": 1282,
    "endFrame": 1291
  },
  {
    "text": "HABIS",
    "startFrame": 1291,
    "endFrame": 1297
  },
  {
    "text": "KULIAH",
    "startFrame": 1297,
    "endFrame": 1322
  },
  {
    "text": "DI",
    "startFrame": 1322,
    "endFrame": 1327
  },
  {
    "text": "JAM",
    "startFrame": 1327,
    "endFrame": 1333
  },
  {
    "text": "YANG",
    "startFrame": 1333,
    "endFrame": 1337
  },
  {
    "text": "SAMA",
    "startFrame": 1337,
    "endFrame": 1350
  },
  {
    "text": "WAKTU",
    "startFrame": 1350,
    "endFrame": 1358,
    "highlight": true
  },
  {
    "text": "KAMI",
    "startFrame": 1358,
    "endFrame": 1365
  },
  {
    "text": "SIBUK",
    "startFrame": 1365,
    "endFrame": 1373
  },
  {
    "text": "NONGKRONG",
    "startFrame": 1373,
    "endFrame": 1384,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1384,
    "endFrame": 1388
  },
  {
    "text": "KAFE",
    "startFrame": 1388,
    "endFrame": 1405,
    "highlight": true
  },
  {
    "text": "WAKTU",
    "startFrame": 1416,
    "endFrame": 1426,
    "highlight": true
  },
  {
    "text": "RAKA",
    "startFrame": 1426,
    "endFrame": 1438,
    "highlight": true
  },
  {
    "text": "MENARUH",
    "startFrame": 1438,
    "endFrame": 1449
  },
  {
    "text": "TASNYA",
    "startFrame": 1449,
    "endFrame": 1457,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1457,
    "endFrame": 1461
  },
  {
    "text": "BANGKU",
    "startFrame": 1461,
    "endFrame": 1470
  },
  {
    "text": "TERAS",
    "startFrame": 1470,
    "endFrame": 1486
  },
  {
    "text": "KARENA",
    "startFrame": 1486,
    "endFrame": 1498
  },
  {
    "text": "RITSLETINGNYA",
    "startFrame": 1498,
    "endFrame": 1516
  },
  {
    "text": "SEDIKIT",
    "startFrame": 1516,
    "endFrame": 1524
  },
  {
    "text": "TERBUKA",
    "startFrame": 1524,
    "endFrame": 1552
  },
  {
    "text": "MATAKU",
    "startFrame": 1552,
    "endFrame": 1566
  },
  {
    "text": "TAK",
    "startFrame": 1566,
    "endFrame": 1571
  },
  {
    "text": "SENGAJA",
    "startFrame": 1571,
    "endFrame": 1588
  },
  {
    "text": "MELIHAT",
    "startFrame": 1588,
    "endFrame": 1596
  },
  {
    "text": "ISINYA",
    "startFrame": 1596,
    "endFrame": 1625
  },
  {
    "text": "DI",
    "startFrame": 1625,
    "endFrame": 1628
  },
  {
    "text": "DALAM",
    "startFrame": 1628,
    "endFrame": 1637
  },
  {
    "text": "TAS",
    "startFrame": 1637,
    "endFrame": 1646
  },
  {
    "text": "ITU",
    "startFrame": 1646,
    "endFrame": 1653
  },
  {
    "text": "ADA",
    "startFrame": 1653,
    "endFrame": 1660
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 1660,
    "endFrame": 1672
  },
  {
    "text": "OBAT",
    "startFrame": 1672,
    "endFrame": 1683,
    "highlight": true
  },
  {
    "text": "BERTULISKAN",
    "startFrame": 1683,
    "endFrame": 1708
  },
  {
    "text": "OBAT",
    "startFrame": 1708,
    "endFrame": 1719,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 1719,
    "endFrame": 1744,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1744,
    "endFrame": 1748
  },
  {
    "text": "TERSELIP",
    "startFrame": 1748,
    "endFrame": 1761
  },
  {
    "text": "UANG",
    "startFrame": 1761,
    "endFrame": 1770
  },
  {
    "text": "TUJUH",
    "startFrame": 1770,
    "endFrame": 1778,
    "highlight": true
  },
  {
    "text": "RIBU",
    "startFrame": 1778,
    "endFrame": 1784,
    "highlight": true
  },
  {
    "text": "RUPIAH",
    "startFrame": 1784,
    "endFrame": 1797
  },
  {
    "text": "YANG",
    "startFrame": 1797,
    "endFrame": 1801
  },
  {
    "text": "DILIPAT",
    "startFrame": 1801,
    "endFrame": 1811
  },
  {
    "text": "RAPI",
    "startFrame": 1811,
    "endFrame": 1833
  },
  {
    "text": "PAS",
    "startFrame": 1833,
    "endFrame": 1840
  },
  {
    "text": "CUMA",
    "startFrame": 1840,
    "endFrame": 1848
  },
  {
    "text": "BUAT",
    "startFrame": 1848,
    "endFrame": 1852
  },
  {
    "text": "ONGKOS",
    "startFrame": 1852,
    "endFrame": 1861,
    "highlight": true
  },
  {
    "text": "PULANG",
    "startFrame": 1861,
    "endFrame": 1873,
    "highlight": true
  },
  {
    "text": "BEGITU",
    "startFrame": 1888,
    "endFrame": 1899
  },
  {
    "text": "DIA",
    "startFrame": 1899,
    "endFrame": 1903
  },
  {
    "text": "SADAR",
    "startFrame": 1903,
    "endFrame": 1911
  },
  {
    "text": "KAMI",
    "startFrame": 1911,
    "endFrame": 1918
  },
  {
    "text": "MELIHATNYA",
    "startFrame": 1918,
    "endFrame": 1944
  },
  {
    "text": "WAJAHNYA",
    "startFrame": 1944,
    "endFrame": 1958
  },
  {
    "text": "SEMPAT",
    "startFrame": 1958,
    "endFrame": 1966
  },
  {
    "text": "MALU",
    "startFrame": 1966,
    "endFrame": 1993
  },
  {
    "text": "TAPI",
    "startFrame": 1993,
    "endFrame": 2009
  },
  {
    "text": "DIA",
    "startFrame": 2009,
    "endFrame": 2015
  },
  {
    "text": "TETAP",
    "startFrame": 2015,
    "endFrame": 2025
  },
  {
    "text": "TERSENYUM",
    "startFrame": 2025,
    "endFrame": 2036
  },
  {
    "text": "TULUS",
    "startFrame": 2036,
    "endFrame": 2065,
    "highlight": true
  },
  {
    "text": "NGGAK",
    "startFrame": 2065,
    "endFrame": 2073
  },
  {
    "text": "APA-APA",
    "startFrame": 2073,
    "endFrame": 2084
  },
  {
    "text": "KOK",
    "startFrame": 2084,
    "endFrame": 2105
  },
  {
    "text": "HABIS",
    "startFrame": 2105,
    "endFrame": 2111
  },
  {
    "text": "INI",
    "startFrame": 2111,
    "endFrame": 2124
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2124,
    "endFrame": 2135
  },
  {
    "text": "PULANG",
    "startFrame": 2135,
    "endFrame": 2148,
    "highlight": true
  },
  {
    "text": "ANTER",
    "startFrame": 2148,
    "endFrame": 2154
  },
  {
    "text": "OBAT",
    "startFrame": 2154,
    "endFrame": 2160,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 2160,
    "endFrame": 2177,
    "highlight": true
  },
  {
    "text": "SEKETIKA",
    "startFrame": 2193,
    "endFrame": 2213
  },
  {
    "text": "SEMUA",
    "startFrame": 2213,
    "endFrame": 2221
  },
  {
    "text": "CANDAAN",
    "startFrame": 2221,
    "endFrame": 2235
  },
  {
    "text": "KAMI",
    "startFrame": 2235,
    "endFrame": 2246
  },
  {
    "text": "SOAL",
    "startFrame": 2246,
    "endFrame": 2255
  },
  {
    "text": "DIA",
    "startFrame": 2255,
    "endFrame": 2261
  },
  {
    "text": "YANG",
    "startFrame": 2261,
    "endFrame": 2268
  },
  {
    "text": "PELIT",
    "startFrame": 2268,
    "endFrame": 2282,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2282,
    "endFrame": 2296
  },
  {
    "text": "TERASA",
    "startFrame": 2296,
    "endFrame": 2305
  },
  {
    "text": "MENAMPAR",
    "startFrame": 2305,
    "endFrame": 2334,
    "highlight": true
  },
  {
    "text": "KAMI",
    "startFrame": 2334,
    "endFrame": 2342
  },
  {
    "text": "NGGAK",
    "startFrame": 2342,
    "endFrame": 2345
  },
  {
    "text": "PERNAH",
    "startFrame": 2345,
    "endFrame": 2355
  },
  {
    "text": "TAHU",
    "startFrame": 2355,
    "endFrame": 2364
  },
  {
    "text": "SEBERAT",
    "startFrame": 2364,
    "endFrame": 2375
  },
  {
    "text": "APA",
    "startFrame": 2375,
    "endFrame": 2386
  },
  {
    "text": "PERJUANGAN",
    "startFrame": 2386,
    "endFrame": 2398,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2398,
    "endFrame": 2402
  },
  {
    "text": "BALIK",
    "startFrame": 2402,
    "endFrame": 2408
  },
  {
    "text": "ALASAN",
    "startFrame": 2408,
    "endFrame": 2418
  },
  {
    "text": "SEDERHANANYA",
    "startFrame": 2418,
    "endFrame": 2455
  },
  {
    "text": "SORE",
    "startFrame": 2455,
    "endFrame": 2467
  },
  {
    "text": "ITU",
    "startFrame": 2467,
    "endFrame": 2478
  },
  {
    "text": "KAMI",
    "startFrame": 2478,
    "endFrame": 2486
  },
  {
    "text": "NGGAK",
    "startFrame": 2486,
    "endFrame": 2491
  },
  {
    "text": "LAGI",
    "startFrame": 2491,
    "endFrame": 2499
  },
  {
    "text": "AJAK",
    "startFrame": 2499,
    "endFrame": 2506
  },
  {
    "text": "DIA",
    "startFrame": 2506,
    "endFrame": 2509
  },
  {
    "text": "KE",
    "startFrame": 2509,
    "endFrame": 2512
  },
  {
    "text": "KAFE",
    "startFrame": 2512,
    "endFrame": 2522,
    "highlight": true
  },
  {
    "text": "MAHAL",
    "startFrame": 2522,
    "endFrame": 2544,
    "highlight": true
  },
  {
    "text": "KAMI",
    "startFrame": 2544,
    "endFrame": 2552
  },
  {
    "text": "CUMA",
    "startFrame": 2552,
    "endFrame": 2560
  },
  {
    "text": "IKUT",
    "startFrame": 2560,
    "endFrame": 2565
  },
  {
    "text": "ANGKAT",
    "startFrame": 2565,
    "endFrame": 2576
  },
  {
    "text": "SISA",
    "startFrame": 2576,
    "endFrame": 2583
  },
  {
    "text": "GALONNYA",
    "startFrame": 2583,
    "endFrame": 2605
  },
  {
    "text": "LALU",
    "startFrame": 2605,
    "endFrame": 2614
  },
  {
    "text": "BELI",
    "startFrame": 2614,
    "endFrame": 2620
  },
  {
    "text": "DUA",
    "startFrame": 2620,
    "endFrame": 2628
  },
  {
    "text": "BUNGKUS",
    "startFrame": 2628,
    "endFrame": 2637
  },
  {
    "text": "GORENGAN",
    "startFrame": 2637,
    "endFrame": 2647,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 2647,
    "endFrame": 2660
  },
  {
    "text": "UNTUK",
    "startFrame": 2660,
    "endFrame": 2669
  },
  {
    "text": "DIMAKAN",
    "startFrame": 2669,
    "endFrame": 2679
  },
  {
    "text": "BARENG",
    "startFrame": 2679,
    "endFrame": 2687
  },
  {
    "text": "DI",
    "startFrame": 2687,
    "endFrame": 2690
  },
  {
    "text": "TERAS",
    "startFrame": 2690,
    "endFrame": 2712
  },
  {
    "text": "KALAU",
    "startFrame": 2724,
    "endFrame": 2732
  },
  {
    "text": "TEMANMU",
    "startFrame": 2732,
    "endFrame": 2745
  },
  {
    "text": "SERING",
    "startFrame": 2745,
    "endFrame": 2751
  },
  {
    "text": "MENOLAK",
    "startFrame": 2751,
    "endFrame": 2762
  },
  {
    "text": "AJAKAN",
    "startFrame": 2762,
    "endFrame": 2772
  },
  {
    "text": "MAIN",
    "startFrame": 2772,
    "endFrame": 2796
  },
  {
    "text": "JANGAN",
    "startFrame": 2796,
    "endFrame": 2806
  },
  {
    "text": "BURU-BURU",
    "startFrame": 2806,
    "endFrame": 2823
  },
  {
    "text": "MELABELINYA",
    "startFrame": 2823,
    "endFrame": 2838
  },
  {
    "text": "PELIT",
    "startFrame": 2838,
    "endFrame": 2848,
    "highlight": true
  },
  {
    "text": "BISA",
    "startFrame": 2861,
    "endFrame": 2869
  },
  {
    "text": "JADI",
    "startFrame": 2869,
    "endFrame": 2880
  },
  {
    "text": "DIA",
    "startFrame": 2880,
    "endFrame": 2886
  },
  {
    "text": "SEDANG",
    "startFrame": 2886,
    "endFrame": 2895
  },
  {
    "text": "BERHEMAT",
    "startFrame": 2895,
    "endFrame": 2905,
    "highlight": true
  },
  {
    "text": "MATI-MATIAN",
    "startFrame": 2905,
    "endFrame": 2931
  },
  {
    "text": "DEMI",
    "startFrame": 2931,
    "endFrame": 2939
  },
  {
    "text": "ORANG",
    "startFrame": 2939,
    "endFrame": 2948
  },
  {
    "text": "YANG",
    "startFrame": 2948,
    "endFrame": 2952
  },
  {
    "text": "DIA",
    "startFrame": 2952,
    "endFrame": 2956
  },
  {
    "text": "SAYANGI",
    "startFrame": 2956,
    "endFrame": 2968,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2968,
    "endFrame": 2972
  },
  {
    "text": "RUMAH",
    "startFrame": 2972,
    "endFrame": 2986
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 51,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "tongkrongan",
        "highlight": false
      },
      {
        "text": "kampus,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 51,
    "endFrame": 70,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "teman",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 70,
    "endFrame": 110,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "bernama",
        "highlight": false
      },
      {
        "text": "Raka",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 110,
    "endFrame": 140,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "hampir",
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
    "startFrame": 140,
    "endFrame": 164,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "mau",
        "highlight": false
      },
      {
        "text": "diajak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 164,
    "endFrame": 196,
    "tokens": [
      {
        "text": "nongkrong",
        "highlight": true
      },
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "kafe.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 205,
    "endFrame": 229,
    "tokens": [
      {
        "text": "Tiap",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "kelas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 229,
    "endFrame": 264,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "ajak",
        "highlight": false
      },
      {
        "text": "ngopi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 264,
    "endFrame": 307,
    "tokens": [
      {
        "text": "jawabannya",
        "highlight": false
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
    "speaker": "narrator",
    "startFrame": 307,
    "endFrame": 352,
    "tokens": [
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "senyum",
        "highlight": false
      },
      {
        "text": "canggung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 352,
    "endFrame": 390,
    "tokens": [
      {
        "text": "Duluan",
        "highlight": false
      },
      {
        "text": "aja",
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
    "startFrame": 390,
    "endFrame": 408,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "lagi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 408,
    "endFrame": 431,
    "tokens": [
      {
        "text": "diet",
        "highlight": true
      },
      {
        "text": "sama",
        "highlight": false
      },
      {
        "text": "ngurangin",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 431,
    "endFrame": 461,
    "tokens": [
      {
        "text": "kopi",
        "highlight": true
      },
      {
        "text": "nih.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 468,
    "endFrame": 496,
    "tokens": [
      {
        "text": "Lama-lama",
        "highlight": false
      },
      {
        "text": "kami",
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
    "startFrame": 496,
    "endFrame": 543,
    "tokens": [
      {
        "text": "berbisik",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "belakang...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 543,
    "endFrame": 560,
    "tokens": [
      {
        "text": "dikira",
        "highlight": false
      },
      {
        "text": "Raka",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 560,
    "endFrame": 586,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "pelit,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 586,
    "endFrame": 615,
    "tokens": [
      {
        "text": "perhitungan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 615,
    "endFrame": 641,
    "tokens": [
      {
        "text": "atau",
        "highlight": false
      },
      {
        "text": "malas",
        "highlight": false
      },
      {
        "text": "bergaul",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 641,
    "endFrame": 662,
    "tokens": [
      {
        "text": "sama",
        "highlight": false
      },
      {
        "text": "kami.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 673,
    "endFrame": 690,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "suatu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 690,
    "endFrame": 726,
    "tokens": [
      {
        "text": "sore",
        "highlight": false
      },
      {
        "text": "hujan",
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
    "startFrame": 726,
    "endFrame": 761,
    "tokens": [
      {
        "text": "deras",
        "highlight": false
      },
      {
        "text": "banget.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 761,
    "endFrame": 788,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": true
      },
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "berteduh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 788,
    "endFrame": 814,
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
        "text": "minimarket",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 814,
    "endFrame": 847,
    "tokens": [
      {
        "text": "ujung",
        "highlight": false
      },
      {
        "text": "jalan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 847,
    "endFrame": 864,
    "tokens": [
      {
        "text": "langkah",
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
    "startFrame": 864,
    "endFrame": 901,
    "tokens": [
      {
        "text": "mendadak",
        "highlight": false
      },
      {
        "text": "berhenti.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 908,
    "endFrame": 927,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "rak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 927,
    "endFrame": 954,
    "tokens": [
      {
        "text": "galon",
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
    "startFrame": 954,
    "endFrame": 999,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "lihat",
        "highlight": false
      },
      {
        "text": "Raka...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 999,
    "endFrame": 1023,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "lengkap",
        "highlight": false
      },
      {
        "text": "pakai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1023,
    "endFrame": 1054,
    "tokens": [
      {
        "text": "jas",
        "highlight": false
      },
      {
        "text": "almamater",
        "highlight": true
      },
      {
        "text": "kampus",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1054,
    "endFrame": 1094,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "ujungnya",
        "highlight": false
      },
      {
        "text": "basah,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1094,
    "endFrame": 1113,
    "tokens": [
      {
        "text": "sedang",
        "highlight": false
      },
      {
        "text": "mengangkat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1113,
    "endFrame": 1141,
    "tokens": [
      {
        "text": "galon",
        "highlight": true
      },
      {
        "text": "air",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1141,
    "endFrame": 1161,
    "tokens": [
      {
        "text": "per",
        "highlight": false
      },
      {
        "text": "satu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1170,
    "endFrame": 1190,
    "tokens": [
      {
        "text": "Dia",
        "highlight": false
      },
      {
        "text": "kerja",
        "highlight": false
      },
      {
        "text": "paruh",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1190,
    "endFrame": 1215,
    "tokens": [
      {
        "text": "waktu",
        "highlight": true
      },
      {
        "text": "jadi",
        "highlight": false
      },
      {
        "text": "kuli",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1215,
    "endFrame": 1248,
    "tokens": [
      {
        "text": "angkut",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "bantu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1248,
    "endFrame": 1282,
    "tokens": [
      {
        "text": "jaga",
        "highlight": false
      },
      {
        "text": "gudang",
        "highlight": false
      },
      {
        "text": "minimarket",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1282,
    "endFrame": 1322,
    "tokens": [
      {
        "text": "tiap",
        "highlight": false
      },
      {
        "text": "habis",
        "highlight": false
      },
      {
        "text": "kuliah...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1322,
    "endFrame": 1337,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "jam",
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
    "startFrame": 1337,
    "endFrame": 1365,
    "tokens": [
      {
        "text": "sama",
        "highlight": false
      },
      {
        "text": "waktu",
        "highlight": true
      },
      {
        "text": "kami",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1365,
    "endFrame": 1384,
    "tokens": [
      {
        "text": "sibuk",
        "highlight": false
      },
      {
        "text": "nongkrong",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1384,
    "endFrame": 1411,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kafe.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1416,
    "endFrame": 1449,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": true
      },
      {
        "text": "Raka",
        "highlight": true
      },
      {
        "text": "menaruh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1449,
    "endFrame": 1470,
    "tokens": [
      {
        "text": "tasnya",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "bangku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1470,
    "endFrame": 1516,
    "tokens": [
      {
        "text": "teras",
        "highlight": false
      },
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "ritsletingnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1516,
    "endFrame": 1552,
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
    "startFrame": 1552,
    "endFrame": 1588,
    "tokens": [
      {
        "text": "mataku",
        "highlight": false
      },
      {
        "text": "tak",
        "highlight": false
      },
      {
        "text": "sengaja",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1588,
    "endFrame": 1625,
    "tokens": [
      {
        "text": "melihat",
        "highlight": false
      },
      {
        "text": "isinya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1625,
    "endFrame": 1646,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "dalam",
        "highlight": false
      },
      {
        "text": "tas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1646,
    "endFrame": 1672,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "bungkusan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1672,
    "endFrame": 1708,
    "tokens": [
      {
        "text": "obat",
        "highlight": true
      },
      {
        "text": "bertuliskan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1708,
    "endFrame": 1744,
    "tokens": [
      {
        "text": "Obat",
        "highlight": true
      },
      {
        "text": "Ibu...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1744,
    "endFrame": 1770,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "terselip",
        "highlight": false
      },
      {
        "text": "uang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1770,
    "endFrame": 1797,
    "tokens": [
      {
        "text": "tujuh",
        "highlight": true
      },
      {
        "text": "ribu",
        "highlight": true
      },
      {
        "text": "rupiah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1797,
    "endFrame": 1833,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "dilipat",
        "highlight": false
      },
      {
        "text": "rapi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1833,
    "endFrame": 1852,
    "tokens": [
      {
        "text": "pas",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "buat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1852,
    "endFrame": 1879,
    "tokens": [
      {
        "text": "ongkos",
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
    "startFrame": 1888,
    "endFrame": 1911,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "dia",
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
    "startFrame": 1911,
    "endFrame": 1944,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "melihatnya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1944,
    "endFrame": 1993,
    "tokens": [
      {
        "text": "wajahnya",
        "highlight": false
      },
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "malu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1993,
    "endFrame": 2025,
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
        "text": "tetap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2025,
    "endFrame": 2065,
    "tokens": [
      {
        "text": "tersenyum",
        "highlight": false
      },
      {
        "text": "tulus",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2065,
    "endFrame": 2105,
    "tokens": [
      {
        "text": "Nggak",
        "highlight": false
      },
      {
        "text": "apa-apa",
        "highlight": false
      },
      {
        "text": "kok,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2105,
    "endFrame": 2124,
    "tokens": [
      {
        "text": "habis",
        "highlight": false
      },
      {
        "text": "ini",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2124,
    "endFrame": 2154,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "anter",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2154,
    "endFrame": 2183,
    "tokens": [
      {
        "text": "obat",
        "highlight": true
      },
      {
        "text": "Ibu.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2193,
    "endFrame": 2235,
    "tokens": [
      {
        "text": "Seketika",
        "highlight": false
      },
      {
        "text": "semua",
        "highlight": false
      },
      {
        "text": "candaan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2235,
    "endFrame": 2261,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "soal",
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
    "startFrame": 2261,
    "endFrame": 2296,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "pelit",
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
    "startFrame": 2296,
    "endFrame": 2334,
    "tokens": [
      {
        "text": "terasa",
        "highlight": false
      },
      {
        "text": "menampar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2334,
    "endFrame": 2355,
    "tokens": [
      {
        "text": "Kami",
        "highlight": false
      },
      {
        "text": "nggak",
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
    "startFrame": 2355,
    "endFrame": 2386,
    "tokens": [
      {
        "text": "tahu",
        "highlight": false
      },
      {
        "text": "seberat",
        "highlight": false
      },
      {
        "text": "apa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2386,
    "endFrame": 2408,
    "tokens": [
      {
        "text": "perjuangan",
        "highlight": true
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
    "startFrame": 2408,
    "endFrame": 2455,
    "tokens": [
      {
        "text": "alasan",
        "highlight": false
      },
      {
        "text": "sederhananya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2455,
    "endFrame": 2486,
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
        "text": "kami",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2486,
    "endFrame": 2506,
    "tokens": [
      {
        "text": "nggak",
        "highlight": false
      },
      {
        "text": "lagi",
        "highlight": false
      },
      {
        "text": "ajak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2506,
    "endFrame": 2512,
    "tokens": [
      {
        "text": "dia",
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
    "startFrame": 2512,
    "endFrame": 2544,
    "tokens": [
      {
        "text": "kafe",
        "highlight": true
      },
      {
        "text": "mahal.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2544,
    "endFrame": 2565,
    "tokens": [
      {
        "text": "Kami",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "ikut",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2565,
    "endFrame": 2605,
    "tokens": [
      {
        "text": "angkat",
        "highlight": false
      },
      {
        "text": "sisa",
        "highlight": false
      },
      {
        "text": "galonnya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2605,
    "endFrame": 2628,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "beli",
        "highlight": false
      },
      {
        "text": "dua",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2628,
    "endFrame": 2660,
    "tokens": [
      {
        "text": "bungkus",
        "highlight": false
      },
      {
        "text": "gorengan",
        "highlight": true
      },
      {
        "text": "hangat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2660,
    "endFrame": 2687,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "dimakan",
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
    "startFrame": 2687,
    "endFrame": 2718,
    "tokens": [
      {
        "text": "di",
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
    "startFrame": 2724,
    "endFrame": 2751,
    "tokens": [
      {
        "text": "Kalau",
        "highlight": false
      },
      {
        "text": "temanmu",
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
    "startFrame": 2751,
    "endFrame": 2796,
    "tokens": [
      {
        "text": "menolak",
        "highlight": false
      },
      {
        "text": "ajakan",
        "highlight": false
      },
      {
        "text": "main...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2796,
    "endFrame": 2823,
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
    "startFrame": 2823,
    "endFrame": 2854,
    "tokens": [
      {
        "text": "melabelinya",
        "highlight": false
      },
      {
        "text": "pelit.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2861,
    "endFrame": 2886,
    "tokens": [
      {
        "text": "Bisa",
        "highlight": false
      },
      {
        "text": "jadi",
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
    "startFrame": 2886,
    "endFrame": 2931,
    "tokens": [
      {
        "text": "sedang",
        "highlight": false
      },
      {
        "text": "berhemat",
        "highlight": true
      },
      {
        "text": "mati-matian",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2931,
    "endFrame": 2952,
    "tokens": [
      {
        "text": "demi",
        "highlight": false
      },
      {
        "text": "orang",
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
    "startFrame": 2952,
    "endFrame": 2968,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "sayangi",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2968,
    "endFrame": 3000,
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
  }
],
};
