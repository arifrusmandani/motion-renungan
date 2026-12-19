import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 23 (Horor Teknologi Found-Footage V4 Dynamic Motion): "CCTV RUMAH MENUNJUKKAN ORANG LAIN" (F3)
 * - 3 Set 3D Baru: Kamar Hotel Malam (02:14) -> Macro Layar HP CCTV (Notifikasi / Signal Lost) -> Dapur Sudut Atas CCTV Night-Vision + Kulkas Terbuka
 */
export const EPISODE_CCTV_RUMAH_ORANG_LAIN: EpisodeConfig = {
  id: 'CctvRumahOrangLain',
  title: {
    line1: 'GERAKAN DI DAPUR',
    line2: 'Padahal Rumah Kosong Ditinggal Luar Kota',
  },
  coverThumbnail: {
    src: 'assets/covers/ep023-bg.jpg',
    badge: 'EP 23 • HOROR CCTV',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/cctv-rumah-orang-lain/vo.mp3',
  bgmSrc: 'assets/cctv-rumah-orang-lain/bgm.mp3',
  bgmVolume: 0.14,
  // Signature Silence Drop saat sosok Nenek tiba-tiba berdiri di bawah kamera CCTV & berbisik
  bgmSilenceRange: [1990, 2420],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..235): Kamar hotel luar kota jam 02:14 — Raka terbangun kaget karena HP bergetar ===
    {
      id: 's01-kamar-hotel-hp-bergetar',
      durationInFrames: 235,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarHotelMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep23PhoneGlowMode: 'alertRed',
        camFrom: [-0.62, 1.42, 1.85],
        camTo: [-0.36, 1.32, 1.45],
        camArcX: 0.05,
        lookFrom: [0.06, 0.96, -0.35],
        lookTo: [0.02, 0.98, -0.35],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-bangun-hotel-1',
            role: 'pemudaRantauJawa',
            position: [0.0, 0, -0.35],
            rotationY: 0.0,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitBedStartled',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 120, mood: 'surprised' },
            eyesClosedFrames: [0, 80],
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 235..428): Macro Layar HP — Notifikasi Merah "GERAKAN TERDETEKSI • CAM-02 DAPUR" ===
    {
      id: 's02-macro-hp-notif-cctv-merah',
      durationInFrames: 193,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPCCTVMacroV4',
        lighting: 'techHorror',
        ep23PhoneScreenMode: 'alertNotif',
        camFrom: [0.0, 1.05, 2.25],
        camTo: [0.0, 1.05, 1.98],
        lookFrom: [0.0, 1.05, 0.0],
        lookTo: [0.0, 1.05, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 3 (Global 428..700): Close-up Raka di ranjang hotel membuka siaran langsung CCTV (cahaya hijau layar) ===
    {
      id: 's03-raka-buka-live-cctv',
      durationInFrames: 272,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarHotelMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep23PhoneGlowMode: 'cctvGreen',
        camFrom: [-0.42, 1.28, 1.25],
        camTo: [-0.22, 1.22, 0.92],
        camArcX: 0.03,
        lookFrom: [0.0, 0.98, -0.32],
        lookTo: [0.0, 1.02, -0.34],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-lihat-hp-3',
            role: 'pemudaRantauJawa',
            position: [0.0, 0, -0.35],
            rotationY: 0.0,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'flipPhone',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 205, mood: 'surprised' },
            headPitch: 0.14,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 4 (Global 700..975): SUDUT ATAS CCTV DAPUR (02:14:32) — Sosok perempuan tua berjalan pincang menuju kulkas! ===
    {
      id: 's04-cctv-dapur-sosok-jalan-kulkas',
      durationInFrames: 275,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvBasePrefix: '02:14',
        cctvBaseSeconds: 32,
        cctvCamLabel: 'CAM-02 • DAPUR',
        cctvMotionBadge: true,
      },
      scene3d: {
        set: 'dapurCCTVSudutAtasV4',
        lighting: 'techHorror',
        camFrom: [0.95, 2.52, 1.85],
        camTo: [0.78, 2.42, 1.6],
        lookFrom: [-0.42, 0.78, -0.92],
        lookTo: [-0.72, 0.82, -1.02],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-cctv-jalan-4',
            role: 'ibuKebayaPucat',
            walkFrom: [0.68, 0, -0.48],
            position: [-0.78, 0, -0.92],
            walkRotationYFrom: -1.85,
            rotationY: -1.85,
            scale: 0.95,
            posture: 'stand',
            action: 'walk',
            limpWalk: true,
            walkFrames: [24, 265],
            mood: 'neutral',
            headPitch: 0.12,
            blinkOffset: 80,
          },
        ],
      },
    },

    // === SHOT 5 (Global 975..1250): Zoom halus CCTV (02:14:42) — Langkah pincang, kebaya & sanggul persis almarhumah Nenek! ===
    {
      id: 's05-cctv-zoom-langkah-pincang-nenek',
      durationInFrames: 275,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvBasePrefix: '02:14',
        cctvBaseSeconds: 42,
        cctvCamLabel: 'CAM-02 • DAPUR',
        cctvMotionBadge: true,
      },
      scene3d: {
        set: 'dapurCCTVSudutAtasV4',
        lighting: 'techHorror',
        camFrom: [0.58, 2.24, 1.25],
        camTo: [0.28, 2.04, 0.82],
        lookFrom: [-0.88, 0.88, -1.02],
        lookTo: [-1.05, 0.92, -1.05],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-cctv-kulkas-5',
            role: 'ibuKebayaPucat',
            walkFrom: [-0.78, 0, -0.92],
            position: [-1.1, 0, -0.94],
            walkRotationYFrom: -2.25,
            rotationY: Math.PI,
            scale: 0.95,
            posture: 'stand',
            action: 'walk',
            limpWalk: true,
            walkFrames: [5, 165],
            mood: 'neutral',
            headPitch: 0.08,
            blinkOffset: 90,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1250..1480): CCTV (02:14:52) — Pintu kulkas terbuka memancarkan cahaya dingin ke sosok Nenek, lalu menutup pelan ===
    {
      id: 's06-cctv-kulkas-terbuka-tertutup',
      durationInFrames: 230,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvBasePrefix: '02:14',
        cctvBaseSeconds: 52,
        cctvCamLabel: 'CAM-02 • DAPUR',
        cctvMotionBadge: true,
      },
      scene3d: {
        set: 'dapurCCTVSudutAtasV4',
        lighting: 'techHorror',
        ep23FridgeOpenFrames: [16, 62],
        ep23FridgeCloseFrames: [152, 205],
        camFrom: [0.46, 2.16, 0.98],
        camTo: [0.3, 2.02, 0.74],
        lookFrom: [-1.15, 0.92, -1.18],
        lookTo: [-1.18, 0.94, -1.2],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-buka-kulkas-6',
            role: 'ibuKebayaPucat',
            position: [-0.88, 0, -0.9],
            rotationY: -2.55,
            scale: 0.95,
            posture: 'stand',
            action: 'standPushDoor',
            mood: 'neutral',
            blinkOffset: 95,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1480..1720): Raka panik di kamar hotel menelepon satpam kompleks ===
    {
      id: 's07-raka-panik-telepon-satpam',
      durationInFrames: 240,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarHotelMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep23PhoneGlowMode: 'off',
        camFrom: [-0.52, 1.32, 1.38],
        camTo: [-0.28, 1.26, 1.05],
        camArcX: 0.04,
        lookFrom: [0.02, 1.02, -0.34],
        lookTo: [0.0, 1.04, -0.35],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-telepon-satpam-7',
            role: 'pemudaRantauJawa',
            position: [0.0, 0, -0.35],
            rotationY: -0.18,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitCryHoldPhone',
            propHeld: 'flipPhone',
            mood: 'surprised',
            headYaw: 0.14,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1720..1995): CCTV Dapur (02:15:40) tampak KOSONG GELAP — sesuai laporan satpam rumah digembok rapat! ===
    {
      id: 's08-cctv-dapur-kosong-sepi',
      durationInFrames: 275,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvBasePrefix: '02:15',
        cctvBaseSeconds: 40,
        cctvCamLabel: 'CAM-02 • DAPUR',
        cctvMotionBadge: false,
      },
      scene3d: {
        set: 'dapurCCTVSudutAtasV4',
        lighting: 'techHorror',
        camFrom: [0.98, 2.54, 1.92],
        camTo: [0.76, 2.42, 1.62],
        lookFrom: [-0.35, 0.82, -1.05],
        lookTo: [-0.45, 0.82, -1.15],
        fov: 50,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 9 (Global 1995..2315): BGM SILENCE DROP! Sosok Nenek tiba-tiba berdiri tepat di bawah kamera & perlahan mendongak menatap lensa! ===
    {
      id: 's09-cctv-nenek-mendongak-menatap-lensa',
      durationInFrames: 320,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvBasePrefix: '02:15',
        cctvBaseSeconds: 54,
        cctvCamLabel: 'CAM-02 • DAPUR',
        cctvMotionBadge: true,
      },
      scene3d: {
        set: 'dapurCCTVSudutAtasV4',
        lighting: 'techHorror',
        camFrom: [0.78, 2.38, 1.65],
        camTo: [0.48, 1.92, 1.12],
        lookFrom: [0.22, 1.16, 0.35],
        lookTo: [0.22, 1.24, 0.35],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-tatap-kamera-9',
            role: 'ibuKebayaPucat',
            position: [0.22, 0, 0.35],
            rotationY: 0.34,
            scale: 0.95,
            posture: 'stand',
            action: 'idle',
            mood: 'neutral',
            moodAfter: { atLocalFrame: 210, mood: 'warmSmile' },
            headPitch: -0.46,
            blinkOffset: 140,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2315..2412): TIGHT HIGH-ANGLE CCTV CLOSE-UP — "Loh... Raka belum tidur?" ===
    {
      id: 's10-cctv-closeup-bisikan-nenek',
      durationInFrames: 97,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      cameraHud: {
        mode: 'cctvNightVision',
        cctvBasePrefix: '02:16',
        cctvBaseSeconds: 5,
        cctvCamLabel: 'CAM-02 • DAPUR',
        cctvMotionBadge: true,
      },
      scene3d: {
        set: 'dapurCCTVSudutAtasV4',
        lighting: 'techHorror',
        camFrom: [0.54, 1.94, 1.2],
        camTo: [0.46, 1.82, 1.04],
        lookFrom: [0.22, 1.2, 0.35],
        lookTo: [0.22, 1.22, 0.35],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'nenek-bisik-cctv-10',
            role: 'ibuKebayaPucat',
            position: [0.22, 0, 0.35],
            rotationY: 0.32,
            scale: 0.95,
            posture: 'stand',
            action: 'idle',
            speakingWindows: [[6, 86]],
            mood: 'warmSmile',
            headPitch: -0.48,
            blinkOffset: 200,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2412..2565): MACRO LAYAR HP — STATIC GLITCH "KONEKSI TERPUTUS • AUDIO: TIDAK TERSEDIA" ===
    {
      id: 's11-macro-hp-koneksi-terputus',
      durationInFrames: 153,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPCCTVMacroV4',
        lighting: 'techHorror',
        ep23PhoneScreenMode: 'signalLost',
        camFrom: [0.0, 1.05, 2.18],
        camTo: [0.0, 1.05, 1.96],
        lookFrom: [0.0, 1.05, 0.0],
        lookTo: [0.0, 1.05, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 12 (Global 2553..2868, dissolve 12f -> 315f): Penutup merinding — Raka mematung pucat di ranjang hotel ===
    {
      id: 's12-raka-mematung-twist-tanpa-suara',
      durationInFrames: 315,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarHotelMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep23PhoneGlowMode: 'off',
        camFrom: [-0.26, 1.24, 1.05],
        camTo: [-0.62, 1.48, 2.05],
        camArcY: 0.05,
        lookFrom: [0.0, 1.0, -0.35],
        lookTo: [0.0, 0.98, -0.35],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'raka-mematung-akhir-12',
            role: 'pemudaRantauJawa',
            position: [0.0, 0, -0.35],
            rotationY: 0.0,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'surprised',
            headPitch: 0.06,
            blinkOffset: 90,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-hotel-ac-1',
      src: 'assets/cctv-rumah-orang-lain/sfx/hotel_night_ac_hum.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-hp-vibrate-notif',
      src: 'assets/cctv-rumah-orang-lain/sfx/phone_vibrate_alert.mp3',
      startFrame: 175,
      durationInFrames: 82,
      volume: 0.62,
    },
    {
      id: 'sfx-cctv-hum-1',
      src: 'assets/cctv-rumah-orang-lain/sfx/cctv_hum_night_vision.mp3',
      startFrame: 700,
      durationInFrames: 420,
      volume: 0.44,
    },
    {
      id: 'sfx-cctv-hum-2',
      src: 'assets/cctv-rumah-orang-lain/sfx/cctv_hum_night_vision.mp3',
      startFrame: 1120,
      durationInFrames: 360,
      volume: 0.44,
    },
    {
      id: 'sfx-kulkas-buka-tutup',
      src: 'assets/cctv-rumah-orang-lain/sfx/fridge_door_open_close.mp3',
      startFrame: 1265,
      durationInFrames: 150,
      volume: 0.54,
    },
    {
      id: 'sfx-telepon-satpam',
      src: 'assets/cctv-rumah-orang-lain/sfx/phone_dial_ring_quiet.mp3',
      startFrame: 1540,
      durationInFrames: 118,
      volume: 0.5,
    },
    {
      id: 'sfx-cctv-hum-3',
      src: 'assets/cctv-rumah-orang-lain/sfx/cctv_hum_night_vision.mp3',
      startFrame: 1720,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-cctv-hum-silence',
      src: 'assets/cctv-rumah-orang-lain/sfx/cctv_hum_night_vision.mp3',
      startFrame: 2140,
      durationInFrames: 270,
      volume: 0.38,
    },
    {
      id: 'sfx-cctv-static-cut',
      src: 'assets/cctv-rumah-orang-lain/sfx/cctv_static_burst_cut.mp3',
      startFrame: 2406,
      durationInFrames: 76,
      volume: 0.66,
    },
    {
      id: 'sfx-hotel-ac-akhir',
      src: 'assets/cctv-rumah-orang-lain/sfx/hotel_night_ac_hum.mp3',
      startFrame: 2550,
      durationInFrames: 330,
      volume: 0.36,
    },
  ],
  words: [
  {
    "text": "JAM",
    "startFrame": 6,
    "endFrame": 16
  },
  {
    "text": "DUA",
    "startFrame": 16,
    "endFrame": 23,
    "highlight": true
  },
  {
    "text": "LEWAT",
    "startFrame": 23,
    "endFrame": 31
  },
  {
    "text": "EMPAT",
    "startFrame": 31,
    "endFrame": 38
  },
  {
    "text": "BELAS",
    "startFrame": 38,
    "endFrame": 44
  },
  {
    "text": "DINI",
    "startFrame": 44,
    "endFrame": 50,
    "highlight": true
  },
  {
    "text": "HARI",
    "startFrame": 50,
    "endFrame": 73
  },
  {
    "text": "SAAT",
    "startFrame": 73,
    "endFrame": 82
  },
  {
    "text": "AKU",
    "startFrame": 82,
    "endFrame": 90
  },
  {
    "text": "DAN",
    "startFrame": 90,
    "endFrame": 95
  },
  {
    "text": "KELUARGA",
    "startFrame": 95,
    "endFrame": 107
  },
  {
    "text": "SEDANG",
    "startFrame": 107,
    "endFrame": 114
  },
  {
    "text": "MENGINAP",
    "startFrame": 114,
    "endFrame": 125
  },
  {
    "text": "DI",
    "startFrame": 125,
    "endFrame": 128
  },
  {
    "text": "HOTEL",
    "startFrame": 128,
    "endFrame": 136,
    "highlight": true
  },
  {
    "text": "LUAR",
    "startFrame": 136,
    "endFrame": 142,
    "highlight": true
  },
  {
    "text": "KOTA",
    "startFrame": 142,
    "endFrame": 168,
    "highlight": true
  },
  {
    "text": "HP-KU",
    "startFrame": 168,
    "endFrame": 186
  },
  {
    "text": "TIBA-TIBA",
    "startFrame": 186,
    "endFrame": 205,
    "highlight": true
  },
  {
    "text": "BERGETAR",
    "startFrame": 205,
    "endFrame": 235,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 235,
    "endFrame": 243
  },
  {
    "text": "LAYAR",
    "startFrame": 243,
    "endFrame": 250
  },
  {
    "text": "MUNCUL",
    "startFrame": 250,
    "endFrame": 261
  },
  {
    "text": "SATU",
    "startFrame": 261,
    "endFrame": 269
  },
  {
    "text": "NOTIFIKASI",
    "startFrame": 269,
    "endFrame": 288,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 288,
    "endFrame": 294
  },
  {
    "text": "APLIKASI",
    "startFrame": 294,
    "endFrame": 313
  },
  {
    "text": "CCTV",
    "startFrame": 313,
    "endFrame": 331,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 331,
    "endFrame": 339
  },
  {
    "text": "GERAKAN",
    "startFrame": 354,
    "endFrame": 366,
    "highlight": true
  },
  {
    "text": "TERDETEKSI",
    "startFrame": 366,
    "endFrame": 385,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 385,
    "endFrame": 387
  },
  {
    "text": "KAMERA",
    "startFrame": 387,
    "endFrame": 398,
    "highlight": true
  },
  {
    "text": "DAPUR",
    "startFrame": 398,
    "endFrame": 419,
    "highlight": true
  },
  {
    "text": "AWALNYA",
    "startFrame": 430,
    "endFrame": 447
  },
  {
    "text": "AKU",
    "startFrame": 447,
    "endFrame": 459
  },
  {
    "text": "KIRA",
    "startFrame": 459,
    "endFrame": 467
  },
  {
    "text": "CUMA",
    "startFrame": 467,
    "endFrame": 473
  },
  {
    "text": "KUCING",
    "startFrame": 473,
    "endFrame": 483
  },
  {
    "text": "LIAR",
    "startFrame": 483,
    "endFrame": 493
  },
  {
    "text": "MASUK",
    "startFrame": 493,
    "endFrame": 499
  },
  {
    "text": "LEWAT",
    "startFrame": 499,
    "endFrame": 506
  },
  {
    "text": "VENTILASI",
    "startFrame": 506,
    "endFrame": 534
  },
  {
    "text": "ATAU",
    "startFrame": 534,
    "endFrame": 539
  },
  {
    "text": "MUNGKIN",
    "startFrame": 539,
    "endFrame": 548
  },
  {
    "text": "MALING",
    "startFrame": 548,
    "endFrame": 576,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 576,
    "endFrame": 582
  },
  {
    "text": "LANGSUNG",
    "startFrame": 582,
    "endFrame": 590
  },
  {
    "text": "BUKA",
    "startFrame": 590,
    "endFrame": 601
  },
  {
    "text": "SIARAN",
    "startFrame": 601,
    "endFrame": 613
  },
  {
    "text": "LANGSUNG",
    "startFrame": 613,
    "endFrame": 619
  },
  {
    "text": "KAMERA",
    "startFrame": 619,
    "endFrame": 629,
    "highlight": true
  },
  {
    "text": "DAPUR",
    "startFrame": 629,
    "endFrame": 641,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 641,
    "endFrame": 648
  },
  {
    "text": "WARNANYA",
    "startFrame": 648,
    "endFrame": 662
  },
  {
    "text": "KEHIJAUAN",
    "startFrame": 662,
    "endFrame": 677,
    "highlight": true
  },
  {
    "text": "GELAP",
    "startFrame": 677,
    "endFrame": 694
  },
  {
    "text": "NAPASKU",
    "startFrame": 706,
    "endFrame": 728
  },
  {
    "text": "LANGSUNG",
    "startFrame": 728,
    "endFrame": 740
  },
  {
    "text": "TERCEKAT",
    "startFrame": 740,
    "endFrame": 769,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 769,
    "endFrame": 774
  },
  {
    "text": "SUDUT",
    "startFrame": 774,
    "endFrame": 782
  },
  {
    "text": "DAPUR",
    "startFrame": 782,
    "endFrame": 792,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 792,
    "endFrame": 797
  },
  {
    "text": "SEHARUSNYA",
    "startFrame": 797,
    "endFrame": 814
  },
  {
    "text": "KOSONG",
    "startFrame": 814,
    "endFrame": 824,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 824,
    "endFrame": 829
  },
  {
    "text": "TERKUNCI",
    "startFrame": 829,
    "endFrame": 843
  },
  {
    "text": "RAPAT",
    "startFrame": 843,
    "endFrame": 850
  },
  {
    "text": "ITU",
    "startFrame": 850,
    "endFrame": 872
  },
  {
    "text": "TAMPAK",
    "startFrame": 872,
    "endFrame": 883
  },
  {
    "text": "SOSOK",
    "startFrame": 883,
    "endFrame": 892,
    "highlight": true
  },
  {
    "text": "PEREMPUAN",
    "startFrame": 892,
    "endFrame": 904
  },
  {
    "text": "TUA",
    "startFrame": 904,
    "endFrame": 916
  },
  {
    "text": "BERJALAN",
    "startFrame": 916,
    "endFrame": 930
  },
  {
    "text": "PELAN",
    "startFrame": 930,
    "endFrame": 938
  },
  {
    "text": "MENUJU",
    "startFrame": 938,
    "endFrame": 949
  },
  {
    "text": "KULKAS",
    "startFrame": 949,
    "endFrame": 979,
    "highlight": true
  },
  {
    "text": "CARA",
    "startFrame": 979,
    "endFrame": 990
  },
  {
    "text": "JALANNYA",
    "startFrame": 990,
    "endFrame": 1000
  },
  {
    "text": "SEDIKIT",
    "startFrame": 1000,
    "endFrame": 1009
  },
  {
    "text": "PINCANG",
    "startFrame": 1009,
    "endFrame": 1021,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1021,
    "endFrame": 1026
  },
  {
    "text": "KAKI",
    "startFrame": 1026,
    "endFrame": 1033
  },
  {
    "text": "KANAN",
    "startFrame": 1033,
    "endFrame": 1055
  },
  {
    "text": "PAKAI",
    "startFrame": 1055,
    "endFrame": 1061
  },
  {
    "text": "KEBAYA",
    "startFrame": 1061,
    "endFrame": 1073,
    "highlight": true
  },
  {
    "text": "RUMAHAN",
    "startFrame": 1073,
    "endFrame": 1089
  },
  {
    "text": "DAN",
    "startFrame": 1089,
    "endFrame": 1095
  },
  {
    "text": "SANGGUL",
    "startFrame": 1095,
    "endFrame": 1107,
    "highlight": true
  },
  {
    "text": "RENDAH",
    "startFrame": 1107,
    "endFrame": 1138
  },
  {
    "text": "PERSIS",
    "startFrame": 1138,
    "endFrame": 1149
  },
  {
    "text": "SEKALI",
    "startFrame": 1149,
    "endFrame": 1159
  },
  {
    "text": "SEPERTI",
    "startFrame": 1159,
    "endFrame": 1167
  },
  {
    "text": "ALMARHUMAH",
    "startFrame": 1167,
    "endFrame": 1183,
    "highlight": true
  },
  {
    "text": "NENEK",
    "startFrame": 1183,
    "endFrame": 1195,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1195,
    "endFrame": 1199
  },
  {
    "text": "SUDAH",
    "startFrame": 1199,
    "endFrame": 1205
  },
  {
    "text": "MENINGGAL",
    "startFrame": 1205,
    "endFrame": 1218,
    "highlight": true
  },
  {
    "text": "SETAHUN",
    "startFrame": 1218,
    "endFrame": 1227
  },
  {
    "text": "LALU",
    "startFrame": 1227,
    "endFrame": 1245
  },
  {
    "text": "SOSOK",
    "startFrame": 1256,
    "endFrame": 1271,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1271,
    "endFrame": 1278
  },
  {
    "text": "MEMBUKA",
    "startFrame": 1278,
    "endFrame": 1287
  },
  {
    "text": "PINTU",
    "startFrame": 1287,
    "endFrame": 1294
  },
  {
    "text": "KULKAS",
    "startFrame": 1294,
    "endFrame": 1323,
    "highlight": true
  },
  {
    "text": "BERDIRI",
    "startFrame": 1323,
    "endFrame": 1336
  },
  {
    "text": "DIAM",
    "startFrame": 1336,
    "endFrame": 1344
  },
  {
    "text": "BEBERAPA",
    "startFrame": 1344,
    "endFrame": 1355
  },
  {
    "text": "DETIK",
    "startFrame": 1355,
    "endFrame": 1368
  },
  {
    "text": "SEPERTI",
    "startFrame": 1368,
    "endFrame": 1378
  },
  {
    "text": "SEDANG",
    "startFrame": 1378,
    "endFrame": 1386
  },
  {
    "text": "MENCARI",
    "startFrame": 1386,
    "endFrame": 1395
  },
  {
    "text": "AIR",
    "startFrame": 1395,
    "endFrame": 1401
  },
  {
    "text": "DINGIN",
    "startFrame": 1401,
    "endFrame": 1427
  },
  {
    "text": "LALU",
    "startFrame": 1427,
    "endFrame": 1442
  },
  {
    "text": "MENUTUPNYA",
    "startFrame": 1442,
    "endFrame": 1456
  },
  {
    "text": "PELAN",
    "startFrame": 1456,
    "endFrame": 1471
  },
  {
    "text": "TANGANKU",
    "startFrame": 1484,
    "endFrame": 1499
  },
  {
    "text": "GEMETAR",
    "startFrame": 1499,
    "endFrame": 1511,
    "highlight": true
  },
  {
    "text": "HEBAT",
    "startFrame": 1511,
    "endFrame": 1528
  },
  {
    "text": "AKU",
    "startFrame": 1541,
    "endFrame": 1547
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1547,
    "endFrame": 1557
  },
  {
    "text": "MENELEPON",
    "startFrame": 1557,
    "endFrame": 1571
  },
  {
    "text": "SATPAM",
    "startFrame": 1571,
    "endFrame": 1581,
    "highlight": true
  },
  {
    "text": "KOMPLEKS",
    "startFrame": 1581,
    "endFrame": 1598
  },
  {
    "text": "UNTUK",
    "startFrame": 1598,
    "endFrame": 1605
  },
  {
    "text": "MENGECEK",
    "startFrame": 1605,
    "endFrame": 1618
  },
  {
    "text": "RUMAH",
    "startFrame": 1618,
    "endFrame": 1626
  },
  {
    "text": "SEKARANG",
    "startFrame": 1626,
    "endFrame": 1635
  },
  {
    "text": "JUGA",
    "startFrame": 1635,
    "endFrame": 1664
  },
  {
    "text": "LIMA",
    "startFrame": 1664,
    "endFrame": 1670
  },
  {
    "text": "MENIT",
    "startFrame": 1670,
    "endFrame": 1676
  },
  {
    "text": "KEMUDIAN",
    "startFrame": 1676,
    "endFrame": 1693
  },
  {
    "text": "SATPAM",
    "startFrame": 1693,
    "endFrame": 1706,
    "highlight": true
  },
  {
    "text": "MELAPOR",
    "startFrame": 1706,
    "endFrame": 1733
  },
  {
    "text": "PAGAR",
    "startFrame": 1733,
    "endFrame": 1746
  },
  {
    "text": "DAN",
    "startFrame": 1746,
    "endFrame": 1750
  },
  {
    "text": "SEMUA",
    "startFrame": 1750,
    "endFrame": 1759
  },
  {
    "text": "PINTU",
    "startFrame": 1759,
    "endFrame": 1773
  },
  {
    "text": "MASIH",
    "startFrame": 1773,
    "endFrame": 1778
  },
  {
    "text": "DIGEMBOK",
    "startFrame": 1778,
    "endFrame": 1790,
    "highlight": true
  },
  {
    "text": "RAPAT",
    "startFrame": 1790,
    "endFrame": 1801
  },
  {
    "text": "DARI",
    "startFrame": 1801,
    "endFrame": 1807
  },
  {
    "text": "LUAR",
    "startFrame": 1807,
    "endFrame": 1829,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 1829,
    "endFrame": 1833
  },
  {
    "text": "ADA",
    "startFrame": 1833,
    "endFrame": 1839
  },
  {
    "text": "SIAPA",
    "startFrame": 1839,
    "endFrame": 1850
  },
  {
    "text": "PUN",
    "startFrame": 1850,
    "endFrame": 1855
  },
  {
    "text": "DI",
    "startFrame": 1855,
    "endFrame": 1857
  },
  {
    "text": "DALAM",
    "startFrame": 1857,
    "endFrame": 1864
  },
  {
    "text": "RUMAH",
    "startFrame": 1864,
    "endFrame": 1879
  },
  {
    "text": "AKU",
    "startFrame": 1894,
    "endFrame": 1906
  },
  {
    "text": "KEMBALI",
    "startFrame": 1906,
    "endFrame": 1915
  },
  {
    "text": "MENATAP",
    "startFrame": 1915,
    "endFrame": 1925
  },
  {
    "text": "LAYAR",
    "startFrame": 1925,
    "endFrame": 1932
  },
  {
    "text": "HP",
    "startFrame": 1932,
    "endFrame": 1944
  },
  {
    "text": "DENGAN",
    "startFrame": 1944,
    "endFrame": 1953
  },
  {
    "text": "JANTUNG",
    "startFrame": 1953,
    "endFrame": 1965
  },
  {
    "text": "BERDEBAR",
    "startFrame": 1965,
    "endFrame": 1980
  },
  {
    "text": "TIBA-TIBA",
    "startFrame": 1995,
    "endFrame": 2031,
    "highlight": true
  },
  {
    "text": "SOSOK",
    "startFrame": 2031,
    "endFrame": 2043,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2043,
    "endFrame": 2047
  },
  {
    "text": "SUDAH",
    "startFrame": 2047,
    "endFrame": 2054
  },
  {
    "text": "TIDAK",
    "startFrame": 2054,
    "endFrame": 2061
  },
  {
    "text": "LAGI",
    "startFrame": 2061,
    "endFrame": 2068
  },
  {
    "text": "DI",
    "startFrame": 2068,
    "endFrame": 2071
  },
  {
    "text": "DEPAN",
    "startFrame": 2071,
    "endFrame": 2078
  },
  {
    "text": "KULKAS",
    "startFrame": 2078,
    "endFrame": 2105,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 2105,
    "endFrame": 2111
  },
  {
    "text": "BERDIRI",
    "startFrame": 2111,
    "endFrame": 2122
  },
  {
    "text": "TEPAT",
    "startFrame": 2122,
    "endFrame": 2136
  },
  {
    "text": "DI",
    "startFrame": 2136,
    "endFrame": 2139
  },
  {
    "text": "BAWAH",
    "startFrame": 2139,
    "endFrame": 2145
  },
  {
    "text": "SUDUT",
    "startFrame": 2145,
    "endFrame": 2152
  },
  {
    "text": "KAMERA",
    "startFrame": 2152,
    "endFrame": 2179,
    "highlight": true
  },
  {
    "text": "PERLAHAN",
    "startFrame": 2179,
    "endFrame": 2189
  },
  {
    "text": "MENDONGAK",
    "startFrame": 2189,
    "endFrame": 2217,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 2217,
    "endFrame": 2226
  },
  {
    "text": "MENATAP",
    "startFrame": 2226,
    "endFrame": 2236
  },
  {
    "text": "LURUS",
    "startFrame": 2236,
    "endFrame": 2248
  },
  {
    "text": "KE",
    "startFrame": 2248,
    "endFrame": 2251
  },
  {
    "text": "LENSA",
    "startFrame": 2251,
    "endFrame": 2266,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 2266,
    "endFrame": 2278
  },
  {
    "text": "TERSENYUM",
    "startFrame": 2278,
    "endFrame": 2289,
    "highlight": true
  },
  {
    "text": "TIPIS",
    "startFrame": 2289,
    "endFrame": 2310
  },
  {
    "text": "LOH",
    "startFrame": 2323,
    "endFrame": 2352
  },
  {
    "text": "RAKA",
    "startFrame": 2352,
    "endFrame": 2366,
    "highlight": true
  },
  {
    "text": "BELUM",
    "startFrame": 2366,
    "endFrame": 2374
  },
  {
    "text": "TIDUR",
    "startFrame": 2374,
    "endFrame": 2397,
    "highlight": true
  },
  {
    "text": "SEKETIKA",
    "startFrame": 2415,
    "endFrame": 2433
  },
  {
    "text": "LAYAR",
    "startFrame": 2433,
    "endFrame": 2441
  },
  {
    "text": "HP-KU",
    "startFrame": 2441,
    "endFrame": 2457
  },
  {
    "text": "BERDESIS",
    "startFrame": 2457,
    "endFrame": 2475,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2475,
    "endFrame": 2481
  },
  {
    "text": "MUNCUL",
    "startFrame": 2481,
    "endFrame": 2491
  },
  {
    "text": "TULISAN",
    "startFrame": 2491,
    "endFrame": 2517
  },
  {
    "text": "KONEKSI",
    "startFrame": 2517,
    "endFrame": 2534,
    "highlight": true
  },
  {
    "text": "TERPUTUS",
    "startFrame": 2534,
    "endFrame": 2553,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 2570,
    "endFrame": 2578
  },
  {
    "text": "PAGI",
    "startFrame": 2578,
    "endFrame": 2584
  },
  {
    "text": "MENJELANG",
    "startFrame": 2584,
    "endFrame": 2610
  },
  {
    "text": "AKU",
    "startFrame": 2610,
    "endFrame": 2616
  },
  {
    "text": "TIDAK",
    "startFrame": 2616,
    "endFrame": 2623
  },
  {
    "text": "BERANI",
    "startFrame": 2623,
    "endFrame": 2631
  },
  {
    "text": "LAGI",
    "startFrame": 2631,
    "endFrame": 2638
  },
  {
    "text": "MEMBUKA",
    "startFrame": 2638,
    "endFrame": 2650
  },
  {
    "text": "APLIKASI",
    "startFrame": 2650,
    "endFrame": 2663
  },
  {
    "text": "CCTV",
    "startFrame": 2663,
    "endFrame": 2678,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2678,
    "endFrame": 2703
  },
  {
    "text": "KARENA",
    "startFrame": 2703,
    "endFrame": 2718
  },
  {
    "text": "KAMERA",
    "startFrame": 2718,
    "endFrame": 2728,
    "highlight": true
  },
  {
    "text": "DAPUR",
    "startFrame": 2728,
    "endFrame": 2737,
    "highlight": true
  },
  {
    "text": "KAMI",
    "startFrame": 2737,
    "endFrame": 2752
  },
  {
    "text": "SEBENARNYA",
    "startFrame": 2752,
    "endFrame": 2766
  },
  {
    "text": "TIDAK",
    "startFrame": 2766,
    "endFrame": 2773
  },
  {
    "text": "PERNAH",
    "startFrame": 2773,
    "endFrame": 2781
  },
  {
    "text": "PUNYA",
    "startFrame": 2781,
    "endFrame": 2787
  },
  {
    "text": "FITUR",
    "startFrame": 2787,
    "endFrame": 2796,
    "highlight": true
  },
  {
    "text": "SUARA",
    "startFrame": 2796,
    "endFrame": 2815,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 6,
    "endFrame": 23,
    "tokens": [
      {
        "text": "Jam",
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
    "startFrame": 23,
    "endFrame": 44,
    "tokens": [
      {
        "text": "lewat",
        "highlight": false
      },
      {
        "text": "empat",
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
    "startFrame": 44,
    "endFrame": 73,
    "tokens": [
      {
        "text": "dini",
        "highlight": true
      },
      {
        "text": "hari,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 73,
    "endFrame": 95,
    "tokens": [
      {
        "text": "saat",
        "highlight": false
      },
      {
        "text": "aku",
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
    "startFrame": 95,
    "endFrame": 125,
    "tokens": [
      {
        "text": "keluarga",
        "highlight": false
      },
      {
        "text": "sedang",
        "highlight": false
      },
      {
        "text": "menginap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 125,
    "endFrame": 136,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "hotel",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 136,
    "endFrame": 168,
    "tokens": [
      {
        "text": "luar",
        "highlight": true
      },
      {
        "text": "kota,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 168,
    "endFrame": 235,
    "tokens": [
      {
        "text": "HP-ku",
        "highlight": false
      },
      {
        "text": "tiba-tiba",
        "highlight": true
      },
      {
        "text": "bergetar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 235,
    "endFrame": 261,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "layar",
        "highlight": false
      },
      {
        "text": "muncul",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 261,
    "endFrame": 294,
    "tokens": [
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "notifikasi",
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
    "startFrame": 294,
    "endFrame": 345,
    "tokens": [
      {
        "text": "aplikasi",
        "highlight": false
      },
      {
        "text": "CCTV",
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
    "startFrame": 354,
    "endFrame": 387,
    "tokens": [
      {
        "text": "Gerakan",
        "highlight": true
      },
      {
        "text": "terdeteksi",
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
    "startFrame": 387,
    "endFrame": 425,
    "tokens": [
      {
        "text": "kamera",
        "highlight": true
      },
      {
        "text": "dapur.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 430,
    "endFrame": 467,
    "tokens": [
      {
        "text": "Awalnya",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "kira",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 467,
    "endFrame": 493,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "kucing",
        "highlight": false
      },
      {
        "text": "liar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 493,
    "endFrame": 534,
    "tokens": [
      {
        "text": "masuk",
        "highlight": false
      },
      {
        "text": "lewat",
        "highlight": false
      },
      {
        "text": "ventilasi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 534,
    "endFrame": 576,
    "tokens": [
      {
        "text": "atau",
        "highlight": false
      },
      {
        "text": "mungkin",
        "highlight": false
      },
      {
        "text": "maling.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 576,
    "endFrame": 601,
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
        "text": "buka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 601,
    "endFrame": 629,
    "tokens": [
      {
        "text": "siaran",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "kamera",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 629,
    "endFrame": 662,
    "tokens": [
      {
        "text": "dapur",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "warnanya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 662,
    "endFrame": 700,
    "tokens": [
      {
        "text": "kehijauan",
        "highlight": true
      },
      {
        "text": "gelap.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 706,
    "endFrame": 769,
    "tokens": [
      {
        "text": "Napasku",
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
    "startFrame": 769,
    "endFrame": 792,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "sudut",
        "highlight": false
      },
      {
        "text": "dapur",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 792,
    "endFrame": 824,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "seharusnya",
        "highlight": false
      },
      {
        "text": "kosong",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 824,
    "endFrame": 843,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "terkunci",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 843,
    "endFrame": 872,
    "tokens": [
      {
        "text": "rapat",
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
    "endFrame": 904,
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
        "text": "perempuan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 904,
    "endFrame": 938,
    "tokens": [
      {
        "text": "tua",
        "highlight": false
      },
      {
        "text": "berjalan",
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
    "startFrame": 938,
    "endFrame": 979,
    "tokens": [
      {
        "text": "menuju",
        "highlight": false
      },
      {
        "text": "kulkas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 979,
    "endFrame": 1000,
    "tokens": [
      {
        "text": "Cara",
        "highlight": false
      },
      {
        "text": "jalannya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1000,
    "endFrame": 1026,
    "tokens": [
      {
        "text": "sedikit",
        "highlight": false
      },
      {
        "text": "pincang",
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
    "startFrame": 1026,
    "endFrame": 1055,
    "tokens": [
      {
        "text": "kaki",
        "highlight": false
      },
      {
        "text": "kanan,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1055,
    "endFrame": 1089,
    "tokens": [
      {
        "text": "pakai",
        "highlight": false
      },
      {
        "text": "kebaya",
        "highlight": true
      },
      {
        "text": "rumahan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1089,
    "endFrame": 1138,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "sanggul",
        "highlight": true
      },
      {
        "text": "rendah...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1138,
    "endFrame": 1167,
    "tokens": [
      {
        "text": "persis",
        "highlight": false
      },
      {
        "text": "sekali",
        "highlight": false
      },
      {
        "text": "seperti",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1167,
    "endFrame": 1199,
    "tokens": [
      {
        "text": "almarhumah",
        "highlight": true
      },
      {
        "text": "Nenek",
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
    "startFrame": 1199,
    "endFrame": 1218,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "meninggal",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1218,
    "endFrame": 1251,
    "tokens": [
      {
        "text": "setahun",
        "highlight": false
      },
      {
        "text": "lalu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1256,
    "endFrame": 1287,
    "tokens": [
      {
        "text": "Sosok",
        "highlight": true
      },
      {
        "text": "itu",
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
    "startFrame": 1287,
    "endFrame": 1323,
    "tokens": [
      {
        "text": "pintu",
        "highlight": false
      },
      {
        "text": "kulkas,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1323,
    "endFrame": 1355,
    "tokens": [
      {
        "text": "berdiri",
        "highlight": false
      },
      {
        "text": "diam",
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
    "startFrame": 1355,
    "endFrame": 1386,
    "tokens": [
      {
        "text": "detik",
        "highlight": false
      },
      {
        "text": "seperti",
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
    "startFrame": 1386,
    "endFrame": 1427,
    "tokens": [
      {
        "text": "mencari",
        "highlight": false
      },
      {
        "text": "air",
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
    "startFrame": 1427,
    "endFrame": 1477,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "menutupnya",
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
    "startFrame": 1484,
    "endFrame": 1534,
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
        "text": "hebat.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1541,
    "endFrame": 1571,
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
        "text": "menelepon",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1571,
    "endFrame": 1605,
    "tokens": [
      {
        "text": "satpam",
        "highlight": true
      },
      {
        "text": "kompleks",
        "highlight": false
      },
      {
        "text": "untuk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1605,
    "endFrame": 1626,
    "tokens": [
      {
        "text": "mengecek",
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
    "startFrame": 1626,
    "endFrame": 1664,
    "tokens": [
      {
        "text": "sekarang",
        "highlight": false
      },
      {
        "text": "juga.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1664,
    "endFrame": 1693,
    "tokens": [
      {
        "text": "Lima",
        "highlight": false
      },
      {
        "text": "menit",
        "highlight": false
      },
      {
        "text": "kemudian",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1693,
    "endFrame": 1733,
    "tokens": [
      {
        "text": "satpam",
        "highlight": true
      },
      {
        "text": "melapor",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1733,
    "endFrame": 1759,
    "tokens": [
      {
        "text": "pagar",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "semua",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1759,
    "endFrame": 1790,
    "tokens": [
      {
        "text": "pintu",
        "highlight": false
      },
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "digembok",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1790,
    "endFrame": 1829,
    "tokens": [
      {
        "text": "rapat",
        "highlight": false
      },
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "luar,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1829,
    "endFrame": 1839,
    "tokens": [
      {
        "text": "tidak",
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
    "startFrame": 1839,
    "endFrame": 1857,
    "tokens": [
      {
        "text": "siapa",
        "highlight": false
      },
      {
        "text": "pun",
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
    "startFrame": 1857,
    "endFrame": 1885,
    "tokens": [
      {
        "text": "dalam",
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
    "startFrame": 1894,
    "endFrame": 1925,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "kembali",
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
    "startFrame": 1925,
    "endFrame": 1953,
    "tokens": [
      {
        "text": "layar",
        "highlight": false
      },
      {
        "text": "HP",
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
    "startFrame": 1953,
    "endFrame": 1986,
    "tokens": [
      {
        "text": "jantung",
        "highlight": false
      },
      {
        "text": "berdebar.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1995,
    "endFrame": 2031,
    "tokens": [
      {
        "text": "Tiba-tiba...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2031,
    "endFrame": 2054,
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
        "text": "sudah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2054,
    "endFrame": 2071,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "lagi",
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
    "startFrame": 2071,
    "endFrame": 2105,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "kulkas.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2105,
    "endFrame": 2122,
    "tokens": [
      {
        "text": "Dia",
        "highlight": false
      },
      {
        "text": "berdiri",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2122,
    "endFrame": 2145,
    "tokens": [
      {
        "text": "tepat",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "bawah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2145,
    "endFrame": 2179,
    "tokens": [
      {
        "text": "sudut",
        "highlight": false
      },
      {
        "text": "kamera...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2179,
    "endFrame": 2217,
    "tokens": [
      {
        "text": "perlahan",
        "highlight": false
      },
      {
        "text": "mendongak,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2217,
    "endFrame": 2248,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "menatap",
        "highlight": false
      },
      {
        "text": "lurus",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2248,
    "endFrame": 2278,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "lensa",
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
    "startFrame": 2278,
    "endFrame": 2316,
    "tokens": [
      {
        "text": "tersenyum",
        "highlight": true
      },
      {
        "text": "tipis.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2323,
    "endFrame": 2352,
    "tokens": [
      {
        "text": "Loh...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2352,
    "endFrame": 2403,
    "tokens": [
      {
        "text": "Raka",
        "highlight": true
      },
      {
        "text": "belum",
        "highlight": false
      },
      {
        "text": "tidur?",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2415,
    "endFrame": 2441,
    "tokens": [
      {
        "text": "Seketika",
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
    "startFrame": 2441,
    "endFrame": 2481,
    "tokens": [
      {
        "text": "HP-ku",
        "highlight": false
      },
      {
        "text": "berdesis",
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
    "startFrame": 2481,
    "endFrame": 2517,
    "tokens": [
      {
        "text": "muncul",
        "highlight": false
      },
      {
        "text": "tulisan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2517,
    "endFrame": 2559,
    "tokens": [
      {
        "text": "Koneksi",
        "highlight": true
      },
      {
        "text": "Terputus.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2570,
    "endFrame": 2610,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "pagi",
        "highlight": false
      },
      {
        "text": "menjelang,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2610,
    "endFrame": 2631,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "berani",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2631,
    "endFrame": 2663,
    "tokens": [
      {
        "text": "lagi",
        "highlight": false
      },
      {
        "text": "membuka",
        "highlight": false
      },
      {
        "text": "aplikasi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2663,
    "endFrame": 2703,
    "tokens": [
      {
        "text": "CCTV",
        "highlight": true
      },
      {
        "text": "itu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2703,
    "endFrame": 2737,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "kamera",
        "highlight": true
      },
      {
        "text": "dapur",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2737,
    "endFrame": 2773,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "sebenarnya",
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
    "startFrame": 2773,
    "endFrame": 2787,
    "tokens": [
      {
        "text": "pernah",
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
    "startFrame": 2787,
    "endFrame": 2829,
    "tokens": [
      {
        "text": "fitur",
        "highlight": true
      },
      {
        "text": "suara.",
        "highlight": true
      }
    ]
  }
],
};
