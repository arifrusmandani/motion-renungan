import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 10 (Debut Engine 3D Toon V4): "KEPALA IKAN KESUKAAN IBU"
 * - 100% Tanpa Adegan HP (Script-First Choreography dengan Character3DV4 bersendi penuh)
 * - Color Script 3 Babak Cerah Tanpa Vignette Hitam Pekat:
 *   Babak 1: Sore Keemasan Hangat (#F5E5CA + Sunbeam #FFE08A)
 *   Babak 2: Siang Akhir Pekan Segar & Lega (#EBF4EF + 3 Ikan Gurame Besar)
 *   Babak 3: Jam 23:15 Biru Malam Tenang + Sorot Satu Lampu Gantung Kuning (#FFCE6B)
 * - Subtitle Frasa Pendek Sinematik (2-3 kata Sentence Case, Plus Jakarta Sans)
 */
export const EPISODE_KEPALA_IKAN_IBU: EpisodeConfig = {
  id: 'KepalaIkanIbu',
  title: {
    line1: 'KEPALA IKAN',
    line2: 'Kesukaan Ibu',
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/kepala-ikan-ibu/vo.mp3',
  bgmSrc: 'assets/kepala-ikan-ibu/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat anak melihat Ibu duduk sendirian di dapur malam sampai selesai gumaman Ibu
  bgmSilenceRange: [1728, 2378],
  blackHoldFrames: 18,
  shots: [
    // === BABAK 1: MASA KECIL — SORE KEEMASAN DI RUANG MAKAN ===
    {
      // Global 0..178 (178f) — Ibu berjalan dari depan kompor membawa piring ikan goreng beruap lalu menaruhnya di meja
      id: 's01-ibu-bawa-ikan-dari-kompor',
      durationInFrames: 178,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4GoldenAfternoon',
        ep10ActEra: 'act1Afternoon',
        ep10FoodState: 'wholeFishOnCenter',
        ep10PlatterAppearFrame: 145,
        camFrom: [0.06, 1.54, 4.18],
        camTo: [0.02, 1.44, 3.74],
        lookFrom: [0.02, 0.96, -0.62],
        lookTo: [0.0, 0.9, -0.35],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-muda-antar-ikan',
            role: 'ibuMuda',
            walkFrom: [0.38, 0, -1.48],
            position: [-0.28, 0, -0.72],
            walkRotationYFrom: -0.22,
            rotationY: 0.24,
            scale: 0.95,
            posture: 'stand',
            action: 'walkCarryPlatter',
            walkFrames: [6, 132],
            propHeld: 'friedFishPlatter',
            hidePropAfterFrame: 145,
            mood: 'warmSmile',
            blinkOffset: 14,
          },
          {
            id: 'anak-kecil-tunggu',
            role: 'anakKecil',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 0.74,
            posture: 'sitChair',
            action: 'sitHappyWait',
            mood: 'happy',
            headYaw: 0.12,
            blinkOffset: 42,
          },
        ],
      },
    },
    {
      // Global 178..352 (174f) — Ibu duduk & menyendokkan potongan daging tengah yang tebal ke piring anak
      id: 's02-ibu-taruh-daging-tengah-ke-anak',
      durationInFrames: 174,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4GoldenAfternoon',
        ep10ActEra: 'act1Afternoon',
        ep10FoodState: 'servingMiddleToChild',
        ep10StateTransitionFrame: 118,
        camFrom: [0.04, 1.38, 3.68],
        camTo: [0.06, 1.32, 3.38],
        lookFrom: [0.0, 0.86, -0.18],
        lookTo: [0.03, 0.84, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-muda-sendok-daging',
            role: 'ibuMuda',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitServeMiddleToChild',
            actionFrames: [18, 145],
            propHeld: 'spoonWithMeat',
            showPropFromFrame: 46,
            hidePropAfterFrame: 118,
            mood: 'warmSmile',
            headPitch: 0.08,
            blinkOffset: 22,
          },
          {
            id: 'anak-kecil-terima-daging',
            role: 'anakKecil',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 0.74,
            posture: 'sitChair',
            action: 'sitHappyWait',
            mood: 'happy',
            headPitch: 0.06,
            blinkOffset: 55,
          },
        ],
      },
    },
    {
      // Global 352..513 (161f) — Ibu cuma mengambil potongan kepala ikan yang penuh tulang ke piringnya sendiri
      id: 's03-ibu-ambil-kepala-ikan',
      durationInFrames: 161,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4GoldenAfternoon',
        ep10ActEra: 'act1Afternoon',
        ep10FoodState: 'headOnMomMiddleOnChild',
        ep10StateTransitionFrame: 104,
        camFrom: [-0.06, 1.34, 3.45],
        camTo: [-0.1, 1.28, 3.2],
        lookFrom: [-0.04, 0.86, -0.16],
        lookTo: [-0.08, 0.84, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-muda-ambil-kepala',
            role: 'ibuMuda',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitTakeHeadToSelf',
            actionFrames: [20, 128],
            propHeld: 'spoonWithHead',
            showPropFromFrame: 44,
            hidePropAfterFrame: 104,
            mood: 'warmSmile',
            headPitch: 0.08,
            blinkOffset: 10,
          },
          {
            id: 'anak-kecil-mulai-makan',
            role: 'anakKecil',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 0.74,
            posture: 'sitChair',
            action: 'sitEatHappy',
            actionFrames: [10, 150],
            propHeld: 'spoon',
            mood: 'happy',
            blinkOffset: 48,
          },
        ],
      },
    },
    {
      // Global 513..757 (244f) — Dialog langsung Ibu hangat di meja makan ("Makan yang banyak ya, Nak...")
      id: 's04-dialog-ibu-suka-kepala-ikan',
      durationInFrames: 244,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4GoldenAfternoon',
        ep10ActEra: 'act1Afternoon',
        ep10FoodState: 'headOnMomMiddleOnChild',
        ep10StateTransitionFrame: 0,
        camFrom: [0.06, 1.32, 3.4],
        camTo: [-0.04, 1.28, 3.12],
        lookFrom: [-0.02, 0.88, -0.16],
        lookTo: [-0.08, 0.88, -0.16],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-muda-bicara',
            role: 'ibuMuda',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'warmSmile',
            headYaw: -0.06,
            speakingWindows: [
              [0, 45],
              [57, 225],
            ],
            blinkOffset: 30,
          },
          {
            id: 'anak-kecil-dengar-ibu',
            role: 'anakKecil',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 0.74,
            posture: 'sitChair',
            action: 'sitEatHappy',
            propHeld: 'spoon',
            mood: 'happy',
            headYaw: 0.08,
            blinkOffset: 65,
          },
        ],
      },
    },

    // === BABAK 2: 20 TAHUN KEMUDIAN — SIANG CERAH & 3 EKOR IKAN GURAME BESAR ===
    {
      // Global 745..1185 (440f, dissolve 12f dari 757) — Anak dewasa pulang membawa 3 ekor ikan gurame besar
      id: 's05-20-tahun-tiga-ikan-gurame',
      durationInFrames: 440,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4DaylightBright',
        ep10ActEra: 'act2BrightNoon',
        ep10FoodState: 'threeBigGurameFull',
        camFrom: [0.08, 1.5, 4.05],
        camTo: [0.02, 1.38, 3.55],
        lookFrom: [0.0, 0.9, -0.35],
        lookTo: [0.0, 0.86, -0.18],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-dewasa-senang',
            role: 'ibuDewasa',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            blinkOffset: 18,
          },
          {
            id: 'anak-dewasa-hidangkan-gurame',
            role: 'anakDewasa',
            walkFrom: [0.46, 0, -1.35],
            position: [0.36, 0, -0.68],
            walkRotationYFrom: -0.2,
            rotationY: -0.4,
            scale: 1.02,
            posture: 'stand',
            action: 'walk',
            walkFrames: [16, 138],
            mood: 'warmSmile',
            blinkOffset: 52,
          },
        ],
      },
    },
    {
      // Global 1185..1468 (283f) — Tangan Ibu tetap refleks menyisihkan daging tengah ke anak & ambil kepalanya lagi
      id: 's06-ibu-tetap-refleks-ambil-kepala',
      durationInFrames: 283,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4DaylightBright',
        ep10ActEra: 'act2BrightNoon',
        ep10FoodState: 'threeGurameMomStillTakesHead',
        ep10StateTransitionFrame: 152,
        camFrom: [0.06, 1.36, 3.66],
        camTo: [0.0, 1.3, 3.36],
        lookFrom: [0.0, 0.86, -0.16],
        lookTo: [-0.03, 0.84, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-dewasa-refleks-sendok',
            role: 'ibuDewasa',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitServeMiddleToChild',
            actionFrames: [36, 198],
            propHeld: 'spoonWithMeat',
            showPropFromFrame: 62,
            hidePropAfterFrame: 152,
            mood: 'warmSmile',
            headPitch: 0.07,
            blinkOffset: 24,
          },
          {
            id: 'anak-dewasa-heran-perhatikan',
            role: 'anakDewasa',
            position: [0.58, 0, -0.15],
            rotationY: -0.92,
            scale: 1.02,
            posture: 'sitChair',
            action: 'sitObserveMom',
            mood: 'neutral',
            moodAfter: { atLocalFrame: 115, mood: 'thoughtful' },
            headYaw: 0.08,
            headPitch: 0.05,
            blinkOffset: 61,
          },
        ],
      },
    },

    // === BABAK 3: JAM 23:15 MALAM DI DAPUR — TWIST & EMOTIONAL SILENCE DROP ===
    {
      // Global 1456..1732 (276f, dissolve 12f dari 1468) — Anak jalan ke dapur malam & langkahnya terhenti di ambang pintu
      id: 's07-langkah-terhenti-ambang-pintu-malam',
      durationInFrames: 276,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4NightPendantWarm',
        ep10ActEra: 'act3NightLamp',
        ep10FoodState: 'nightLeftoverPlate',
        ep10ShowDoorwayFrame: true,
        camFrom: [0.16, 1.48, 4.45],
        camTo: [0.1, 1.4, 4.02],
        lookFrom: [-0.04, 0.94, -0.05],
        lookTo: [-0.08, 0.9, -0.1],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-malam-sendirian-jauh',
            role: 'ibuDewasa',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            headPitch: 0.12,
            blinkOffset: 15,
          },
          {
            id: 'anak-berhenti-di-ambang-pintu',
            role: 'anakDewasa',
            walkFrom: [0.58, 0, 1.72],
            position: [0.44, 0, 0.92],
            walkRotationYFrom: -2.48,
            rotationY: -2.35,
            scale: 1.02,
            posture: 'stand',
            action: 'walkStopDoorway',
            walkFrames: [18, 192],
            mood: 'neutral',
            moodAfter: { atLocalFrame: 185, mood: 'surprised' },
            blinkOffset: 44,
          },
        ],
      },
    },
    {
      // Global 1732..2224 (492f) — SILENCE DROP: Ibu duduk di bawah lampu kuning, pelan-pelan mencuil sisa daging tengah & memejamkan mata
      id: 's08-silence-drop-ibu-cuil-daging-tengah',
      durationInFrames: 492,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4NightPendantWarm',
        ep10ActEra: 'act3NightLamp',
        ep10FoodState: 'nightLeftoverPlate',
        camFrom: [0.0, 1.34, 3.32],
        camTo: [-0.16, 1.22, 2.52],
        lookFrom: [-0.16, 0.88, -0.15],
        lookTo: [-0.34, 0.9, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-malam-cuil-daging',
            role: 'ibuDewasa',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitPinchAndTasteFish',
            actionFrames: [200, 425],
            propHeld: 'fishFlake',
            showPropFromFrame: 258,
            hidePropAfterFrame: 382,
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 358, mood: 'peacefulSavor' },
            eyesClosedFrames: [358, 492],
            headPitch: 0.06,
            blinkOffset: 28,
          },
        ],
      },
    },
    {
      // Global 2224..2378 (154f) — Gumaman jujur Ibu dalam keheningan ("Ternyata... daging bagian tengah itu seenak ini ya...")
      id: 's09-gumaman-ibu-seenak-ini',
      durationInFrames: 154,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4NightPendantWarm',
        ep10ActEra: 'act3NightLamp',
        ep10FoodState: 'nightLeftoverPlate',
        camFrom: [-0.2, 1.2, 2.46],
        camTo: [-0.24, 1.18, 2.28],
        lookFrom: [-0.4, 0.91, -0.15],
        lookTo: [-0.44, 0.91, -0.15],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-gumam-lirih',
            role: 'ibuDewasa',
            position: [-0.58, 0, -0.15],
            rotationY: 1.04,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'peacefulSavor',
            eyesClosedFrames: [0, 46],
            speakingWindows: [
              [8, 46],
              [52, 138],
            ],
            headPitch: 0.04,
            blinkOffset: 19,
          },
        ],
      },
    },
    {
      // Global 2378..2708 (330f) — Penutup emosional two-plane: Anak menyentuh dada dengan mata berkaca di ambang pintu, Ibu di bawah lampu kuning
      id: 's10-penutup-anak-di-ambang-pintu',
      durationInFrames: 330,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'ruangMakanDapurIbuV4',
        lighting: 'v4NightPendantWarm',
        ep10ActEra: 'act3NightLamp',
        ep10FoodState: 'nightLeftoverPlate',
        ep10ShowDoorwayFrame: true,
        camFrom: [0.04, 1.38, 4.18],
        camTo: [0.06, 1.44, 4.52],
        lookFrom: [-0.02, 0.92, 0.1],
        lookTo: [-0.04, 0.9, 0.02],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'ibu-akhir-tenang',
            role: 'ibuDewasa',
            position: [-0.58, 0, -0.15],
            rotationY: 0.92,
            scale: 0.95,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            headPitch: 0.06,
            blinkOffset: 12,
          },
          {
            id: 'anak-menyentuh-dada-haru',
            role: 'anakDewasa',
            position: [0.44, 0, 0.82],
            rotationY: -0.38,
            scale: 1.02,
            posture: 'stand',
            action: 'standTouchChest',
            actionFrames: [12, 76],
            mood: 'moved',
            teary: true,
            headPitch: 0.1,
            blinkOffset: 49,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-sore-angin-burung-1',
      src: 'assets/kepala-ikan-ibu/sfx/afternoon_breeze_birds.mp3',
      startFrame: 0,
      durationInFrames: 420,
      volume: 0.34,
    },
    {
      id: 'sfx-goreng-ikan-awal',
      src: 'assets/kepala-ikan-ibu/sfx/frying_sizzle_soft.mp3',
      startFrame: 2,
      durationInFrames: 100,
      volume: 0.42,
    },
    {
      id: 'sfx-piring-ikan-diletakkan',
      src: 'assets/kepala-ikan-ibu/sfx/plate_set_wood.mp3',
      startFrame: 141,
      durationInFrames: 44,
      volume: 0.68,
    },
    {
      id: 'sfx-sendok-daging-tengah',
      src: 'assets/kepala-ikan-ibu/sfx/spoon_clink_plate.mp3',
      startFrame: 288,
      durationInFrames: 58,
      volume: 0.62,
    },
    {
      id: 'sfx-sendok-kepala-ikan',
      src: 'assets/kepala-ikan-ibu/sfx/spoon_clink_plate.mp3',
      startFrame: 450,
      durationInFrames: 58,
      volume: 0.58,
    },
    {
      id: 'sfx-siang-cerah-ambience',
      src: 'assets/kepala-ikan-ibu/sfx/afternoon_breeze_birds.mp3',
      startFrame: 755,
      durationInFrames: 420,
      volume: 0.28,
    },
    {
      id: 'sfx-piring-gurame-besar',
      src: 'assets/kepala-ikan-ibu/sfx/plate_set_wood.mp3',
      startFrame: 880,
      durationInFrames: 44,
      volume: 0.56,
    },
    {
      id: 'sfx-sendok-refleks-dewasa',
      src: 'assets/kepala-ikan-ibu/sfx/spoon_clink_plate.mp3',
      startFrame: 1330,
      durationInFrames: 58,
      volume: 0.6,
    },
    {
      id: 'sfx-malam-jangkrik-jam-1',
      src: 'assets/kepala-ikan-ibu/sfx/night_kitchen_clock_crickets.mp3',
      startFrame: 1465,
      durationInFrames: 420,
      volume: 0.42,
    },
    {
      id: 'sfx-langkah-terhenti-pintu',
      src: 'assets/kepala-ikan-ibu/sfx/footsteps_stop_tile.mp3',
      startFrame: 1582,
      durationInFrames: 66,
      volume: 0.72,
    },
    {
      id: 'sfx-malam-jangkrik-jam-2',
      src: 'assets/kepala-ikan-ibu/sfx/night_kitchen_clock_crickets.mp3',
      startFrame: 1885,
      durationInFrames: 420,
      volume: 0.44,
    },
    {
      id: 'sfx-malam-jangkrik-jam-3',
      src: 'assets/kepala-ikan-ibu/sfx/night_kitchen_clock_crickets.mp3',
      startFrame: 2305,
      durationInFrames: 400,
      volume: 0.34,
    },
  ],
  words: [
  {
    "text": "WAKTU",
    "startFrame": 3,
    "endFrame": 14
  },
  {
    "text": "KAMI",
    "startFrame": 14,
    "endFrame": 20
  },
  {
    "text": "KECIL",
    "startFrame": 20,
    "endFrame": 28
  },
  {
    "text": "DULU",
    "startFrame": 28,
    "endFrame": 56
  },
  {
    "text": "SETIAP",
    "startFrame": 56,
    "endFrame": 68
  },
  {
    "text": "IBU",
    "startFrame": 68,
    "endFrame": 77
  },
  {
    "text": "SELESAI",
    "startFrame": 77,
    "endFrame": 88
  },
  {
    "text": "MENGGORENG",
    "startFrame": 88,
    "endFrame": 104
  },
  {
    "text": "SATU",
    "startFrame": 104,
    "endFrame": 116
  },
  {
    "text": "EKOR",
    "startFrame": 116,
    "endFrame": 125
  },
  {
    "text": "IKAN",
    "startFrame": 125,
    "endFrame": 137
  },
  {
    "text": "BUAT",
    "startFrame": 137,
    "endFrame": 142
  },
  {
    "text": "MAKAN",
    "startFrame": 142,
    "endFrame": 149
  },
  {
    "text": "SORE",
    "startFrame": 149,
    "endFrame": 178
  },
  {
    "text": "IBU",
    "startFrame": 178,
    "endFrame": 188
  },
  {
    "text": "SELALU",
    "startFrame": 188,
    "endFrame": 203
  },
  {
    "text": "MEMBELAH",
    "startFrame": 203,
    "endFrame": 217
  },
  {
    "text": "BAGIAN",
    "startFrame": 217,
    "endFrame": 227
  },
  {
    "text": "DAGING",
    "startFrame": 227,
    "endFrame": 238,
    "highlight": true
  },
  {
    "text": "TENGAH",
    "startFrame": 238,
    "endFrame": 248,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 248,
    "endFrame": 257
  },
  {
    "text": "PALING",
    "startFrame": 257,
    "endFrame": 269
  },
  {
    "text": "TEBAL",
    "startFrame": 269,
    "endFrame": 293
  },
  {
    "text": "LALU",
    "startFrame": 293,
    "endFrame": 303
  },
  {
    "text": "MENARUHNYA",
    "startFrame": 303,
    "endFrame": 317
  },
  {
    "text": "KE",
    "startFrame": 317,
    "endFrame": 320
  },
  {
    "text": "PIRINGKU",
    "startFrame": 320,
    "endFrame": 352
  },
  {
    "text": "SEMENTARA",
    "startFrame": 352,
    "endFrame": 365
  },
  {
    "text": "KE",
    "startFrame": 365,
    "endFrame": 371
  },
  {
    "text": "PIRINGNYA",
    "startFrame": 371,
    "endFrame": 381
  },
  {
    "text": "SENDIRI",
    "startFrame": 381,
    "endFrame": 406
  },
  {
    "text": "IBU",
    "startFrame": 406,
    "endFrame": 415
  },
  {
    "text": "CUMA",
    "startFrame": 415,
    "endFrame": 422
  },
  {
    "text": "MENGAMBIL",
    "startFrame": 422,
    "endFrame": 435
  },
  {
    "text": "POTONGAN",
    "startFrame": 435,
    "endFrame": 445
  },
  {
    "text": "KEPALA",
    "startFrame": 445,
    "endFrame": 457,
    "highlight": true
  },
  {
    "text": "IKAN",
    "startFrame": 457,
    "endFrame": 470
  },
  {
    "text": "YANG",
    "startFrame": 470,
    "endFrame": 476
  },
  {
    "text": "PENUH",
    "startFrame": 476,
    "endFrame": 485
  },
  {
    "text": "TULANG",
    "startFrame": 485,
    "endFrame": 513,
    "highlight": true
  },
  {
    "text": "MAKAN",
    "startFrame": 513,
    "endFrame": 525
  },
  {
    "text": "YANG",
    "startFrame": 525,
    "endFrame": 530
  },
  {
    "text": "BANYAK",
    "startFrame": 530,
    "endFrame": 542
  },
  {
    "text": "YA",
    "startFrame": 542,
    "endFrame": 546
  },
  {
    "text": "NAK",
    "startFrame": 546,
    "endFrame": 558
  },
  {
    "text": "IBU",
    "startFrame": 570,
    "endFrame": 581
  },
  {
    "text": "MAH",
    "startFrame": 581,
    "endFrame": 586
  },
  {
    "text": "DARI",
    "startFrame": 586,
    "endFrame": 594
  },
  {
    "text": "DULU",
    "startFrame": 594,
    "endFrame": 609
  },
  {
    "text": "PALING",
    "startFrame": 609,
    "endFrame": 618
  },
  {
    "text": "SUKA",
    "startFrame": 618,
    "endFrame": 633
  },
  {
    "text": "BAGIAN",
    "startFrame": 633,
    "endFrame": 642
  },
  {
    "text": "KEPALA",
    "startFrame": 642,
    "endFrame": 659,
    "highlight": true
  },
  {
    "text": "IKAN",
    "startFrame": 659,
    "endFrame": 682
  },
  {
    "text": "RASANYA",
    "startFrame": 682,
    "endFrame": 700
  },
  {
    "text": "PALING",
    "startFrame": 700,
    "endFrame": 718
  },
  {
    "text": "GURIH",
    "startFrame": 718,
    "endFrame": 738,
    "highlight": true
  },
  {
    "text": "DUA",
    "startFrame": 751,
    "endFrame": 759
  },
  {
    "text": "PULUH",
    "startFrame": 759,
    "endFrame": 768
  },
  {
    "text": "TAHUN",
    "startFrame": 768,
    "endFrame": 777
  },
  {
    "text": "BERLALU",
    "startFrame": 777,
    "endFrame": 810
  },
  {
    "text": "AKU",
    "startFrame": 810,
    "endFrame": 816
  },
  {
    "text": "TUMBUH",
    "startFrame": 816,
    "endFrame": 823
  },
  {
    "text": "PERCAYA",
    "startFrame": 823,
    "endFrame": 845
  },
  {
    "text": "KALAU",
    "startFrame": 845,
    "endFrame": 857
  },
  {
    "text": "IBU",
    "startFrame": 857,
    "endFrame": 869
  },
  {
    "text": "MEMANG",
    "startFrame": 869,
    "endFrame": 879
  },
  {
    "text": "BENERAN",
    "startFrame": 879,
    "endFrame": 893
  },
  {
    "text": "SUKA",
    "startFrame": 893,
    "endFrame": 900
  },
  {
    "text": "KEPALA",
    "startFrame": 900,
    "endFrame": 909,
    "highlight": true
  },
  {
    "text": "IKAN",
    "startFrame": 909,
    "endFrame": 938
  },
  {
    "text": "SAMPAI",
    "startFrame": 938,
    "endFrame": 948
  },
  {
    "text": "WAKTU",
    "startFrame": 948,
    "endFrame": 956
  },
  {
    "text": "SUDAH",
    "startFrame": 956,
    "endFrame": 965
  },
  {
    "text": "KERJA",
    "startFrame": 965,
    "endFrame": 979
  },
  {
    "text": "DAN",
    "startFrame": 979,
    "endFrame": 984
  },
  {
    "text": "PULANG",
    "startFrame": 984,
    "endFrame": 991
  },
  {
    "text": "AKHIR",
    "startFrame": 991,
    "endFrame": 998
  },
  {
    "text": "PEKAN",
    "startFrame": 998,
    "endFrame": 1026
  },
  {
    "text": "AKU",
    "startFrame": 1026,
    "endFrame": 1032
  },
  {
    "text": "SENGAJA",
    "startFrame": 1032,
    "endFrame": 1048
  },
  {
    "text": "BELI",
    "startFrame": 1048,
    "endFrame": 1058
  },
  {
    "text": "TIGA",
    "startFrame": 1058,
    "endFrame": 1068,
    "highlight": true
  },
  {
    "text": "EKOR",
    "startFrame": 1068,
    "endFrame": 1078
  },
  {
    "text": "IKAN",
    "startFrame": 1078,
    "endFrame": 1083
  },
  {
    "text": "GURAME",
    "startFrame": 1083,
    "endFrame": 1095
  },
  {
    "text": "BESAR",
    "startFrame": 1095,
    "endFrame": 1113
  },
  {
    "text": "SUPAYA",
    "startFrame": 1113,
    "endFrame": 1125
  },
  {
    "text": "SEMUA",
    "startFrame": 1125,
    "endFrame": 1140
  },
  {
    "text": "KEBAGIAN",
    "startFrame": 1140,
    "endFrame": 1154
  },
  {
    "text": "DAGING",
    "startFrame": 1154,
    "endFrame": 1163,
    "highlight": true
  },
  {
    "text": "UTUH",
    "startFrame": 1163,
    "endFrame": 1171
  },
  {
    "text": "TAPI",
    "startFrame": 1190,
    "endFrame": 1198
  },
  {
    "text": "WAKTU",
    "startFrame": 1198,
    "endFrame": 1209
  },
  {
    "text": "MAKAN",
    "startFrame": 1209,
    "endFrame": 1217
  },
  {
    "text": "BARENG",
    "startFrame": 1217,
    "endFrame": 1224
  },
  {
    "text": "DI",
    "startFrame": 1224,
    "endFrame": 1230
  },
  {
    "text": "MEJA",
    "startFrame": 1230,
    "endFrame": 1254
  },
  {
    "text": "TANGAN",
    "startFrame": 1254,
    "endFrame": 1265
  },
  {
    "text": "IBU",
    "startFrame": 1265,
    "endFrame": 1274
  },
  {
    "text": "TETAP",
    "startFrame": 1274,
    "endFrame": 1286
  },
  {
    "text": "REFLEKS",
    "startFrame": 1286,
    "endFrame": 1298,
    "highlight": true
  },
  {
    "text": "MENYISIHKAN",
    "startFrame": 1298,
    "endFrame": 1315
  },
  {
    "text": "DAGING",
    "startFrame": 1315,
    "endFrame": 1325,
    "highlight": true
  },
  {
    "text": "TENGAHNYA",
    "startFrame": 1325,
    "endFrame": 1338,
    "highlight": true
  },
  {
    "text": "KE",
    "startFrame": 1338,
    "endFrame": 1345
  },
  {
    "text": "PIRINGKU",
    "startFrame": 1345,
    "endFrame": 1381
  },
  {
    "text": "DAN",
    "startFrame": 1381,
    "endFrame": 1394
  },
  {
    "text": "KEMBALI",
    "startFrame": 1394,
    "endFrame": 1410
  },
  {
    "text": "MENGAMBIL",
    "startFrame": 1410,
    "endFrame": 1423
  },
  {
    "text": "BAGIAN",
    "startFrame": 1423,
    "endFrame": 1431
  },
  {
    "text": "KEPALANYA",
    "startFrame": 1431,
    "endFrame": 1459,
    "highlight": true
  },
  {
    "text": "MALAM",
    "startFrame": 1472,
    "endFrame": 1485
  },
  {
    "text": "ITU",
    "startFrame": 1485,
    "endFrame": 1491
  },
  {
    "text": "JAM",
    "startFrame": 1491,
    "endFrame": 1496
  },
  {
    "text": "SEBELAS",
    "startFrame": 1496,
    "endFrame": 1505
  },
  {
    "text": "LEWAT",
    "startFrame": 1505,
    "endFrame": 1535
  },
  {
    "text": "AKU",
    "startFrame": 1535,
    "endFrame": 1540
  },
  {
    "text": "KELUAR",
    "startFrame": 1540,
    "endFrame": 1548
  },
  {
    "text": "KAMAR",
    "startFrame": 1548,
    "endFrame": 1560
  },
  {
    "text": "KARENA",
    "startFrame": 1560,
    "endFrame": 1570
  },
  {
    "text": "HAUS",
    "startFrame": 1570,
    "endFrame": 1584
  },
  {
    "text": "MAU",
    "startFrame": 1584,
    "endFrame": 1589
  },
  {
    "text": "AMBIL",
    "startFrame": 1589,
    "endFrame": 1599
  },
  {
    "text": "MINUM",
    "startFrame": 1599,
    "endFrame": 1605
  },
  {
    "text": "KE",
    "startFrame": 1605,
    "endFrame": 1608
  },
  {
    "text": "DAPUR",
    "startFrame": 1608,
    "endFrame": 1641
  },
  {
    "text": "LANGKAHKU",
    "startFrame": 1641,
    "endFrame": 1659
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1659,
    "endFrame": 1676
  },
  {
    "text": "TERHENTI",
    "startFrame": 1676,
    "endFrame": 1686,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1686,
    "endFrame": 1690
  },
  {
    "text": "AMBANG",
    "startFrame": 1690,
    "endFrame": 1698
  },
  {
    "text": "PINTU",
    "startFrame": 1698,
    "endFrame": 1719
  },
  {
    "text": "DI",
    "startFrame": 1736,
    "endFrame": 1742
  },
  {
    "text": "BAWAH",
    "startFrame": 1742,
    "endFrame": 1750
  },
  {
    "text": "LAMPU",
    "startFrame": 1750,
    "endFrame": 1760
  },
  {
    "text": "KUNING",
    "startFrame": 1760,
    "endFrame": 1774
  },
  {
    "text": "RUANG",
    "startFrame": 1774,
    "endFrame": 1781
  },
  {
    "text": "MAKAN",
    "startFrame": 1781,
    "endFrame": 1791
  },
  {
    "text": "YANG",
    "startFrame": 1791,
    "endFrame": 1796
  },
  {
    "text": "SEPI",
    "startFrame": 1796,
    "endFrame": 1825
  },
  {
    "text": "IBU",
    "startFrame": 1825,
    "endFrame": 1833
  },
  {
    "text": "DUDUK",
    "startFrame": 1833,
    "endFrame": 1841
  },
  {
    "text": "SENDIRIAN",
    "startFrame": 1841,
    "endFrame": 1862,
    "highlight": true
  },
  {
    "text": "MENGHADAPI",
    "startFrame": 1862,
    "endFrame": 1880
  },
  {
    "text": "PIRING",
    "startFrame": 1880,
    "endFrame": 1892
  },
  {
    "text": "SISA",
    "startFrame": 1892,
    "endFrame": 1901
  },
  {
    "text": "MAKAN",
    "startFrame": 1901,
    "endFrame": 1909
  },
  {
    "text": "TADI",
    "startFrame": 1909,
    "endFrame": 1921
  },
  {
    "text": "PELAN-PELAN",
    "startFrame": 1940,
    "endFrame": 1976
  },
  {
    "text": "IBU",
    "startFrame": 1976,
    "endFrame": 1983
  },
  {
    "text": "MENCUIL",
    "startFrame": 1983,
    "endFrame": 2000,
    "highlight": true
  },
  {
    "text": "SEDIKIT",
    "startFrame": 2000,
    "endFrame": 2013
  },
  {
    "text": "SISA",
    "startFrame": 2013,
    "endFrame": 2023
  },
  {
    "text": "DAGING",
    "startFrame": 2023,
    "endFrame": 2033,
    "highlight": true
  },
  {
    "text": "TENGAH",
    "startFrame": 2033,
    "endFrame": 2043,
    "highlight": true
  },
  {
    "text": "IKAN",
    "startFrame": 2043,
    "endFrame": 2053
  },
  {
    "text": "YANG",
    "startFrame": 2053,
    "endFrame": 2057
  },
  {
    "text": "BELUM",
    "startFrame": 2057,
    "endFrame": 2065
  },
  {
    "text": "HABIS",
    "startFrame": 2065,
    "endFrame": 2092
  },
  {
    "text": "MEMEJAMKAN",
    "startFrame": 2092,
    "endFrame": 2115
  },
  {
    "text": "MATA",
    "startFrame": 2115,
    "endFrame": 2127
  },
  {
    "text": "MENIKMATINYA",
    "startFrame": 2127,
    "endFrame": 2164
  },
  {
    "text": "LALU",
    "startFrame": 2164,
    "endFrame": 2175
  },
  {
    "text": "BERGUMAM",
    "startFrame": 2175,
    "endFrame": 2194
  },
  {
    "text": "PELAN",
    "startFrame": 2194,
    "endFrame": 2213
  },
  {
    "text": "TERNYATA",
    "startFrame": 2232,
    "endFrame": 2276
  },
  {
    "text": "DAGING",
    "startFrame": 2276,
    "endFrame": 2290,
    "highlight": true
  },
  {
    "text": "BAGIAN",
    "startFrame": 2290,
    "endFrame": 2299
  },
  {
    "text": "TENGAH",
    "startFrame": 2299,
    "endFrame": 2309,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2309,
    "endFrame": 2318
  },
  {
    "text": "SEENAK",
    "startFrame": 2318,
    "endFrame": 2333,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 2333,
    "endFrame": 2345
  },
  {
    "text": "YA",
    "startFrame": 2345,
    "endFrame": 2362
  },
  {
    "text": "SELAMA",
    "startFrame": 2380,
    "endFrame": 2393
  },
  {
    "text": "DUA",
    "startFrame": 2393,
    "endFrame": 2398
  },
  {
    "text": "PULUH",
    "startFrame": 2398,
    "endFrame": 2407
  },
  {
    "text": "TAHUN",
    "startFrame": 2407,
    "endFrame": 2433
  },
  {
    "text": "IBU",
    "startFrame": 2433,
    "endFrame": 2441
  },
  {
    "text": "BUKANNYA",
    "startFrame": 2441,
    "endFrame": 2455
  },
  {
    "text": "SUKA",
    "startFrame": 2455,
    "endFrame": 2467
  },
  {
    "text": "KEPALA",
    "startFrame": 2467,
    "endFrame": 2476,
    "highlight": true
  },
  {
    "text": "IKAN",
    "startFrame": 2476,
    "endFrame": 2486
  },
  {
    "text": "YANG",
    "startFrame": 2486,
    "endFrame": 2490
  },
  {
    "text": "PENUH",
    "startFrame": 2490,
    "endFrame": 2497
  },
  {
    "text": "DURI",
    "startFrame": 2497,
    "endFrame": 2529,
    "highlight": true
  },
  {
    "text": "LAUK",
    "startFrame": 2529,
    "endFrame": 2537
  },
  {
    "text": "DI",
    "startFrame": 2537,
    "endFrame": 2541
  },
  {
    "text": "MEJA",
    "startFrame": 2541,
    "endFrame": 2549
  },
  {
    "text": "KAMI",
    "startFrame": 2549,
    "endFrame": 2558
  },
  {
    "text": "DULU",
    "startFrame": 2558,
    "endFrame": 2590
  },
  {
    "text": "MEMANG",
    "startFrame": 2590,
    "endFrame": 2597
  },
  {
    "text": "NGGAK",
    "startFrame": 2597,
    "endFrame": 2603
  },
  {
    "text": "PERNAH",
    "startFrame": 2603,
    "endFrame": 2612
  },
  {
    "text": "CUKUP",
    "startFrame": 2612,
    "endFrame": 2627,
    "highlight": true
  },
  {
    "text": "KALAU",
    "startFrame": 2627,
    "endFrame": 2635
  },
  {
    "text": "IBU",
    "startFrame": 2635,
    "endFrame": 2643
  },
  {
    "text": "IKUT",
    "startFrame": 2643,
    "endFrame": 2649
  },
  {
    "text": "MAKAN",
    "startFrame": 2649,
    "endFrame": 2661
  },
  {
    "text": "BAGIAN",
    "startFrame": 2661,
    "endFrame": 2670
  },
  {
    "text": "TENGAHNYA",
    "startFrame": 2670,
    "endFrame": 2692,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 3,
    "endFrame": 56,
    "tokens": [
      {
        "text": "Waktu",
        "highlight": false
      },
      {
        "text": "kami",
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
    "startFrame": 56,
    "endFrame": 88,
    "tokens": [
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "Ibu",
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
    "startFrame": 88,
    "endFrame": 125,
    "tokens": [
      {
        "text": "menggoreng",
        "highlight": false
      },
      {
        "text": "satu",
        "highlight": false
      },
      {
        "text": "ekor",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 125,
    "endFrame": 142,
    "tokens": [
      {
        "text": "ikan",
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
    "startFrame": 142,
    "endFrame": 178,
    "tokens": [
      {
        "text": "makan",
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
    "startFrame": 178,
    "endFrame": 217,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "membelah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 217,
    "endFrame": 248,
    "tokens": [
      {
        "text": "bagian",
        "highlight": false
      },
      {
        "text": "daging",
        "highlight": true
      },
      {
        "text": "tengah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 248,
    "endFrame": 293,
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
        "text": "tebal,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 293,
    "endFrame": 317,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "menaruhnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 317,
    "endFrame": 352,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "piringku.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 352,
    "endFrame": 371,
    "tokens": [
      {
        "text": "Sementara",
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
    "startFrame": 371,
    "endFrame": 406,
    "tokens": [
      {
        "text": "piringnya",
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
    "startFrame": 406,
    "endFrame": 435,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "mengambil",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 435,
    "endFrame": 470,
    "tokens": [
      {
        "text": "potongan",
        "highlight": false
      },
      {
        "text": "kepala",
        "highlight": true
      },
      {
        "text": "ikan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 470,
    "endFrame": 513,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "penuh",
        "highlight": false
      },
      {
        "text": "tulang.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 513,
    "endFrame": 542,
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
        "text": "banyak",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 542,
    "endFrame": 564,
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
    "startFrame": 570,
    "endFrame": 594,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": false
      },
      {
        "text": "mah",
        "highlight": false
      },
      {
        "text": "dari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 594,
    "endFrame": 633,
    "tokens": [
      {
        "text": "dulu",
        "highlight": false
      },
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "suka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 633,
    "endFrame": 682,
    "tokens": [
      {
        "text": "bagian",
        "highlight": false
      },
      {
        "text": "kepala",
        "highlight": true
      },
      {
        "text": "ikan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 682,
    "endFrame": 744,
    "tokens": [
      {
        "text": "rasanya",
        "highlight": false
      },
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "gurih.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 751,
    "endFrame": 768,
    "tokens": [
      {
        "text": "Dua",
        "highlight": false
      },
      {
        "text": "puluh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 768,
    "endFrame": 810,
    "tokens": [
      {
        "text": "tahun",
        "highlight": false
      },
      {
        "text": "berlalu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 810,
    "endFrame": 845,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "tumbuh",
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
    "startFrame": 845,
    "endFrame": 879,
    "tokens": [
      {
        "text": "kalau",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": false
      },
      {
        "text": "memang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 879,
    "endFrame": 900,
    "tokens": [
      {
        "text": "beneran",
        "highlight": false
      },
      {
        "text": "suka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 900,
    "endFrame": 938,
    "tokens": [
      {
        "text": "kepala",
        "highlight": true
      },
      {
        "text": "ikan.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 938,
    "endFrame": 965,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "waktu",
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
    "startFrame": 965,
    "endFrame": 991,
    "tokens": [
      {
        "text": "kerja",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 991,
    "endFrame": 1026,
    "tokens": [
      {
        "text": "akhir",
        "highlight": false
      },
      {
        "text": "pekan,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1026,
    "endFrame": 1058,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "sengaja",
        "highlight": false
      },
      {
        "text": "beli",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1058,
    "endFrame": 1083,
    "tokens": [
      {
        "text": "tiga",
        "highlight": true
      },
      {
        "text": "ekor",
        "highlight": false
      },
      {
        "text": "ikan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1083,
    "endFrame": 1125,
    "tokens": [
      {
        "text": "gurame",
        "highlight": false
      },
      {
        "text": "besar",
        "highlight": false
      },
      {
        "text": "supaya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1125,
    "endFrame": 1154,
    "tokens": [
      {
        "text": "semua",
        "highlight": false
      },
      {
        "text": "kebagian",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1154,
    "endFrame": 1177,
    "tokens": [
      {
        "text": "daging",
        "highlight": true
      },
      {
        "text": "utuh.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1190,
    "endFrame": 1217,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "waktu",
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
    "startFrame": 1217,
    "endFrame": 1254,
    "tokens": [
      {
        "text": "bareng",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "meja,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1254,
    "endFrame": 1286,
    "tokens": [
      {
        "text": "tangan",
        "highlight": false
      },
      {
        "text": "Ibu",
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
    "startFrame": 1286,
    "endFrame": 1325,
    "tokens": [
      {
        "text": "refleks",
        "highlight": true
      },
      {
        "text": "menyisihkan",
        "highlight": false
      },
      {
        "text": "daging",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1325,
    "endFrame": 1381,
    "tokens": [
      {
        "text": "tengahnya",
        "highlight": true
      },
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "piringku...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1381,
    "endFrame": 1423,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kembali",
        "highlight": false
      },
      {
        "text": "mengambil",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1423,
    "endFrame": 1465,
    "tokens": [
      {
        "text": "bagian",
        "highlight": false
      },
      {
        "text": "kepalanya.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1472,
    "endFrame": 1496,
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
        "text": "jam",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1496,
    "endFrame": 1535,
    "tokens": [
      {
        "text": "sebelas",
        "highlight": false
      },
      {
        "text": "lewat,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1535,
    "endFrame": 1560,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "keluar",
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
    "startFrame": 1560,
    "endFrame": 1589,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "haus",
        "highlight": false
      },
      {
        "text": "mau",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1589,
    "endFrame": 1605,
    "tokens": [
      {
        "text": "ambil",
        "highlight": false
      },
      {
        "text": "minum",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1605,
    "endFrame": 1641,
    "tokens": [
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "dapur.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1641,
    "endFrame": 1686,
    "tokens": [
      {
        "text": "Langkahku",
        "highlight": false
      },
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "terhenti",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1686,
    "endFrame": 1725,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "ambang",
        "highlight": false
      },
      {
        "text": "pintu.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1736,
    "endFrame": 1760,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "bawah",
        "highlight": false
      },
      {
        "text": "lampu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1760,
    "endFrame": 1791,
    "tokens": [
      {
        "text": "kuning",
        "highlight": false
      },
      {
        "text": "ruang",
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
    "startFrame": 1791,
    "endFrame": 1825,
    "tokens": [
      {
        "text": "yang",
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
    "startFrame": 1825,
    "endFrame": 1862,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": false
      },
      {
        "text": "duduk",
        "highlight": false
      },
      {
        "text": "sendirian",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1862,
    "endFrame": 1901,
    "tokens": [
      {
        "text": "menghadapi",
        "highlight": false
      },
      {
        "text": "piring",
        "highlight": false
      },
      {
        "text": "sisa",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1901,
    "endFrame": 1927,
    "tokens": [
      {
        "text": "makan",
        "highlight": false
      },
      {
        "text": "tadi.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1940,
    "endFrame": 1976,
    "tokens": [
      {
        "text": "Pelan-pelan,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1976,
    "endFrame": 2013,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": false
      },
      {
        "text": "mencuil",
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
    "startFrame": 2013,
    "endFrame": 2043,
    "tokens": [
      {
        "text": "sisa",
        "highlight": false
      },
      {
        "text": "daging",
        "highlight": true
      },
      {
        "text": "tengah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2043,
    "endFrame": 2057,
    "tokens": [
      {
        "text": "ikan",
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
    "startFrame": 2057,
    "endFrame": 2092,
    "tokens": [
      {
        "text": "belum",
        "highlight": false
      },
      {
        "text": "habis,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2092,
    "endFrame": 2164,
    "tokens": [
      {
        "text": "memejamkan",
        "highlight": false
      },
      {
        "text": "mata",
        "highlight": false
      },
      {
        "text": "menikmatinya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2164,
    "endFrame": 2219,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "bergumam",
        "highlight": false
      },
      {
        "text": "pelan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2232,
    "endFrame": 2276,
    "tokens": [
      {
        "text": "Ternyata...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2276,
    "endFrame": 2299,
    "tokens": [
      {
        "text": "daging",
        "highlight": true
      },
      {
        "text": "bagian",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2299,
    "endFrame": 2333,
    "tokens": [
      {
        "text": "tengah",
        "highlight": true
      },
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "seenak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 2333,
    "endFrame": 2368,
    "tokens": [
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "ya...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2380,
    "endFrame": 2398,
    "tokens": [
      {
        "text": "Selama",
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
    "startFrame": 2398,
    "endFrame": 2433,
    "tokens": [
      {
        "text": "puluh",
        "highlight": false
      },
      {
        "text": "tahun,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2433,
    "endFrame": 2467,
    "tokens": [
      {
        "text": "Ibu",
        "highlight": false
      },
      {
        "text": "bukannya",
        "highlight": false
      },
      {
        "text": "suka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2467,
    "endFrame": 2490,
    "tokens": [
      {
        "text": "kepala",
        "highlight": true
      },
      {
        "text": "ikan",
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
    "startFrame": 2490,
    "endFrame": 2529,
    "tokens": [
      {
        "text": "penuh",
        "highlight": false
      },
      {
        "text": "duri.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2529,
    "endFrame": 2549,
    "tokens": [
      {
        "text": "Lauk",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "meja",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2549,
    "endFrame": 2590,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "dulu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2590,
    "endFrame": 2612,
    "tokens": [
      {
        "text": "memang",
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
    "startFrame": 2612,
    "endFrame": 2643,
    "tokens": [
      {
        "text": "cukup",
        "highlight": true
      },
      {
        "text": "kalau",
        "highlight": false
      },
      {
        "text": "Ibu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2643,
    "endFrame": 2661,
    "tokens": [
      {
        "text": "ikut",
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
    "startFrame": 2661,
    "endFrame": 2704,
    "tokens": [
      {
        "text": "bagian",
        "highlight": false
      },
      {
        "text": "tengahnya.",
        "highlight": true
      }
    ]
  }
],
};
