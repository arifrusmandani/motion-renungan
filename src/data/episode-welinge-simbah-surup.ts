import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 22 (Horor Kampung Jawa / Sandikala V5 — Bahasa Indonesia Tutur Sepuh Kalem Ramah):
 * "DICULIK SANDIKALA: PESAN SIMBAH JANGAN KELUAR MAGHRIB" (G2)
 * - Bahasa Indonesia natural dengan sapaan hangat Jawa (Simbah, Ngger, Mas, sandikala, kentongan) & pembawaan kalem ramah
 * - 3 Set 3D: Teras Joglo Surup (17:48 vs 22:12) -> Gang Beringin Sandikala -> Rumpun Bambu Pinggir Sungai Malam
 */
export const EPISODE_WELINGE_SIMBAH_SURUP: EpisodeConfig = {
  id: 'WelingeSimbahSurup',
  title: {
    line1: 'DICULIK SANDIKALA',
    line2: 'Pesan Simbah Jangan Keluar Maghrib',
  },
  coverThumbnail: {
    src: 'assets/covers/ep022-bg.png',
    badge: 'EP 22 • HOROR JAWA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/welinge-simbah-surup/vo.mp3',
  bgmSrc: 'assets/welinge-simbah-surup/bgm.mp3',
  bgmVolume: 0.14,
  // Signature Silence Drop saat Cucu terhipnotis mengikuti Bocah Sandikala hingga suara lenyap
  bgmSilenceRange: [1450, 1824],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..302): Teras rumah Simbah saat langit memerah menjelang maghrib (17:48) ===
    {
      id: 's01-teras-simbah-surup-pamit',
      durationInFrames: 302,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloSurupV4',
        lighting: 'v4WarungDuskWarm',
        ep22TerasTimeMode: 'sandikala',
        camFrom: [0.55, 1.44, 2.35],
        camTo: [0.22, 1.38, 1.85],
        camArcX: -0.06,
        lookFrom: [-0.15, 1.06, -0.75],
        lookTo: [-0.22, 1.08, -0.95],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-pamit-surup-1',
            role: 'pemudaRantauJawa',
            position: [0.25, 0, -0.25],
            rotationY: -0.55,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            blinkOffset: 14,
          },
          {
            id: 'simbah-teras-surup-1',
            role: 'simbahPutri',
            position: [-0.62, 0, -1.25],
            rotationY: 0.45,
            scale: 0.95,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 2 (Global 302..463): Close-up Simbah Putri memperingatkan: "Jangan keluar main pas waktu maghrib, Ngger..." ===
    {
      id: 's02-welinge-simbah-sandikala',
      durationInFrames: 161,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloSurupV4',
        lighting: 'v4WarungDuskWarm',
        ep22TerasTimeMode: 'sandikala',
        camFrom: [0.05, 1.3, 0.25],
        camTo: [-0.12, 1.28, -0.08],
        camArcX: -0.03,
        lookFrom: [-0.58, 1.14, -1.25],
        lookTo: [-0.62, 1.16, -1.28],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'simbah-weling-2',
            role: 'simbahPutri',
            position: [-0.62, 0, -1.25],
            rotationY: 0.36,
            scale: 0.95,
            posture: 'stand',
            action: 'standTouchChest',
            speakingWindows: [[5, 151]],
            mood: 'thoughtful',
            headPitch: 0.04,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 3 (Global 463..832): Cucu tersenyum meremehkan lalu tetap nekat melangkah keluar gang ===
    {
      id: 's03-cucu-nekat-metu-gang',
      durationInFrames: 369,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloSurupV4',
        lighting: 'v4WarungDuskWarm',
        ep22TerasTimeMode: 'sandikala',
        camFrom: [-0.85, 1.4, 2.25],
        camTo: [-0.35, 1.38, 2.75],
        camArcX: 0.08,
        lookFrom: [0.22, 1.04, -0.15],
        lookTo: [0.45, 1.02, 0.85],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-nekat-mlaku-3',
            role: 'pemudaRantauJawa',
            walkFrom: [0.25, 0, -0.25],
            position: [0.65, 0, 1.35],
            walkRotationYFrom: 0.25,
            rotationY: 0.25,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [220, 360],
            mood: 'happy',
            moodAfter: { atLocalFrame: 225, mood: 'neutral' },
            blinkOffset: 18,
          },
          {
            id: 'simbah-khawatir-3',
            role: 'simbahPutri',
            position: [-0.68, 0, -1.28],
            rotationY: 0.35,
            scale: 0.95,
            posture: 'stand',
            action: 'standHugShoulders',
            mood: 'thoughtful',
            blinkOffset: 34,
          },
        ],
      },
    },

    // === SHOT 4 (Global 832..1191): Gang kampung langit merah-ungu sunyi menuju Pohon Beringin Tua ===
    {
      id: 's04-gang-merah-sandikala-beringin',
      durationInFrames: 359,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangBeringinSandikalaV4',
        lighting: 'v4TwilightStreetCinema',
        ep22GangTimeMode: 'sandikalaCrimson',
        camFrom: [-0.55, 1.48, 3.65],
        camTo: [-0.22, 1.4, 1.95],
        camArcX: 0.08,
        lookFrom: [0.25, 1.06, -1.65],
        lookTo: [0.55, 1.08, -2.15],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-mlaku-gang-4',
            role: 'pemudaRantauJawa',
            walkFrom: [-0.35, 0, 1.85],
            position: [-0.15, 0, -0.35],
            walkRotationYFrom: Math.PI,
            rotationY: Math.PI - 0.18,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [6, 340],
            mood: 'thoughtful',
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1191..1326): Di bawah akar gantung beringin tua, tampak anak berbaju lusuh berdiri sendirian! ===
    {
      id: 's05-bocah-lusuh-ngisor-ringin',
      durationInFrames: 135,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangBeringinSandikalaV4',
        lighting: 'v4TwilightStreetCinema',
        ep22GangTimeMode: 'sandikalaCrimson',
        camFrom: [-0.55, 1.24, 0.55],
        camTo: [-0.25, 1.18, -0.15],
        camArcX: 0.04,
        lookFrom: [0.68, 0.92, -1.85],
        lookTo: [0.72, 0.9, -1.92],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bocah-sandikala-reveal-5',
            role: 'bocahSandikala',
            position: [0.72, 0, -1.92],
            rotationY: -0.35,
            scale: 0.76,
            posture: 'stand',
            action: 'idle',
            mood: 'neutral',
            headRoll: 0.12,
            blinkOffset: 60,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1326..1449): Close-up dingin Bocah Sandikala mengajak: "Ikut main petak umpet yuk, Mas..." ===
    {
      id: 's06-dialog-bocah-delikan',
      durationInFrames: 123,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangBeringinSandikalaV4',
        lighting: 'v4TwilightStreetCinema',
        ep22GangTimeMode: 'sandikalaDarkening',
        camFrom: [0.15, 1.04, -0.58],
        camTo: [0.35, 1.02, -0.92],
        camArcX: -0.02,
        lookFrom: [0.72, 0.92, -1.92],
        lookTo: [0.72, 0.92, -1.92],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bocah-sandikala-dialog-6',
            role: 'bocahSandikala',
            position: [0.72, 0, -1.92],
            rotationY: -0.28,
            scale: 0.76,
            posture: 'stand',
            action: 'standOfferTissue',
            speakingWindows: [[5, 112]],
            mood: 'warmSmile',
            headRoll: 0.14,
            blinkOffset: 90,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1449..1825): Cucu melangkah terhipnotis mengikuti Bocah masuk bayangan gelap beringin ===
    {
      id: 's07-cucu-ngetutke-kabut-peteng',
      durationInFrames: 376,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangBeringinSandikalaV4',
        lighting: 'horrorFog',
        ep22GangTimeMode: 'sandikalaDarkening',
        camFrom: [-0.85, 1.42, 1.55],
        camTo: [-0.55, 1.46, 2.35],
        camArcX: -0.06,
        lookFrom: [0.25, 1.0, -1.45],
        lookTo: [0.82, 0.98, -2.65],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bocah-menuntun-7',
            role: 'bocahSandikala',
            walkFrom: [0.72, 0, -1.92],
            position: [1.55, 0, -3.55],
            walkRotationYFrom: Math.PI + 0.35,
            rotationY: Math.PI + 0.35,
            scale: 0.76,
            posture: 'stand',
            action: 'walk',
            walkFrames: [12, 290],
            mood: 'neutral',
            blinkOffset: 80,
          },
          {
            id: 'cucu-terhipnotis-7',
            role: 'pemudaRantauJawa',
            walkFrom: [-0.15, 0, -0.45],
            position: [0.95, 0, -2.65],
            walkRotationYFrom: Math.PI + 0.38,
            rotationY: Math.PI + 0.38,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [28, 355],
            mood: 'neutral',
            headPitch: 0.1,
            blinkOffset: 42,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1813..2153, dissolve 12f -> 340f): TIME-SKIP MALAM PEKAT — Warga ronda bawa senter & kentongan bambu! ===
    {
      id: 's08-warga-ronda-kentongan-senter',
      durationInFrames: 340,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gangBeringinSandikalaV4',
        lighting: 'v4RainyRoadHeadlight',
        ep22GangTimeMode: 'nightSearch',
        camFrom: [-0.35, 1.44, 2.85],
        camTo: [-0.12, 1.38, 1.85],
        camArcX: 0.06,
        lookFrom: [0.05, 1.04, -0.85],
        lookTo: [0.08, 1.06, -1.25],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'warga-kentongan-8',
            role: 'wargaRonda',
            walkFrom: [-0.42, 0, -2.55],
            position: [-0.26, 0, -0.35],
            walkRotationYFrom: 0.12,
            rotationY: 0.12,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            propHeld: 'kentonganBambu',
            walkFrames: [8, 320],
            mood: 'surprised',
            blinkOffset: 16,
          },
          {
            id: 'warga-senter-8',
            role: 'wargaRonda',
            walkFrom: [0.38, 0, -3.15],
            position: [0.34, 0, -0.85],
            walkRotationYFrom: -0.1,
            rotationY: -0.1,
            scale: 0.96,
            posture: 'stand',
            action: 'walk',
            propHeld: 'senterMalam',
            walkFrames: [14, 325],
            mood: 'thoughtful',
            blinkOffset: 32,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2153..2318): Sorot senter warga menyapu pinggir sungai -> Cucu duduk linglung di balik rumpun bambu! ===
    {
      id: 's09-ditemukan-rumpun-bambu-kali',
      durationInFrames: 165,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'rumpunBambuKaliMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep22FlashlightSweep: true,
        camFrom: [0.55, 1.38, 2.35],
        camTo: [0.18, 1.18, 1.55],
        camArcX: -0.06,
        lookFrom: [0.0, 0.68, -0.55],
        lookTo: [0.0, 0.72, -0.55],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-linglung-bambu-9',
            role: 'pemudaRantauJawa',
            position: [0.0, 0, -0.55],
            rotationY: 0.12,
            scale: 0.98,
            posture: 'sitFloor',
            action: 'sitFloorWeak',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 102, mood: 'surprised' },
            headPitch: 0.24,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2318..2491): Close-up Cucu tersentak sadar gemetar di tengah gelapnya rumpun bambu pinggir sungai ===
    {
      id: 's10-closeup-cucu-sadar-pinggir-kali',
      durationInFrames: 173,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'rumpunBambuKaliMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep22FlashlightSweep: false,
        camFrom: [-0.32, 0.98, 0.85],
        camTo: [-0.14, 0.94, 0.52],
        camArcX: 0.03,
        lookFrom: [0.0, 0.72, -0.55],
        lookTo: [0.0, 0.74, -0.55],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-kaget-sadar-10',
            role: 'pemudaRantauJawa',
            position: [0.0, 0, -0.55],
            rotationY: -0.15,
            scale: 0.98,
            posture: 'sitFloor',
            action: 'sitFloorWeak',
            mood: 'surprised',
            headYaw: 0.25,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2491..2870): Teras rumah Simbah MALAM 22:12 — Cucu gemetar melihat jam dinding sudah lewat jam sepuluh! ===
    {
      id: 's11-jam-dinding-2212-ilang-4-jam',
      durationInFrames: 379,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloSurupV4',
        lighting: 'v4WarmPorchSanctuary',
        ep22TerasTimeMode: 'nightReturn',
        camFrom: [-0.42, 1.48, 1.45],
        camTo: [0.08, 1.54, 0.35],
        camArcX: 0.05,
        lookFrom: [0.05, 1.32, -1.65],
        lookTo: [0.14, 1.58, -2.06],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-gemeter-jam-11',
            role: 'pemudaRantauJawa',
            position: [-0.45, 0, -0.68],
            rotationY: -2.45,
            scale: 0.98,
            posture: 'stand',
            action: 'standHugShoulders',
            mood: 'surprised',
            headPitch: -0.18,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2858..3240, dissolve 12f -> 382f): Penutup haru — Simbah memeluk Cucu di teras malam ===
    {
      id: 's12-simbah-ngrangkul-welinge-wong-tuwa',
      durationInFrames: 382,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasJogloSurupV4',
        lighting: 'v4WarmPorchSanctuary',
        ep22TerasTimeMode: 'nightReturn',
        camFrom: [0.18, 1.34, 1.35],
        camTo: [0.55, 1.52, 2.45],
        camArcY: 0.06,
        lookFrom: [-0.15, 1.06, -0.95],
        lookTo: [-0.15, 1.12, -1.15],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'simbah-nangis-lega-12',
            role: 'simbahPutri',
            position: [-0.45, 0, -0.95],
            rotationY: 0.95,
            scale: 0.95,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            blinkOffset: 26,
          },
          {
            id: 'cucu-sadar-weling-12',
            role: 'pemudaRantauJawa',
            position: [0.15, 0, -0.88],
            rotationY: -0.95,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            moodAfter: { atLocalFrame: 205, mood: 'warmSmile' },
            teary: true,
            headPitch: 0.08,
            blinkOffset: 16,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-surup-crickets-1',
      src: 'assets/welinge-simbah-surup/sfx/surup_magrib_crickets.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-surup-crickets-2',
      src: 'assets/welinge-simbah-surup/sfx/surup_magrib_crickets.mp3',
      startFrame: 424,
      durationInFrames: 410,
      volume: 0.4,
    },
    {
      id: 'sfx-footsteps-gang',
      src: 'assets/welinge-simbah-surup/sfx/footsteps_gravel_alley.mp3',
      startFrame: 836,
      durationInFrames: 132,
      volume: 0.52,
    },
    {
      id: 'sfx-sandikala-wind-1',
      src: 'assets/welinge-simbah-surup/sfx/sandikala_wind_rustle.mp3',
      startFrame: 838,
      durationInFrames: 420,
      volume: 0.44,
    },
    {
      id: 'sfx-sandikala-wind-2',
      src: 'assets/welinge-simbah-surup/sfx/sandikala_wind_rustle.mp3',
      startFrame: 1258,
      durationInFrames: 360,
      volume: 0.36,
    },
    {
      id: 'sfx-gong-bocah-sandikala',
      src: 'assets/welinge-simbah-surup/sfx/eerie_gong_reveal.mp3',
      startFrame: 1315,
      durationInFrames: 95,
      volume: 0.56,
    },
    {
      id: 'sfx-kentongan-ronda',
      src: 'assets/welinge-simbah-surup/sfx/kentongan_ronda_urgent.mp3',
      startFrame: 1828,
      durationInFrames: 320,
      volume: 0.58,
    },
    {
      id: 'sfx-kali-bambu-malam',
      src: 'assets/welinge-simbah-surup/sfx/night_river_bamboo_rustle.mp3',
      startFrame: 2153,
      durationInFrames: 340,
      volume: 0.46,
    },
    {
      id: 'sfx-gong-twist-4-jam',
      src: 'assets/welinge-simbah-surup/sfx/eerie_gong_reveal.mp3',
      startFrame: 2808,
      durationInFrames: 95,
      volume: 0.54,
    },
    {
      id: 'sfx-malam-teras-penutup',
      src: 'assets/welinge-simbah-surup/sfx/surup_magrib_crickets.mp3',
      startFrame: 2858,
      durationInFrames: 380,
      volume: 0.36,
    },
  ],
  words: [
  {
    "text": "LIBURAN",
    "startFrame": 5,
    "endFrame": 21
  },
  {
    "text": "KEMARIN",
    "startFrame": 21,
    "endFrame": 46
  },
  {
    "text": "AKU",
    "startFrame": 46,
    "endFrame": 55
  },
  {
    "text": "PULANG",
    "startFrame": 55,
    "endFrame": 65
  },
  {
    "text": "KE",
    "startFrame": 65,
    "endFrame": 70
  },
  {
    "text": "RUMAH",
    "startFrame": 70,
    "endFrame": 77
  },
  {
    "text": "SIMBAH",
    "startFrame": 77,
    "endFrame": 89,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 89,
    "endFrame": 97
  },
  {
    "text": "DESA",
    "startFrame": 97,
    "endFrame": 125
  },
  {
    "text": "SAAT",
    "startFrame": 125,
    "endFrame": 137
  },
  {
    "text": "LANGIT",
    "startFrame": 137,
    "endFrame": 147
  },
  {
    "text": "MULAI",
    "startFrame": 147,
    "endFrame": 155
  },
  {
    "text": "MEMERAH",
    "startFrame": 155,
    "endFrame": 171
  },
  {
    "text": "MENJELANG",
    "startFrame": 171,
    "endFrame": 181
  },
  {
    "text": "MAGHRIB",
    "startFrame": 181,
    "endFrame": 207,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 207,
    "endFrame": 214
  },
  {
    "text": "PAMIT",
    "startFrame": 214,
    "endFrame": 227
  },
  {
    "text": "MAU",
    "startFrame": 227,
    "endFrame": 232
  },
  {
    "text": "MEMBELI",
    "startFrame": 232,
    "endFrame": 243
  },
  {
    "text": "JAJAN",
    "startFrame": 243,
    "endFrame": 257
  },
  {
    "text": "KE",
    "startFrame": 257,
    "endFrame": 262
  },
  {
    "text": "WARUNG",
    "startFrame": 262,
    "endFrame": 272
  },
  {
    "text": "UJUNG",
    "startFrame": 272,
    "endFrame": 284
  },
  {
    "text": "GANG",
    "startFrame": 284,
    "endFrame": 293
  },
  {
    "text": "JANGAN",
    "startFrame": 307,
    "endFrame": 319,
    "highlight": true
  },
  {
    "text": "KELUAR",
    "startFrame": 319,
    "endFrame": 331,
    "highlight": true
  },
  {
    "text": "MAIN",
    "startFrame": 331,
    "endFrame": 338
  },
  {
    "text": "PAS",
    "startFrame": 338,
    "endFrame": 343
  },
  {
    "text": "WAKTU",
    "startFrame": 343,
    "endFrame": 354
  },
  {
    "text": "MAGHRIB",
    "startFrame": 354,
    "endFrame": 367,
    "highlight": true
  },
  {
    "text": "NGGER",
    "startFrame": 367,
    "endFrame": 394,
    "highlight": true
  },
  {
    "text": "NANTI",
    "startFrame": 394,
    "endFrame": 406
  },
  {
    "text": "DIBAWA",
    "startFrame": 406,
    "endFrame": 417
  },
  {
    "text": "SANDIKALA",
    "startFrame": 417,
    "endFrame": 451,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 467,
    "endFrame": 479
  },
  {
    "text": "HANYA",
    "startFrame": 479,
    "endFrame": 487
  },
  {
    "text": "TERSENYUM",
    "startFrame": 487,
    "endFrame": 505
  },
  {
    "text": "PELAN",
    "startFrame": 505,
    "endFrame": 532
  },
  {
    "text": "DI",
    "startFrame": 532,
    "endFrame": 536
  },
  {
    "text": "KOTA",
    "startFrame": 536,
    "endFrame": 549
  },
  {
    "text": "JAM",
    "startFrame": 549,
    "endFrame": 554,
    "highlight": true
  },
  {
    "text": "ENAM",
    "startFrame": 554,
    "endFrame": 561
  },
  {
    "text": "SORE",
    "startFrame": 561,
    "endFrame": 572
  },
  {
    "text": "ITU",
    "startFrame": 572,
    "endFrame": 578
  },
  {
    "text": "MASIH",
    "startFrame": 578,
    "endFrame": 585
  },
  {
    "text": "RAMAI",
    "startFrame": 585,
    "endFrame": 611
  },
  {
    "text": "MASA",
    "startFrame": 611,
    "endFrame": 621
  },
  {
    "text": "DI",
    "startFrame": 621,
    "endFrame": 627
  },
  {
    "text": "DESA",
    "startFrame": 627,
    "endFrame": 635
  },
  {
    "text": "TIDAK",
    "startFrame": 635,
    "endFrame": 643
  },
  {
    "text": "BOLEH",
    "startFrame": 643,
    "endFrame": 650
  },
  {
    "text": "KELUAR",
    "startFrame": 650,
    "endFrame": 658,
    "highlight": true
  },
  {
    "text": "SEBENTAR",
    "startFrame": 658,
    "endFrame": 695
  },
  {
    "text": "SIMBAH",
    "startFrame": 695,
    "endFrame": 706,
    "highlight": true
  },
  {
    "text": "KUTINGGAL",
    "startFrame": 706,
    "endFrame": 723
  },
  {
    "text": "MASUK",
    "startFrame": 723,
    "endFrame": 743
  },
  {
    "text": "AKU",
    "startFrame": 743,
    "endFrame": 753
  },
  {
    "text": "TETAP",
    "startFrame": 753,
    "endFrame": 763
  },
  {
    "text": "NEKAT",
    "startFrame": 763,
    "endFrame": 776,
    "highlight": true
  },
  {
    "text": "BERJALAN",
    "startFrame": 776,
    "endFrame": 791
  },
  {
    "text": "KELUAR",
    "startFrame": 791,
    "endFrame": 801,
    "highlight": true
  },
  {
    "text": "GANG",
    "startFrame": 801,
    "endFrame": 823
  },
  {
    "text": "TERNYATA",
    "startFrame": 836,
    "endFrame": 856
  },
  {
    "text": "HAWANYA",
    "startFrame": 856,
    "endFrame": 871
  },
  {
    "text": "MENDADAK",
    "startFrame": 871,
    "endFrame": 889
  },
  {
    "text": "DINGIN",
    "startFrame": 889,
    "endFrame": 901,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 901,
    "endFrame": 929
  },
  {
    "text": "LANGIT",
    "startFrame": 929,
    "endFrame": 945
  },
  {
    "text": "MERAH",
    "startFrame": 945,
    "endFrame": 953,
    "highlight": true
  },
  {
    "text": "KEUNGUAN",
    "startFrame": 953,
    "endFrame": 987,
    "highlight": true
  },
  {
    "text": "GANG",
    "startFrame": 987,
    "endFrame": 994
  },
  {
    "text": "DESA",
    "startFrame": 994,
    "endFrame": 1012
  },
  {
    "text": "SUNYI",
    "startFrame": 1012,
    "endFrame": 1023,
    "highlight": true
  },
  {
    "text": "TAK",
    "startFrame": 1023,
    "endFrame": 1028
  },
  {
    "text": "ADA",
    "startFrame": 1028,
    "endFrame": 1034
  },
  {
    "text": "ORANG",
    "startFrame": 1034,
    "endFrame": 1040
  },
  {
    "text": "LEWAT",
    "startFrame": 1040,
    "endFrame": 1071
  },
  {
    "text": "SAAT",
    "startFrame": 1071,
    "endFrame": 1081
  },
  {
    "text": "SAMPAI",
    "startFrame": 1081,
    "endFrame": 1094
  },
  {
    "text": "DI",
    "startFrame": 1094,
    "endFrame": 1096
  },
  {
    "text": "BAWAH",
    "startFrame": 1096,
    "endFrame": 1106
  },
  {
    "text": "POHON",
    "startFrame": 1106,
    "endFrame": 1117
  },
  {
    "text": "BERINGIN",
    "startFrame": 1117,
    "endFrame": 1129,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 1129,
    "endFrame": 1138,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1138,
    "endFrame": 1145
  },
  {
    "text": "AKARNYA",
    "startFrame": 1145,
    "endFrame": 1157
  },
  {
    "text": "MENJUNTAI",
    "startFrame": 1157,
    "endFrame": 1191
  },
  {
    "text": "KULIHAT",
    "startFrame": 1191,
    "endFrame": 1205
  },
  {
    "text": "SEORANG",
    "startFrame": 1205,
    "endFrame": 1215
  },
  {
    "text": "ANAK",
    "startFrame": 1215,
    "endFrame": 1222,
    "highlight": true
  },
  {
    "text": "KECIL",
    "startFrame": 1222,
    "endFrame": 1234
  },
  {
    "text": "BERBAJU",
    "startFrame": 1234,
    "endFrame": 1251
  },
  {
    "text": "LUSUH",
    "startFrame": 1251,
    "endFrame": 1265,
    "highlight": true
  },
  {
    "text": "BERDIRI",
    "startFrame": 1265,
    "endFrame": 1277
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 1277,
    "endFrame": 1316
  },
  {
    "text": "IKUT",
    "startFrame": 1331,
    "endFrame": 1340
  },
  {
    "text": "MAIN",
    "startFrame": 1340,
    "endFrame": 1348
  },
  {
    "text": "PETAK",
    "startFrame": 1348,
    "endFrame": 1355,
    "highlight": true
  },
  {
    "text": "UMPET",
    "startFrame": 1355,
    "endFrame": 1363,
    "highlight": true
  },
  {
    "text": "YUK",
    "startFrame": 1363,
    "endFrame": 1375
  },
  {
    "text": "MAS",
    "startFrame": 1375,
    "endFrame": 1391,
    "highlight": true
  },
  {
    "text": "RUMAHNYA",
    "startFrame": 1391,
    "endFrame": 1404
  },
  {
    "text": "DEKAT",
    "startFrame": 1404,
    "endFrame": 1417
  },
  {
    "text": "KOK",
    "startFrame": 1417,
    "endFrame": 1436
  },
  {
    "text": "ANEH",
    "startFrame": 1454,
    "endFrame": 1464
  },
  {
    "text": "SEKALI",
    "startFrame": 1464,
    "endFrame": 1493
  },
  {
    "text": "KAKIKU",
    "startFrame": 1493,
    "endFrame": 1507
  },
  {
    "text": "SEPERTI",
    "startFrame": 1507,
    "endFrame": 1519
  },
  {
    "text": "IKUT",
    "startFrame": 1519,
    "endFrame": 1528
  },
  {
    "text": "MELANGKAH",
    "startFrame": 1528,
    "endFrame": 1541
  },
  {
    "text": "BEGITU",
    "startFrame": 1541,
    "endFrame": 1553
  },
  {
    "text": "SAJA",
    "startFrame": 1553,
    "endFrame": 1562
  },
  {
    "text": "DI",
    "startFrame": 1562,
    "endFrame": 1566
  },
  {
    "text": "BELAKANGNYA",
    "startFrame": 1566,
    "endFrame": 1601
  },
  {
    "text": "NAMUN",
    "startFrame": 1601,
    "endFrame": 1616
  },
  {
    "text": "BARU",
    "startFrame": 1616,
    "endFrame": 1622
  },
  {
    "text": "BEBERAPA",
    "startFrame": 1622,
    "endFrame": 1634
  },
  {
    "text": "LANGKAH",
    "startFrame": 1634,
    "endFrame": 1644
  },
  {
    "text": "BERJALAN",
    "startFrame": 1644,
    "endFrame": 1673
  },
  {
    "text": "SEKELILINGKU",
    "startFrame": 1673,
    "endFrame": 1692
  },
  {
    "text": "MENJADI",
    "startFrame": 1692,
    "endFrame": 1705
  },
  {
    "text": "GELAP",
    "startFrame": 1705,
    "endFrame": 1728,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1728,
    "endFrame": 1735
  },
  {
    "text": "SEMUA",
    "startFrame": 1735,
    "endFrame": 1750
  },
  {
    "text": "SUARA",
    "startFrame": 1750,
    "endFrame": 1766
  },
  {
    "text": "MENDADAK",
    "startFrame": 1766,
    "endFrame": 1781
  },
  {
    "text": "HILANG",
    "startFrame": 1781,
    "endFrame": 1810,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1829,
    "endFrame": 1839
  },
  {
    "text": "TIDAK",
    "startFrame": 1839,
    "endFrame": 1847
  },
  {
    "text": "TAHU",
    "startFrame": 1847,
    "endFrame": 1861
  },
  {
    "text": "KALAU",
    "startFrame": 1861,
    "endFrame": 1867
  },
  {
    "text": "SATU",
    "startFrame": 1867,
    "endFrame": 1875
  },
  {
    "text": "KAMPUNG",
    "startFrame": 1875,
    "endFrame": 1889
  },
  {
    "text": "TERNYATA",
    "startFrame": 1889,
    "endFrame": 1903
  },
  {
    "text": "SUDAH",
    "startFrame": 1903,
    "endFrame": 1915
  },
  {
    "text": "GEGER",
    "startFrame": 1915,
    "endFrame": 1945,
    "highlight": true
  },
  {
    "text": "WARGA",
    "startFrame": 1945,
    "endFrame": 1957
  },
  {
    "text": "MEMBAWA",
    "startFrame": 1957,
    "endFrame": 1970
  },
  {
    "text": "SENTER",
    "startFrame": 1970,
    "endFrame": 1985,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1985,
    "endFrame": 1990
  },
  {
    "text": "MEMUKUL",
    "startFrame": 1990,
    "endFrame": 2005
  },
  {
    "text": "KENTONGAN",
    "startFrame": 2005,
    "endFrame": 2019,
    "highlight": true
  },
  {
    "text": "BAMBU",
    "startFrame": 2019,
    "endFrame": 2033,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 2033,
    "endFrame": 2045
  },
  {
    "text": "JAM",
    "startFrame": 2045,
    "endFrame": 2050,
    "highlight": true
  },
  {
    "text": "SEPULUH",
    "startFrame": 2050,
    "endFrame": 2063,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 2063,
    "endFrame": 2081,
    "highlight": true
  },
  {
    "text": "MENCARIKU",
    "startFrame": 2081,
    "endFrame": 2101
  },
  {
    "text": "BERKELILING",
    "startFrame": 2101,
    "endFrame": 2120
  },
  {
    "text": "DESA",
    "startFrame": 2120,
    "endFrame": 2144
  },
  {
    "text": "BEGITU",
    "startFrame": 2157,
    "endFrame": 2171
  },
  {
    "text": "SOROT",
    "startFrame": 2171,
    "endFrame": 2182
  },
  {
    "text": "SENTER",
    "startFrame": 2182,
    "endFrame": 2195,
    "highlight": true
  },
  {
    "text": "MENGENAI",
    "startFrame": 2195,
    "endFrame": 2206
  },
  {
    "text": "WAJAHKU",
    "startFrame": 2206,
    "endFrame": 2239
  },
  {
    "text": "AKU",
    "startFrame": 2239,
    "endFrame": 2249
  },
  {
    "text": "BARU",
    "startFrame": 2249,
    "endFrame": 2255
  },
  {
    "text": "TERSADAR",
    "startFrame": 2255,
    "endFrame": 2291,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 2291,
    "endFrame": 2318
  },
  {
    "text": "AKU",
    "startFrame": 2318,
    "endFrame": 2326
  },
  {
    "text": "DUDUK",
    "startFrame": 2326,
    "endFrame": 2338
  },
  {
    "text": "LINGLUNG",
    "startFrame": 2338,
    "endFrame": 2349,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2349,
    "endFrame": 2354
  },
  {
    "text": "BALIK",
    "startFrame": 2354,
    "endFrame": 2361
  },
  {
    "text": "RUMPUN",
    "startFrame": 2361,
    "endFrame": 2373,
    "highlight": true
  },
  {
    "text": "BAMBU",
    "startFrame": 2373,
    "endFrame": 2385,
    "highlight": true
  },
  {
    "text": "PINGGIR",
    "startFrame": 2385,
    "endFrame": 2395
  },
  {
    "text": "SUNGAI",
    "startFrame": 2395,
    "endFrame": 2421,
    "highlight": true
  },
  {
    "text": "JAUH",
    "startFrame": 2421,
    "endFrame": 2433
  },
  {
    "text": "SEKALI",
    "startFrame": 2433,
    "endFrame": 2444
  },
  {
    "text": "DARI",
    "startFrame": 2444,
    "endFrame": 2450
  },
  {
    "text": "WARUNG",
    "startFrame": 2450,
    "endFrame": 2479
  },
  {
    "text": "TANGANKU",
    "startFrame": 2496,
    "endFrame": 2514
  },
  {
    "text": "GEMETAR",
    "startFrame": 2514,
    "endFrame": 2532,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 2532,
    "endFrame": 2542
  },
  {
    "text": "WARGA",
    "startFrame": 2542,
    "endFrame": 2551
  },
  {
    "text": "MENUNTUNKU",
    "startFrame": 2551,
    "endFrame": 2569
  },
  {
    "text": "PULANG",
    "startFrame": 2569,
    "endFrame": 2597
  },
  {
    "text": "RASANYA",
    "startFrame": 2597,
    "endFrame": 2613
  },
  {
    "text": "TADI",
    "startFrame": 2613,
    "endFrame": 2618
  },
  {
    "text": "AKU",
    "startFrame": 2618,
    "endFrame": 2624
  },
  {
    "text": "CUMA",
    "startFrame": 2624,
    "endFrame": 2633
  },
  {
    "text": "PERGI",
    "startFrame": 2633,
    "endFrame": 2640
  },
  {
    "text": "LIMA",
    "startFrame": 2640,
    "endFrame": 2645,
    "highlight": true
  },
  {
    "text": "MENIT",
    "startFrame": 2645,
    "endFrame": 2669,
    "highlight": true
  },
  {
    "text": "PADAHAL",
    "startFrame": 2669,
    "endFrame": 2690
  },
  {
    "text": "JAM",
    "startFrame": 2690,
    "endFrame": 2695,
    "highlight": true
  },
  {
    "text": "DINDING",
    "startFrame": 2695,
    "endFrame": 2706
  },
  {
    "text": "DI",
    "startFrame": 2706,
    "endFrame": 2710
  },
  {
    "text": "RUMAH",
    "startFrame": 2710,
    "endFrame": 2720
  },
  {
    "text": "SIMBAH",
    "startFrame": 2720,
    "endFrame": 2735,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 2735,
    "endFrame": 2743
  },
  {
    "text": "MENUNJUKKAN",
    "startFrame": 2743,
    "endFrame": 2759
  },
  {
    "text": "LEWAT",
    "startFrame": 2759,
    "endFrame": 2767
  },
  {
    "text": "JAM",
    "startFrame": 2767,
    "endFrame": 2772,
    "highlight": true
  },
  {
    "text": "SEPULUH",
    "startFrame": 2772,
    "endFrame": 2784,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 2784,
    "endFrame": 2808,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 2808,
    "endFrame": 2815
  },
  {
    "text": "SUDAH",
    "startFrame": 2815,
    "endFrame": 2825
  },
  {
    "text": "HILANG",
    "startFrame": 2825,
    "endFrame": 2832,
    "highlight": true
  },
  {
    "text": "EMPAT",
    "startFrame": 2832,
    "endFrame": 2842,
    "highlight": true
  },
  {
    "text": "JAM",
    "startFrame": 2842,
    "endFrame": 2870,
    "highlight": true
  },
  {
    "text": "SIMBAH",
    "startFrame": 2870,
    "endFrame": 2890,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2890,
    "endFrame": 2899
  },
  {
    "text": "MEMELUKKU",
    "startFrame": 2899,
    "endFrame": 2917
  },
  {
    "text": "SAMBIL",
    "startFrame": 2917,
    "endFrame": 2928
  },
  {
    "text": "MENANGIS",
    "startFrame": 2928,
    "endFrame": 2962,
    "highlight": true
  },
  {
    "text": "SEJAK",
    "startFrame": 2962,
    "endFrame": 2971
  },
  {
    "text": "MALAM",
    "startFrame": 2971,
    "endFrame": 2981,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2981,
    "endFrame": 2995
  },
  {
    "text": "AKU",
    "startFrame": 2995,
    "endFrame": 3005
  },
  {
    "text": "PERCAYA",
    "startFrame": 3005,
    "endFrame": 3031
  },
  {
    "text": "PESAN",
    "startFrame": 3031,
    "endFrame": 3041,
    "highlight": true
  },
  {
    "text": "ORANG",
    "startFrame": 3041,
    "endFrame": 3049
  },
  {
    "text": "TUA",
    "startFrame": 3049,
    "endFrame": 3058,
    "highlight": true
  },
  {
    "text": "BUKAN",
    "startFrame": 3058,
    "endFrame": 3067
  },
  {
    "text": "SEKADAR",
    "startFrame": 3067,
    "endFrame": 3082
  },
  {
    "text": "MITOS",
    "startFrame": 3082,
    "endFrame": 3103
  },
  {
    "text": "MELAINKAN",
    "startFrame": 3103,
    "endFrame": 3125
  },
  {
    "text": "PAGAR",
    "startFrame": 3125,
    "endFrame": 3139
  },
  {
    "text": "AGAR",
    "startFrame": 3139,
    "endFrame": 3148
  },
  {
    "text": "KITA",
    "startFrame": 3148,
    "endFrame": 3160
  },
  {
    "text": "SELALU",
    "startFrame": 3160,
    "endFrame": 3170
  },
  {
    "text": "SELAMAT",
    "startFrame": 3170,
    "endFrame": 3197,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 5,
    "endFrame": 55,
    "tokens": [
      {
        "text": "Liburan",
        "highlight": false
      },
      {
        "text": "kemarin",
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
    "startFrame": 55,
    "endFrame": 77,
    "tokens": [
      {
        "text": "pulang",
        "highlight": false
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
    "startFrame": 77,
    "endFrame": 125,
    "tokens": [
      {
        "text": "Simbah",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "desa.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 125,
    "endFrame": 155,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "langit",
        "highlight": false
      },
      {
        "text": "mulai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 155,
    "endFrame": 207,
    "tokens": [
      {
        "text": "memerah",
        "highlight": false
      },
      {
        "text": "menjelang",
        "highlight": false
      },
      {
        "text": "maghrib,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 207,
    "endFrame": 232,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "pamit",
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
    "startFrame": 232,
    "endFrame": 262,
    "tokens": [
      {
        "text": "membeli",
        "highlight": false
      },
      {
        "text": "jajan",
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
    "startFrame": 262,
    "endFrame": 299,
    "tokens": [
      {
        "text": "warung",
        "highlight": false
      },
      {
        "text": "ujung",
        "highlight": false
      },
      {
        "text": "gang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 307,
    "endFrame": 331,
    "tokens": [
      {
        "text": "Jangan",
        "highlight": true
      },
      {
        "text": "keluar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 331,
    "endFrame": 354,
    "tokens": [
      {
        "text": "main",
        "highlight": false
      },
      {
        "text": "pas",
        "highlight": false
      },
      {
        "text": "waktu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 354,
    "endFrame": 394,
    "tokens": [
      {
        "text": "maghrib,",
        "highlight": true
      },
      {
        "text": "Ngger...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 394,
    "endFrame": 457,
    "tokens": [
      {
        "text": "nanti",
        "highlight": false
      },
      {
        "text": "dibawa",
        "highlight": false
      },
      {
        "text": "sandikala.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 467,
    "endFrame": 487,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "hanya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 487,
    "endFrame": 532,
    "tokens": [
      {
        "text": "tersenyum",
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
    "startFrame": 532,
    "endFrame": 554,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "kota",
        "highlight": false
      },
      {
        "text": "jam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 554,
    "endFrame": 578,
    "tokens": [
      {
        "text": "enam",
        "highlight": false
      },
      {
        "text": "sore",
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
    "startFrame": 578,
    "endFrame": 611,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "ramai,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 611,
    "endFrame": 627,
    "tokens": [
      {
        "text": "masa",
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
    "startFrame": 627,
    "endFrame": 650,
    "tokens": [
      {
        "text": "desa",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "boleh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 650,
    "endFrame": 695,
    "tokens": [
      {
        "text": "keluar",
        "highlight": true
      },
      {
        "text": "sebentar?",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 695,
    "endFrame": 743,
    "tokens": [
      {
        "text": "Simbah",
        "highlight": true
      },
      {
        "text": "kutinggal",
        "highlight": false
      },
      {
        "text": "masuk,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 743,
    "endFrame": 776,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "tetap",
        "highlight": false
      },
      {
        "text": "nekat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 776,
    "endFrame": 829,
    "tokens": [
      {
        "text": "berjalan",
        "highlight": false
      },
      {
        "text": "keluar",
        "highlight": true
      },
      {
        "text": "gang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 836,
    "endFrame": 889,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "hawanya",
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
    "startFrame": 889,
    "endFrame": 929,
    "tokens": [
      {
        "text": "dingin",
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
    "startFrame": 929,
    "endFrame": 987,
    "tokens": [
      {
        "text": "Langit",
        "highlight": false
      },
      {
        "text": "merah",
        "highlight": true
      },
      {
        "text": "keunguan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 987,
    "endFrame": 1012,
    "tokens": [
      {
        "text": "gang",
        "highlight": false
      },
      {
        "text": "desa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1012,
    "endFrame": 1034,
    "tokens": [
      {
        "text": "sunyi",
        "highlight": true
      },
      {
        "text": "tak",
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
    "startFrame": 1034,
    "endFrame": 1071,
    "tokens": [
      {
        "text": "orang",
        "highlight": false
      },
      {
        "text": "lewat.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1071,
    "endFrame": 1096,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "sampai",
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
    "startFrame": 1096,
    "endFrame": 1129,
    "tokens": [
      {
        "text": "bawah",
        "highlight": false
      },
      {
        "text": "pohon",
        "highlight": false
      },
      {
        "text": "beringin",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1129,
    "endFrame": 1145,
    "tokens": [
      {
        "text": "tua",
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
    "startFrame": 1145,
    "endFrame": 1191,
    "tokens": [
      {
        "text": "akarnya",
        "highlight": false
      },
      {
        "text": "menjuntai,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1191,
    "endFrame": 1222,
    "tokens": [
      {
        "text": "kulihat",
        "highlight": false
      },
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "anak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1222,
    "endFrame": 1265,
    "tokens": [
      {
        "text": "kecil",
        "highlight": false
      },
      {
        "text": "berbaju",
        "highlight": false
      },
      {
        "text": "lusuh",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1265,
    "endFrame": 1322,
    "tokens": [
      {
        "text": "berdiri",
        "highlight": false
      },
      {
        "text": "sendirian.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1331,
    "endFrame": 1355,
    "tokens": [
      {
        "text": "Ikut",
        "highlight": false
      },
      {
        "text": "main",
        "highlight": false
      },
      {
        "text": "petak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1355,
    "endFrame": 1391,
    "tokens": [
      {
        "text": "umpet",
        "highlight": true
      },
      {
        "text": "yuk,",
        "highlight": false
      },
      {
        "text": "Mas...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1391,
    "endFrame": 1442,
    "tokens": [
      {
        "text": "rumahnya",
        "highlight": false
      },
      {
        "text": "dekat",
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
    "startFrame": 1454,
    "endFrame": 1493,
    "tokens": [
      {
        "text": "Aneh",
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
    "startFrame": 1493,
    "endFrame": 1528,
    "tokens": [
      {
        "text": "kakiku",
        "highlight": false
      },
      {
        "text": "seperti",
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
    "startFrame": 1528,
    "endFrame": 1562,
    "tokens": [
      {
        "text": "melangkah",
        "highlight": false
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
    "startFrame": 1562,
    "endFrame": 1601,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "belakangnya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1601,
    "endFrame": 1634,
    "tokens": [
      {
        "text": "Namun",
        "highlight": false
      },
      {
        "text": "baru",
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
    "startFrame": 1634,
    "endFrame": 1673,
    "tokens": [
      {
        "text": "langkah",
        "highlight": false
      },
      {
        "text": "berjalan,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1673,
    "endFrame": 1728,
    "tokens": [
      {
        "text": "sekelilingku",
        "highlight": false
      },
      {
        "text": "menjadi",
        "highlight": false
      },
      {
        "text": "gelap...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1728,
    "endFrame": 1766,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "semua",
        "highlight": false
      },
      {
        "text": "suara",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1766,
    "endFrame": 1816,
    "tokens": [
      {
        "text": "mendadak",
        "highlight": false
      },
      {
        "text": "hilang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1829,
    "endFrame": 1861,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "tahu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1861,
    "endFrame": 1889,
    "tokens": [
      {
        "text": "kalau",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "kampung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1889,
    "endFrame": 1945,
    "tokens": [
      {
        "text": "ternyata",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "geger.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1945,
    "endFrame": 1985,
    "tokens": [
      {
        "text": "Warga",
        "highlight": false
      },
      {
        "text": "membawa",
        "highlight": false
      },
      {
        "text": "senter",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1985,
    "endFrame": 2019,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "memukul",
        "highlight": false
      },
      {
        "text": "kentongan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2019,
    "endFrame": 2050,
    "tokens": [
      {
        "text": "bambu",
        "highlight": true
      },
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "jam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2050,
    "endFrame": 2081,
    "tokens": [
      {
        "text": "sepuluh",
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
    "startFrame": 2081,
    "endFrame": 2150,
    "tokens": [
      {
        "text": "mencariku",
        "highlight": false
      },
      {
        "text": "berkeliling",
        "highlight": false
      },
      {
        "text": "desa.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2157,
    "endFrame": 2195,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "sorot",
        "highlight": false
      },
      {
        "text": "senter",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2195,
    "endFrame": 2239,
    "tokens": [
      {
        "text": "mengenai",
        "highlight": false
      },
      {
        "text": "wajahku,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2239,
    "endFrame": 2291,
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
        "text": "tersadar...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2291,
    "endFrame": 2338,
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
        "text": "duduk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2338,
    "endFrame": 2361,
    "tokens": [
      {
        "text": "linglung",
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
    "startFrame": 2361,
    "endFrame": 2385,
    "tokens": [
      {
        "text": "rumpun",
        "highlight": true
      },
      {
        "text": "bambu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2385,
    "endFrame": 2421,
    "tokens": [
      {
        "text": "pinggir",
        "highlight": false
      },
      {
        "text": "sungai,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2421,
    "endFrame": 2444,
    "tokens": [
      {
        "text": "jauh",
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
    "startFrame": 2444,
    "endFrame": 2485,
    "tokens": [
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "warung.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2496,
    "endFrame": 2542,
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
        "text": "saat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2542,
    "endFrame": 2597,
    "tokens": [
      {
        "text": "warga",
        "highlight": false
      },
      {
        "text": "menuntunku",
        "highlight": false
      },
      {
        "text": "pulang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2597,
    "endFrame": 2618,
    "tokens": [
      {
        "text": "Rasanya",
        "highlight": false
      },
      {
        "text": "tadi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2618,
    "endFrame": 2640,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "pergi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2640,
    "endFrame": 2669,
    "tokens": [
      {
        "text": "lima",
        "highlight": true
      },
      {
        "text": "menit...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2669,
    "endFrame": 2706,
    "tokens": [
      {
        "text": "padahal",
        "highlight": false
      },
      {
        "text": "jam",
        "highlight": true
      },
      {
        "text": "dinding",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2706,
    "endFrame": 2735,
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
        "text": "Simbah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2735,
    "endFrame": 2767,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "menunjukkan",
        "highlight": false
      },
      {
        "text": "lewat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2767,
    "endFrame": 2808,
    "tokens": [
      {
        "text": "jam",
        "highlight": true
      },
      {
        "text": "sepuluh",
        "highlight": true
      },
      {
        "text": "malam.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2808,
    "endFrame": 2832,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "hilang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2832,
    "endFrame": 2870,
    "tokens": [
      {
        "text": "empat",
        "highlight": true
      },
      {
        "text": "jam!",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2870,
    "endFrame": 2917,
    "tokens": [
      {
        "text": "Simbah",
        "highlight": true
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "memelukku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2917,
    "endFrame": 2962,
    "tokens": [
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "menangis.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2962,
    "endFrame": 2995,
    "tokens": [
      {
        "text": "Sejak",
        "highlight": false
      },
      {
        "text": "malam",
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
    "startFrame": 2995,
    "endFrame": 3031,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "percaya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3031,
    "endFrame": 3058,
    "tokens": [
      {
        "text": "pesan",
        "highlight": true
      },
      {
        "text": "orang",
        "highlight": false
      },
      {
        "text": "tua",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3058,
    "endFrame": 3103,
    "tokens": [
      {
        "text": "bukan",
        "highlight": false
      },
      {
        "text": "sekadar",
        "highlight": false
      },
      {
        "text": "mitos,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3103,
    "endFrame": 3148,
    "tokens": [
      {
        "text": "melainkan",
        "highlight": false
      },
      {
        "text": "pagar",
        "highlight": false
      },
      {
        "text": "agar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3148,
    "endFrame": 3211,
    "tokens": [
      {
        "text": "kita",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "selamat.",
        "highlight": true
      }
    ]
  }
],
};
