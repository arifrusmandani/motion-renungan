import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 27 (Empati Sosial Sinematik V5): "SATPAM YANG SELALU MENYAPA" (D3)
 * - 3 Set 3D Baru: Gerbang Kompleks & Pos Satpam -> Interior Pos & Laci Usang -> Macro Buku Catatan Tulisan Tangan Pak Budi
 * - Prop Baru V5: bukuCatatanCokelat
 */
export const EPISODE_SATPAM_SELALU_MENYAPA: EpisodeConfig = {
  id: 'SatpamSelaluMenyapa',
  title: {
    line1: 'BUKU CATATAN SATPAM',
    line2: 'Yang Diam-Diam Menjaga Setiap Hari',
  },
  coverThumbnail: {
    src: 'assets/covers/ep027-bg.jpg',
    badge: 'EP 27 • EMPATI SOSIAL',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/satpam-selalu-menyapa/vo.mp3',
  bgmSrc: 'assets/satpam-selalu-menyapa/bgm.mp3',
  bgmVolume: 0.14,
  // Emotional Silence Drop saat membuka buku catatan Pak Budi & membaca "Sudah sampai rumah dengan selamat"
  bgmSilenceRange: [1729, 2255],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..231): Pagi cerah di gerbang kompleks — Pak Budi berdiri tegap di depan pos satpam ===
    {
      id: 's01-pagi-gerbang-pak-budi-tegap',
      durationInFrames: 231,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPosSatpamKompleksV4',
        lighting: 'v4DaylightBright',
        ep27TimeMode: 'brightMorning',
        ep27ShowPassingCar: true,
        ep27CarZFrom: -4.2,
        ep27CarZTo: 1.8,
        ep27CarFrames: [10, 231],
        ep27PortalOpen: true,
        camFrom: [1.45, 1.72, 3.65],
        camTo: [0.65, 1.48, 2.55],
        camArcX: -0.06,
        lookFrom: [-0.85, 1.15, -0.15],
        lookTo: [-0.95, 1.12, 0.25],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pak-budi-gerbang-pagi-1',
            role: 'satpamRS',
            position: [-1.05, 0.12, 0.35],
            rotationY: 1.15,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 2 (Global 231..478): Close-up hangat Pak Budi melambai ramah: "Pagi, Mas Dimas! Hati-hati di jalan!" ===
    {
      id: 's02-pak-budi-senyum-sapa-pagi',
      durationInFrames: 247,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPosSatpamKompleksV4',
        lighting: 'v4DaylightBright',
        ep27TimeMode: 'brightMorning',
        ep27ShowPassingCar: false,
        ep27PortalOpen: true,
        camFrom: [0.55, 1.42, 1.68],
        camTo: [0.28, 1.38, 1.38],
        camArcX: -0.03,
        lookFrom: [-1.05, 1.24, 0.35],
        lookTo: [-1.05, 1.24, 0.35],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pak-budi-menyapa-2',
            role: 'satpamRS',
            position: [-1.05, 0.12, 0.35],
            rotationY: 0.92,
            scale: 0.98,
            posture: 'stand',
            action: 'standOfferTissue',
            speakingWindows: [[135, 243]],
            mood: 'happy',
            headPitch: -0.02,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 3 (Global 478..893): Mobil warga melaju terburu-buru melewati gerbang tanpa menoleh; Pak Budi tetap tersenyum ===
    {
      id: 's03-warga-buru-buru-mengangguk-di-mobil',
      durationInFrames: 415,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPosSatpamKompleksV4',
        lighting: 'v4DaylightBright',
        ep27TimeMode: 'brightMorning',
        ep27ShowPassingCar: true,
        ep27CarZFrom: -2.4,
        ep27CarZTo: 4.5,
        ep27CarFrames: [12, 360],
        ep27PortalOpen: true,
        camFrom: [-0.35, 1.56, 3.85],
        camTo: [0.55, 1.48, 2.75],
        camArcX: 0.08,
        lookFrom: [0.35, 0.95, 0.25],
        lookTo: [-0.45, 1.08, 0.35],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pak-budi-lambai-mobil-3',
            role: 'satpamRS',
            position: [-1.05, 0.12, 0.35],
            rotationY: 1.25,
            scale: 0.98,
            posture: 'stand',
            action: 'standOfferTissue',
            mood: 'warmSmile',
            moodAfter: { atLocalFrame: 240, mood: 'thoughtful' },
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 4 (Global 881..1183, dissolve 12f -> 302f): TIME-SKIP — Pos satpam gerbang sepi, kursi kosong, Pak Budi pensiun ===
    {
      id: 's04-pos-satpam-sepi-pak-budi-pensiun',
      durationInFrames: 302,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPosSatpamKompleksV4',
        lighting: 'v4RainySlateAfternoon',
        ep27TimeMode: 'overcastEmpty',
        ep27ShowPassingCar: false,
        ep27PortalOpen: true,
        camFrom: [0.85, 1.58, 3.15],
        camTo: [-0.15, 1.38, 2.15],
        camArcX: -0.06,
        lookFrom: [-1.85, 0.98, 0.25],
        lookTo: [-1.85, 0.85, 0.35],
        fov: 46,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 5 (Global 1183..1397): Sore di dalam pos satpam — Mas Dimas & warga membereskan meja & membuka laci usang ===
    {
      id: 's05-bereskan-meja-laci-pos-satpam',
      durationInFrames: 214,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorPosSatpamMejaV4',
        lighting: 'v4GoldenAfternoon',
        ep27DrawerOpen: true,
        ep27ShowNotebookOnDesk: true,
        camFrom: [-0.85, 1.58, 1.75],
        camTo: [-0.28, 1.44, 1.22],
        camArcX: 0.05,
        lookFrom: [0.05, 0.98, -0.35],
        lookTo: [0.18, 0.92, -0.25],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-bereskan-pos-5',
            role: 'karyawanArif',
            position: [0.22, 0, 0.42],
            rotationY: Math.PI - 0.15,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            headPitch: 0.22,
            blinkOffset: 18,
          },
          {
            id: 'pengurus-warga-5',
            role: 'bapakMuda',
            position: [-0.62, 0, 0.35],
            rotationY: Math.PI + 0.45,
            scale: 0.96,
            posture: 'stand',
            action: 'idle',
            mood: 'thoughtful',
            headPitch: 0.18,
            blinkOffset: 36,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1397..1729): Menemukan buku tulis cokelat tebal — saat dibuka semua langsung terdiam! ===
    {
      id: 's06-temukan-buku-cokelat-semua-terdiam',
      durationInFrames: 332,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorPosSatpamMejaV4',
        lighting: 'v4GoldenAfternoon',
        ep27DrawerOpen: true,
        ep27ShowNotebookOnDesk: false,
        camFrom: [0.72, 1.42, 1.62],
        camTo: [0.48, 1.38, 1.36],
        camArcX: -0.03,
        lookFrom: [-0.12, 1.16, 0.22],
        lookTo: [-0.12, 1.16, 0.22],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-buka-buku-6',
            role: 'karyawanArif',
            position: [-0.12, 0, 0.22],
            rotationY: 0.42,
            scale: 0.98,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'bukuCatatanCokelat',
            mood: 'thoughtful',
            moodAfter: { atLocalFrame: 190, mood: 'surprised' },
            headPitch: 0.2,
            blinkOffset: 22,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1729..2255): TWIST MACRO BUKU CATATAN — Nama anak-anak kompleks + "✓ Sudah sampai rumah" ===
    {
      id: 's07-macro-buku-catatan-anak-kompleks',
      durationInFrames: 526,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'bukuCatatanSatpamMacroV4',
        lighting: 'v4GoldenAfternoon',
        camFrom: [0.0, 0.14, 2.86],
        camTo: [0.0, -0.14, 2.60],
        camArcY: -0.02,
        lookFrom: [0.0, 0.14, 0.0],
        lookTo: [0.0, -0.14, 0.0],
        fov: 42,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 8 (Global 2243..2527, dissolve 12f -> 284f): FLASHBACK — 12 tahun Pak Budi hafal wajah & jadwal warga ===
    {
      id: 's08-flashback-pak-budi-jaga-gerbang-12-tahun',
      durationInFrames: 284,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPosSatpamKompleksV4',
        lighting: 'v4GoldenAfternoon',
        ep27TimeMode: 'goldenAfternoon',
        ep27ShowPassingCar: false,
        ep27PortalOpen: true,
        camFrom: [0.25, 1.38, 1.85],
        camTo: [-0.15, 1.32, 1.35],
        camArcX: -0.04,
        lookFrom: [-1.05, 1.18, 0.35],
        lookTo: [-1.05, 1.18, 0.35],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pak-budi-catat-12-tahun-8',
            role: 'satpamRS',
            position: [-1.05, 0.12, 0.35],
            rotationY: 0.78,
            scale: 0.98,
            posture: 'stand',
            action: 'standOfferTissue',
            propHeld: 'bukuCatatanCokelat',
            mood: 'warmSmile',
            headPitch: 0.14,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 9 (Global 2527..2784): FLASHBACK SORE — Pak Budi menanti anak SD pulang sekolah melintas gerbang dengan aman ===
    {
      id: 's09-flashback-anak-sd-pulang-aman',
      durationInFrames: 257,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPosSatpamKompleksV4',
        lighting: 'v4WarungDuskWarm',
        ep27TimeMode: 'goldenAfternoon',
        ep27ShowPassingCar: false,
        ep27PortalOpen: true,
        camFrom: [1.55, 1.64, 4.15],
        camTo: [0.95, 1.52, 3.35],
        camArcX: -0.06,
        lookFrom: [-0.28, 1.02, 0.10],
        lookTo: [-0.28, 1.02, -0.45],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'pak-budi-awasi-anak-9',
            role: 'satpamRS',
            position: [-1.05, 0.12, 0.35],
            rotationY: 1.45,
            scale: 0.98,
            posture: 'stand',
            action: 'idle',
            propHeld: 'bukuCatatanCokelat',
            mood: 'happy',
            blinkOffset: 28,
          },
          {
            id: 'anak-sd-pulang-aman-9',
            role: 'anakSeragamSD',
            walkFrom: [0.45, 0, 2.15],
            position: [0.45, 0, -1.65],
            walkRotationYFrom: Math.PI,
            rotationY: Math.PI,
            scale: 0.76,
            posture: 'stand',
            action: 'walk',
            walkFrames: [8, 245],
            wearBackpack: true,
            mood: 'happy',
            blinkOffset: 16,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2772..3144, dissolve 12f -> 372f): Kembali ke pos — Mas Dimas berkaca-kaca memeluk buku catatan Pak Budi ===
    {
      id: 's10-kembali-mas-dimas-berkaca-kaca',
      durationInFrames: 372,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'interiorPosSatpamMejaV4',
        lighting: 'v4WarungDuskWarm',
        ep27DrawerOpen: true,
        ep27ShowNotebookOnDesk: false,
        camFrom: [0.68, 1.40, 1.65],
        camTo: [0.46, 1.36, 1.38],
        camArcX: -0.02,
        lookFrom: [-0.12, 1.14, 0.22],
        lookTo: [-0.12, 1.14, 0.22],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-terharu-buku-10',
            role: 'karyawanArif',
            position: [-0.12, 0, 0.22],
            rotationY: 0.45,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            propHeld: 'bukuCatatanCokelat',
            mood: 'moved',
            teary: true,
            headPitch: 0.14,
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 11 (Global 3132..3376, dissolve 12f -> 244f): Pull-back senja emas hangat di gerbang pos satpam ===
    {
      id: 's11-penutup-gerbang-senja-hangat',
      durationInFrames: 244,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'gerbangPosSatpamKompleksV4',
        lighting: 'v4GoldenAfternoon',
        ep27TimeMode: 'goldenAfternoon',
        ep27ShowPassingCar: false,
        ep27PortalOpen: true,
        camFrom: [0.35, 1.38, 2.25],
        camTo: [1.15, 1.72, 3.65],
        camArcY: 0.08,
        lookFrom: [-0.95, 1.08, 0.15],
        lookTo: [-0.95, 1.18, -0.35],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'dimas-hormat-pos-11',
            role: 'karyawanArif',
            position: [-0.55, 0.12, 0.65],
            rotationY: -2.45,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            propHeld: 'bukuCatatanCokelat',
            mood: 'peacefulSavor',
            headPitch: 0.04,
            blinkOffset: 30,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-morning-birds-1',
      src: 'assets/satpam-selalu-menyapa/sfx/morning_complex_birds_gate.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-morning-birds-2',
      src: 'assets/satpam-selalu-menyapa/sfx/morning_complex_birds_gate.mp3',
      startFrame: 424,
      durationInFrames: 420,
      volume: 0.34,
    },
    {
      id: 'sfx-car-pass-gate',
      src: 'assets/satpam-selalu-menyapa/sfx/car_pass_gate_gentle.mp3',
      startFrame: 520,
      durationInFrames: 90,
      volume: 0.54,
    },
    {
      id: 'sfx-empty-post-wind',
      src: 'assets/satpam-selalu-menyapa/sfx/quiet_empty_post_wind.mp3',
      startFrame: 895,
      durationInFrames: 340,
      volume: 0.4,
    },
    {
      id: 'sfx-drawer-open',
      src: 'assets/satpam-selalu-menyapa/sfx/wooden_drawer_open_creak.mp3',
      startFrame: 1350,
      durationInFrames: 66,
      volume: 0.56,
    },
    {
      id: 'sfx-notebook-open',
      src: 'assets/satpam-selalu-menyapa/sfx/notebook_pages_turn_soft.mp3',
      startFrame: 1580,
      durationInFrames: 76,
      volume: 0.58,
    },
    {
      id: 'sfx-afternoon-neighborhood-1',
      src: 'assets/satpam-selalu-menyapa/sfx/afternoon_warm_neighborhood.mp3',
      startFrame: 2260,
      durationInFrames: 360,
      volume: 0.4,
    },
    {
      id: 'sfx-afternoon-neighborhood-2',
      src: 'assets/satpam-selalu-menyapa/sfx/afternoon_warm_neighborhood.mp3',
      startFrame: 2620,
      durationInFrames: 360,
      volume: 0.38,
    },
    {
      id: 'sfx-afternoon-neighborhood-outro',
      src: 'assets/satpam-selalu-menyapa/sfx/afternoon_warm_neighborhood.mp3',
      startFrame: 3020,
      durationInFrames: 360,
      volume: 0.34,
    },
  ],
  words: [
  {
    "text": "SETIAP",
    "startFrame": 4,
    "endFrame": 15
  },
  {
    "text": "PAGI",
    "startFrame": 15,
    "endFrame": 26,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 26,
    "endFrame": 33
  },
  {
    "text": "BERANGKAT",
    "startFrame": 33,
    "endFrame": 46
  },
  {
    "text": "KERJA",
    "startFrame": 46,
    "endFrame": 58
  },
  {
    "text": "MELEWATI",
    "startFrame": 58,
    "endFrame": 70
  },
  {
    "text": "GERBANG",
    "startFrame": 70,
    "endFrame": 83,
    "highlight": true
  },
  {
    "text": "KOMPLEKS",
    "startFrame": 83,
    "endFrame": 110
  },
  {
    "text": "PAK",
    "startFrame": 110,
    "endFrame": 117,
    "highlight": true
  },
  {
    "text": "BUDI",
    "startFrame": 117,
    "endFrame": 128,
    "highlight": true
  },
  {
    "text": "SI",
    "startFrame": 128,
    "endFrame": 133
  },
  {
    "text": "SATPAM",
    "startFrame": 133,
    "endFrame": 143,
    "highlight": true
  },
  {
    "text": "TUA",
    "startFrame": 143,
    "endFrame": 156
  },
  {
    "text": "SELALU",
    "startFrame": 156,
    "endFrame": 172
  },
  {
    "text": "BERDIRI",
    "startFrame": 172,
    "endFrame": 183
  },
  {
    "text": "TEGAP",
    "startFrame": 183,
    "endFrame": 193
  },
  {
    "text": "DI",
    "startFrame": 193,
    "endFrame": 196
  },
  {
    "text": "DEPAN",
    "startFrame": 196,
    "endFrame": 203
  },
  {
    "text": "POSNYA",
    "startFrame": 203,
    "endFrame": 231
  },
  {
    "text": "DENGAN",
    "startFrame": 231,
    "endFrame": 238
  },
  {
    "text": "SENYUM",
    "startFrame": 238,
    "endFrame": 247,
    "highlight": true
  },
  {
    "text": "RAMAH",
    "startFrame": 247,
    "endFrame": 266
  },
  {
    "text": "BELIAU",
    "startFrame": 266,
    "endFrame": 276
  },
  {
    "text": "SELALU",
    "startFrame": 276,
    "endFrame": 288
  },
  {
    "text": "MENYAPA",
    "startFrame": 288,
    "endFrame": 299,
    "highlight": true
  },
  {
    "text": "SIAPA",
    "startFrame": 299,
    "endFrame": 310
  },
  {
    "text": "SAJA",
    "startFrame": 310,
    "endFrame": 324
  },
  {
    "text": "SAMBIL",
    "startFrame": 324,
    "endFrame": 331
  },
  {
    "text": "MENYEBUT",
    "startFrame": 331,
    "endFrame": 341
  },
  {
    "text": "NAMA",
    "startFrame": 341,
    "endFrame": 354,
    "highlight": true
  },
  {
    "text": "PAGI",
    "startFrame": 366,
    "endFrame": 386,
    "highlight": true
  },
  {
    "text": "MAS",
    "startFrame": 386,
    "endFrame": 396,
    "highlight": true
  },
  {
    "text": "DIMAS",
    "startFrame": 396,
    "endFrame": 421,
    "highlight": true
  },
  {
    "text": "HATI-HATI",
    "startFrame": 421,
    "endFrame": 434,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 434,
    "endFrame": 438
  },
  {
    "text": "JALAN",
    "startFrame": 438,
    "endFrame": 450
  },
  {
    "text": "YA",
    "startFrame": 450,
    "endFrame": 459
  },
  {
    "text": "MAS",
    "startFrame": 459,
    "endFrame": 472,
    "highlight": true
  },
  {
    "text": "TAPI",
    "startFrame": 483,
    "endFrame": 492
  },
  {
    "text": "SETIAP",
    "startFrame": 492,
    "endFrame": 501
  },
  {
    "text": "PAGI",
    "startFrame": 501,
    "endFrame": 513,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 513,
    "endFrame": 520
  },
  {
    "text": "SELALU",
    "startFrame": 520,
    "endFrame": 532
  },
  {
    "text": "TERBURU-BURU",
    "startFrame": 532,
    "endFrame": 568,
    "highlight": true
  },
  {
    "text": "PALING",
    "startFrame": 568,
    "endFrame": 577
  },
  {
    "text": "CUMA",
    "startFrame": 577,
    "endFrame": 584
  },
  {
    "text": "MENGANGGUK",
    "startFrame": 584,
    "endFrame": 599,
    "highlight": true
  },
  {
    "text": "PELAN",
    "startFrame": 599,
    "endFrame": 608
  },
  {
    "text": "DARI",
    "startFrame": 608,
    "endFrame": 614
  },
  {
    "text": "BALIK",
    "startFrame": 614,
    "endFrame": 619
  },
  {
    "text": "KACA",
    "startFrame": 619,
    "endFrame": 625
  },
  {
    "text": "MOBIL",
    "startFrame": 625,
    "endFrame": 648
  },
  {
    "text": "BAHKAN",
    "startFrame": 648,
    "endFrame": 659
  },
  {
    "text": "SERING",
    "startFrame": 659,
    "endFrame": 666
  },
  {
    "text": "TIDAK",
    "startFrame": 666,
    "endFrame": 674
  },
  {
    "text": "MENOLEH",
    "startFrame": 674,
    "endFrame": 683
  },
  {
    "text": "SAMA",
    "startFrame": 683,
    "endFrame": 690
  },
  {
    "text": "SEKALI",
    "startFrame": 690,
    "endFrame": 721
  },
  {
    "text": "DALAM",
    "startFrame": 721,
    "endFrame": 731
  },
  {
    "text": "HATI",
    "startFrame": 731,
    "endFrame": 739
  },
  {
    "text": "AKU",
    "startFrame": 739,
    "endFrame": 743
  },
  {
    "text": "SEMPAT",
    "startFrame": 743,
    "endFrame": 750
  },
  {
    "text": "BERPIKIR",
    "startFrame": 750,
    "endFrame": 782
  },
  {
    "text": "PAK",
    "startFrame": 782,
    "endFrame": 786,
    "highlight": true
  },
  {
    "text": "BUDI",
    "startFrame": 786,
    "endFrame": 797,
    "highlight": true
  },
  {
    "text": "INI",
    "startFrame": 797,
    "endFrame": 803
  },
  {
    "text": "MEMANG",
    "startFrame": 803,
    "endFrame": 811
  },
  {
    "text": "RAMAH",
    "startFrame": 811,
    "endFrame": 833
  },
  {
    "text": "ATAU",
    "startFrame": 833,
    "endFrame": 839
  },
  {
    "text": "SEKADAR",
    "startFrame": 839,
    "endFrame": 848
  },
  {
    "text": "CARI",
    "startFrame": 848,
    "endFrame": 853
  },
  {
    "text": "PERHATIAN",
    "startFrame": 853,
    "endFrame": 864
  },
  {
    "text": "WARGA",
    "startFrame": 864,
    "endFrame": 893
  },
  {
    "text": "SAMPAI",
    "startFrame": 893,
    "endFrame": 904,
    "highlight": true
  },
  {
    "text": "SUATU",
    "startFrame": 904,
    "endFrame": 917
  },
  {
    "text": "HARI",
    "startFrame": 917,
    "endFrame": 923
  },
  {
    "text": "DI",
    "startFrame": 923,
    "endFrame": 926
  },
  {
    "text": "AKHIR",
    "startFrame": 926,
    "endFrame": 932
  },
  {
    "text": "BULAN",
    "startFrame": 947,
    "endFrame": 964
  },
  {
    "text": "POS",
    "startFrame": 964,
    "endFrame": 968,
    "highlight": true
  },
  {
    "text": "SATPAM",
    "startFrame": 968,
    "endFrame": 981,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 981,
    "endFrame": 985
  },
  {
    "text": "GERBANG",
    "startFrame": 985,
    "endFrame": 994,
    "highlight": true
  },
  {
    "text": "KOMPLEKS",
    "startFrame": 994,
    "endFrame": 1006
  },
  {
    "text": "TAMPAK",
    "startFrame": 1006,
    "endFrame": 1016
  },
  {
    "text": "SEPI",
    "startFrame": 1016,
    "endFrame": 1045,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 1045,
    "endFrame": 1061
  },
  {
    "text": "PAK",
    "startFrame": 1061,
    "endFrame": 1067,
    "highlight": true
  },
  {
    "text": "BUDI",
    "startFrame": 1067,
    "endFrame": 1077,
    "highlight": true
  },
  {
    "text": "BARU",
    "startFrame": 1077,
    "endFrame": 1081
  },
  {
    "text": "SAJA",
    "startFrame": 1081,
    "endFrame": 1089
  },
  {
    "text": "PENSIUN",
    "startFrame": 1089,
    "endFrame": 1113,
    "highlight": true
  },
  {
    "text": "KARENA",
    "startFrame": 1113,
    "endFrame": 1120
  },
  {
    "text": "USIANYA",
    "startFrame": 1120,
    "endFrame": 1135
  },
  {
    "text": "YANG",
    "startFrame": 1135,
    "endFrame": 1139
  },
  {
    "text": "SUDAH",
    "startFrame": 1139,
    "endFrame": 1146,
    "highlight": true
  },
  {
    "text": "SEPUH",
    "startFrame": 1146,
    "endFrame": 1172,
    "highlight": true
  },
  {
    "text": "SORE",
    "startFrame": 1188,
    "endFrame": 1199
  },
  {
    "text": "ITU",
    "startFrame": 1199,
    "endFrame": 1212
  },
  {
    "text": "AKU",
    "startFrame": 1212,
    "endFrame": 1219
  },
  {
    "text": "BERSAMA",
    "startFrame": 1219,
    "endFrame": 1232
  },
  {
    "text": "PENGURUS",
    "startFrame": 1232,
    "endFrame": 1242
  },
  {
    "text": "WARGA",
    "startFrame": 1242,
    "endFrame": 1258
  },
  {
    "text": "IKUT",
    "startFrame": 1258,
    "endFrame": 1269
  },
  {
    "text": "MEMBERESKAN",
    "startFrame": 1269,
    "endFrame": 1286
  },
  {
    "text": "MEJA",
    "startFrame": 1286,
    "endFrame": 1295
  },
  {
    "text": "DI",
    "startFrame": 1295,
    "endFrame": 1297
  },
  {
    "text": "DALAM",
    "startFrame": 1297,
    "endFrame": 1307
  },
  {
    "text": "POS",
    "startFrame": 1307,
    "endFrame": 1312,
    "highlight": true
  },
  {
    "text": "SATPAM",
    "startFrame": 1312,
    "endFrame": 1342,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1342,
    "endFrame": 1346
  },
  {
    "text": "SUDUT",
    "startFrame": 1346,
    "endFrame": 1355
  },
  {
    "text": "LACI",
    "startFrame": 1355,
    "endFrame": 1364,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1364,
    "endFrame": 1367
  },
  {
    "text": "SUDAH",
    "startFrame": 1367,
    "endFrame": 1375,
    "highlight": true
  },
  {
    "text": "USANG",
    "startFrame": 1375,
    "endFrame": 1397
  },
  {
    "text": "KAMI",
    "startFrame": 1397,
    "endFrame": 1406
  },
  {
    "text": "MENEMUKAN",
    "startFrame": 1406,
    "endFrame": 1421
  },
  {
    "text": "SEBUAH",
    "startFrame": 1421,
    "endFrame": 1430
  },
  {
    "text": "BUKU",
    "startFrame": 1430,
    "endFrame": 1439,
    "highlight": true
  },
  {
    "text": "TULIS",
    "startFrame": 1439,
    "endFrame": 1451
  },
  {
    "text": "BERSAMPUL",
    "startFrame": 1451,
    "endFrame": 1464
  },
  {
    "text": "COKELAT",
    "startFrame": 1464,
    "endFrame": 1476,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 1476,
    "endFrame": 1486
  },
  {
    "text": "TEBAL",
    "startFrame": 1486,
    "endFrame": 1506
  },
  {
    "text": "DAN",
    "startFrame": 1506,
    "endFrame": 1510
  },
  {
    "text": "PENUH",
    "startFrame": 1510,
    "endFrame": 1521
  },
  {
    "text": "CORETAN",
    "startFrame": 1521,
    "endFrame": 1530
  },
  {
    "text": "PULPEN",
    "startFrame": 1530,
    "endFrame": 1560
  },
  {
    "text": "BEGITU",
    "startFrame": 1560,
    "endFrame": 1571
  },
  {
    "text": "HALAMANNYA",
    "startFrame": 1571,
    "endFrame": 1584
  },
  {
    "text": "DIBUKA",
    "startFrame": 1584,
    "endFrame": 1619
  },
  {
    "text": "SEMUA",
    "startFrame": 1619,
    "endFrame": 1630
  },
  {
    "text": "WARGA",
    "startFrame": 1630,
    "endFrame": 1641
  },
  {
    "text": "YANG",
    "startFrame": 1641,
    "endFrame": 1646
  },
  {
    "text": "BERDIRI",
    "startFrame": 1646,
    "endFrame": 1657
  },
  {
    "text": "DI",
    "startFrame": 1657,
    "endFrame": 1666
  },
  {
    "text": "POS",
    "startFrame": 1666,
    "endFrame": 1672,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1672,
    "endFrame": 1686
  },
  {
    "text": "TERDIAM",
    "startFrame": 1686,
    "endFrame": 1719,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1734,
    "endFrame": 1740
  },
  {
    "text": "DALAM",
    "startFrame": 1740,
    "endFrame": 1750
  },
  {
    "text": "BUKU",
    "startFrame": 1750,
    "endFrame": 1756,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 1756,
    "endFrame": 1768
  },
  {
    "text": "TERTULIS",
    "startFrame": 1768,
    "endFrame": 1780
  },
  {
    "text": "RAPI",
    "startFrame": 1780,
    "endFrame": 1797
  },
  {
    "text": "NAMA",
    "startFrame": 1797,
    "endFrame": 1802,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 1802,
    "endFrame": 1818
  },
  {
    "text": "ANAK",
    "startFrame": 1818,
    "endFrame": 1827,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 1827,
    "endFrame": 1831
  },
  {
    "text": "KOMPLEKS",
    "startFrame": 1831,
    "endFrame": 1840
  },
  {
    "text": "KAMI",
    "startFrame": 1840,
    "endFrame": 1866
  },
  {
    "text": "TERMASUK",
    "startFrame": 1866,
    "endFrame": 1877
  },
  {
    "text": "NAMA",
    "startFrame": 1877,
    "endFrame": 1884,
    "highlight": true
  },
  {
    "text": "ANAKKU",
    "startFrame": 1884,
    "endFrame": 1895,
    "highlight": true
  },
  {
    "text": "SENDIRI",
    "startFrame": 1895,
    "endFrame": 1926
  },
  {
    "text": "DI",
    "startFrame": 1926,
    "endFrame": 1930
  },
  {
    "text": "SAMPING",
    "startFrame": 1930,
    "endFrame": 1941
  },
  {
    "text": "SETIAP",
    "startFrame": 1941,
    "endFrame": 1952
  },
  {
    "text": "NAMA",
    "startFrame": 1952,
    "endFrame": 1972,
    "highlight": true
  },
  {
    "text": "ADA",
    "startFrame": 1972,
    "endFrame": 1980
  },
  {
    "text": "CATATAN",
    "startFrame": 1980,
    "endFrame": 1992
  },
  {
    "text": "JAM",
    "startFrame": 1992,
    "endFrame": 1998
  },
  {
    "text": "PULANG",
    "startFrame": 1998,
    "endFrame": 2007,
    "highlight": true
  },
  {
    "text": "SEKOLAH",
    "startFrame": 2007,
    "endFrame": 2019,
    "highlight": true
  },
  {
    "text": "MEREKA",
    "startFrame": 2019,
    "endFrame": 2027
  },
  {
    "text": "SETIAP",
    "startFrame": 2027,
    "endFrame": 2036
  },
  {
    "text": "HARI",
    "startFrame": 2047,
    "endFrame": 2060
  },
  {
    "text": "LENGKAP",
    "startFrame": 2060,
    "endFrame": 2073
  },
  {
    "text": "DENGAN",
    "startFrame": 2073,
    "endFrame": 2081
  },
  {
    "text": "TANDA",
    "startFrame": 2081,
    "endFrame": 2093
  },
  {
    "text": "CENTANG",
    "startFrame": 2093,
    "endFrame": 2109,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2109,
    "endFrame": 2114
  },
  {
    "text": "TULISAN",
    "startFrame": 2114,
    "endFrame": 2127
  },
  {
    "text": "TANGAN",
    "startFrame": 2127,
    "endFrame": 2138
  },
  {
    "text": "YANG",
    "startFrame": 2138,
    "endFrame": 2144
  },
  {
    "text": "AGAK",
    "startFrame": 2144,
    "endFrame": 2153
  },
  {
    "text": "GEMETAR",
    "startFrame": 2153,
    "endFrame": 2183
  },
  {
    "text": "SUDAH",
    "startFrame": 2183,
    "endFrame": 2194,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 2194,
    "endFrame": 2207,
    "highlight": true
  },
  {
    "text": "RUMAH",
    "startFrame": 2207,
    "endFrame": 2214,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 2214,
    "endFrame": 2223
  },
  {
    "text": "SELAMAT",
    "startFrame": 2223,
    "endFrame": 2255,
    "highlight": true
  },
  {
    "text": "TERNYATA",
    "startFrame": 2255,
    "endFrame": 2271
  },
  {
    "text": "SELAMA",
    "startFrame": 2271,
    "endFrame": 2282
  },
  {
    "text": "DUA",
    "startFrame": 2282,
    "endFrame": 2289,
    "highlight": true
  },
  {
    "text": "BELAS",
    "startFrame": 2289,
    "endFrame": 2298,
    "highlight": true
  },
  {
    "text": "TAHUN",
    "startFrame": 2298,
    "endFrame": 2307,
    "highlight": true
  },
  {
    "text": "MENJAGA",
    "startFrame": 2307,
    "endFrame": 2321,
    "highlight": true
  },
  {
    "text": "GERBANG",
    "startFrame": 2321,
    "endFrame": 2348,
    "highlight": true
  },
  {
    "text": "PAK",
    "startFrame": 2348,
    "endFrame": 2354,
    "highlight": true
  },
  {
    "text": "BUDI",
    "startFrame": 2354,
    "endFrame": 2363,
    "highlight": true
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 2363,
    "endFrame": 2378
  },
  {
    "text": "MENGHAFAL",
    "startFrame": 2378,
    "endFrame": 2393,
    "highlight": true
  },
  {
    "text": "WAJAH",
    "startFrame": 2393,
    "endFrame": 2417
  },
  {
    "text": "JADWAL",
    "startFrame": 2417,
    "endFrame": 2429
  },
  {
    "text": "PULANG",
    "startFrame": 2429,
    "endFrame": 2450,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 2450,
    "endFrame": 2455
  },
  {
    "text": "KENDARAAN",
    "startFrame": 2455,
    "endFrame": 2472
  },
  {
    "text": "SETIAP",
    "startFrame": 2472,
    "endFrame": 2483
  },
  {
    "text": "KELUARGA",
    "startFrame": 2483,
    "endFrame": 2495
  },
  {
    "text": "DI",
    "startFrame": 2495,
    "endFrame": 2498
  },
  {
    "text": "SINI",
    "startFrame": 2498,
    "endFrame": 2527
  },
  {
    "text": "SETIAP",
    "startFrame": 2527,
    "endFrame": 2536
  },
  {
    "text": "KALI",
    "startFrame": 2536,
    "endFrame": 2546
  },
  {
    "text": "ADA",
    "startFrame": 2546,
    "endFrame": 2551
  },
  {
    "text": "ANAK",
    "startFrame": 2551,
    "endFrame": 2558,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2558,
    "endFrame": 2564
  },
  {
    "text": "TELAT",
    "startFrame": 2564,
    "endFrame": 2571
  },
  {
    "text": "PULANG",
    "startFrame": 2571,
    "endFrame": 2580,
    "highlight": true
  },
  {
    "text": "SORE",
    "startFrame": 2580,
    "endFrame": 2594
  },
  {
    "text": "HARI",
    "startFrame": 2594,
    "endFrame": 2606
  },
  {
    "text": "BELIAU",
    "startFrame": 2606,
    "endFrame": 2619
  },
  {
    "text": "TIDAK",
    "startFrame": 2619,
    "endFrame": 2624
  },
  {
    "text": "AKAN",
    "startFrame": 2624,
    "endFrame": 2634
  },
  {
    "text": "BERANJAK",
    "startFrame": 2634,
    "endFrame": 2646
  },
  {
    "text": "DARI",
    "startFrame": 2646,
    "endFrame": 2653
  },
  {
    "text": "GERBANG",
    "startFrame": 2653,
    "endFrame": 2670,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 2670,
    "endFrame": 2681,
    "highlight": true
  },
  {
    "text": "MEMASTIKAN",
    "startFrame": 2681,
    "endFrame": 2701
  },
  {
    "text": "ANAK",
    "startFrame": 2701,
    "endFrame": 2707,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2707,
    "endFrame": 2716
  },
  {
    "text": "MELINTAS",
    "startFrame": 2716,
    "endFrame": 2729
  },
  {
    "text": "MASUK",
    "startFrame": 2729,
    "endFrame": 2740
  },
  {
    "text": "DENGAN",
    "startFrame": 2740,
    "endFrame": 2747
  },
  {
    "text": "AMAN",
    "startFrame": 2747,
    "endFrame": 2773,
    "highlight": true
  },
  {
    "text": "MATAKU",
    "startFrame": 2789,
    "endFrame": 2807
  },
  {
    "text": "LANGSUNG",
    "startFrame": 2807,
    "endFrame": 2816
  },
  {
    "text": "BERKACA-KACA",
    "startFrame": 2816,
    "endFrame": 2840,
    "highlight": true
  },
  {
    "text": "MENATAP",
    "startFrame": 2840,
    "endFrame": 2851
  },
  {
    "text": "HALAMAN",
    "startFrame": 2851,
    "endFrame": 2863
  },
  {
    "text": "TERAKHIR",
    "startFrame": 2863,
    "endFrame": 2876
  },
  {
    "text": "BUKU",
    "startFrame": 2876,
    "endFrame": 2884,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2884,
    "endFrame": 2909
  },
  {
    "text": "TERNYATA",
    "startFrame": 2909,
    "endFrame": 2927
  },
  {
    "text": "SAPAAN",
    "startFrame": 2927,
    "endFrame": 2941,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2941,
    "endFrame": 2946
  },
  {
    "text": "SELAMA",
    "startFrame": 2946,
    "endFrame": 2955
  },
  {
    "text": "INI",
    "startFrame": 2955,
    "endFrame": 2959
  },
  {
    "text": "KUABAIKAN",
    "startFrame": 2959,
    "endFrame": 2996
  },
  {
    "text": "ADALAH",
    "startFrame": 2996,
    "endFrame": 3007
  },
  {
    "text": "CARA",
    "startFrame": 3007,
    "endFrame": 3018
  },
  {
    "text": "BELIAU",
    "startFrame": 3018,
    "endFrame": 3032
  },
  {
    "text": "MEMASTIKAN",
    "startFrame": 3032,
    "endFrame": 3049
  },
  {
    "text": "KAMI",
    "startFrame": 3049,
    "endFrame": 3058
  },
  {
    "text": "SEMUA",
    "startFrame": 3058,
    "endFrame": 3070
  },
  {
    "text": "BERANGKAT",
    "startFrame": 3070,
    "endFrame": 3089
  },
  {
    "text": "DAN",
    "startFrame": 3089,
    "endFrame": 3098
  },
  {
    "text": "PULANG",
    "startFrame": 3098,
    "endFrame": 3107,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 3107,
    "endFrame": 3113
  },
  {
    "text": "SELAMAT",
    "startFrame": 3113,
    "endFrame": 3144,
    "highlight": true
  },
  {
    "text": "TERKADANG",
    "startFrame": 3144,
    "endFrame": 3163
  },
  {
    "text": "ORANG",
    "startFrame": 3163,
    "endFrame": 3169
  },
  {
    "text": "YANG",
    "startFrame": 3169,
    "endFrame": 3175
  },
  {
    "text": "PALING",
    "startFrame": 3175,
    "endFrame": 3188
  },
  {
    "text": "TULUS",
    "startFrame": 3188,
    "endFrame": 3195,
    "highlight": true
  },
  {
    "text": "MENJAGA",
    "startFrame": 3195,
    "endFrame": 3206,
    "highlight": true
  },
  {
    "text": "KITA",
    "startFrame": 3206,
    "endFrame": 3228
  },
  {
    "text": "ADALAH",
    "startFrame": 3228,
    "endFrame": 3240
  },
  {
    "text": "MEREKA",
    "startFrame": 3240,
    "endFrame": 3250
  },
  {
    "text": "YANG",
    "startFrame": 3250,
    "endFrame": 3257
  },
  {
    "text": "JASANYA",
    "startFrame": 3257,
    "endFrame": 3275,
    "highlight": true
  },
  {
    "text": "PALING",
    "startFrame": 3275,
    "endFrame": 3285
  },
  {
    "text": "SERING",
    "startFrame": 3285,
    "endFrame": 3294
  },
  {
    "text": "KITA",
    "startFrame": 3294,
    "endFrame": 3299
  },
  {
    "text": "ANGGAP",
    "startFrame": 3299,
    "endFrame": 3308
  },
  {
    "text": "BIASA",
    "startFrame": 3308,
    "endFrame": 3313
  },
  {
    "text": "SAJA",
    "startFrame": 3313,
    "endFrame": 3331
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 4,
    "endFrame": 33,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "pagi",
        "highlight": true
      },
      {
        "text": "saat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 33,
    "endFrame": 70,
    "tokens": [
      {
        "text": "berangkat",
        "highlight": false
      },
      {
        "text": "kerja",
        "highlight": false
      },
      {
        "text": "melewati",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 70,
    "endFrame": 117,
    "tokens": [
      {
        "text": "gerbang",
        "highlight": true
      },
      {
        "text": "kompleks,",
        "highlight": false
      },
      {
        "text": "Pak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 117,
    "endFrame": 143,
    "tokens": [
      {
        "text": "Budi",
        "highlight": true
      },
      {
        "text": "si",
        "highlight": false
      },
      {
        "text": "satpam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 143,
    "endFrame": 183,
    "tokens": [
      {
        "text": "tua",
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
    "startFrame": 183,
    "endFrame": 196,
    "tokens": [
      {
        "text": "tegap",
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
    "endFrame": 231,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "posnya.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 231,
    "endFrame": 266,
    "tokens": [
      {
        "text": "Dengan",
        "highlight": false
      },
      {
        "text": "senyum",
        "highlight": true
      },
      {
        "text": "ramah,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 266,
    "endFrame": 299,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "menyapa",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 299,
    "endFrame": 331,
    "tokens": [
      {
        "text": "siapa",
        "highlight": false
      },
      {
        "text": "saja",
        "highlight": false
      },
      {
        "text": "sambil",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 331,
    "endFrame": 360,
    "tokens": [
      {
        "text": "menyebut",
        "highlight": false
      },
      {
        "text": "nama",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 366,
    "endFrame": 421,
    "tokens": [
      {
        "text": "Pagi,",
        "highlight": true
      },
      {
        "text": "Mas",
        "highlight": true
      },
      {
        "text": "Dimas!",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 421,
    "endFrame": 450,
    "tokens": [
      {
        "text": "Hati-hati",
        "highlight": true
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "jalan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 450,
    "endFrame": 478,
    "tokens": [
      {
        "text": "ya,",
        "highlight": false
      },
      {
        "text": "Mas!",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 483,
    "endFrame": 513,
    "tokens": [
      {
        "text": "Tapi",
        "highlight": false
      },
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "pagi",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 513,
    "endFrame": 568,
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
        "text": "terburu-buru.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 568,
    "endFrame": 599,
    "tokens": [
      {
        "text": "Paling",
        "highlight": false
      },
      {
        "text": "cuma",
        "highlight": false
      },
      {
        "text": "mengangguk",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 599,
    "endFrame": 619,
    "tokens": [
      {
        "text": "pelan",
        "highlight": false
      },
      {
        "text": "dari",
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
    "startFrame": 619,
    "endFrame": 648,
    "tokens": [
      {
        "text": "kaca",
        "highlight": false
      },
      {
        "text": "mobil,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 648,
    "endFrame": 674,
    "tokens": [
      {
        "text": "bahkan",
        "highlight": false
      },
      {
        "text": "sering",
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
    "startFrame": 674,
    "endFrame": 721,
    "tokens": [
      {
        "text": "menoleh",
        "highlight": false
      },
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
    "startFrame": 721,
    "endFrame": 743,
    "tokens": [
      {
        "text": "Dalam",
        "highlight": false
      },
      {
        "text": "hati",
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
    "startFrame": 743,
    "endFrame": 786,
    "tokens": [
      {
        "text": "sempat",
        "highlight": false
      },
      {
        "text": "berpikir,",
        "highlight": false
      },
      {
        "text": "Pak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 786,
    "endFrame": 811,
    "tokens": [
      {
        "text": "Budi",
        "highlight": true
      },
      {
        "text": "ini",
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
    "startFrame": 811,
    "endFrame": 848,
    "tokens": [
      {
        "text": "ramah",
        "highlight": false
      },
      {
        "text": "atau",
        "highlight": false
      },
      {
        "text": "sekadar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 848,
    "endFrame": 893,
    "tokens": [
      {
        "text": "cari",
        "highlight": false
      },
      {
        "text": "perhatian",
        "highlight": false
      },
      {
        "text": "warga?",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 893,
    "endFrame": 923,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": true
      },
      {
        "text": "suatu",
        "highlight": false
      },
      {
        "text": "hari",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 923,
    "endFrame": 938,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "akhir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 947,
    "endFrame": 964,
    "tokens": [
      {
        "text": "bulan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 964,
    "endFrame": 981,
    "tokens": [
      {
        "text": "pos",
        "highlight": true
      },
      {
        "text": "satpam",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 981,
    "endFrame": 1006,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "gerbang",
        "highlight": true
      },
      {
        "text": "kompleks",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1006,
    "endFrame": 1045,
    "tokens": [
      {
        "text": "tampak",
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
    "startFrame": 1045,
    "endFrame": 1077,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "Pak",
        "highlight": true
      },
      {
        "text": "Budi",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1077,
    "endFrame": 1113,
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
        "text": "pensiun",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1113,
    "endFrame": 1139,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "usianya",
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
    "startFrame": 1139,
    "endFrame": 1178,
    "tokens": [
      {
        "text": "sudah",
        "highlight": true
      },
      {
        "text": "sepuh.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1188,
    "endFrame": 1219,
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
        "text": "aku",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1219,
    "endFrame": 1258,
    "tokens": [
      {
        "text": "bersama",
        "highlight": false
      },
      {
        "text": "pengurus",
        "highlight": false
      },
      {
        "text": "warga",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1258,
    "endFrame": 1295,
    "tokens": [
      {
        "text": "ikut",
        "highlight": false
      },
      {
        "text": "membereskan",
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
    "startFrame": 1295,
    "endFrame": 1307,
    "tokens": [
      {
        "text": "di",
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
    "startFrame": 1307,
    "endFrame": 1342,
    "tokens": [
      {
        "text": "pos",
        "highlight": true
      },
      {
        "text": "satpam.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1342,
    "endFrame": 1364,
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
        "text": "laci",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1364,
    "endFrame": 1397,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": true
      },
      {
        "text": "usang,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1397,
    "endFrame": 1430,
    "tokens": [
      {
        "text": "kami",
        "highlight": false
      },
      {
        "text": "menemukan",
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
    "startFrame": 1430,
    "endFrame": 1464,
    "tokens": [
      {
        "text": "buku",
        "highlight": true
      },
      {
        "text": "tulis",
        "highlight": false
      },
      {
        "text": "bersampul",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1464,
    "endFrame": 1506,
    "tokens": [
      {
        "text": "cokelat",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "tebal",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1506,
    "endFrame": 1521,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "penuh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1521,
    "endFrame": 1560,
    "tokens": [
      {
        "text": "coretan",
        "highlight": false
      },
      {
        "text": "pulpen.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1560,
    "endFrame": 1619,
    "tokens": [
      {
        "text": "Begitu",
        "highlight": false
      },
      {
        "text": "halamannya",
        "highlight": false
      },
      {
        "text": "dibuka...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1619,
    "endFrame": 1646,
    "tokens": [
      {
        "text": "semua",
        "highlight": false
      },
      {
        "text": "warga",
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
    "startFrame": 1646,
    "endFrame": 1672,
    "tokens": [
      {
        "text": "berdiri",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "pos",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1672,
    "endFrame": 1725,
    "tokens": [
      {
        "text": "langsung",
        "highlight": false
      },
      {
        "text": "terdiam.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1734,
    "endFrame": 1756,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "dalam",
        "highlight": false
      },
      {
        "text": "buku",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1756,
    "endFrame": 1797,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "tertulis",
        "highlight": false
      },
      {
        "text": "rapi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1797,
    "endFrame": 1827,
    "tokens": [
      {
        "text": "nama",
        "highlight": true
      },
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "anak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1827,
    "endFrame": 1866,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "kompleks",
        "highlight": false
      },
      {
        "text": "kami...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1866,
    "endFrame": 1884,
    "tokens": [
      {
        "text": "termasuk",
        "highlight": false
      },
      {
        "text": "nama",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1884,
    "endFrame": 1926,
    "tokens": [
      {
        "text": "anakku",
        "highlight": true
      },
      {
        "text": "sendiri!",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1926,
    "endFrame": 1941,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "samping",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1941,
    "endFrame": 1972,
    "tokens": [
      {
        "text": "setiap",
        "highlight": false
      },
      {
        "text": "nama,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1972,
    "endFrame": 1992,
    "tokens": [
      {
        "text": "ada",
        "highlight": false
      },
      {
        "text": "catatan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1992,
    "endFrame": 2019,
    "tokens": [
      {
        "text": "jam",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "sekolah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2019,
    "endFrame": 2042,
    "tokens": [
      {
        "text": "mereka",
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
    "startFrame": 2047,
    "endFrame": 2060,
    "tokens": [
      {
        "text": "hari,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2060,
    "endFrame": 2093,
    "tokens": [
      {
        "text": "lengkap",
        "highlight": false
      },
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "tanda",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2093,
    "endFrame": 2127,
    "tokens": [
      {
        "text": "centang",
        "highlight": true
      },
      {
        "text": "dan",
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
    "startFrame": 2127,
    "endFrame": 2144,
    "tokens": [
      {
        "text": "tangan",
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
    "startFrame": 2144,
    "endFrame": 2183,
    "tokens": [
      {
        "text": "agak",
        "highlight": false
      },
      {
        "text": "gemetar",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2183,
    "endFrame": 2214,
    "tokens": [
      {
        "text": "Sudah",
        "highlight": true
      },
      {
        "text": "sampai",
        "highlight": true
      },
      {
        "text": "rumah",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2214,
    "endFrame": 2255,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "selamat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2255,
    "endFrame": 2282,
    "tokens": [
      {
        "text": "Ternyata",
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
    "startFrame": 2282,
    "endFrame": 2307,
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
        "text": "tahun",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2307,
    "endFrame": 2348,
    "tokens": [
      {
        "text": "menjaga",
        "highlight": true
      },
      {
        "text": "gerbang...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2348,
    "endFrame": 2378,
    "tokens": [
      {
        "text": "Pak",
        "highlight": true
      },
      {
        "text": "Budi",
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
    "startFrame": 2378,
    "endFrame": 2417,
    "tokens": [
      {
        "text": "menghafal",
        "highlight": true
      },
      {
        "text": "wajah,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2417,
    "endFrame": 2450,
    "tokens": [
      {
        "text": "jadwal",
        "highlight": false
      },
      {
        "text": "pulang,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2450,
    "endFrame": 2483,
    "tokens": [
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "kendaraan",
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
    "startFrame": 2483,
    "endFrame": 2527,
    "tokens": [
      {
        "text": "keluarga",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "sini.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2527,
    "endFrame": 2551,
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
        "text": "ada",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2551,
    "endFrame": 2571,
    "tokens": [
      {
        "text": "anak",
        "highlight": true
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "telat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2571,
    "endFrame": 2606,
    "tokens": [
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "sore",
        "highlight": false
      },
      {
        "text": "hari,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2606,
    "endFrame": 2634,
    "tokens": [
      {
        "text": "beliau",
        "highlight": false
      },
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "akan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2634,
    "endFrame": 2670,
    "tokens": [
      {
        "text": "beranjak",
        "highlight": false
      },
      {
        "text": "dari",
        "highlight": false
      },
      {
        "text": "gerbang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2670,
    "endFrame": 2707,
    "tokens": [
      {
        "text": "sampai",
        "highlight": true
      },
      {
        "text": "memastikan",
        "highlight": false
      },
      {
        "text": "anak",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2707,
    "endFrame": 2740,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "melintas",
        "highlight": false
      },
      {
        "text": "masuk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2740,
    "endFrame": 2779,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "aman.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2789,
    "endFrame": 2840,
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
        "text": "berkaca-kaca",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2840,
    "endFrame": 2876,
    "tokens": [
      {
        "text": "menatap",
        "highlight": false
      },
      {
        "text": "halaman",
        "highlight": false
      },
      {
        "text": "terakhir",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2876,
    "endFrame": 2909,
    "tokens": [
      {
        "text": "buku",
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
    "startFrame": 2909,
    "endFrame": 2946,
    "tokens": [
      {
        "text": "Ternyata",
        "highlight": false
      },
      {
        "text": "sapaan",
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
    "startFrame": 2946,
    "endFrame": 2996,
    "tokens": [
      {
        "text": "selama",
        "highlight": false
      },
      {
        "text": "ini",
        "highlight": false
      },
      {
        "text": "kuabaikan...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2996,
    "endFrame": 3032,
    "tokens": [
      {
        "text": "adalah",
        "highlight": false
      },
      {
        "text": "cara",
        "highlight": false
      },
      {
        "text": "beliau",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3032,
    "endFrame": 3070,
    "tokens": [
      {
        "text": "memastikan",
        "highlight": false
      },
      {
        "text": "kami",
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
    "startFrame": 3070,
    "endFrame": 3107,
    "tokens": [
      {
        "text": "berangkat",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3107,
    "endFrame": 3144,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "selamat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3144,
    "endFrame": 3169,
    "tokens": [
      {
        "text": "Terkadang",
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
    "startFrame": 3169,
    "endFrame": 3195,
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
        "text": "tulus",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3195,
    "endFrame": 3228,
    "tokens": [
      {
        "text": "menjaga",
        "highlight": true
      },
      {
        "text": "kita...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3228,
    "endFrame": 3257,
    "tokens": [
      {
        "text": "adalah",
        "highlight": false
      },
      {
        "text": "mereka",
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
    "startFrame": 3257,
    "endFrame": 3294,
    "tokens": [
      {
        "text": "jasanya",
        "highlight": true
      },
      {
        "text": "paling",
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
    "startFrame": 3294,
    "endFrame": 3308,
    "tokens": [
      {
        "text": "kita",
        "highlight": false
      },
      {
        "text": "anggap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 3308,
    "endFrame": 3345,
    "tokens": [
      {
        "text": "biasa",
        "highlight": false
      },
      {
        "text": "saja.",
        "highlight": false
      }
    ]
  }
],
};
