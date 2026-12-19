import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 11 (Sinematik V4 Multi-Stage): "BAPAK UDAH KENYANG"
 * - 4 Set 3D Sinematik: Warung Makan Sore -> Insert Makro Dompet Kulit di Kasir -> Jalan Pulang Senja -> Restoran Keluarga (15 Tahun Kemudian)
 * - Orbital Camera Arc (camArcX/Y/Z), 100% Tanpa Adegan HP, Subtitle Frasa Pendek V4
 */
export const EPISODE_BAPAK_SUDAH_KENYANG: EpisodeConfig = {
  id: 'BapakSudahKenyang',
  title: {
    line1: 'BAPAK UDAH KENYANG',
    line2: 'Cuma Pesan Teh Tawar',
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/bapak-sudah-kenyang/vo.mp3',
  bgmSrc: 'assets/bapak-sudah-kenyang/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat membuka dompet kulit di kasir sampai selesai jalan senja pulang
  bgmSilenceRange: [924, 1768],
  blackHoldFrames: 18,
  shots: [
    // === BABAK 1: WARUNG AYAM GORENG SORE (GOLDEN DUSK + ORBITAL CAMERA ARC) ===
    {
      // Global 0..207 (207f) — Wide Orbital Establishing di Warung Makan Sore
      id: 's01-warung-sore-orbital',
      durationInFrames: 207,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'warungMakanSoreV4',
        lighting: 'v4WarungDuskWarm',
        camFrom: [-0.26, 1.48, 3.88],
        camTo: [0.16, 1.38, 3.52],
        camArcX: -0.18,
        camArcZ: 0.14,
        lookFrom: [0.0, 0.9, -0.22],
        lookTo: [0.0, 0.86, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-muda-aduk-teh',
            role: 'bapakMuda',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitStirTea',
            mood: 'warmSmile',
            headPitch: 0.05,
            blinkOffset: 16,
          },
          {
            id: 'anak-kecil-makan-ayam',
            role: 'anakKecil',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 0.74,
            posture: 'sitChair',
            action: 'sitEatHappy',
            propHeld: 'spoon',
            mood: 'happy',
            blinkOffset: 44,
          },
        ],
      },
    },
    {
      // Global 207..620 (413f) — Bapak cuma menghadapi teh tawar hangat lalu tersenyum berbicara ("Makan yang lahap ya, Nak...")
      id: 's02-teh-tawar-dan-dialog-bapak',
      durationInFrames: 413,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'warungMakanSoreV4',
        lighting: 'v4WarungDuskWarm',
        camFrom: [0.14, 1.34, 3.46],
        camTo: [-0.14, 1.28, 3.12],
        camArcX: 0.14,
        lookFrom: [-0.02, 0.86, -0.15],
        lookTo: [-0.08, 0.86, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-muda-bicara',
            role: 'bapakMuda',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'warmSmile',
            headYaw: -0.06,
            speakingWindows: [
              [234, 279],
              [291, 404],
            ],
            blinkOffset: 24,
          },
          {
            id: 'anak-kecil-dengar-bapak',
            role: 'anakKecil',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 0.74,
            posture: 'sitChair',
            action: 'sitEatHappy',
            propHeld: 'spoon',
            mood: 'happy',
            headYaw: 0.08,
            blinkOffset: 62,
          },
        ],
      },
    },

    // === BABAK 2: MEJA KASIR, INSERT MAKRO DOMPET KULIT & JALAN PULANG SENJA ===
    {
      // Global 620..926 (306f) — Anak berjalan pelan & berhenti di belakang Bapak di depan meja kasir
      id: 's03-langkah-di-belakang-kasir',
      durationInFrames: 306,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'warungMakanSoreV4',
        lighting: 'v4WarungDuskWarm',
        ep11CashierFocus: true,
        camFrom: [-0.28, 1.38, 2.35],
        camTo: [-0.12, 1.32, 1.85],
        camArcX: -0.12,
        lookFrom: [0.12, 0.92, -0.85],
        lookTo: [0.18, 0.94, -1.08],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-di-kasir',
            role: 'bapakMuda',
            position: [0.36, 0, -1.22],
            rotationY: 2.75,
            scale: 1.0,
            posture: 'stand',
            action: 'standCountWallet',
            propHeld: 'leatherWallet',
            mood: 'thoughtful',
            headPitch: 0.14,
            blinkOffset: 20,
          },
          {
            id: 'anak-kecil-jalan-berhenti-kasir',
            role: 'anakKecil',
            walkFrom: [-0.46, 0, 0.72],
            position: [-0.24, 0, -0.22],
            walkRotationYFrom: 2.7,
            rotationY: 2.62,
            scale: 0.74,
            posture: 'stand',
            action: 'walkStopDoorway',
            walkFrames: [78, 265],
            mood: 'neutral',
            moodAfter: { atLocalFrame: 255, mood: 'thoughtful' },
            blinkOffset: 50,
          },
        ],
      },
    },
    {
      // Global 926..1402 (476f) — SILENCE DROP: Insert Makro Sinematik Dompet Kulit Tua -> 2 Lembar Uang -> Sisa 2 Keping Recehan!
      id: 's04-macro-dompet-kulit-kasir',
      durationInFrames: 476,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'dompetKasirMacroV4',
        lighting: 'v4WarungDuskWarm',
        ep11PayFrames: [195, 345],
        camFrom: [0.06, 0.96, 1.38],
        camTo: [-0.14, 0.72, 0.96],
        camArcX: 0.14,
        lookFrom: [0.04, 0.04, 0.04],
        lookTo: [-0.22, 0.03, 0.04],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },
    {
      // Global 1390..1776 (386f, dissolve 12f dari 1402) — Tracking Shot Jalan Pulang Senja di Bawah Lampu Jalan Kuning
      id: 's05-jalan-pulang-senja-gandengan',
      durationInFrames: 386,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jalanPulangSenjaV4',
        lighting: 'v4TwilightStreetCinema',
        camFrom: [-1.45, 1.32, 3.25],
        camTo: [1.35, 1.28, 3.12],
        camArcZ: 0.12,
        lookFrom: [-1.45, 0.92, -0.05],
        lookTo: [1.35, 0.9, -0.05],
        fov: 44,
        camEasing: 'linear',
        actorsV4: [
          {
            id: 'bapak-jalan-senja',
            role: 'bapakMuda',
            walkFrom: [-1.72, 0, -0.14],
            position: [1.18, 0, -0.14],
            walkRotationYFrom: 1.52,
            rotationY: 1.52,
            scale: 1.0,
            posture: 'stand',
            action: 'walkHoldHandLeft',
            walkFrames: [0, 386],
            mood: 'warmSmile',
            headYaw: -0.18,
            headPitch: 0.12,
            blinkOffset: 14,
          },
          {
            id: 'anak-jalan-senja',
            role: 'anakKecil',
            walkFrom: [-1.32, 0, 0.14],
            position: [1.58, 0, 0.14],
            walkRotationYFrom: 1.52,
            rotationY: 1.52,
            scale: 0.74,
            posture: 'stand',
            action: 'walkHoldHandRight',
            walkFrames: [0, 386],
            mood: 'thoughtful',
            headYaw: 0.18,
            headPitch: -0.1,
            blinkOffset: 52,
          },
        ],
      },
    },

    // === BABAK 3: 15 TAHUN KEMUDIAN — RESTORAN KELUARGA HANGAT (FULL CIRCLE!) ===
    {
      // Global 1764..2184 (420f, dissolve 12f dari 1776) — Anak dewasa menggeser piring paling penuh tepat ke depan Bapak Tua!
      id: 's06-restoran-15-tahun-geser-piring',
      durationInFrames: 420,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'restoranHangatV4',
        lighting: 'v4RestaurantWarmModern',
        ep11SlidePlateFrames: [295, 382],
        camFrom: [0.2, 1.46, 3.78],
        camTo: [0.02, 1.32, 3.32],
        camArcX: 0.14,
        lookFrom: [0.0, 0.88, -0.18],
        lookTo: [-0.02, 0.86, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tua-haru',
            role: 'bapakTua',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            moodAfter: { atLocalFrame: 315, mood: 'moved' },
            teary: true,
            headPitch: 0.04,
            blinkOffset: 22,
          },
          {
            id: 'anak-dewasa-geser-piring',
            role: 'anakDewasa',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 1.02,
            posture: 'sitChair',
            action: 'sitPushPlateForward',
            actionFrames: [285, 390],
            mood: 'warmSmile',
            blinkOffset: 58,
          },
        ],
      },
    },
    {
      // Global 2184..2308 (124f) — Dialog lembut Anak Dewasa ("Hari ini Bapak nggak boleh bilang udah kenyang lagi ya, Pak...")
      id: 's07-dialog-anak-dewasa-haru',
      durationInFrames: 124,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'restoranHangatV4',
        lighting: 'v4RestaurantWarmModern',
        ep11SlidePlateFrames: [0, 1],
        camFrom: [0.06, 1.3, 3.24],
        camTo: [0.0, 1.26, 3.06],
        lookFrom: [0.02, 0.86, -0.15],
        lookTo: [-0.02, 0.86, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tua-dengar-anak',
            role: 'bapakTua',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'moved',
            teary: true,
            blinkOffset: 15,
          },
          {
            id: 'anak-dewasa-bicara-hangat',
            role: 'anakDewasa',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 1.02,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'warmSmile',
            speakingWindows: [[5, 113]],
            blinkOffset: 48,
          },
        ],
      },
    },
    {
      // Global 2308..2620 (312f) — Penutup Full-Circle Pull-Back: Bapak tersenyum tulus makan bersama anaknya
      id: 's08-penutup-bapak-makan-hangat',
      durationInFrames: 312,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'restoranHangatV4',
        lighting: 'v4RestaurantWarmModern',
        ep11SlidePlateFrames: [0, 1],
        camFrom: [-0.02, 1.28, 3.12],
        camTo: [0.04, 1.44, 3.88],
        camArcX: -0.14,
        lookFrom: [-0.02, 0.86, -0.15],
        lookTo: [0.0, 0.9, -0.22],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bapak-tua-akhirnya-makan',
            role: 'bapakTua',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitEatHappy',
            actionFrames: [20, 290],
            propHeld: 'spoon',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 26,
          },
          {
            id: 'anak-dewasa-tersenyum-lega',
            role: 'anakDewasa',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 1.02,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            blinkOffset: 60,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-warung-sore-1',
      src: 'assets/bapak-sudah-kenyang/sfx/warung_afternoon_ambience.mp3',
      startFrame: 0,
      durationInFrames: 420,
      volume: 0.34,
    },
    {
      id: 'sfx-sendok-teh-aduk-1',
      src: 'assets/bapak-sudah-kenyang/sfx/tea_spoon_stir.mp3',
      startFrame: 42,
      durationInFrames: 64,
      volume: 0.62,
    },
    {
      id: 'sfx-sendok-teh-aduk-2',
      src: 'assets/bapak-sudah-kenyang/sfx/tea_spoon_stir.mp3',
      startFrame: 375,
      durationInFrames: 64,
      volume: 0.56,
    },
    {
      id: 'sfx-warung-sore-2',
      src: 'assets/bapak-sudah-kenyang/sfx/warung_afternoon_ambience.mp3',
      startFrame: 420,
      durationInFrames: 420,
      volume: 0.28,
    },
    {
      id: 'sfx-langkah-kasir-berhenti',
      src: 'assets/bapak-sudah-kenyang/sfx/footsteps_stop_tile.mp3',
      startFrame: 818,
      durationInFrames: 60,
      volume: 0.72,
    },
    {
      id: 'sfx-dompet-uang-koin',
      src: 'assets/bapak-sudah-kenyang/sfx/wallet_bills_coins.mp3',
      startFrame: 1125,
      durationInFrames: 82,
      volume: 0.78,
    },
    {
      id: 'sfx-jalan-senja-jangkrik',
      src: 'assets/bapak-sudah-kenyang/sfx/twilight_walk_crickets.mp3',
      startFrame: 1395,
      durationInFrames: 385,
      volume: 0.44,
    },
    {
      id: 'sfx-piring-geser-restoran',
      src: 'assets/bapak-sudah-kenyang/sfx/plate_slide_restaurant.mp3',
      startFrame: 2065,
      durationInFrames: 48,
      volume: 0.68,
    },
  ],
  words: [
  {
    "text": "WAKTU",
    "startFrame": 3,
    "endFrame": 14
  },
  {
    "text": "KECIL",
    "startFrame": 14,
    "endFrame": 22
  },
  {
    "text": "DULU",
    "startFrame": 22,
    "endFrame": 49
  },
  {
    "text": "TIAP",
    "startFrame": 49,
    "endFrame": 56
  },
  {
    "text": "HABIS",
    "startFrame": 56,
    "endFrame": 63
  },
  {
    "text": "GAJIAN",
    "startFrame": 63,
    "endFrame": 92
  },
  {
    "text": "BAPAK",
    "startFrame": 92,
    "endFrame": 101
  },
  {
    "text": "SELALU",
    "startFrame": 101,
    "endFrame": 117
  },
  {
    "text": "NGAJAK",
    "startFrame": 117,
    "endFrame": 128
  },
  {
    "text": "KAMI",
    "startFrame": 128,
    "endFrame": 134
  },
  {
    "text": "MAKAN",
    "startFrame": 134,
    "endFrame": 142
  },
  {
    "text": "AYAM",
    "startFrame": 142,
    "endFrame": 149
  },
  {
    "text": "GORENG",
    "startFrame": 149,
    "endFrame": 161
  },
  {
    "text": "DI",
    "startFrame": 161,
    "endFrame": 166
  },
  {
    "text": "WARUNG",
    "startFrame": 166,
    "endFrame": 173
  },
  {
    "text": "PINGGIR",
    "startFrame": 173,
    "endFrame": 181
  },
  {
    "text": "JALAN",
    "startFrame": 181,
    "endFrame": 207
  },
  {
    "text": "TAPI",
    "startFrame": 207,
    "endFrame": 217
  },
  {
    "text": "ANEHNYA",
    "startFrame": 217,
    "endFrame": 248
  },
  {
    "text": "SETIAP",
    "startFrame": 248,
    "endFrame": 260
  },
  {
    "text": "PESANAN",
    "startFrame": 260,
    "endFrame": 274
  },
  {
    "text": "DATANG",
    "startFrame": 274,
    "endFrame": 295
  },
  {
    "text": "DI",
    "startFrame": 295,
    "endFrame": 298
  },
  {
    "text": "DEPAN",
    "startFrame": 298,
    "endFrame": 305
  },
  {
    "text": "BAPAK",
    "startFrame": 305,
    "endFrame": 316
  },
  {
    "text": "NGGAK",
    "startFrame": 316,
    "endFrame": 325
  },
  {
    "text": "PERNAH",
    "startFrame": 325,
    "endFrame": 339
  },
  {
    "text": "ADA",
    "startFrame": 339,
    "endFrame": 345
  },
  {
    "text": "PIRING",
    "startFrame": 345,
    "endFrame": 352,
    "highlight": true
  },
  {
    "text": "MAKANAN",
    "startFrame": 352,
    "endFrame": 379
  },
  {
    "text": "CUMA",
    "startFrame": 379,
    "endFrame": 387
  },
  {
    "text": "SEGELAS",
    "startFrame": 387,
    "endFrame": 397
  },
  {
    "text": "TEH",
    "startFrame": 397,
    "endFrame": 401,
    "highlight": true
  },
  {
    "text": "TAWAR",
    "startFrame": 401,
    "endFrame": 413,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 413,
    "endFrame": 441
  },
  {
    "text": "MAKAN",
    "startFrame": 441,
    "endFrame": 453
  },
  {
    "text": "YANG",
    "startFrame": 453,
    "endFrame": 460
  },
  {
    "text": "LAHAP",
    "startFrame": 460,
    "endFrame": 472
  },
  {
    "text": "YA",
    "startFrame": 472,
    "endFrame": 476
  },
  {
    "text": "NAK",
    "startFrame": 476,
    "endFrame": 486
  },
  {
    "text": "BAPAK",
    "startFrame": 498,
    "endFrame": 508
  },
  {
    "text": "MASIH",
    "startFrame": 508,
    "endFrame": 515
  },
  {
    "text": "KENYANG",
    "startFrame": 515,
    "endFrame": 527,
    "highlight": true
  },
  {
    "text": "BANGET",
    "startFrame": 527,
    "endFrame": 555
  },
  {
    "text": "TADI",
    "startFrame": 555,
    "endFrame": 562
  },
  {
    "text": "DI",
    "startFrame": 562,
    "endFrame": 566
  },
  {
    "text": "RUMAH",
    "startFrame": 566,
    "endFrame": 575
  },
  {
    "text": "UDAH",
    "startFrame": 575,
    "endFrame": 580
  },
  {
    "text": "MAKAN",
    "startFrame": 580,
    "endFrame": 587
  },
  {
    "text": "DULUAN",
    "startFrame": 587,
    "endFrame": 611
  },
  {
    "text": "DULU",
    "startFrame": 622,
    "endFrame": 634
  },
  {
    "text": "AKU",
    "startFrame": 634,
    "endFrame": 640
  },
  {
    "text": "PERCAYA",
    "startFrame": 640,
    "endFrame": 653
  },
  {
    "text": "BEGITU",
    "startFrame": 653,
    "endFrame": 662
  },
  {
    "text": "SAJA",
    "startFrame": 662,
    "endFrame": 677
  },
  {
    "text": "SAMPAI",
    "startFrame": 697,
    "endFrame": 709
  },
  {
    "text": "SUATU",
    "startFrame": 709,
    "endFrame": 718
  },
  {
    "text": "SORE",
    "startFrame": 718,
    "endFrame": 742
  },
  {
    "text": "HABIS",
    "startFrame": 742,
    "endFrame": 751
  },
  {
    "text": "CUCI",
    "startFrame": 751,
    "endFrame": 759
  },
  {
    "text": "TANGAN",
    "startFrame": 759,
    "endFrame": 770
  },
  {
    "text": "DARI",
    "startFrame": 770,
    "endFrame": 776
  },
  {
    "text": "BELAKANG",
    "startFrame": 776,
    "endFrame": 795
  },
  {
    "text": "DAN",
    "startFrame": 795,
    "endFrame": 802
  },
  {
    "text": "JALAN",
    "startFrame": 802,
    "endFrame": 814
  },
  {
    "text": "BALIK",
    "startFrame": 814,
    "endFrame": 820
  },
  {
    "text": "KE",
    "startFrame": 820,
    "endFrame": 824
  },
  {
    "text": "MEJA",
    "startFrame": 824,
    "endFrame": 831
  },
  {
    "text": "KASIR",
    "startFrame": 831,
    "endFrame": 857
  },
  {
    "text": "LANGKAHKU",
    "startFrame": 857,
    "endFrame": 874
  },
  {
    "text": "PELAN",
    "startFrame": 874,
    "endFrame": 885
  },
  {
    "text": "DI",
    "startFrame": 885,
    "endFrame": 889
  },
  {
    "text": "BELAKANG",
    "startFrame": 889,
    "endFrame": 898
  },
  {
    "text": "BAPAK",
    "startFrame": 898,
    "endFrame": 917
  },
  {
    "text": "AKU",
    "startFrame": 932,
    "endFrame": 939
  },
  {
    "text": "LIHAT",
    "startFrame": 939,
    "endFrame": 948
  },
  {
    "text": "BAPAK",
    "startFrame": 948,
    "endFrame": 960
  },
  {
    "text": "MEMBUKA",
    "startFrame": 960,
    "endFrame": 975
  },
  {
    "text": "DOMPET",
    "startFrame": 975,
    "endFrame": 989,
    "highlight": true
  },
  {
    "text": "KULIT",
    "startFrame": 989,
    "endFrame": 996,
    "highlight": true
  },
  {
    "text": "TUANYA",
    "startFrame": 996,
    "endFrame": 1011,
    "highlight": true
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 1011,
    "endFrame": 1054
  },
  {
    "text": "DI",
    "startFrame": 1054,
    "endFrame": 1059
  },
  {
    "text": "DALAMNYA",
    "startFrame": 1059,
    "endFrame": 1078
  },
  {
    "text": "CUMA",
    "startFrame": 1078,
    "endFrame": 1089
  },
  {
    "text": "ADA",
    "startFrame": 1089,
    "endFrame": 1095
  },
  {
    "text": "BEBERAPA",
    "startFrame": 1095,
    "endFrame": 1107
  },
  {
    "text": "LEMBAR",
    "startFrame": 1107,
    "endFrame": 1119
  },
  {
    "text": "UANG",
    "startFrame": 1119,
    "endFrame": 1128
  },
  {
    "text": "YANG",
    "startFrame": 1128,
    "endFrame": 1133
  },
  {
    "text": "TERLIPAT",
    "startFrame": 1133,
    "endFrame": 1145
  },
  {
    "text": "RAPI",
    "startFrame": 1145,
    "endFrame": 1170
  },
  {
    "text": "SETELAH",
    "startFrame": 1184,
    "endFrame": 1194
  },
  {
    "text": "MEMBAYAR",
    "startFrame": 1194,
    "endFrame": 1208
  },
  {
    "text": "DUA",
    "startFrame": 1208,
    "endFrame": 1212
  },
  {
    "text": "PORSI",
    "startFrame": 1212,
    "endFrame": 1223
  },
  {
    "text": "AYAM",
    "startFrame": 1223,
    "endFrame": 1230
  },
  {
    "text": "GORENG",
    "startFrame": 1230,
    "endFrame": 1239
  },
  {
    "text": "MILIKKU",
    "startFrame": 1239,
    "endFrame": 1253
  },
  {
    "text": "DAN",
    "startFrame": 1253,
    "endFrame": 1258
  },
  {
    "text": "IBU",
    "startFrame": 1258,
    "endFrame": 1293
  },
  {
    "text": "ISI",
    "startFrame": 1293,
    "endFrame": 1299
  },
  {
    "text": "DOMPET",
    "startFrame": 1299,
    "endFrame": 1308,
    "highlight": true
  },
  {
    "text": "BAPAK",
    "startFrame": 1308,
    "endFrame": 1323
  },
  {
    "text": "CUMA",
    "startFrame": 1323,
    "endFrame": 1330
  },
  {
    "text": "TERSISA",
    "startFrame": 1330,
    "endFrame": 1347
  },
  {
    "text": "DUA",
    "startFrame": 1347,
    "endFrame": 1356
  },
  {
    "text": "KEPING",
    "startFrame": 1356,
    "endFrame": 1368
  },
  {
    "text": "RECEHAN",
    "startFrame": 1368,
    "endFrame": 1390,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1407,
    "endFrame": 1419
  },
  {
    "text": "WAKTU",
    "startFrame": 1431,
    "endFrame": 1439
  },
  {
    "text": "KAMI",
    "startFrame": 1439,
    "endFrame": 1448
  },
  {
    "text": "JALAN",
    "startFrame": 1448,
    "endFrame": 1460
  },
  {
    "text": "PULANG",
    "startFrame": 1460,
    "endFrame": 1471
  },
  {
    "text": "DI",
    "startFrame": 1471,
    "endFrame": 1474
  },
  {
    "text": "BAWAH",
    "startFrame": 1474,
    "endFrame": 1481
  },
  {
    "text": "LAMPU",
    "startFrame": 1481,
    "endFrame": 1491
  },
  {
    "text": "JALAN",
    "startFrame": 1491,
    "endFrame": 1501
  },
  {
    "text": "SORE",
    "startFrame": 1501,
    "endFrame": 1514
  },
  {
    "text": "ITU",
    "startFrame": 1514,
    "endFrame": 1537
  },
  {
    "text": "BARU",
    "startFrame": 1537,
    "endFrame": 1549
  },
  {
    "text": "AKU",
    "startFrame": 1549,
    "endFrame": 1555
  },
  {
    "text": "DENGAR",
    "startFrame": 1555,
    "endFrame": 1565
  },
  {
    "text": "PELAN",
    "startFrame": 1565,
    "endFrame": 1582
  },
  {
    "text": "SUARA",
    "startFrame": 1582,
    "endFrame": 1592
  },
  {
    "text": "PERUT",
    "startFrame": 1592,
    "endFrame": 1599
  },
  {
    "text": "BAPAK",
    "startFrame": 1599,
    "endFrame": 1611
  },
  {
    "text": "YANG",
    "startFrame": 1611,
    "endFrame": 1616
  },
  {
    "text": "SEBENARNYA",
    "startFrame": 1616,
    "endFrame": 1630
  },
  {
    "text": "KOSONG",
    "startFrame": 1630,
    "endFrame": 1669,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 1669,
    "endFrame": 1676
  },
  {
    "text": "TANGANNYA",
    "startFrame": 1676,
    "endFrame": 1693
  },
  {
    "text": "TETAP",
    "startFrame": 1693,
    "endFrame": 1704
  },
  {
    "text": "MENGGANDENGKU",
    "startFrame": 1704,
    "endFrame": 1725,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 1725,
    "endFrame": 1735
  },
  {
    "text": "TERSENYUM",
    "startFrame": 1735,
    "endFrame": 1757,
    "highlight": true
  },
  {
    "text": "LIMA",
    "startFrame": 1774,
    "endFrame": 1786
  },
  {
    "text": "BELAS",
    "startFrame": 1786,
    "endFrame": 1796
  },
  {
    "text": "TAHUN",
    "startFrame": 1796,
    "endFrame": 1808
  },
  {
    "text": "BERLALU",
    "startFrame": 1808,
    "endFrame": 1839
  },
  {
    "text": "HARI",
    "startFrame": 1839,
    "endFrame": 1851
  },
  {
    "text": "INI",
    "startFrame": 1851,
    "endFrame": 1869
  },
  {
    "text": "AKHIRNYA",
    "startFrame": 1869,
    "endFrame": 1882
  },
  {
    "text": "GILIRANKU",
    "startFrame": 1882,
    "endFrame": 1903
  },
  {
    "text": "YANG",
    "startFrame": 1903,
    "endFrame": 1905
  },
  {
    "text": "MENGAJAK",
    "startFrame": 1905,
    "endFrame": 1918
  },
  {
    "text": "BAPAK",
    "startFrame": 1918,
    "endFrame": 1930
  },
  {
    "text": "MAKAN",
    "startFrame": 1930,
    "endFrame": 1941
  },
  {
    "text": "DI",
    "startFrame": 1941,
    "endFrame": 1945
  },
  {
    "text": "TEMPAT",
    "startFrame": 1945,
    "endFrame": 1955
  },
  {
    "text": "YANG",
    "startFrame": 1955,
    "endFrame": 1964
  },
  {
    "text": "PALING",
    "startFrame": 1964,
    "endFrame": 1978
  },
  {
    "text": "ENAK",
    "startFrame": 1978,
    "endFrame": 1990
  },
  {
    "text": "SEBELUM",
    "startFrame": 2005,
    "endFrame": 2015
  },
  {
    "text": "MENYENTUH",
    "startFrame": 2015,
    "endFrame": 2028
  },
  {
    "text": "SENDOKKU",
    "startFrame": 2028,
    "endFrame": 2040
  },
  {
    "text": "SENDIRI",
    "startFrame": 2040,
    "endFrame": 2062
  },
  {
    "text": "AKU",
    "startFrame": 2062,
    "endFrame": 2074
  },
  {
    "text": "GESER",
    "startFrame": 2074,
    "endFrame": 2086
  },
  {
    "text": "PIRING",
    "startFrame": 2086,
    "endFrame": 2096,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2096,
    "endFrame": 2106
  },
  {
    "text": "PALING",
    "startFrame": 2106,
    "endFrame": 2118
  },
  {
    "text": "PENUH",
    "startFrame": 2118,
    "endFrame": 2134,
    "highlight": true
  },
  {
    "text": "TEPAT",
    "startFrame": 2134,
    "endFrame": 2148
  },
  {
    "text": "KE",
    "startFrame": 2148,
    "endFrame": 2151
  },
  {
    "text": "DEPAN",
    "startFrame": 2151,
    "endFrame": 2158
  },
  {
    "text": "BAPAK",
    "startFrame": 2158,
    "endFrame": 2178
  },
  {
    "text": "HARI",
    "startFrame": 2189,
    "endFrame": 2201
  },
  {
    "text": "INI",
    "startFrame": 2201,
    "endFrame": 2213
  },
  {
    "text": "BAPAK",
    "startFrame": 2213,
    "endFrame": 2224
  },
  {
    "text": "NGGAK",
    "startFrame": 2224,
    "endFrame": 2230
  },
  {
    "text": "BOLEH",
    "startFrame": 2230,
    "endFrame": 2237
  },
  {
    "text": "BILANG",
    "startFrame": 2237,
    "endFrame": 2246
  },
  {
    "text": "UDAH",
    "startFrame": 2246,
    "endFrame": 2251
  },
  {
    "text": "KENYANG",
    "startFrame": 2251,
    "endFrame": 2264,
    "highlight": true
  },
  {
    "text": "LAGI",
    "startFrame": 2264,
    "endFrame": 2272
  },
  {
    "text": "YA",
    "startFrame": 2272,
    "endFrame": 2276
  },
  {
    "text": "PAK",
    "startFrame": 2276,
    "endFrame": 2297
  },
  {
    "text": "TERNYATA",
    "startFrame": 2311,
    "endFrame": 2326
  },
  {
    "text": "DULU",
    "startFrame": 2326,
    "endFrame": 2340
  },
  {
    "text": "BAPAK",
    "startFrame": 2352,
    "endFrame": 2360
  },
  {
    "text": "BUKAN",
    "startFrame": 2360,
    "endFrame": 2367
  },
  {
    "text": "SUDAH",
    "startFrame": 2367,
    "endFrame": 2376
  },
  {
    "text": "MAKAN",
    "startFrame": 2376,
    "endFrame": 2386
  },
  {
    "text": "DI",
    "startFrame": 2386,
    "endFrame": 2390
  },
  {
    "text": "RUMAH",
    "startFrame": 2390,
    "endFrame": 2419
  },
  {
    "text": "BAPAK",
    "startFrame": 2419,
    "endFrame": 2427
  },
  {
    "text": "CUMA",
    "startFrame": 2427,
    "endFrame": 2436
  },
  {
    "text": "SEDANG",
    "startFrame": 2436,
    "endFrame": 2443
  },
  {
    "text": "MENAHAN",
    "startFrame": 2443,
    "endFrame": 2457
  },
  {
    "text": "LAPAR",
    "startFrame": 2457,
    "endFrame": 2488,
    "highlight": true
  },
  {
    "text": "SUPAYA",
    "startFrame": 2488,
    "endFrame": 2498
  },
  {
    "text": "KAMI",
    "startFrame": 2498,
    "endFrame": 2508
  },
  {
    "text": "BISA",
    "startFrame": 2508,
    "endFrame": 2516
  },
  {
    "text": "MAKAN",
    "startFrame": 2516,
    "endFrame": 2527
  },
  {
    "text": "ENAK",
    "startFrame": 2527,
    "endFrame": 2544
  },
  {
    "text": "TANPA",
    "startFrame": 2544,
    "endFrame": 2558
  },
  {
    "text": "PERNAH",
    "startFrame": 2558,
    "endFrame": 2566
  },
  {
    "text": "MERASA",
    "startFrame": 2566,
    "endFrame": 2577
  },
  {
    "text": "KEKURANGAN",
    "startFrame": 2577,
    "endFrame": 2604,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 3,
    "endFrame": 49,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "kecil",
        "highlight": false
      },
      {
        "text": "dulu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 49,
    "endFrame": 92,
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
        "text": "gajian,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 92,
    "endFrame": 128,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "ngajak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 128,
    "endFrame": 149,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": false
      },
      {
        "text": "ayam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 149,
    "endFrame": 173,
    "tokens": [
      {
        "text": "goreng",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "warung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 173,
    "endFrame": 207,
    "tokens": [
      {
        "text": "pinggir",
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
    "startFrame": 207,
    "endFrame": 248,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "anehnya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 248,
    "endFrame": 295,
    "tokens": [
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "pesanan",
        "highlight": false
      },
      {
        "text": "datang,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 295,
    "endFrame": 316,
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
        "text": "Bapak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 316,
    "endFrame": 345,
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
        "text": "ada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 345,
    "endFrame": 379,
    "tokens": [
      {
        "text": "piring",
        "highlight": true
      },
      {
        "text": "makanan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 379,
    "endFrame": 401,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "segelas",
        "highlight": false
      },
      {
        "text": "teh",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 401,
    "endFrame": 441,
    "tokens": [
      {
        "text": "tawar",
        "highlight": true
      },
      {
        "text": "hangat.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 441,
    "endFrame": 472,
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
        "text": "lahap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 472,
    "endFrame": 492,
    "tokens": [
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Nak.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 498,
    "endFrame": 515,
    "tokens": [
      {
        "text": "Bapak",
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
    "startFrame": 515,
    "endFrame": 555,
    "tokens": [
      {
        "text": "kenyang",
        "highlight": true
      },
      {
        "text": "banget...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 555,
    "endFrame": 575,
    "tokens": [
      {
        "text": "tadi",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "rumah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 575,
    "endFrame": 617,
    "tokens": [
      {
        "text": "udah",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": false
      },
      {
        "text": "duluan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 622,
    "endFrame": 653,
    "tokens": [
      {
        "text": "Dulu",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "percaya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 653,
    "endFrame": 683,
    "tokens": [
      {
        "text": "begitu",
        "highlight": false
      },
      {
        "text": "saja.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 697,
    "endFrame": 742,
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
        "text": "sore,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 742,
    "endFrame": 770,
    "tokens": [
      {
        "text": "habis",
        "highlight": false
      },
      {
        "text": "cuci",
        "highlight": false
      },
      {
        "text": "tangan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 770,
    "endFrame": 802,
    "tokens": [
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "belakang",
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
    "startFrame": 802,
    "endFrame": 824,
    "tokens": [
      {
        "text": "jalan",
        "highlight": false
      },
      {
        "text": "balik",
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
    "startFrame": 824,
    "endFrame": 857,
    "tokens": [
      {
        "text": "meja",
        "highlight": false
      },
      {
        "text": "kasir,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 857,
    "endFrame": 889,
    "tokens": [
      {
        "text": "langkahku",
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
    "startFrame": 889,
    "endFrame": 923,
    "tokens": [
      {
        "text": "belakang",
        "highlight": false
      },
      {
        "text": "Bapak.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 932,
    "endFrame": 960,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "lihat",
        "highlight": false
      },
      {
        "text": "Bapak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 960,
    "endFrame": 996,
    "tokens": [
      {
        "text": "membuka",
        "highlight": false
      },
      {
        "text": "dompet",
        "highlight": true
      },
      {
        "text": "kulit",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 996,
    "endFrame": 1054,
    "tokens": [
      {
        "text": "tuanya",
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
    "startFrame": 1054,
    "endFrame": 1089,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "dalamnya",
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
    "startFrame": 1089,
    "endFrame": 1119,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "beberapa",
        "highlight": false
      },
      {
        "text": "lembar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1119,
    "endFrame": 1133,
    "tokens": [
      {
        "text": "uang",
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
    "startFrame": 1133,
    "endFrame": 1176,
    "tokens": [
      {
        "text": "terlipat",
        "highlight": false
      },
      {
        "text": "rapi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1184,
    "endFrame": 1212,
    "tokens": [
      {
        "text": "Setelah",
        "highlight": false
      },
      {
        "text": "membayar",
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
    "startFrame": 1212,
    "endFrame": 1239,
    "tokens": [
      {
        "text": "porsi",
        "highlight": false
      },
      {
        "text": "ayam",
        "highlight": false
      },
      {
        "text": "goreng",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1239,
    "endFrame": 1293,
    "tokens": [
      {
        "text": "milikku",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "Ibu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1293,
    "endFrame": 1323,
    "tokens": [
      {
        "text": "isi",
        "highlight": false
      },
      {
        "text": "dompet",
        "highlight": true
      },
      {
        "text": "Bapak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1323,
    "endFrame": 1356,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "tersisa",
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
    "startFrame": 1356,
    "endFrame": 1396,
    "tokens": [
      {
        "text": "keping",
        "highlight": false
      },
      {
        "text": "recehan.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1407,
    "endFrame": 1425,
    "tokens": [
      {
        "text": "Dan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1431,
    "endFrame": 1460,
    "tokens": [
      {
        "text": "waktu",
        "highlight": false
      },
      {
        "text": "kami",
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
    "startFrame": 1460,
    "endFrame": 1481,
    "tokens": [
      {
        "text": "pulang",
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
    "startFrame": 1481,
    "endFrame": 1501,
    "tokens": [
      {
        "text": "lampu",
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
    "startFrame": 1501,
    "endFrame": 1537,
    "tokens": [
      {
        "text": "sore",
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
    "startFrame": 1537,
    "endFrame": 1565,
    "tokens": [
      {
        "text": "baru",
        "highlight": false
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "dengar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1565,
    "endFrame": 1599,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "suara",
        "highlight": false
      },
      {
        "text": "perut",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1599,
    "endFrame": 1616,
    "tokens": [
      {
        "text": "Bapak",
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
    "startFrame": 1616,
    "endFrame": 1669,
    "tokens": [
      {
        "text": "sebenarnya",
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
    "startFrame": 1669,
    "endFrame": 1704,
    "tokens": [
      {
        "text": "tapi",
        "highlight": false
      },
      {
        "text": "tangannya",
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
    "startFrame": 1704,
    "endFrame": 1763,
    "tokens": [
      {
        "text": "menggandengku",
        "highlight": true
      },
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "tersenyum.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1774,
    "endFrame": 1796,
    "tokens": [
      {
        "text": "Lima",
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
    "startFrame": 1796,
    "endFrame": 1839,
    "tokens": [
      {
        "text": "tahun",
        "highlight": false
      },
      {
        "text": "berlalu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1839,
    "endFrame": 1869,
    "tokens": [
      {
        "text": "Hari",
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
    "startFrame": 1869,
    "endFrame": 1905,
    "tokens": [
      {
        "text": "akhirnya",
        "highlight": false
      },
      {
        "text": "giliranku",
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
    "startFrame": 1905,
    "endFrame": 1941,
    "tokens": [
      {
        "text": "mengajak",
        "highlight": false
      },
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1941,
    "endFrame": 1964,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "tempat",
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
    "startFrame": 1964,
    "endFrame": 1996,
    "tokens": [
      {
        "text": "paling",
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
    "startFrame": 2005,
    "endFrame": 2028,
    "tokens": [
      {
        "text": "Sebelum",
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
    "startFrame": 2028,
    "endFrame": 2062,
    "tokens": [
      {
        "text": "sendokku",
        "highlight": false
      },
      {
        "text": "sendiri,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2062,
    "endFrame": 2096,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "geser",
        "highlight": false
      },
      {
        "text": "piring",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2096,
    "endFrame": 2134,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "penuh",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2134,
    "endFrame": 2151,
    "tokens": [
      {
        "text": "tepat",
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
    "startFrame": 2151,
    "endFrame": 2184,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "Bapak.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2189,
    "endFrame": 2224,
    "tokens": [
      {
        "text": "Hari",
        "highlight": false
      },
      {
        "text": "ini",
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
    "startFrame": 2224,
    "endFrame": 2246,
    "tokens": [
      {
        "text": "nggak",
        "highlight": false
      },
      {
        "text": "boleh",
        "highlight": false
      },
      {
        "text": "bilang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2246,
    "endFrame": 2272,
    "tokens": [
      {
        "text": "udah",
        "highlight": false
      },
      {
        "text": "kenyang",
        "highlight": true
      },
      {
        "text": "lagi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2272,
    "endFrame": 2303,
    "tokens": [
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Pak...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2311,
    "endFrame": 2346,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "dulu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2352,
    "endFrame": 2376,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "bukan",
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
    "startFrame": 2376,
    "endFrame": 2419,
    "tokens": [
      {
        "text": "makan",
        "highlight": false
      },
      {
        "text": "di",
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
    "startFrame": 2419,
    "endFrame": 2443,
    "tokens": [
      {
        "text": "Bapak",
        "highlight": false
      },
      {
        "text": "cuma",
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
    "startFrame": 2443,
    "endFrame": 2488,
    "tokens": [
      {
        "text": "menahan",
        "highlight": false
      },
      {
        "text": "lapar...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2488,
    "endFrame": 2516,
    "tokens": [
      {
        "text": "supaya",
        "highlight": false
      },
      {
        "text": "kami",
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
    "startFrame": 2516,
    "endFrame": 2558,
    "tokens": [
      {
        "text": "makan",
        "highlight": false
      },
      {
        "text": "enak",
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
    "startFrame": 2558,
    "endFrame": 2616,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "merasa",
        "highlight": false
      },
      {
        "text": "kekurangan.",
        "highlight": true
      }
    ]
  }
],
};
