import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 14 (Sinematik V4 Dynamic Motion): "KETUKAN DINDING JAM 12 MALAM" (F1)
 * - Misteri-Suspense Babak 1 -> Plot Twist Empati Hangat Babak 2 & 3
 * - 4 Set 3D: Kamar Kos Malam -> Lorong Kos Pintu 04 -> Split-Wall Cutaway Dua Kamar -> Kamar Nenek Tunanetra
 */
export const EPISODE_KETUKAN_DINDING: EpisodeConfig = {
  id: 'KetukanDinding',
  title: {
    line1: 'KETUKAN JAM 12',
    line2: 'Dari Balik Dinding Kos',
  },
  coverThumbnail: {
    src: 'assets/covers/ep014-bg.png',
    badge: 'EP 14 • MISTERI RENUNGAN',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/ketukan-dinding/vo.mp3',
  bgmSrc: 'assets/ketukan-dinding/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat melihat tongkat putih tunanetra sampai selesai bisikan pengakuan Nenek
  bgmSilenceRange: [1520, 2280],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..146): Kamar kos malam 12:00, susah tidur ===
    {
      id: 's01-kos-malam-susah-tidur',
      durationInFrames: 146,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosMalamV4',
        lighting: 'sleepHorror',
        ep14ClockPastMidnight: false,
        camFrom: [0.68, 1.48, 2.55],
        camTo: [0.35, 1.38, 2.08],
        camArcX: -0.1,
        lookFrom: [-0.45, 1.15, -0.55],
        lookTo: [-0.52, 1.05, -0.45],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-gelisah-1',
            role: 'anakDewasa',
            position: [-0.28, 0, -0.25],
            rotationY: 0.55,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            headYaw: 0.15,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 146..389): Jam 12 malam diketuk 3 kali pelan tapi jelas ===
    {
      id: 's02-ketukan-tiga-kali-dinding',
      durationInFrames: 243,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosMalamV4',
        lighting: 'sleepHorror',
        ep14ClockPastMidnight: false,
        ep14KnockStartFrame: 160,
        camFrom: [0.48, 1.32, 1.95],
        camTo: [0.22, 1.24, 1.48],
        camArcY: 0.04,
        lookFrom: [-0.72, 1.08, -0.32],
        lookTo: [-0.88, 1.1, -0.32],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-kaget-ketukan',
            role: 'anakDewasa',
            position: [-0.32, 0, -0.25],
            rotationY: 0.25,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitBedStartled',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 158, mood: 'surprised' },
            headYaw: -0.68,
            headPitch: 0.05,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 3 (Global 389..596): Lorong sepi, pintu Kamar 04 tertutup rapat ===
    {
      id: 's03-lorong-sepi-pintu-04',
      durationInFrames: 207,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lorongKosPintu04V4',
        lighting: 'v4TwilightStreetCinema',
        ep14DoorPushOpen: false,
        camFrom: [1.18, 1.42, 2.45],
        camTo: [0.72, 1.36, 1.92],
        camArcX: -0.08,
        lookFrom: [-0.18, 1.16, -1.05],
        lookTo: [-0.28, 1.18, -1.1],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-intip-lorong',
            role: 'anakDewasa',
            position: [0.95, 0, -0.45],
            rotationY: -1.12,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            headYaw: -0.18,
            blinkOffset: 34,
          },
        ],
      },
    },

    // === SHOT 4 (Global 596..774): Split-wall misteri — mengira bukan manusia ===
    {
      id: 's04-split-wall-misteri-gelap',
      durationInFrames: 178,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'duaKamarBelahDindingV4',
        lighting: 'sleepHorror',
        ep14SplitMode: 'mysteryDark',
        camFrom: [0.12, 1.38, 3.65],
        camTo: [0.02, 1.32, 3.15],
        camArcX: -0.06,
        lookFrom: [0.0, 1.05, -0.1],
        lookTo: [0.0, 1.04, -0.1],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-takut-kanan',
            role: 'anakDewasa',
            position: [0.62, 0, -0.18],
            rotationY: -0.45,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitBedStartled',
            mood: 'surprised',
            headYaw: -0.52,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 5 (Global 774..972): Lewat tengah malam, dinding hening sama sekali ===
    {
      id: 's05-jam-lewat-hening-total',
      durationInFrames: 198,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosMalamV4',
        lighting: 'v4TwilightStreetCinema',
        ep14ClockPastMidnight: true,
        camFrom: [0.18, 1.82, 1.65],
        camTo: [0.32, 1.38, 1.98],
        camArcX: 0.06,
        lookFrom: [-0.28, 1.92, -1.48],
        lookTo: [-0.52, 1.18, -0.45],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-heran-hening',
            role: 'anakDewasa',
            position: [-0.32, 0, -0.25],
            rotationY: 0.2,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            headYaw: -0.58,
            blinkOffset: 40,
          },
        ],
      },
    },

    // === SHOT 6 (Global 972..1206): Perasaan nggak enak, dengar gelas jatuh dari balik tembok ===
    {
      id: 's06-dengar-gelas-jatuh-tembok',
      durationInFrames: 234,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosMalamV4',
        lighting: 'v4TwilightStreetCinema',
        ep14ClockPastMidnight: true,
        camFrom: [0.35, 1.36, 1.62],
        camTo: [0.12, 1.3, 1.24],
        camArcY: 0.04,
        lookFrom: [-0.92, 1.18, 0.15],
        lookTo: [-1.02, 1.2, 0.15],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-tempel-telinga',
            role: 'anakDewasa',
            position: [-0.88, 0, 0.18],
            rotationY: -1.42,
            scale: 0.98,
            posture: 'stand',
            action: 'standListenWall',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 155, mood: 'surprised' },
            headPitch: 0.08,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1206..1356): Lari ke lorong & dorong paksa pintu Kamar 04 ===
    {
      id: 's07-dorong-pintu-kamar-04',
      durationInFrames: 150,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lorongKosPintu04V4',
        lighting: 'v4WarmPorchSanctuary',
        ep14DoorPushOpen: true,
        ep14PushStartFrame: 62,
        camFrom: [0.95, 1.36, 2.08],
        camTo: [0.32, 1.28, 1.48],
        camArcX: -0.1,
        lookFrom: [-0.18, 1.08, -0.95],
        lookTo: [-0.32, 1.06, -1.12],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pemuda-dobrak-pintu',
            role: 'anakDewasa',
            walkFrom: [0.95, 0, -0.35],
            position: [-0.12, 0, -0.62],
            walkRotationYFrom: -1.25,
            rotationY: -2.85,
            scale: 0.98,
            posture: 'stand',
            action: 'standPushDoor',
            walkFrames: [4, 58],
            actionFrames: [58, 110],
            mood: 'surprised',
            blinkOffset: 12,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1356..1610): REVEAL — Nenek jatuh dekat gelas tumpah & tongkat putih tunanetra ===
    {
      id: 's08-reveal-nenek-tongkat-putih',
      durationInFrames: 254,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarNenekTunanetraV4',
        lighting: 'v4NightPendantWarm',
        ep14SpilledCupOnFloor: true,
        camFrom: [0.58, 1.48, 2.85],
        camTo: [0.16, 1.24, 2.35],
        camArcX: -0.12,
        lookFrom: [-0.08, 0.56, -0.05],
        lookTo: [-0.1, 0.54, -0.08],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-terbaring-lemah',
            role: 'nenekTua',
            position: [0.02, 0, 0.14],
            rotationY: 0.48,
            scale: 0.92,
            posture: 'sitFloor',
            action: 'sitFloorWeak',
            mood: 'moved',
            eyesClosedFrames: [0, 999],
            headPitch: 0.18,
            blinkOffset: 30,
          },
          {
            id: 'pemuda-berlutut-tolong',
            role: 'anakDewasa',
            walkFrom: [0.92, 0, 0.65],
            position: [0.54, 0, 0.28],
            walkRotationYFrom: -1.1,
            rotationY: -1.25,
            scale: 0.98,
            posture: 'kneel',
            action: 'kneelHelpUp',
            walkFrames: [4, 65],
            mood: 'surprised',
            moodAfter: { atLocalFrame: 120, mood: 'moved' },
            headPitch: 0.24,
            blinkOffset: 44,
          },
        ],
      },
    },

    // === SHOT 9 (Global 1610..2055): Dialog Nenek menggenggam tangan sambil berbisik lembut ===
    {
      id: 's09-dialog-pengakuan-nenek',
      durationInFrames: 445,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarNenekTunanetraV4',
        lighting: 'v4NightPendantWarm',
        ep14SpilledCupOnFloor: false,
        camFrom: [0.46, 1.24, 1.78],
        camTo: [0.28, 1.18, 1.44],
        camArcX: -0.06,
        lookFrom: [-0.18, 0.96, -0.18],
        lookTo: [-0.24, 0.98, -0.2],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-duduk-berbisik',
            role: 'nenekTua',
            position: [-0.32, 0, -0.22],
            rotationY: 0.68,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            eyesClosedFrames: [0, 999],
            speakingWindows: [[144, 428]],
            teary: true,
            headPitch: 0.06,
            blinkOffset: 18,
          },
          {
            id: 'pemuda-genggam-tangan-nenek',
            role: 'anakDewasa',
            position: [0.16, 0, -0.02],
            rotationY: -1.15,
            scale: 0.98,
            posture: 'kneel',
            action: 'kneelHelpUp',
            mood: 'moved',
            teary: true,
            headPitch: -0.08,
            blinkOffset: 52,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2055..2283): Reaksi pemuda tercekat terharu ===
    {
      id: 's10-reaksi-pemuda-tercekat',
      durationInFrames: 228,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarNenekTunanetraV4',
        lighting: 'v4NightPendantWarm',
        ep14SpilledCupOnFloor: false,
        camFrom: [-0.52, 1.16, 1.38],
        camTo: [-0.36, 1.12, 1.12],
        camArcY: 0.03,
        lookFrom: [0.12, 0.96, -0.02],
        lookTo: [0.14, 0.96, -0.02],
        fov: 38,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-tepi-kiri',
            role: 'nenekTua',
            position: [-0.32, 0, -0.22],
            rotationY: 0.68,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            eyesClosedFrames: [0, 999],
            blinkOffset: 24,
          },
          {
            id: 'pemuda-mata-berkaca',
            role: 'anakDewasa',
            position: [0.16, 0, -0.02],
            rotationY: -0.75,
            scale: 0.98,
            posture: 'kneel',
            action: 'kneelHelpUp',
            mood: 'moved',
            teary: true,
            headPitch: 0.1,
            blinkOffset: 38,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2283..2503): Split-wall hangat — 3 ketukan pelan dibalas 2 ketukan hangat! ===
    {
      id: 's11-split-wall-hangat-balas-ketuk',
      durationInFrames: 220,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'duaKamarBelahDindingV4',
        lighting: 'cozyNight',
        ep14SplitMode: 'warmConnected',
        ep14KnockLeftStartFrame: 42,
        ep14KnockRightStartFrame: 128,
        camFrom: [0.0, 1.36, 3.72],
        camTo: [0.0, 1.3, 3.38],
        camArcY: 0.04,
        lookFrom: [0.0, 1.04, -0.08],
        lookTo: [0.0, 1.04, -0.08],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-ketuk-pelan-kiri',
            role: 'nenekTua',
            position: [-0.46, 0, 0.12],
            rotationY: 0.45,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitKnockWallRight',
            actionFrames: [38, 102],
            mood: 'warmSmile',
            eyesClosedFrames: [0, 999],
            headYaw: 0.25,
            blinkOffset: 16,
          },
          {
            id: 'pemuda-balas-ketuk-kanan',
            role: 'anakDewasa',
            position: [0.46, 0, 0.12],
            rotationY: -0.45,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitKnockWallLeft',
            actionFrames: [122, 178],
            mood: 'warmSmile',
            headYaw: -0.25,
            blinkOffset: 42,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2503..2695, dissolve 12f -> 204f): Pull-back hangat "Nenek aman malam ini" ===
    {
      id: 's12-penutup-nenek-aman-malam-ini',
      durationInFrames: 204,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'duaKamarBelahDindingV4',
        lighting: 'cozyNight',
        ep14SplitMode: 'warmConnected',
        camFrom: [0.0, 1.32, 3.05],
        camTo: [0.0, 1.56, 4.15],
        camArcY: 0.08,
        lookFrom: [0.0, 1.04, -0.12],
        lookTo: [0.0, 1.12, -0.25],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-tenang-akhir',
            role: 'nenekTua',
            position: [-0.46, 0, 0.12],
            rotationY: 0.28,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            eyesClosedFrames: [0, 999],
            blinkOffset: 20,
          },
          {
            id: 'pemuda-tenang-akhir',
            role: 'anakDewasa',
            position: [0.46, 0, 0.12],
            rotationY: -0.28,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            blinkOffset: 48,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-jam-malam-1',
      src: 'assets/ketukan-dinding/sfx/midnight_room_clock.mp3',
      startFrame: 4,
      durationInFrames: 380,
      volume: 0.38,
    },
    {
      id: 'sfx-ketuk-misteri-1',
      src: 'assets/ketukan-dinding/sfx/wall_knock_three_slow.mp3',
      startFrame: 306,
      durationInFrames: 76,
      volume: 0.65,
    },
    {
      id: 'sfx-jam-hening-2',
      src: 'assets/ketukan-dinding/sfx/midnight_room_clock.mp3',
      startFrame: 774,
      durationInFrames: 360,
      volume: 0.36,
    },
    {
      id: 'sfx-gelas-jatuh-tembok',
      src: 'assets/ketukan-dinding/sfx/muffled_cup_drop_wall.mp3',
      startFrame: 1138,
      durationInFrames: 66,
      volume: 0.62,
    },
    {
      id: 'sfx-lari-dobrak-pintu',
      src: 'assets/ketukan-dinding/sfx/hallway_run_door_push.mp3',
      startFrame: 1250,
      durationInFrames: 74,
      volume: 0.54,
    },
    {
      id: 'sfx-bantu-duduk-kasur',
      src: 'assets/ketukan-dinding/sfx/bed_help_rustle.mp3',
      startFrame: 1612,
      durationInFrames: 60,
      volume: 0.38,
    },
    {
      id: 'sfx-ketuk-nenek-akhir',
      src: 'assets/ketukan-dinding/sfx/wall_knock_three_slow.mp3',
      startFrame: 2325,
      durationInFrames: 76,
      volume: 0.52,
    },
    {
      id: 'sfx-ketuk-balas-dua-kali',
      src: 'assets/ketukan-dinding/sfx/wall_knock_reply_two.mp3',
      startFrame: 2411,
      durationInFrames: 54,
      volume: 0.58,
    },
  ],
  words: [
  {
    "text": "MINGGU",
    "startFrame": 4,
    "endFrame": 16
  },
  {
    "text": "PERTAMA",
    "startFrame": 16,
    "endFrame": 26
  },
  {
    "text": "PINDAH",
    "startFrame": 26,
    "endFrame": 34
  },
  {
    "text": "KE",
    "startFrame": 34,
    "endFrame": 39
  },
  {
    "text": "KOS",
    "startFrame": 39,
    "endFrame": 43
  },
  {
    "text": "MURAH",
    "startFrame": 43,
    "endFrame": 54
  },
  {
    "text": "INI",
    "startFrame": 54,
    "endFrame": 74
  },
  {
    "text": "AKU",
    "startFrame": 74,
    "endFrame": 79
  },
  {
    "text": "HAMPIR",
    "startFrame": 79,
    "endFrame": 87
  },
  {
    "text": "NGGAK",
    "startFrame": 87,
    "endFrame": 95
  },
  {
    "text": "PERNAH",
    "startFrame": 95,
    "endFrame": 107
  },
  {
    "text": "BISA",
    "startFrame": 107,
    "endFrame": 114
  },
  {
    "text": "TIDUR",
    "startFrame": 114,
    "endFrame": 119,
    "highlight": true
  },
  {
    "text": "NYENYAK",
    "startFrame": 119,
    "endFrame": 131
  },
  {
    "text": "TIAP",
    "startFrame": 146,
    "endFrame": 155
  },
  {
    "text": "TEPAT",
    "startFrame": 155,
    "endFrame": 166
  },
  {
    "text": "JAM",
    "startFrame": 166,
    "endFrame": 169
  },
  {
    "text": "DUA",
    "startFrame": 169,
    "endFrame": 172,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 172,
    "endFrame": 179,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 179,
    "endFrame": 200,
    "highlight": true
  },
  {
    "text": "DINDING",
    "startFrame": 200,
    "endFrame": 212
  },
  {
    "text": "DI",
    "startFrame": 212,
    "endFrame": 215
  },
  {
    "text": "BELAKANG",
    "startFrame": 215,
    "endFrame": 224
  },
  {
    "text": "KEPALAKU",
    "startFrame": 224,
    "endFrame": 243
  },
  {
    "text": "SELALU",
    "startFrame": 243,
    "endFrame": 259
  },
  {
    "text": "DIKETUK",
    "startFrame": 259,
    "endFrame": 270,
    "highlight": true
  },
  {
    "text": "TIGA",
    "startFrame": 270,
    "endFrame": 276,
    "highlight": true
  },
  {
    "text": "KALI",
    "startFrame": 276,
    "endFrame": 301,
    "highlight": true
  },
  {
    "text": "PELAN",
    "startFrame": 301,
    "endFrame": 338
  },
  {
    "text": "TAPI",
    "startFrame": 338,
    "endFrame": 343
  },
  {
    "text": "JELAS",
    "startFrame": 343,
    "endFrame": 366
  },
  {
    "text": "SIANG",
    "startFrame": 389,
    "endFrame": 402
  },
  {
    "text": "ATAUPUN",
    "startFrame": 402,
    "endFrame": 415
  },
  {
    "text": "MALAM",
    "startFrame": 415,
    "endFrame": 426,
    "highlight": true
  },
  {
    "text": "LORONG",
    "startFrame": 426,
    "endFrame": 439
  },
  {
    "text": "SELALU",
    "startFrame": 439,
    "endFrame": 456
  },
  {
    "text": "SEPI",
    "startFrame": 456,
    "endFrame": 480,
    "highlight": true
  },
  {
    "text": "PINTU",
    "startFrame": 480,
    "endFrame": 488
  },
  {
    "text": "KAMAR",
    "startFrame": 488,
    "endFrame": 497
  },
  {
    "text": "SEBELAH",
    "startFrame": 497,
    "endFrame": 508
  },
  {
    "text": "TERTUTUP",
    "startFrame": 508,
    "endFrame": 523
  },
  {
    "text": "RAPAT",
    "startFrame": 523,
    "endFrame": 544
  },
  {
    "text": "SEPERTI",
    "startFrame": 544,
    "endFrame": 555
  },
  {
    "text": "TIDAK",
    "startFrame": 555,
    "endFrame": 562
  },
  {
    "text": "BERPENGHUNI",
    "startFrame": 562,
    "endFrame": 579
  },
  {
    "text": "JUJUR",
    "startFrame": 596,
    "endFrame": 623
  },
  {
    "text": "AKU",
    "startFrame": 623,
    "endFrame": 627
  },
  {
    "text": "SEMPAT",
    "startFrame": 627,
    "endFrame": 636
  },
  {
    "text": "MENGIRA",
    "startFrame": 636,
    "endFrame": 645
  },
  {
    "text": "KAMAR",
    "startFrame": 645,
    "endFrame": 652
  },
  {
    "text": "ITU",
    "startFrame": 652,
    "endFrame": 661
  },
  {
    "text": "KOSONG",
    "startFrame": 661,
    "endFrame": 689,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 689,
    "endFrame": 693
  },
  {
    "text": "YANG",
    "startFrame": 693,
    "endFrame": 697
  },
  {
    "text": "MENGETUK",
    "startFrame": 697,
    "endFrame": 708
  },
  {
    "text": "TIAP",
    "startFrame": 708,
    "endFrame": 714
  },
  {
    "text": "MALAM",
    "startFrame": 714,
    "endFrame": 732,
    "highlight": true
  },
  {
    "text": "BUKAN",
    "startFrame": 732,
    "endFrame": 740,
    "highlight": true
  },
  {
    "text": "MANUSIA",
    "startFrame": 740,
    "endFrame": 762,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 774,
    "endFrame": 787
  },
  {
    "text": "SUATU",
    "startFrame": 787,
    "endFrame": 797
  },
  {
    "text": "MALAM",
    "startFrame": 797,
    "endFrame": 826,
    "highlight": true
  },
  {
    "text": "JARUM",
    "startFrame": 826,
    "endFrame": 835
  },
  {
    "text": "JAM",
    "startFrame": 835,
    "endFrame": 840
  },
  {
    "text": "SUDAH",
    "startFrame": 840,
    "endFrame": 848
  },
  {
    "text": "LEWAT",
    "startFrame": 848,
    "endFrame": 857
  },
  {
    "text": "TENGAH",
    "startFrame": 857,
    "endFrame": 865
  },
  {
    "text": "MALAM",
    "startFrame": 865,
    "endFrame": 888,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 888,
    "endFrame": 899
  },
  {
    "text": "DINDING",
    "startFrame": 899,
    "endFrame": 909
  },
  {
    "text": "DI",
    "startFrame": 909,
    "endFrame": 912
  },
  {
    "text": "BELAKANGKU",
    "startFrame": 912,
    "endFrame": 929
  },
  {
    "text": "HENING",
    "startFrame": 929,
    "endFrame": 942,
    "highlight": true
  },
  {
    "text": "SAMA",
    "startFrame": 942,
    "endFrame": 949
  },
  {
    "text": "SEKALI",
    "startFrame": 949,
    "endFrame": 972
  },
  {
    "text": "BUKANNYA",
    "startFrame": 972,
    "endFrame": 987
  },
  {
    "text": "LEGA",
    "startFrame": 987,
    "endFrame": 1009
  },
  {
    "text": "PERASAANKU",
    "startFrame": 1009,
    "endFrame": 1026
  },
  {
    "text": "MALAH",
    "startFrame": 1026,
    "endFrame": 1032
  },
  {
    "text": "NGGAK",
    "startFrame": 1032,
    "endFrame": 1039
  },
  {
    "text": "ENAK",
    "startFrame": 1039,
    "endFrame": 1065
  },
  {
    "text": "LALU",
    "startFrame": 1065,
    "endFrame": 1078
  },
  {
    "text": "SAMAR-SAMAR",
    "startFrame": 1078,
    "endFrame": 1119
  },
  {
    "text": "TERDENGAR",
    "startFrame": 1119,
    "endFrame": 1130
  },
  {
    "text": "BUNYI",
    "startFrame": 1130,
    "endFrame": 1138
  },
  {
    "text": "GELAS",
    "startFrame": 1138,
    "endFrame": 1147,
    "highlight": true
  },
  {
    "text": "JATUH",
    "startFrame": 1147,
    "endFrame": 1159,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 1159,
    "endFrame": 1164
  },
  {
    "text": "BALIK",
    "startFrame": 1164,
    "endFrame": 1170
  },
  {
    "text": "TEMBOK",
    "startFrame": 1170,
    "endFrame": 1188
  },
  {
    "text": "TANPA",
    "startFrame": 1206,
    "endFrame": 1214
  },
  {
    "text": "PIKIR",
    "startFrame": 1214,
    "endFrame": 1223
  },
  {
    "text": "PANJANG",
    "startFrame": 1223,
    "endFrame": 1238
  },
  {
    "text": "AKU",
    "startFrame": 1238,
    "endFrame": 1247
  },
  {
    "text": "LARI",
    "startFrame": 1247,
    "endFrame": 1255
  },
  {
    "text": "KE",
    "startFrame": 1255,
    "endFrame": 1259
  },
  {
    "text": "LORONG",
    "startFrame": 1259,
    "endFrame": 1277
  },
  {
    "text": "LALU",
    "startFrame": 1277,
    "endFrame": 1285
  },
  {
    "text": "MENDORONG",
    "startFrame": 1285,
    "endFrame": 1303
  },
  {
    "text": "PAKSA",
    "startFrame": 1303,
    "endFrame": 1313
  },
  {
    "text": "PINTU",
    "startFrame": 1313,
    "endFrame": 1321
  },
  {
    "text": "KAMAR",
    "startFrame": 1321,
    "endFrame": 1328
  },
  {
    "text": "SEBELAH",
    "startFrame": 1328,
    "endFrame": 1356
  },
  {
    "text": "DI",
    "startFrame": 1356,
    "endFrame": 1360
  },
  {
    "text": "LANTAI",
    "startFrame": 1360,
    "endFrame": 1369
  },
  {
    "text": "YANG",
    "startFrame": 1369,
    "endFrame": 1375
  },
  {
    "text": "REDUP",
    "startFrame": 1375,
    "endFrame": 1393
  },
  {
    "text": "SEORANG",
    "startFrame": 1393,
    "endFrame": 1405
  },
  {
    "text": "NENEK",
    "startFrame": 1405,
    "endFrame": 1412
  },
  {
    "text": "TERBARING",
    "startFrame": 1412,
    "endFrame": 1425
  },
  {
    "text": "LEMAH",
    "startFrame": 1425,
    "endFrame": 1440,
    "highlight": true
  },
  {
    "text": "DEKAT",
    "startFrame": 1440,
    "endFrame": 1449
  },
  {
    "text": "GELAS",
    "startFrame": 1449,
    "endFrame": 1460,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1460,
    "endFrame": 1464
  },
  {
    "text": "TUMPAH",
    "startFrame": 1464,
    "endFrame": 1490,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1490,
    "endFrame": 1495
  },
  {
    "text": "SAMPING",
    "startFrame": 1495,
    "endFrame": 1506
  },
  {
    "text": "KASURNYA",
    "startFrame": 1506,
    "endFrame": 1540
  },
  {
    "text": "ADA",
    "startFrame": 1540,
    "endFrame": 1548
  },
  {
    "text": "TONGKAT",
    "startFrame": 1548,
    "endFrame": 1561,
    "highlight": true
  },
  {
    "text": "PUTIH",
    "startFrame": 1561,
    "endFrame": 1572,
    "highlight": true
  },
  {
    "text": "TUNANETRA",
    "startFrame": 1572,
    "endFrame": 1597,
    "highlight": true
  },
  {
    "text": "WAKTU",
    "startFrame": 1610,
    "endFrame": 1622
  },
  {
    "text": "SUDAH",
    "startFrame": 1622,
    "endFrame": 1628
  },
  {
    "text": "DUDUK",
    "startFrame": 1628,
    "endFrame": 1636
  },
  {
    "text": "TENANG",
    "startFrame": 1636,
    "endFrame": 1662
  },
  {
    "text": "NENEK",
    "startFrame": 1662,
    "endFrame": 1670
  },
  {
    "text": "ITU",
    "startFrame": 1670,
    "endFrame": 1678
  },
  {
    "text": "MENGGENGGAM",
    "startFrame": 1678,
    "endFrame": 1696
  },
  {
    "text": "TANGANKU",
    "startFrame": 1696,
    "endFrame": 1716
  },
  {
    "text": "SAMBIL",
    "startFrame": 1716,
    "endFrame": 1726
  },
  {
    "text": "BERBISIK",
    "startFrame": 1726,
    "endFrame": 1754
  },
  {
    "text": "MAAF",
    "startFrame": 1754,
    "endFrame": 1767,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 1767,
    "endFrame": 1773
  },
  {
    "text": "NAK",
    "startFrame": 1773,
    "endFrame": 1789
  },
  {
    "text": "KALAU",
    "startFrame": 1789,
    "endFrame": 1796
  },
  {
    "text": "BIKIN",
    "startFrame": 1796,
    "endFrame": 1805
  },
  {
    "text": "TAKUT",
    "startFrame": 1805,
    "endFrame": 1839,
    "highlight": true
  },
  {
    "text": "MATA",
    "startFrame": 1839,
    "endFrame": 1847
  },
  {
    "text": "NENEK",
    "startFrame": 1847,
    "endFrame": 1854
  },
  {
    "text": "NGGAK",
    "startFrame": 1854,
    "endFrame": 1859
  },
  {
    "text": "BISA",
    "startFrame": 1859,
    "endFrame": 1866
  },
  {
    "text": "LIHAT",
    "startFrame": 1866,
    "endFrame": 1883,
    "highlight": true
  },
  {
    "text": "NENEK",
    "startFrame": 1896,
    "endFrame": 1904
  },
  {
    "text": "CUMA",
    "startFrame": 1904,
    "endFrame": 1911
  },
  {
    "text": "MAU",
    "startFrame": 1911,
    "endFrame": 1918
  },
  {
    "text": "TAHU",
    "startFrame": 1918,
    "endFrame": 1937
  },
  {
    "text": "MASIH",
    "startFrame": 1937,
    "endFrame": 1946
  },
  {
    "text": "ADA",
    "startFrame": 1946,
    "endFrame": 1952
  },
  {
    "text": "ORANG",
    "startFrame": 1952,
    "endFrame": 1963
  },
  {
    "text": "DI",
    "startFrame": 1963,
    "endFrame": 1967
  },
  {
    "text": "SEBELAH",
    "startFrame": 1967,
    "endFrame": 1993
  },
  {
    "text": "KALAU",
    "startFrame": 1993,
    "endFrame": 1999
  },
  {
    "text": "NENEK",
    "startFrame": 1999,
    "endFrame": 2006
  },
  {
    "text": "BUTUH",
    "startFrame": 2006,
    "endFrame": 2015
  },
  {
    "text": "TOLONG",
    "startFrame": 2015,
    "endFrame": 2038,
    "highlight": true
  },
  {
    "text": "DADAKU",
    "startFrame": 2055,
    "endFrame": 2076
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2076,
    "endFrame": 2088
  },
  {
    "text": "TERCEKAT",
    "startFrame": 2088,
    "endFrame": 2117,
    "highlight": true
  },
  {
    "text": "KETUKAN",
    "startFrame": 2117,
    "endFrame": 2130
  },
  {
    "text": "YANG",
    "startFrame": 2130,
    "endFrame": 2135
  },
  {
    "text": "SELAMA",
    "startFrame": 2135,
    "endFrame": 2143
  },
  {
    "text": "INI",
    "startFrame": 2143,
    "endFrame": 2148
  },
  {
    "text": "KUTAKUTI",
    "startFrame": 2148,
    "endFrame": 2180
  },
  {
    "text": "TERNYATA",
    "startFrame": 2180,
    "endFrame": 2194
  },
  {
    "text": "CARA",
    "startFrame": 2194,
    "endFrame": 2201
  },
  {
    "text": "BELIAU",
    "startFrame": 2201,
    "endFrame": 2212
  },
  {
    "text": "MEMASTIKAN",
    "startFrame": 2212,
    "endFrame": 2227
  },
  {
    "text": "DIRINYA",
    "startFrame": 2227,
    "endFrame": 2240
  },
  {
    "text": "TIDAK",
    "startFrame": 2240,
    "endFrame": 2249
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2249,
    "endFrame": 2272,
    "highlight": true
  },
  {
    "text": "SEJAK",
    "startFrame": 2283,
    "endFrame": 2294
  },
  {
    "text": "MALAM",
    "startFrame": 2294,
    "endFrame": 2300,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2300,
    "endFrame": 2322
  },
  {
    "text": "TIAP",
    "startFrame": 2322,
    "endFrame": 2331
  },
  {
    "text": "TERDENGAR",
    "startFrame": 2331,
    "endFrame": 2343
  },
  {
    "text": "TIGA",
    "startFrame": 2343,
    "endFrame": 2352,
    "highlight": true
  },
  {
    "text": "KETUKAN",
    "startFrame": 2352,
    "endFrame": 2365
  },
  {
    "text": "PELAN",
    "startFrame": 2365,
    "endFrame": 2374
  },
  {
    "text": "DI",
    "startFrame": 2374,
    "endFrame": 2376
  },
  {
    "text": "TENGAH",
    "startFrame": 2376,
    "endFrame": 2382
  },
  {
    "text": "MALAM",
    "startFrame": 2382,
    "endFrame": 2413,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 2413,
    "endFrame": 2419
  },
  {
    "text": "SELALU",
    "startFrame": 2419,
    "endFrame": 2429
  },
  {
    "text": "TERSENYUM",
    "startFrame": 2429,
    "endFrame": 2449
  },
  {
    "text": "DAN",
    "startFrame": 2449,
    "endFrame": 2453
  },
  {
    "text": "MENGETUK",
    "startFrame": 2453,
    "endFrame": 2464
  },
  {
    "text": "BALIK",
    "startFrame": 2464,
    "endFrame": 2474
  },
  {
    "text": "DUA",
    "startFrame": 2474,
    "endFrame": 2479,
    "highlight": true
  },
  {
    "text": "KALI",
    "startFrame": 2479,
    "endFrame": 2488,
    "highlight": true
  },
  {
    "text": "ISYARAT",
    "startFrame": 2503,
    "endFrame": 2516
  },
  {
    "text": "SEDERHANA",
    "startFrame": 2516,
    "endFrame": 2546
  },
  {
    "text": "BAHWA",
    "startFrame": 2546,
    "endFrame": 2554
  },
  {
    "text": "AKU",
    "startFrame": 2554,
    "endFrame": 2565
  },
  {
    "text": "ADA",
    "startFrame": 2565,
    "endFrame": 2570
  },
  {
    "text": "DI",
    "startFrame": 2570,
    "endFrame": 2573
  },
  {
    "text": "SEBELAH",
    "startFrame": 2573,
    "endFrame": 2597
  },
  {
    "text": "DAN",
    "startFrame": 2597,
    "endFrame": 2602
  },
  {
    "text": "NENEK",
    "startFrame": 2602,
    "endFrame": 2617
  },
  {
    "text": "AMAN",
    "startFrame": 2617,
    "endFrame": 2628,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 2628,
    "endFrame": 2634,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 2634,
    "endFrame": 2649
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 26,
    "tokens": [
      {
        "text": "Minggu",
        "highlight": false
      },
      {
        "text": "pertama",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 26,
    "endFrame": 43,
    "tokens": [
      {
        "text": "pindah",
        "highlight": false
      },
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "kos",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 43,
    "endFrame": 74,
    "tokens": [
      {
        "text": "murah",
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
    "startFrame": 74,
    "endFrame": 87,
    "tokens": [
      {
        "text": "aku",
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
    "startFrame": 87,
    "endFrame": 114,
    "tokens": [
      {
        "text": "nggak",
        "highlight": false
      },
      {
        "text": "pernah",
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
    "startFrame": 114,
    "endFrame": 137,
    "tokens": [
      {
        "text": "tidur",
        "highlight": true
      },
      {
        "text": "nyenyak.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 146,
    "endFrame": 169,
    "tokens": [
      {
        "text": "Tiap",
        "highlight": false
      },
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
    "startFrame": 169,
    "endFrame": 200,
    "tokens": [
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "belas",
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
    "startFrame": 200,
    "endFrame": 224,
    "tokens": [
      {
        "text": "dinding",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "belakang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 224,
    "endFrame": 270,
    "tokens": [
      {
        "text": "kepalaku",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "diketuk",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 270,
    "endFrame": 301,
    "tokens": [
      {
        "text": "tiga",
        "highlight": true
      },
      {
        "text": "kali.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 301,
    "endFrame": 338,
    "tokens": [
      {
        "text": "Pelan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 338,
    "endFrame": 372,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "jelas.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 389,
    "endFrame": 426,
    "tokens": [
      {
        "text": "Siang",
        "highlight": false
      },
      {
        "text": "ataupun",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 426,
    "endFrame": 480,
    "tokens": [
      {
        "text": "lorong",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "sepi.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 480,
    "endFrame": 508,
    "tokens": [
      {
        "text": "Pintu",
        "highlight": false
      },
      {
        "text": "kamar",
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
    "startFrame": 508,
    "endFrame": 544,
    "tokens": [
      {
        "text": "tertutup",
        "highlight": false
      },
      {
        "text": "rapat,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 544,
    "endFrame": 585,
    "tokens": [
      {
        "text": "seperti",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "berpenghuni.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 596,
    "endFrame": 623,
    "tokens": [
      {
        "text": "Jujur,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 623,
    "endFrame": 645,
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
        "text": "mengira",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 645,
    "endFrame": 689,
    "tokens": [
      {
        "text": "kamar",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "kosong...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 689,
    "endFrame": 697,
    "tokens": [
      {
        "text": "dan",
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
    "startFrame": 697,
    "endFrame": 732,
    "tokens": [
      {
        "text": "mengetuk",
        "highlight": false
      },
      {
        "text": "tiap",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 732,
    "endFrame": 768,
    "tokens": [
      {
        "text": "bukan",
        "highlight": true
      },
      {
        "text": "manusia.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 774,
    "endFrame": 826,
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
        "text": "malam...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 826,
    "endFrame": 848,
    "tokens": [
      {
        "text": "jarum",
        "highlight": false
      },
      {
        "text": "jam",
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
    "startFrame": 848,
    "endFrame": 888,
    "tokens": [
      {
        "text": "lewat",
        "highlight": false
      },
      {
        "text": "tengah",
        "highlight": false
      },
      {
        "text": "malam,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 888,
    "endFrame": 909,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "dinding",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 909,
    "endFrame": 942,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "belakangku",
        "highlight": false
      },
      {
        "text": "hening",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 942,
    "endFrame": 972,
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
    "startFrame": 972,
    "endFrame": 1009,
    "tokens": [
      {
        "text": "Bukannya",
        "highlight": false
      },
      {
        "text": "lega,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1009,
    "endFrame": 1032,
    "tokens": [
      {
        "text": "perasaanku",
        "highlight": false
      },
      {
        "text": "malah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1032,
    "endFrame": 1065,
    "tokens": [
      {
        "text": "nggak",
        "highlight": false
      },
      {
        "text": "enak.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1065,
    "endFrame": 1119,
    "tokens": [
      {
        "text": "Lalu",
        "highlight": false
      },
      {
        "text": "samar-samar...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1119,
    "endFrame": 1138,
    "tokens": [
      {
        "text": "terdengar",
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
    "startFrame": 1138,
    "endFrame": 1164,
    "tokens": [
      {
        "text": "gelas",
        "highlight": true
      },
      {
        "text": "jatuh",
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
    "startFrame": 1164,
    "endFrame": 1194,
    "tokens": [
      {
        "text": "balik",
        "highlight": false
      },
      {
        "text": "tembok.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1206,
    "endFrame": 1223,
    "tokens": [
      {
        "text": "Tanpa",
        "highlight": false
      },
      {
        "text": "pikir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1223,
    "endFrame": 1255,
    "tokens": [
      {
        "text": "panjang",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "lari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1255,
    "endFrame": 1277,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "lorong,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1277,
    "endFrame": 1313,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "mendorong",
        "highlight": false
      },
      {
        "text": "paksa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1313,
    "endFrame": 1356,
    "tokens": [
      {
        "text": "pintu",
        "highlight": false
      },
      {
        "text": "kamar",
        "highlight": false
      },
      {
        "text": "sebelah.",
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
        "text": "Di",
        "highlight": false
      },
      {
        "text": "lantai",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "redup,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1393,
    "endFrame": 1425,
    "tokens": [
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "nenek",
        "highlight": false
      },
      {
        "text": "terbaring",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1425,
    "endFrame": 1460,
    "tokens": [
      {
        "text": "lemah",
        "highlight": true
      },
      {
        "text": "dekat",
        "highlight": false
      },
      {
        "text": "gelas",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1460,
    "endFrame": 1490,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "tumpah.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1490,
    "endFrame": 1540,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "samping",
        "highlight": false
      },
      {
        "text": "kasurnya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1540,
    "endFrame": 1561,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "tongkat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1561,
    "endFrame": 1603,
    "tokens": [
      {
        "text": "putih",
        "highlight": true
      },
      {
        "text": "tunanetra.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1610,
    "endFrame": 1628,
    "tokens": [
      {
        "text": "Waktu",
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
    "startFrame": 1628,
    "endFrame": 1662,
    "tokens": [
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "tenang,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1662,
    "endFrame": 1696,
    "tokens": [
      {
        "text": "Nenek",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "menggenggam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1696,
    "endFrame": 1754,
    "tokens": [
      {
        "text": "tanganku",
        "highlight": false
      },
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "berbisik",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1754,
    "endFrame": 1789,
    "tokens": [
      {
        "text": "Maaf",
        "highlight": true
      },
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
    "startFrame": 1789,
    "endFrame": 1839,
    "tokens": [
      {
        "text": "kalau",
        "highlight": false
      },
      {
        "text": "bikin",
        "highlight": false
      },
      {
        "text": "takut...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1839,
    "endFrame": 1859,
    "tokens": [
      {
        "text": "Mata",
        "highlight": false
      },
      {
        "text": "Nenek",
        "highlight": false
      },
      {
        "text": "nggak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1859,
    "endFrame": 1889,
    "tokens": [
      {
        "text": "bisa",
        "highlight": false
      },
      {
        "text": "lihat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1896,
    "endFrame": 1918,
    "tokens": [
      {
        "text": "Nenek",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "mau",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1918,
    "endFrame": 1952,
    "tokens": [
      {
        "text": "tahu",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1952,
    "endFrame": 1993,
    "tokens": [
      {
        "text": "orang",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sebelah...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1993,
    "endFrame": 2006,
    "tokens": [
      {
        "text": "kalau",
        "highlight": false
      },
      {
        "text": "Nenek",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2006,
    "endFrame": 2044,
    "tokens": [
      {
        "text": "butuh",
        "highlight": false
      },
      {
        "text": "tolong.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2055,
    "endFrame": 2117,
    "tokens": [
      {
        "text": "Dadaku",
        "highlight": false
      },
      {
        "text": "langsung",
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
    "startFrame": 2117,
    "endFrame": 2143,
    "tokens": [
      {
        "text": "Ketukan",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "selama",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2143,
    "endFrame": 2180,
    "tokens": [
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "kutakuti,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2180,
    "endFrame": 2201,
    "tokens": [
      {
        "text": "ternyata",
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
    "startFrame": 2201,
    "endFrame": 2240,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "memastikan",
        "highlight": false
      },
      {
        "text": "dirinya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2240,
    "endFrame": 2278,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "sendirian.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2283,
    "endFrame": 2322,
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
        "text": "itu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2322,
    "endFrame": 2352,
    "tokens": [
      {
        "text": "tiap",
        "highlight": false
      },
      {
        "text": "terdengar",
        "highlight": false
      },
      {
        "text": "tiga",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2352,
    "endFrame": 2376,
    "tokens": [
      {
        "text": "ketukan",
        "highlight": false
      },
      {
        "text": "pelan",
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
    "startFrame": 2376,
    "endFrame": 2413,
    "tokens": [
      {
        "text": "tengah",
        "highlight": false
      },
      {
        "text": "malam...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2413,
    "endFrame": 2449,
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
        "text": "tersenyum",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2449,
    "endFrame": 2474,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "mengetuk",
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
    "startFrame": 2474,
    "endFrame": 2494,
    "tokens": [
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "kali.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2503,
    "endFrame": 2546,
    "tokens": [
      {
        "text": "Isyarat",
        "highlight": false
      },
      {
        "text": "sederhana...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2546,
    "endFrame": 2570,
    "tokens": [
      {
        "text": "bahwa",
        "highlight": false
      },
      {
        "text": "aku",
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
    "startFrame": 2570,
    "endFrame": 2597,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sebelah,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2597,
    "endFrame": 2628,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "Nenek",
        "highlight": false
      },
      {
        "text": "aman",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2628,
    "endFrame": 2663,
    "tokens": [
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "ini.",
        "highlight": false
      }
    ]
  }
],
};
