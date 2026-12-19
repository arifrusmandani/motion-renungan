import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 34 (Engine V6 + Karakter V6.5 — Renungan Pasangan): "ISTRI YANG SELALU MAKAN TERAKHIR" (B3)
 * - Debut penuh keluarga lengkap V6.5: Istri berambut panjang tergerai (longFlowing),
 *   Suami (anakDewasa), Anak Laki-laki (anakKecil), & Anak Perempuan Kecil berkepang samping (sideBraid)!
 * - 3 Set 3D Baru: MejaMakanEmpatOrangKontrakanSet3D, DapurSempitKontrakanSet3D, PanciLaukKosongMacroSet3D
 */
export const EPISODE_ISTRI_MAKAN_TERAKHIR: EpisodeConfig = {
  id: 'IstriMakanTerakhir',
  title: {
    line1: 'ISTRI SELALU',
    line2: 'Makan Paling Akhir',
  },
  coverThumbnail: {
    src: 'assets/covers/ep034-bg.jpg',
    badge: 'EP 34 • RENUNGAN PASANGAN',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/istri-makan-terakhir/vo.mp3',
  bgmSrc: 'assets/istri-makan-terakhir/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop tepat saat sendok sayur mengeruk dasar panci yang kosong!
  bgmSilenceRange: [1730, 2220],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..466): Meja makan 4 orang kontrakan — suami & 2 anak makan, istri berdiri di bukaan dapur belakang ===
    {
      id: 's01-meja-makan-istri-di-dapur-belakang',
      durationInFrames: 466,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaMakanEmpatOrangKontrakanV4',
        lighting: 'v4WarungDuskWarm',
        ep34FourFullPlates: false,
        camFrom: [0.22, 1.72, 3.68],
        camTo: [0.08, 1.56, 2.95],
        camArcX: -0.06,
        lookFrom: [0.0, 1.12, -0.42],
        lookTo: [0.02, 1.14, -0.68],
        fov: 49,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-makan-1',
            role: 'anakDewasa',
            position: [-0.92, 0.04, 0.22],
            rotationY: Math.PI / 2 - 0.18,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitEatHappy',
            propHeld: 'spoon',
            mood: 'warmSmile',
            blinkOffset: 16,
          },
          {
            id: 'anak-laki-1',
            role: 'anakKecil',
            position: [-0.28, 0.04, 0.92],
            rotationY: Math.PI,
            scale: 0.78,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'happy',
            blinkOffset: 24,
          },
          {
            id: 'anak-cewek-1',
            role: 'istriMuda',
            hairStyleOverride: 'sideBraid',
            hairAccessoryColor: '#F5C469',
            position: [0.46, 0.04, 0.92],
            rotationY: Math.PI,
            scale: 0.72,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'happy',
            blinkOffset: 32,
          },
          {
            id: 'istri-di-dapur-1',
            role: 'istriMuda',
            hairStyleOverride: 'longFlowing',
            hairAccessoryColor: '#F5C4CF',
            position: [0.05, 0, -1.96],
            rotationY: 0.08,
            scale: 0.94,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 2 (Global 466..662): DIALOG ISTRI V6.5 — "Duluan aja ya, Mas... sama anak-anak. Aku nanti aja sambil beresin dapur..." ===
    {
      id: 's02-dialog-istri-duluan-aja-mas',
      durationInFrames: 196,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'dapurSempitKontrakanV4',
        lighting: 'v4WarungDuskWarm',
        ep34ShowLoneBrothPlate: false,
        camFrom: [-0.18, 1.38, 0.92],
        camTo: [-0.04, 1.34, 0.62],
        camArcX: 0.02,
        lookFrom: [0.05, 1.24, -0.58],
        lookTo: [0.05, 1.24, -0.58],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-bicara-dapur-2',
            role: 'istriMuda',
            hairStyleOverride: 'longFlowing',
            hairAccessoryColor: '#F5C4CF',
            position: [0.05, 0, -0.58],
            rotationY: 0.14,
            scale: 0.95,
            posture: 'stand',
            action: 'idle',
            speakingWindows: [[4, 188]],
            mood: 'warmSmile',
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 3 (Global 662..1036): Suami & kedua anak makan lahap sambil mengobrol hangat (kursi ke-4 kosong) ===
    {
      id: 's03-suami-dan-dua-anak-makan-hangat',
      durationInFrames: 374,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaMakanEmpatOrangKontrakanV4',
        lighting: 'v4GoldenAfternoon',
        ep34FourFullPlates: false,
        camFrom: [1.38, 1.62, 2.38],
        camTo: [0.95, 1.48, 1.88],
        camArcX: -0.04,
        lookFrom: [-0.35, 1.02, 0.42],
        lookTo: [-0.28, 1.0, 0.48],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-makan-3',
            role: 'anakDewasa',
            position: [-0.92, 0.04, 0.22],
            rotationY: Math.PI / 2 - 0.12,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitEatHappy',
            propHeld: 'spoon',
            mood: 'happy',
            blinkOffset: 16,
          },
          {
            id: 'anak-laki-3',
            role: 'anakKecil',
            position: [-0.28, 0.04, 0.92],
            rotationY: Math.PI - 0.18,
            scale: 0.78,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'happy',
            blinkOffset: 24,
          },
          {
            id: 'anak-cewek-3',
            role: 'istriMuda',
            hairStyleOverride: 'sideBraid',
            hairAccessoryColor: '#F5C469',
            position: [0.46, 0.04, 0.92],
            rotationY: Math.PI + 0.18,
            scale: 0.72,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'happy',
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 4 (Global 1036..1468): Malam saat istri demam — suami masuk dapur sempit menggantikan masak ===
    {
      id: 's04-suami-ganti-masak-di-dapur',
      durationInFrames: 432,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'dapurSempitKontrakanV4',
        lighting: 'v4WarungDuskWarm',
        ep34ShowLoneBrothPlate: false,
        camFrom: [0.92, 1.56, 1.18],
        camTo: [0.58, 1.44, 0.68],
        camArcX: -0.04,
        lookFrom: [-0.42, 1.18, -0.58],
        lookTo: [-0.46, 1.16, -0.68],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-masak-4',
            role: 'anakDewasa',
            position: [-0.46, 0, -0.45],
            rotationY: Math.PI - 0.28,
            scale: 1.0,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'spoon',
            mood: 'thoughtful',
            headPitch: 0.16,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1468..1908): TWIST MACRO + BGM SILENCE DROP — 3 piring penuh vs panci kosong & piring kuah sisa! ===
    {
      id: 's05-macro-panci-kosong-dan-piring-kuah-sisa',
      durationInFrames: 440,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'panciLaukKosongMacroV4',
        lighting: 'v4WarungDuskWarm',
        ep34ScrapeFrames: [285, 415],
        camFrom: [0.02, 1.92, 1.98],
        camTo: [0.04, 1.58, 1.56],
        camArcY: -0.02,
        lookFrom: [0.02, 0.08, -0.14],
        lookTo: [0.04, 0.08, 0.04],
        fov: 48,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 6 (Global 1908..2192): Suami terdiam sesak di depan kompor — air mata jatuh menyadari porsi tak pernah cukup 4 ===
    {
      id: 's06-suami-menangis-sesak-di-depan-kompor',
      durationInFrames: 284,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'dapurSempitKontrakanV4',
        lighting: 'v4WarungDuskWarm',
        ep34ShowLoneBrothPlate: true,
        camFrom: [0.35, 1.44, 0.92],
        camTo: [0.16, 1.38, 0.62],
        camArcX: -0.02,
        lookFrom: [-0.32, 1.24, -0.45],
        lookTo: [-0.32, 1.24, -0.45],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-nangis-dapur-6',
            role: 'anakDewasa',
            position: [-0.32, 0, -0.45],
            rotationY: 0.45,
            scale: 1.0,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.12,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 7 (Global 2192..2464): BAYANGAN KENYATAAN — Istri duduk sendirian di dapur sempit makan nasi putih & kuah sisa ===
    {
      id: 's07-flashback-istri-makan-kuah-sisa-sendirian',
      durationInFrames: 272,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'dapurSempitKontrakanV4',
        lighting: 'v4NightPendantWarm',
        ep34ShowLoneBrothPlate: true,
        camFrom: [-0.72, 1.38, 1.15],
        camTo: [-0.38, 1.26, 0.72],
        camArcX: 0.03,
        lookFrom: [0.45, 1.02, -0.25],
        lookTo: [0.45, 1.04, -0.25],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-makan-sendiri-7',
            role: 'istriMuda',
            hairStyleOverride: 'longFlowing',
            hairAccessoryColor: '#F5C4CF',
            position: [0.45, 0.04, -0.25],
            rotationY: -0.68,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitIdle',
            propHeld: 'spoon',
            mood: 'moved',
            headPitch: 0.16,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 8 (Global 2464..2804): Suami membagi lauknya jadi dua dan menggenggam hangat tangan istrinya ===
    {
      id: 's08-suami-membagi-lauk-dan-menggenggam-tangan',
      durationInFrames: 340,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaMakanEmpatOrangKontrakanV4',
        lighting: 'v4GoldenAfternoon',
        ep34FourFullPlates: true,
        camFrom: [0.0, 1.54, 3.25],
        camTo: [0.0, 1.44, 2.75],
        camArcY: 0.03,
        lookFrom: [0.0, 1.08, -0.25],
        lookTo: [0.0, 1.08, -0.25],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-haru-8',
            role: 'anakDewasa',
            position: [-0.42, 0.04, -0.45],
            rotationY: 0.28,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 24,
          },
          {
            id: 'istri-haru-8',
            role: 'istriMuda',
            hairStyleOverride: 'longFlowing',
            hairAccessoryColor: '#F5C4CF',
            position: [0.40, 0.04, -0.45],
            rotationY: -0.28,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2792..3114, dissolve 12f -> 322f): PENUTUP HANGAT — Keluarga berempat akhirnya makan bersama di satu meja! ===
    {
      id: 's09-penutup-keluarga-berempat-makan-bersama',
      durationInFrames: 322,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'mejaMakanEmpatOrangKontrakanV4',
        lighting: 'v4GoldenAfternoon',
        ep34FourFullPlates: true,
        camFrom: [0.02, 1.98, 4.35],
        camTo: [0.02, 2.18, 4.95],
        camArcY: 0.06,
        lookFrom: [0.0, 1.04, 0.25],
        lookTo: [0.0, 1.06, 0.22],
        fov: 52,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-penutup-9',
            role: 'anakDewasa',
            position: [-0.90, 0.04, 0.22],
            rotationY: Math.PI / 2 - 0.18,
            scale: 1.0,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 20,
          },
          {
            id: 'istri-penutup-9',
            role: 'istriMuda',
            hairStyleOverride: 'longFlowing',
            hairAccessoryColor: '#F5C4CF',
            position: [0.90, 0.04, 0.14],
            rotationY: -Math.PI / 2 + 0.18,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 14,
          },
          {
            id: 'anak-laki-penutup-9',
            role: 'anakKecil',
            position: [-0.28, 0.04, 0.92],
            rotationY: Math.PI - 0.12,
            scale: 0.78,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'happy',
            blinkOffset: 26,
          },
          {
            id: 'anak-cewek-penutup-9',
            role: 'istriMuda',
            hairStyleOverride: 'sideBraid',
            hairAccessoryColor: '#F5C469',
            position: [0.46, 0.04, 0.92],
            rotationY: Math.PI + 0.12,
            scale: 0.72,
            posture: 'sitChair',
            action: 'sitEatHappy',
            mood: 'happy',
            blinkOffset: 34,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-kitchen-simmer-1',
      src: 'assets/istri-makan-terakhir/sfx/kitchen_evening_pan_simmer.mp3',
      startFrame: 4,
      durationInFrames: 360,
      volume: 0.42,
    },
    {
      id: 'sfx-kitchen-simmer-2',
      src: 'assets/istri-makan-terakhir/sfx/kitchen_evening_pan_simmer.mp3',
      startFrame: 364,
      durationInFrames: 360,
      volume: 0.38,
    },
    {
      id: 'sfx-dinner-plates-1',
      src: 'assets/istri-makan-terakhir/sfx/plates_spoons_dinner_table.mp3',
      startFrame: 710,
      durationInFrames: 76,
      volume: 0.64,
    },
    {
      id: 'sfx-kitchen-simmer-3',
      src: 'assets/istri-makan-terakhir/sfx/kitchen_evening_pan_simmer.mp3',
      startFrame: 1050,
      durationInFrames: 360,
      volume: 0.40,
    },
    {
      id: 'sfx-ladle-empty-pot',
      src: 'assets/istri-makan-terakhir/sfx/ladle_scrape_empty_pot.mp3',
      startFrame: 1765,
      durationInFrames: 72,
      volume: 0.78,
    },
    {
      id: 'sfx-rice-broth-quiet',
      src: 'assets/istri-makan-terakhir/sfx/rice_spoon_broth_quiet.mp3',
      startFrame: 2325,
      durationInFrames: 76,
      volume: 0.85,
    },
    {
      id: 'sfx-warm-home-outro-1',
      src: 'assets/istri-makan-terakhir/sfx/warm_evening_home_stillness.mp3',
      startFrame: 2470,
      durationInFrames: 360,
      volume: 0.44,
    },
    {
      id: 'sfx-warm-home-outro-2',
      src: 'assets/istri-makan-terakhir/sfx/warm_evening_home_stillness.mp3',
      startFrame: 2830,
      durationInFrames: 290,
      volume: 0.42,
    },
  ],
  words: [
  {
    "text": "BERTAHUN-TAHUN",
    "startFrame": 4,
    "endFrame": 27
  },
  {
    "text": "TINGGAL",
    "startFrame": 27,
    "endFrame": 37
  },
  {
    "text": "DI",
    "startFrame": 37,
    "endFrame": 40
  },
  {
    "text": "KONTRAKAN",
    "startFrame": 40,
    "endFrame": 51,
    "highlight": true
  },
  {
    "text": "SEDERHANA",
    "startFrame": 51,
    "endFrame": 64
  },
  {
    "text": "INI",
    "startFrame": 64,
    "endFrame": 87
  },
  {
    "text": "ADA",
    "startFrame": 87,
    "endFrame": 96
  },
  {
    "text": "SATU",
    "startFrame": 96,
    "endFrame": 107
  },
  {
    "text": "KEBIASAAN",
    "startFrame": 107,
    "endFrame": 121
  },
  {
    "text": "ISTRIKU",
    "startFrame": 121,
    "endFrame": 133,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 133,
    "endFrame": 140
  },
  {
    "text": "TIDAK",
    "startFrame": 140,
    "endFrame": 151
  },
  {
    "text": "PERNAH",
    "startFrame": 151,
    "endFrame": 158
  },
  {
    "text": "BERUBAH",
    "startFrame": 158,
    "endFrame": 169
  },
  {
    "text": "SETIAP",
    "startFrame": 187,
    "endFrame": 199
  },
  {
    "text": "KALI",
    "startFrame": 199,
    "endFrame": 207
  },
  {
    "text": "MAKAN",
    "startFrame": 207,
    "endFrame": 213,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 213,
    "endFrame": 227,
    "highlight": true
  },
  {
    "text": "SUDAH",
    "startFrame": 227,
    "endFrame": 236
  },
  {
    "text": "SIAP",
    "startFrame": 236,
    "endFrame": 244
  },
  {
    "text": "DI",
    "startFrame": 244,
    "endFrame": 249
  },
  {
    "text": "MEJA",
    "startFrame": 249,
    "endFrame": 271,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 271,
    "endFrame": 276
  },
  {
    "text": "TIDAK",
    "startFrame": 276,
    "endFrame": 282
  },
  {
    "text": "PERNAH",
    "startFrame": 282,
    "endFrame": 290
  },
  {
    "text": "MAU",
    "startFrame": 290,
    "endFrame": 297
  },
  {
    "text": "IKUT",
    "startFrame": 297,
    "endFrame": 301
  },
  {
    "text": "DUDUK",
    "startFrame": 301,
    "endFrame": 311
  },
  {
    "text": "MAKAN",
    "startFrame": 311,
    "endFrame": 318,
    "highlight": true
  },
  {
    "text": "BERSAMA",
    "startFrame": 318,
    "endFrame": 326
  },
  {
    "text": "KAMI",
    "startFrame": 326,
    "endFrame": 336
  },
  {
    "text": "DIA",
    "startFrame": 351,
    "endFrame": 359
  },
  {
    "text": "SELALU",
    "startFrame": 359,
    "endFrame": 373
  },
  {
    "text": "BERDIRI",
    "startFrame": 373,
    "endFrame": 384
  },
  {
    "text": "DI",
    "startFrame": 384,
    "endFrame": 389
  },
  {
    "text": "DAPUR",
    "startFrame": 389,
    "endFrame": 396,
    "highlight": true
  },
  {
    "text": "SEMPIT",
    "startFrame": 396,
    "endFrame": 407,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 407,
    "endFrame": 410
  },
  {
    "text": "BELAKANG",
    "startFrame": 410,
    "endFrame": 429
  },
  {
    "text": "SAMBIL",
    "startFrame": 429,
    "endFrame": 441
  },
  {
    "text": "TERSENYUM",
    "startFrame": 441,
    "endFrame": 458,
    "highlight": true
  },
  {
    "text": "DULUAN",
    "startFrame": 470,
    "endFrame": 481,
    "highlight": true
  },
  {
    "text": "AJA",
    "startFrame": 481,
    "endFrame": 490
  },
  {
    "text": "YA",
    "startFrame": 490,
    "endFrame": 501
  },
  {
    "text": "MAS",
    "startFrame": 501,
    "endFrame": 513,
    "highlight": true
  },
  {
    "text": "SAMA",
    "startFrame": 513,
    "endFrame": 520
  },
  {
    "text": "ANAK-ANAK",
    "startFrame": 520,
    "endFrame": 539,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 552,
    "endFrame": 559
  },
  {
    "text": "NANTI",
    "startFrame": 559,
    "endFrame": 566
  },
  {
    "text": "AJA",
    "startFrame": 566,
    "endFrame": 581
  },
  {
    "text": "SAMBIL",
    "startFrame": 581,
    "endFrame": 590
  },
  {
    "text": "BERESIN",
    "startFrame": 590,
    "endFrame": 603
  },
  {
    "text": "DAPUR",
    "startFrame": 603,
    "endFrame": 623,
    "highlight": true
  },
  {
    "text": "MASIH",
    "startFrame": 623,
    "endFrame": 631
  },
  {
    "text": "KENYANG",
    "startFrame": 631,
    "endFrame": 643,
    "highlight": true
  },
  {
    "text": "KOK",
    "startFrame": 643,
    "endFrame": 654
  },
  {
    "text": "JUJUR",
    "startFrame": 666,
    "endFrame": 694
  },
  {
    "text": "SELAMA",
    "startFrame": 694,
    "endFrame": 711
  },
  {
    "text": "INI",
    "startFrame": 711,
    "endFrame": 719
  },
  {
    "text": "AKU",
    "startFrame": 719,
    "endFrame": 726
  },
  {
    "text": "TIDAK",
    "startFrame": 726,
    "endFrame": 736
  },
  {
    "text": "PERNAH",
    "startFrame": 736,
    "endFrame": 746
  },
  {
    "text": "CURIGA",
    "startFrame": 746,
    "endFrame": 757,
    "highlight": true
  },
  {
    "text": "SEDIKIT",
    "startFrame": 757,
    "endFrame": 766
  },
  {
    "text": "PUN",
    "startFrame": 778,
    "endFrame": 792
  },
  {
    "text": "AKU",
    "startFrame": 792,
    "endFrame": 799
  },
  {
    "text": "DAN",
    "startFrame": 799,
    "endFrame": 803
  },
  {
    "text": "KEDUA",
    "startFrame": 803,
    "endFrame": 812,
    "highlight": true
  },
  {
    "text": "ANAK",
    "startFrame": 812,
    "endFrame": 819
  },
  {
    "text": "KAMI",
    "startFrame": 819,
    "endFrame": 833
  },
  {
    "text": "MAKAN",
    "startFrame": 833,
    "endFrame": 841,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 841,
    "endFrame": 848
  },
  {
    "text": "LAHAP",
    "startFrame": 848,
    "endFrame": 862,
    "highlight": true
  },
  {
    "text": "SAMBIL",
    "startFrame": 862,
    "endFrame": 871
  },
  {
    "text": "MENGOBROL",
    "startFrame": 871,
    "endFrame": 883
  },
  {
    "text": "HANGAT",
    "startFrame": 883,
    "endFrame": 908,
    "highlight": true
  },
  {
    "text": "MENGIRA",
    "startFrame": 908,
    "endFrame": 919
  },
  {
    "text": "ISTRIKU",
    "startFrame": 919,
    "endFrame": 932,
    "highlight": true
  },
  {
    "text": "MEMANG",
    "startFrame": 932,
    "endFrame": 940
  },
  {
    "text": "LEBIH",
    "startFrame": 940,
    "endFrame": 948
  },
  {
    "text": "NYAMAN",
    "startFrame": 948,
    "endFrame": 958
  },
  {
    "text": "MAKAN",
    "startFrame": 958,
    "endFrame": 966,
    "highlight": true
  },
  {
    "text": "BELAKANGAN",
    "startFrame": 966,
    "endFrame": 983
  },
  {
    "text": "SETELAH",
    "startFrame": 983,
    "endFrame": 993
  },
  {
    "text": "DAPUR",
    "startFrame": 993,
    "endFrame": 1000,
    "highlight": true
  },
  {
    "text": "RAPI",
    "startFrame": 1000,
    "endFrame": 1028
  },
  {
    "text": "SAMPAI",
    "startFrame": 1040,
    "endFrame": 1053
  },
  {
    "text": "SUATU",
    "startFrame": 1053,
    "endFrame": 1066
  },
  {
    "text": "MALAM",
    "startFrame": 1066,
    "endFrame": 1088,
    "highlight": true
  },
  {
    "text": "ISTRIKU",
    "startFrame": 1088,
    "endFrame": 1101,
    "highlight": true
  },
  {
    "text": "JATUH",
    "startFrame": 1101,
    "endFrame": 1111
  },
  {
    "text": "DEMAM",
    "startFrame": 1111,
    "endFrame": 1120,
    "highlight": true
  },
  {
    "text": "TINGGI",
    "startFrame": 1120,
    "endFrame": 1138,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1138,
    "endFrame": 1144
  },
  {
    "text": "HARUS",
    "startFrame": 1144,
    "endFrame": 1156
  },
  {
    "text": "ISTIRAHAT",
    "startFrame": 1156,
    "endFrame": 1168
  },
  {
    "text": "DI",
    "startFrame": 1168,
    "endFrame": 1170
  },
  {
    "text": "KAMAR",
    "startFrame": 1170,
    "endFrame": 1200,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 1200,
    "endFrame": 1209
  },
  {
    "text": "PERTAMA",
    "startFrame": 1209,
    "endFrame": 1218,
    "highlight": true
  },
  {
    "text": "KALINYA",
    "startFrame": 1218,
    "endFrame": 1243
  },
  {
    "text": "AKU",
    "startFrame": 1243,
    "endFrame": 1249
  },
  {
    "text": "MASUK",
    "startFrame": 1249,
    "endFrame": 1259
  },
  {
    "text": "KE",
    "startFrame": 1259,
    "endFrame": 1262
  },
  {
    "text": "DAPUR",
    "startFrame": 1262,
    "endFrame": 1271,
    "highlight": true
  },
  {
    "text": "SEMPIT",
    "startFrame": 1271,
    "endFrame": 1284,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1284,
    "endFrame": 1296
  },
  {
    "text": "MENGGANTIKANNYA",
    "startFrame": 1296,
    "endFrame": 1320
  },
  {
    "text": "MEMASAK",
    "startFrame": 1320,
    "endFrame": 1331,
    "highlight": true
  },
  {
    "text": "MAKAN",
    "startFrame": 1331,
    "endFrame": 1338,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 1338,
    "endFrame": 1369,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 1369,
    "endFrame": 1377
  },
  {
    "text": "MULAI",
    "startFrame": 1377,
    "endFrame": 1384
  },
  {
    "text": "MENYENDOKKAN",
    "startFrame": 1384,
    "endFrame": 1402
  },
  {
    "text": "LAUK",
    "startFrame": 1402,
    "endFrame": 1413,
    "highlight": true
  },
  {
    "text": "KE",
    "startFrame": 1413,
    "endFrame": 1419
  },
  {
    "text": "PIRING",
    "startFrame": 1419,
    "endFrame": 1423,
    "highlight": true
  },
  {
    "text": "KAMI",
    "startFrame": 1423,
    "endFrame": 1431
  },
  {
    "text": "BEREMPAT",
    "startFrame": 1431,
    "endFrame": 1458,
    "highlight": true
  },
  {
    "text": "PIRING",
    "startFrame": 1471,
    "endFrame": 1480,
    "highlight": true
  },
  {
    "text": "PERTAMA",
    "startFrame": 1480,
    "endFrame": 1493,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 1493,
    "endFrame": 1500
  },
  {
    "text": "SI",
    "startFrame": 1500,
    "endFrame": 1504
  },
  {
    "text": "SULUNG",
    "startFrame": 1504,
    "endFrame": 1531,
    "highlight": true
  },
  {
    "text": "PIRING",
    "startFrame": 1531,
    "endFrame": 1538,
    "highlight": true
  },
  {
    "text": "KEDUA",
    "startFrame": 1538,
    "endFrame": 1551,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 1551,
    "endFrame": 1558
  },
  {
    "text": "ADIKNYA",
    "startFrame": 1558,
    "endFrame": 1587,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 1587,
    "endFrame": 1597
  },
  {
    "text": "PIRING",
    "startFrame": 1597,
    "endFrame": 1603,
    "highlight": true
  },
  {
    "text": "KETIGA",
    "startFrame": 1603,
    "endFrame": 1616,
    "highlight": true
  },
  {
    "text": "UNTUKKU",
    "startFrame": 1616,
    "endFrame": 1624
  },
  {
    "text": "SENDIRI",
    "startFrame": 1624,
    "endFrame": 1660
  },
  {
    "text": "TAPI",
    "startFrame": 1660,
    "endFrame": 1669
  },
  {
    "text": "BEGITU",
    "startFrame": 1669,
    "endFrame": 1679
  },
  {
    "text": "TANGANKU",
    "startFrame": 1679,
    "endFrame": 1693
  },
  {
    "text": "MENGANGKAT",
    "startFrame": 1693,
    "endFrame": 1708
  },
  {
    "text": "PIRING",
    "startFrame": 1708,
    "endFrame": 1713,
    "highlight": true
  },
  {
    "text": "KEEMPAT",
    "startFrame": 1713,
    "endFrame": 1727,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 1727,
    "endFrame": 1734
  },
  {
    "text": "ISTRIKU",
    "startFrame": 1734,
    "endFrame": 1772,
    "highlight": true
  },
  {
    "text": "SENDOK",
    "startFrame": 1772,
    "endFrame": 1780,
    "highlight": true
  },
  {
    "text": "SAYUR",
    "startFrame": 1780,
    "endFrame": 1791,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1791,
    "endFrame": 1800
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1800,
    "endFrame": 1816
  },
  {
    "text": "BERADU",
    "startFrame": 1816,
    "endFrame": 1830
  },
  {
    "text": "DENGAN",
    "startFrame": 1830,
    "endFrame": 1838
  },
  {
    "text": "DASAR",
    "startFrame": 1838,
    "endFrame": 1850
  },
  {
    "text": "PANCI",
    "startFrame": 1850,
    "endFrame": 1859,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1859,
    "endFrame": 1867
  },
  {
    "text": "KOSONG",
    "startFrame": 1867,
    "endFrame": 1898,
    "highlight": true
  },
  {
    "text": "DADAKU",
    "startFrame": 1913,
    "endFrame": 1931
  },
  {
    "text": "SEKETIKA",
    "startFrame": 1931,
    "endFrame": 1944
  },
  {
    "text": "SESAK",
    "startFrame": 1944,
    "endFrame": 1967,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1967,
    "endFrame": 1973
  },
  {
    "text": "AIR",
    "startFrame": 1973,
    "endFrame": 1979,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 1979,
    "endFrame": 1993,
    "highlight": true
  },
  {
    "text": "JATUH",
    "startFrame": 1993,
    "endFrame": 2007
  },
  {
    "text": "DI",
    "startFrame": 2007,
    "endFrame": 2009
  },
  {
    "text": "DEPAN",
    "startFrame": 2009,
    "endFrame": 2018
  },
  {
    "text": "KOMPOR",
    "startFrame": 2018,
    "endFrame": 2024,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2038,
    "endFrame": 2053
  },
  {
    "text": "TERNYATA",
    "startFrame": 2053,
    "endFrame": 2070
  },
  {
    "text": "PORSI",
    "startFrame": 2070,
    "endFrame": 2080
  },
  {
    "text": "LAUK",
    "startFrame": 2080,
    "endFrame": 2087,
    "highlight": true
  },
  {
    "text": "BELANJA",
    "startFrame": 2087,
    "endFrame": 2097
  },
  {
    "text": "HARIAN",
    "startFrame": 2097,
    "endFrame": 2108
  },
  {
    "text": "KAMI",
    "startFrame": 2108,
    "endFrame": 2120
  },
  {
    "text": "TIDAK",
    "startFrame": 2120,
    "endFrame": 2129
  },
  {
    "text": "PERNAH",
    "startFrame": 2129,
    "endFrame": 2139
  },
  {
    "text": "CUKUP",
    "startFrame": 2139,
    "endFrame": 2149,
    "highlight": true
  },
  {
    "text": "UNTUK",
    "startFrame": 2149,
    "endFrame": 2156
  },
  {
    "text": "EMPAT",
    "startFrame": 2156,
    "endFrame": 2162,
    "highlight": true
  },
  {
    "text": "ORANG",
    "startFrame": 2162,
    "endFrame": 2191,
    "highlight": true
  },
  {
    "text": "BERTAHUN-TAHUN",
    "startFrame": 2191,
    "endFrame": 2232
  },
  {
    "text": "ISTRIKU",
    "startFrame": 2232,
    "endFrame": 2244,
    "highlight": true
  },
  {
    "text": "BUKAN",
    "startFrame": 2244,
    "endFrame": 2252
  },
  {
    "text": "BELUM",
    "startFrame": 2252,
    "endFrame": 2260
  },
  {
    "text": "LAPAR",
    "startFrame": 2260,
    "endFrame": 2287,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 2287,
    "endFrame": 2291
  },
  {
    "text": "MENUNGGU",
    "startFrame": 2291,
    "endFrame": 2303
  },
  {
    "text": "KAMI",
    "startFrame": 2303,
    "endFrame": 2310
  },
  {
    "text": "SELESAI",
    "startFrame": 2310,
    "endFrame": 2337
  },
  {
    "text": "LALU",
    "startFrame": 2337,
    "endFrame": 2346
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 2346,
    "endFrame": 2361
  },
  {
    "text": "MAKAN",
    "startFrame": 2361,
    "endFrame": 2372,
    "highlight": true
  },
  {
    "text": "NASI",
    "startFrame": 2372,
    "endFrame": 2381,
    "highlight": true
  },
  {
    "text": "PUTIH",
    "startFrame": 2381,
    "endFrame": 2389,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 2389,
    "endFrame": 2398
  },
  {
    "text": "KUAH",
    "startFrame": 2398,
    "endFrame": 2406,
    "highlight": true
  },
  {
    "text": "SISA",
    "startFrame": 2406,
    "endFrame": 2416,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2416,
    "endFrame": 2419
  },
  {
    "text": "SUDUT",
    "startFrame": 2419,
    "endFrame": 2428
  },
  {
    "text": "DAPUR",
    "startFrame": 2428,
    "endFrame": 2453,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 2468,
    "endFrame": 2481,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2481,
    "endFrame": 2486
  },
  {
    "text": "JUGA",
    "startFrame": 2486,
    "endFrame": 2502
  },
  {
    "text": "AKU",
    "startFrame": 2502,
    "endFrame": 2508
  },
  {
    "text": "MEMBAGI",
    "startFrame": 2508,
    "endFrame": 2521,
    "highlight": true
  },
  {
    "text": "LAUK",
    "startFrame": 2521,
    "endFrame": 2531,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2531,
    "endFrame": 2537
  },
  {
    "text": "PIRINGKU",
    "startFrame": 2537,
    "endFrame": 2546
  },
  {
    "text": "MENJADI",
    "startFrame": 2546,
    "endFrame": 2558
  },
  {
    "text": "DUA",
    "startFrame": 2558,
    "endFrame": 2575
  },
  {
    "text": "DAN",
    "startFrame": 2575,
    "endFrame": 2579
  },
  {
    "text": "MEMBAWANYA",
    "startFrame": 2579,
    "endFrame": 2596
  },
  {
    "text": "KE",
    "startFrame": 2596,
    "endFrame": 2599
  },
  {
    "text": "HADAPANNYA",
    "startFrame": 2599,
    "endFrame": 2633
  },
  {
    "text": "SEJAK",
    "startFrame": 2633,
    "endFrame": 2645
  },
  {
    "text": "HARI",
    "startFrame": 2645,
    "endFrame": 2651
  },
  {
    "text": "ITU",
    "startFrame": 2651,
    "endFrame": 2668
  },
  {
    "text": "AKU",
    "startFrame": 2668,
    "endFrame": 2678
  },
  {
    "text": "BERSUMPAH",
    "startFrame": 2678,
    "endFrame": 2697,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 2697,
    "endFrame": 2702
  },
  {
    "text": "AKAN",
    "startFrame": 2702,
    "endFrame": 2711
  },
  {
    "text": "PERNAH",
    "startFrame": 2711,
    "endFrame": 2719
  },
  {
    "text": "LAGI",
    "startFrame": 2719,
    "endFrame": 2728
  },
  {
    "text": "MEMBIARKANNYA",
    "startFrame": 2728,
    "endFrame": 2748
  },
  {
    "text": "MAKAN",
    "startFrame": 2748,
    "endFrame": 2759,
    "highlight": true
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2759,
    "endFrame": 2769,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2769,
    "endFrame": 2773
  },
  {
    "text": "BELAKANG",
    "startFrame": 2773,
    "endFrame": 2806
  },
  {
    "text": "PERHATIKANLAH",
    "startFrame": 2806,
    "endFrame": 2828,
    "highlight": true
  },
  {
    "text": "ISTRIMU",
    "startFrame": 2828,
    "endFrame": 2842,
    "highlight": true
  },
  {
    "text": "HARI",
    "startFrame": 2842,
    "endFrame": 2846
  },
  {
    "text": "INI",
    "startFrame": 2846,
    "endFrame": 2865
  },
  {
    "text": "KARENA",
    "startFrame": 2865,
    "endFrame": 2875
  },
  {
    "text": "SERING",
    "startFrame": 2875,
    "endFrame": 2884
  },
  {
    "text": "KALI",
    "startFrame": 2884,
    "endFrame": 2899
  },
  {
    "text": "ORANG",
    "startFrame": 2899,
    "endFrame": 2909,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2909,
    "endFrame": 2915
  },
  {
    "text": "PALING",
    "startFrame": 2915,
    "endFrame": 2926
  },
  {
    "text": "SIBUK",
    "startFrame": 2926,
    "endFrame": 2935
  },
  {
    "text": "MEMASTIKAN",
    "startFrame": 2935,
    "endFrame": 2954
  },
  {
    "text": "SEMUA",
    "startFrame": 2954,
    "endFrame": 2964
  },
  {
    "text": "KENYANG",
    "startFrame": 2964,
    "endFrame": 2991,
    "highlight": true
  },
  {
    "text": "ADALAH",
    "startFrame": 2991,
    "endFrame": 3002
  },
  {
    "text": "YANG",
    "startFrame": 3002,
    "endFrame": 3009
  },
  {
    "text": "PALING",
    "startFrame": 3009,
    "endFrame": 3021
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 3021,
    "endFrame": 3037
  },
  {
    "text": "MENAHAN",
    "startFrame": 3037,
    "endFrame": 3048,
    "highlight": true
  },
  {
    "text": "LAPAR",
    "startFrame": 3048,
    "endFrame": 3075,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 40,
    "tokens": [
      {
        "text": "Bertahun-tahun",
        "highlight": false
      },
      {
        "text": "tinggal",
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
    "startFrame": 40,
    "endFrame": 87,
    "tokens": [
      {
        "text": "kontrakan",
        "highlight": true
      },
      {
        "text": "sederhana",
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
    "startFrame": 87,
    "endFrame": 121,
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
    "startFrame": 121,
    "endFrame": 151,
    "tokens": [
      {
        "text": "istriku",
        "highlight": true
      },
      {
        "text": "yang",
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
    "startFrame": 151,
    "endFrame": 175,
    "tokens": [
      {
        "text": "pernah",
        "highlight": false
      },
      {
        "text": "berubah.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 187,
    "endFrame": 213,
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
        "text": "makan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 213,
    "endFrame": 244,
    "tokens": [
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "siap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 244,
    "endFrame": 271,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "meja,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 271,
    "endFrame": 290,
    "tokens": [
      {
        "text": "dia",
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
    "startFrame": 290,
    "endFrame": 311,
    "tokens": [
      {
        "text": "mau",
        "highlight": false
      },
      {
        "text": "ikut",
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
    "startFrame": 311,
    "endFrame": 342,
    "tokens": [
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "bersama",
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
    "startFrame": 351,
    "endFrame": 384,
    "tokens": [
      {
        "text": "Dia",
        "highlight": false
      },
      {
        "text": "selalu",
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
    "startFrame": 384,
    "endFrame": 407,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dapur",
        "highlight": true
      },
      {
        "text": "sempit",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 407,
    "endFrame": 429,
    "tokens": [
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
    "startFrame": 429,
    "endFrame": 464,
    "tokens": [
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
    "speaker": "dialogue",
    "startFrame": 470,
    "endFrame": 513,
    "tokens": [
      {
        "text": "Duluan",
        "highlight": true
      },
      {
        "text": "aja",
        "highlight": false
      },
      {
        "text": "ya,",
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
    "startFrame": 513,
    "endFrame": 545,
    "tokens": [
      {
        "text": "sama",
        "highlight": false
      },
      {
        "text": "anak-anak.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 552,
    "endFrame": 581,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "nanti",
        "highlight": false
      },
      {
        "text": "aja",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 581,
    "endFrame": 623,
    "tokens": [
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "beresin",
        "highlight": false
      },
      {
        "text": "dapur,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 623,
    "endFrame": 660,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "kenyang",
        "highlight": true
      },
      {
        "text": "kok.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 666,
    "endFrame": 694,
    "tokens": [
      {
        "text": "Jujur,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 694,
    "endFrame": 719,
    "tokens": [
      {
        "text": "selama",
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
    "startFrame": 719,
    "endFrame": 746,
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
        "text": "pernah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 746,
    "endFrame": 772,
    "tokens": [
      {
        "text": "curiga",
        "highlight": true
      },
      {
        "text": "sedikit",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 778,
    "endFrame": 792,
    "tokens": [
      {
        "text": "pun.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 792,
    "endFrame": 812,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kedua",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 812,
    "endFrame": 841,
    "tokens": [
      {
        "text": "anak",
        "highlight": false
      },
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 841,
    "endFrame": 871,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "lahap",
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
    "startFrame": 871,
    "endFrame": 908,
    "tokens": [
      {
        "text": "mengobrol",
        "highlight": false
      },
      {
        "text": "hangat,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 908,
    "endFrame": 940,
    "tokens": [
      {
        "text": "mengira",
        "highlight": false
      },
      {
        "text": "istriku",
        "highlight": true
      },
      {
        "text": "memang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 940,
    "endFrame": 966,
    "tokens": [
      {
        "text": "lebih",
        "highlight": false
      },
      {
        "text": "nyaman",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 966,
    "endFrame": 993,
    "tokens": [
      {
        "text": "belakangan",
        "highlight": false
      },
      {
        "text": "setelah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 993,
    "endFrame": 1034,
    "tokens": [
      {
        "text": "dapur",
        "highlight": true
      },
      {
        "text": "rapi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1040,
    "endFrame": 1088,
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
        "text": "malam,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1088,
    "endFrame": 1120,
    "tokens": [
      {
        "text": "istriku",
        "highlight": true
      },
      {
        "text": "jatuh",
        "highlight": false
      },
      {
        "text": "demam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1120,
    "endFrame": 1156,
    "tokens": [
      {
        "text": "tinggi",
        "highlight": true
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "harus",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1156,
    "endFrame": 1200,
    "tokens": [
      {
        "text": "istirahat",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kamar.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1200,
    "endFrame": 1243,
    "tokens": [
      {
        "text": "Untuk",
        "highlight": false
      },
      {
        "text": "pertama",
        "highlight": true
      },
      {
        "text": "kalinya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1243,
    "endFrame": 1262,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "masuk",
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
    "startFrame": 1262,
    "endFrame": 1296,
    "tokens": [
      {
        "text": "dapur",
        "highlight": true
      },
      {
        "text": "sempit",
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
    "startFrame": 1296,
    "endFrame": 1331,
    "tokens": [
      {
        "text": "menggantikannya",
        "highlight": false
      },
      {
        "text": "memasak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1331,
    "endFrame": 1369,
    "tokens": [
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "malam...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1369,
    "endFrame": 1402,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "mulai",
        "highlight": false
      },
      {
        "text": "menyendokkan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1402,
    "endFrame": 1423,
    "tokens": [
      {
        "text": "lauk",
        "highlight": true
      },
      {
        "text": "ke",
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
    "startFrame": 1423,
    "endFrame": 1464,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "berempat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1471,
    "endFrame": 1500,
    "tokens": [
      {
        "text": "Piring",
        "highlight": true
      },
      {
        "text": "pertama",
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
    "startFrame": 1500,
    "endFrame": 1531,
    "tokens": [
      {
        "text": "si",
        "highlight": false
      },
      {
        "text": "sulung,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1531,
    "endFrame": 1551,
    "tokens": [
      {
        "text": "piring",
        "highlight": true
      },
      {
        "text": "kedua",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1551,
    "endFrame": 1587,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "adiknya,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1587,
    "endFrame": 1616,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "piring",
        "highlight": true
      },
      {
        "text": "ketiga",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1616,
    "endFrame": 1660,
    "tokens": [
      {
        "text": "untukku",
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
    "startFrame": 1660,
    "endFrame": 1693,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "begitu",
        "highlight": false
      },
      {
        "text": "tanganku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1693,
    "endFrame": 1727,
    "tokens": [
      {
        "text": "mengangkat",
        "highlight": false
      },
      {
        "text": "piring",
        "highlight": true
      },
      {
        "text": "keempat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1727,
    "endFrame": 1772,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "istriku...",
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
        "text": "sendok",
        "highlight": true
      },
      {
        "text": "sayur",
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
    "startFrame": 1800,
    "endFrame": 1838,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "beradu",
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
    "startFrame": 1838,
    "endFrame": 1859,
    "tokens": [
      {
        "text": "dasar",
        "highlight": false
      },
      {
        "text": "panci",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1859,
    "endFrame": 1904,
    "tokens": [
      {
        "text": "yang",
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
    "startFrame": 1913,
    "endFrame": 1967,
    "tokens": [
      {
        "text": "Dadaku",
        "highlight": false
      },
      {
        "text": "seketika",
        "highlight": false
      },
      {
        "text": "sesak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1967,
    "endFrame": 1993,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "air",
        "highlight": true
      },
      {
        "text": "mataku",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1993,
    "endFrame": 2009,
    "tokens": [
      {
        "text": "jatuh",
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
    "startFrame": 2009,
    "endFrame": 2030,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "kompor",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2038,
    "endFrame": 2053,
    "tokens": [
      {
        "text": "itu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2053,
    "endFrame": 2087,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "porsi",
        "highlight": false
      },
      {
        "text": "lauk",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2087,
    "endFrame": 2120,
    "tokens": [
      {
        "text": "belanja",
        "highlight": false
      },
      {
        "text": "harian",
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
    "startFrame": 2120,
    "endFrame": 2149,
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
        "text": "cukup",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2149,
    "endFrame": 2191,
    "tokens": [
      {
        "text": "untuk",
        "highlight": false
      },
      {
        "text": "empat",
        "highlight": true
      },
      {
        "text": "orang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2191,
    "endFrame": 2232,
    "tokens": [
      {
        "text": "Bertahun-tahun,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2232,
    "endFrame": 2252,
    "tokens": [
      {
        "text": "istriku",
        "highlight": true
      },
      {
        "text": "bukan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2252,
    "endFrame": 2287,
    "tokens": [
      {
        "text": "belum",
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
    "startFrame": 2287,
    "endFrame": 2303,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "menunggu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2303,
    "endFrame": 2337,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "selesai,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2337,
    "endFrame": 2372,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "diam-diam",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2372,
    "endFrame": 2398,
    "tokens": [
      {
        "text": "nasi",
        "highlight": true
      },
      {
        "text": "putih",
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
    "startFrame": 2398,
    "endFrame": 2419,
    "tokens": [
      {
        "text": "kuah",
        "highlight": true
      },
      {
        "text": "sisa",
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
    "startFrame": 2419,
    "endFrame": 2459,
    "tokens": [
      {
        "text": "sudut",
        "highlight": false
      },
      {
        "text": "dapur.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2468,
    "endFrame": 2502,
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
        "text": "juga",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2502,
    "endFrame": 2531,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "membagi",
        "highlight": true
      },
      {
        "text": "lauk",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2531,
    "endFrame": 2558,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "piringku",
        "highlight": false
      },
      {
        "text": "menjadi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2558,
    "endFrame": 2596,
    "tokens": [
      {
        "text": "dua",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "membawanya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2596,
    "endFrame": 2633,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "hadapannya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2633,
    "endFrame": 2668,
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
    "startFrame": 2668,
    "endFrame": 2702,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "bersumpah",
        "highlight": true
      },
      {
        "text": "tidak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2702,
    "endFrame": 2728,
    "tokens": [
      {
        "text": "akan",
        "highlight": false
      },
      {
        "text": "pernah",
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
    "startFrame": 2728,
    "endFrame": 2769,
    "tokens": [
      {
        "text": "membiarkannya",
        "highlight": false
      },
      {
        "text": "makan",
        "highlight": true
      },
      {
        "text": "sendirian",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2769,
    "endFrame": 2806,
    "tokens": [
      {
        "text": "di",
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
    "startFrame": 2806,
    "endFrame": 2842,
    "tokens": [
      {
        "text": "Perhatikanlah",
        "highlight": true
      },
      {
        "text": "istrimu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2842,
    "endFrame": 2865,
    "tokens": [
      {
        "text": "hari",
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
    "startFrame": 2865,
    "endFrame": 2899,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "sering",
        "highlight": false
      },
      {
        "text": "kali",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2899,
    "endFrame": 2926,
    "tokens": [
      {
        "text": "orang",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "paling",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2926,
    "endFrame": 2954,
    "tokens": [
      {
        "text": "sibuk",
        "highlight": false
      },
      {
        "text": "memastikan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2954,
    "endFrame": 2991,
    "tokens": [
      {
        "text": "semua",
        "highlight": false
      },
      {
        "text": "kenyang...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2991,
    "endFrame": 3021,
    "tokens": [
      {
        "text": "adalah",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "paling",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3021,
    "endFrame": 3089,
    "tokens": [
      {
        "text": "diam-diam",
        "highlight": false
      },
      {
        "text": "menahan",
        "highlight": true
      },
      {
        "text": "lapar.",
        "highlight": true
      }
    ]
  }
],
};
