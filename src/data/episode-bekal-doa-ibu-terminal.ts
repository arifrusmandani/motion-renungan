import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 35 (Engine V6 + Karakter V6.5 — Renungan Perantauan): "BEKAL DOA IBU DI TERMINAL" (G6 — Bahasa Indonesia tutur sepuh kalem)
 * - 3 Set 3D Baru: TerminalBusMalamPerantauanSet3D, KamarKosSempitPerantauSet3D, BungkusanSapuTanganCatatanMacroSet3D
 */
export const EPISODE_BEKAL_DOA_IBU_TERMINAL: EpisodeConfig = {
  id: 'BekalDoaIbuTerminal',
  title: {
    line1: 'BEKAL DOA IBU',
    line2: 'Di Terminal Malam',
  },
  coverThumbnail: {
    src: 'assets/covers/ep035-bg.jpg',
    badge: 'EP 35 • RENUNGAN PERANTAUAN',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/bekal-doa-ibu-terminal/vo.mp3',
  bgmSrc: 'assets/bekal-doa-ibu-terminal/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat membuka sapu tangan berisi tabungan & membaca catatan doa Ibu
  bgmSilenceRange: [2045, 2528],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..488): Terminal bus malam — Bus AKAP menyala, Ibu selipkan sapu tangan ke saku anak ===
    {
      id: 's01-terminal-bus-malam-ibu-berpesan',
      durationInFrames: 488,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terminalBusMalamPerantauanV4',
        lighting: 'v4TwilightStreetCinema',
        ep35BusDeparting: false,
        camFrom: [0.12, 1.66, 4.22],
        camTo: [0.04, 1.52, 3.18],
        camArcX: -0.06,
        lookFrom: [0.02, 1.32, 0.2],
        lookTo: [0.02, 1.3, 0.2],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-terminal-1',
            role: 'ibuDewasa',
            position: [-0.46, 0.08, 0.28],
            rotationY: 0.72,
            scale: 0.96,
            posture: 'stand',
            action: 'standOfferTissue',
            mood: 'moved',
            teary: true,
            blinkOffset: 18,
          },
          {
            id: 'anak-rantau-1',
            role: 'pemudaRantauJawa',
            position: [0.46, 0.08, 0.28],
            rotationY: -0.72,
            scale: 1.0,
            posture: 'stand',
            action: 'idle',
            wearBackpack: true,
            mood: 'thoughtful',
            headPitch: 0.08,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 2 (Global 488..672): DIALOG IBU DI TERMINAL — "Ini bawa ya, Le... jangan dibuka dulu sebelum sampai di sana ya, Nak." ===
    {
      id: 's02-dialog-ibu-pesan-sapu-tangan',
      durationInFrames: 184,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terminalBusMalamPerantauanV4',
        lighting: 'v4WarmPorchSanctuary',
        ep35BusDeparting: false,
        camFrom: [0.42, 1.38, 1.62],
        camTo: [0.18, 1.34, 1.25],
        camArcX: -0.02,
        lookFrom: [-0.46, 1.28, 0.28],
        lookTo: [-0.46, 1.28, 0.28],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-bicara-terminal-2',
            role: 'ibuDewasa',
            position: [-0.46, 0.08, 0.28],
            rotationY: 0.52,
            scale: 0.96,
            posture: 'stand',
            action: 'idle',
            speakingWindows: [[4, 176]],
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 3 (Global 672..1204): Anak melangkah menuju bus malam & bus mulai bergerak meninggalkan terminal ===
    {
      id: 's03-bus-malam-berangkat-meninggalkan-ibu',
      durationInFrames: 532,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'terminalBusMalamPerantauanV4',
        lighting: 'v4TwilightStreetCinema',
        ep35BusDeparting: true,
        camFrom: [0.05, 1.56, 3.25],
        camTo: [-0.15, 1.68, 4.15],
        camArcY: 0.04,
        lookFrom: [-0.25, 1.32, -0.35],
        lookTo: [-0.45, 1.35, -0.85],
        fov: 49,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-melepas-3',
            role: 'ibuDewasa',
            position: [-0.55, 0.08, 0.35],
            rotationY: Math.PI - 0.25,
            scale: 0.96,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 4 (Global 1192..1776, dissolve 12f -> 584f): SEBULAN MERANTAU — Lelah di kamar kos sempit, hampir menyerah ===
    {
      id: 's04-kamar-kos-sempit-lelah-merantau',
      durationInFrames: 584,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosSempitPerantauV4',
        lighting: 'v4NightPendantWarm',
        ep35ShowUnwrappedBundle: false,
        camFrom: [-1.15, 1.48, 1.68],
        camTo: [-0.45, 1.32, 1.05],
        camArcX: 0.05,
        lookFrom: [0.58, 1.02, -0.15],
        lookTo: [0.62, 1.04, -0.12],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-lelah-kos-4',
            role: 'pemudaRantauJawa',
            position: [0.65, 0.04, 0.05],
            rotationY: Math.PI - 0.55,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitSighLeanBack',
            wearBackpack: false,
            mood: 'thoughtful',
            headPitch: 0.16,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1776..2045): Membuka sapu tangan kain di atas meja kecil — kaget & dada sesak melihat isinya! ===
    {
      id: 's05-membuka-sapu-tangan-kaget-sesak',
      durationInFrames: 269,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosSempitPerantauV4',
        lighting: 'v4WarungDuskWarm',
        ep35ShowUnwrappedBundle: true,
        camFrom: [-0.45, 1.34, 0.92],
        camTo: [-0.18, 1.28, 0.62],
        camArcX: 0.02,
        lookFrom: [0.62, 1.08, 0.02],
        lookTo: [0.62, 1.08, 0.02],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-kaget-kos-5',
            role: 'pemudaRantauJawa',
            position: [0.65, 0.04, 0.05],
            rotationY: -0.78,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitIdle',
            wearBackpack: false,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 115, mood: 'surprised' },
            teary: true,
            headPitch: 0.18,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 6 (Global 2045..2528): TWIST MACRO + BGM SILENCE DROP + SUARA KENANGAN IBU — Uang tabungan & catatan doa! ===
    {
      id: 's06-macro-sapu-tangan-tabungan-catatan-ibu',
      durationInFrames: 483,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'bungkusanSapuTanganCatatanMacroV4',
        lighting: 'v4GoldenAfternoon',
        ep35HighlightNote: true,
        camFrom: [0.0, 0.68, 3.85],
        camTo: [0.0, -0.34, 3.45],
        camArcY: -0.02,
        lookFrom: [0.0, 0.65, 0.0],
        lookTo: [0.0, -0.34, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 7 (Global 2528..2885): Air mata pecah di kamar kos, memeluk bungkusan doa Ibu di dada ===
    {
      id: 's07-anak-menangis-haru-memeluk-doa-ibu',
      durationInFrames: 357,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosSempitPerantauV4',
        lighting: 'v4WarungDuskWarm',
        ep35ShowUnwrappedBundle: true,
        camFrom: [-0.62, 1.44, 1.25],
        camTo: [-0.32, 1.38, 0.92],
        camArcX: 0.02,
        lookFrom: [0.22, 1.24, -0.18],
        lookTo: [0.22, 1.24, -0.18],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-menangis-haru-7',
            role: 'pemudaRantauJawa',
            position: [0.22, 0, -0.18],
            rotationY: -0.58,
            scale: 1.0,
            posture: 'stand',
            action: 'standTouchChest',
            wearBackpack: false,
            mood: 'moved',
            teary: true,
            headPitch: 0.12,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2873..3224, dissolve 12f -> 351f): PENUTUP KUAT & HANGAT — Kembali tegar menatap malam perantauan ===
    {
      id: 's08-penutup-tegar-di-perantauan',
      durationInFrames: 351,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarKosSempitPerantauV4',
        lighting: 'v4GoldenAfternoon',
        ep35ShowUnwrappedBundle: true,
        camFrom: [-0.38, 1.46, 1.52],
        camTo: [-0.68, 1.56, 2.28],
        camArcY: 0.05,
        lookFrom: [0.28, 1.16, -0.35],
        lookTo: [0.22, 1.12, -0.45],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'anak-tegar-penutup-8',
            role: 'pemudaRantauJawa',
            position: [0.18, 0, -0.22],
            rotationY: -0.32,
            scale: 1.0,
            posture: 'stand',
            action: 'standTouchChest',
            wearBackpack: false,
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 26,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-terminal-idle-1',
      src: 'assets/bekal-doa-ibu-terminal/sfx/night_bus_terminal_idle.mp3',
      startFrame: 4,
      durationInFrames: 360,
      volume: 0.44,
    },
    {
      id: 'sfx-terminal-idle-2',
      src: 'assets/bekal-doa-ibu-terminal/sfx/night_bus_terminal_idle.mp3',
      startFrame: 364,
      durationInFrames: 360,
      volume: 0.38,
    },
    {
      id: 'sfx-bus-depart',
      src: 'assets/bekal-doa-ibu-terminal/sfx/bus_airbrake_departure.mp3',
      startFrame: 785,
      durationInFrames: 82,
      volume: 0.65,
    },
    {
      id: 'sfx-kos-crickets-1',
      src: 'assets/bekal-doa-ibu-terminal/sfx/quiet_kos_night_crickets.mp3',
      startFrame: 1200,
      durationInFrames: 360,
      volume: 0.44,
    },
    {
      id: 'sfx-kos-crickets-2',
      src: 'assets/bekal-doa-ibu-terminal/sfx/quiet_kos_night_crickets.mp3',
      startFrame: 1560,
      durationInFrames: 240,
      volume: 0.40,
    },
    {
      id: 'sfx-cloth-unwrap',
      src: 'assets/bekal-doa-ibu-terminal/sfx/cloth_handkerchief_unwrap.mp3',
      startFrame: 1786,
      durationInFrames: 76,
      volume: 0.78,
    },
    {
      id: 'sfx-note-unfold',
      src: 'assets/bekal-doa-ibu-terminal/sfx/paper_note_unfold_quiet.mp3',
      startFrame: 2215,
      durationInFrames: 66,
      volume: 0.85,
    },
    {
      id: 'sfx-kos-crickets-outro-1',
      src: 'assets/bekal-doa-ibu-terminal/sfx/quiet_kos_night_crickets.mp3',
      startFrame: 2535,
      durationInFrames: 360,
      volume: 0.44,
    },
    {
      id: 'sfx-kos-crickets-outro-2',
      src: 'assets/bekal-doa-ibu-terminal/sfx/quiet_kos_night_crickets.mp3',
      startFrame: 2895,
      durationInFrames: 330,
      volume: 0.42,
    },
  ],
  words: [
  {
    "text": "MALAM",
    "startFrame": 4,
    "endFrame": 16,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 16,
    "endFrame": 24
  },
  {
    "text": "DI",
    "startFrame": 24,
    "endFrame": 29
  },
  {
    "text": "TERMINAL",
    "startFrame": 29,
    "endFrame": 42,
    "highlight": true
  },
  {
    "text": "BUS",
    "startFrame": 42,
    "endFrame": 49,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 49,
    "endFrame": 53
  },
  {
    "text": "MULAI",
    "startFrame": 53,
    "endFrame": 61
  },
  {
    "text": "SEPI",
    "startFrame": 61,
    "endFrame": 87
  },
  {
    "text": "MESIN",
    "startFrame": 87,
    "endFrame": 96
  },
  {
    "text": "BUS",
    "startFrame": 96,
    "endFrame": 102,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 102,
    "endFrame": 113,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 113,
    "endFrame": 119
  },
  {
    "text": "AKAN",
    "startFrame": 119,
    "endFrame": 124
  },
  {
    "text": "MEMBAWAKU",
    "startFrame": 124,
    "endFrame": 138
  },
  {
    "text": "MERANTAU",
    "startFrame": 138,
    "endFrame": 162,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 162,
    "endFrame": 172
  },
  {
    "text": "TERDENGAR",
    "startFrame": 172,
    "endFrame": 187
  },
  {
    "text": "MENYALA",
    "startFrame": 187,
    "endFrame": 218
  },
  {
    "text": "TEPAT",
    "startFrame": 218,
    "endFrame": 231
  },
  {
    "text": "SEBELUM",
    "startFrame": 231,
    "endFrame": 240
  },
  {
    "text": "AKU",
    "startFrame": 240,
    "endFrame": 246
  },
  {
    "text": "NAIK",
    "startFrame": 246,
    "endFrame": 251
  },
  {
    "text": "TANGGA",
    "startFrame": 251,
    "endFrame": 260
  },
  {
    "text": "BUS",
    "startFrame": 260,
    "endFrame": 282,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 282,
    "endFrame": 291,
    "highlight": true
  },
  {
    "text": "BURU-BURU",
    "startFrame": 291,
    "endFrame": 309
  },
  {
    "text": "MERAIH",
    "startFrame": 309,
    "endFrame": 316
  },
  {
    "text": "TANGANKU",
    "startFrame": 316,
    "endFrame": 347
  },
  {
    "text": "LALU",
    "startFrame": 347,
    "endFrame": 356
  },
  {
    "text": "MENYELIPKAN",
    "startFrame": 356,
    "endFrame": 371
  },
  {
    "text": "SEBUAH",
    "startFrame": 371,
    "endFrame": 380
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 380,
    "endFrame": 391,
    "highlight": true
  },
  {
    "text": "KECIL",
    "startFrame": 391,
    "endFrame": 406
  },
  {
    "text": "DARI",
    "startFrame": 406,
    "endFrame": 413
  },
  {
    "text": "SAPU",
    "startFrame": 413,
    "endFrame": 419,
    "highlight": true
  },
  {
    "text": "TANGAN",
    "startFrame": 419,
    "endFrame": 427,
    "highlight": true
  },
  {
    "text": "KAIN",
    "startFrame": 427,
    "endFrame": 440
  },
  {
    "text": "KE",
    "startFrame": 440,
    "endFrame": 444
  },
  {
    "text": "DALAM",
    "startFrame": 444,
    "endFrame": 454
  },
  {
    "text": "SAKU",
    "startFrame": 454,
    "endFrame": 461,
    "highlight": true
  },
  {
    "text": "JAKETKU",
    "startFrame": 461,
    "endFrame": 480
  },
  {
    "text": "INI",
    "startFrame": 492,
    "endFrame": 500
  },
  {
    "text": "BAWA",
    "startFrame": 500,
    "endFrame": 510
  },
  {
    "text": "YA",
    "startFrame": 510,
    "endFrame": 518
  },
  {
    "text": "LE",
    "startFrame": 518,
    "endFrame": 537,
    "highlight": true
  },
  {
    "text": "SIMPAN",
    "startFrame": 537,
    "endFrame": 548
  },
  {
    "text": "BAIK-BAIK",
    "startFrame": 548,
    "endFrame": 560
  },
  {
    "text": "DI",
    "startFrame": 560,
    "endFrame": 563
  },
  {
    "text": "SAKU",
    "startFrame": 563,
    "endFrame": 584,
    "highlight": true
  },
  {
    "text": "JANGAN",
    "startFrame": 584,
    "endFrame": 591
  },
  {
    "text": "DIBUKA",
    "startFrame": 591,
    "endFrame": 601,
    "highlight": true
  },
  {
    "text": "DULU",
    "startFrame": 601,
    "endFrame": 610
  },
  {
    "text": "SEBELUM",
    "startFrame": 610,
    "endFrame": 619
  },
  {
    "text": "KAMU",
    "startFrame": 619,
    "endFrame": 627
  },
  {
    "text": "SAMPAI",
    "startFrame": 627,
    "endFrame": 633
  },
  {
    "text": "DI",
    "startFrame": 633,
    "endFrame": 637
  },
  {
    "text": "SANA",
    "startFrame": 637,
    "endFrame": 646
  },
  {
    "text": "YA",
    "startFrame": 646,
    "endFrame": 650
  },
  {
    "text": "NAK",
    "startFrame": 650,
    "endFrame": 666,
    "highlight": true
  },
  {
    "text": "WAKTU",
    "startFrame": 677,
    "endFrame": 688
  },
  {
    "text": "ITU",
    "startFrame": 688,
    "endFrame": 702
  },
  {
    "text": "AKU",
    "startFrame": 702,
    "endFrame": 707
  },
  {
    "text": "CUMA",
    "startFrame": 707,
    "endFrame": 714
  },
  {
    "text": "MENGANGGUK",
    "startFrame": 714,
    "endFrame": 729
  },
  {
    "text": "PELAN",
    "startFrame": 729,
    "endFrame": 756
  },
  {
    "text": "DALAM",
    "startFrame": 756,
    "endFrame": 767
  },
  {
    "text": "HATIKU",
    "startFrame": 767,
    "endFrame": 791
  },
  {
    "text": "AKU",
    "startFrame": 791,
    "endFrame": 796
  },
  {
    "text": "MENGIRA",
    "startFrame": 796,
    "endFrame": 808
  },
  {
    "text": "ITU",
    "startFrame": 808,
    "endFrame": 816
  },
  {
    "text": "PALING",
    "startFrame": 816,
    "endFrame": 827
  },
  {
    "text": "CUMA",
    "startFrame": 827,
    "endFrame": 835
  },
  {
    "text": "UANG",
    "startFrame": 835,
    "endFrame": 844,
    "highlight": true
  },
  {
    "text": "RECEH",
    "startFrame": 844,
    "endFrame": 852,
    "highlight": true
  },
  {
    "text": "SISA",
    "startFrame": 852,
    "endFrame": 858
  },
  {
    "text": "KEMBALIAN",
    "startFrame": 858,
    "endFrame": 886
  },
  {
    "text": "ATAU",
    "startFrame": 886,
    "endFrame": 893
  },
  {
    "text": "SEKADAR",
    "startFrame": 893,
    "endFrame": 904
  },
  {
    "text": "BEKAL",
    "startFrame": 904,
    "endFrame": 911
  },
  {
    "text": "KECIL",
    "startFrame": 911,
    "endFrame": 921
  },
  {
    "text": "DARI",
    "startFrame": 921,
    "endFrame": 926
  },
  {
    "text": "KAMPUNG",
    "startFrame": 926,
    "endFrame": 957,
    "highlight": true
  },
  {
    "text": "SESAMPAINYA",
    "startFrame": 957,
    "endFrame": 976
  },
  {
    "text": "DI",
    "startFrame": 976,
    "endFrame": 978
  },
  {
    "text": "KOTA",
    "startFrame": 978,
    "endFrame": 986
  },
  {
    "text": "PERANTAUAN",
    "startFrame": 986,
    "endFrame": 1016,
    "highlight": true
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 1016,
    "endFrame": 1031,
    "highlight": true
  },
  {
    "text": "SAPU",
    "startFrame": 1031,
    "endFrame": 1037,
    "highlight": true
  },
  {
    "text": "TANGAN",
    "startFrame": 1037,
    "endFrame": 1048,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1048,
    "endFrame": 1055
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1055,
    "endFrame": 1068
  },
  {
    "text": "KUTARUH",
    "startFrame": 1068,
    "endFrame": 1079
  },
  {
    "text": "BEGITU",
    "startFrame": 1079,
    "endFrame": 1092
  },
  {
    "text": "SAJA",
    "startFrame": 1092,
    "endFrame": 1102
  },
  {
    "text": "DI",
    "startFrame": 1102,
    "endFrame": 1107
  },
  {
    "text": "DASAR",
    "startFrame": 1107,
    "endFrame": 1115
  },
  {
    "text": "TAS",
    "startFrame": 1115,
    "endFrame": 1132
  },
  {
    "text": "DAN",
    "startFrame": 1132,
    "endFrame": 1136
  },
  {
    "text": "HAMPIR",
    "startFrame": 1136,
    "endFrame": 1148
  },
  {
    "text": "TERLUPAKAN",
    "startFrame": 1148,
    "endFrame": 1182,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 1198,
    "endFrame": 1211
  },
  {
    "text": "SEBULAN",
    "startFrame": 1211,
    "endFrame": 1223,
    "highlight": true
  },
  {
    "text": "BERLALU",
    "startFrame": 1223,
    "endFrame": 1251
  },
  {
    "text": "MALAM",
    "startFrame": 1251,
    "endFrame": 1260,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1260,
    "endFrame": 1273
  },
  {
    "text": "AKU",
    "startFrame": 1273,
    "endFrame": 1280
  },
  {
    "text": "DUDUK",
    "startFrame": 1280,
    "endFrame": 1289
  },
  {
    "text": "TERDIAM",
    "startFrame": 1289,
    "endFrame": 1304
  },
  {
    "text": "DI",
    "startFrame": 1304,
    "endFrame": 1309
  },
  {
    "text": "KAMAR",
    "startFrame": 1309,
    "endFrame": 1316,
    "highlight": true
  },
  {
    "text": "KOS",
    "startFrame": 1316,
    "endFrame": 1322,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1322,
    "endFrame": 1327
  },
  {
    "text": "SEMPIT",
    "startFrame": 1327,
    "endFrame": 1358,
    "highlight": true
  },
  {
    "text": "BADANKU",
    "startFrame": 1358,
    "endFrame": 1374
  },
  {
    "text": "LELAH",
    "startFrame": 1374,
    "endFrame": 1387,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 1387,
    "endFrame": 1411
  },
  {
    "text": "PEKERJAAN",
    "startFrame": 1411,
    "endFrame": 1428
  },
  {
    "text": "BELUM",
    "startFrame": 1428,
    "endFrame": 1432
  },
  {
    "text": "LANCAR",
    "startFrame": 1432,
    "endFrame": 1463
  },
  {
    "text": "DAN",
    "startFrame": 1463,
    "endFrame": 1469
  },
  {
    "text": "TANGGAL",
    "startFrame": 1469,
    "endFrame": 1480
  },
  {
    "text": "GAJIAN",
    "startFrame": 1480,
    "endFrame": 1494,
    "highlight": true
  },
  {
    "text": "MASIH",
    "startFrame": 1494,
    "endFrame": 1503
  },
  {
    "text": "JAUH",
    "startFrame": 1503,
    "endFrame": 1540,
    "highlight": true
  },
  {
    "text": "RASANYA",
    "startFrame": 1540,
    "endFrame": 1556
  },
  {
    "text": "INGIN",
    "startFrame": 1556,
    "endFrame": 1567
  },
  {
    "text": "SEKALI",
    "startFrame": 1567,
    "endFrame": 1576
  },
  {
    "text": "MENYERAH",
    "startFrame": 1576,
    "endFrame": 1587,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1587,
    "endFrame": 1591
  },
  {
    "text": "PULANG",
    "startFrame": 1591,
    "endFrame": 1614,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 1627,
    "endFrame": 1638
  },
  {
    "text": "MEROGOH",
    "startFrame": 1638,
    "endFrame": 1650
  },
  {
    "text": "DASAR",
    "startFrame": 1650,
    "endFrame": 1658
  },
  {
    "text": "TAS",
    "startFrame": 1658,
    "endFrame": 1680
  },
  {
    "text": "JEMARIKU",
    "startFrame": 1680,
    "endFrame": 1698
  },
  {
    "text": "MENYENTUH",
    "startFrame": 1698,
    "endFrame": 1711
  },
  {
    "text": "BUNGKUSAN",
    "startFrame": 1711,
    "endFrame": 1728,
    "highlight": true
  },
  {
    "text": "SAPU",
    "startFrame": 1728,
    "endFrame": 1736,
    "highlight": true
  },
  {
    "text": "TANGAN",
    "startFrame": 1736,
    "endFrame": 1744,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 1744,
    "endFrame": 1750
  },
  {
    "text": "IBU",
    "startFrame": 1750,
    "endFrame": 1760,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1760,
    "endFrame": 1769
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 1782,
    "endFrame": 1804
  },
  {
    "text": "KUBUKA",
    "startFrame": 1804,
    "endFrame": 1822
  },
  {
    "text": "IKATAN",
    "startFrame": 1822,
    "endFrame": 1833
  },
  {
    "text": "KAINNYA",
    "startFrame": 1833,
    "endFrame": 1847
  },
  {
    "text": "DI",
    "startFrame": 1847,
    "endFrame": 1852
  },
  {
    "text": "ATAS",
    "startFrame": 1852,
    "endFrame": 1858
  },
  {
    "text": "MEJA",
    "startFrame": 1858,
    "endFrame": 1864
  },
  {
    "text": "KECIL",
    "startFrame": 1864,
    "endFrame": 1896
  },
  {
    "text": "SEKETIKA",
    "startFrame": 1896,
    "endFrame": 1917
  },
  {
    "text": "DADAKU",
    "startFrame": 1917,
    "endFrame": 1930
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1930,
    "endFrame": 1942
  },
  {
    "text": "SESAK",
    "startFrame": 1942,
    "endFrame": 1971,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1971,
    "endFrame": 1973
  },
  {
    "text": "DALAMNYA",
    "startFrame": 1973,
    "endFrame": 1989
  },
  {
    "text": "TERNYATA",
    "startFrame": 1989,
    "endFrame": 2002
  },
  {
    "text": "BUKAN",
    "startFrame": 2002,
    "endFrame": 2009
  },
  {
    "text": "UANG",
    "startFrame": 2009,
    "endFrame": 2020,
    "highlight": true
  },
  {
    "text": "RECEH",
    "startFrame": 2020,
    "endFrame": 2044,
    "highlight": true
  },
  {
    "text": "MELAINKAN",
    "startFrame": 2044,
    "endFrame": 2064
  },
  {
    "text": "SELURUH",
    "startFrame": 2064,
    "endFrame": 2081
  },
  {
    "text": "UANG",
    "startFrame": 2081,
    "endFrame": 2087,
    "highlight": true
  },
  {
    "text": "TABUNGAN",
    "startFrame": 2087,
    "endFrame": 2100,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 2100,
    "endFrame": 2116,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2116,
    "endFrame": 2119
  },
  {
    "text": "DILIPAT",
    "startFrame": 2119,
    "endFrame": 2136
  },
  {
    "text": "SANGAT",
    "startFrame": 2136,
    "endFrame": 2148
  },
  {
    "text": "RAPI",
    "startFrame": 2148,
    "endFrame": 2171,
    "highlight": true
  },
  {
    "text": "BERSAMA",
    "startFrame": 2171,
    "endFrame": 2186
  },
  {
    "text": "SECARIK",
    "startFrame": 2186,
    "endFrame": 2194
  },
  {
    "text": "KERTAS",
    "startFrame": 2194,
    "endFrame": 2209,
    "highlight": true
  },
  {
    "text": "BERTULISAN",
    "startFrame": 2209,
    "endFrame": 2226
  },
  {
    "text": "TANGAN",
    "startFrame": 2226,
    "endFrame": 2236,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2236,
    "endFrame": 2243
  },
  {
    "text": "SEDIKIT",
    "startFrame": 2243,
    "endFrame": 2256
  },
  {
    "text": "GEMETAR",
    "startFrame": 2256,
    "endFrame": 2284,
    "highlight": true
  },
  {
    "text": "KALAU",
    "startFrame": 2299,
    "endFrame": 2307
  },
  {
    "text": "KANGEN",
    "startFrame": 2307,
    "endFrame": 2317,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 2317,
    "endFrame": 2344,
    "highlight": true
  },
  {
    "text": "MAKAN",
    "startFrame": 2344,
    "endFrame": 2353,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2353,
    "endFrame": 2357
  },
  {
    "text": "KENYANG",
    "startFrame": 2357,
    "endFrame": 2368,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 2368,
    "endFrame": 2373
  },
  {
    "text": "LE",
    "startFrame": 2373,
    "endFrame": 2394,
    "highlight": true
  },
  {
    "text": "JANGAN",
    "startFrame": 2394,
    "endFrame": 2402
  },
  {
    "text": "LUPA",
    "startFrame": 2402,
    "endFrame": 2408
  },
  {
    "text": "SHOLAT",
    "startFrame": 2408,
    "endFrame": 2428,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 2442,
    "endFrame": 2449,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2449,
    "endFrame": 2453
  },
  {
    "text": "SINI",
    "startFrame": 2453,
    "endFrame": 2466
  },
  {
    "text": "SELALU",
    "startFrame": 2466,
    "endFrame": 2482
  },
  {
    "text": "MENDOAKAN",
    "startFrame": 2482,
    "endFrame": 2497,
    "highlight": true
  },
  {
    "text": "KAMU",
    "startFrame": 2497,
    "endFrame": 2517
  },
  {
    "text": "AIR",
    "startFrame": 2533,
    "endFrame": 2541,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 2541,
    "endFrame": 2556,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2556,
    "endFrame": 2567
  },
  {
    "text": "PECAH",
    "startFrame": 2567,
    "endFrame": 2579,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2579,
    "endFrame": 2584
  },
  {
    "text": "KAMAR",
    "startFrame": 2584,
    "endFrame": 2591,
    "highlight": true
  },
  {
    "text": "KOS",
    "startFrame": 2591,
    "endFrame": 2599,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2599,
    "endFrame": 2606
  },
  {
    "text": "SUNYI",
    "startFrame": 2606,
    "endFrame": 2617
  },
  {
    "text": "MALAM",
    "startFrame": 2617,
    "endFrame": 2628,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2628,
    "endFrame": 2649
  },
  {
    "text": "MEMELUK",
    "startFrame": 2649,
    "endFrame": 2665,
    "highlight": true
  },
  {
    "text": "SAPU",
    "startFrame": 2665,
    "endFrame": 2671,
    "highlight": true
  },
  {
    "text": "TANGAN",
    "startFrame": 2671,
    "endFrame": 2679,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 2679,
    "endFrame": 2688,
    "highlight": true
  },
  {
    "text": "ERAT-ERAT",
    "startFrame": 2688,
    "endFrame": 2709
  },
  {
    "text": "DI",
    "startFrame": 2709,
    "endFrame": 2713
  },
  {
    "text": "DADAKU",
    "startFrame": 2713,
    "endFrame": 2744
  },
  {
    "text": "TERNYATA",
    "startFrame": 2744,
    "endFrame": 2762
  },
  {
    "text": "SEBERAT",
    "startFrame": 2762,
    "endFrame": 2777
  },
  {
    "text": "APA",
    "startFrame": 2777,
    "endFrame": 2784
  },
  {
    "text": "PUN",
    "startFrame": 2784,
    "endFrame": 2794
  },
  {
    "text": "HARI",
    "startFrame": 2794,
    "endFrame": 2799
  },
  {
    "text": "DI",
    "startFrame": 2799,
    "endFrame": 2804
  },
  {
    "text": "TANAH",
    "startFrame": 2804,
    "endFrame": 2813
  },
  {
    "text": "RANTAU",
    "startFrame": 2813,
    "endFrame": 2839,
    "highlight": true
  },
  {
    "text": "KITA",
    "startFrame": 2839,
    "endFrame": 2846
  },
  {
    "text": "TIDAK",
    "startFrame": 2846,
    "endFrame": 2855
  },
  {
    "text": "PERNAH",
    "startFrame": 2855,
    "endFrame": 2866
  },
  {
    "text": "BENAR-BENAR",
    "startFrame": 2866,
    "endFrame": 2883
  },
  {
    "text": "BERJUANG",
    "startFrame": 2883,
    "endFrame": 2897
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2897,
    "endFrame": 2928,
    "highlight": true
  },
  {
    "text": "JIKA",
    "startFrame": 2928,
    "endFrame": 2937
  },
  {
    "text": "MALAM",
    "startFrame": 2937,
    "endFrame": 2946,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 2946,
    "endFrame": 2955
  },
  {
    "text": "KAMU",
    "startFrame": 2955,
    "endFrame": 2962
  },
  {
    "text": "SEDANG",
    "startFrame": 2962,
    "endFrame": 2971
  },
  {
    "text": "LELAH",
    "startFrame": 2971,
    "endFrame": 2981,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2981,
    "endFrame": 2984
  },
  {
    "text": "PERANTAUAN",
    "startFrame": 2984,
    "endFrame": 3017,
    "highlight": true
  },
  {
    "text": "KUATKANLAH",
    "startFrame": 3017,
    "endFrame": 3037,
    "highlight": true
  },
  {
    "text": "LANGKAHMU",
    "startFrame": 3037,
    "endFrame": 3068
  },
  {
    "text": "KARENA",
    "startFrame": 3068,
    "endFrame": 3075
  },
  {
    "text": "SELALU",
    "startFrame": 3075,
    "endFrame": 3094
  },
  {
    "text": "ADA",
    "startFrame": 3094,
    "endFrame": 3099
  },
  {
    "text": "DOA",
    "startFrame": 3099,
    "endFrame": 3106,
    "highlight": true
  },
  {
    "text": "IBU",
    "startFrame": 3106,
    "endFrame": 3117,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 3117,
    "endFrame": 3124
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 3124,
    "endFrame": 3145
  },
  {
    "text": "MENJAGAMU",
    "startFrame": 3145,
    "endFrame": 3164,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 3164,
    "endFrame": 3171
  },
  {
    "text": "JAUH",
    "startFrame": 3171,
    "endFrame": 3188,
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
        "text": "Malam",
        "highlight": true
      },
      {
        "text": "itu",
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
    "startFrame": 29,
    "endFrame": 53,
    "tokens": [
      {
        "text": "terminal",
        "highlight": true
      },
      {
        "text": "bus",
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
    "startFrame": 53,
    "endFrame": 87,
    "tokens": [
      {
        "text": "mulai",
        "highlight": false
      },
      {
        "text": "sepi,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 87,
    "endFrame": 113,
    "tokens": [
      {
        "text": "mesin",
        "highlight": false
      },
      {
        "text": "bus",
        "highlight": true
      },
      {
        "text": "malam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 113,
    "endFrame": 138,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "akan",
        "highlight": false
      },
      {
        "text": "membawaku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 138,
    "endFrame": 172,
    "tokens": [
      {
        "text": "merantau",
        "highlight": true
      },
      {
        "text": "sudah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 172,
    "endFrame": 218,
    "tokens": [
      {
        "text": "terdengar",
        "highlight": false
      },
      {
        "text": "menyala.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 218,
    "endFrame": 246,
    "tokens": [
      {
        "text": "Tepat",
        "highlight": false
      },
      {
        "text": "sebelum",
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
    "startFrame": 246,
    "endFrame": 282,
    "tokens": [
      {
        "text": "naik",
        "highlight": false
      },
      {
        "text": "tangga",
        "highlight": false
      },
      {
        "text": "bus,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 282,
    "endFrame": 309,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "buru-buru",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 309,
    "endFrame": 347,
    "tokens": [
      {
        "text": "meraih",
        "highlight": false
      },
      {
        "text": "tanganku...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 347,
    "endFrame": 380,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "menyelipkan",
        "highlight": false
      },
      {
        "text": "sebuah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 380,
    "endFrame": 413,
    "tokens": [
      {
        "text": "bungkusan",
        "highlight": true
      },
      {
        "text": "kecil",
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
    "startFrame": 413,
    "endFrame": 440,
    "tokens": [
      {
        "text": "sapu",
        "highlight": true
      },
      {
        "text": "tangan",
        "highlight": true
      },
      {
        "text": "kain",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 440,
    "endFrame": 454,
    "tokens": [
      {
        "text": "ke",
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
    "startFrame": 454,
    "endFrame": 486,
    "tokens": [
      {
        "text": "saku",
        "highlight": true
      },
      {
        "text": "jaketku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 492,
    "endFrame": 537,
    "tokens": [
      {
        "text": "Ini",
        "highlight": false
      },
      {
        "text": "bawa",
        "highlight": false
      },
      {
        "text": "ya,",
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
    "startFrame": 537,
    "endFrame": 560,
    "tokens": [
      {
        "text": "simpan",
        "highlight": false
      },
      {
        "text": "baik-baik",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 560,
    "endFrame": 584,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "saku.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 584,
    "endFrame": 610,
    "tokens": [
      {
        "text": "Jangan",
        "highlight": false
      },
      {
        "text": "dibuka",
        "highlight": true
      },
      {
        "text": "dulu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 610,
    "endFrame": 633,
    "tokens": [
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "kamu",
        "highlight": false
      },
      {
        "text": "sampai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 633,
    "endFrame": 646,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sana",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 646,
    "endFrame": 672,
    "tokens": [
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Nak.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 677,
    "endFrame": 707,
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
        "text": "aku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 707,
    "endFrame": 756,
    "tokens": [
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "mengangguk",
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
    "startFrame": 756,
    "endFrame": 791,
    "tokens": [
      {
        "text": "Dalam",
        "highlight": false
      },
      {
        "text": "hatiku,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 791,
    "endFrame": 816,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "mengira",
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
    "startFrame": 816,
    "endFrame": 844,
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
        "text": "uang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 844,
    "endFrame": 886,
    "tokens": [
      {
        "text": "receh",
        "highlight": true
      },
      {
        "text": "sisa",
        "highlight": false
      },
      {
        "text": "kembalian",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 886,
    "endFrame": 911,
    "tokens": [
      {
        "text": "atau",
        "highlight": false
      },
      {
        "text": "sekadar",
        "highlight": false
      },
      {
        "text": "bekal",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 911,
    "endFrame": 957,
    "tokens": [
      {
        "text": "kecil",
        "highlight": false
      },
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "kampung.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 957,
    "endFrame": 978,
    "tokens": [
      {
        "text": "Sesampainya",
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
    "startFrame": 978,
    "endFrame": 1016,
    "tokens": [
      {
        "text": "kota",
        "highlight": false
      },
      {
        "text": "perantauan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1016,
    "endFrame": 1048,
    "tokens": [
      {
        "text": "bungkusan",
        "highlight": true
      },
      {
        "text": "sapu",
        "highlight": true
      },
      {
        "text": "tangan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1048,
    "endFrame": 1079,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "kutaruh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1079,
    "endFrame": 1107,
    "tokens": [
      {
        "text": "begitu",
        "highlight": false
      },
      {
        "text": "saja",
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
    "startFrame": 1107,
    "endFrame": 1136,
    "tokens": [
      {
        "text": "dasar",
        "highlight": false
      },
      {
        "text": "tas",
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
    "startFrame": 1136,
    "endFrame": 1188,
    "tokens": [
      {
        "text": "hampir",
        "highlight": false
      },
      {
        "text": "terlupakan.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1198,
    "endFrame": 1251,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "sebulan",
        "highlight": true
      },
      {
        "text": "berlalu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1251,
    "endFrame": 1280,
    "tokens": [
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "itu",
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
    "startFrame": 1280,
    "endFrame": 1309,
    "tokens": [
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "terdiam",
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
    "startFrame": 1309,
    "endFrame": 1322,
    "tokens": [
      {
        "text": "kamar",
        "highlight": true
      },
      {
        "text": "kos",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1322,
    "endFrame": 1358,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sempit.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1358,
    "endFrame": 1411,
    "tokens": [
      {
        "text": "Badanku",
        "highlight": false
      },
      {
        "text": "lelah",
        "highlight": true
      },
      {
        "text": "sekali,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1411,
    "endFrame": 1463,
    "tokens": [
      {
        "text": "pekerjaan",
        "highlight": false
      },
      {
        "text": "belum",
        "highlight": false
      },
      {
        "text": "lancar,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1463,
    "endFrame": 1494,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "tanggal",
        "highlight": false
      },
      {
        "text": "gajian",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1494,
    "endFrame": 1540,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "jauh...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1540,
    "endFrame": 1576,
    "tokens": [
      {
        "text": "rasanya",
        "highlight": false
      },
      {
        "text": "ingin",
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
    "startFrame": 1576,
    "endFrame": 1620,
    "tokens": [
      {
        "text": "menyerah",
        "highlight": true
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "pulang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1627,
    "endFrame": 1650,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "merogoh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1650,
    "endFrame": 1680,
    "tokens": [
      {
        "text": "dasar",
        "highlight": false
      },
      {
        "text": "tas,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1680,
    "endFrame": 1728,
    "tokens": [
      {
        "text": "jemariku",
        "highlight": false
      },
      {
        "text": "menyentuh",
        "highlight": false
      },
      {
        "text": "bungkusan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1728,
    "endFrame": 1750,
    "tokens": [
      {
        "text": "sapu",
        "highlight": true
      },
      {
        "text": "tangan",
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
    "startFrame": 1750,
    "endFrame": 1775,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "itu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1782,
    "endFrame": 1833,
    "tokens": [
      {
        "text": "Pelan-pelan",
        "highlight": false
      },
      {
        "text": "kubuka",
        "highlight": false
      },
      {
        "text": "ikatan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1833,
    "endFrame": 1858,
    "tokens": [
      {
        "text": "kainnya",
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
    "startFrame": 1858,
    "endFrame": 1896,
    "tokens": [
      {
        "text": "meja",
        "highlight": false
      },
      {
        "text": "kecil.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1896,
    "endFrame": 1930,
    "tokens": [
      {
        "text": "Seketika",
        "highlight": false
      },
      {
        "text": "dadaku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1930,
    "endFrame": 1971,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "sesak...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1971,
    "endFrame": 2002,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dalamnya",
        "highlight": false
      },
      {
        "text": "ternyata",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2002,
    "endFrame": 2044,
    "tokens": [
      {
        "text": "bukan",
        "highlight": false
      },
      {
        "text": "uang",
        "highlight": true
      },
      {
        "text": "receh,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2044,
    "endFrame": 2087,
    "tokens": [
      {
        "text": "melainkan",
        "highlight": false
      },
      {
        "text": "seluruh",
        "highlight": false
      },
      {
        "text": "uang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2087,
    "endFrame": 2119,
    "tokens": [
      {
        "text": "tabungan",
        "highlight": true
      },
      {
        "text": "Ibu",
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
    "startFrame": 2119,
    "endFrame": 2171,
    "tokens": [
      {
        "text": "dilipat",
        "highlight": false
      },
      {
        "text": "sangat",
        "highlight": false
      },
      {
        "text": "rapi,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2171,
    "endFrame": 2209,
    "tokens": [
      {
        "text": "bersama",
        "highlight": false
      },
      {
        "text": "secarik",
        "highlight": false
      },
      {
        "text": "kertas",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2209,
    "endFrame": 2243,
    "tokens": [
      {
        "text": "bertulisan",
        "highlight": false
      },
      {
        "text": "tangan",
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
    "startFrame": 2243,
    "endFrame": 2290,
    "tokens": [
      {
        "text": "sedikit",
        "highlight": false
      },
      {
        "text": "gemetar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2299,
    "endFrame": 2344,
    "tokens": [
      {
        "text": "Kalau",
        "highlight": false
      },
      {
        "text": "kangen",
        "highlight": true
      },
      {
        "text": "rumah,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2344,
    "endFrame": 2368,
    "tokens": [
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "kenyang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2368,
    "endFrame": 2394,
    "tokens": [
      {
        "text": "ya,",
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
    "startFrame": 2394,
    "endFrame": 2434,
    "tokens": [
      {
        "text": "jangan",
        "highlight": false
      },
      {
        "text": "lupa",
        "highlight": false
      },
      {
        "text": "sholat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2442,
    "endFrame": 2466,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sini",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2466,
    "endFrame": 2523,
    "tokens": [
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "mendoakan",
        "highlight": true
      },
      {
        "text": "kamu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2533,
    "endFrame": 2567,
    "tokens": [
      {
        "text": "Air",
        "highlight": true
      },
      {
        "text": "mataku",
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
    "startFrame": 2567,
    "endFrame": 2591,
    "tokens": [
      {
        "text": "pecah",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kamar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2591,
    "endFrame": 2617,
    "tokens": [
      {
        "text": "kos",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sunyi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2617,
    "endFrame": 2649,
    "tokens": [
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
    "startFrame": 2649,
    "endFrame": 2671,
    "tokens": [
      {
        "text": "memeluk",
        "highlight": true
      },
      {
        "text": "sapu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2671,
    "endFrame": 2709,
    "tokens": [
      {
        "text": "tangan",
        "highlight": true
      },
      {
        "text": "Ibu",
        "highlight": true
      },
      {
        "text": "erat-erat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2709,
    "endFrame": 2744,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dadaku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2744,
    "endFrame": 2784,
    "tokens": [
      {
        "text": "Ternyata",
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
    "startFrame": 2784,
    "endFrame": 2804,
    "tokens": [
      {
        "text": "pun",
        "highlight": false
      },
      {
        "text": "hari",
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
    "startFrame": 2804,
    "endFrame": 2839,
    "tokens": [
      {
        "text": "tanah",
        "highlight": false
      },
      {
        "text": "rantau...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2839,
    "endFrame": 2866,
    "tokens": [
      {
        "text": "kita",
        "highlight": false
      },
      {
        "text": "tidak",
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
    "startFrame": 2866,
    "endFrame": 2928,
    "tokens": [
      {
        "text": "benar-benar",
        "highlight": false
      },
      {
        "text": "berjuang",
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
    "startFrame": 2928,
    "endFrame": 2955,
    "tokens": [
      {
        "text": "Jika",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "ini",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2955,
    "endFrame": 2981,
    "tokens": [
      {
        "text": "kamu",
        "highlight": false
      },
      {
        "text": "sedang",
        "highlight": false
      },
      {
        "text": "lelah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2981,
    "endFrame": 3017,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "perantauan,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3017,
    "endFrame": 3068,
    "tokens": [
      {
        "text": "kuatkanlah",
        "highlight": true
      },
      {
        "text": "langkahmu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3068,
    "endFrame": 3099,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "selalu",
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
    "startFrame": 3099,
    "endFrame": 3124,
    "tokens": [
      {
        "text": "doa",
        "highlight": true
      },
      {
        "text": "ibu",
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
    "startFrame": 3124,
    "endFrame": 3164,
    "tokens": [
      {
        "text": "diam-diam",
        "highlight": false
      },
      {
        "text": "menjagamu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3164,
    "endFrame": 3202,
    "tokens": [
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "jauh.",
        "highlight": true
      }
    ]
  }
],
};
