import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 13 (Sinematik V4 Dynamic Motion): "SUAMI YANG DIAM 15 MENIT DI MOTOR" (B1)
 * - 4 Set 3D Hidup: Teras Malam Motor Bebek -> Ruang Tamu Tirai & Jam 21:15 -> Macro Amplop PHK -> Spion Latihan Senyum
 * - Kontras biru malam dingin di teras vs kuning hangat di dalam rumah
 */
export const EPISODE_SUAMI_DIAM_DI_MOTOR: EpisodeConfig = {
  id: 'SuamiDiamDiMotor',
  title: {
    line1: '15 MENIT DI MOTOR',
    line2: 'Sebelum Masuk Rumah',
  },
  coverThumbnail: {
    src: 'assets/suami-diam-di-motor/cover-bg.jpg',
    badge: 'EP 13 • RENUNGAN',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/suami-diam-di-motor/vo.mp3',
  bgmSrc: 'assets/suami-diam-di-motor/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat reveal Amplop PHK kusut sampai selesai latihan senyum di spion
  bgmSilenceRange: [1085, 1925],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..186): Hook — Suami duduk diam di motor teras malam ===
    {
      id: 's01-teras-malam-diam-di-motor',
      durationInFrames: 186,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasMalamMotorV4',
        lighting: 'v4WarmPorchSanctuary',
        ep13CurtainPeekOpen: false,
        ep13ShowBriefcaseOnMotor: true,
        ep13MotorRotationY: 0.52,
        camFrom: [0.42, 1.44, 3.65],
        camTo: [0.16, 1.32, 3.05],
        camArcX: 0.14,
        lookFrom: [0.02, 0.96, 0.05],
        lookTo: [0.02, 0.94, 0.05],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-diam-1',
            role: 'bapakJaketTipis',
            position: [0.0, 0, 0.085],
            rotationY: 0.52,
            scale: 1.0,
            posture: 'rideMoped',
            action: 'sitMopedHunched',
            mood: 'thoughtful',
            headPitch: 0.24,
            wearHelmet: true,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 2 (Global 186..377): Istri mengintip dari balik tirai jendela, jam 21:15 ===
    {
      id: 's02-istri-intip-tirai-jam-2115',
      durationInFrames: 191,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuTiraiV4',
        lighting: 'v4NightPendantWarm',
        ep13CurtainParted: true,
        ep13FrontDoorOpen: false,
        camFrom: [-0.42, 1.48, 1.45],
        camTo: [-0.12, 1.42, 0.72],
        camArcX: -0.1,
        lookFrom: [0.55, 1.42, -1.65],
        lookTo: [0.42, 1.44, -1.68],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-mengintip-1',
            role: 'ibuMuda',
            position: [0.28, 0, -1.18],
            rotationY: 3.1,
            scale: 0.96,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            headYaw: 0.08,
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 3 (Global 377..581): 10-15 menit duduk diam di depan pagar ===
    {
      id: 's03-sepuluh-limabelas-menit-pagar',
      durationInFrames: 204,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasMalamMotorV4',
        lighting: 'v4TwilightStreetCinema',
        ep13CurtainPeekOpen: true,
        ep13ShowBriefcaseOnMotor: true,
        ep13MotorRotationY: 0.52,
        camFrom: [1.55, 1.56, 2.35],
        camTo: [1.02, 1.38, 2.02],
        camArcY: 0.06,
        lookFrom: [0.02, 0.92, 0.08],
        lookTo: [0.0, 0.9, 0.08],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-diam-2',
            role: 'bapakJaketTipis',
            position: [0.0, 0, 0.085],
            rotationY: 0.52,
            scale: 1.0,
            posture: 'rideMoped',
            action: 'sitMopedHunched',
            mood: 'thoughtful',
            headPitch: 0.3,
            wearHelmet: true,
            blinkOffset: 44,
          },
        ],
      },
    },

    // === SHOT 4 (Global 581..780): Close-up pikiran buruk istri di balik tirai ===
    {
      id: 's04-istri-gelisah-balik-tirai',
      durationInFrames: 199,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuTiraiV4',
        lighting: 'v4NightPendantWarm',
        ep13CurtainParted: true,
        camFrom: [-0.36, 1.46, -0.18],
        camTo: [-0.14, 1.44, -0.46],
        camArcX: 0.06,
        lookFrom: [0.22, 1.34, -1.16],
        lookTo: [0.24, 1.35, -1.18],
        fov: 38,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-curiga-cu',
            role: 'ibuMuda',
            position: [0.26, 0, -1.18],
            rotationY: -0.58,
            scale: 0.96,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 95, mood: 'surprised' },
            headYaw: -0.22,
            headPitch: 0.04,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 5 (Global 780..994): Istri melangkah keluar pelan lewat pintu samping ===
    {
      id: 's05-istri-keluar-pintu-samping',
      durationInFrames: 214,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasMalamMotorV4',
        lighting: 'v4WarmPorchSanctuary',
        ep13SideDoorOpen: true,
        ep13HelmetOnMirror: true,
        ep13ShowBriefcaseOnMotor: true,
        ep13MotorRotationY: 0.52,
        camFrom: [-1.85, 1.24, 2.55],
        camTo: [-1.15, 1.26, 2.25],
        camArcX: 0.12,
        lookFrom: [-1.1, 0.96, -0.7],
        lookTo: [-0.38, 0.94, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-di-motor-5',
            role: 'bapakJaketTipis',
            position: [0.0, 0, 0.085],
            rotationY: 0.52,
            scale: 1.0,
            posture: 'rideMoped',
            action: 'sitMopedHunched',
            mood: 'thoughtful',
            headPitch: 0.32,
            wearHelmet: false,
            blinkOffset: 15,
          },
          {
            id: 'istri-melangkah-keluar',
            role: 'ibuMuda',
            walkFrom: [-2.12, 0, -1.45],
            position: [-1.42, 0, -0.55],
            walkRotationYFrom: 0.55,
            rotationY: 0.92,
            scale: 0.96,
            posture: 'stand',
            action: 'walk',
            walkFrames: [20, 155],
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 165, mood: 'surprised' },
            blinkOffset: 52,
          },
        ],
      },
    },

    // === SHOT 6 (Global 994..1327): REVEAL 1 — Macro Amplop Putih Kusut "PEMBERITAHUAN PHK" ===
    {
      id: 's06-reveal-amplop-phk-kusut',
      durationInFrames: 333,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'amplopPHKMacroV4',
        lighting: 'cozyNight',
        camFrom: [0.05, 0.28, 2.05],
        camTo: [0.0, 0.2, 1.72],
        camArcX: -0.04,
        lookFrom: [0.0, 0.14, 0.05],
        lookTo: [0.0, 0.14, 0.05],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 7 (Global 1327..1562): REVEAL 2 — Bahu bergetar, mengusap wajah menahan air mata ===
    {
      id: 's07-bahu-bergetar-usap-wajah',
      durationInFrames: 235,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasMalamMotorV4',
        lighting: 'v4WarmPorchSanctuary',
        ep13HelmetOnMirror: true,
        ep13ShowBriefcaseOnMotor: true,
        ep13MotorRotationY: 0.52,
        camFrom: [1.05, 1.34, 1.62],
        camTo: [0.82, 1.28, 1.34],
        camArcY: -0.04,
        lookFrom: [0.04, 1.08, 0.12],
        lookTo: [0.04, 1.06, 0.12],
        fov: 38,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-menangis-diam',
            role: 'bapakJaketTipis',
            position: [0.0, 0, 0.085],
            rotationY: 0.52,
            scale: 1.0,
            posture: 'rideMoped',
            action: 'sitMopedWipeFace',
            mood: 'moved',
            teary: true,
            headPitch: 0.22,
            wearHelmet: false,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1562..1819): REVEAL 3 IKONIK — Pantulan Spion Motor Latihan Senyum ===
    {
      id: 's08-spion-motor-latihan-senyum',
      durationInFrames: 257,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'spionLatihanSenyumV4',
        lighting: 'cozyNight',
        ep13SmileFrames: [108, 224],
        camFrom: [0.1, 0.1, 2.45],
        camTo: [0.02, 0.08, 2.1],
        camArcX: -0.04,
        lookFrom: [0.0, 0.06, 0.0],
        lookTo: [0.0, 0.06, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 9 (Global 1819..2076): Masuk rumah dengan senyum utuh menyambut anak ===
    {
      id: 's09-masuk-rumah-senyum-utuh',
      durationInFrames: 257,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuTiraiV4',
        lighting: 'v4NightPendantWarm',
        ep13FrontDoorOpen: true,
        ep13ShowTeaCupOnTable: false,
        camFrom: [0.65, 1.38, 2.38],
        camTo: [0.35, 1.32, 1.92],
        camArcX: -0.1,
        lookFrom: [-0.95, 0.94, -0.78],
        lookTo: [-0.62, 0.94, -0.52],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-masuk-tersenyum',
            role: 'bapakJaketTipis',
            walkFrom: [-1.72, 0, -1.55],
            position: [-0.95, 0, -0.75],
            walkRotationYFrom: 0.45,
            rotationY: 0.68,
            scale: 1.0,
            posture: 'stand',
            action: 'walk',
            walkFrames: [12, 118],
            mood: 'warmSmile',
            moodAfter: { atLocalFrame: 120, mood: 'happy' },
            headPitch: 0.14,
            blinkOffset: 14,
          },
          {
            id: 'anak-menyambut-ayah',
            role: 'anakKecil',
            walkFrom: [0.15, 0, -0.15],
            position: [-0.42, 0, -0.52],
            walkRotationYFrom: -1.1,
            rotationY: -1.15,
            scale: 0.72,
            posture: 'stand',
            action: 'walk',
            walkFrames: [25, 130],
            mood: 'happy',
            headPitch: -0.14,
            blinkOffset: 40,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2076..2253): Di balik pintu dapur, istri menutup mulut lemas ===
    {
      id: 's10-istri-pintu-dapur-lemas',
      durationInFrames: 177,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuTiraiV4',
        lighting: 'v4NightPendantWarm',
        ep13ShowKitchenDoorwayFrame: true,
        camFrom: [0.55, 1.42, 2.38],
        camTo: [0.85, 1.38, 2.02],
        camArcX: 0.06,
        lookFrom: [1.38, 1.24, 1.12],
        lookTo: [1.4, 1.25, 1.12],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-menutup-mulut',
            role: 'ibuMuda',
            position: [1.42, 0, 1.12],
            rotationY: -0.82,
            scale: 0.96,
            posture: 'stand',
            action: 'standCoverMouth',
            mood: 'moved',
            teary: true,
            headPitch: 0.06,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2253..2440): Teh hangat & pelukan istri dari belakang ===
    {
      id: 's11-teh-hangat-pelukan-istri',
      durationInFrames: 187,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuTiraiV4',
        lighting: 'v4NightPendantWarm',
        ep13ShowTeaCupOnTable: true,
        camFrom: [-0.22, 1.34, 2.25],
        camTo: [-0.36, 1.28, 1.82],
        camArcX: -0.08,
        lookFrom: [-0.45, 0.98, 0.18],
        lookTo: [-0.45, 1.0, 0.18],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-duduk-meja',
            role: 'bapakJaketTipis',
            position: [-0.5, 0, 0.22],
            rotationY: 1.5708,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'moved',
            moodAfter: { atLocalFrame: 85, mood: 'warmSmile' },
            headPitch: 0.08,
            blinkOffset: 16,
          },
          {
            id: 'istri-peluk-pundak',
            role: 'ibuMuda',
            position: [-0.88, 0, 0.22],
            rotationY: 1.5708,
            scale: 0.96,
            posture: 'stand',
            action: 'standHugShoulders',
            mood: 'warmSmile',
            teary: true,
            headPitch: 0.14,
            blinkOffset: 50,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2440..2640, dissolve 12f -> 212f): Penutup Hangat Pull-back Rumah Malam ===
    {
      id: 's12-penutup-rumah-tetap-aman',
      durationInFrames: 212,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terasMalamMotorV4',
        lighting: 'v4WarmPorchSanctuary',
        ep13CurtainPeekOpen: false,
        ep13ShowBriefcaseOnMotor: false,
        ep13HelmetOnMirror: true,
        ep13WindowWarmGlow: 1.0,
        ep13MotorRotationY: 0.52,
        camFrom: [0.18, 1.48, 3.25],
        camTo: [0.0, 1.88, 4.75],
        camArcY: 0.12,
        lookFrom: [0.05, 1.15, -0.45],
        lookTo: [0.0, 1.45, -1.2],
        fov: 46,
        camEasing: 'inOutQuad',
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-malam-1',
      src: 'assets/suami-diam-di-motor/sfx/night_porch_crickets.mp3',
      startFrame: 0,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-motor-mati',
      src: 'assets/suami-diam-di-motor/sfx/moped_engine_off_porch.mp3',
      startFrame: 20,
      durationInFrames: 72,
      volume: 0.45,
    },
    {
      id: 'sfx-tirai-sibak',
      src: 'assets/suami-diam-di-motor/sfx/curtain_rustle_soft.mp3',
      startFrame: 192,
      durationInFrames: 52,
      volume: 0.42,
    },
    {
      id: 'sfx-malam-2',
      src: 'assets/suami-diam-di-motor/sfx/night_porch_crickets.mp3',
      startFrame: 377,
      durationInFrames: 210,
      volume: 0.32,
    },
    {
      id: 'sfx-pintu-samping',
      src: 'assets/suami-diam-di-motor/sfx/door_creak_quiet.mp3',
      startFrame: 792,
      durationInFrames: 66,
      volume: 0.44,
    },
    {
      id: 'sfx-amplop-phk',
      src: 'assets/suami-diam-di-motor/sfx/paper_envelope_crumple.mp3',
      startFrame: 1090,
      durationInFrames: 66,
      volume: 0.56,
    },
    {
      id: 'sfx-malam-sunyi-reveal',
      src: 'assets/suami-diam-di-motor/sfx/night_porch_crickets.mp3',
      startFrame: 1120,
      durationInFrames: 420,
      volume: 0.24,
    },
    {
      id: 'sfx-tarik-napas-spion',
      src: 'assets/suami-diam-di-motor/sfx/deep_sigh_exhale.mp3',
      startFrame: 1658,
      durationInFrames: 72,
      volume: 0.52,
    },
    {
      id: 'sfx-pintu-masuk-teh',
      src: 'assets/suami-diam-di-motor/sfx/door_latch_warm_tea.mp3',
      startFrame: 1932,
      durationInFrames: 66,
      volume: 0.42,
    },
    {
      id: 'sfx-malam-penutup',
      src: 'assets/suami-diam-di-motor/sfx/night_porch_crickets.mp3',
      startFrame: 2430,
      durationInFrames: 220,
      volume: 0.34,
    },
  ],
  words: [
  {
    "text": "SUDAH",
    "startFrame": 4,
    "endFrame": 16
  },
  {
    "text": "DUA",
    "startFrame": 16,
    "endFrame": 23
  },
  {
    "text": "MINGGU",
    "startFrame": 23,
    "endFrame": 30
  },
  {
    "text": "INI",
    "startFrame": 30,
    "endFrame": 54
  },
  {
    "text": "ADA",
    "startFrame": 54,
    "endFrame": 61
  },
  {
    "text": "SATU",
    "startFrame": 61,
    "endFrame": 71
  },
  {
    "text": "KEBIASAAN",
    "startFrame": 71,
    "endFrame": 88
  },
  {
    "text": "SUAMINYA",
    "startFrame": 88,
    "endFrame": 112
  },
  {
    "text": "YANG",
    "startFrame": 112,
    "endFrame": 119
  },
  {
    "text": "BIKIN",
    "startFrame": 119,
    "endFrame": 131
  },
  {
    "text": "ISTRINYA",
    "startFrame": 131,
    "endFrame": 145
  },
  {
    "text": "MULAI",
    "startFrame": 145,
    "endFrame": 152
  },
  {
    "text": "CURIGA",
    "startFrame": 152,
    "endFrame": 186,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 186,
    "endFrame": 199
  },
  {
    "text": "PULANG",
    "startFrame": 199,
    "endFrame": 212
  },
  {
    "text": "KERJA",
    "startFrame": 212,
    "endFrame": 232
  },
  {
    "text": "MESIN",
    "startFrame": 232,
    "endFrame": 239
  },
  {
    "text": "MOTOR",
    "startFrame": 239,
    "endFrame": 247,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 247,
    "endFrame": 256
  },
  {
    "text": "MATI",
    "startFrame": 256,
    "endFrame": 286,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 286,
    "endFrame": 306
  },
  {
    "text": "DIA",
    "startFrame": 306,
    "endFrame": 313
  },
  {
    "text": "TIDAK",
    "startFrame": 313,
    "endFrame": 320
  },
  {
    "text": "PERNAH",
    "startFrame": 320,
    "endFrame": 334
  },
  {
    "text": "LANGSUNG",
    "startFrame": 334,
    "endFrame": 342
  },
  {
    "text": "MASUK",
    "startFrame": 342,
    "endFrame": 350
  },
  {
    "text": "RUMAH",
    "startFrame": 350,
    "endFrame": 366
  },
  {
    "text": "SEPULUH",
    "startFrame": 377,
    "endFrame": 394
  },
  {
    "text": "MENIT",
    "startFrame": 394,
    "endFrame": 408
  },
  {
    "text": "KADANG",
    "startFrame": 423,
    "endFrame": 442
  },
  {
    "text": "LIMA",
    "startFrame": 442,
    "endFrame": 448
  },
  {
    "text": "BELAS",
    "startFrame": 448,
    "endFrame": 456
  },
  {
    "text": "MENIT",
    "startFrame": 456,
    "endFrame": 471
  },
  {
    "text": "HANYA",
    "startFrame": 485,
    "endFrame": 494
  },
  {
    "text": "DUDUK",
    "startFrame": 494,
    "endFrame": 503
  },
  {
    "text": "DIAM",
    "startFrame": 503,
    "endFrame": 513,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 513,
    "endFrame": 516
  },
  {
    "text": "ATAS",
    "startFrame": 516,
    "endFrame": 530
  },
  {
    "text": "MOTOR",
    "startFrame": 530,
    "endFrame": 537,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 537,
    "endFrame": 540
  },
  {
    "text": "DEPAN",
    "startFrame": 540,
    "endFrame": 552
  },
  {
    "text": "PAGAR",
    "startFrame": 552,
    "endFrame": 581
  },
  {
    "text": "PIKIRAN",
    "startFrame": 581,
    "endFrame": 597
  },
  {
    "text": "ISTRINYA",
    "startFrame": 597,
    "endFrame": 609
  },
  {
    "text": "MULAI",
    "startFrame": 609,
    "endFrame": 616
  },
  {
    "text": "KE",
    "startFrame": 616,
    "endFrame": 621
  },
  {
    "text": "MANA-MANA",
    "startFrame": 621,
    "endFrame": 658
  },
  {
    "text": "JANGAN-JANGAN",
    "startFrame": 658,
    "endFrame": 704
  },
  {
    "text": "DIA",
    "startFrame": 704,
    "endFrame": 708
  },
  {
    "text": "SEDANG",
    "startFrame": 708,
    "endFrame": 715
  },
  {
    "text": "MENUNGGU",
    "startFrame": 715,
    "endFrame": 728
  },
  {
    "text": "PESAN",
    "startFrame": 728,
    "endFrame": 735
  },
  {
    "text": "DARI",
    "startFrame": 735,
    "endFrame": 743
  },
  {
    "text": "ORANG",
    "startFrame": 743,
    "endFrame": 751,
    "highlight": true
  },
  {
    "text": "LAIN",
    "startFrame": 751,
    "endFrame": 766,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 780,
    "endFrame": 790
  },
  {
    "text": "ITU",
    "startFrame": 790,
    "endFrame": 804
  },
  {
    "text": "ISTRINYA",
    "startFrame": 816,
    "endFrame": 830
  },
  {
    "text": "TIDAK",
    "startFrame": 830,
    "endFrame": 838
  },
  {
    "text": "TAHAN",
    "startFrame": 838,
    "endFrame": 847
  },
  {
    "text": "LAGI",
    "startFrame": 847,
    "endFrame": 871
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 871,
    "endFrame": 912
  },
  {
    "text": "DIA",
    "startFrame": 912,
    "endFrame": 919
  },
  {
    "text": "MELANGKAH",
    "startFrame": 919,
    "endFrame": 935
  },
  {
    "text": "KELUAR",
    "startFrame": 935,
    "endFrame": 948
  },
  {
    "text": "LEWAT",
    "startFrame": 948,
    "endFrame": 957
  },
  {
    "text": "PINTU",
    "startFrame": 957,
    "endFrame": 962
  },
  {
    "text": "SAMPING",
    "startFrame": 962,
    "endFrame": 994
  },
  {
    "text": "TAPI",
    "startFrame": 994,
    "endFrame": 1003
  },
  {
    "text": "YANG",
    "startFrame": 1003,
    "endFrame": 1008
  },
  {
    "text": "DIA",
    "startFrame": 1008,
    "endFrame": 1013
  },
  {
    "text": "LIHAT",
    "startFrame": 1013,
    "endFrame": 1040
  },
  {
    "text": "BUKAN",
    "startFrame": 1040,
    "endFrame": 1054,
    "highlight": true
  },
  {
    "text": "LAYAR",
    "startFrame": 1054,
    "endFrame": 1064,
    "highlight": true
  },
  {
    "text": "HP",
    "startFrame": 1064,
    "endFrame": 1075,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1094,
    "endFrame": 1098
  },
  {
    "text": "PANGKUAN",
    "startFrame": 1098,
    "endFrame": 1111
  },
  {
    "text": "SUAMINYA",
    "startFrame": 1111,
    "endFrame": 1144
  },
  {
    "text": "ADA",
    "startFrame": 1144,
    "endFrame": 1150
  },
  {
    "text": "SELEMBAR",
    "startFrame": 1150,
    "endFrame": 1162
  },
  {
    "text": "AMPLOP",
    "startFrame": 1162,
    "endFrame": 1174,
    "highlight": true
  },
  {
    "text": "PUTIH",
    "startFrame": 1174,
    "endFrame": 1186
  },
  {
    "text": "YANG",
    "startFrame": 1186,
    "endFrame": 1195
  },
  {
    "text": "SUDAH",
    "startFrame": 1195,
    "endFrame": 1207
  },
  {
    "text": "KUSUT",
    "startFrame": 1207,
    "endFrame": 1238,
    "highlight": true
  },
  {
    "text": "SURAT",
    "startFrame": 1238,
    "endFrame": 1248
  },
  {
    "text": "PEMBERITAHUAN",
    "startFrame": 1248,
    "endFrame": 1279
  },
  {
    "text": "PHK",
    "startFrame": 1279,
    "endFrame": 1308,
    "highlight": true
  },
  {
    "text": "BAHUNYA",
    "startFrame": 1327,
    "endFrame": 1343
  },
  {
    "text": "BERGETAR",
    "startFrame": 1343,
    "endFrame": 1360,
    "highlight": true
  },
  {
    "text": "PELAN",
    "startFrame": 1360,
    "endFrame": 1394
  },
  {
    "text": "DIA",
    "startFrame": 1394,
    "endFrame": 1400
  },
  {
    "text": "MENGUSAP",
    "startFrame": 1400,
    "endFrame": 1415
  },
  {
    "text": "WAJAHNYA",
    "startFrame": 1415,
    "endFrame": 1432
  },
  {
    "text": "BERKALI-KALI",
    "startFrame": 1432,
    "endFrame": 1471
  },
  {
    "text": "BERUSAHA",
    "startFrame": 1471,
    "endFrame": 1485
  },
  {
    "text": "MENAHAN",
    "startFrame": 1485,
    "endFrame": 1497
  },
  {
    "text": "AIR",
    "startFrame": 1497,
    "endFrame": 1503,
    "highlight": true
  },
  {
    "text": "MATA",
    "startFrame": 1503,
    "endFrame": 1514,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1514,
    "endFrame": 1519
  },
  {
    "text": "JATUH",
    "startFrame": 1519,
    "endFrame": 1531
  },
  {
    "text": "SENDIRI",
    "startFrame": 1531,
    "endFrame": 1562
  },
  {
    "text": "LALU",
    "startFrame": 1562,
    "endFrame": 1586
  },
  {
    "text": "DIA",
    "startFrame": 1586,
    "endFrame": 1591
  },
  {
    "text": "MENATAP",
    "startFrame": 1591,
    "endFrame": 1604
  },
  {
    "text": "PANTULAN",
    "startFrame": 1604,
    "endFrame": 1617
  },
  {
    "text": "DIRINYA",
    "startFrame": 1617,
    "endFrame": 1628
  },
  {
    "text": "DI",
    "startFrame": 1628,
    "endFrame": 1631
  },
  {
    "text": "SPION",
    "startFrame": 1631,
    "endFrame": 1645,
    "highlight": true
  },
  {
    "text": "MOTOR",
    "startFrame": 1645,
    "endFrame": 1670,
    "highlight": true
  },
  {
    "text": "MENARIK",
    "startFrame": 1670,
    "endFrame": 1684
  },
  {
    "text": "NAPAS",
    "startFrame": 1684,
    "endFrame": 1694
  },
  {
    "text": "PANJANG",
    "startFrame": 1694,
    "endFrame": 1747
  },
  {
    "text": "DAN",
    "startFrame": 1747,
    "endFrame": 1753
  },
  {
    "text": "MELATIH",
    "startFrame": 1753,
    "endFrame": 1768
  },
  {
    "text": "SEBUAH",
    "startFrame": 1768,
    "endFrame": 1780
  },
  {
    "text": "SENYUMAN",
    "startFrame": 1780,
    "endFrame": 1802,
    "highlight": true
  },
  {
    "text": "AMPLOP",
    "startFrame": 1819,
    "endFrame": 1838,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1838,
    "endFrame": 1845
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1845,
    "endFrame": 1862
  },
  {
    "text": "DIA",
    "startFrame": 1862,
    "endFrame": 1867
  },
  {
    "text": "SELIPKAN",
    "startFrame": 1867,
    "endFrame": 1884
  },
  {
    "text": "JAUH",
    "startFrame": 1884,
    "endFrame": 1896
  },
  {
    "text": "DI",
    "startFrame": 1896,
    "endFrame": 1900
  },
  {
    "text": "DALAM",
    "startFrame": 1900,
    "endFrame": 1912
  },
  {
    "text": "TAS",
    "startFrame": 1912,
    "endFrame": 1920
  },
  {
    "text": "BEGITU",
    "startFrame": 1934,
    "endFrame": 1948
  },
  {
    "text": "PINTU",
    "startFrame": 1948,
    "endFrame": 1958
  },
  {
    "text": "DIBUKA",
    "startFrame": 1958,
    "endFrame": 1984
  },
  {
    "text": "SENYUMNYA",
    "startFrame": 1984,
    "endFrame": 2003
  },
  {
    "text": "KEMBALI",
    "startFrame": 2003,
    "endFrame": 2013
  },
  {
    "text": "UTUH",
    "startFrame": 2013,
    "endFrame": 2028,
    "highlight": true
  },
  {
    "text": "MENYAMBUT",
    "startFrame": 2028,
    "endFrame": 2038
  },
  {
    "text": "ANAK-ANAKNYA",
    "startFrame": 2038,
    "endFrame": 2076
  },
  {
    "text": "DI",
    "startFrame": 2076,
    "endFrame": 2080
  },
  {
    "text": "BALIK",
    "startFrame": 2080,
    "endFrame": 2088
  },
  {
    "text": "PINTU",
    "startFrame": 2088,
    "endFrame": 2095
  },
  {
    "text": "DAPUR",
    "startFrame": 2095,
    "endFrame": 2121
  },
  {
    "text": "ISTRINYA",
    "startFrame": 2121,
    "endFrame": 2136
  },
  {
    "text": "CUMA",
    "startFrame": 2136,
    "endFrame": 2145
  },
  {
    "text": "BISA",
    "startFrame": 2145,
    "endFrame": 2157
  },
  {
    "text": "MENUTUP",
    "startFrame": 2157,
    "endFrame": 2169
  },
  {
    "text": "MULUT",
    "startFrame": 2169,
    "endFrame": 2191
  },
  {
    "text": "KAKINYA",
    "startFrame": 2191,
    "endFrame": 2205
  },
  {
    "text": "LEMAS",
    "startFrame": 2205,
    "endFrame": 2234,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 2253,
    "endFrame": 2270
  },
  {
    "text": "LIMA",
    "startFrame": 2270,
    "endFrame": 2274
  },
  {
    "text": "BELAS",
    "startFrame": 2274,
    "endFrame": 2282
  },
  {
    "text": "MENIT",
    "startFrame": 2282,
    "endFrame": 2290
  },
  {
    "text": "DI",
    "startFrame": 2290,
    "endFrame": 2296
  },
  {
    "text": "MOTOR",
    "startFrame": 2296,
    "endFrame": 2303,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2303,
    "endFrame": 2322
  },
  {
    "text": "BUKAN",
    "startFrame": 2322,
    "endFrame": 2334,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 2334,
    "endFrame": 2342
  },
  {
    "text": "MENYEMBUNYIKAN",
    "startFrame": 2342,
    "endFrame": 2361
  },
  {
    "text": "PENGKHIANATAN",
    "startFrame": 2361,
    "endFrame": 2404,
    "highlight": true
  },
  {
    "text": "MELAINKAN",
    "startFrame": 2404,
    "endFrame": 2428
  },
  {
    "text": "WAKTU",
    "startFrame": 2428,
    "endFrame": 2440
  },
  {
    "text": "BAGINYA",
    "startFrame": 2440,
    "endFrame": 2454
  },
  {
    "text": "UNTUK",
    "startFrame": 2454,
    "endFrame": 2462
  },
  {
    "text": "MERAPIKAN",
    "startFrame": 2462,
    "endFrame": 2476
  },
  {
    "text": "LUKA",
    "startFrame": 2476,
    "endFrame": 2505,
    "highlight": true
  },
  {
    "text": "AGAR",
    "startFrame": 2505,
    "endFrame": 2514
  },
  {
    "text": "RUMAH",
    "startFrame": 2514,
    "endFrame": 2534
  },
  {
    "text": "TETAP",
    "startFrame": 2534,
    "endFrame": 2548
  },
  {
    "text": "TERASA",
    "startFrame": 2548,
    "endFrame": 2558
  },
  {
    "text": "AMAN",
    "startFrame": 2558,
    "endFrame": 2577,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 54,
    "tokens": [
      {
        "text": "Sudah",
        "highlight": false
      },
      {
        "text": "dua",
        "highlight": false
      },
      {
        "text": "minggu",
        "highlight": false
      },
      {
        "text": "ini,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 54,
    "endFrame": 88,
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
        "text": "kebiasaan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 88,
    "endFrame": 131,
    "tokens": [
      {
        "text": "suaminya",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "bikin",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 131,
    "endFrame": 186,
    "tokens": [
      {
        "text": "istrinya",
        "highlight": false
      },
      {
        "text": "mulai",
        "highlight": false
      },
      {
        "text": "curiga.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 186,
    "endFrame": 232,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": false
      },
      {
        "text": "kerja,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 232,
    "endFrame": 247,
    "tokens": [
      {
        "text": "mesin",
        "highlight": false
      },
      {
        "text": "motor",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 247,
    "endFrame": 286,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "mati...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 286,
    "endFrame": 313,
    "tokens": [
      {
        "text": "tapi",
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
    "startFrame": 313,
    "endFrame": 342,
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
        "text": "langsung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 342,
    "endFrame": 372,
    "tokens": [
      {
        "text": "masuk",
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
    "startFrame": 377,
    "endFrame": 414,
    "tokens": [
      {
        "text": "Sepuluh",
        "highlight": false
      },
      {
        "text": "menit.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 423,
    "endFrame": 448,
    "tokens": [
      {
        "text": "Kadang",
        "highlight": false
      },
      {
        "text": "lima",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 448,
    "endFrame": 477,
    "tokens": [
      {
        "text": "belas",
        "highlight": false
      },
      {
        "text": "menit.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 485,
    "endFrame": 513,
    "tokens": [
      {
        "text": "Hanya",
        "highlight": false
      },
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "diam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 513,
    "endFrame": 537,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "atas",
        "highlight": false
      },
      {
        "text": "motor",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 537,
    "endFrame": 581,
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
        "text": "pagar.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 581,
    "endFrame": 616,
    "tokens": [
      {
        "text": "Pikiran",
        "highlight": false
      },
      {
        "text": "istrinya",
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
    "startFrame": 616,
    "endFrame": 658,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "mana-mana.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 658,
    "endFrame": 704,
    "tokens": [
      {
        "text": "Jangan-jangan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 704,
    "endFrame": 715,
    "tokens": [
      {
        "text": "dia",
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
    "startFrame": 715,
    "endFrame": 743,
    "tokens": [
      {
        "text": "menunggu",
        "highlight": false
      },
      {
        "text": "pesan",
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
    "startFrame": 743,
    "endFrame": 772,
    "tokens": [
      {
        "text": "orang",
        "highlight": true
      },
      {
        "text": "lain?",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 780,
    "endFrame": 810,
    "tokens": [
      {
        "text": "Malam",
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
    "startFrame": 816,
    "endFrame": 838,
    "tokens": [
      {
        "text": "istrinya",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 838,
    "endFrame": 871,
    "tokens": [
      {
        "text": "tahan",
        "highlight": false
      },
      {
        "text": "lagi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 871,
    "endFrame": 912,
    "tokens": [
      {
        "text": "Pelan-pelan,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 912,
    "endFrame": 948,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "melangkah",
        "highlight": false
      },
      {
        "text": "keluar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 948,
    "endFrame": 994,
    "tokens": [
      {
        "text": "lewat",
        "highlight": false
      },
      {
        "text": "pintu",
        "highlight": false
      },
      {
        "text": "samping.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 994,
    "endFrame": 1040,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "lihat...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1040,
    "endFrame": 1081,
    "tokens": [
      {
        "text": "bukan",
        "highlight": true
      },
      {
        "text": "layar",
        "highlight": true
      },
      {
        "text": "HP.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1094,
    "endFrame": 1144,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "pangkuan",
        "highlight": false
      },
      {
        "text": "suaminya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1144,
    "endFrame": 1162,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "selembar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1162,
    "endFrame": 1195,
    "tokens": [
      {
        "text": "amplop",
        "highlight": true
      },
      {
        "text": "putih",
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
    "startFrame": 1195,
    "endFrame": 1238,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "kusut...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1238,
    "endFrame": 1314,
    "tokens": [
      {
        "text": "surat",
        "highlight": false
      },
      {
        "text": "pemberitahuan",
        "highlight": false
      },
      {
        "text": "PHK.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1327,
    "endFrame": 1394,
    "tokens": [
      {
        "text": "Bahunya",
        "highlight": false
      },
      {
        "text": "bergetar",
        "highlight": true
      },
      {
        "text": "pelan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1394,
    "endFrame": 1415,
    "tokens": [
      {
        "text": "Dia",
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
    "startFrame": 1415,
    "endFrame": 1471,
    "tokens": [
      {
        "text": "wajahnya",
        "highlight": false
      },
      {
        "text": "berkali-kali,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1471,
    "endFrame": 1497,
    "tokens": [
      {
        "text": "berusaha",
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
    "startFrame": 1497,
    "endFrame": 1519,
    "tokens": [
      {
        "text": "air",
        "highlight": true
      },
      {
        "text": "mata",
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
    "startFrame": 1519,
    "endFrame": 1562,
    "tokens": [
      {
        "text": "jatuh",
        "highlight": false
      },
      {
        "text": "sendiri.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1562,
    "endFrame": 1586,
    "tokens": [
      {
        "text": "Lalu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1586,
    "endFrame": 1604,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "menatap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1604,
    "endFrame": 1631,
    "tokens": [
      {
        "text": "pantulan",
        "highlight": false
      },
      {
        "text": "dirinya",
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
    "startFrame": 1631,
    "endFrame": 1670,
    "tokens": [
      {
        "text": "spion",
        "highlight": true
      },
      {
        "text": "motor.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1670,
    "endFrame": 1747,
    "tokens": [
      {
        "text": "Menarik",
        "highlight": false
      },
      {
        "text": "napas",
        "highlight": false
      },
      {
        "text": "panjang...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1747,
    "endFrame": 1768,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "melatih",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1768,
    "endFrame": 1808,
    "tokens": [
      {
        "text": "sebuah",
        "highlight": false
      },
      {
        "text": "senyuman.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1819,
    "endFrame": 1862,
    "tokens": [
      {
        "text": "Amplop",
        "highlight": true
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
    "startFrame": 1862,
    "endFrame": 1896,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "selipkan",
        "highlight": false
      },
      {
        "text": "jauh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1896,
    "endFrame": 1926,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dalam",
        "highlight": false
      },
      {
        "text": "tas.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1934,
    "endFrame": 1984,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "pintu",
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
    "startFrame": 1984,
    "endFrame": 2028,
    "tokens": [
      {
        "text": "senyumnya",
        "highlight": false
      },
      {
        "text": "kembali",
        "highlight": false
      },
      {
        "text": "utuh",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2028,
    "endFrame": 2076,
    "tokens": [
      {
        "text": "menyambut",
        "highlight": false
      },
      {
        "text": "anak-anaknya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2076,
    "endFrame": 2121,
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
        "text": "pintu",
        "highlight": false
      },
      {
        "text": "dapur,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2121,
    "endFrame": 2157,
    "tokens": [
      {
        "text": "istrinya",
        "highlight": false
      },
      {
        "text": "cuma",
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
    "startFrame": 2157,
    "endFrame": 2191,
    "tokens": [
      {
        "text": "menutup",
        "highlight": false
      },
      {
        "text": "mulut.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2191,
    "endFrame": 2240,
    "tokens": [
      {
        "text": "Kakinya",
        "highlight": false
      },
      {
        "text": "lemas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2253,
    "endFrame": 2282,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "lima",
        "highlight": false
      },
      {
        "text": "belas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2282,
    "endFrame": 2303,
    "tokens": [
      {
        "text": "menit",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "motor",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2303,
    "endFrame": 2342,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "bukan",
        "highlight": true
      },
      {
        "text": "untuk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2342,
    "endFrame": 2404,
    "tokens": [
      {
        "text": "menyembunyikan",
        "highlight": false
      },
      {
        "text": "pengkhianatan...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2404,
    "endFrame": 2454,
    "tokens": [
      {
        "text": "melainkan",
        "highlight": false
      },
      {
        "text": "waktu",
        "highlight": false
      },
      {
        "text": "baginya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2454,
    "endFrame": 2505,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "merapikan",
        "highlight": false
      },
      {
        "text": "luka,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2505,
    "endFrame": 2548,
    "tokens": [
      {
        "text": "agar",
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
    "startFrame": 2548,
    "endFrame": 2591,
    "tokens": [
      {
        "text": "terasa",
        "highlight": false
      },
      {
        "text": "aman.",
        "highlight": true
      }
    ]
  }
],
};
