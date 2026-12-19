import type { EpisodeConfig } from './episode.schema';

/**
 * EPISODE 24 (Renungan Dunia Kerja & Keluarga V4 Dynamic Motion): "REKAN KERJA YANG SELALU PULANG TEPAT WAKTU" (C2)
 * - 3 Set 3D Baru: Kantor Open-Space (Sore 17:00 vs Pagi Kopi 08:30) -> Macro Jam Dinding Kantor 17:00 -> Depan Rumah Terapi Anak Senja Emas
 */
export const EPISODE_REKAN_PULANG_TEPAT_WAKTU: EpisodeConfig = {
  id: 'RekanPulangTepatWaktu',
  title: {
    line1: 'PULANG JAM 5 TEPAT',
    line2: 'Dianggap Malas, Ternyata Ini yang Dijemput',
  },
  coverThumbnail: {
    src: 'assets/covers/ep024-bg.jpg',
    badge: 'EP 24 • RENUNGAN KERJA',
    durationInFrames: 4,
  },
  titleStyle: 'warmEditorialV4',
  subtitleMode: 'phrase',
  vignetteMode: 'softV4',
  voSrc: 'assets/rekan-pulang-tepat-waktu/vo.mp3',
  bgmSrc: 'assets/rekan-pulang-tepat-waktu/bgm.mp3',
  bgmVolume: 0.14,
  // Signature Silence Drop saat pintu Rumah Terapi Anak terbuka & Arif berlutut menyambut adiknya!
  bgmSilenceRange: [1545, 1965],
  blackHoldFrames: 18,
  shots: [
    // === SHOT 1 (Global 0..180): Kantor open-space sore jam 17:00 — rekan kerja masih sibuk, Arif siap pulang ===
    {
      id: 's01-kantor-open-space-sore',
      durationInFrames: 180,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kantorOpenSpaceV4',
        lighting: 'v4DaylightBright',
        ep24OfficeTimeMode: 'deadlineAfternoon',
        ep24ArifLaptopClosed: false,
        camFrom: [0.0, 1.68, 4.15],
        camTo: [0.0, 1.56, 3.65],
        camArcX: 0.08,
        lookFrom: [0.0, 1.08, -0.55],
        lookTo: [0.05, 1.08, -0.55],
        fov: 54,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bima-kantor-1',
            role: 'rekanKantor',
            position: [-1.04, 0, -0.57],
            rotationY: 0.25,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'thoughtful',
            blinkOffset: 16,
          },
          {
            id: 'arif-kantor-1',
            role: 'karyawanArif',
            position: [0.98, 0, -0.57],
            rotationY: -0.1,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'neutral',
            blinkOffset: 30,
          },
        ],
      },
    },

    // === SHOT 2 (Global 180..295): Macro Jam Dinding Kantor tepat menyentuh angka 17:00! ===
    {
      id: 's02-macro-jam-kantor-1700',
      durationInFrames: 115,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'jamKantorMacroV4',
        lighting: 'v4DaylightBright',
        camFrom: [0.0, 1.2, 2.25],
        camTo: [0.0, 1.2, 1.85],
        lookFrom: [0.0, 1.2, 0.0],
        lookTo: [0.0, 1.2, 0.0],
        fov: 44,
        camEasing: 'inOutQuad',
      },
    },

    // === SHOT 3 (Global 295..585): Arif tutup laptop, gendong ransel & langsung pulang tepat jam 5 — rekan menatap sinis ===
    {
      id: 's03-arif-pulang-rekan-sinis',
      durationInFrames: 290,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kantorOpenSpaceV4',
        lighting: 'v4DaylightBright',
        ep24OfficeTimeMode: 'deadlineAfternoon',
        ep24ArifLaptopClosed: true,
        camFrom: [-0.55, 1.44, 2.45],
        camTo: [-0.15, 1.38, 1.95],
        camArcX: 0.06,
        lookFrom: [0.35, 1.04, -0.35],
        lookTo: [0.15, 1.04, 0.35],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bima-melirik-sinis-3',
            role: 'rekanKantor',
            position: [-1.04, 0, -0.57],
            rotationY: 0.55,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitObserveMom',
            mood: 'thoughtful',
            headYaw: 0.25,
            blinkOffset: 22,
          },
          {
            id: 'arif-jalan-pulang-3',
            role: 'karyawanArif',
            walkFrom: [0.98, 0, -0.95],
            position: [0.35, 0, 1.15],
            walkRotationYFrom: -0.22,
            rotationY: -0.22,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            wearBackpack: true,
            walkFrames: [20, 265],
            mood: 'neutral',
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 4 (Global 585..855): Bima menyindir Arif dari meja kerjanya: "Enak ya Rif, selalu pulang teng jam lima..." ===
    {
      id: 's04-bima-menyindir-arif',
      durationInFrames: 270,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kantorOpenSpaceV4',
        lighting: 'v4DaylightBright',
        ep24OfficeTimeMode: 'deadlineAfternoon',
        ep24ArifLaptopClosed: true,
        camFrom: [0.05, 1.36, 1.25],
        camTo: [-0.22, 1.3, 0.85],
        camArcX: -0.04,
        lookFrom: [-0.98, 1.02, -0.52],
        lookTo: [-1.04, 1.04, -0.55],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bima-nyindir-4',
            role: 'rekanKantor',
            position: [-1.04, 0, -0.57],
            rotationY: 0.42,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitPointImpatient',
            speakingWindows: [[138, 265]],
            mood: 'thoughtful',
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 5 (Global 855..1048): Close-up Arif menunduk sopan menjawab: "Maaf ya, Bim... Aku harus buru-buru." ===
    {
      id: 's05-arif-menjawab-sopan',
      durationInFrames: 193,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kantorOpenSpaceV4',
        lighting: 'v4DaylightBright',
        ep24OfficeTimeMode: 'deadlineAfternoon',
        ep24ArifLaptopClosed: true,
        camFrom: [-0.28, 1.34, 2.15],
        camTo: [-0.08, 1.3, 1.82],
        camArcX: 0.03,
        lookFrom: [0.18, 1.12, 0.72],
        lookTo: [0.22, 1.14, 0.72],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'arif-maaf-sopan-5',
            role: 'karyawanArif',
            position: [0.22, 0, 0.72],
            rotationY: -0.35,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            wearBackpack: true,
            speakingWindows: [[6, 182]],
            mood: 'thoughtful',
            headPitch: 0.08,
            blinkOffset: 20,
          },
        ],
      },
    },

    // === SHOT 6 (Global 1036..1550, dissolve 12f -> 514f): SEMINGGU KEMUDIAN — Arif berlari tergopoh ke "RUMAH TERAPI ANAK • TUTUP 17:30"! ===
    {
      id: 's06-arif-berlari-rumah-terapi',
      durationInFrames: 514,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'depanRumahTerapiSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep24TherapyDoorOpen: false,
        camFrom: [-0.45, 1.72, 4.15],
        camTo: [0.0, 1.58, 3.35],
        camArcX: 0.08,
        lookFrom: [0.0, 1.46, -1.45],
        lookTo: [0.0, 1.42, -1.45],
        fov: 50,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'arif-lari-terapi-6',
            role: 'karyawanArif',
            walkFrom: [2.85, 0, 0.45],
            position: [0.22, 0, -0.58],
            walkRotationYFrom: -1.35,
            rotationY: Math.PI,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            wearBackpack: true,
            walkFrames: [165, 450],
            mood: 'thoughtful',
            blinkOffset: 18,
          },
        ],
      },
    },

    // === SHOT 7 (Global 1550..1830): BGM SILENCE DROP! Pintu terbuka — Adiknya berlari ceria, Arif berlutut menyambut penuh kasih! ===
    {
      id: 's07-pintu-terbuka-sambut-adik',
      durationInFrames: 280,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'depanRumahTerapiSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep24TherapyDoorOpen: true,
        camFrom: [0.95, 1.24, 1.95],
        camTo: [0.55, 1.12, 1.25],
        camArcX: -0.06,
        lookFrom: [-0.05, 0.82, -0.68],
        lookTo: [-0.08, 0.78, -0.68],
        fov: 44,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'terapis-pintu-7',
            role: 'ibuMuda',
            position: [-0.72, 0, -1.22],
            rotationY: 0.45,
            scale: 0.96,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            blinkOffset: 34,
          },
          {
            id: 'adik-bintang-keluar-7',
            role: 'anakKecil',
            walkFrom: [-0.15, 0, -1.38],
            position: [-0.18, 0, -0.62],
            walkRotationYFrom: 0.25,
            rotationY: 0.55,
            scale: 0.74,
            posture: 'stand',
            action: 'walk',
            wearBackpack: true,
            walkFrames: [20, 175],
            mood: 'happy',
            blinkOffset: 16,
          },
          {
            id: 'arif-berlutut-sambut-7',
            role: 'karyawanArif',
            position: [0.32, 0, -0.58],
            rotationY: -1.45,
            scale: 0.98,
            posture: 'kneel',
            action: 'kneelHelpUp',
            wearBackpack: true,
            mood: 'warmSmile',
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 8 (Global 1830..1972): Close-up haru Arif berlutut merapikan jaket adiknya di cahaya senja emas ===
    {
      id: 's08-closeup-arif-rapikan-jaket-adik',
      durationInFrames: 142,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'depanRumahTerapiSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep24TherapyDoorOpen: true,
        camFrom: [0.18, 1.02, 0.85],
        camTo: [0.05, 0.96, 0.55],
        camArcX: -0.02,
        lookFrom: [0.05, 0.78, -0.58],
        lookTo: [0.05, 0.78, -0.58],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'adik-senyum-cerah-8',
            role: 'anakKecil',
            position: [-0.22, 0, -0.58],
            rotationY: 1.05,
            scale: 0.74,
            posture: 'stand',
            action: 'idle',
            wearBackpack: true,
            mood: 'happy',
            blinkOffset: 22,
          },
          {
            id: 'arif-sayang-adik-8',
            role: 'karyawanArif',
            position: [0.3, 0, -0.58],
            rotationY: -1.25,
            scale: 0.98,
            posture: 'kneel',
            action: 'kneelHelpUp',
            wearBackpack: true,
            mood: 'warmSmile',
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 9 (Global 1972..2248): Kakak & Adik berjalan pulang bergandengan tangan erat di trotoar senja emas ===
    {
      id: 's09-kakak-adik-gandengan-senja',
      durationInFrames: 276,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'depanRumahTerapiSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep24TherapyDoorOpen: true,
        camFrom: [-0.35, 1.38, 2.55],
        camTo: [-1.15, 1.44, 2.45],
        camArcZ: 0.08,
        lookFrom: [-0.35, 0.96, 0.25],
        lookTo: [-1.35, 0.98, 0.25],
        fov: 46,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'terapis-melambai-9',
            role: 'ibuMuda',
            position: [-0.45, 0, -1.25],
            rotationY: -0.35,
            scale: 0.96,
            posture: 'stand',
            action: 'idle',
            mood: 'warmSmile',
            blinkOffset: 30,
          },
          {
            id: 'arif-gandeng-pulang-9',
            role: 'karyawanArif',
            walkFrom: [0.25, 0, 0.15],
            position: [-1.65, 0, 0.15],
            walkRotationYFrom: -Math.PI / 2,
            rotationY: -Math.PI / 2,
            scale: 0.98,
            posture: 'stand',
            action: 'walkHoldHandLeft',
            wearBackpack: true,
            walkFrames: [8, 265],
            mood: 'warmSmile',
            blinkOffset: 16,
          },
          {
            id: 'adik-gandeng-pulang-9',
            role: 'anakKecil',
            walkFrom: [0.25, 0, 0.62],
            position: [-1.65, 0, 0.62],
            walkRotationYFrom: -Math.PI / 2,
            rotationY: -Math.PI / 2,
            scale: 0.74,
            posture: 'stand',
            action: 'walkHoldHandRight',
            wearBackpack: true,
            walkFrames: [8, 265],
            mood: 'happy',
            blinkOffset: 24,
          },
        ],
      },
    },

    // === SHOT 10 (Global 2248..2392): Close-up Bima berdiri terdiam berkaca-kaca penuh rasa bersalah & haru ===
    {
      id: 's10-bima-terdiam-berkaca-kaca',
      durationInFrames: 144,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'depanRumahTerapiSoreV4',
        lighting: 'v4GoldenAfternoon',
        ep24TherapyDoorOpen: true,
        camFrom: [0.88, 1.34, 2.35],
        camTo: [0.68, 1.3, 1.98],
        camArcX: -0.03,
        lookFrom: [1.35, 1.14, 0.95],
        lookTo: [1.35, 1.16, 0.95],
        fov: 42,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bima-haru-sadar-10',
            role: 'rekanKantor',
            position: [1.35, 0, 0.95],
            rotationY: -0.58,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'moved',
            teary: true,
            headPitch: 0.06,
            blinkOffset: 28,
          },
        ],
      },
    },

    // === SHOT 11 (Global 2380..2615, dissolve 12f -> 235f): KEESOKAN PAGI — Bima menaruh kopi hangat di meja Arif! ===
    {
      id: 's11-kopi-hangat-pagi-meja-arif',
      durationInFrames: 235,
      transitionIn: 'dissolve',
      dissolveFrames: 12,
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kantorOpenSpaceV4',
        lighting: 'v4DaylightBright',
        ep24OfficeTimeMode: 'warmMorning',
        ep24ShowCoffeeOnArifDesk: true,
        ep24ArifLaptopClosed: false,
        camFrom: [0.05, 1.46, 2.35],
        camTo: [0.28, 1.38, 1.92],
        camArcX: 0.05,
        lookFrom: [0.65, 1.04, -0.45],
        lookTo: [0.68, 1.04, -0.48],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bima-kasih-kopi-11',
            role: 'rekanKantor',
            position: [0.24, 0, -0.64],
            rotationY: 0.65,
            scale: 0.98,
            posture: 'stand',
            action: 'standTouchChest',
            mood: 'warmSmile',
            blinkOffset: 20,
          },
          {
            id: 'arif-terharu-kopi-11',
            role: 'karyawanArif',
            position: [0.98, 0, -0.57],
            rotationY: -0.55,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitIdle',
            mood: 'warmSmile',
            blinkOffset: 32,
          },
        ],
      },
    },

    // === SHOT 12 (Global 2615..2925): PENUTUP HANGAT JAM 17:00 — Arif pamit pulang dengan senyum lega & dukungan rekan ===
    {
      id: 's12-penutup-hangat-jam-lima',
      durationInFrames: 310,
      transitionIn: 'hard',
      cameraPreset: 'calmPush',
      scene3d: {
        set: 'kantorOpenSpaceV4',
        lighting: 'v4GoldenAfternoon',
        ep24OfficeTimeMode: 'warmFivePm',
        ep24ShowCoffeeOnArifDesk: false,
        ep24ArifLaptopClosed: true,
        camFrom: [-0.25, 1.42, 2.25],
        camTo: [-0.55, 1.62, 3.35],
        camArcY: 0.06,
        lookFrom: [0.05, 1.08, -0.45],
        lookTo: [0.15, 1.18, -0.75],
        fov: 48,
        camEasing: 'inOutQuad',
        actorsV4: [
          {
            id: 'bima-senyum-tulus-12',
            role: 'rekanKantor',
            position: [-1.04, 0, -0.57],
            rotationY: 0.45,
            scale: 0.98,
            posture: 'sitChair',
            action: 'sitSpeakWarm',
            mood: 'warmSmile',
            blinkOffset: 24,
          },
          {
            id: 'arif-pulang-lega-12',
            role: 'karyawanArif',
            walkFrom: [0.95, 0, -0.85],
            position: [0.35, 0, 1.15],
            walkRotationYFrom: -0.35,
            rotationY: -0.25,
            scale: 0.98,
            posture: 'stand',
            action: 'walk',
            wearBackpack: true,
            walkFrames: [25, 285],
            mood: 'happy',
            blinkOffset: 16,
          },
        ],
      },
    },
  ],
  sfxCues: [
    {
      id: 'sfx-kantor-typing-1',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/office_typing_ambience.mp3',
      startFrame: 4,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-jam-1700-tick',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/clock_tick_five_pm.mp3',
      startFrame: 185,
      durationInFrames: 90,
      volume: 0.56,
    },
    {
      id: 'sfx-laptop-tutup-tas',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/laptop_close_bag_zip.mp3',
      startFrame: 310,
      durationInFrames: 76,
      volume: 0.56,
    },
    {
      id: 'sfx-kantor-typing-2',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/office_typing_ambience.mp3',
      startFrame: 424,
      durationInFrames: 420,
      volume: 0.36,
    },
    {
      id: 'sfx-senja-jalanan-1',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/sunset_street_breeze.mp3',
      startFrame: 1040,
      durationInFrames: 420,
      volume: 0.4,
    },
    {
      id: 'sfx-langkah-berlari',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/hurried_footsteps_pavement.mp3',
      startFrame: 1245,
      durationInFrames: 96,
      volume: 0.54,
    },
    {
      id: 'sfx-senja-jalanan-2',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/sunset_street_breeze.mp3',
      startFrame: 1550,
      durationInFrames: 420,
      volume: 0.38,
    },
    {
      id: 'sfx-senja-jalanan-3',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/sunset_street_breeze.mp3',
      startFrame: 1970,
      durationInFrames: 410,
      volume: 0.38,
    },
    {
      id: 'sfx-kopi-pagi-meja',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/coffee_cup_desk_place.mp3',
      startFrame: 2445,
      durationInFrames: 60,
      volume: 0.58,
    },
    {
      id: 'sfx-kantor-penutup',
      src: 'assets/rekan-pulang-tepat-waktu/sfx/office_typing_ambience.mp3',
      startFrame: 2390,
      durationInFrames: 420,
      volume: 0.34,
    },
  ],
  words: [
  {
    "text": "DI",
    "startFrame": 5,
    "endFrame": 10
  },
  {
    "text": "KANTOR",
    "startFrame": 10,
    "endFrame": 20
  },
  {
    "text": "KAMI",
    "startFrame": 20,
    "endFrame": 41
  },
  {
    "text": "ADA",
    "startFrame": 41,
    "endFrame": 47
  },
  {
    "text": "SATU",
    "startFrame": 47,
    "endFrame": 53
  },
  {
    "text": "REKAN",
    "startFrame": 53,
    "endFrame": 60
  },
  {
    "text": "KERJA",
    "startFrame": 60,
    "endFrame": 70
  },
  {
    "text": "BERNAMA",
    "startFrame": 70,
    "endFrame": 81
  },
  {
    "text": "ARIF",
    "startFrame": 81,
    "endFrame": 96,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 96,
    "endFrame": 102
  },
  {
    "text": "SELALU",
    "startFrame": 102,
    "endFrame": 118
  },
  {
    "text": "BIKIN",
    "startFrame": 118,
    "endFrame": 125
  },
  {
    "text": "ORANG-ORANG",
    "startFrame": 125,
    "endFrame": 139
  },
  {
    "text": "BERBISIK",
    "startFrame": 139,
    "endFrame": 153
  },
  {
    "text": "SINIS",
    "startFrame": 153,
    "endFrame": 181,
    "highlight": true
  },
  {
    "text": "SETIAP",
    "startFrame": 181,
    "endFrame": 193
  },
  {
    "text": "JARUM",
    "startFrame": 193,
    "endFrame": 202
  },
  {
    "text": "JAM",
    "startFrame": 202,
    "endFrame": 207
  },
  {
    "text": "DINDING",
    "startFrame": 207,
    "endFrame": 219
  },
  {
    "text": "TEPAT",
    "startFrame": 219,
    "endFrame": 234,
    "highlight": true
  },
  {
    "text": "MENYENTUH",
    "startFrame": 234,
    "endFrame": 244
  },
  {
    "text": "ANGKA",
    "startFrame": 244,
    "endFrame": 251
  },
  {
    "text": "LIMA",
    "startFrame": 251,
    "endFrame": 257,
    "highlight": true
  },
  {
    "text": "SORE",
    "startFrame": 257,
    "endFrame": 280,
    "highlight": true
  },
  {
    "text": "DIA",
    "startFrame": 280,
    "endFrame": 289
  },
  {
    "text": "LANGSUNG",
    "startFrame": 289,
    "endFrame": 301
  },
  {
    "text": "MENUTUP",
    "startFrame": 301,
    "endFrame": 314
  },
  {
    "text": "LAPTOP",
    "startFrame": 314,
    "endFrame": 331,
    "highlight": true
  },
  {
    "text": "MERAPIKAN",
    "startFrame": 331,
    "endFrame": 346
  },
  {
    "text": "TAS",
    "startFrame": 346,
    "endFrame": 363
  },
  {
    "text": "LALU",
    "startFrame": 363,
    "endFrame": 369
  },
  {
    "text": "PULANG",
    "startFrame": 369,
    "endFrame": 380,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 392,
    "endFrame": 401
  },
  {
    "text": "PERNAH",
    "startFrame": 401,
    "endFrame": 412
  },
  {
    "text": "IKUT",
    "startFrame": 412,
    "endFrame": 417
  },
  {
    "text": "LEMBUR",
    "startFrame": 417,
    "endFrame": 439,
    "highlight": true
  },
  {
    "text": "TIDAK",
    "startFrame": 439,
    "endFrame": 448
  },
  {
    "text": "PERNAH",
    "startFrame": 448,
    "endFrame": 457
  },
  {
    "text": "NONGKRONG",
    "startFrame": 457,
    "endFrame": 468
  },
  {
    "text": "BARENG",
    "startFrame": 468,
    "endFrame": 475
  },
  {
    "text": "TIM",
    "startFrame": 475,
    "endFrame": 500
  },
  {
    "text": "BANYAK",
    "startFrame": 500,
    "endFrame": 510
  },
  {
    "text": "YANG",
    "startFrame": 510,
    "endFrame": 514
  },
  {
    "text": "MENGANGGAP",
    "startFrame": 514,
    "endFrame": 527
  },
  {
    "text": "DIA",
    "startFrame": 527,
    "endFrame": 531
  },
  {
    "text": "MALAS",
    "startFrame": 531,
    "endFrame": 544,
    "highlight": true
  },
  {
    "text": "DAN",
    "startFrame": 544,
    "endFrame": 548
  },
  {
    "text": "TIDAK",
    "startFrame": 548,
    "endFrame": 557
  },
  {
    "text": "LOYAL",
    "startFrame": 557,
    "endFrame": 584,
    "highlight": true
  },
  {
    "text": "SAMPAI",
    "startFrame": 584,
    "endFrame": 595
  },
  {
    "text": "SUATU",
    "startFrame": 595,
    "endFrame": 603
  },
  {
    "text": "SORE",
    "startFrame": 603,
    "endFrame": 616,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 616,
    "endFrame": 622
  },
  {
    "text": "PEKERJAAN",
    "startFrame": 622,
    "endFrame": 637
  },
  {
    "text": "SEDANG",
    "startFrame": 637,
    "endFrame": 643
  },
  {
    "text": "MENUMPUK",
    "startFrame": 643,
    "endFrame": 669
  },
  {
    "text": "AKU",
    "startFrame": 669,
    "endFrame": 675
  },
  {
    "text": "SEMPAT",
    "startFrame": 675,
    "endFrame": 686
  },
  {
    "text": "MENYINDIRNYA",
    "startFrame": 686,
    "endFrame": 700,
    "highlight": true
  },
  {
    "text": "PELAN",
    "startFrame": 700,
    "endFrame": 726
  },
  {
    "text": "ENAK",
    "startFrame": 726,
    "endFrame": 739
  },
  {
    "text": "YA",
    "startFrame": 739,
    "endFrame": 742
  },
  {
    "text": "RIF",
    "startFrame": 742,
    "endFrame": 758
  },
  {
    "text": "SELALU",
    "startFrame": 758,
    "endFrame": 768
  },
  {
    "text": "PULANG",
    "startFrame": 768,
    "endFrame": 778,
    "highlight": true
  },
  {
    "text": "TENG",
    "startFrame": 778,
    "endFrame": 783
  },
  {
    "text": "JAM",
    "startFrame": 783,
    "endFrame": 787
  },
  {
    "text": "LIMA",
    "startFrame": 787,
    "endFrame": 813,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 813,
    "endFrame": 820
  },
  {
    "text": "LAIN",
    "startFrame": 820,
    "endFrame": 825
  },
  {
    "text": "MASIH",
    "startFrame": 825,
    "endFrame": 832
  },
  {
    "text": "LEMBUR",
    "startFrame": 832,
    "endFrame": 861,
    "highlight": true
  },
  {
    "text": "MAAF",
    "startFrame": 861,
    "endFrame": 873,
    "highlight": true
  },
  {
    "text": "YA",
    "startFrame": 873,
    "endFrame": 882
  },
  {
    "text": "BIM",
    "startFrame": 882,
    "endFrame": 906
  },
  {
    "text": "BAGIANKU",
    "startFrame": 906,
    "endFrame": 918
  },
  {
    "text": "SUDAH",
    "startFrame": 918,
    "endFrame": 925
  },
  {
    "text": "BERES",
    "startFrame": 925,
    "endFrame": 932,
    "highlight": true
  },
  {
    "text": "SEMUA",
    "startFrame": 932,
    "endFrame": 950
  },
  {
    "text": "DAN",
    "startFrame": 950,
    "endFrame": 958
  },
  {
    "text": "BARUSAN",
    "startFrame": 958,
    "endFrame": 968
  },
  {
    "text": "KUKIRIM",
    "startFrame": 968,
    "endFrame": 979
  },
  {
    "text": "KE",
    "startFrame": 979,
    "endFrame": 982
  },
  {
    "text": "EMAIL",
    "startFrame": 982,
    "endFrame": 1005,
    "highlight": true
  },
  {
    "text": "AKU",
    "startFrame": 1005,
    "endFrame": 1010
  },
  {
    "text": "HARUS",
    "startFrame": 1010,
    "endFrame": 1016
  },
  {
    "text": "BURU-BURU",
    "startFrame": 1016,
    "endFrame": 1037,
    "highlight": true
  },
  {
    "text": "SEMINGGU",
    "startFrame": 1051,
    "endFrame": 1064
  },
  {
    "text": "KEMUDIAN",
    "startFrame": 1064,
    "endFrame": 1090
  },
  {
    "text": "AKU",
    "startFrame": 1090,
    "endFrame": 1095
  },
  {
    "text": "PULANG",
    "startFrame": 1095,
    "endFrame": 1103,
    "highlight": true
  },
  {
    "text": "LEBIH",
    "startFrame": 1103,
    "endFrame": 1112
  },
  {
    "text": "AWAL",
    "startFrame": 1112,
    "endFrame": 1127
  },
  {
    "text": "KARENA",
    "startFrame": 1127,
    "endFrame": 1139
  },
  {
    "text": "ADA",
    "startFrame": 1139,
    "endFrame": 1144
  },
  {
    "text": "URUSAN",
    "startFrame": 1144,
    "endFrame": 1156
  },
  {
    "text": "DI",
    "startFrame": 1156,
    "endFrame": 1158
  },
  {
    "text": "DEKAT",
    "startFrame": 1158,
    "endFrame": 1166
  },
  {
    "text": "SIMPANG",
    "startFrame": 1166,
    "endFrame": 1173
  },
  {
    "text": "KOTA",
    "startFrame": 1173,
    "endFrame": 1199
  },
  {
    "text": "DARI",
    "startFrame": 1199,
    "endFrame": 1206
  },
  {
    "text": "SEBERANG",
    "startFrame": 1206,
    "endFrame": 1216
  },
  {
    "text": "JALAN",
    "startFrame": 1216,
    "endFrame": 1238
  },
  {
    "text": "AKU",
    "startFrame": 1238,
    "endFrame": 1243
  },
  {
    "text": "MELIHAT",
    "startFrame": 1243,
    "endFrame": 1254
  },
  {
    "text": "ARIF",
    "startFrame": 1254,
    "endFrame": 1266,
    "highlight": true
  },
  {
    "text": "BERLARI",
    "startFrame": 1266,
    "endFrame": 1279,
    "highlight": true
  },
  {
    "text": "TERGOPOH-GOPOH",
    "startFrame": 1279,
    "endFrame": 1303
  },
  {
    "text": "DENGAN",
    "startFrame": 1303,
    "endFrame": 1310
  },
  {
    "text": "KEMEJA",
    "startFrame": 1310,
    "endFrame": 1322
  },
  {
    "text": "KANTOR",
    "startFrame": 1322,
    "endFrame": 1343
  },
  {
    "text": "DAN",
    "startFrame": 1343,
    "endFrame": 1351
  },
  {
    "text": "TAS",
    "startFrame": 1351,
    "endFrame": 1360
  },
  {
    "text": "RANSELNYA",
    "startFrame": 1360,
    "endFrame": 1374
  },
  {
    "text": "MENUJU",
    "startFrame": 1374,
    "endFrame": 1387
  },
  {
    "text": "SEBUAH",
    "startFrame": 1387,
    "endFrame": 1396
  },
  {
    "text": "GEDUNG",
    "startFrame": 1396,
    "endFrame": 1402
  },
  {
    "text": "KECIL",
    "startFrame": 1402,
    "endFrame": 1413
  },
  {
    "text": "BERTULISKAN",
    "startFrame": 1413,
    "endFrame": 1446
  },
  {
    "text": "RUMAH",
    "startFrame": 1446,
    "endFrame": 1459,
    "highlight": true
  },
  {
    "text": "TERAPI",
    "startFrame": 1459,
    "endFrame": 1470,
    "highlight": true
  },
  {
    "text": "ANAK",
    "startFrame": 1470,
    "endFrame": 1489,
    "highlight": true
  },
  {
    "text": "TUTUP",
    "startFrame": 1489,
    "endFrame": 1501,
    "highlight": true
  },
  {
    "text": "1730",
    "startFrame": 1501,
    "endFrame": 1539,
    "highlight": true
  },
  {
    "text": "LANGKAHKU",
    "startFrame": 1552,
    "endFrame": 1571
  },
  {
    "text": "MENDADAK",
    "startFrame": 1571,
    "endFrame": 1586
  },
  {
    "text": "TERHENTI",
    "startFrame": 1586,
    "endFrame": 1616,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 1616,
    "endFrame": 1623
  },
  {
    "text": "PINTU",
    "startFrame": 1623,
    "endFrame": 1629
  },
  {
    "text": "KACA",
    "startFrame": 1629,
    "endFrame": 1638
  },
  {
    "text": "TERBUKA",
    "startFrame": 1638,
    "endFrame": 1662
  },
  {
    "text": "SEORANG",
    "startFrame": 1662,
    "endFrame": 1673
  },
  {
    "text": "ANAK",
    "startFrame": 1673,
    "endFrame": 1677,
    "highlight": true
  },
  {
    "text": "KECIL",
    "startFrame": 1677,
    "endFrame": 1687
  },
  {
    "text": "BERKEBUTUHAN",
    "startFrame": 1687,
    "endFrame": 1704,
    "highlight": true
  },
  {
    "text": "KHUSUS",
    "startFrame": 1704,
    "endFrame": 1721,
    "highlight": true
  },
  {
    "text": "LANGSUNG",
    "startFrame": 1721,
    "endFrame": 1736
  },
  {
    "text": "BERLARI",
    "startFrame": 1736,
    "endFrame": 1744,
    "highlight": true
  },
  {
    "text": "KECIL",
    "startFrame": 1744,
    "endFrame": 1753
  },
  {
    "text": "MENYAMBUTNYA",
    "startFrame": 1753,
    "endFrame": 1771
  },
  {
    "text": "DENGAN",
    "startFrame": 1771,
    "endFrame": 1780
  },
  {
    "text": "SENYUM",
    "startFrame": 1780,
    "endFrame": 1795
  },
  {
    "text": "PALING",
    "startFrame": 1795,
    "endFrame": 1806
  },
  {
    "text": "CERAH",
    "startFrame": 1806,
    "endFrame": 1831,
    "highlight": true
  },
  {
    "text": "ARIF",
    "startFrame": 1831,
    "endFrame": 1842,
    "highlight": true
  },
  {
    "text": "BERLUTUT",
    "startFrame": 1842,
    "endFrame": 1865,
    "highlight": true
  },
  {
    "text": "MERAPIKAN",
    "startFrame": 1865,
    "endFrame": 1879
  },
  {
    "text": "JAKET",
    "startFrame": 1879,
    "endFrame": 1888
  },
  {
    "text": "ADIKNYA",
    "startFrame": 1888,
    "endFrame": 1910,
    "highlight": true
  },
  {
    "text": "LALU",
    "startFrame": 1910,
    "endFrame": 1917
  },
  {
    "text": "MENGGANDENG",
    "startFrame": 1917,
    "endFrame": 1935,
    "highlight": true
  },
  {
    "text": "TANGANNYA",
    "startFrame": 1935,
    "endFrame": 1945
  },
  {
    "text": "ERAT",
    "startFrame": 1945,
    "endFrame": 1960,
    "highlight": true
  },
  {
    "text": "DARI",
    "startFrame": 1973,
    "endFrame": 1981
  },
  {
    "text": "SAPAAN",
    "startFrame": 1981,
    "endFrame": 1993
  },
  {
    "text": "SINGKAT",
    "startFrame": 1993,
    "endFrame": 2003
  },
  {
    "text": "TERAPIS",
    "startFrame": 2003,
    "endFrame": 2013
  },
  {
    "text": "DI",
    "startFrame": 2013,
    "endFrame": 2015
  },
  {
    "text": "DEPAN",
    "startFrame": 2015,
    "endFrame": 2022
  },
  {
    "text": "PINTU",
    "startFrame": 2022,
    "endFrame": 2048
  },
  {
    "text": "AKU",
    "startFrame": 2048,
    "endFrame": 2055
  },
  {
    "text": "BARU",
    "startFrame": 2055,
    "endFrame": 2059
  },
  {
    "text": "TAHU",
    "startFrame": 2059,
    "endFrame": 2089
  },
  {
    "text": "ORANG",
    "startFrame": 2089,
    "endFrame": 2093
  },
  {
    "text": "TUA",
    "startFrame": 2093,
    "endFrame": 2098
  },
  {
    "text": "MEREKA",
    "startFrame": 2098,
    "endFrame": 2109
  },
  {
    "text": "SUDAH",
    "startFrame": 2109,
    "endFrame": 2119
  },
  {
    "text": "LAMA",
    "startFrame": 2119,
    "endFrame": 2126
  },
  {
    "text": "TIADA",
    "startFrame": 2126,
    "endFrame": 2153,
    "highlight": true
  },
  {
    "text": "ADIKNYA",
    "startFrame": 2153,
    "endFrame": 2166,
    "highlight": true
  },
  {
    "text": "ADALAH",
    "startFrame": 2166,
    "endFrame": 2174
  },
  {
    "text": "SATU-SATUNYA",
    "startFrame": 2174,
    "endFrame": 2195,
    "highlight": true
  },
  {
    "text": "KELUARGA",
    "startFrame": 2195,
    "endFrame": 2210,
    "highlight": true
  },
  {
    "text": "YANG",
    "startFrame": 2210,
    "endFrame": 2214
  },
  {
    "text": "ARIF",
    "startFrame": 2214,
    "endFrame": 2224,
    "highlight": true
  },
  {
    "text": "PUNYA",
    "startFrame": 2224,
    "endFrame": 2246
  },
  {
    "text": "DAN",
    "startFrame": 2246,
    "endFrame": 2250
  },
  {
    "text": "TIDAK",
    "startFrame": 2250,
    "endFrame": 2257
  },
  {
    "text": "PERNAH",
    "startFrame": 2257,
    "endFrame": 2266
  },
  {
    "text": "MAU",
    "startFrame": 2266,
    "endFrame": 2273
  },
  {
    "text": "PULANG",
    "startFrame": 2273,
    "endFrame": 2282,
    "highlight": true
  },
  {
    "text": "DENGAN",
    "startFrame": 2282,
    "endFrame": 2288
  },
  {
    "text": "SIAPA",
    "startFrame": 2288,
    "endFrame": 2301
  },
  {
    "text": "PUN",
    "startFrame": 2301,
    "endFrame": 2307
  },
  {
    "text": "SELAIN",
    "startFrame": 2307,
    "endFrame": 2317
  },
  {
    "text": "KAKAKNYA",
    "startFrame": 2317,
    "endFrame": 2335,
    "highlight": true
  },
  {
    "text": "SEBELUM",
    "startFrame": 2335,
    "endFrame": 2348
  },
  {
    "text": "TEMPAT",
    "startFrame": 2348,
    "endFrame": 2356
  },
  {
    "text": "TERAPI",
    "startFrame": 2356,
    "endFrame": 2364,
    "highlight": true
  },
  {
    "text": "TUTUP",
    "startFrame": 2364,
    "endFrame": 2379,
    "highlight": true
  },
  {
    "text": "KEESOKAN",
    "startFrame": 2394,
    "endFrame": 2409
  },
  {
    "text": "PAGINYA",
    "startFrame": 2409,
    "endFrame": 2440
  },
  {
    "text": "AKU",
    "startFrame": 2440,
    "endFrame": 2445
  },
  {
    "text": "DIAM-DIAM",
    "startFrame": 2445,
    "endFrame": 2461
  },
  {
    "text": "MELETAKKAN",
    "startFrame": 2461,
    "endFrame": 2477
  },
  {
    "text": "SEGELAS",
    "startFrame": 2477,
    "endFrame": 2486
  },
  {
    "text": "KOPI",
    "startFrame": 2486,
    "endFrame": 2494,
    "highlight": true
  },
  {
    "text": "HANGAT",
    "startFrame": 2494,
    "endFrame": 2504,
    "highlight": true
  },
  {
    "text": "DI",
    "startFrame": 2504,
    "endFrame": 2508
  },
  {
    "text": "MEJA",
    "startFrame": 2508,
    "endFrame": 2515
  },
  {
    "text": "ARIF",
    "startFrame": 2515,
    "endFrame": 2542,
    "highlight": true
  },
  {
    "text": "SEJAK",
    "startFrame": 2542,
    "endFrame": 2553
  },
  {
    "text": "HARI",
    "startFrame": 2553,
    "endFrame": 2557
  },
  {
    "text": "ITU",
    "startFrame": 2557,
    "endFrame": 2576
  },
  {
    "text": "TIDAK",
    "startFrame": 2576,
    "endFrame": 2582
  },
  {
    "text": "ADA",
    "startFrame": 2582,
    "endFrame": 2587
  },
  {
    "text": "LAGI",
    "startFrame": 2587,
    "endFrame": 2596
  },
  {
    "text": "YANG",
    "startFrame": 2596,
    "endFrame": 2599
  },
  {
    "text": "MENATAP",
    "startFrame": 2599,
    "endFrame": 2610
  },
  {
    "text": "SINIS",
    "startFrame": 2610,
    "endFrame": 2623,
    "highlight": true
  },
  {
    "text": "SAAT",
    "startFrame": 2623,
    "endFrame": 2631
  },
  {
    "text": "JAM",
    "startFrame": 2631,
    "endFrame": 2635
  },
  {
    "text": "MENUNJUK",
    "startFrame": 2635,
    "endFrame": 2645
  },
  {
    "text": "PUKUL",
    "startFrame": 2645,
    "endFrame": 2653
  },
  {
    "text": "LIMA",
    "startFrame": 2653,
    "endFrame": 2676,
    "highlight": true
  },
  {
    "text": "KARENA",
    "startFrame": 2676,
    "endFrame": 2686
  },
  {
    "text": "TIDAK",
    "startFrame": 2686,
    "endFrame": 2692
  },
  {
    "text": "SEMUA",
    "startFrame": 2692,
    "endFrame": 2699
  },
  {
    "text": "ORANG",
    "startFrame": 2699,
    "endFrame": 2707
  },
  {
    "text": "YANG",
    "startFrame": 2707,
    "endFrame": 2711
  },
  {
    "text": "PULANG",
    "startFrame": 2711,
    "endFrame": 2718,
    "highlight": true
  },
  {
    "text": "TEPAT",
    "startFrame": 2718,
    "endFrame": 2725,
    "highlight": true
  },
  {
    "text": "WAKTU",
    "startFrame": 2725,
    "endFrame": 2733,
    "highlight": true
  },
  {
    "text": "ITU",
    "startFrame": 2733,
    "endFrame": 2740
  },
  {
    "text": "MALAS",
    "startFrame": 2740,
    "endFrame": 2766,
    "highlight": true
  },
  {
    "text": "SEBAGIAN",
    "startFrame": 2766,
    "endFrame": 2783
  },
  {
    "text": "HANYA",
    "startFrame": 2783,
    "endFrame": 2792
  },
  {
    "text": "PUNYA",
    "startFrame": 2792,
    "endFrame": 2797
  },
  {
    "text": "SESEORANG",
    "startFrame": 2797,
    "endFrame": 2813
  },
  {
    "text": "YANG",
    "startFrame": 2813,
    "endFrame": 2820
  },
  {
    "text": "PALING",
    "startFrame": 2820,
    "endFrame": 2832
  },
  {
    "text": "MENUNGGU",
    "startFrame": 2832,
    "endFrame": 2840,
    "highlight": true
  },
  {
    "text": "MEREKA",
    "startFrame": 2840,
    "endFrame": 2847
  },
  {
    "text": "PULANG",
    "startFrame": 2847,
    "endFrame": 2864,
    "highlight": true
  }
],
  phrases: [
  {
    "speaker": "narrator",
    "startFrame": 5,
    "endFrame": 41,
    "tokens": [
      {
        "text": "Di",
        "highlight": false
      },
      {
        "text": "kantor",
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
    "startFrame": 41,
    "endFrame": 60,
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
        "text": "rekan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 60,
    "endFrame": 96,
    "tokens": [
      {
        "text": "kerja",
        "highlight": false
      },
      {
        "text": "bernama",
        "highlight": false
      },
      {
        "text": "Arif",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 96,
    "endFrame": 125,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "bikin",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 125,
    "endFrame": 181,
    "tokens": [
      {
        "text": "orang-orang",
        "highlight": false
      },
      {
        "text": "berbisik",
        "highlight": false
      },
      {
        "text": "sinis.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 181,
    "endFrame": 207,
    "tokens": [
      {
        "text": "Setiap",
        "highlight": false
      },
      {
        "text": "jarum",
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
    "startFrame": 207,
    "endFrame": 244,
    "tokens": [
      {
        "text": "dinding",
        "highlight": false
      },
      {
        "text": "tepat",
        "highlight": true
      },
      {
        "text": "menyentuh",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 244,
    "endFrame": 280,
    "tokens": [
      {
        "text": "angka",
        "highlight": false
      },
      {
        "text": "lima",
        "highlight": true
      },
      {
        "text": "sore,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 280,
    "endFrame": 301,
    "tokens": [
      {
        "text": "dia",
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
    "startFrame": 301,
    "endFrame": 331,
    "tokens": [
      {
        "text": "menutup",
        "highlight": false
      },
      {
        "text": "laptop,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 331,
    "endFrame": 363,
    "tokens": [
      {
        "text": "merapikan",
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
    "startFrame": 363,
    "endFrame": 386,
    "tokens": [
      {
        "text": "lalu",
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
    "startFrame": 392,
    "endFrame": 412,
    "tokens": [
      {
        "text": "Tidak",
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
    "startFrame": 412,
    "endFrame": 439,
    "tokens": [
      {
        "text": "ikut",
        "highlight": false
      },
      {
        "text": "lembur,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 439,
    "endFrame": 468,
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
        "text": "nongkrong",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 468,
    "endFrame": 500,
    "tokens": [
      {
        "text": "bareng",
        "highlight": false
      },
      {
        "text": "tim.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 500,
    "endFrame": 527,
    "tokens": [
      {
        "text": "Banyak",
        "highlight": false
      },
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "menganggap",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 527,
    "endFrame": 548,
    "tokens": [
      {
        "text": "dia",
        "highlight": false
      },
      {
        "text": "malas",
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
    "startFrame": 548,
    "endFrame": 584,
    "tokens": [
      {
        "text": "tidak",
        "highlight": false
      },
      {
        "text": "loyal.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 584,
    "endFrame": 603,
    "tokens": [
      {
        "text": "Sampai",
        "highlight": false
      },
      {
        "text": "suatu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 603,
    "endFrame": 637,
    "tokens": [
      {
        "text": "sore",
        "highlight": true
      },
      {
        "text": "saat",
        "highlight": false
      },
      {
        "text": "pekerjaan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 637,
    "endFrame": 669,
    "tokens": [
      {
        "text": "sedang",
        "highlight": false
      },
      {
        "text": "menumpuk,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 669,
    "endFrame": 686,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "sempat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 686,
    "endFrame": 726,
    "tokens": [
      {
        "text": "menyindirnya",
        "highlight": true
      },
      {
        "text": "pelan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 726,
    "endFrame": 758,
    "tokens": [
      {
        "text": "Enak",
        "highlight": false
      },
      {
        "text": "ya",
        "highlight": false
      },
      {
        "text": "Rif,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 758,
    "endFrame": 783,
    "tokens": [
      {
        "text": "selalu",
        "highlight": false
      },
      {
        "text": "pulang",
        "highlight": true
      },
      {
        "text": "teng",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 783,
    "endFrame": 813,
    "tokens": [
      {
        "text": "jam",
        "highlight": false
      },
      {
        "text": "lima...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 813,
    "endFrame": 825,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "lain",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 825,
    "endFrame": 861,
    "tokens": [
      {
        "text": "masih",
        "highlight": false
      },
      {
        "text": "lembur.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 861,
    "endFrame": 906,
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
        "text": "Bim...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 906,
    "endFrame": 932,
    "tokens": [
      {
        "text": "bagianku",
        "highlight": false
      },
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "beres",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 932,
    "endFrame": 968,
    "tokens": [
      {
        "text": "semua",
        "highlight": false
      },
      {
        "text": "dan",
        "highlight": false
      },
      {
        "text": "barusan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 968,
    "endFrame": 1005,
    "tokens": [
      {
        "text": "kukirim",
        "highlight": false
      },
      {
        "text": "ke",
        "highlight": false
      },
      {
        "text": "email.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "dialogue",
    "startFrame": 1005,
    "endFrame": 1043,
    "tokens": [
      {
        "text": "Aku",
        "highlight": false
      },
      {
        "text": "harus",
        "highlight": false
      },
      {
        "text": "buru-buru.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1051,
    "endFrame": 1090,
    "tokens": [
      {
        "text": "Seminggu",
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
    "startFrame": 1090,
    "endFrame": 1112,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "pulang",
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
    "startFrame": 1112,
    "endFrame": 1144,
    "tokens": [
      {
        "text": "awal",
        "highlight": false
      },
      {
        "text": "karena",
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
    "startFrame": 1144,
    "endFrame": 1166,
    "tokens": [
      {
        "text": "urusan",
        "highlight": false
      },
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "dekat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1166,
    "endFrame": 1199,
    "tokens": [
      {
        "text": "simpang",
        "highlight": false
      },
      {
        "text": "kota.",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1199,
    "endFrame": 1238,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "seberang",
        "highlight": false
      },
      {
        "text": "jalan,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1238,
    "endFrame": 1266,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "melihat",
        "highlight": false
      },
      {
        "text": "Arif",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1266,
    "endFrame": 1310,
    "tokens": [
      {
        "text": "berlari",
        "highlight": true
      },
      {
        "text": "tergopoh-gopoh",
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
    "startFrame": 1310,
    "endFrame": 1351,
    "tokens": [
      {
        "text": "kemeja",
        "highlight": false
      },
      {
        "text": "kantor",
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
    "startFrame": 1351,
    "endFrame": 1387,
    "tokens": [
      {
        "text": "tas",
        "highlight": false
      },
      {
        "text": "ranselnya",
        "highlight": false
      },
      {
        "text": "menuju",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1387,
    "endFrame": 1402,
    "tokens": [
      {
        "text": "sebuah",
        "highlight": false
      },
      {
        "text": "gedung",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1402,
    "endFrame": 1446,
    "tokens": [
      {
        "text": "kecil",
        "highlight": false
      },
      {
        "text": "bertuliskan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1446,
    "endFrame": 1489,
    "tokens": [
      {
        "text": "Rumah",
        "highlight": true
      },
      {
        "text": "Terapi",
        "highlight": true
      },
      {
        "text": "Anak,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1489,
    "endFrame": 1545,
    "tokens": [
      {
        "text": "Tutup",
        "highlight": true
      },
      {
        "text": "17:30.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1552,
    "endFrame": 1616,
    "tokens": [
      {
        "text": "Langkahku",
        "highlight": false
      },
      {
        "text": "mendadak",
        "highlight": false
      },
      {
        "text": "terhenti.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1616,
    "endFrame": 1629,
    "tokens": [
      {
        "text": "Saat",
        "highlight": false
      },
      {
        "text": "pintu",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1629,
    "endFrame": 1662,
    "tokens": [
      {
        "text": "kaca",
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
    "startFrame": 1662,
    "endFrame": 1687,
    "tokens": [
      {
        "text": "seorang",
        "highlight": false
      },
      {
        "text": "anak",
        "highlight": true
      },
      {
        "text": "kecil",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1687,
    "endFrame": 1736,
    "tokens": [
      {
        "text": "berkebutuhan",
        "highlight": true
      },
      {
        "text": "khusus",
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
    "startFrame": 1736,
    "endFrame": 1771,
    "tokens": [
      {
        "text": "berlari",
        "highlight": true
      },
      {
        "text": "kecil",
        "highlight": false
      },
      {
        "text": "menyambutnya",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1771,
    "endFrame": 1795,
    "tokens": [
      {
        "text": "dengan",
        "highlight": false
      },
      {
        "text": "senyum",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1795,
    "endFrame": 1831,
    "tokens": [
      {
        "text": "paling",
        "highlight": false
      },
      {
        "text": "cerah.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1831,
    "endFrame": 1865,
    "tokens": [
      {
        "text": "Arif",
        "highlight": true
      },
      {
        "text": "berlutut,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1865,
    "endFrame": 1910,
    "tokens": [
      {
        "text": "merapikan",
        "highlight": false
      },
      {
        "text": "jaket",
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
    "startFrame": 1910,
    "endFrame": 1935,
    "tokens": [
      {
        "text": "lalu",
        "highlight": false
      },
      {
        "text": "menggandeng",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1935,
    "endFrame": 1966,
    "tokens": [
      {
        "text": "tangannya",
        "highlight": false
      },
      {
        "text": "erat.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1973,
    "endFrame": 1993,
    "tokens": [
      {
        "text": "Dari",
        "highlight": false
      },
      {
        "text": "sapaan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 1993,
    "endFrame": 2015,
    "tokens": [
      {
        "text": "singkat",
        "highlight": false
      },
      {
        "text": "terapis",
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
    "startFrame": 2015,
    "endFrame": 2048,
    "tokens": [
      {
        "text": "depan",
        "highlight": false
      },
      {
        "text": "pintu,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2048,
    "endFrame": 2089,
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
        "text": "tahu...",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2089,
    "endFrame": 2109,
    "tokens": [
      {
        "text": "orang",
        "highlight": false
      },
      {
        "text": "tua",
        "highlight": false
      },
      {
        "text": "mereka",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2109,
    "endFrame": 2153,
    "tokens": [
      {
        "text": "sudah",
        "highlight": false
      },
      {
        "text": "lama",
        "highlight": false
      },
      {
        "text": "tiada.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2153,
    "endFrame": 2174,
    "tokens": [
      {
        "text": "Adiknya",
        "highlight": true
      },
      {
        "text": "adalah",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2174,
    "endFrame": 2214,
    "tokens": [
      {
        "text": "satu-satunya",
        "highlight": true
      },
      {
        "text": "keluarga",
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
    "startFrame": 2214,
    "endFrame": 2246,
    "tokens": [
      {
        "text": "Arif",
        "highlight": true
      },
      {
        "text": "punya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2246,
    "endFrame": 2266,
    "tokens": [
      {
        "text": "dan",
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
    "startFrame": 2266,
    "endFrame": 2288,
    "tokens": [
      {
        "text": "mau",
        "highlight": false
      },
      {
        "text": "pulang",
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
    "startFrame": 2288,
    "endFrame": 2317,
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
        "text": "selain",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2317,
    "endFrame": 2356,
    "tokens": [
      {
        "text": "kakaknya",
        "highlight": true
      },
      {
        "text": "sebelum",
        "highlight": false
      },
      {
        "text": "tempat",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2356,
    "endFrame": 2385,
    "tokens": [
      {
        "text": "terapi",
        "highlight": true
      },
      {
        "text": "tutup.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2394,
    "endFrame": 2440,
    "tokens": [
      {
        "text": "Keesokan",
        "highlight": false
      },
      {
        "text": "paginya,",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2440,
    "endFrame": 2477,
    "tokens": [
      {
        "text": "aku",
        "highlight": false
      },
      {
        "text": "diam-diam",
        "highlight": false
      },
      {
        "text": "meletakkan",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2477,
    "endFrame": 2504,
    "tokens": [
      {
        "text": "segelas",
        "highlight": false
      },
      {
        "text": "kopi",
        "highlight": true
      },
      {
        "text": "hangat",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2504,
    "endFrame": 2542,
    "tokens": [
      {
        "text": "di",
        "highlight": false
      },
      {
        "text": "meja",
        "highlight": false
      },
      {
        "text": "Arif.",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2542,
    "endFrame": 2576,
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
    "startFrame": 2576,
    "endFrame": 2596,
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
        "text": "lagi",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2596,
    "endFrame": 2623,
    "tokens": [
      {
        "text": "yang",
        "highlight": false
      },
      {
        "text": "menatap",
        "highlight": false
      },
      {
        "text": "sinis",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2623,
    "endFrame": 2645,
    "tokens": [
      {
        "text": "saat",
        "highlight": false
      },
      {
        "text": "jam",
        "highlight": false
      },
      {
        "text": "menunjuk",
        "highlight": false
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2645,
    "endFrame": 2676,
    "tokens": [
      {
        "text": "pukul",
        "highlight": false
      },
      {
        "text": "lima...",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2676,
    "endFrame": 2699,
    "tokens": [
      {
        "text": "karena",
        "highlight": false
      },
      {
        "text": "tidak",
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
    "startFrame": 2699,
    "endFrame": 2718,
    "tokens": [
      {
        "text": "orang",
        "highlight": false
      },
      {
        "text": "yang",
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
    "startFrame": 2718,
    "endFrame": 2733,
    "tokens": [
      {
        "text": "tepat",
        "highlight": true
      },
      {
        "text": "waktu",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2733,
    "endFrame": 2766,
    "tokens": [
      {
        "text": "itu",
        "highlight": false
      },
      {
        "text": "malas,",
        "highlight": true
      }
    ]
  },
  {
    "speaker": "narrator",
    "startFrame": 2766,
    "endFrame": 2797,
    "tokens": [
      {
        "text": "sebagian",
        "highlight": false
      },
      {
        "text": "hanya",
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
    "startFrame": 2797,
    "endFrame": 2832,
    "tokens": [
      {
        "text": "seseorang",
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
    "startFrame": 2832,
    "endFrame": 2878,
    "tokens": [
      {
        "text": "menunggu",
        "highlight": true
      },
      {
        "text": "mereka",
        "highlight": false
      },
      {
        "text": "pulang.",
        "highlight": true
      }
    ]
  }
],
};
