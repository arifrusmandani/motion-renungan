import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 15 (Sinematik V4 Dynamic Motion): "KAKEK YANG SELALU MINTA DIAJARI HP" (A2)
 * - 3 Set 3D Hidup: Ruang Tamu Sore Kakek -> Kamar Rumah Sakit -> Macro HP Flip-Case (Catatan Tangan, Galeri 148 Foto, Draft WA)
 */
export const EPISODE_HP_LAMA_KAKEK: EpisodeConfig = {
  id: 'HpLamaKakek',
  title: {
    line1: 'HP LAMA KAKEK',
    line2: 'Pesan yang Belum Terkirim',
  },
  coverThumbnail: {
    src: 'assets/covers/ep015-bg.png',
    badge: 'EP 15 • RENUNGAN KELUARGA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/hp-lama-kakek/vo.mp3',
  bgmSrc: 'assets/hp-lama-kakek/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat galeri 148 foto & draft pesan "Kakek bangga sekali sama kamu" terbuka
  bgmSilenceRange: [1607, 2359],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..167): Kakek menyodorkan HP tuanya minta diajari ===
    {
      id: 's01-kakek-sodorkan-hp-tua',
      durationInFrames: 167,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKakekSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep15PhoneClosedOnTable: false,
        camFrom: [0.08, 1.38, 2.58],
        camTo: [-0.04, 1.3, 2.15],
        camArcX: 0.08,
        lookFrom: [-0.05, 0.94, -0.15],
        lookTo: [-0.12, 0.94, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kakek-minta-ajar-1',
            role: 'kakekTua',
            position: [-0.42, 0, -0.18],
            rotationY: 0.35,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'flipPhone',
            mood: 'warmSmile',
            headYaw: 0.28,
            blinkOffset: 16,
          },
          {
            id: 'cucu-duduk-santai-1',
            role: 'anakDewasa',
            position: [0.42, 0, -0.18],
            rotationY: -0.32,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            headYaw: -0.24,
            blinkOffset: 44,
          },
        ],
      },
    },

    // === SHOT 2 (Global 167..369): Minta diajari kirim foto berkali-kali ===
    {
      id: 's02-cucu-tunjuk-cepat-bosan',
      durationInFrames: 202,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKakekSoreV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [0.52, 1.28, 1.88],
        camTo: [0.35, 1.22, 1.56],
        camArcY: 0.04,
        lookFrom: [-0.08, 0.92, -0.16],
        lookTo: [-0.1, 0.92, -0.16],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kakek-perhatikan-pelan',
            role: 'kakekTua',
            position: [-0.42, 0, -0.18],
            rotationY: 0.42,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'flipPhone',
            mood: 'thoughtful',
            headPitch: 0.16,
            headYaw: 0.2,
            blinkOffset: 24,
          },
          {
            id: 'cucu-tunjuk-cepat',
            role: 'anakDewasa',
            position: [0.42, 0, -0.18],
            rotationY: -0.45,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitPointImpatient',
            mood: 'thoughtful',
            headYaw: -0.28,
            blinkOffset: 52,
          },
        ],
      },
    },

    // === SHOT 3 (Global 369..637): Cucu capek kerja, nada bicara naik kesal ===
    {
      id: 's03-cucu-hela-napas-kesal',
      durationInFrames: 268,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKakekSoreV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [-0.28, 1.24, 1.52],
        camTo: [-0.14, 1.2, 1.26],
        camArcX: 0.05,
        lookFrom: [0.38, 1.0, -0.18],
        lookTo: [0.42, 1.02, -0.2],
        fov: 38,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kakek-tepi-kiri-3',
            role: 'kakekTua',
            position: [-0.42, 0, -0.18],
            rotationY: 0.42,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'flipPhone',
            mood: 'surprised',
            blinkOffset: 18,
          },
          {
            id: 'cucu-kesal-sandar',
            role: 'anakDewasa',
            position: [0.42, 0, -0.18],
            rotationY: -0.35,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitSighLeanBack',
            actionFrames: [65, 145],
            speakingWindows: [[130, 250]],
            mood: 'thoughtful',
            headYaw: -0.15,
            blinkOffset: 36,
          },
        ],
      },
    },

    // === SHOT 4 (Global 637..987): Kakek menarik pelan HP & minta maaf lembut ===
    {
      id: 's04-kakek-minta-maaf-segan',
      durationInFrames: 350,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKakekSoreV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [0.24, 1.22, 1.48],
        camTo: [0.08, 1.18, 1.2],
        camArcX: -0.05,
        lookFrom: [-0.38, 0.98, -0.18],
        lookTo: [-0.4, 0.98, -0.18],
        fov: 38,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kakek-dialog-maaf',
            role: 'kakekTua',
            position: [-0.42, 0, -0.18],
            rotationY: 0.25,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            propHeld: 'flipPhone',
            hidePropAfterFrame: 78,
            speakingWindows: [[138, 336]],
            mood: 'moved',
            moodAfter: { atLocalFrame: 138, mood: 'warmSmile' },
            headPitch: 0.14,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 5 (Global 987..1129): Sejak hari itu Kakek tak berani bertanya lagi ===
    {
      id: 's05-kakek-diam-hp-tertutup',
      durationInFrames: 142,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangTamuKakekSoreV4',
        lighting: 'v4WarungDuskWarm',
        ep15PhoneClosedOnTable: true,
        camFrom: [0.0, 1.36, 2.48],
        camTo: [0.04, 1.44, 2.86],
        camArcY: 0.04,
        lookFrom: [-0.28, 0.88, 0.05],
        lookTo: [-0.24, 0.86, 0.08],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'kakek-duduk-sendiri',
            role: 'kakekTua',
            position: [-0.42, 0, -0.18],
            rotationY: 0.18,
            scale: 0.96,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            headPitch: 0.18,
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1129..1259): Dua minggu kemudian Kakek dirawat di Rumah Sakit ===
    {
      id: 's06-kakek-dirawat-rumah-sakit',
      durationInFrames: 130,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarRumahSakitKakekV4',
        lighting: 'v4TwilightStreetCinema',
        ep15HandTwitchWarm: false,
        camFrom: [0.62, 1.52, 2.68],
        camTo: [0.35, 1.42, 2.24],
        camArcX: -0.08,
        lookFrom: [-0.28, 0.84, -0.22],
        lookTo: [-0.32, 0.84, -0.24],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-jaga-rs',
            role: 'anakDewasa',
            position: [0.38, 0, 0.02],
            rotationY: -1.35,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'flipPhone',
            mood: 'thoughtful',
            headPitch: 0.14,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1259..1607): Membuka sampul lipat HP — Kertas catatan tulisan tangan Kakek! ===
    {
      id: 's07-macro-catatan-tangan-flipcase',
      durationInFrames: 348,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPKakekMacroV4',
        lighting: 'cozyNight',
        ep15KakekScreenMode: 'noteFocus',
        camFrom: [-0.08, 0.14, 1.92],
        camTo: [-0.16, 0.12, 1.48],
        camArcX: 0.03,
        lookFrom: [-0.12, 0.1, 0.0],
        lookTo: [-0.18, 0.1, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 8 (Global 1607..1864): REVEAL GALERI — "Foto Cucu (148)" hasil screenshot status WA! ===
    {
      id: 's08-macro-galeri-148-foto-cucu',
      durationInFrames: 257,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPKakekMacroV4',
        lighting: 'cozyNight',
        ep15KakekScreenMode: 'galleryFolder',
        camFrom: [0.16, 0.14, 1.78],
        camTo: [0.22, 0.12, 1.38],
        camArcX: -0.03,
        lookFrom: [0.18, 0.1, 0.0],
        lookTo: [0.22, 0.1, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 9 (Global 1864..2198): REVEAL PUNCAK — Draft Chat Belum Terkirim "Kakek bangga sekali sama kamu" ===
    {
      id: 's09-macro-draft-chat-belum-terkirim',
      durationInFrames: 334,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPKakekMacroV4',
        lighting: 'cozyNight',
        ep15KakekScreenMode: 'unsentDraft',
        camFrom: [0.18, 0.1, 1.72],
        camTo: [0.23, 0.02, 1.28],
        camArcY: -0.02,
        lookFrom: [0.2, 0.06, 0.0],
        lookTo: [0.23, -0.04, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 10 (Global 2198..2359): Cucu menangis tertahan memeluk HP tua Kakek ===
    {
      id: 's10-cucu-menangis-peluk-hp',
      durationInFrames: 161,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarRumahSakitKakekV4',
        lighting: 'v4NightPendantWarm',
        camFrom: [-0.08, 1.28, 1.56],
        camTo: [0.04, 1.22, 1.32],
        camArcX: 0.04,
        lookFrom: [0.34, 0.98, 0.0],
        lookTo: [0.36, 0.96, 0.0],
        fov: 38,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-nangis-menyesal',
            role: 'anakDewasa',
            position: [0.38, 0, 0.02],
            rotationY: -0.65,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitCryHoldPhone',
            propHeld: 'flipPhone',
            mood: 'moved',
            teary: true,
            headPitch: 0.22,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2359..2499): Cucu bantu menekan tombol Kirim — Pesan Terkirim ✓✓ ===
    {
      id: 's11-pesan-kakek-akhirnya-terkirim',
      durationInFrames: 140,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPKakekMacroV4',
        lighting: 'cozyNight',
        ep15KakekScreenMode: 'sentDelivered',
        camFrom: [0.22, 0.08, 1.44],
        camTo: [0.2, 0.1, 1.66],
        lookFrom: [0.22, 0.1, 0.0],
        lookTo: [0.2, 0.1, 0.0],
        fov: 40,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 12 (Global 2499..2675, dissolve 12f -> 188f): Genggam tangan Kakek di tepi kasur RS ===
    {
      id: 's12-penutup-genggam-tangan-kakek',
      durationInFrames: 188,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarRumahSakitKakekV4',
        lighting: 'v4NightPendantWarm',
        ep15HandTwitchWarm: true,
        camFrom: [0.28, 1.28, 2.02],
        camTo: [0.18, 1.46, 2.76],
        camArcY: 0.06,
        lookFrom: [-0.08, 0.82, -0.08],
        lookTo: [-0.18, 0.86, -0.18],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'cucu-genggam-tangan-akhir',
            role: 'anakDewasa',
            position: [0.34, 0, 0.06],
            rotationY: -1.48,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitRestHeadOnBed',
            mood: 'moved',
            teary: true,
            headPitch: 0.24,
            blinkOffset: 34,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-sore-rumah-1',
      src: 'assets/hp-lama-kakek/sfx/afternoon_home_ambience.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.34,
    },
    {
      id: 'sfx-hela-napas-kesal',
      src: 'assets/hp-lama-kakek/sfx/impatient_sigh_chair.mp3',
      startFrame: 442,
      durationInFrames: 60,
      volume: 0.48,
    },
    {
      id: 'sfx-tutup-flipcase',
      src: 'assets/hp-lama-kakek/sfx/flipcase_leather_close.mp3',
      startFrame: 706,
      durationInFrames: 52,
      volume: 0.52,
    },
    {
      id: 'sfx-kamar-rs-1',
      src: 'assets/hp-lama-kakek/sfx/hospital_room_quiet_monitor.mp3',
      startFrame: 1129,
      durationInFrames: 420,
      volume: 0.32,
    },
    {
      id: 'sfx-kertas-catatan-kakek',
      src: 'assets/hp-lama-kakek/sfx/paper_note_unfold_soft.mp3',
      startFrame: 1392,
      durationInFrames: 60,
      volume: 0.54,
    },
    {
      id: 'sfx-pesan-wa-terkirim',
      src: 'assets/hp-lama-kakek/sfx/whatsapp_send_soft_chime.mp3',
      startFrame: 2434,
      durationInFrames: 66,
      volume: 0.52,
    },
  ],
  words: [
  {
    "text": "SETIAP",
    "startFrame": 4,
    "endFrame": 16
  },
  {
    "text": "KALI",
    "startFrame": 16,
    "endFrame": 24
  },
  {
    "text": "AKU",
    "startFrame": 24,
    "endFrame": 29
  },
  {
    "text": "MAIN",
    "startFrame": 29,
    "endFrame": 32
  },
  {
    "text": "KE",
    "startFrame": 32,
    "endFrame": 36
  },
  {
    "text": "RUMAH",
    "startFrame": 36,
    "endFrame": 56,
    "highlight": true
  },
  {
    "text": "KAKEK",
    "startFrame": 56,
    "endFrame": 67
  },
  {
    "text": "SELALU",
    "startFrame": 67,
    "endFrame": 79
  },
  {
    "text": "MENYODORKAN",
    "startFrame": 79,
    "endFrame": 94
  },
  {
    "text": "HP",
    "startFrame": 94,
    "endFrame": 102,
    "highlight": true
  },
  {
    "text": "TUANYA",
    "startFrame": 102,
    "endFrame": 117
  },
  {
    "text": "DENGAN",
    "startFrame": 117,
    "endFrame": 123
  },
  {
    "text": "PERTANYAAN",
    "startFrame": 123,
    "endFrame": 138
  },
  {
    "text": "YANG",
    "startFrame": 138,
    "endFrame": 142
  },
  {
    "text": "SAMA",
    "startFrame": 142,
    "endFrame": 167,
    "highlight": true
  },
  {
    "text": "MINTA",
    "startFrame": 167,
    "endFrame": 176
  },
  {
    "text": "DIAJARI",
    "startFrame": 176,
    "endFrame": 189
  },
  {
    "text": "CARA",
    "startFrame": 189,
    "endFrame": 197
  },
  {
    "text": "KIRIM",
    "startFrame": 197,
    "endFrame": 207,
    "highlight": true
  },
  {
    "text": "FOTO",
    "startFrame": 207,
    "endFrame": 212,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 212,
    "endFrame": 215
  },
  {
    "text": "WHATSAPP",
    "startFrame": 215,
    "endFrame": 240,
    "highlight": true
  },
  {
    "text": "PADAHAL",
    "startFrame": 240,
    "endFrame": 253
  },
  {
    "text": "MINGGU",
    "startFrame": 253,
    "endFrame": 259
  },
  {
    "text": "LALU",
    "startFrame": 259,
    "endFrame": 267
  },
  {
    "text": "SUDAH",
    "startFrame": 267,
    "endFrame": 274
  },
  {
    "text": "KUAJARI",
    "startFrame": 274,
    "endFrame": 308
  },
  {
    "text": "KEMARIN",
    "startFrame": 308,
    "endFrame": 320
  },
  {
    "text": "JUGA",
    "startFrame": 320,
    "endFrame": 328
  },
  {
    "text": "BARU",
    "startFrame": 328,
    "endFrame": 333
  },
  {
    "text": "KUTUNJUKKAN",
    "startFrame": 333,
    "endFrame": 369
  },
  {
    "text": "SORE",
    "startFrame": 369,
    "endFrame": 385
  },
  {
    "text": "ITU",
    "startFrame": 385,
    "endFrame": 392
  },
  {
    "text": "KARENA",
    "startFrame": 392,
    "endFrame": 401
  },
  {
    "text": "CAPEK",
    "startFrame": 401,
    "endFrame": 413
  },
  {
    "text": "PULANG",
    "startFrame": 413,
    "endFrame": 426
  },
  {
    "text": "KERJA",
    "startFrame": 426,
    "endFrame": 445
  },
  {
    "text": "NADA",
    "startFrame": 445,
    "endFrame": 453
  },
  {
    "text": "BICARAKU",
    "startFrame": 453,
    "endFrame": 465
  },
  {
    "text": "NAIK",
    "startFrame": 465,
    "endFrame": 493
  },
  {
    "text": "AKU",
    "startFrame": 493,
    "endFrame": 499
  },
  {
    "text": "BILANG",
    "startFrame": 499,
    "endFrame": 520
  },
  {
    "text": "KEK",
    "startFrame": 520,
    "endFrame": 536
  },
  {
    "text": "KAN",
    "startFrame": 536,
    "endFrame": 542
  },
  {
    "text": "SUDAH",
    "startFrame": 542,
    "endFrame": 550
  },
  {
    "text": "DIAJARI",
    "startFrame": 550,
    "endFrame": 559
  },
  {
    "text": "BERKALI-KALI",
    "startFrame": 559,
    "endFrame": 591
  },
  {
    "text": "MASA",
    "startFrame": 591,
    "endFrame": 600
  },
  {
    "text": "LUPA",
    "startFrame": 600,
    "endFrame": 609,
    "highlight": true
  },
  {
    "text": "TERUS",
    "startFrame": 609,
    "endFrame": 620
  },
  {
    "text": "KAKEK",
    "startFrame": 637,
    "endFrame": 647
  },
  {
    "text": "LANGSUNG",
    "startFrame": 647,
    "endFrame": 659
  },
  {
    "text": "MENARIK",
    "startFrame": 659,
    "endFrame": 670
  },
  {
    "text": "PELAN",
    "startFrame": 670,
    "endFrame": 679
  },
  {
    "text": "HP-NYA",
    "startFrame": 679,
    "endFrame": 704
  },
  {
    "text": "LALU",
    "startFrame": 704,
    "endFrame": 713
  },
  {
    "text": "TERSENYUM",
    "startFrame": 713,
    "endFrame": 725
  },
  {
    "text": "KECIL",
    "startFrame": 725,
    "endFrame": 737
  },
  {
    "text": "MERASA",
    "startFrame": 737,
    "endFrame": 749
  },
  {
    "text": "BERSALAH",
    "startFrame": 749,
    "endFrame": 775
  },
  {
    "text": "MAAF",
    "startFrame": 775,
    "endFrame": 785,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 785,
    "endFrame": 804
  },
  {
    "text": "CU",
    "startFrame": 804,
    "endFrame": 828
  },
  {
    "text": "MATA",
    "startFrame": 828,
    "endFrame": 834
  },
  {
    "text": "SAMA",
    "startFrame": 834,
    "endFrame": 842,
    "highlight": true
  },
  {
    "text": "INGATAN",
    "startFrame": 842,
    "endFrame": 851
  },
  {
    "text": "KAKEK",
    "startFrame": 851,
    "endFrame": 865
  },
  {
    "text": "SUDAH",
    "startFrame": 865,
    "endFrame": 872
  },
  {
    "text": "LAMBAT",
    "startFrame": 872,
    "endFrame": 888,
    "highlight": true
  },
  {
    "text": "NGGAK",
    "startFrame": 900,
    "endFrame": 905
  },
  {
    "text": "USAH",
    "startFrame": 905,
    "endFrame": 910
  },
  {
    "text": "DILANJUTIN",
    "startFrame": 910,
    "endFrame": 923
  },
  {
    "text": "DEH",
    "startFrame": 923,
    "endFrame": 939
  },
  {
    "text": "KAMU",
    "startFrame": 939,
    "endFrame": 946
  },
  {
    "text": "ISTIRAHAT",
    "startFrame": 946,
    "endFrame": 957
  },
  {
    "text": "AJA",
    "startFrame": 957,
    "endFrame": 973
  },
  {
    "text": "SEJAK",
    "startFrame": 987,
    "endFrame": 997
  },
  {
    "text": "HARI",
    "startFrame": 997,
    "endFrame": 1007
  },
  {
    "text": "ITU",
    "startFrame": 1007,
    "endFrame": 1022
  },
  {
    "text": "KAKEK",
    "startFrame": 1022,
    "endFrame": 1030
  },
  {
    "text": "NGGAK",
    "startFrame": 1030,
    "endFrame": 1035
  },
  {
    "text": "PERNAH",
    "startFrame": 1035,
    "endFrame": 1046
  },
  {
    "text": "BERANI",
    "startFrame": 1046,
    "endFrame": 1055,
    "highlight": true
  },
  {
    "text": "BERTANYA",
    "startFrame": 1055,
    "endFrame": 1066
  },
  {
    "text": "SOAL",
    "startFrame": 1066,
    "endFrame": 1075
  },
  {
    "text": "HP",
    "startFrame": 1075,
    "endFrame": 1083,
    "highlight": true
  },
  {
    "text": "LAGI",
    "startFrame": 1083,
    "endFrame": 1094
  },
  {
    "text": "SETIAP",
    "startFrame": 1094,
    "endFrame": 1102
  },
  {
    "text": "ADA",
    "startFrame": 1102,
    "endFrame": 1108
  },
  {
    "text": "AKU",
    "startFrame": 1108,
    "endFrame": 1129
  },
  {
    "text": "DUA",
    "startFrame": 1129,
    "endFrame": 1135
  },
  {
    "text": "MINGGU",
    "startFrame": 1135,
    "endFrame": 1142
  },
  {
    "text": "KEMUDIAN",
    "startFrame": 1142,
    "endFrame": 1165
  },
  {
    "text": "KAKEK",
    "startFrame": 1165,
    "endFrame": 1173
  },
  {
    "text": "JATUH",
    "startFrame": 1173,
    "endFrame": 1181
  },
  {
    "text": "SAKIT",
    "startFrame": 1181,
    "endFrame": 1196,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1196,
    "endFrame": 1202
  },
  {
    "text": "HARUS",
    "startFrame": 1202,
    "endFrame": 1213
  },
  {
    "text": "DIRAWAT",
    "startFrame": 1213,
    "endFrame": 1222
  },
  {
    "text": "DI",
    "startFrame": 1222,
    "endFrame": 1225
  },
  {
    "text": "RUMAH",
    "startFrame": 1225,
    "endFrame": 1231,
    "highlight": true
  },
  {
    "text": "SAKIT",
    "startFrame": 1231,
    "endFrame": 1246,
    "highlight": true
  },
  {
    "text": "WAKTU",
    "startFrame": 1259,
    "endFrame": 1271
  },
  {
    "text": "MERAPIKAN",
    "startFrame": 1271,
    "endFrame": 1286
  },
  {
    "text": "TASNYA",
    "startFrame": 1286,
    "endFrame": 1309
  },
  {
    "text": "AKU",
    "startFrame": 1309,
    "endFrame": 1314
  },
  {
    "text": "MEMBUKA",
    "startFrame": 1314,
    "endFrame": 1328
  },
  {
    "text": "SAMPUL",
    "startFrame": 1328,
    "endFrame": 1339
  },
  {
    "text": "LIPAT",
    "startFrame": 1339,
    "endFrame": 1348
  },
  {
    "text": "HP",
    "startFrame": 1348,
    "endFrame": 1363,
    "highlight": true
  },
  {
    "text": "LAMA",
    "startFrame": 1363,
    "endFrame": 1369
  },
  {
    "text": "KAKEK",
    "startFrame": 1369,
    "endFrame": 1380
  },
  {
    "text": "DI",
    "startFrame": 1392,
    "endFrame": 1397
  },
  {
    "text": "SELIPANNYA",
    "startFrame": 1397,
    "endFrame": 1432
  },
  {
    "text": "ADA",
    "startFrame": 1432,
    "endFrame": 1437
  },
  {
    "text": "KERTAS",
    "startFrame": 1437,
    "endFrame": 1447,
    "highlight": true
  },
  {
    "text": "KECIL",
    "startFrame": 1447,
    "endFrame": 1459
  },
  {
    "text": "TULISAN",
    "startFrame": 1459,
    "endFrame": 1472
  },
  {
    "text": "TANGAN",
    "startFrame": 1472,
    "endFrame": 1482
  },
  {
    "text": "YANG",
    "startFrame": 1482,
    "endFrame": 1486
  },
  {
    "text": "GEMETAR",
    "startFrame": 1486,
    "endFrame": 1516,
    "highlight": true
  },
  {
    "text": "BERISI",
    "startFrame": 1516,
    "endFrame": 1526
  },
  {
    "text": "URUTAN",
    "startFrame": 1526,
    "endFrame": 1537
  },
  {
    "text": "LANGKAH",
    "startFrame": 1537,
    "endFrame": 1549
  },
  {
    "text": "YANG",
    "startFrame": 1549,
    "endFrame": 1557
  },
  {
    "text": "DULU",
    "startFrame": 1557,
    "endFrame": 1566
  },
  {
    "text": "KUAJARKAN",
    "startFrame": 1566,
    "endFrame": 1591
  },
  {
    "text": "BEGITU",
    "startFrame": 1607,
    "endFrame": 1619
  },
  {
    "text": "GALERINYA",
    "startFrame": 1619,
    "endFrame": 1633
  },
  {
    "text": "TERBUKA",
    "startFrame": 1633,
    "endFrame": 1659
  },
  {
    "text": "TANGANKU",
    "startFrame": 1659,
    "endFrame": 1672
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1672,
    "endFrame": 1680
  },
  {
    "text": "LEMAS",
    "startFrame": 1680,
    "endFrame": 1710,
    "highlight": true
  },
  {
    "text": "ADA",
    "startFrame": 1710,
    "endFrame": 1718
  },
  {
    "text": "SERATUS",
    "startFrame": 1718,
    "endFrame": 1735,
    "highlight": true
  },
  {
    "text": "LEBIH",
    "startFrame": 1735,
    "endFrame": 1744
  },
  {
    "text": "FOTO",
    "startFrame": 1744,
    "endFrame": 1749,
    "highlight": true
  },
  {
    "text": "DIRIKU",
    "startFrame": 1749,
    "endFrame": 1774
  },
  {
    "text": "YANG",
    "startFrame": 1774,
    "endFrame": 1779
  },
  {
    "text": "KAKEK",
    "startFrame": 1779,
    "endFrame": 1787
  },
  {
    "text": "SCREENSHOT",
    "startFrame": 1787,
    "endFrame": 1803,
    "highlight": true
  },
  {
    "text": "SATU-SATU",
    "startFrame": 1803,
    "endFrame": 1825
  },
  {
    "text": "DARI",
    "startFrame": 1825,
    "endFrame": 1831
  },
  {
    "text": "STATUS",
    "startFrame": 1831,
    "endFrame": 1839
  },
  {
    "text": "WHATSAPP",
    "startFrame": 1839,
    "endFrame": 1852,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1864,
    "endFrame": 1871
  },
  {
    "text": "WAKTU",
    "startFrame": 1871,
    "endFrame": 1878
  },
  {
    "text": "KUBUKA",
    "startFrame": 1878,
    "endFrame": 1889
  },
  {
    "text": "RUANG",
    "startFrame": 1889,
    "endFrame": 1896
  },
  {
    "text": "CHAT",
    "startFrame": 1896,
    "endFrame": 1901
  },
  {
    "text": "KE",
    "startFrame": 1901,
    "endFrame": 1904
  },
  {
    "text": "NAMAKU",
    "startFrame": 1904,
    "endFrame": 1935
  },
  {
    "text": "ADA",
    "startFrame": 1935,
    "endFrame": 1944
  },
  {
    "text": "SATU",
    "startFrame": 1944,
    "endFrame": 1954
  },
  {
    "text": "FOTO",
    "startFrame": 1954,
    "endFrame": 1963,
    "highlight": true
  },
  {
    "text": "MASA",
    "startFrame": 1963,
    "endFrame": 1968
  },
  {
    "text": "KECIL",
    "startFrame": 1968,
    "endFrame": 1975
  },
  {
    "text": "KAMI",
    "startFrame": 1975,
    "endFrame": 1996
  },
  {
    "text": "DENGAN",
    "startFrame": 1996,
    "endFrame": 2004
  },
  {
    "text": "PESAN",
    "startFrame": 2004,
    "endFrame": 2013
  },
  {
    "text": "DI",
    "startFrame": 2013,
    "endFrame": 2017
  },
  {
    "text": "KOLOM",
    "startFrame": 2017,
    "endFrame": 2023
  },
  {
    "text": "KETIK",
    "startFrame": 2023,
    "endFrame": 2034
  },
  {
    "text": "YANG",
    "startFrame": 2034,
    "endFrame": 2040
  },
  {
    "text": "BELUM",
    "startFrame": 2040,
    "endFrame": 2050,
    "highlight": true
  },
  {
    "text": "SEMPAT",
    "startFrame": 2050,
    "endFrame": 2059
  },
  {
    "text": "TERKIRIM",
    "startFrame": 2059,
    "endFrame": 2088,
    "highlight": true
  },
  {
    "text": "KAKEK",
    "startFrame": 2088,
    "endFrame": 2098
  },
  {
    "text": "BANGGA",
    "startFrame": 2098,
    "endFrame": 2111,
    "highlight": true
  },
  {
    "text": "SEKALI",
    "startFrame": 2111,
    "endFrame": 2118
  },
  {
    "text": "SAMA",
    "startFrame": 2118,
    "endFrame": 2126,
    "highlight": true
  },
  {
    "text": "KAMU",
    "startFrame": 2126,
    "endFrame": 2147
  },
  {
    "text": "SEHAT-SEHAT",
    "startFrame": 2147,
    "endFrame": 2161
  },
  {
    "text": "YA",
    "startFrame": 2161,
    "endFrame": 2164
  },
  {
    "text": "DI",
    "startFrame": 2164,
    "endFrame": 2167
  },
  {
    "text": "SANA",
    "startFrame": 2167,
    "endFrame": 2182
  },
  {
    "text": "KAKEK",
    "startFrame": 2198,
    "endFrame": 2208
  },
  {
    "text": "BUKANNYA",
    "startFrame": 2208,
    "endFrame": 2219
  },
  {
    "text": "MALAS",
    "startFrame": 2219,
    "endFrame": 2225
  },
  {
    "text": "MENGINGAT",
    "startFrame": 2225,
    "endFrame": 2261
  },
  {
    "text": "BELIAU",
    "startFrame": 2261,
    "endFrame": 2268
  },
  {
    "text": "CUMA",
    "startFrame": 2268,
    "endFrame": 2276
  },
  {
    "text": "INGIN",
    "startFrame": 2276,
    "endFrame": 2281
  },
  {
    "text": "MENGIRIM",
    "startFrame": 2281,
    "endFrame": 2292
  },
  {
    "text": "RASA",
    "startFrame": 2292,
    "endFrame": 2299
  },
  {
    "text": "BANGGANYA",
    "startFrame": 2299,
    "endFrame": 2315
  },
  {
    "text": "SEBELUM",
    "startFrame": 2315,
    "endFrame": 2325
  },
  {
    "text": "TERLAMBAT",
    "startFrame": 2325,
    "endFrame": 2359,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 2359,
    "endFrame": 2368
  },
  {
    "text": "ITU",
    "startFrame": 2368,
    "endFrame": 2380
  },
  {
    "text": "KUGENGGAM",
    "startFrame": 2380,
    "endFrame": 2395
  },
  {
    "text": "TANGAN",
    "startFrame": 2395,
    "endFrame": 2401
  },
  {
    "text": "KERIPUTNYA",
    "startFrame": 2401,
    "endFrame": 2430
  },
  {
    "text": "DAN",
    "startFrame": 2430,
    "endFrame": 2434
  },
  {
    "text": "KUBANTU",
    "startFrame": 2434,
    "endFrame": 2451
  },
  {
    "text": "MENEKAN",
    "startFrame": 2451,
    "endFrame": 2461
  },
  {
    "text": "TOMBOL",
    "startFrame": 2461,
    "endFrame": 2468
  },
  {
    "text": "KIRIM",
    "startFrame": 2468,
    "endFrame": 2478,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2478,
    "endFrame": 2499
  },
  {
    "text": "MAAFKAN",
    "startFrame": 2499,
    "endFrame": 2513
  },
  {
    "text": "AKU",
    "startFrame": 2513,
    "endFrame": 2518
  },
  {
    "text": "YANG",
    "startFrame": 2518,
    "endFrame": 2521
  },
  {
    "text": "DULU",
    "startFrame": 2521,
    "endFrame": 2525
  },
  {
    "text": "NGGAK",
    "startFrame": 2525,
    "endFrame": 2531
  },
  {
    "text": "SABAR",
    "startFrame": 2531,
    "endFrame": 2542
  },
  {
    "text": "YA",
    "startFrame": 2542,
    "endFrame": 2546
  },
  {
    "text": "KEK",
    "startFrame": 2546,
    "endFrame": 2569
  },
  {
    "text": "BESOK",
    "startFrame": 2569,
    "endFrame": 2583
  },
  {
    "text": "KITA",
    "startFrame": 2583,
    "endFrame": 2589
  },
  {
    "text": "BELAJAR",
    "startFrame": 2589,
    "endFrame": 2598
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 2598,
    "endFrame": 2611,
    "highlight": true
  },
  {
    "text": "LAGI",
    "startFrame": 2611,
    "endFrame": 2627
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 29,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "kali",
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
    "startFrame": 29,
    "endFrame": 56,
    "tokens": [
      {
        "text": "main",
        "highlight": false
      },
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "rumah,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 56,
    "endFrame": 94,
    "tokens": [
      {
        "text": "Kakek",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "menyodorkan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 94,
    "endFrame": 123,
    "tokens": [
      {
        "text": "HP",
        "highlight": true
      },
      {
        "text": "tuanya",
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
    "startFrame": 123,
    "endFrame": 167,
    "tokens": [
      {
        "text": "pertanyaan",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sama.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 167,
    "endFrame": 189,
    "tokens": [
      {
        "text": "Minta",
        "highlight": false
      },
      {
        "text": "diajari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 189,
    "endFrame": 212,
    "tokens": [
      {
        "text": "cara",
        "highlight": false
      },
      {
        "text": "kirim",
        "highlight": true
      },
      {
        "text": "foto",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 212,
    "endFrame": 240,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "WhatsApp.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 240,
    "endFrame": 267,
    "tokens": [
      {
        "text": "Padahal",
        "highlight": false
      },
      {
        "text": "minggu",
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
    "startFrame": 267,
    "endFrame": 308,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "kuajari...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 308,
    "endFrame": 328,
    "tokens": [
      {
        "text": "kemarin",
        "highlight": false
      },
      {
        "text": "juga",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 328,
    "endFrame": 369,
    "tokens": [
      {
        "text": "baru",
        "highlight": false
      },
      {
        "text": "kutunjukkan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 369,
    "endFrame": 401,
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
        "text": "karena",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 401,
    "endFrame": 445,
    "tokens": [
      {
        "text": "capek",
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
    "startFrame": 445,
    "endFrame": 493,
    "tokens": [
      {
        "text": "nada",
        "highlight": false
      },
      {
        "text": "bicaraku",
        "highlight": false
      },
      {
        "text": "naik.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 493,
    "endFrame": 536,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "bilang,",
        "highlight": false
      },
      {
        "text": "Kek,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 536,
    "endFrame": 550,
    "tokens": [
      {
        "text": "kan",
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
    "startFrame": 550,
    "endFrame": 591,
    "tokens": [
      {
        "text": "diajari",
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
    "startFrame": 591,
    "endFrame": 626,
    "tokens": [
      {
        "text": "masa",
        "highlight": false
      },
      {
        "text": "lupa",
        "highlight": true
      },
      {
        "text": "terus?",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 637,
    "endFrame": 670,
    "tokens": [
      {
        "text": "Kakek",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "menarik",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 670,
    "endFrame": 704,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "HP-nya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 704,
    "endFrame": 737,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "tersenyum",
        "highlight": false
      },
      {
        "text": "kecil",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 737,
    "endFrame": 775,
    "tokens": [
      {
        "text": "merasa",
        "highlight": false
      },
      {
        "text": "bersalah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 775,
    "endFrame": 828,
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
        "text": "Cu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 828,
    "endFrame": 851,
    "tokens": [
      {
        "text": "mata",
        "highlight": false
      },
      {
        "text": "sama",
        "highlight": true
      },
      {
        "text": "ingatan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 851,
    "endFrame": 894,
    "tokens": [
      {
        "text": "Kakek",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "lambat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 900,
    "endFrame": 910,
    "tokens": [
      {
        "text": "Nggak",
        "highlight": false
      },
      {
        "text": "usah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 910,
    "endFrame": 939,
    "tokens": [
      {
        "text": "dilanjutin",
        "highlight": false
      },
      {
        "text": "deh,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 939,
    "endFrame": 979,
    "tokens": [
      {
        "text": "kamu",
        "highlight": false
      },
      {
        "text": "istirahat",
        "highlight": false
      },
      {
        "text": "aja.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 987,
    "endFrame": 1022,
    "tokens": [
      {
        "text": "Sejak",
        "highlight": false
      },
      {
        "text": "hari",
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
    "startFrame": 1022,
    "endFrame": 1046,
    "tokens": [
      {
        "text": "Kakek",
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
    "startFrame": 1046,
    "endFrame": 1075,
    "tokens": [
      {
        "text": "berani",
        "highlight": true
      },
      {
        "text": "bertanya",
        "highlight": false
      },
      {
        "text": "soal",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1075,
    "endFrame": 1102,
    "tokens": [
      {
        "text": "HP",
        "highlight": true
      },
      {
        "text": "lagi",
        "highlight": false
      },
      {
        "text": "setiap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1102,
    "endFrame": 1129,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "aku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1129,
    "endFrame": 1165,
    "tokens": [
      {
        "text": "Dua",
        "highlight": false
      },
      {
        "text": "minggu",
        "highlight": false
      },
      {
        "text": "kemudian,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1165,
    "endFrame": 1196,
    "tokens": [
      {
        "text": "Kakek",
        "highlight": false
      },
      {
        "text": "jatuh",
        "highlight": false
      },
      {
        "text": "sakit",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1196,
    "endFrame": 1222,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "harus",
        "highlight": false
      },
      {
        "text": "dirawat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1222,
    "endFrame": 1252,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "rumah",
        "highlight": true
      },
      {
        "text": "sakit.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1259,
    "endFrame": 1309,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "merapikan",
        "highlight": false
      },
      {
        "text": "tasnya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1309,
    "endFrame": 1328,
    "tokens": [
      {
        "text": "aku",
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
    "startFrame": 1328,
    "endFrame": 1363,
    "tokens": [
      {
        "text": "sampul",
        "highlight": false
      },
      {
        "text": "lipat",
        "highlight": false
      },
      {
        "text": "HP",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1363,
    "endFrame": 1386,
    "tokens": [
      {
        "text": "lama",
        "highlight": false
      },
      {
        "text": "Kakek.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1392,
    "endFrame": 1432,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "selipannya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1432,
    "endFrame": 1447,
    "tokens": [
      {
        "text": "ada",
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
    "startFrame": 1447,
    "endFrame": 1482,
    "tokens": [
      {
        "text": "kecil",
        "highlight": false
      },
      {
        "text": "tulisan",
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
    "startFrame": 1482,
    "endFrame": 1516,
    "tokens": [
      {
        "text": "yang",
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
    "startFrame": 1516,
    "endFrame": 1549,
    "tokens": [
      {
        "text": "berisi",
        "highlight": false
      },
      {
        "text": "urutan",
        "highlight": false
      },
      {
        "text": "langkah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1549,
    "endFrame": 1597,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "dulu",
        "highlight": false
      },
      {
        "text": "kuajarkan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1607,
    "endFrame": 1659,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "galerinya",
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
    "startFrame": 1659,
    "endFrame": 1710,
    "tokens": [
      {
        "text": "tanganku",
        "highlight": false
      },
      {
        "text": "langsung",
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
    "startFrame": 1710,
    "endFrame": 1744,
    "tokens": [
      {
        "text": "Ada",
        "highlight": false
      },
      {
        "text": "seratus",
        "highlight": true
      },
      {
        "text": "lebih",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1744,
    "endFrame": 1774,
    "tokens": [
      {
        "text": "foto",
        "highlight": true
      },
      {
        "text": "diriku...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1774,
    "endFrame": 1787,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "Kakek",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1787,
    "endFrame": 1831,
    "tokens": [
      {
        "text": "screenshot",
        "highlight": true
      },
      {
        "text": "satu-satu",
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
    "startFrame": 1831,
    "endFrame": 1858,
    "tokens": [
      {
        "text": "status",
        "highlight": false
      },
      {
        "text": "WhatsApp.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1864,
    "endFrame": 1878,
    "tokens": [
      {
        "text": "Dan",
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
    "startFrame": 1878,
    "endFrame": 1901,
    "tokens": [
      {
        "text": "kubuka",
        "highlight": false
      },
      {
        "text": "ruang",
        "highlight": false
      },
      {
        "text": "chat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1901,
    "endFrame": 1935,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "namaku...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1935,
    "endFrame": 1963,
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
        "text": "foto",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1963,
    "endFrame": 1996,
    "tokens": [
      {
        "text": "masa",
        "highlight": false
      },
      {
        "text": "kecil",
        "highlight": false
      },
      {
        "text": "kami,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1996,
    "endFrame": 2017,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "pesan",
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
    "startFrame": 2017,
    "endFrame": 2040,
    "tokens": [
      {
        "text": "kolom",
        "highlight": false
      },
      {
        "text": "ketik",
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
    "startFrame": 2040,
    "endFrame": 2088,
    "tokens": [
      {
        "text": "belum",
        "highlight": true
      },
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "terkirim",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2088,
    "endFrame": 2118,
    "tokens": [
      {
        "text": "Kakek",
        "highlight": false
      },
      {
        "text": "bangga",
        "highlight": true
      },
      {
        "text": "sekali",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2118,
    "endFrame": 2147,
    "tokens": [
      {
        "text": "sama",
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
    "startFrame": 2147,
    "endFrame": 2164,
    "tokens": [
      {
        "text": "Sehat-sehat",
        "highlight": false
      },
      {
        "text": "ya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2164,
    "endFrame": 2188,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sana.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2198,
    "endFrame": 2219,
    "tokens": [
      {
        "text": "Kakek",
        "highlight": false
      },
      {
        "text": "bukannya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2219,
    "endFrame": 2261,
    "tokens": [
      {
        "text": "malas",
        "highlight": false
      },
      {
        "text": "mengingat...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2261,
    "endFrame": 2281,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "ingin",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2281,
    "endFrame": 2315,
    "tokens": [
      {
        "text": "mengirim",
        "highlight": false
      },
      {
        "text": "rasa",
        "highlight": false
      },
      {
        "text": "bangganya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2315,
    "endFrame": 2359,
    "tokens": [
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "terlambat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2359,
    "endFrame": 2395,
    "tokens": [
      {
        "text": "Malam",
        "highlight": false
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "kugenggam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2395,
    "endFrame": 2430,
    "tokens": [
      {
        "text": "tangan",
        "highlight": false
      },
      {
        "text": "keriputnya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2430,
    "endFrame": 2461,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kubantu",
        "highlight": false
      },
      {
        "text": "menekan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2461,
    "endFrame": 2499,
    "tokens": [
      {
        "text": "tombol",
        "highlight": false
      },
      {
        "text": "kirim",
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
    "startFrame": 2499,
    "endFrame": 2521,
    "tokens": [
      {
        "text": "Maafkan",
        "highlight": false
      },
      {
        "text": "aku",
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
    "startFrame": 2521,
    "endFrame": 2542,
    "tokens": [
      {
        "text": "dulu",
        "highlight": false
      },
      {
        "text": "nggak",
        "highlight": false
      },
      {
        "text": "sabar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2542,
    "endFrame": 2569,
    "tokens": [
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Kek...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2569,
    "endFrame": 2598,
    "tokens": [
      {
        "text": "besok",
        "highlight": false
      },
      {
        "text": "kita",
        "highlight": false
      },
      {
        "text": "belajar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2598,
    "endFrame": 2641,
    "tokens": [
      {
        "text": "pelan-pelan",
        "highlight": true
      },
      {
        "text": "lagi.",
        "highlight": false
      }
    ]
  }
],
};
