import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 31 (Debut Engine V6 — Renungan Pasangan Sinematik): "CHAT ISTRI JAM 2 PAGI" (B4)
 * - 3 Set 3D Baru: KamarTidurGelapJam2Set3D, JamMeja02PagiMacroSet3D, LayarHPChatMamaMacroSet3D
 * - Peran Karakter Baru V6: istriMuda (piyama rumah dusty-rose + cepol rendah lembut)
 */
export const EPISODE_CHAT_ISTRI_JAM_2: EpisodeConfig = {
  id: 'ChatIstriJam2',
  title: {
    line1: 'CHAT JAM 2 PAGI',
    line2: 'Pesan yang Tak Pernah Dibalas',
  },
  coverThumbnail: {
    src: 'assets/covers/ep031-bg.jpg',
    badge: 'EP 31 • RENUNGAN PASANGAN',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/chat-istri-jam-2-pagi/vo.mp3',
  bgmSrc: 'assets/chat-istri-jam-2-pagi/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat membaca layar HP kontak "Mama ♥ (Almarhumah)"
  bgmSilenceRange: [1969, 2465],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..226): MACRO JAM DIGITAL "02:04" di nakas gelap tengah malam ===
    {
      id: 's01-jam-meja-02-04-malam-sunyi',
      durationInFrames: 226,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jamMeja02PagiMacroV4',
        lighting: 'v4NightPendantWarm',
        camFrom: [-0.24, 0.64, 3.52],
        camTo: [0.06, 0.48, 2.98],
        camArcY: -0.02,
        lookFrom: [0.0, 0.34, 0.0],
        lookTo: [0.0, 0.34, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 2 (Global 226..503): Sudut kamar gelap — cahaya HP memantul di wajah istri yang bahunya bergetar menangis ===
    {
      id: 's02-sudut-kamar-gelap-istri-nangis-hp',
      durationInFrames: 277,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarTidurGelapJam2V4',
        lighting: 'v4NightPendantWarm',
        ep31LampOn: false,
        ep31PhoneGlowOn: true,
        camFrom: [-0.88, 1.5, 1.92],
        camTo: [-0.08, 1.28, 1.05],
        camArcX: -0.05,
        lookFrom: [0.78, 0.98, -0.78],
        lookTo: [1.18, 0.98, -0.78],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-nangis-hp-2',
            role: 'istriMuda',
            position: [1.26, 0.04, -0.78],
            rotationY: -0.62,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'flipPhone',
            mood: 'moved',
            teary: true,
            headPitch: 0.16,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 3 (Global 503..834): Suami berdiri di sisi ranjang dengan dada penuh prasangka buruk ===
    {
      id: 's03-suami-terbangun-penuh-prasangka',
      durationInFrames: 331,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarTidurGelapJam2V4',
        lighting: 'v4NightPendantWarm',
        ep31LampOn: false,
        ep31PhoneGlowOn: true,
        camFrom: [0.58, 1.44, 1.18],
        camTo: [0.24, 1.38, 0.82],
        camArcX: 0.03,
        lookFrom: [-0.72, 1.24, -0.25],
        lookTo: [-0.72, 1.24, -0.25],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-curiga-3',
            role: 'anakDewasa',
            position: [-0.72, 0, -0.25],
            rotationY: 0.95,
            scale: 1.02,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            headPitch: 0.06,
            blinkOffset: 26,
          },
        ],
      },
    },

    // === SHOT 4 (Global 834..1293): Suami melangkah pelan mendekat dari belakang — istri kaget saat mendengar langkahnya ===
    {
      id: 's04-suami-mendekat-istri-kaget',
      durationInFrames: 459,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarTidurGelapJam2V4',
        lighting: 'v4NightPendantWarm',
        ep31LampOn: false,
        ep31PhoneGlowOn: true,
        camFrom: [-0.55, 1.54, 2.38],
        camTo: [0.12, 1.38, 1.52],
        camArcX: -0.05,
        lookFrom: [0.58, 1.04, -0.58],
        lookTo: [0.85, 1.08, -0.64],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-mendekat-4',
            role: 'anakDewasa',
            walkFrom: [-0.65, 0, 0.12],
            position: [0.35, 0, -0.4],
            walkRotationYFrom: 1.15,
            rotationY: 1.12,
            scale: 1.02,
            posture: 'stand',
            action: 'walk',
            walkFrames: [12, 195],
            mood: 'thoughtful',
            blinkOffset: 20,
          },
          {
            id: 'istri-kaget-4',
            role: 'istriMuda',
            position: [1.26, 0.04, -0.78],
            rotationY: -0.68,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitOfferPhone',
            propHeld: 'flipPhone',
            mood: 'moved',
            moodAfter: { atLocalFrame: 198, mood: 'surprised' },
            teary: true,
            headPitch: 0.14,
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 5 (Global 1293..1648): Lampu nakas dinyalakan lembut — istri serahkan HP, amarah suami langsung runtuh ===
    {
      id: 's05-menyerahkan-hp-curiga-runtuh',
      durationInFrames: 355,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarTidurGelapJam2V4',
        lighting: 'v4WarungDuskWarm',
        ep31LampOn: true,
        ep31PhoneGlowOn: true,
        camFrom: [1.38, 1.46, 1.05],
        camTo: [1.05, 1.4, 0.72],
        camArcX: -0.03,
        lookFrom: [0.38, 1.22, -0.45],
        lookTo: [0.38, 1.22, -0.45],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-baca-hp-5',
            role: 'anakDewasa',
            position: [0.38, 0, -0.45],
            rotationY: 0.68,
            scale: 1.02,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'flipPhone',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 195, mood: 'surprised' },
            headPitch: 0.16,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1648..1969): DIALOG ISTRI — "Maaf ya, Mas... aku cuma kangen Mama." ===
    {
      id: 's06-dialog-istri-kangen-mama',
      durationInFrames: 321,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarTidurGelapJam2V4',
        lighting: 'v4WarungDuskWarm',
        ep31LampOn: true,
        ep31PhoneGlowOn: false,
        camFrom: [0.16, 1.26, 0.66],
        camTo: [0.42, 1.22, 0.36],
        camArcX: 0.02,
        lookFrom: [1.26, 1.06, -0.78],
        lookTo: [1.26, 1.06, -0.78],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-bicara-haru-6',
            role: 'istriMuda',
            position: [1.26, 0.04, -0.78],
            rotationY: -0.68,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            speakingWindows: [[0, 308]],
            mood: 'moved',
            teary: true,
            headPitch: 0.08,
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1969..2481): TWIST MACRO HP — Kontak "Mama ♥ (Almarhumah)" & deretan pesan tak pernah dibalas ===
    {
      id: 's07-macro-hp-chat-mama-tak-terbalas',
      durationInFrames: 512,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'layarHPChatMamaMacroV4',
        lighting: 'v4NightPendantWarm',
        ep31ChatHighlightBottom: true,
        camFrom: [0.0, 0.36, 3.88],
        camTo: [0.0, -0.34, 3.68],
        camArcY: -0.02,
        lookFrom: [0.0, 0.36, 0.0],
        lookTo: [0.0, -0.34, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 8 (Global 2481..2765): Suami berkaca-kaca berdiri tepat di sebelah istrinya di bawah lampu hangat ===
    {
      id: 's08-suami-berkaca-kaca-memeluk',
      durationInFrames: 284,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarTidurGelapJam2V4',
        lighting: 'v4WarungDuskWarm',
        ep31LampOn: true,
        ep31PhoneGlowOn: false,
        camFrom: [0.08, 1.4, 1.56],
        camTo: [0.36, 1.34, 1.12],
        camArcX: -0.03,
        lookFrom: [0.95, 1.14, -0.62],
        lookTo: [0.95, 1.14, -0.62],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'suami-menangis-haru-8',
            role: 'anakDewasa',
            position: [0.64, 0, -0.45],
            rotationY: 0.45,
            scale: 1.02,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.14,
            blinkOffset: 24,
          },
          {
            id: 'istri-haru-8',
            role: 'istriMuda',
            position: [1.26, 0.04, -0.78],
            rotationY: -0.75,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'moved',
            teary: true,
            headPitch: 0.06,
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2753..3118, dissolve 12f -> 365f): PENUTUP HANGAT — Duduk berdampingan menggenggam tangan di tepi ranjang ===
    {
      id: 's09-penutup-duduk-berdampingan-hangat',
      durationInFrames: 365,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kamarTidurGelapJam2V4',
        lighting: 'v4GoldenAfternoon',
        ep31LampOn: true,
        ep31PhoneGlowOn: false,
        camFrom: [-0.78, 1.36, 1.88],
        camTo: [-0.28, 1.58, 2.88],
        camArcY: 0.06,
        lookFrom: [-1.14, 1.04, -0.45],
        lookTo: [-1.02, 1.12, -0.78],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'istri-duduk-hangat-9',
            role: 'istriMuda',
            position: [-1.42, 0.04, -0.32],
            rotationY: 0.24,
            scale: 0.94,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'peacefulSavor',
            teary: true,
            blinkOffset: 20,
          },
          {
            id: 'suami-duduk-hangat-9',
            role: 'anakDewasa',
            position: [-0.86, 0.04, -0.32],
            rotationY: -0.24,
            scale: 1.02,
            posture: 'sitChair',
            action: 'sitHoldHandsWarm',
            mood: 'warmSmile',
            teary: true,
            blinkOffset: 30,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-midnight-crickets-1',
      src: 'assets/chat-istri-jam-2-pagi/sfx/midnight_bedroom_crickets_clock.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-phone-typing-1',
      src: 'assets/chat-istri-jam-2-pagi/sfx/phone_soft_typing_midnight.mp3',
      startFrame: 310,
      durationInFrames: 76,
      volume: 0.62,
    },
    {
      id: 'sfx-midnight-crickets-2',
      src: 'assets/chat-istri-jam-2-pagi/sfx/midnight_bedroom_crickets_clock.mp3',
      startFrame: 424,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-bed-footsteps',
      src: 'assets/chat-istri-jam-2-pagi/sfx/bed_sheet_rustle_footsteps.mp3',
      startFrame: 855,
      durationInFrames: 82,
      volume: 0.64,
    },
    {
      id: 'sfx-lamp-click',
      src: 'assets/chat-istri-jam-2-pagi/sfx/lamp_click_warm_switch.mp3',
      startFrame: 1295,
      durationInFrames: 40,
      volume: 0.68,
    },
    {
      id: 'sfx-warm-stillness-1',
      src: 'assets/chat-istri-jam-2-pagi/sfx/warm_night_stillness_embrace.mp3',
      startFrame: 1640,
      durationInFrames: 330,
      volume: 0.44,
    },
    {
      id: 'sfx-warm-stillness-outro',
      src: 'assets/chat-istri-jam-2-pagi/sfx/warm_night_stillness_embrace.mp3',
      startFrame: 2490,
      durationInFrames: 360,
      volume: 0.46,
    },
    {
      id: 'sfx-warm-stillness-end',
      src: 'assets/chat-istri-jam-2-pagi/sfx/warm_night_stillness_embrace.mp3',
      startFrame: 2850,
      durationInFrames: 260,
      volume: 0.42,
    },
  ],
  words: [
  {
    "text": "SUDAH",
    "startFrame": 4,
    "endFrame": 27
  },
  {
    "text": "BEBERAPA",
    "startFrame": 27,
    "endFrame": 40
  },
  {
    "text": "MALAM",
    "startFrame": 40,
    "endFrame": 47,
    "highlight": true
  },
  {
    "text": "TERAKHIR",
    "startFrame": 47,
    "endFrame": 76
  },
  {
    "text": "AKU",
    "startFrame": 76,
    "endFrame": 82
  },
  {
    "text": "SERING",
    "startFrame": 82,
    "endFrame": 92
  },
  {
    "text": "TERBANGUN",
    "startFrame": 92,
    "endFrame": 107
  },
  {
    "text": "SEKITAR",
    "startFrame": 107,
    "endFrame": 118
  },
  {
    "text": "JAM",
    "startFrame": 118,
    "endFrame": 123,
    "highlight": true
  },
  {
    "text": "DUA",
    "startFrame": 123,
    "endFrame": 131,
    "highlight": true
  },
  {
    "text": "PAGI",
    "startFrame": 131,
    "endFrame": 144,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 156,
    "endFrame": 161
  },
  {
    "text": "MENDAPATI",
    "startFrame": 161,
    "endFrame": 176
  },
  {
    "text": "TEMPAT",
    "startFrame": 176,
    "endFrame": 184
  },
  {
    "text": "TIDUR",
    "startFrame": 184,
    "endFrame": 192
  },
  {
    "text": "DI",
    "startFrame": 192,
    "endFrame": 196
  },
  {
    "text": "SEBELAHKU",
    "startFrame": 196,
    "endFrame": 211
  },
  {
    "text": "KOSONG",
    "startFrame": 211,
    "endFrame": 224,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 242,
    "endFrame": 249
  },
  {
    "text": "SUDUT",
    "startFrame": 249,
    "endFrame": 257
  },
  {
    "text": "KAMAR",
    "startFrame": 257,
    "endFrame": 264
  },
  {
    "text": "YANG",
    "startFrame": 264,
    "endFrame": 269
  },
  {
    "text": "GELAP",
    "startFrame": 269,
    "endFrame": 291,
    "highlight": true
  },
  {
    "text": "TERLIHAT",
    "startFrame": 291,
    "endFrame": 302
  },
  {
    "text": "CAHAYA",
    "startFrame": 302,
    "endFrame": 313,
    "highlight": true
  },
  {
    "text": "LAYAR",
    "startFrame": 313,
    "endFrame": 320
  },
  {
    "text": "HP",
    "startFrame": 320,
    "endFrame": 336,
    "highlight": true
  },
  {
    "text": "MEMANTUL",
    "startFrame": 336,
    "endFrame": 352
  },
  {
    "text": "DI",
    "startFrame": 352,
    "endFrame": 354
  },
  {
    "text": "WAJAH",
    "startFrame": 354,
    "endFrame": 362
  },
  {
    "text": "ISTRIKU",
    "startFrame": 362,
    "endFrame": 397,
    "highlight": true
  },
  {
    "text": "BAHUNYA",
    "startFrame": 397,
    "endFrame": 411
  },
  {
    "text": "BERGETAR",
    "startFrame": 411,
    "endFrame": 424,
    "highlight": true
  },
  {
    "text": "PELAN",
    "startFrame": 424,
    "endFrame": 444
  },
  {
    "text": "SAMBIL",
    "startFrame": 444,
    "endFrame": 456
  },
  {
    "text": "TERUS",
    "startFrame": 456,
    "endFrame": 466
  },
  {
    "text": "MENGETIK",
    "startFrame": 466,
    "endFrame": 476,
    "highlight": true
  },
  {
    "text": "PESAN",
    "startFrame": 476,
    "endFrame": 491
  },
  {
    "text": "JUJUR",
    "startFrame": 503,
    "endFrame": 532,
    "highlight": true
  },
  {
    "text": "DADAKU",
    "startFrame": 532,
    "endFrame": 551
  },
  {
    "text": "LANGSUNG",
    "startFrame": 551,
    "endFrame": 562
  },
  {
    "text": "DIPENUHI",
    "startFrame": 562,
    "endFrame": 578
  },
  {
    "text": "PRASANGKA",
    "startFrame": 578,
    "endFrame": 590,
    "highlight": true
  },
  {
    "text": "BURUK",
    "startFrame": 590,
    "endFrame": 618,
    "highlight": true
  },
  {
    "text": "KENAPA",
    "startFrame": 618,
    "endFrame": 631
  },
  {
    "text": "ISTRIKU",
    "startFrame": 631,
    "endFrame": 642,
    "highlight": true
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 642,
    "endFrame": 657
  },
  {
    "text": "CHATTING",
    "startFrame": 657,
    "endFrame": 667,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 667,
    "endFrame": 670
  },
  {
    "text": "TENGAH",
    "startFrame": 670,
    "endFrame": 680,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 680,
    "endFrame": 688,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 688,
    "endFrame": 698
  },
  {
    "text": "MENANGIS",
    "startFrame": 698,
    "endFrame": 731,
    "highlight": true
  },
  {
    "text": "SIAPA",
    "startFrame": 731,
    "endFrame": 742
  },
  {
    "text": "YANG",
    "startFrame": 742,
    "endFrame": 746
  },
  {
    "text": "DIA",
    "startFrame": 746,
    "endFrame": 753
  },
  {
    "text": "HUBUNGI",
    "startFrame": 753,
    "endFrame": 766
  },
  {
    "text": "SAMPAI",
    "startFrame": 766,
    "endFrame": 772
  },
  {
    "text": "HARUS",
    "startFrame": 772,
    "endFrame": 780
  },
  {
    "text": "MENJAUH",
    "startFrame": 780,
    "endFrame": 792,
    "highlight": true
  },
  {
    "text": "DARIKU",
    "startFrame": 792,
    "endFrame": 823
  },
  {
    "text": "MALAM",
    "startFrame": 834,
    "endFrame": 846,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 846,
    "endFrame": 859
  },
  {
    "text": "AKU",
    "startFrame": 859,
    "endFrame": 868
  },
  {
    "text": "MEMBERANIKAN",
    "startFrame": 868,
    "endFrame": 883
  },
  {
    "text": "DIRI",
    "startFrame": 883,
    "endFrame": 901
  },
  {
    "text": "BANGKIT",
    "startFrame": 901,
    "endFrame": 912
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 912,
    "endFrame": 936
  },
  {
    "text": "MENDEKAT",
    "startFrame": 936,
    "endFrame": 949
  },
  {
    "text": "DARI",
    "startFrame": 949,
    "endFrame": 954
  },
  {
    "text": "BELAKANG",
    "startFrame": 954,
    "endFrame": 986
  },
  {
    "text": "SAAT",
    "startFrame": 986,
    "endFrame": 993
  },
  {
    "text": "MENDENGAR",
    "startFrame": 993,
    "endFrame": 1007
  },
  {
    "text": "LANGKAHKU",
    "startFrame": 1007,
    "endFrame": 1030
  },
  {
    "text": "DIA",
    "startFrame": 1030,
    "endFrame": 1038
  },
  {
    "text": "KAGET",
    "startFrame": 1038,
    "endFrame": 1066,
    "highlight": true
  },
  {
    "text": "BURU-BURU",
    "startFrame": 1066,
    "endFrame": 1081
  },
  {
    "text": "MENGUSAP",
    "startFrame": 1081,
    "endFrame": 1094
  },
  {
    "text": "AIR",
    "startFrame": 1094,
    "endFrame": 1100,
    "highlight": true
  },
  {
    "text": "MATANYA",
    "startFrame": 1100,
    "endFrame": 1117,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1117,
    "endFrame": 1124
  },
  {
    "text": "MENCOBA",
    "startFrame": 1124,
    "endFrame": 1137
  },
  {
    "text": "MENYEMBUNYIKAN",
    "startFrame": 1137,
    "endFrame": 1157
  },
  {
    "text": "LAYAR",
    "startFrame": 1157,
    "endFrame": 1163
  },
  {
    "text": "HP-NYA",
    "startFrame": 1163,
    "endFrame": 1199
  },
  {
    "text": "TAPI",
    "startFrame": 1199,
    "endFrame": 1206
  },
  {
    "text": "MALAM",
    "startFrame": 1206,
    "endFrame": 1214,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1214,
    "endFrame": 1228
  },
  {
    "text": "AKU",
    "startFrame": 1228,
    "endFrame": 1234
  },
  {
    "text": "MEMINTANYA",
    "startFrame": 1234,
    "endFrame": 1252
  },
  {
    "text": "JUJUR",
    "startFrame": 1252,
    "endFrame": 1281,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 1293,
    "endFrame": 1303
  },
  {
    "text": "TANGAN",
    "startFrame": 1303,
    "endFrame": 1311
  },
  {
    "text": "GEMETAR",
    "startFrame": 1311,
    "endFrame": 1339,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 1339,
    "endFrame": 1346
  },
  {
    "text": "MENYERAHKAN",
    "startFrame": 1346,
    "endFrame": 1362
  },
  {
    "text": "HP-NYA",
    "startFrame": 1362,
    "endFrame": 1377
  },
  {
    "text": "KEPADAKU",
    "startFrame": 1377,
    "endFrame": 1410
  },
  {
    "text": "BEGITU",
    "startFrame": 1410,
    "endFrame": 1422
  },
  {
    "text": "MATAKU",
    "startFrame": 1422,
    "endFrame": 1432,
    "highlight": true
  },
  {
    "text": "MEMBACA",
    "startFrame": 1432,
    "endFrame": 1447
  },
  {
    "text": "NAMA",
    "startFrame": 1447,
    "endFrame": 1453
  },
  {
    "text": "KONTAK",
    "startFrame": 1453,
    "endFrame": 1464,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1464,
    "endFrame": 1469
  },
  {
    "text": "PALING",
    "startFrame": 1469,
    "endFrame": 1481
  },
  {
    "text": "ATAS",
    "startFrame": 1481,
    "endFrame": 1486
  },
  {
    "text": "LAYAR",
    "startFrame": 1486,
    "endFrame": 1517
  },
  {
    "text": "SELURUH",
    "startFrame": 1517,
    "endFrame": 1533
  },
  {
    "text": "AMARAH",
    "startFrame": 1533,
    "endFrame": 1548,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 1548,
    "endFrame": 1553
  },
  {
    "text": "CURIGAKU",
    "startFrame": 1553,
    "endFrame": 1573,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1573,
    "endFrame": 1588
  },
  {
    "text": "RUNTUH",
    "startFrame": 1588,
    "endFrame": 1601,
    "highlight": true
  },
  {
    "text": "SEKETIKA",
    "startFrame": 1601,
    "endFrame": 1631
  },
  {
    "text": "MAAF",
    "startFrame": 1648,
    "endFrame": 1661,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 1661,
    "endFrame": 1666
  },
  {
    "text": "MAS",
    "startFrame": 1666,
    "endFrame": 1692,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1692,
    "endFrame": 1697
  },
  {
    "text": "CUMA",
    "startFrame": 1697,
    "endFrame": 1704
  },
  {
    "text": "KANGEN",
    "startFrame": 1704,
    "endFrame": 1713,
    "highlight": true
  },
  {
    "text": "MAMA",
    "startFrame": 1713,
    "endFrame": 1730,
    "highlight": true
  },
  {
    "text": "KALAU",
    "startFrame": 1746,
    "endFrame": 1752
  },
  {
    "text": "LAGI",
    "startFrame": 1752,
    "endFrame": 1764
  },
  {
    "text": "CAPEK",
    "startFrame": 1764,
    "endFrame": 1774,
    "highlight": true
  },
  {
    "text": "BANGET",
    "startFrame": 1774,
    "endFrame": 1798
  },
  {
    "text": "AKU",
    "startFrame": 1798,
    "endFrame": 1802
  },
  {
    "text": "SUKA",
    "startFrame": 1802,
    "endFrame": 1810
  },
  {
    "text": "CURHAT",
    "startFrame": 1810,
    "endFrame": 1821,
    "highlight": true
  },
  {
    "text": "KE",
    "startFrame": 1821,
    "endFrame": 1826
  },
  {
    "text": "NOMOR",
    "startFrame": 1826,
    "endFrame": 1832
  },
  {
    "text": "MAMA",
    "startFrame": 1832,
    "endFrame": 1857,
    "highlight": true
  },
  {
    "text": "SOALNYA",
    "startFrame": 1857,
    "endFrame": 1883
  },
  {
    "text": "AKU",
    "startFrame": 1883,
    "endFrame": 1890
  },
  {
    "text": "NGGAK",
    "startFrame": 1890,
    "endFrame": 1897
  },
  {
    "text": "MAU",
    "startFrame": 1897,
    "endFrame": 1906
  },
  {
    "text": "BIKIN",
    "startFrame": 1906,
    "endFrame": 1914
  },
  {
    "text": "KAMU",
    "startFrame": 1914,
    "endFrame": 1922
  },
  {
    "text": "IKUT",
    "startFrame": 1922,
    "endFrame": 1928
  },
  {
    "text": "KEPIKIRAN",
    "startFrame": 1928,
    "endFrame": 1957,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1969,
    "endFrame": 1973
  },
  {
    "text": "LAYAR",
    "startFrame": 1973,
    "endFrame": 1987
  },
  {
    "text": "ITU",
    "startFrame": 1987,
    "endFrame": 1993
  },
  {
    "text": "TERTERA",
    "startFrame": 1993,
    "endFrame": 2008
  },
  {
    "text": "NAMA",
    "startFrame": 2008,
    "endFrame": 2013
  },
  {
    "text": "KONTAK",
    "startFrame": 2013,
    "endFrame": 2022,
    "highlight": true
  },
  {
    "text": "MAMA",
    "startFrame": 2022,
    "endFrame": 2051,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2051,
    "endFrame": 2058
  },
  {
    "text": "SUDAH",
    "startFrame": 2058,
    "endFrame": 2068
  },
  {
    "text": "BERPULANG",
    "startFrame": 2068,
    "endFrame": 2084,
    "highlight": true
  },
  {
    "text": "TIGA",
    "startFrame": 2084,
    "endFrame": 2096,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 2096,
    "endFrame": 2102,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 2102,
    "endFrame": 2131
  },
  {
    "text": "ISINYA",
    "startFrame": 2131,
    "endFrame": 2144
  },
  {
    "text": "DERETAN",
    "startFrame": 2144,
    "endFrame": 2156
  },
  {
    "text": "PESAN",
    "startFrame": 2156,
    "endFrame": 2169
  },
  {
    "text": "PANJANG",
    "startFrame": 2169,
    "endFrame": 2183
  },
  {
    "text": "YANG",
    "startFrame": 2183,
    "endFrame": 2189
  },
  {
    "text": "TAK",
    "startFrame": 2189,
    "endFrame": 2196
  },
  {
    "text": "PERNAH",
    "startFrame": 2196,
    "endFrame": 2209
  },
  {
    "text": "SEKALI",
    "startFrame": 2209,
    "endFrame": 2217
  },
  {
    "text": "PUN",
    "startFrame": 2217,
    "endFrame": 2220
  },
  {
    "text": "DIBALAS",
    "startFrame": 2220,
    "endFrame": 2249,
    "highlight": true
  },
  {
    "text": "SELALU",
    "startFrame": 2249,
    "endFrame": 2264
  },
  {
    "text": "DIAKHIRI",
    "startFrame": 2264,
    "endFrame": 2278
  },
  {
    "text": "KALIMAT",
    "startFrame": 2278,
    "endFrame": 2289
  },
  {
    "text": "YANG",
    "startFrame": 2289,
    "endFrame": 2292
  },
  {
    "text": "SAMA",
    "startFrame": 2292,
    "endFrame": 2320
  },
  {
    "text": "MA",
    "startFrame": 2320,
    "endFrame": 2340
  },
  {
    "text": "DOAIN",
    "startFrame": 2340,
    "endFrame": 2352,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 2352,
    "endFrame": 2358
  },
  {
    "text": "KUAT",
    "startFrame": 2358,
    "endFrame": 2367,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 2367,
    "endFrame": 2387
  },
  {
    "text": "JANGAN",
    "startFrame": 2387,
    "endFrame": 2400
  },
  {
    "text": "SAMPAI",
    "startFrame": 2400,
    "endFrame": 2411
  },
  {
    "text": "MAS",
    "startFrame": 2411,
    "endFrame": 2416,
    "highlight": true
  },
  {
    "text": "TAHU",
    "startFrame": 2416,
    "endFrame": 2424
  },
  {
    "text": "AKU",
    "startFrame": 2424,
    "endFrame": 2429
  },
  {
    "text": "LAGI",
    "startFrame": 2429,
    "endFrame": 2436
  },
  {
    "text": "CAPEK",
    "startFrame": 2436,
    "endFrame": 2464,
    "highlight": true
  },
  {
    "text": "AIR",
    "startFrame": 2481,
    "endFrame": 2491,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 2491,
    "endFrame": 2504,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2504,
    "endFrame": 2514
  },
  {
    "text": "JATUH",
    "startFrame": 2514,
    "endFrame": 2530
  },
  {
    "text": "MEMELUK",
    "startFrame": 2530,
    "endFrame": 2542,
    "highlight": true
  },
  {
    "text": "BAHUNYA",
    "startFrame": 2542,
    "endFrame": 2552
  },
  {
    "text": "ERAT-ERAT",
    "startFrame": 2552,
    "endFrame": 2572
  },
  {
    "text": "DI",
    "startFrame": 2572,
    "endFrame": 2577
  },
  {
    "text": "KAMAR",
    "startFrame": 2577,
    "endFrame": 2583
  },
  {
    "text": "YANG",
    "startFrame": 2583,
    "endFrame": 2589
  },
  {
    "text": "SUNYI",
    "startFrame": 2589,
    "endFrame": 2600
  },
  {
    "text": "ITU",
    "startFrame": 2600,
    "endFrame": 2622
  },
  {
    "text": "TERNYATA",
    "startFrame": 2622,
    "endFrame": 2648
  },
  {
    "text": "DI",
    "startFrame": 2648,
    "endFrame": 2652
  },
  {
    "text": "BALIK",
    "startFrame": 2652,
    "endFrame": 2659
  },
  {
    "text": "SENYUMNYA",
    "startFrame": 2659,
    "endFrame": 2672,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2672,
    "endFrame": 2680
  },
  {
    "text": "SELALU",
    "startFrame": 2680,
    "endFrame": 2694
  },
  {
    "text": "KUAT",
    "startFrame": 2694,
    "endFrame": 2701,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 2701,
    "endFrame": 2710
  },
  {
    "text": "HARI",
    "startFrame": 2710,
    "endFrame": 2736
  },
  {
    "text": "DIA",
    "startFrame": 2736,
    "endFrame": 2741
  },
  {
    "text": "MENYIMPAN",
    "startFrame": 2741,
    "endFrame": 2754
  },
  {
    "text": "LELAHNYA",
    "startFrame": 2754,
    "endFrame": 2771,
    "highlight": true
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 2771,
    "endFrame": 2797,
    "highlight": true
  },
  {
    "text": "DEMI",
    "startFrame": 2797,
    "endFrame": 2808
  },
  {
    "text": "MENJAGA",
    "startFrame": 2808,
    "endFrame": 2819
  },
  {
    "text": "TENANGKU",
    "startFrame": 2819,
    "endFrame": 2852,
    "highlight": true
  },
  {
    "text": "PELUKLAH",
    "startFrame": 2852,
    "endFrame": 2867,
    "highlight": true
  },
  {
    "text": "PASANGANMU",
    "startFrame": 2867,
    "endFrame": 2881,
    "highlight": true
  },
  {
    "text": "LEBIH",
    "startFrame": 2881,
    "endFrame": 2890
  },
  {
    "text": "ERAT",
    "startFrame": 2890,
    "endFrame": 2901
  },
  {
    "text": "MALAM",
    "startFrame": 2901,
    "endFrame": 2908,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 2908,
    "endFrame": 2928
  },
  {
    "text": "KARENA",
    "startFrame": 2928,
    "endFrame": 2937
  },
  {
    "text": "KADANG",
    "startFrame": 2937,
    "endFrame": 2957
  },
  {
    "text": "ORANG",
    "startFrame": 2957,
    "endFrame": 2966
  },
  {
    "text": "YANG",
    "startFrame": 2966,
    "endFrame": 2972
  },
  {
    "text": "TAMPAK",
    "startFrame": 2972,
    "endFrame": 2983
  },
  {
    "text": "PALING",
    "startFrame": 2983,
    "endFrame": 2994
  },
  {
    "text": "KUAT",
    "startFrame": 2994,
    "endFrame": 3010,
    "highlight": true
  },
  {
    "text": "ADALAH",
    "startFrame": 3010,
    "endFrame": 3022
  },
  {
    "text": "YANG",
    "startFrame": 3022,
    "endFrame": 3028
  },
  {
    "text": "PALING",
    "startFrame": 3028,
    "endFrame": 3041
  },
  {
    "text": "BUTUH",
    "startFrame": 3041,
    "endFrame": 3048
  },
  {
    "text": "DIDENGAR",
    "startFrame": 3048,
    "endFrame": 3068,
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
        "text": "Sudah",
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
    "startFrame": 40,
    "endFrame": 76,
    "tokens": [
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "terakhir,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 76,
    "endFrame": 92,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "sering",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 92,
    "endFrame": 123,
    "tokens": [
      {
        "text": "terbangun",
        "highlight": false
      },
      {
        "text": "sekitar",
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
    "startFrame": 123,
    "endFrame": 150,
    "tokens": [
      {
        "text": "dua",
        "highlight": true
      },
      {
        "text": "pagi",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 156,
    "endFrame": 176,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "mendapati",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 176,
    "endFrame": 196,
    "tokens": [
      {
        "text": "tempat",
        "highlight": false
      },
      {
        "text": "tidur",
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
    "startFrame": 196,
    "endFrame": 230,
    "tokens": [
      {
        "text": "sebelahku",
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
    "startFrame": 242,
    "endFrame": 264,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "sudut",
        "highlight": false
      },
      {
        "text": "kamar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 264,
    "endFrame": 291,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "gelap,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 291,
    "endFrame": 320,
    "tokens": [
      {
        "text": "terlihat",
        "highlight": false
      },
      {
        "text": "cahaya",
        "highlight": true
      },
      {
        "text": "layar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 320,
    "endFrame": 354,
    "tokens": [
      {
        "text": "HP",
        "highlight": true
      },
      {
        "text": "memantul",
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
    "startFrame": 354,
    "endFrame": 397,
    "tokens": [
      {
        "text": "wajah",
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
    "startFrame": 397,
    "endFrame": 424,
    "tokens": [
      {
        "text": "bahunya",
        "highlight": false
      },
      {
        "text": "bergetar",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 424,
    "endFrame": 466,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "sambil",
        "highlight": false
      },
      {
        "text": "terus",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 466,
    "endFrame": 497,
    "tokens": [
      {
        "text": "mengetik",
        "highlight": true
      },
      {
        "text": "pesan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 503,
    "endFrame": 532,
    "tokens": [
      {
        "text": "Jujur,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 532,
    "endFrame": 578,
    "tokens": [
      {
        "text": "dadaku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "dipenuhi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 578,
    "endFrame": 618,
    "tokens": [
      {
        "text": "prasangka",
        "highlight": true
      },
      {
        "text": "buruk.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 618,
    "endFrame": 657,
    "tokens": [
      {
        "text": "Kenapa",
        "highlight": false
      },
      {
        "text": "istriku",
        "highlight": true
      },
      {
        "text": "diam-diam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 657,
    "endFrame": 680,
    "tokens": [
      {
        "text": "chatting",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "tengah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 680,
    "endFrame": 731,
    "tokens": [
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "sampai",
        "highlight": false
      },
      {
        "text": "menangis?",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 731,
    "endFrame": 753,
    "tokens": [
      {
        "text": "Siapa",
        "highlight": false
      },
      {
        "text": "yang",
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
    "startFrame": 753,
    "endFrame": 780,
    "tokens": [
      {
        "text": "hubungi",
        "highlight": false
      },
      {
        "text": "sampai",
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
    "startFrame": 780,
    "endFrame": 829,
    "tokens": [
      {
        "text": "menjauh",
        "highlight": true
      },
      {
        "text": "dariku?",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 834,
    "endFrame": 868,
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
        "text": "aku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 868,
    "endFrame": 912,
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
        "text": "bangkit",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 912,
    "endFrame": 949,
    "tokens": [
      {
        "text": "pelan-pelan",
        "highlight": false
      },
      {
        "text": "mendekat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 949,
    "endFrame": 986,
    "tokens": [
      {
        "text": "dari",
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
    "startFrame": 986,
    "endFrame": 1030,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "mendengar",
        "highlight": false
      },
      {
        "text": "langkahku,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1030,
    "endFrame": 1066,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "kaget...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1066,
    "endFrame": 1100,
    "tokens": [
      {
        "text": "buru-buru",
        "highlight": false
      },
      {
        "text": "mengusap",
        "highlight": false
      },
      {
        "text": "air",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1100,
    "endFrame": 1137,
    "tokens": [
      {
        "text": "matanya",
        "highlight": true
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "mencoba",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1137,
    "endFrame": 1199,
    "tokens": [
      {
        "text": "menyembunyikan",
        "highlight": false
      },
      {
        "text": "layar",
        "highlight": false
      },
      {
        "text": "HP-nya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1199,
    "endFrame": 1228,
    "tokens": [
      {
        "text": "Tapi",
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
    "startFrame": 1228,
    "endFrame": 1287,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "memintanya",
        "highlight": false
      },
      {
        "text": "jujur.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1293,
    "endFrame": 1339,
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
    "startFrame": 1339,
    "endFrame": 1362,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "menyerahkan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1362,
    "endFrame": 1410,
    "tokens": [
      {
        "text": "HP-nya",
        "highlight": false
      },
      {
        "text": "kepadaku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1410,
    "endFrame": 1447,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "mataku",
        "highlight": true
      },
      {
        "text": "membaca",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1447,
    "endFrame": 1469,
    "tokens": [
      {
        "text": "nama",
        "highlight": false
      },
      {
        "text": "kontak",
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
    "startFrame": 1469,
    "endFrame": 1517,
    "tokens": [
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "atas",
        "highlight": false
      },
      {
        "text": "layar...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1517,
    "endFrame": 1548,
    "tokens": [
      {
        "text": "seluruh",
        "highlight": false
      },
      {
        "text": "amarah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1548,
    "endFrame": 1588,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "curigaku",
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
    "startFrame": 1588,
    "endFrame": 1637,
    "tokens": [
      {
        "text": "runtuh",
        "highlight": true
      },
      {
        "text": "seketika.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1648,
    "endFrame": 1692,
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
        "text": "Mas...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1692,
    "endFrame": 1736,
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
        "text": "kangen",
        "highlight": true
      },
      {
        "text": "Mama.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1746,
    "endFrame": 1764,
    "tokens": [
      {
        "text": "Kalau",
        "highlight": false
      },
      {
        "text": "lagi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1764,
    "endFrame": 1798,
    "tokens": [
      {
        "text": "capek",
        "highlight": true
      },
      {
        "text": "banget,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1798,
    "endFrame": 1821,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "suka",
        "highlight": false
      },
      {
        "text": "curhat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1821,
    "endFrame": 1857,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "nomor",
        "highlight": false
      },
      {
        "text": "Mama...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1857,
    "endFrame": 1897,
    "tokens": [
      {
        "text": "soalnya",
        "highlight": false
      },
      {
        "text": "aku",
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
    "startFrame": 1897,
    "endFrame": 1922,
    "tokens": [
      {
        "text": "mau",
        "highlight": false
      },
      {
        "text": "bikin",
        "highlight": false
      },
      {
        "text": "kamu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1922,
    "endFrame": 1963,
    "tokens": [
      {
        "text": "ikut",
        "highlight": false
      },
      {
        "text": "kepikiran.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1969,
    "endFrame": 1987,
    "tokens": [
      {
        "text": "Di",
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
    "startFrame": 1987,
    "endFrame": 2013,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "tertera",
        "highlight": false
      },
      {
        "text": "nama",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2013,
    "endFrame": 2051,
    "tokens": [
      {
        "text": "kontak",
        "highlight": true
      },
      {
        "text": "Mama...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2051,
    "endFrame": 2084,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "berpulang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2084,
    "endFrame": 2131,
    "tokens": [
      {
        "text": "tiga",
        "highlight": true
      },
      {
        "text": "tahun",
        "highlight": true
      },
      {
        "text": "lalu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2131,
    "endFrame": 2169,
    "tokens": [
      {
        "text": "Isinya",
        "highlight": false
      },
      {
        "text": "deretan",
        "highlight": false
      },
      {
        "text": "pesan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2169,
    "endFrame": 2196,
    "tokens": [
      {
        "text": "panjang",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "tak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2196,
    "endFrame": 2217,
    "tokens": [
      {
        "text": "pernah",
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
    "startFrame": 2217,
    "endFrame": 2249,
    "tokens": [
      {
        "text": "pun",
        "highlight": false
      },
      {
        "text": "dibalas,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2249,
    "endFrame": 2289,
    "tokens": [
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "diakhiri",
        "highlight": false
      },
      {
        "text": "kalimat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2289,
    "endFrame": 2320,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sama",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2320,
    "endFrame": 2340,
    "tokens": [
      {
        "text": "Ma,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2340,
    "endFrame": 2387,
    "tokens": [
      {
        "text": "doain",
        "highlight": true
      },
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "kuat",
        "highlight": true
      },
      {
        "text": "ya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2387,
    "endFrame": 2411,
    "tokens": [
      {
        "text": "jangan",
        "highlight": false
      },
      {
        "text": "sampai",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2411,
    "endFrame": 2429,
    "tokens": [
      {
        "text": "Mas",
        "highlight": true
      },
      {
        "text": "tahu",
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
    "startFrame": 2429,
    "endFrame": 2470,
    "tokens": [
      {
        "text": "lagi",
        "highlight": false
      },
      {
        "text": "capek.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2481,
    "endFrame": 2514,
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
    "startFrame": 2514,
    "endFrame": 2552,
    "tokens": [
      {
        "text": "jatuh",
        "highlight": false
      },
      {
        "text": "memeluk",
        "highlight": true
      },
      {
        "text": "bahunya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2552,
    "endFrame": 2583,
    "tokens": [
      {
        "text": "erat-erat",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kamar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2583,
    "endFrame": 2622,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sunyi",
        "highlight": false
      },
      {
        "text": "itu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2622,
    "endFrame": 2659,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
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
    "startFrame": 2659,
    "endFrame": 2694,
    "tokens": [
      {
        "text": "senyumnya",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2694,
    "endFrame": 2736,
    "tokens": [
      {
        "text": "kuat",
        "highlight": true
      },
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "hari...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2736,
    "endFrame": 2754,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "menyimpan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2754,
    "endFrame": 2808,
    "tokens": [
      {
        "text": "lelahnya",
        "highlight": true
      },
      {
        "text": "sendirian",
        "highlight": true
      },
      {
        "text": "demi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2808,
    "endFrame": 2852,
    "tokens": [
      {
        "text": "menjaga",
        "highlight": false
      },
      {
        "text": "tenangku.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2852,
    "endFrame": 2890,
    "tokens": [
      {
        "text": "Peluklah",
        "highlight": true
      },
      {
        "text": "pasanganmu",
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
    "startFrame": 2890,
    "endFrame": 2928,
    "tokens": [
      {
        "text": "erat",
        "highlight": false
      },
      {
        "text": "malam",
        "highlight": true
      },
      {
        "text": "ini,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2928,
    "endFrame": 2966,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "kadang",
        "highlight": false
      },
      {
        "text": "orang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2966,
    "endFrame": 2994,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "tampak",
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
    "startFrame": 2994,
    "endFrame": 3028,
    "tokens": [
      {
        "text": "kuat",
        "highlight": true
      },
      {
        "text": "adalah",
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
    "startFrame": 3028,
    "endFrame": 3082,
    "tokens": [
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "butuh",
        "highlight": false
      },
      {
        "text": "didengar.",
        "highlight": true
      }
    ]
  }
],
};
