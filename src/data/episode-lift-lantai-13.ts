import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 25 (Horor Urban Sinematik V5): "LIFT YANG BERHENTI DI LANTAI 13" (F4)
 * - 3 Set 3D Baru: Interior Lift + Koridor Gelap Lantai 13 -> Macro Panel Tombol (12 lompat 14, LED 13) -> Lobi Satpam + CCTV Lift
 * - Twist CCTV Night-Vision: Sosok pucat tidak tertinggal di luar — ia sudah berdiri tepat di belakang karyawan di dalam lift!
 */
export const EPISODE_LIFT_LANTAI_13: EpisodeConfig = {
  id: 'LiftLantai13',
  title: {
    line1: 'LIFT LANTAI 13',
    line2: 'Lantai yang Seharusnya Tak Ada',
  },
  coverThumbnail: {
    src: 'assets/covers/ep025-bg.jpg',
    badge: 'EP 25 • HOROR',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/lift-lantai-13/vo.mp3',
  bgmSrc: 'assets/lift-lantai-13/bgm.mp3',
  bgmVolume: 0.15,
  // Signature Silence Drop saat sosok pucat tampak di ujung lorong gelap hingga mulai melangkah mendekat
  bgmSilenceRange: [1386, 1726],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..362): Lembur jam 23:18 masuk lift lantai 16 seorang diri, menekan tombol G ===
    {
      id: 's01-lembur-masuk-lift-lantai-16',
      durationInFrames: 362,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'v4RainyRoadHeadlight',
        ep25FloorLabel: '16',
        ep25DoorMode: 'closed',
        ep25FlickerLight: false,
        ep25ShowCorridor: false,
        camFrom: [-0.52, 1.44, 0.96],
        camTo: [-0.32, 1.38, 0.72],
        camArcX: 0.04,
        lookFrom: [0.18, 1.14, -0.25],
        lookTo: [0.22, 1.14, -0.25],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'karyawan-lembur-lift-1',
            role: 'karyawanArif',
            position: [0.18, 0, -0.15],
            rotationY: 0.95,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            wearBackpack: true,
            mood: 'thoughtful',
            headPitch: 0.08,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 362..749): Lampu kabin berkedip dingin, lift berhenti keras -> LED merah: ▼ 13 ===
    {
      id: 's02-lampu-berkedip-berhenti-lantai-13',
      durationInFrames: 387,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'sleepHorror',
        ep25FloorLabel: 'countdownTo13',
        ep25DoorMode: 'closed',
        ep25FlickerLight: true,
        ep25ShowCorridor: false,
        camFrom: [-0.56, 1.28, 0.88],
        camTo: [-0.18, 1.62, 0.48],
        camArcY: 0.05,
        lookFrom: [0.08, 1.24, -0.35],
        lookTo: [0.0, 2.22, -1.08],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'karyawan-kaget-led-13-2',
            role: 'karyawanArif',
            position: [0.35, 0, 0.15],
            rotationY: Math.PI - 0.35,
            scale: 0.98,
            posture: 'stand',
            action: 'standHugShoulders',
            wearBackpack: true,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 155, mood: 'surprised' },
            headPitch: -0.32,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 3 (Global 749..1042): MACRO PANEL TOMBOL — Jelas cuma 12 langsung lompat 14, LED merah nyala ▼ 13! ===
    {
      id: 's03-macro-panel-tombol-tanpa-13',
      durationInFrames: 293,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'panelTombolLiftMacroV4',
        lighting: 'sleepHorror',
        ep25MashCloseButton: false,
        camFrom: [0.0, 0.28, 2.02],
        camTo: [0.0, 0.04, 1.48],
        camArcY: -0.02,
        lookFrom: [0.0, 0.24, 0.0],
        lookTo: [0.0, 0.04, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 4 (Global 1042..1386): Pintu besi geser terbuka pelan ke koridor kantor tua gelap berkedip ===
    {
      id: 's04-pintu-besi-terbuka-koridor-gelap',
      durationInFrames: 344,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'horrorFog',
        ep25FloorLabel: '13',
        ep25DoorMode: 'opening',
        ep25DoorFrames: [35, 145],
        ep25FlickerLight: true,
        ep25ShowCorridor: true,
        camFrom: [-0.24, 1.38, 0.84],
        camTo: [0.0, 1.36, 0.22],
        camArcX: 0.03,
        lookFrom: [0.0, 1.24, -2.5],
        lookTo: [0.0, 1.22, -4.6],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'karyawan-lihat-koridor-4',
            role: 'karyawanArif',
            position: [0.58, 0, 0.18],
            rotationY: Math.PI - 0.25,
            scale: 0.98,
            posture: 'stand',
            action: 'standHugShoulders',
            wearBackpack: true,
            mood: 'surprised',
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1386..1608): Ujung lorong gelap — sosok berseragam kantor pucat berdiri diam menatap lurus ===
    {
      id: 's05-sosok-pucat-ujung-lorong',
      durationInFrames: 222,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'horrorFog',
        ep25FloorLabel: '13',
        ep25DoorMode: 'open',
        ep25FlickerLight: false,
        ep25ShowCorridor: true,
        camFrom: [0.0, 1.34, -0.45],
        camTo: [0.0, 1.28, -1.95],
        camArcY: -0.02,
        lookFrom: [0.0, 1.18, -4.85],
        lookTo: [0.0, 1.24, -4.85],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sosok-lantai-13-diam-5',
            role: 'sosokKantorPucat',
            position: [0.0, 0, -4.85],
            rotationY: 0.0,
            scale: 1.0,
            posture: 'stand',
            action: 'idle',
            mood: 'neutral',
            headRoll: 0.08,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1608..1726): Perlahan sosok pucat mulai melangkah mendekati lift! ===
    {
      id: 's06-sosok-pucat-melangkah-mendekat',
      durationInFrames: 118,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'horrorFog',
        ep25FloorLabel: '13',
        ep25DoorMode: 'open',
        ep25FlickerLight: true,
        ep25ShowCorridor: true,
        camFrom: [0.0, 1.26, -0.75],
        camTo: [0.0, 1.24, -0.35],
        camArcX: 0.02,
        lookFrom: [0.0, 1.18, -4.4],
        lookTo: [0.0, 1.2, -2.8],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'sosok-lantai-13-jalan-6',
            role: 'sosokKantorPucat',
            walkFrom: [0.0, 0, -4.75],
            position: [0.0, 0, -2.55],
            walkFrames: [6, 114],
            rotationY: 0.0,
            scale: 1.0,
            posture: 'stand',
            action: 'walk',
            limpWalk: true,
            mood: 'neutral',
            headRoll: 0.1,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1726..1852): MACRO TOMBOL TUTUP (><) — Memencet tombol tutup pintu berkali-kali panik! ===
    {
      id: 's07-panik-pencet-tombol-tutup',
      durationInFrames: 126,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'panelTombolLiftMacroV4',
        lighting: 'sleepHorror',
        ep25MashCloseButton: true,
        camFrom: [0.14, -0.22, 1.48],
        camTo: [0.22, -0.34, 1.14],
        camArcX: 0.02,
        lookFrom: [0.18, -0.32, 0.0],
        lookTo: [0.22, -0.36, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 8 (Global 1852..2235): Pintu besi macet bergetar sementara sosok pucat makin dekat -> tertutup rapat! ===
    {
      id: 's08-pintu-macet-sosok-hampir-sampai',
      durationInFrames: 383,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'horrorFog',
        ep25FloorLabel: '13',
        ep25DoorMode: 'closingJam',
        ep25DoorFrames: [12, 295],
        ep25FlickerLight: true,
        ep25ShowCorridor: true,
        camFrom: [-0.36, 1.36, 0.88],
        camTo: [-0.14, 1.32, 0.56],
        camArcX: 0.04,
        lookFrom: [0.05, 1.16, -1.85],
        lookTo: [0.0, 1.18, -1.35],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'karyawan-panik-pintu-8',
            role: 'karyawanArif',
            position: [0.58, 0, 0.22],
            rotationY: Math.PI - 0.35,
            scale: 0.98,
            posture: 'stand',
            action: 'standHugShoulders',
            wearBackpack: true,
            mood: 'surprised',
            blinkOffset: 18,
          },
          {
            id: 'sosok-hampir-masuk-8',
            role: 'sosokKantorPucat',
            walkFrom: [0.0, 0, -2.55],
            position: [0.0, 0, -1.42],
            walkFrames: [5, 240],
            rotationY: 0.0,
            scale: 1.0,
            posture: 'stand',
            action: 'walk',
            limpWalk: true,
            mood: 'warmSmile',
            headRoll: 0.12,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2235..2502): Lobi lantai dasar — Karyawan berlari terengah ke meja Pak Satpam ===
    {
      id: 's09-lari-ke-meja-satpam-lobi',
      durationInFrames: 267,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lobiSatpamKantorMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        camFrom: [-0.92, 1.56, 2.28],
        camTo: [-0.35, 1.48, 1.65],
        camArcX: 0.06,
        lookFrom: [0.05, 1.12, -0.35],
        lookTo: [0.12, 1.12, -0.45],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'karyawan-lapor-satpam-9',
            role: 'karyawanArif',
            walkFrom: [-1.25, 0, 0.95],
            position: [-0.42, 0, 0.42],
            walkRotationYFrom: 2.55,
            rotationY: 2.65,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [6, 128],
            wearBackpack: true,
            mood: 'surprised',
            blinkOffset: 14,
          },
          {
            id: 'satpam-lobi-dengar-9',
            role: 'satpamRS',
            position: [0.35, 0, -1.02],
            rotationY: -0.25,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2502..2882): Wajah Pak Satpam pucat menunjuk layar CCTV — "Mas... lihat layar ini..." ===
    {
      id: 's10-satpam-pucat-tunjuk-cctv',
      durationInFrames: 380,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lobiSatpamKantorMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        camFrom: [0.36, 1.48, 0.94],
        camTo: [0.42, 1.42, 0.56],
        camArcX: -0.03,
        lookFrom: [0.24, 1.24, -0.96],
        lookTo: [0.28, 1.24, -1.0],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'satpam-lobi-dialog-10',
            role: 'satpamRS',
            position: [0.35, 0, -1.02],
            rotationY: -0.28,
            scale: 0.98,
            posture: 'stand',
            action: 'standOfferTissue',
            speakingWindows: [[236, 380]],
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 48, mood: 'surprised' },
            headPitch: 0.06,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2882..2993): TWIST CCTV LIFT — Sudut atas kabin lift tertutup: sosok pucat sudah di belakang! ===
    {
      id: 's11-twist-cctv-lift-sosok-di-belakang',
      durationInFrames: 111,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvCamLabel: 'CAM-04 • LIFT KANTOR B',
        cctvBasePrefix: '23:19',
        cctvBaseSeconds: 8,
        cctvMotionBadge: true,
      },
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'sleepHorror',
        ep25FloorLabel: '13',
        ep25DoorMode: 'closed',
        ep25FlickerLight: false,
        ep25ShowCorridor: false,
        ep25CctvMode: true,
        camFrom: [-0.88, 2.38, -0.82],
        camTo: [-0.74, 2.22, -0.62],
        camArcX: 0.02,
        lookFrom: [0.12, 1.04, 0.14],
        lookTo: [0.12, 1.12, 0.28],
        fov: 52,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'karyawan-cctv-depan-11',
            role: 'karyawanArif',
            position: [0.22, 0, -0.32],
            rotationY: Math.PI,
            scale: 0.98,
            posture: 'stand',
            action: 'standHugShoulders',
            wearBackpack: true,
            mood: 'surprised',
            blinkOffset: 16,
          },
          {
            id: 'sosok-cctv-belakang-11',
            role: 'sosokKantorPucat',
            position: [0.14, 0, 0.42],
            rotationY: Math.PI,
            scale: 1.0,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            headPitch: -0.14,
            headYaw: 0.18,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2993..3115): STINGER CCTV ZOOM — Sosok pucat tepat di belakang punggung menatap kamera CCTV! ===
    {
      id: 's12-stinger-cctv-sosok-tatap-kamera',
      durationInFrames: 122,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvCamLabel: 'CAM-04 • LIFT KANTOR B',
        cctvBasePrefix: '23:19',
        cctvBaseSeconds: 11,
        cctvMotionBadge: true,
      },
      scene3d: {
        set: 'interiorLiftKoridor13V4',
        lighting: 'sleepHorror',
        ep25FloorLabel: '13',
        ep25DoorMode: 'closed',
        ep25FlickerLight: true,
        ep25ShowCorridor: false,
        ep25CctvMode: true,
        camFrom: [-0.66, 2.12, -0.64],
        camTo: [-0.46, 1.92, -0.36],
        camArcY: -0.03,
        lookFrom: [0.16, 1.18, 0.22],
        lookTo: [0.14, 1.28, 0.36],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'karyawan-cctv-depan-12',
            role: 'karyawanArif',
            position: [0.22, 0, -0.32],
            rotationY: Math.PI,
            scale: 0.98,
            posture: 'stand',
            action: 'standHugShoulders',
            wearBackpack: true,
            mood: 'surprised',
            blinkOffset: 22,
          },
          {
            id: 'sosok-cctv-tatap-kamera-12',
            role: 'sosokKantorPucat',
            position: [0.14, 0, 0.42],
            rotationY: Math.PI + 0.35,
            scale: 1.0,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            headPitch: -0.34,
            headYaw: 0.25,
            headRoll: 0.14,
            blinkOffset: 999,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-elevator-hum-1',
      src: 'assets/lift-lantai-13/sfx/elevator_hum_ride.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-elevator-hum-2',
      src: 'assets/lift-lantai-13/sfx/elevator_hum_ride.mp3',
      startFrame: 424,
      durationInFrames: 120,
      volume: 0.32,
    },
    {
      id: 'sfx-jolt-stop-ding',
      src: 'assets/lift-lantai-13/sfx/elevator_jolt_stop_ding.mp3',
      startFrame: 498,
      durationInFrames: 82,
      volume: 0.64,
    },
    {
      id: 'sfx-door-open',
      src: 'assets/lift-lantai-13/sfx/elevator_door_slide_open.mp3',
      startFrame: 1085,
      durationInFrames: 76,
      volume: 0.56,
    },
    {
      id: 'sfx-corridor-buzz-1',
      src: 'assets/lift-lantai-13/sfx/fluorescent_corridor_buzz.mp3',
      startFrame: 1125,
      durationInFrames: 360,
      volume: 0.42,
    },
    {
      id: 'sfx-corridor-buzz-2',
      src: 'assets/lift-lantai-13/sfx/fluorescent_corridor_buzz.mp3',
      startFrame: 1485,
      durationInFrames: 360,
      volume: 0.38,
    },
    {
      id: 'sfx-button-mash-close',
      src: 'assets/lift-lantai-13/sfx/button_panic_mash_close.mp3',
      startFrame: 1772,
      durationInFrames: 96,
      volume: 0.62,
    },
    {
      id: 'sfx-door-slam-escape',
      src: 'assets/lift-lantai-13/sfx/button_panic_mash_close.mp3',
      startFrame: 2075,
      durationInFrames: 96,
      volume: 0.6,
    },
    {
      id: 'sfx-horror-cctv-reveal',
      src: 'assets/lift-lantai-13/sfx/horror_cctv_reveal_sting.mp3',
      startFrame: 2985,
      durationInFrames: 102,
      volume: 0.68,
    },
  ],
  words: [
  {
    "text": "JAM",
    "startFrame": 4,
    "endFrame": 13
  },
  {
    "text": "SEBELAS",
    "startFrame": 13,
    "endFrame": 24,
    "highlight": true
  },
  {
    "text": "LEWAT",
    "startFrame": 24,
    "endFrame": 33
  },
  {
    "text": "DELAPAN",
    "startFrame": 33,
    "endFrame": 41
  },
  {
    "text": "BELAS",
    "startFrame": 41,
    "endFrame": 49,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 49,
    "endFrame": 76
  },
  {
    "text": "AKU",
    "startFrame": 76,
    "endFrame": 82
  },
  {
    "text": "BARU",
    "startFrame": 82,
    "endFrame": 88
  },
  {
    "text": "SELESAI",
    "startFrame": 88,
    "endFrame": 100
  },
  {
    "text": "LEMBUR",
    "startFrame": 100,
    "endFrame": 111,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 111,
    "endFrame": 114
  },
  {
    "text": "LANTAI",
    "startFrame": 114,
    "endFrame": 122
  },
  {
    "text": "ENAM",
    "startFrame": 122,
    "endFrame": 127,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 127,
    "endFrame": 142,
    "highlight": true
  },
  {
    "text": "GEDUNG",
    "startFrame": 158,
    "endFrame": 167
  },
  {
    "text": "KANTOR",
    "startFrame": 167,
    "endFrame": 179
  },
  {
    "text": "SUDAH",
    "startFrame": 179,
    "endFrame": 187
  },
  {
    "text": "SEPI",
    "startFrame": 187,
    "endFrame": 193,
    "highlight": true
  },
  {
    "text": "TOTAL",
    "startFrame": 193,
    "endFrame": 209
  },
  {
    "text": "AKU",
    "startFrame": 224,
    "endFrame": 231
  },
  {
    "text": "MASUK",
    "startFrame": 231,
    "endFrame": 243
  },
  {
    "text": "LIFT",
    "startFrame": 243,
    "endFrame": 248,
    "highlight": true
  },
  {
    "text": "SEORANG",
    "startFrame": 248,
    "endFrame": 258
  },
  {
    "text": "DIRI",
    "startFrame": 258,
    "endFrame": 276
  },
  {
    "text": "LALU",
    "startFrame": 276,
    "endFrame": 282
  },
  {
    "text": "MENEKAN",
    "startFrame": 282,
    "endFrame": 292
  },
  {
    "text": "TOMBOL",
    "startFrame": 292,
    "endFrame": 307
  },
  {
    "text": "G",
    "startFrame": 307,
    "endFrame": 320,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 320,
    "endFrame": 329
  },
  {
    "text": "TURUN",
    "startFrame": 329,
    "endFrame": 337
  },
  {
    "text": "KE",
    "startFrame": 337,
    "endFrame": 341
  },
  {
    "text": "LOBI",
    "startFrame": 341,
    "endFrame": 353,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 366,
    "endFrame": 377
  },
  {
    "text": "LIFT",
    "startFrame": 377,
    "endFrame": 386,
    "highlight": true
  },
  {
    "text": "MELAJU",
    "startFrame": 386,
    "endFrame": 398
  },
  {
    "text": "TURUN",
    "startFrame": 398,
    "endFrame": 418
  },
  {
    "text": "TIBA-TIBA",
    "startFrame": 418,
    "endFrame": 438
  },
  {
    "text": "LAMPU",
    "startFrame": 438,
    "endFrame": 446
  },
  {
    "text": "KABIN",
    "startFrame": 446,
    "endFrame": 458
  },
  {
    "text": "BERKEDIP",
    "startFrame": 458,
    "endFrame": 473,
    "highlight": true
  },
  {
    "text": "DINGIN",
    "startFrame": 473,
    "endFrame": 498
  },
  {
    "text": "LALU",
    "startFrame": 498,
    "endFrame": 508
  },
  {
    "text": "LIFT",
    "startFrame": 508,
    "endFrame": 517,
    "highlight": true
  },
  {
    "text": "BERHENTI",
    "startFrame": 517,
    "endFrame": 529,
    "highlight": true
  },
  {
    "text": "MENDADAK",
    "startFrame": 529,
    "endFrame": 543,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 543,
    "endFrame": 549
  },
  {
    "text": "HENTAKAN",
    "startFrame": 549,
    "endFrame": 566
  },
  {
    "text": "KERAS",
    "startFrame": 566,
    "endFrame": 589,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 589,
    "endFrame": 603
  },
  {
    "text": "LANGSUNG",
    "startFrame": 603,
    "endFrame": 618
  },
  {
    "text": "TERPAKU",
    "startFrame": 618,
    "endFrame": 629
  },
  {
    "text": "KE",
    "startFrame": 629,
    "endFrame": 632
  },
  {
    "text": "LAYAR",
    "startFrame": 632,
    "endFrame": 643
  },
  {
    "text": "LED",
    "startFrame": 643,
    "endFrame": 660,
    "highlight": true
  },
  {
    "text": "MERAH",
    "startFrame": 660,
    "endFrame": 668,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 668,
    "endFrame": 673
  },
  {
    "text": "ATAS",
    "startFrame": 673,
    "endFrame": 678
  },
  {
    "text": "PINTU",
    "startFrame": 678,
    "endFrame": 704,
    "highlight": true
  },
  {
    "text": "ANGKA",
    "startFrame": 704,
    "endFrame": 714
  },
  {
    "text": "TIGA",
    "startFrame": 714,
    "endFrame": 723,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 723,
    "endFrame": 749,
    "highlight": true
  },
  {
    "text": "JANTUNGKU",
    "startFrame": 749,
    "endFrame": 767
  },
  {
    "text": "BERDEGUP",
    "startFrame": 767,
    "endFrame": 781
  },
  {
    "text": "KENCANG",
    "startFrame": 781,
    "endFrame": 806
  },
  {
    "text": "DI",
    "startFrame": 806,
    "endFrame": 810
  },
  {
    "text": "PANEL",
    "startFrame": 810,
    "endFrame": 819
  },
  {
    "text": "TOMBOL",
    "startFrame": 819,
    "endFrame": 840
  },
  {
    "text": "JELAS",
    "startFrame": 840,
    "endFrame": 854
  },
  {
    "text": "HANYA",
    "startFrame": 854,
    "endFrame": 861
  },
  {
    "text": "ADA",
    "startFrame": 861,
    "endFrame": 866
  },
  {
    "text": "LANTAI",
    "startFrame": 866,
    "endFrame": 872
  },
  {
    "text": "DUA",
    "startFrame": 872,
    "endFrame": 877,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 877,
    "endFrame": 903,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 903,
    "endFrame": 917
  },
  {
    "text": "MELOMPAT",
    "startFrame": 917,
    "endFrame": 927
  },
  {
    "text": "KE",
    "startFrame": 927,
    "endFrame": 930
  },
  {
    "text": "EMPAT",
    "startFrame": 930,
    "endFrame": 936,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 936,
    "endFrame": 958,
    "highlight": true
  },
  {
    "text": "GEDUNG",
    "startFrame": 958,
    "endFrame": 968
  },
  {
    "text": "INI",
    "startFrame": 968,
    "endFrame": 974
  },
  {
    "text": "TIDAK",
    "startFrame": 974,
    "endFrame": 984,
    "highlight": true
  },
  {
    "text": "PUNYA",
    "startFrame": 984,
    "endFrame": 991,
    "highlight": true
  },
  {
    "text": "LANTAI",
    "startFrame": 991,
    "endFrame": 998
  },
  {
    "text": "TIGA",
    "startFrame": 998,
    "endFrame": 1003,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 1003,
    "endFrame": 1030,
    "highlight": true
  },
  {
    "text": "BELUM",
    "startFrame": 1046,
    "endFrame": 1054
  },
  {
    "text": "SEMPAT",
    "startFrame": 1054,
    "endFrame": 1063
  },
  {
    "text": "BERPIKIR",
    "startFrame": 1063,
    "endFrame": 1092
  },
  {
    "text": "PINTU",
    "startFrame": 1092,
    "endFrame": 1102,
    "highlight": true
  },
  {
    "text": "BESI",
    "startFrame": 1102,
    "endFrame": 1111,
    "highlight": true
  },
  {
    "text": "LIFT",
    "startFrame": 1111,
    "endFrame": 1118,
    "highlight": true
  },
  {
    "text": "BERGESER",
    "startFrame": 1118,
    "endFrame": 1134
  },
  {
    "text": "TERBUKA",
    "startFrame": 1134,
    "endFrame": 1146
  },
  {
    "text": "PELAN",
    "startFrame": 1146,
    "endFrame": 1170
  },
  {
    "text": "DI",
    "startFrame": 1170,
    "endFrame": 1174
  },
  {
    "text": "DEPANKU",
    "startFrame": 1174,
    "endFrame": 1190
  },
  {
    "text": "TERBENTANG",
    "startFrame": 1190,
    "endFrame": 1207
  },
  {
    "text": "KORIDOR",
    "startFrame": 1207,
    "endFrame": 1218,
    "highlight": true
  },
  {
    "text": "KANTOR",
    "startFrame": 1218,
    "endFrame": 1229
  },
  {
    "text": "TUA",
    "startFrame": 1229,
    "endFrame": 1237
  },
  {
    "text": "YANG",
    "startFrame": 1237,
    "endFrame": 1247
  },
  {
    "text": "GELAP",
    "startFrame": 1247,
    "endFrame": 1257,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1257,
    "endFrame": 1261
  },
  {
    "text": "PENGAP",
    "startFrame": 1261,
    "endFrame": 1283
  },
  {
    "text": "CUMA",
    "startFrame": 1283,
    "endFrame": 1290
  },
  {
    "text": "DITERANGI",
    "startFrame": 1290,
    "endFrame": 1306
  },
  {
    "text": "SATU",
    "startFrame": 1306,
    "endFrame": 1318
  },
  {
    "text": "LAMPU",
    "startFrame": 1318,
    "endFrame": 1326
  },
  {
    "text": "NEON",
    "startFrame": 1326,
    "endFrame": 1332,
    "highlight": true
  },
  {
    "text": "RUSAK",
    "startFrame": 1332,
    "endFrame": 1343
  },
  {
    "text": "YANG",
    "startFrame": 1343,
    "endFrame": 1348
  },
  {
    "text": "BERKEDIP-KEDIP",
    "startFrame": 1348,
    "endFrame": 1386
  },
  {
    "text": "DARI",
    "startFrame": 1386,
    "endFrame": 1394
  },
  {
    "text": "UJUNG",
    "startFrame": 1394,
    "endFrame": 1403
  },
  {
    "text": "LORONG",
    "startFrame": 1403,
    "endFrame": 1412
  },
  {
    "text": "YANG",
    "startFrame": 1412,
    "endFrame": 1420
  },
  {
    "text": "GELAP",
    "startFrame": 1420,
    "endFrame": 1440,
    "highlight": true
  },
  {
    "text": "TAMPAK",
    "startFrame": 1440,
    "endFrame": 1451
  },
  {
    "text": "SOSOK",
    "startFrame": 1451,
    "endFrame": 1464,
    "highlight": true
  },
  {
    "text": "BERSERAGAM",
    "startFrame": 1464,
    "endFrame": 1480
  },
  {
    "text": "KANTOR",
    "startFrame": 1480,
    "endFrame": 1492
  },
  {
    "text": "BERWAJAH",
    "startFrame": 1492,
    "endFrame": 1509
  },
  {
    "text": "PUCAT",
    "startFrame": 1509,
    "endFrame": 1530,
    "highlight": true
  },
  {
    "text": "BERDIRI",
    "startFrame": 1530,
    "endFrame": 1544,
    "highlight": true
  },
  {
    "text": "DIAM",
    "startFrame": 1544,
    "endFrame": 1554
  },
  {
    "text": "MENATAP",
    "startFrame": 1554,
    "endFrame": 1567,
    "highlight": true
  },
  {
    "text": "LURUS",
    "startFrame": 1567,
    "endFrame": 1576
  },
  {
    "text": "KE",
    "startFrame": 1576,
    "endFrame": 1579
  },
  {
    "text": "ARAHKU",
    "startFrame": 1579,
    "endFrame": 1608
  },
  {
    "text": "LALU",
    "startFrame": 1608,
    "endFrame": 1617
  },
  {
    "text": "PERLAHAN",
    "startFrame": 1617,
    "endFrame": 1648
  },
  {
    "text": "DIA",
    "startFrame": 1648,
    "endFrame": 1652
  },
  {
    "text": "MULAI",
    "startFrame": 1652,
    "endFrame": 1661
  },
  {
    "text": "MELANGKAH",
    "startFrame": 1661,
    "endFrame": 1674
  },
  {
    "text": "MENDEKATI",
    "startFrame": 1674,
    "endFrame": 1688,
    "highlight": true
  },
  {
    "text": "LIFT",
    "startFrame": 1700,
    "endFrame": 1717,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 1730,
    "endFrame": 1740
  },
  {
    "text": "TANGAN",
    "startFrame": 1740,
    "endFrame": 1749
  },
  {
    "text": "GEMETAR",
    "startFrame": 1749,
    "endFrame": 1772,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1772,
    "endFrame": 1779
  },
  {
    "text": "MEMENCET",
    "startFrame": 1779,
    "endFrame": 1791
  },
  {
    "text": "TOMBOL",
    "startFrame": 1791,
    "endFrame": 1800
  },
  {
    "text": "TUTUP",
    "startFrame": 1800,
    "endFrame": 1808,
    "highlight": true
  },
  {
    "text": "PINTU",
    "startFrame": 1808,
    "endFrame": 1817,
    "highlight": true
  },
  {
    "text": "BERKALI-KALI",
    "startFrame": 1817,
    "endFrame": 1852
  },
  {
    "text": "TAPI",
    "startFrame": 1852,
    "endFrame": 1858
  },
  {
    "text": "PINTU",
    "startFrame": 1858,
    "endFrame": 1866,
    "highlight": true
  },
  {
    "text": "BESI",
    "startFrame": 1866,
    "endFrame": 1872,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1872,
    "endFrame": 1877
  },
  {
    "text": "SEPERTI",
    "startFrame": 1877,
    "endFrame": 1890
  },
  {
    "text": "MACET",
    "startFrame": 1890,
    "endFrame": 1910,
    "highlight": true
  },
  {
    "text": "MALAH",
    "startFrame": 1910,
    "endFrame": 1917
  },
  {
    "text": "BERGETAR",
    "startFrame": 1917,
    "endFrame": 1933
  },
  {
    "text": "PELAN",
    "startFrame": 1933,
    "endFrame": 1949
  },
  {
    "text": "SEMENTARA",
    "startFrame": 1949,
    "endFrame": 1961
  },
  {
    "text": "SOSOK",
    "startFrame": 1961,
    "endFrame": 1969,
    "highlight": true
  },
  {
    "text": "PUCAT",
    "startFrame": 1969,
    "endFrame": 1979,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1979,
    "endFrame": 1983
  },
  {
    "text": "SEMAKIN",
    "startFrame": 1983,
    "endFrame": 1994
  },
  {
    "text": "DEKAT",
    "startFrame": 1994,
    "endFrame": 2023
  },
  {
    "text": "TEPAT",
    "startFrame": 2023,
    "endFrame": 2034
  },
  {
    "text": "KETIKA",
    "startFrame": 2034,
    "endFrame": 2046
  },
  {
    "text": "BAYANGANNYA",
    "startFrame": 2046,
    "endFrame": 2061
  },
  {
    "text": "HAMPIR",
    "startFrame": 2061,
    "endFrame": 2072
  },
  {
    "text": "MENYENTUH",
    "startFrame": 2072,
    "endFrame": 2083
  },
  {
    "text": "AMBANG",
    "startFrame": 2083,
    "endFrame": 2090
  },
  {
    "text": "LIFT",
    "startFrame": 2090,
    "endFrame": 2112,
    "highlight": true
  },
  {
    "text": "PINTU",
    "startFrame": 2112,
    "endFrame": 2123,
    "highlight": true
  },
  {
    "text": "AKHIRNYA",
    "startFrame": 2123,
    "endFrame": 2134
  },
  {
    "text": "TERTUTUP",
    "startFrame": 2134,
    "endFrame": 2151,
    "highlight": true
  },
  {
    "text": "RAPAT",
    "startFrame": 2151,
    "endFrame": 2167
  },
  {
    "text": "DAN",
    "startFrame": 2167,
    "endFrame": 2172
  },
  {
    "text": "LIFT",
    "startFrame": 2172,
    "endFrame": 2179,
    "highlight": true
  },
  {
    "text": "MELUNCUR",
    "startFrame": 2179,
    "endFrame": 2192
  },
  {
    "text": "CEPAT",
    "startFrame": 2192,
    "endFrame": 2200
  },
  {
    "text": "KE",
    "startFrame": 2200,
    "endFrame": 2204
  },
  {
    "text": "LOBI",
    "startFrame": 2204,
    "endFrame": 2226,
    "highlight": true
  },
  {
    "text": "BEGITU",
    "startFrame": 2239,
    "endFrame": 2251
  },
  {
    "text": "PINTU",
    "startFrame": 2251,
    "endFrame": 2260,
    "highlight": true
  },
  {
    "text": "TERBUKA",
    "startFrame": 2260,
    "endFrame": 2272
  },
  {
    "text": "DI",
    "startFrame": 2272,
    "endFrame": 2276
  },
  {
    "text": "LANTAI",
    "startFrame": 2276,
    "endFrame": 2283
  },
  {
    "text": "DASAR",
    "startFrame": 2283,
    "endFrame": 2309
  },
  {
    "text": "AKU",
    "startFrame": 2309,
    "endFrame": 2314
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2314,
    "endFrame": 2328
  },
  {
    "text": "BERLARI",
    "startFrame": 2328,
    "endFrame": 2340
  },
  {
    "text": "MENGHAMPIRI",
    "startFrame": 2340,
    "endFrame": 2354
  },
  {
    "text": "PAK",
    "startFrame": 2354,
    "endFrame": 2359
  },
  {
    "text": "SATPAM",
    "startFrame": 2359,
    "endFrame": 2372,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 2372,
    "endFrame": 2383
  },
  {
    "text": "TERENGAH-ENGAH",
    "startFrame": 2383,
    "endFrame": 2413
  },
  {
    "text": "MENCERITAKAN",
    "startFrame": 2413,
    "endFrame": 2432
  },
  {
    "text": "LIFT",
    "startFrame": 2432,
    "endFrame": 2440,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2440,
    "endFrame": 2443
  },
  {
    "text": "BERHENTI",
    "startFrame": 2443,
    "endFrame": 2458,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2458,
    "endFrame": 2461
  },
  {
    "text": "LANTAI",
    "startFrame": 2461,
    "endFrame": 2468
  },
  {
    "text": "TIGA",
    "startFrame": 2468,
    "endFrame": 2474,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 2474,
    "endFrame": 2488,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 2506,
    "endFrame": 2513
  },
  {
    "text": "WAJAH",
    "startFrame": 2513,
    "endFrame": 2523
  },
  {
    "text": "PAK",
    "startFrame": 2523,
    "endFrame": 2528
  },
  {
    "text": "SATPAM",
    "startFrame": 2528,
    "endFrame": 2542,
    "highlight": true
  },
  {
    "text": "SEKETIKA",
    "startFrame": 2542,
    "endFrame": 2557
  },
  {
    "text": "PUCAT",
    "startFrame": 2557,
    "endFrame": 2574,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 2590,
    "endFrame": 2597
  },
  {
    "text": "MENUNJUK",
    "startFrame": 2597,
    "endFrame": 2608
  },
  {
    "text": "LAYAR",
    "startFrame": 2608,
    "endFrame": 2614
  },
  {
    "text": "MONITOR",
    "startFrame": 2614,
    "endFrame": 2628
  },
  {
    "text": "CCTV",
    "startFrame": 2628,
    "endFrame": 2643,
    "highlight": true
  },
  {
    "text": "KABIN",
    "startFrame": 2643,
    "endFrame": 2652
  },
  {
    "text": "LIFT",
    "startFrame": 2652,
    "endFrame": 2658,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2658,
    "endFrame": 2661
  },
  {
    "text": "MEJANYA",
    "startFrame": 2661,
    "endFrame": 2688
  },
  {
    "text": "LALU",
    "startFrame": 2688,
    "endFrame": 2697
  },
  {
    "text": "BERBISIK",
    "startFrame": 2697,
    "endFrame": 2708
  },
  {
    "text": "LIRIH",
    "startFrame": 2708,
    "endFrame": 2726
  },
  {
    "text": "MAS",
    "startFrame": 2738,
    "endFrame": 2762,
    "highlight": true
  },
  {
    "text": "LIFT",
    "startFrame": 2762,
    "endFrame": 2770,
    "highlight": true
  },
  {
    "text": "TADI",
    "startFrame": 2770,
    "endFrame": 2781
  },
  {
    "text": "MEMANG",
    "startFrame": 2781,
    "endFrame": 2789
  },
  {
    "text": "BERHENTI",
    "startFrame": 2789,
    "endFrame": 2802,
    "highlight": true
  },
  {
    "text": "LIMA",
    "startFrame": 2802,
    "endFrame": 2807,
    "highlight": true
  },
  {
    "text": "DETIK",
    "startFrame": 2807,
    "endFrame": 2831,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 2831,
    "endFrame": 2842
  },
  {
    "text": "LIHAT",
    "startFrame": 2842,
    "endFrame": 2851
  },
  {
    "text": "LAYAR",
    "startFrame": 2851,
    "endFrame": 2858
  },
  {
    "text": "INI",
    "startFrame": 2858,
    "endFrame": 2882
  },
  {
    "text": "WAKTU",
    "startFrame": 2882,
    "endFrame": 2891
  },
  {
    "text": "PINTUNYA",
    "startFrame": 2891,
    "endFrame": 2904
  },
  {
    "text": "MENUTUP",
    "startFrame": 2904,
    "endFrame": 2926
  },
  {
    "text": "SOSOK",
    "startFrame": 2926,
    "endFrame": 2939,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2939,
    "endFrame": 2944
  },
  {
    "text": "TIDAK",
    "startFrame": 2944,
    "endFrame": 2952,
    "highlight": true
  },
  {
    "text": "TERTINGGAL",
    "startFrame": 2952,
    "endFrame": 2967,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2967,
    "endFrame": 2971
  },
  {
    "text": "LUAR",
    "startFrame": 2971,
    "endFrame": 2982,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 2993,
    "endFrame": 3002
  },
  {
    "text": "SUDAH",
    "startFrame": 3002,
    "endFrame": 3011
  },
  {
    "text": "BERDIRI",
    "startFrame": 3011,
    "endFrame": 3022,
    "highlight": true
  },
  {
    "text": "TEPAT",
    "startFrame": 3022,
    "endFrame": 3036
  },
  {
    "text": "DI",
    "startFrame": 3036,
    "endFrame": 3039
  },
  {
    "text": "BELAKANG",
    "startFrame": 3039,
    "endFrame": 3049,
    "highlight": true
  },
  {
    "text": "MAS",
    "startFrame": 3049,
    "endFrame": 3067,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 33,
    "tokens": [
      {
        "text": "Jam",
        "highlight": false
      },
      {
        "text": "sebelas",
        "highlight": true
      },
      {
        "text": "lewat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 33,
    "endFrame": 76,
    "tokens": [
      {
        "text": "delapan",
        "highlight": false
      },
      {
        "text": "belas",
        "highlight": true
      },
      {
        "text": "malam,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 76,
    "endFrame": 100,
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
        "text": "selesai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 100,
    "endFrame": 122,
    "tokens": [
      {
        "text": "lembur",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "lantai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 122,
    "endFrame": 148,
    "tokens": [
      {
        "text": "enam",
        "highlight": true
      },
      {
        "text": "belas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 158,
    "endFrame": 187,
    "tokens": [
      {
        "text": "Gedung",
        "highlight": false
      },
      {
        "text": "kantor",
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
    "startFrame": 187,
    "endFrame": 215,
    "tokens": [
      {
        "text": "sepi",
        "highlight": true
      },
      {
        "text": "total.",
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
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "masuk",
        "highlight": false
      },
      {
        "text": "lift",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 248,
    "endFrame": 282,
    "tokens": [
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "diri",
        "highlight": false
      },
      {
        "text": "lalu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 282,
    "endFrame": 320,
    "tokens": [
      {
        "text": "menekan",
        "highlight": false
      },
      {
        "text": "tombol",
        "highlight": false
      },
      {
        "text": "G",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 320,
    "endFrame": 337,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "turun",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 337,
    "endFrame": 359,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "lobi.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 366,
    "endFrame": 386,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "lift",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 386,
    "endFrame": 418,
    "tokens": [
      {
        "text": "melaju",
        "highlight": false
      },
      {
        "text": "turun,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 418,
    "endFrame": 458,
    "tokens": [
      {
        "text": "tiba-tiba",
        "highlight": false
      },
      {
        "text": "lampu",
        "highlight": false
      },
      {
        "text": "kabin",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 458,
    "endFrame": 498,
    "tokens": [
      {
        "text": "berkedip",
        "highlight": true
      },
      {
        "text": "dingin...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 498,
    "endFrame": 517,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "lift",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 517,
    "endFrame": 549,
    "tokens": [
      {
        "text": "berhenti",
        "highlight": true
      },
      {
        "text": "mendadak",
        "highlight": true
      },
      {
        "text": "dengan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 549,
    "endFrame": 589,
    "tokens": [
      {
        "text": "hentakan",
        "highlight": false
      },
      {
        "text": "keras.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 589,
    "endFrame": 629,
    "tokens": [
      {
        "text": "Mataku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "terpaku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 629,
    "endFrame": 660,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "layar",
        "highlight": false
      },
      {
        "text": "LED",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 660,
    "endFrame": 673,
    "tokens": [
      {
        "text": "merah",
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
    "startFrame": 673,
    "endFrame": 704,
    "tokens": [
      {
        "text": "atas",
        "highlight": false
      },
      {
        "text": "pintu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 704,
    "endFrame": 749,
    "tokens": [
      {
        "text": "angka",
        "highlight": false
      },
      {
        "text": "tiga",
        "highlight": true
      },
      {
        "text": "belas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 749,
    "endFrame": 806,
    "tokens": [
      {
        "text": "Jantungku",
        "highlight": false
      },
      {
        "text": "berdegup",
        "highlight": false
      },
      {
        "text": "kencang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 806,
    "endFrame": 840,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "panel",
        "highlight": false
      },
      {
        "text": "tombol,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 840,
    "endFrame": 866,
    "tokens": [
      {
        "text": "jelas",
        "highlight": false
      },
      {
        "text": "hanya",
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
    "startFrame": 866,
    "endFrame": 903,
    "tokens": [
      {
        "text": "lantai",
        "highlight": false
      },
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "belas...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 903,
    "endFrame": 930,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "melompat",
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
    "startFrame": 930,
    "endFrame": 958,
    "tokens": [
      {
        "text": "empat",
        "highlight": true
      },
      {
        "text": "belas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 958,
    "endFrame": 974,
    "tokens": [
      {
        "text": "Gedung",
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
    "startFrame": 974,
    "endFrame": 998,
    "tokens": [
      {
        "text": "tidak",
        "highlight": true
      },
      {
        "text": "punya",
        "highlight": true
      },
      {
        "text": "lantai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 998,
    "endFrame": 1036,
    "tokens": [
      {
        "text": "tiga",
        "highlight": true
      },
      {
        "text": "belas!",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1046,
    "endFrame": 1092,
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
        "text": "berpikir,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1092,
    "endFrame": 1118,
    "tokens": [
      {
        "text": "pintu",
        "highlight": true
      },
      {
        "text": "besi",
        "highlight": true
      },
      {
        "text": "lift",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1118,
    "endFrame": 1170,
    "tokens": [
      {
        "text": "bergeser",
        "highlight": false
      },
      {
        "text": "terbuka",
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
    "startFrame": 1170,
    "endFrame": 1207,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "depanku",
        "highlight": false
      },
      {
        "text": "terbentang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1207,
    "endFrame": 1237,
    "tokens": [
      {
        "text": "koridor",
        "highlight": true
      },
      {
        "text": "kantor",
        "highlight": false
      },
      {
        "text": "tua",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1237,
    "endFrame": 1257,
    "tokens": [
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
    "startFrame": 1257,
    "endFrame": 1283,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "pengap,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1283,
    "endFrame": 1318,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "diterangi",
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
    "startFrame": 1318,
    "endFrame": 1343,
    "tokens": [
      {
        "text": "lampu",
        "highlight": false
      },
      {
        "text": "neon",
        "highlight": true
      },
      {
        "text": "rusak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1343,
    "endFrame": 1386,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "berkedip-kedip.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1386,
    "endFrame": 1412,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "ujung",
        "highlight": false
      },
      {
        "text": "lorong",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1412,
    "endFrame": 1440,
    "tokens": [
      {
        "text": "yang",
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
    "startFrame": 1440,
    "endFrame": 1480,
    "tokens": [
      {
        "text": "tampak",
        "highlight": false
      },
      {
        "text": "sosok",
        "highlight": true
      },
      {
        "text": "berseragam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1480,
    "endFrame": 1530,
    "tokens": [
      {
        "text": "kantor",
        "highlight": false
      },
      {
        "text": "berwajah",
        "highlight": false
      },
      {
        "text": "pucat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1530,
    "endFrame": 1567,
    "tokens": [
      {
        "text": "berdiri",
        "highlight": true
      },
      {
        "text": "diam",
        "highlight": false
      },
      {
        "text": "menatap",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1567,
    "endFrame": 1608,
    "tokens": [
      {
        "text": "lurus",
        "highlight": false
      },
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "arahku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1608,
    "endFrame": 1648,
    "tokens": [
      {
        "text": "Lalu",
        "highlight": false
      },
      {
        "text": "perlahan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1648,
    "endFrame": 1661,
    "tokens": [
      {
        "text": "dia",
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
    "startFrame": 1661,
    "endFrame": 1694,
    "tokens": [
      {
        "text": "melangkah",
        "highlight": false
      },
      {
        "text": "mendekati",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1700,
    "endFrame": 1723,
    "tokens": [
      {
        "text": "lift!",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1730,
    "endFrame": 1772,
    "tokens": [
      {
        "text": "Dengan",
        "highlight": false
      },
      {
        "text": "tangan",
        "highlight": false
      },
      {
        "text": "gemetar,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1772,
    "endFrame": 1800,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "memencet",
        "highlight": false
      },
      {
        "text": "tombol",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1800,
    "endFrame": 1852,
    "tokens": [
      {
        "text": "tutup",
        "highlight": true
      },
      {
        "text": "pintu",
        "highlight": true
      },
      {
        "text": "berkali-kali.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1852,
    "endFrame": 1872,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "pintu",
        "highlight": true
      },
      {
        "text": "besi",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1872,
    "endFrame": 1910,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "seperti",
        "highlight": false
      },
      {
        "text": "macet,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1910,
    "endFrame": 1949,
    "tokens": [
      {
        "text": "malah",
        "highlight": false
      },
      {
        "text": "bergetar",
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
    "startFrame": 1949,
    "endFrame": 1979,
    "tokens": [
      {
        "text": "sementara",
        "highlight": false
      },
      {
        "text": "sosok",
        "highlight": true
      },
      {
        "text": "pucat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1979,
    "endFrame": 2023,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "semakin",
        "highlight": false
      },
      {
        "text": "dekat!",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2023,
    "endFrame": 2046,
    "tokens": [
      {
        "text": "Tepat",
        "highlight": false
      },
      {
        "text": "ketika",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2046,
    "endFrame": 2083,
    "tokens": [
      {
        "text": "bayangannya",
        "highlight": false
      },
      {
        "text": "hampir",
        "highlight": false
      },
      {
        "text": "menyentuh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2083,
    "endFrame": 2112,
    "tokens": [
      {
        "text": "ambang",
        "highlight": false
      },
      {
        "text": "lift...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2112,
    "endFrame": 2151,
    "tokens": [
      {
        "text": "pintu",
        "highlight": true
      },
      {
        "text": "akhirnya",
        "highlight": false
      },
      {
        "text": "tertutup",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2151,
    "endFrame": 2179,
    "tokens": [
      {
        "text": "rapat",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "lift",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2179,
    "endFrame": 2200,
    "tokens": [
      {
        "text": "meluncur",
        "highlight": false
      },
      {
        "text": "cepat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2200,
    "endFrame": 2232,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "lobi.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2239,
    "endFrame": 2272,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "pintu",
        "highlight": true
      },
      {
        "text": "terbuka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2272,
    "endFrame": 2309,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "lantai",
        "highlight": false
      },
      {
        "text": "dasar,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2309,
    "endFrame": 2340,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "berlari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2340,
    "endFrame": 2372,
    "tokens": [
      {
        "text": "menghampiri",
        "highlight": false
      },
      {
        "text": "Pak",
        "highlight": false
      },
      {
        "text": "Satpam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2372,
    "endFrame": 2413,
    "tokens": [
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "terengah-engah,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2413,
    "endFrame": 2443,
    "tokens": [
      {
        "text": "menceritakan",
        "highlight": false
      },
      {
        "text": "lift",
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
    "startFrame": 2443,
    "endFrame": 2468,
    "tokens": [
      {
        "text": "berhenti",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "lantai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2468,
    "endFrame": 2494,
    "tokens": [
      {
        "text": "tiga",
        "highlight": true
      },
      {
        "text": "belas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2506,
    "endFrame": 2528,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "wajah",
        "highlight": false
      },
      {
        "text": "Pak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2528,
    "endFrame": 2580,
    "tokens": [
      {
        "text": "Satpam",
        "highlight": true
      },
      {
        "text": "seketika",
        "highlight": false
      },
      {
        "text": "pucat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2590,
    "endFrame": 2614,
    "tokens": [
      {
        "text": "Dia",
        "highlight": false
      },
      {
        "text": "menunjuk",
        "highlight": false
      },
      {
        "text": "layar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2614,
    "endFrame": 2652,
    "tokens": [
      {
        "text": "monitor",
        "highlight": false
      },
      {
        "text": "CCTV",
        "highlight": true
      },
      {
        "text": "kabin",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2652,
    "endFrame": 2688,
    "tokens": [
      {
        "text": "lift",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "mejanya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2688,
    "endFrame": 2732,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "berbisik",
        "highlight": false
      },
      {
        "text": "lirih",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2738,
    "endFrame": 2762,
    "tokens": [
      {
        "text": "Mas...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2762,
    "endFrame": 2789,
    "tokens": [
      {
        "text": "lift",
        "highlight": true
      },
      {
        "text": "tadi",
        "highlight": false
      },
      {
        "text": "memang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2789,
    "endFrame": 2831,
    "tokens": [
      {
        "text": "berhenti",
        "highlight": true
      },
      {
        "text": "lima",
        "highlight": true
      },
      {
        "text": "detik.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2831,
    "endFrame": 2851,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "lihat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2851,
    "endFrame": 2882,
    "tokens": [
      {
        "text": "layar",
        "highlight": false
      },
      {
        "text": "ini...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2882,
    "endFrame": 2926,
    "tokens": [
      {
        "text": "waktu",
        "highlight": false
      },
      {
        "text": "pintunya",
        "highlight": false
      },
      {
        "text": "menutup,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2926,
    "endFrame": 2952,
    "tokens": [
      {
        "text": "sosok",
        "highlight": true
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2952,
    "endFrame": 2988,
    "tokens": [
      {
        "text": "tertinggal",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "luar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2993,
    "endFrame": 3011,
    "tokens": [
      {
        "text": "Dia",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 3011,
    "endFrame": 3039,
    "tokens": [
      {
        "text": "berdiri",
        "highlight": true
      },
      {
        "text": "tepat",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 3039,
    "endFrame": 3081,
    "tokens": [
      {
        "text": "belakang",
        "highlight": true
      },
      {
        "text": "Mas.",
        "highlight": true
      }
    ]
  }
],
};
