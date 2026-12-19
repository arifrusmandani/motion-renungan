import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 17 (Horor Sinematik V4 Dynamic Motion): "OJEK ONLINE JAM 3 PAGI" (F2)
 * - 5 Set 3D Horor: Layar HP Ojol Macro -> Gerbang Pemakaman Berkabut -> Jalan Malam Sepi -> Spion Kosong -> Lobi IGD + Bunga Kamboja
 */
export const EPISODE_OJOL_JAM_3_PAGI: EpisodeConfig = {
  id: 'OjolJam3Pagi',
  title: {
    line1: 'OJOL JAM 3 PAGI',
    line2: 'Order dari Gerbang Kuburan',
  },
  coverThumbnail: {
    src: 'assets/covers/ep017-bg.png',
    badge: 'EP 17 • HOROR',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/ojol-jam-3-pagi/vo.mp3',
  bgmSrc: 'assets/ojol-jam-3-pagi/bgm.mp3',
  bgmVolume: 0.14,
  // Signature Horror Silence Drop mulai saat driver melihat notifikasi pembatalan 2019 hingga stinger kelopak kamboja
  bgmSilenceRange: [2183, 2856],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..224): Macro layar HP di stang motor jam 03:07 — ORDER MASUK ===
    {
      id: 's01-hp-order-masuk-jam-3-pagi',
      durationInFrames: 224,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPOjolMacroV4',
        lighting: 'horrorFog',
        ep17PhoneScreenMode: 'orderIncoming',
        camFrom: [0.04, 0.14, 1.78],
        camTo: [0.0, 0.09, 1.5],
        camArcX: -0.02,
        lookFrom: [0.0, 0.06, 0.0],
        lookTo: [0.0, 0.06, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 2 (Global 224..417): Motor ojol berhenti di depan gerbang pemakaman berkabut ===
    {
      id: 's02-gerbang-pemakaman-berkabut',
      durationInFrames: 193,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPemakamanMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep17GateSlightlyOpen: true,
        camFrom: [-1.05, 1.62, 3.18],
        camTo: [-0.62, 1.48, 2.55],
        camArcX: 0.08,
        lookFrom: [0.0, 1.24, -0.65],
        lookTo: [0.05, 1.18, -0.55],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'driver-ojol-tunggu-gerbang',
            role: 'driverOjol',
            position: [0.335, 0, 0.583],
            rotationY: -0.38,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'thoughtful',
            headYaw: 0.2,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 3 (Global 417..748): Perempuan pucat keluar dari gerbang besi & berbisik ke IGD ===
    {
      id: 's03-penumpang-pucat-mendekat-berbisik',
      durationInFrames: 331,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPemakamanMalamV4',
        lighting: 'v4RainyRoadHeadlight',
        ep17GateSlightlyOpen: true,
        camFrom: [-0.62, 1.42, 2.75],
        camTo: [-0.28, 1.32, 2.38],
        camArcY: 0.03,
        lookFrom: [-0.04, 1.06, -0.35],
        lookTo: [0.04, 1.04, 0.35],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'driver-ojol-kaget-gerbang',
            role: 'driverOjol',
            position: [0.335, 0, 0.583],
            rotationY: -0.38,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 170, mood: 'surprised' },
            headYaw: 0.48,
            blinkOffset: 30,
          },
          {
            id: 'penumpang-pucat-keluar-kuburan',
            role: 'penumpangPucat',
            walkFrom: [-0.25, 0, -1.65],
            position: [-0.24, 0, 0.42],
            walkRotationYFrom: 0.08,
            rotationY: 0.45,
            scale: 0.96,
            posture: 'stand',
            action: 'walk',
            walkFrames: [12, 195],
            speakingWindows: [[224, 323]],
            mood: 'neutral',
            headPitch: 0.2,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 4 (Global 748..993): Jalan sepi malam, penumpang diam kaku & punggung sedingin es ===
    {
      id: 's04-jalan-sepi-punggung-dingin',
      durationInFrames: 245,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanSepiMalamOjolV4',
        lighting: 'v4RainyRoadHeadlight',
        ep17RoadSpeed: 1.0,
        ep17ShowDistantER: false,
        camFrom: [1.68, 1.24, 1.32],
        camTo: [1.46, 1.18, 0.88],
        camArcY: 0.03,
        lookFrom: [0.0, 0.96, -0.18],
        lookTo: [0.0, 0.98, -0.2],
        fov: 43,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'driver-ojol-melaju-1',
            role: 'driverOjol',
            position: [0, 0, -0.04],
            rotationY: 0,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'thoughtful',
            blinkOffset: 24,
          },
          {
            id: 'penumpang-pucat-duduk-kaku',
            role: 'penumpangPucat',
            position: [0, 0, -0.38],
            rotationY: 0,
            scale: 0.96,
            posture: 'rideMoped',
            action: 'rideMopedPassenger',
            mood: 'neutral',
            headPitch: 0.22,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 5 (Global 993..1188): Bau melati & kamboja menyengat di depan deretan ruko tutup ===
    {
      id: 's05-bau-melati-ruko-tutup',
      durationInFrames: 195,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanSepiMalamOjolV4',
        lighting: 'v4RainyRoadHeadlight',
        ep17RoadSpeed: 1.08,
        ep17ShowDistantER: false,
        camFrom: [-1.22, 1.28, 1.48],
        camTo: [-0.88, 1.22, 1.1],
        camArcX: -0.05,
        lookFrom: [0.0, 1.08, -0.12],
        lookTo: [0.0, 1.08, -0.15],
        fov: 40,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'driver-ojol-gelisah-melati',
            role: 'driverOjol',
            position: [0, 0, -0.04],
            rotationY: 0,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'surprised',
            headYaw: 0.14,
            blinkOffset: 14,
          },
          {
            id: 'penumpang-pucat-belakang-2',
            role: 'penumpangPucat',
            position: [0, 0, -0.38],
            rotationY: 0,
            scale: 0.96,
            posture: 'rideMoped',
            action: 'rideMopedPassenger',
            mood: 'neutral',
            headPitch: 0.24,
            blinkOffset: 999,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1188..1470): SHOT IKONIK SPION HOROR — Di kaca spion jok belakang KOSONG! ===
    {
      id: 's06-spion-horor-jok-kosong',
      durationInFrames: 282,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'spionHororKosongV4',
        lighting: 'horrorFog',
        camFrom: [0.04, 0.12, 1.94],
        camTo: [-0.02, 0.09, 1.62],
        camArcY: 0.015,
        lookFrom: [0.0, 0.07, 0.0],
        lookTo: [-0.03, 0.06, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 7 (Global 1470..1675): Pelintir gas kencang sendirian menuju papan merah IGD ===
    {
      id: 's07-pelintir-gas-menuju-igd',
      durationInFrames: 205,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanSepiMalamOjolV4',
        lighting: 'v4RainyRoadHeadlight',
        ep17RoadSpeed: 1.85,
        ep17ShowDistantER: true,
        camFrom: [-0.94, 1.38, -1.72],
        camTo: [-0.74, 1.3, -1.36],
        camArcX: 0.04,
        lookFrom: [0.1, 1.36, 3.8],
        lookTo: [0.16, 1.52, 4.8],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'driver-ojol-ngebut-sendirian',
            role: 'driverOjol',
            position: [0, 0, -0.04],
            rotationY: 0,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'surprised',
            headPitch: 0.12,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1675..1908): Berhenti di lobi IGD, menoleh pelan — jok belakang kosong! ===
    {
      id: 's08-lobi-igd-menoleh-jok-kosong',
      durationInFrames: 233,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lobiIGDRumahSakitV4',
        lighting: 'cozyNight',
        ep17ShowKambojaPetals: false,
        camFrom: [-1.72, 1.44, 2.22],
        camTo: [-1.42, 1.34, 1.86],
        camArcX: 0.06,
        lookFrom: [-0.22, 1.04, 0.08],
        lookTo: [-0.26, 0.98, 0.04],
        fov: 45,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'driver-ojol-noleh-jok-kosong',
            role: 'driverOjol',
            position: [-0.205, 0, 0.249],
            rotationY: 0.68,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedLookBack',
            actionFrames: [42, 138],
            wearHelmet: true,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 120, mood: 'surprised' },
            headYaw: -0.78,
            blinkOffset: 26,
          },
        ],
      },
    },

    // === SHOT 9 (Global 1908..2183): Satpam IGD menghampiri bingung — "Mas cuma naik sendirian" ===
    {
      id: 's09-satpam-igd-bertanya-bingung',
      durationInFrames: 275,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lobiIGDRumahSakitV4',
        lighting: 'cozyNight',
        ep17ShowKambojaPetals: false,
        camFrom: [-0.88, 1.38, 2.18],
        camTo: [-0.54, 1.32, 1.76],
        camArcY: 0.03,
        lookFrom: [0.16, 1.12, -0.18],
        lookTo: [0.18, 1.1, -0.14],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'driver-ojol-pucat-dengar-satpam',
            role: 'driverOjol',
            position: [-0.205, 0, 0.249],
            rotationY: 0.68,
            scale: 0.98,
            posture: 'rideMoped',
            action: 'rideMopedDriver',
            wearHelmet: true,
            mood: 'surprised',
            headYaw: -0.28,
            blinkOffset: 34,
          },
          {
            id: 'satpam-rs-menghampiri',
            role: 'satpamRS',
            walkFrom: [0.68, 0, -1.42],
            position: [0.46, 0, -0.22],
            walkRotationYFrom: -0.35,
            rotationY: -0.62,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 96],
            speakingWindows: [[123, 267]],
            mood: 'thoughtful',
            headPitch: 0.04,
            blinkOffset: 44,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2183..2396): Tangan gemetar lihat layar HP — notifikasi merah muncul ===
    {
      id: 's10-hp-notifikasi-merah-muncul',
      durationInFrames: 213,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPOjolMacroV4',
        lighting: 'horrorFog',
        ep17PhoneScreenMode: 'orderCancelled2019',
        ep17AlertRevealFrame: 60,
        camFrom: [0.0, 0.16, 1.62],
        camTo: [0.0, 0.11, 1.36],
        camArcX: 0.02,
        lookFrom: [0.0, 0.08, 0.0],
        lookTo: [0.0, 0.08, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 11 (Global 2396..2594): TWIST — Akun dinonaktifkan permanen sejak 14 OKT 2019! ===
    {
      id: 's11-twist-akun-nonaktif-2019',
      durationInFrames: 198,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPOjolMacroV4',
        lighting: 'horrorFog',
        ep17PhoneScreenMode: 'orderCancelled2019',
        ep17AlertRevealFrame: 0,
        camFrom: [0.0, 0.09, 1.56],
        camTo: [0.0, 0.06, 1.36],
        camArcY: -0.01,
        lookFrom: [0.0, 0.06, 0.0],
        lookTo: [0.0, 0.04, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 12 (Global 2594..2838, dissolve 12f -> 256f): STINGER — 3 Kelopak Bunga Kamboja Berembun! ===
    {
      id: 's12-stinger-kelopak-kamboja-jok',
      durationInFrames: 256,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'lobiIGDRumahSakitV4',
        lighting: 'cozyNight',
        ep17ShowKambojaPetals: true,
        camFrom: [-1.14, 1.34, 0.92],
        camTo: [-0.82, 1.08, 0.6],
        camArcX: -0.03,
        lookFrom: [-0.36, 0.74, 0.04],
        lookTo: [-0.39, 0.66, 0.015],
        fov: 38,
        camEasing: 'inOutQuad',
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-order-ojol-masuk',
      src: 'assets/ojol-jam-3-pagi/sfx/ojol_order_ping.mp3',
      startFrame: 22,
      durationInFrames: 72,
      volume: 0.58,
    },
    {
      id: 'sfx-angin-kuburan-malam-1',
      src: 'assets/ojol-jam-3-pagi/sfx/cemetery_night_wind_crickets.mp3',
      startFrame: 224,
      durationInFrames: 420,
      volume: 0.44,
    },
    {
      id: 'sfx-angin-kuburan-malam-2',
      src: 'assets/ojol-jam-3-pagi/sfx/cemetery_night_wind_crickets.mp3',
      startFrame: 620,
      durationInFrames: 140,
      volume: 0.36,
    },
    {
      id: 'sfx-motor-melaju-malam-1',
      src: 'assets/ojol-jam-3-pagi/sfx/moped_night_ride_hum.mp3',
      startFrame: 748,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-motor-melaju-malam-2',
      src: 'assets/ojol-jam-3-pagi/sfx/moped_night_ride_hum.mp3',
      startFrame: 1168,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-motor-melaju-malam-3',
      src: 'assets/ojol-jam-3-pagi/sfx/moped_night_ride_hum.mp3',
      startFrame: 1580,
      durationInFrames: 110,
      volume: 0.44,
    },
    {
      id: 'sfx-rem-berhenti-igd',
      src: 'assets/ojol-jam-3-pagi/sfx/moped_brake_er_lobby.mp3',
      startFrame: 1675,
      durationInFrames: 82,
      volume: 0.54,
    },
    {
      id: 'sfx-suasana-igd-malam',
      src: 'assets/ojol-jam-3-pagi/sfx/er_night_ambience.mp3',
      startFrame: 1750,
      durationInFrames: 420,
      volume: 0.34,
    },
    {
      id: 'sfx-horror-sub-bass-2019',
      src: 'assets/ojol-jam-3-pagi/sfx/horror_sub_bass_sting.mp3',
      startFrame: 2394,
      durationInFrames: 96,
      volume: 0.66,
    },
  ],
  words: [
  {
    "text": "JAM",
    "startFrame": 4,
    "endFrame": 14
  },
  {
    "text": "TIGA",
    "startFrame": 14,
    "endFrame": 23,
    "highlight": true
  },
  {
    "text": "LEWAT",
    "startFrame": 23,
    "endFrame": 31
  },
  {
    "text": "TUJUH",
    "startFrame": 31,
    "endFrame": 36
  },
  {
    "text": "SUBUH",
    "startFrame": 36,
    "endFrame": 61,
    "highlight": true
  },
  {
    "text": "LAYAR",
    "startFrame": 61,
    "endFrame": 70
  },
  {
    "text": "HP-KU",
    "startFrame": 70,
    "endFrame": 85
  },
  {
    "text": "TIBA-TIBA",
    "startFrame": 85,
    "endFrame": 97
  },
  {
    "text": "BERBUNYI",
    "startFrame": 97,
    "endFrame": 125
  },
  {
    "text": "SATU",
    "startFrame": 125,
    "endFrame": 131
  },
  {
    "text": "ORDERAN",
    "startFrame": 131,
    "endFrame": 143,
    "highlight": true
  },
  {
    "text": "MASUK",
    "startFrame": 143,
    "endFrame": 164
  },
  {
    "text": "ONGKOSNYA",
    "startFrame": 164,
    "endFrame": 177
  },
  {
    "text": "LUMAYAN",
    "startFrame": 177,
    "endFrame": 192
  },
  {
    "text": "BUAT",
    "startFrame": 192,
    "endFrame": 198
  },
  {
    "text": "TUTUP",
    "startFrame": 198,
    "endFrame": 208
  },
  {
    "text": "TARGET",
    "startFrame": 208,
    "endFrame": 216
  },
  {
    "text": "BARU",
    "startFrame": 230,
    "endFrame": 238
  },
  {
    "text": "SADAR",
    "startFrame": 238,
    "endFrame": 251
  },
  {
    "text": "WAKTU",
    "startFrame": 251,
    "endFrame": 258
  },
  {
    "text": "SAMPAI",
    "startFrame": 258,
    "endFrame": 264
  },
  {
    "text": "TITIK",
    "startFrame": 264,
    "endFrame": 271
  },
  {
    "text": "JEMPUT",
    "startFrame": 271,
    "endFrame": 296
  },
  {
    "text": "TERNYATA",
    "startFrame": 296,
    "endFrame": 321
  },
  {
    "text": "PAS",
    "startFrame": 321,
    "endFrame": 327
  },
  {
    "text": "DI",
    "startFrame": 327,
    "endFrame": 330
  },
  {
    "text": "DEPAN",
    "startFrame": 330,
    "endFrame": 336
  },
  {
    "text": "GERBANG",
    "startFrame": 336,
    "endFrame": 346
  },
  {
    "text": "PEMAKAMAN",
    "startFrame": 346,
    "endFrame": 359,
    "highlight": true
  },
  {
    "text": "UMUM",
    "startFrame": 359,
    "endFrame": 371
  },
  {
    "text": "YANG",
    "startFrame": 371,
    "endFrame": 376
  },
  {
    "text": "GELAP",
    "startFrame": 376,
    "endFrame": 389
  },
  {
    "text": "DAN",
    "startFrame": 389,
    "endFrame": 393
  },
  {
    "text": "BERKABUT",
    "startFrame": 393,
    "endFrame": 408,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 425,
    "endFrame": 433
  },
  {
    "text": "BALIK",
    "startFrame": 433,
    "endFrame": 440
  },
  {
    "text": "PAGAR",
    "startFrame": 440,
    "endFrame": 449
  },
  {
    "text": "BESI",
    "startFrame": 449,
    "endFrame": 467
  },
  {
    "text": "SEORANG",
    "startFrame": 467,
    "endFrame": 478
  },
  {
    "text": "PEREMPUAN",
    "startFrame": 478,
    "endFrame": 491
  },
  {
    "text": "BERPAKAIAN",
    "startFrame": 491,
    "endFrame": 507
  },
  {
    "text": "PUCAT",
    "startFrame": 507,
    "endFrame": 520,
    "highlight": true
  },
  {
    "text": "BERJALAN",
    "startFrame": 520,
    "endFrame": 535
  },
  {
    "text": "PELAN",
    "startFrame": 535,
    "endFrame": 543
  },
  {
    "text": "MENDEKAT",
    "startFrame": 543,
    "endFrame": 571
  },
  {
    "text": "LALU",
    "startFrame": 571,
    "endFrame": 580
  },
  {
    "text": "BERBISIK",
    "startFrame": 580,
    "endFrame": 596
  },
  {
    "text": "TANPA",
    "startFrame": 596,
    "endFrame": 607
  },
  {
    "text": "MENATAPKU",
    "startFrame": 607,
    "endFrame": 630
  },
  {
    "text": "KE",
    "startFrame": 641,
    "endFrame": 647
  },
  {
    "text": "IGD",
    "startFrame": 647,
    "endFrame": 666,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 666,
    "endFrame": 673
  },
  {
    "text": "SAKIT",
    "startFrame": 673,
    "endFrame": 684
  },
  {
    "text": "YA",
    "startFrame": 684,
    "endFrame": 693
  },
  {
    "text": "MAS",
    "startFrame": 693,
    "endFrame": 710
  },
  {
    "text": "TOLONG",
    "startFrame": 710,
    "endFrame": 718
  },
  {
    "text": "AGAK",
    "startFrame": 718,
    "endFrame": 723
  },
  {
    "text": "CEPAT",
    "startFrame": 723,
    "endFrame": 740,
    "highlight": true
  },
  {
    "text": "SEPANJANG",
    "startFrame": 755,
    "endFrame": 772
  },
  {
    "text": "JALAN",
    "startFrame": 772,
    "endFrame": 781
  },
  {
    "text": "SEPI",
    "startFrame": 781,
    "endFrame": 790
  },
  {
    "text": "ITU",
    "startFrame": 790,
    "endFrame": 808
  },
  {
    "text": "DIA",
    "startFrame": 808,
    "endFrame": 812
  },
  {
    "text": "CUMA",
    "startFrame": 812,
    "endFrame": 821
  },
  {
    "text": "DIAM",
    "startFrame": 821,
    "endFrame": 832,
    "highlight": true
  },
  {
    "text": "SERIBU",
    "startFrame": 832,
    "endFrame": 844
  },
  {
    "text": "BAHASA",
    "startFrame": 844,
    "endFrame": 874
  },
  {
    "text": "ANEHNYA",
    "startFrame": 874,
    "endFrame": 907
  },
  {
    "text": "UDARA",
    "startFrame": 907,
    "endFrame": 917
  },
  {
    "text": "DI",
    "startFrame": 917,
    "endFrame": 920
  },
  {
    "text": "BELAKANG",
    "startFrame": 920,
    "endFrame": 929
  },
  {
    "text": "PUNGGUNGKU",
    "startFrame": 929,
    "endFrame": 950
  },
  {
    "text": "TERASA",
    "startFrame": 950,
    "endFrame": 961
  },
  {
    "text": "SEDINGIN",
    "startFrame": 961,
    "endFrame": 975,
    "highlight": true
  },
  {
    "text": "ES",
    "startFrame": 975,
    "endFrame": 986,
    "highlight": true
  },
  {
    "text": "BAU",
    "startFrame": 1000,
    "endFrame": 1010
  },
  {
    "text": "WANGI",
    "startFrame": 1010,
    "endFrame": 1015
  },
  {
    "text": "BUNGA",
    "startFrame": 1015,
    "endFrame": 1024
  },
  {
    "text": "MELATI",
    "startFrame": 1024,
    "endFrame": 1034,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1034,
    "endFrame": 1039
  },
  {
    "text": "KAMBOJA",
    "startFrame": 1039,
    "endFrame": 1060,
    "highlight": true
  },
  {
    "text": "MENDADAK",
    "startFrame": 1060,
    "endFrame": 1077
  },
  {
    "text": "MENYENGAT",
    "startFrame": 1077,
    "endFrame": 1087
  },
  {
    "text": "TAJAM",
    "startFrame": 1087,
    "endFrame": 1115
  },
  {
    "text": "PADAHAL",
    "startFrame": 1115,
    "endFrame": 1134
  },
  {
    "text": "KANAN",
    "startFrame": 1134,
    "endFrame": 1142
  },
  {
    "text": "KIRI",
    "startFrame": 1142,
    "endFrame": 1150
  },
  {
    "text": "CUMA",
    "startFrame": 1150,
    "endFrame": 1156
  },
  {
    "text": "RUKO",
    "startFrame": 1156,
    "endFrame": 1162
  },
  {
    "text": "TUTUP",
    "startFrame": 1162,
    "endFrame": 1182
  },
  {
    "text": "WAKTU",
    "startFrame": 1195,
    "endFrame": 1206
  },
  {
    "text": "AKU",
    "startFrame": 1206,
    "endFrame": 1212
  },
  {
    "text": "MELIRIK",
    "startFrame": 1212,
    "endFrame": 1221
  },
  {
    "text": "SPION",
    "startFrame": 1221,
    "endFrame": 1241,
    "highlight": true
  },
  {
    "text": "MAU",
    "startFrame": 1241,
    "endFrame": 1248
  },
  {
    "text": "TANYA",
    "startFrame": 1248,
    "endFrame": 1262
  },
  {
    "text": "TURUN",
    "startFrame": 1262,
    "endFrame": 1271
  },
  {
    "text": "DI",
    "startFrame": 1271,
    "endFrame": 1274
  },
  {
    "text": "PINTU",
    "startFrame": 1274,
    "endFrame": 1279
  },
  {
    "text": "MANA",
    "startFrame": 1279,
    "endFrame": 1311
  },
  {
    "text": "DARAHKU",
    "startFrame": 1311,
    "endFrame": 1326
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1326,
    "endFrame": 1343
  },
  {
    "text": "BERHENTI",
    "startFrame": 1343,
    "endFrame": 1351
  },
  {
    "text": "MENGALIR",
    "startFrame": 1351,
    "endFrame": 1364
  },
  {
    "text": "DI",
    "startFrame": 1379,
    "endFrame": 1384
  },
  {
    "text": "KACA",
    "startFrame": 1384,
    "endFrame": 1392
  },
  {
    "text": "SPION",
    "startFrame": 1392,
    "endFrame": 1418,
    "highlight": true
  },
  {
    "text": "JOK",
    "startFrame": 1418,
    "endFrame": 1424
  },
  {
    "text": "BELAKANGKU",
    "startFrame": 1424,
    "endFrame": 1438
  },
  {
    "text": "KOSONG",
    "startFrame": 1438,
    "endFrame": 1470,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1470,
    "endFrame": 1475
  },
  {
    "text": "NGGAK",
    "startFrame": 1475,
    "endFrame": 1480
  },
  {
    "text": "BERANI",
    "startFrame": 1480,
    "endFrame": 1491
  },
  {
    "text": "MENOLEH",
    "startFrame": 1491,
    "endFrame": 1516,
    "highlight": true
  },
  {
    "text": "GAS",
    "startFrame": 1516,
    "endFrame": 1529
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1529,
    "endFrame": 1538
  },
  {
    "text": "KUPELINTIR",
    "startFrame": 1538,
    "endFrame": 1551
  },
  {
    "text": "KENCANG",
    "startFrame": 1551,
    "endFrame": 1573
  },
  {
    "text": "SAMPAI",
    "startFrame": 1573,
    "endFrame": 1584
  },
  {
    "text": "AKHIRNYA",
    "startFrame": 1584,
    "endFrame": 1592
  },
  {
    "text": "MELIHAT",
    "startFrame": 1592,
    "endFrame": 1603
  },
  {
    "text": "PAPAN",
    "startFrame": 1603,
    "endFrame": 1609
  },
  {
    "text": "MERAH",
    "startFrame": 1609,
    "endFrame": 1620,
    "highlight": true
  },
  {
    "text": "IGD",
    "startFrame": 1620,
    "endFrame": 1641,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1641,
    "endFrame": 1643
  },
  {
    "text": "DEPAN",
    "startFrame": 1643,
    "endFrame": 1649
  },
  {
    "text": "MATA",
    "startFrame": 1649,
    "endFrame": 1675
  },
  {
    "text": "BEGITU",
    "startFrame": 1675,
    "endFrame": 1687
  },
  {
    "text": "MOTOR",
    "startFrame": 1687,
    "endFrame": 1694
  },
  {
    "text": "BERHENTI",
    "startFrame": 1694,
    "endFrame": 1704
  },
  {
    "text": "DI",
    "startFrame": 1704,
    "endFrame": 1709
  },
  {
    "text": "LOBI",
    "startFrame": 1709,
    "endFrame": 1715
  },
  {
    "text": "IGD",
    "startFrame": 1715,
    "endFrame": 1740,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1740,
    "endFrame": 1749
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 1749,
    "endFrame": 1769
  },
  {
    "text": "MEMBERANIKAN",
    "startFrame": 1769,
    "endFrame": 1785
  },
  {
    "text": "DIRI",
    "startFrame": 1785,
    "endFrame": 1791
  },
  {
    "text": "MENOLEH",
    "startFrame": 1791,
    "endFrame": 1799,
    "highlight": true
  },
  {
    "text": "KE",
    "startFrame": 1799,
    "endFrame": 1803
  },
  {
    "text": "BELAKANG",
    "startFrame": 1803,
    "endFrame": 1814
  },
  {
    "text": "BENAR",
    "startFrame": 1827,
    "endFrame": 1838
  },
  {
    "text": "SAJA",
    "startFrame": 1838,
    "endFrame": 1865
  },
  {
    "text": "TIDAK",
    "startFrame": 1865,
    "endFrame": 1869
  },
  {
    "text": "ADA",
    "startFrame": 1869,
    "endFrame": 1876
  },
  {
    "text": "SIAPA-SIAPA",
    "startFrame": 1876,
    "endFrame": 1902,
    "highlight": true
  },
  {
    "text": "SATPAM",
    "startFrame": 1914,
    "endFrame": 1922
  },
  {
    "text": "IGD",
    "startFrame": 1922,
    "endFrame": 1933,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1933,
    "endFrame": 1939
  },
  {
    "text": "BERJAGA",
    "startFrame": 1939,
    "endFrame": 1964
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1964,
    "endFrame": 1971
  },
  {
    "text": "MENGHAMPIRIKU",
    "startFrame": 1971,
    "endFrame": 1992
  },
  {
    "text": "DENGAN",
    "startFrame": 1992,
    "endFrame": 1997
  },
  {
    "text": "WAJAH",
    "startFrame": 1997,
    "endFrame": 2007
  },
  {
    "text": "BINGUNG",
    "startFrame": 2007,
    "endFrame": 2031
  },
  {
    "text": "MAS",
    "startFrame": 2031,
    "endFrame": 2038
  },
  {
    "text": "NGOMONG",
    "startFrame": 2038,
    "endFrame": 2045
  },
  {
    "text": "SAMA",
    "startFrame": 2045,
    "endFrame": 2052
  },
  {
    "text": "SIAPA",
    "startFrame": 2052,
    "endFrame": 2078
  },
  {
    "text": "DARI",
    "startFrame": 2078,
    "endFrame": 2086
  },
  {
    "text": "GERBANG",
    "startFrame": 2086,
    "endFrame": 2095
  },
  {
    "text": "DEPAN",
    "startFrame": 2095,
    "endFrame": 2102
  },
  {
    "text": "TADI",
    "startFrame": 2102,
    "endFrame": 2122
  },
  {
    "text": "MAS",
    "startFrame": 2122,
    "endFrame": 2130
  },
  {
    "text": "CUMA",
    "startFrame": 2130,
    "endFrame": 2135
  },
  {
    "text": "NAIK",
    "startFrame": 2135,
    "endFrame": 2142
  },
  {
    "text": "MOTOR",
    "startFrame": 2142,
    "endFrame": 2148
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2148,
    "endFrame": 2175,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 2190,
    "endFrame": 2200
  },
  {
    "text": "TANGAN",
    "startFrame": 2200,
    "endFrame": 2207
  },
  {
    "text": "GEMETAR",
    "startFrame": 2207,
    "endFrame": 2237,
    "highlight": true
  },
  {
    "text": "KULIHAT",
    "startFrame": 2237,
    "endFrame": 2247
  },
  {
    "text": "LAGI",
    "startFrame": 2247,
    "endFrame": 2256
  },
  {
    "text": "LAYAR",
    "startFrame": 2256,
    "endFrame": 2264
  },
  {
    "text": "HP",
    "startFrame": 2264,
    "endFrame": 2274
  },
  {
    "text": "DI",
    "startFrame": 2274,
    "endFrame": 2277
  },
  {
    "text": "STANG",
    "startFrame": 2277,
    "endFrame": 2284
  },
  {
    "text": "MOTORKU",
    "startFrame": 2284,
    "endFrame": 2313
  },
  {
    "text": "SEBUAH",
    "startFrame": 2313,
    "endFrame": 2323
  },
  {
    "text": "NOTIFIKASI",
    "startFrame": 2323,
    "endFrame": 2341
  },
  {
    "text": "MERAH",
    "startFrame": 2341,
    "endFrame": 2351,
    "highlight": true
  },
  {
    "text": "BARU",
    "startFrame": 2351,
    "endFrame": 2360
  },
  {
    "text": "SAJA",
    "startFrame": 2360,
    "endFrame": 2367
  },
  {
    "text": "MUNCUL",
    "startFrame": 2367,
    "endFrame": 2396
  },
  {
    "text": "PESANAN",
    "startFrame": 2396,
    "endFrame": 2412
  },
  {
    "text": "DIBATALKAN",
    "startFrame": 2412,
    "endFrame": 2444,
    "highlight": true
  },
  {
    "text": "AKUN",
    "startFrame": 2444,
    "endFrame": 2452
  },
  {
    "text": "PENGGUNA",
    "startFrame": 2452,
    "endFrame": 2464
  },
  {
    "text": "INI",
    "startFrame": 2464,
    "endFrame": 2469
  },
  {
    "text": "TELAH",
    "startFrame": 2469,
    "endFrame": 2476
  },
  {
    "text": "DINONAKTIFKAN",
    "startFrame": 2476,
    "endFrame": 2500,
    "highlight": true
  },
  {
    "text": "SECARA",
    "startFrame": 2500,
    "endFrame": 2510
  },
  {
    "text": "PERMANEN",
    "startFrame": 2510,
    "endFrame": 2526
  },
  {
    "text": "SEJAK",
    "startFrame": 2526,
    "endFrame": 2537
  },
  {
    "text": "TAHUN",
    "startFrame": 2537,
    "endFrame": 2547
  },
  {
    "text": "DUA",
    "startFrame": 2547,
    "endFrame": 2552,
    "highlight": true
  },
  {
    "text": "RIBU",
    "startFrame": 2552,
    "endFrame": 2558,
    "highlight": true
  },
  {
    "text": "SEMBILAN",
    "startFrame": 2558,
    "endFrame": 2567,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 2567,
    "endFrame": 2583,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2605,
    "endFrame": 2615
  },
  {
    "text": "DI",
    "startFrame": 2615,
    "endFrame": 2618
  },
  {
    "text": "ATAS",
    "startFrame": 2618,
    "endFrame": 2626
  },
  {
    "text": "JOK",
    "startFrame": 2626,
    "endFrame": 2633
  },
  {
    "text": "BELAKANG",
    "startFrame": 2633,
    "endFrame": 2642
  },
  {
    "text": "MOTORKU",
    "startFrame": 2642,
    "endFrame": 2654
  },
  {
    "text": "YANG",
    "startFrame": 2654,
    "endFrame": 2658
  },
  {
    "text": "KERING",
    "startFrame": 2658,
    "endFrame": 2691
  },
  {
    "text": "TERTINGGAL",
    "startFrame": 2691,
    "endFrame": 2706
  },
  {
    "text": "TIGA",
    "startFrame": 2706,
    "endFrame": 2713,
    "highlight": true
  },
  {
    "text": "KELOPAK",
    "startFrame": 2713,
    "endFrame": 2724,
    "highlight": true
  },
  {
    "text": "BUNGA",
    "startFrame": 2724,
    "endFrame": 2730
  },
  {
    "text": "KAMBOJA",
    "startFrame": 2730,
    "endFrame": 2749,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2749,
    "endFrame": 2755
  },
  {
    "text": "MASIH",
    "startFrame": 2755,
    "endFrame": 2768
  },
  {
    "text": "BASAH",
    "startFrame": 2768,
    "endFrame": 2776
  },
  {
    "text": "OLEH",
    "startFrame": 2776,
    "endFrame": 2783
  },
  {
    "text": "EMBUN",
    "startFrame": 2783,
    "endFrame": 2802,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 31,
    "tokens": [
      {
        "text": "Jam",
        "highlight": false
      },
      {
        "text": "tiga",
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
    "startFrame": 31,
    "endFrame": 61,
    "tokens": [
      {
        "text": "tujuh",
        "highlight": false
      },
      {
        "text": "subuh,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 61,
    "endFrame": 85,
    "tokens": [
      {
        "text": "layar",
        "highlight": false
      },
      {
        "text": "HP-ku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 85,
    "endFrame": 125,
    "tokens": [
      {
        "text": "tiba-tiba",
        "highlight": false
      },
      {
        "text": "berbunyi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 125,
    "endFrame": 164,
    "tokens": [
      {
        "text": "Satu",
        "highlight": false
      },
      {
        "text": "orderan",
        "highlight": true
      },
      {
        "text": "masuk,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 164,
    "endFrame": 198,
    "tokens": [
      {
        "text": "ongkosnya",
        "highlight": false
      },
      {
        "text": "lumayan",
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
    "startFrame": 198,
    "endFrame": 222,
    "tokens": [
      {
        "text": "tutup",
        "highlight": false
      },
      {
        "text": "target.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 230,
    "endFrame": 258,
    "tokens": [
      {
        "text": "Baru",
        "highlight": false
      },
      {
        "text": "sadar",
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
    "startFrame": 258,
    "endFrame": 296,
    "tokens": [
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "titik",
        "highlight": false
      },
      {
        "text": "jemput...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 296,
    "endFrame": 330,
    "tokens": [
      {
        "text": "ternyata",
        "highlight": false
      },
      {
        "text": "pas",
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
    "startFrame": 330,
    "endFrame": 359,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "gerbang",
        "highlight": false
      },
      {
        "text": "pemakaman",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 359,
    "endFrame": 389,
    "tokens": [
      {
        "text": "umum",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "gelap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 389,
    "endFrame": 414,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "berkabut.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 425,
    "endFrame": 467,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "balik",
        "highlight": false
      },
      {
        "text": "pagar",
        "highlight": false
      },
      {
        "text": "besi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 467,
    "endFrame": 491,
    "tokens": [
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "perempuan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 491,
    "endFrame": 535,
    "tokens": [
      {
        "text": "berpakaian",
        "highlight": false
      },
      {
        "text": "pucat",
        "highlight": true
      },
      {
        "text": "berjalan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 535,
    "endFrame": 571,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "mendekat,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 571,
    "endFrame": 596,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "berbisik",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 596,
    "endFrame": 636,
    "tokens": [
      {
        "text": "tanpa",
        "highlight": false
      },
      {
        "text": "menatapku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 641,
    "endFrame": 673,
    "tokens": [
      {
        "text": "Ke",
        "highlight": false
      },
      {
        "text": "IGD",
        "highlight": true
      },
      {
        "text": "rumah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 673,
    "endFrame": 710,
    "tokens": [
      {
        "text": "sakit",
        "highlight": false
      },
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Mas...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 710,
    "endFrame": 746,
    "tokens": [
      {
        "text": "tolong",
        "highlight": false
      },
      {
        "text": "agak",
        "highlight": false
      },
      {
        "text": "cepat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 755,
    "endFrame": 781,
    "tokens": [
      {
        "text": "Sepanjang",
        "highlight": false
      },
      {
        "text": "jalan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 781,
    "endFrame": 808,
    "tokens": [
      {
        "text": "sepi",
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
    "startFrame": 808,
    "endFrame": 832,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "cuma",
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
    "startFrame": 832,
    "endFrame": 874,
    "tokens": [
      {
        "text": "seribu",
        "highlight": false
      },
      {
        "text": "bahasa.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 874,
    "endFrame": 907,
    "tokens": [
      {
        "text": "Anehnya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 907,
    "endFrame": 920,
    "tokens": [
      {
        "text": "udara",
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
    "startFrame": 920,
    "endFrame": 961,
    "tokens": [
      {
        "text": "belakang",
        "highlight": false
      },
      {
        "text": "punggungku",
        "highlight": false
      },
      {
        "text": "terasa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 961,
    "endFrame": 992,
    "tokens": [
      {
        "text": "sedingin",
        "highlight": true
      },
      {
        "text": "es.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1000,
    "endFrame": 1024,
    "tokens": [
      {
        "text": "Bau",
        "highlight": false
      },
      {
        "text": "wangi",
        "highlight": false
      },
      {
        "text": "bunga",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1024,
    "endFrame": 1060,
    "tokens": [
      {
        "text": "melati",
        "highlight": true
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kamboja",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1060,
    "endFrame": 1115,
    "tokens": [
      {
        "text": "mendadak",
        "highlight": false
      },
      {
        "text": "menyengat",
        "highlight": false
      },
      {
        "text": "tajam,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1115,
    "endFrame": 1150,
    "tokens": [
      {
        "text": "padahal",
        "highlight": false
      },
      {
        "text": "kanan",
        "highlight": false
      },
      {
        "text": "kiri",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1150,
    "endFrame": 1188,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "ruko",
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
    "startFrame": 1195,
    "endFrame": 1221,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "melirik",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1221,
    "endFrame": 1262,
    "tokens": [
      {
        "text": "spion",
        "highlight": true
      },
      {
        "text": "mau",
        "highlight": false
      },
      {
        "text": "tanya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1262,
    "endFrame": 1274,
    "tokens": [
      {
        "text": "turun",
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
    "startFrame": 1274,
    "endFrame": 1311,
    "tokens": [
      {
        "text": "pintu",
        "highlight": false
      },
      {
        "text": "mana...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1311,
    "endFrame": 1343,
    "tokens": [
      {
        "text": "darahku",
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
    "startFrame": 1343,
    "endFrame": 1370,
    "tokens": [
      {
        "text": "berhenti",
        "highlight": false
      },
      {
        "text": "mengalir.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1379,
    "endFrame": 1418,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "kaca",
        "highlight": false
      },
      {
        "text": "spion...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1418,
    "endFrame": 1470,
    "tokens": [
      {
        "text": "jok",
        "highlight": false
      },
      {
        "text": "belakangku",
        "highlight": false
      },
      {
        "text": "kosong.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1470,
    "endFrame": 1480,
    "tokens": [
      {
        "text": "Aku",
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
    "startFrame": 1480,
    "endFrame": 1516,
    "tokens": [
      {
        "text": "berani",
        "highlight": false
      },
      {
        "text": "menoleh.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1516,
    "endFrame": 1551,
    "tokens": [
      {
        "text": "Gas",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "kupelintir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1551,
    "endFrame": 1592,
    "tokens": [
      {
        "text": "kencang",
        "highlight": false
      },
      {
        "text": "sampai",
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
    "startFrame": 1592,
    "endFrame": 1620,
    "tokens": [
      {
        "text": "melihat",
        "highlight": false
      },
      {
        "text": "papan",
        "highlight": false
      },
      {
        "text": "merah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1620,
    "endFrame": 1643,
    "tokens": [
      {
        "text": "IGD",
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
    "startFrame": 1643,
    "endFrame": 1675,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "mata.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1675,
    "endFrame": 1704,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "motor",
        "highlight": false
      },
      {
        "text": "berhenti",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1704,
    "endFrame": 1740,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "lobi",
        "highlight": false
      },
      {
        "text": "IGD,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1740,
    "endFrame": 1769,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "pelan-pelan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1769,
    "endFrame": 1799,
    "tokens": [
      {
        "text": "memberanikan",
        "highlight": false
      },
      {
        "text": "diri",
        "highlight": false
      },
      {
        "text": "menoleh",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1799,
    "endFrame": 1820,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "belakang.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1827,
    "endFrame": 1865,
    "tokens": [
      {
        "text": "Benar",
        "highlight": false
      },
      {
        "text": "saja...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1865,
    "endFrame": 1908,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "siapa-siapa.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1914,
    "endFrame": 1939,
    "tokens": [
      {
        "text": "Satpam",
        "highlight": false
      },
      {
        "text": "IGD",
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
    "startFrame": 1939,
    "endFrame": 1992,
    "tokens": [
      {
        "text": "berjaga",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "menghampiriku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1992,
    "endFrame": 2031,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "wajah",
        "highlight": false
      },
      {
        "text": "bingung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2031,
    "endFrame": 2045,
    "tokens": [
      {
        "text": "Mas",
        "highlight": false
      },
      {
        "text": "ngomong",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2045,
    "endFrame": 2078,
    "tokens": [
      {
        "text": "sama",
        "highlight": false
      },
      {
        "text": "siapa?",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2078,
    "endFrame": 2102,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "gerbang",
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
    "startFrame": 2102,
    "endFrame": 2135,
    "tokens": [
      {
        "text": "tadi",
        "highlight": false
      },
      {
        "text": "Mas",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2135,
    "endFrame": 2181,
    "tokens": [
      {
        "text": "naik",
        "highlight": false
      },
      {
        "text": "motor",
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
    "startFrame": 2190,
    "endFrame": 2237,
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
    "startFrame": 2237,
    "endFrame": 2256,
    "tokens": [
      {
        "text": "kulihat",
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
    "startFrame": 2256,
    "endFrame": 2277,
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
        "text": "di",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2277,
    "endFrame": 2313,
    "tokens": [
      {
        "text": "stang",
        "highlight": false
      },
      {
        "text": "motorku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2313,
    "endFrame": 2351,
    "tokens": [
      {
        "text": "Sebuah",
        "highlight": false
      },
      {
        "text": "notifikasi",
        "highlight": false
      },
      {
        "text": "merah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2351,
    "endFrame": 2396,
    "tokens": [
      {
        "text": "baru",
        "highlight": false
      },
      {
        "text": "saja",
        "highlight": false
      },
      {
        "text": "muncul...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2396,
    "endFrame": 2444,
    "tokens": [
      {
        "text": "Pesanan",
        "highlight": false
      },
      {
        "text": "dibatalkan.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2444,
    "endFrame": 2469,
    "tokens": [
      {
        "text": "Akun",
        "highlight": false
      },
      {
        "text": "pengguna",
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
    "startFrame": 2469,
    "endFrame": 2510,
    "tokens": [
      {
        "text": "telah",
        "highlight": false
      },
      {
        "text": "dinonaktifkan",
        "highlight": true
      },
      {
        "text": "secara",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2510,
    "endFrame": 2547,
    "tokens": [
      {
        "text": "permanen",
        "highlight": false
      },
      {
        "text": "sejak",
        "highlight": false
      },
      {
        "text": "tahun",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2547,
    "endFrame": 2558,
    "tokens": [
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "ribu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2558,
    "endFrame": 2589,
    "tokens": [
      {
        "text": "sembilan",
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
    "startFrame": 2605,
    "endFrame": 2626,
    "tokens": [
      {
        "text": "Dan",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "atas",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2626,
    "endFrame": 2654,
    "tokens": [
      {
        "text": "jok",
        "highlight": false
      },
      {
        "text": "belakang",
        "highlight": false
      },
      {
        "text": "motorku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2654,
    "endFrame": 2691,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kering...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2691,
    "endFrame": 2724,
    "tokens": [
      {
        "text": "tertinggal",
        "highlight": false
      },
      {
        "text": "tiga",
        "highlight": true
      },
      {
        "text": "kelopak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2724,
    "endFrame": 2755,
    "tokens": [
      {
        "text": "bunga",
        "highlight": false
      },
      {
        "text": "kamboja",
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
    "startFrame": 2755,
    "endFrame": 2776,
    "tokens": [
      {
        "text": "masih",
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
    "startFrame": 2776,
    "endFrame": 2816,
    "tokens": [
      {
        "text": "oleh",
        "highlight": false
      },
      {
        "text": "embun.",
        "highlight": true
      }
    ]
  }
],
};
