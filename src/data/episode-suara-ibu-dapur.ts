import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 6 Final: "SUARA IBU DI DAPUR — PADAHAL RUMAH KOSONG" (75.6s @ 30fps, 22 Shot Wide-Depth Village Horror).
 * - Setting 3D baru berkedalaman ruang (Ep6Sets3D.tsx): Ruang Tamu Rumah Kampung Gelap (jam bandul 23:35,
 *   kursi tamu, ubin teraso) -> Lorong Kayu -> Dapur Temaram Berlampu Kuning Berkedip + Piring Keramik
 *   Beradu + Siluet Sosok Peniru Berhijab (KitchenMimic3D).
 * - 3 Perspektif Suara Ibu: gema dapur jauh, panggilan telepon RS asli, lalu bisikan dekat dalam Dead Silence Drop.
 */
export const EPISODE_SUARA_IBU_DAPUR: EpisodeConfig = {
  "id": "SuaraIbuDapur",
  "title": {
    "line1": "SUARA DI DAPUR",
    "line2": "RUMAH KOSONG"
  },
  "voSrc": "assets/suara-ibu-dapur/vo.mp3",
  "bgmSrc": "assets/suara-ibu-dapur/bgm.mp3",
  "bgmVolume": 0.42,
  "bgmSilenceRange": [
    1500,
    2268
  ],
  "blackHoldFrames": 20,
  "shots": [
    {
      "id": "ep6-01-wide-ruang-tamu",
      "durationInFrames": 112,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          0.25,
          1.72,
          5.55
        ],
        "camTo": [
          0.08,
          1.62,
          4.95
        ],
        "lookFrom": [
          0.0,
          1.15,
          -2.2
        ],
        "lookTo": [
          0.0,
          1.15,
          -2.2
        ],
        "fov": 46,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.62,
              0.0,
              0.45
            ],
            "rotationY": -0.35,
            "scale": 0.86,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 14,
            "headMotion": {
              "fromYaw": -0.15,
              "toYaw": 0.08,
              "fromPitch": 0.08,
              "toPitch": -0.02,
              "startFrame": 12,
              "endFrame": 96
            }
          }
        ]
      }
    },
    {
      "id": "ep6-02-high-corner-rumah",
      "durationInFrames": 108,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          2.25,
          3.05,
          3.55
        ],
        "camTo": [
          1.85,
          2.85,
          2.95
        ],
        "lookFrom": [
          -0.35,
          0.85,
          -1.6
        ],
        "lookTo": [
          -0.25,
          0.92,
          -2.2
        ],
        "fov": 46,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.48,
              0.0,
              0.75
            ],
            "rotationY": -0.45,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 28
          }
        ]
      }
    },
    {
      "id": "ep6-03-lorong-lampu-kuning",
      "durationInFrames": 132,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.24,
          1.48,
          1.55
        ],
        "camTo": [
          -0.04,
          1.44,
          -0.35
        ],
        "lookFrom": [
          0.05,
          1.18,
          -5.2
        ],
        "lookTo": [
          0.08,
          1.15,
          -5.4
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": []
      }
    },
    {
      "id": "ep6-04-piring-beradu",
      "durationInFrames": 110,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -1.55,
          1.15,
          -3.55
        ],
        "camTo": [
          -1.25,
          1.05,
          -4.15
        ],
        "lookFrom": [
          -0.15,
          0.45,
          -5.75
        ],
        "lookTo": [
          -0.08,
          0.5,
          -5.65
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": []
      }
    },
    {
      "id": "ep6-05-suara-memanggil",
      "durationInFrames": 82,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.88,
          1.62,
          3.55
        ],
        "camTo": [
          -0.62,
          1.58,
          3.15
        ],
        "lookFrom": [
          0.22,
          1.24,
          -0.5
        ],
        "lookTo": [
          0.22,
          1.26,
          -0.5
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.46,
              0.0,
              0.45
            ],
            "rotationY": -0.22,
            "scale": 0.88,
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 34,
              "mood": "warm"
            },
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 18,
            "eyeLookX": -0.35,
            "headMotion": {
              "fromYaw": 0.08,
              "toYaw": -0.18,
              "fromRoll": 0.0,
              "toRoll": 0.06,
              "startFrame": 10,
              "endFrame": 68
            }
          }
        ]
      }
    },
    {
      "id": "ep6-06-ots-panggilan-dapur",
      "durationInFrames": 102,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.38,
          1.65,
          2.45
        ],
        "camTo": [
          -0.2,
          1.6,
          1.55
        ],
        "lookFrom": [
          0.22,
          1.18,
          -4.8
        ],
        "lookTo": [
          0.2,
          1.18,
          -5.0
        ],
        "fov": 46,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              1.08,
              0.0,
              0.15
            ],
            "rotationY": 2.75,
            "scale": 0.86,
            "mood": "warm",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 24
          }
        ]
      }
    },
    {
      "id": "ep6-07-dapur-hangatkan",
      "durationInFrames": 87,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.85,
          1.55,
          -2.15
        ],
        "camTo": [
          -0.52,
          1.5,
          -2.85
        ],
        "lookFrom": [
          0.15,
          1.15,
          -5.25
        ],
        "lookTo": [
          0.18,
          1.15,
          -5.15
        ],
        "fov": 42,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": []
      }
    },
    {
      "id": "ep6-08-langkah-lorong",
      "durationInFrames": 93,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -1.45,
          1.68,
          2.85
        ],
        "camTo": [
          -1.15,
          1.62,
          2.15
        ],
        "lookFrom": [
          0.18,
          1.05,
          -0.8
        ],
        "lookTo": [
          0.15,
          1.08,
          -1.2
        ],
        "fov": 45,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.35,
              0.0,
              0.05
            ],
            "rotationY": -0.55,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 32
          }
        ]
      }
    },
    {
      "id": "ep6-09-low-lorong",
      "durationInFrames": 94,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.35,
          0.72,
          1.55
        ],
        "camTo": [
          -0.15,
          0.85,
          0.45
        ],
        "lookFrom": [
          0.15,
          1.15,
          -4.8
        ],
        "lookTo": [
          0.15,
          1.15,
          -5.0
        ],
        "fov": 45,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              1.05,
              0.0,
              -0.35
            ],
            "rotationY": 2.89,
            "scale": 0.86,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 16
          }
        ]
      }
    },
    {
      "id": "ep6-10-siluet-membelakangi",
      "durationInFrames": 120,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          0.22,
          1.52,
          -0.95
        ],
        "camTo": [
          0.04,
          1.48,
          -1.95
        ],
        "lookFrom": [
          0.18,
          1.25,
          -5.05
        ],
        "lookTo": [
          0.2,
          1.28,
          -5.05
        ],
        "fov": 42,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": []
      }
    },
    {
      "id": "ep6-11-hp-berdering",
      "durationInFrames": 90,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.62,
          1.62,
          2.35
        ],
        "camTo": [
          -0.35,
          1.58,
          1.95
        ],
        "lookFrom": [
          0.15,
          1.22,
          -1.2
        ],
        "lookTo": [
          0.15,
          1.22,
          -1.2
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.48,
              0.0,
              -0.25
            ],
            "rotationY": -0.18,
            "scale": 0.88,
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 56,
              "mood": "shock"
            },
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "incomingCallHospital",
            "heldPhoneEndAtFrame": 999,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 40,
            "eyeLookY": -0.5,
            "headMotion": {
              "fromPitch": 0.0,
              "toPitch": 0.24,
              "fromYaw": 0.0,
              "toYaw": 0.08,
              "startFrame": 45,
              "endFrame": 84
            }
          }
        ]
      }
    },
    {
      "id": "ep6-12-lihat-layar-hp",
      "durationInFrames": 104,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          0.95,
          1.58,
          2.15
        ],
        "camTo": [
          0.65,
          1.54,
          1.72
        ],
        "lookFrom": [
          -0.15,
          1.2,
          -1.2
        ],
        "lookTo": [
          -0.1,
          1.18,
          -1.2
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.32,
              0.0,
              -0.25
            ],
            "rotationY": 0.22,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "incomingCallHospital",
            "heldPhoneEndAtFrame": 999,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 20,
            "eyeLookY": -0.55
          }
        ]
      }
    },
    {
      "id": "ep6-13-panggilan-ibu",
      "durationInFrames": 92,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "villageHorror",
        "camFrom": [
          0.18,
          4.92,
          1.36
        ],
        "camTo": [
          0.0,
          4.1,
          0.88
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.04
        ],
        "lookTo": [
          0.0,
          0.05,
          0.04
        ],
        "fov": 36,
        "camEasing": "inOutQuad",
        "phoneScreenMode": "incomingCallHospital",
        "phoneEndAtFrame": 76,
        "actors": []
      }
    },
    {
      "id": "ep6-14-angkat-telepon",
      "durationInFrames": 90,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          0.35,
          1.62,
          2.45
        ],
        "camTo": [
          0.18,
          1.6,
          2.1
        ],
        "lookFrom": [
          0.08,
          1.24,
          -1.5
        ],
        "lookTo": [
          0.05,
          1.24,
          -1.5
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "platesClinking": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.54,
              0.0,
              -0.15
            ],
            "rotationY": -0.14,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "holdPhoneEar",
            "heldPhoneScreen": "incomingCallHospital",
            "heldPhoneEndAtFrame": 0,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 16,
            "headMotion": {
              "fromYaw": 0.04,
              "toYaw": -0.1,
              "fromRoll": 0.0,
              "toRoll": 0.05,
              "startFrame": 12,
              "endFrame": 78
            }
          }
        ]
      }
    },
    {
      "id": "ep6-15-ibu-di-rs",
      "durationInFrames": 89,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.14,
          4.78,
          1.25
        ],
        "camTo": [
          0.0,
          3.92,
          0.82
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.04
        ],
        "lookTo": [
          0.0,
          0.05,
          0.06
        ],
        "fov": 36,
        "camEasing": "linear",
        "phoneScreenMode": "incomingCallHospital",
        "phoneEndAtFrame": 0,
        "actors": []
      }
    },
    {
      "id": "ep6-16-rumah-kosong-syok",
      "durationInFrames": 80,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          0.32,
          1.6,
          2.25
        ],
        "camTo": [
          0.16,
          1.58,
          1.85
        ],
        "lookFrom": [
          0.05,
          1.26,
          -1.4
        ],
        "lookTo": [
          0.02,
          1.26,
          -1.4
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "cookingBack",
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "platesClinking": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.54,
              0.0,
              -0.15
            ],
            "rotationY": -0.12,
            "scale": 0.88,
            "mood": "shock",
            "armPose": "holdPhoneEar",
            "heldPhoneScreen": "incomingCallHospital",
            "heldPhoneEndAtFrame": 0,
            "teary": true,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 90,
            "eyeLookX": -0.45
          }
        ]
      }
    },
    {
      "id": "ep6-17-high-beku",
      "durationInFrames": 80,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          2.05,
          2.95,
          2.85
        ],
        "camTo": [
          1.75,
          2.75,
          2.45
        ],
        "lookFrom": [
          -0.15,
          0.95,
          -1.5
        ],
        "lookTo": [
          -0.1,
          0.95,
          -1.8
        ],
        "fov": 46,
        "camEasing": "linear",
        "mimicStage": "none",
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "platesClinking": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.46,
              0.0,
              -0.15
            ],
            "rotationY": -0.22,
            "scale": 0.88,
            "mood": "shock",
            "armPose": "holdPhoneEar",
            "heldPhoneScreen": "incomingCallHospital",
            "heldPhoneEndAtFrame": 0,
            "teary": true,
            "showLegs": true,
            "blinkOffset": 95
          }
        ]
      }
    },
    {
      "id": "ep6-18-piring-berhenti-kosong",
      "durationInFrames": 100,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          1.15,
          1.05,
          -3.55
        ],
        "camTo": [
          0.75,
          1.02,
          -4.1
        ],
        "lookFrom": [
          -0.08,
          0.55,
          -5.75
        ],
        "lookTo": [
          -0.05,
          0.65,
          -5.75
        ],
        "fov": 42,
        "camEasing": "linear",
        "mimicStage": "none",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "platesClinking": false,
        "actors": []
      }
    },
    {
      "id": "ep6-19-ambang-pintu-dapur",
      "durationInFrames": 107,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.18,
          1.54,
          1.15
        ],
        "camTo": [
          -0.02,
          1.52,
          0.25
        ],
        "lookFrom": [
          0.25,
          1.48,
          -2.95
        ],
        "lookTo": [
          0.32,
          1.55,
          -2.95
        ],
        "fov": 42,
        "camEasing": "linear",
        "mimicStage": "doorwayPeeking",
        "mimicEyeGlow": 0.95,
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "platesClinking": false,
        "actors": []
      }
    },
    {
      "id": "ep6-20-lampu-berkedip",
      "durationInFrames": 84,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.65,
          1.58,
          2.25
        ],
        "camTo": [
          -0.42,
          1.56,
          1.88
        ],
        "lookFrom": [
          0.2,
          1.24,
          -0.5
        ],
        "lookTo": [
          0.2,
          1.26,
          -0.5
        ],
        "fov": 44,
        "camEasing": "linear",
        "mimicStage": "doorwayPeeking",
        "mimicEyeGlow": 0.95,
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "platesClinking": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.46,
              0.0,
              -0.1
            ],
            "rotationY": -0.18,
            "scale": 0.88,
            "mood": "shock",
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "incomingCallHospital",
            "heldPhoneEndAtFrame": 0,
            "teary": true,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 99,
            "eyeLookX": -0.55
          }
        ]
      }
    },
    {
      "id": "ep6-21-makin-dekat",
      "durationInFrames": 104,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          -0.28,
          1.52,
          1.35
        ],
        "camTo": [
          -0.14,
          1.54,
          0.72
        ],
        "lookFrom": [
          -0.36,
          1.52,
          -1.55
        ],
        "lookTo": [
          -0.4,
          1.56,
          -1.55
        ],
        "fov": 42,
        "camEasing": "linear",
        "mimicStage": "hallwayClose",
        "mimicEyeGlow": 1.0,
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "platesClinking": false,
        "actors": []
      }
    },
    {
      "id": "ep6-22-bisikan-dapur",
      "durationInFrames": 188,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungHouseHallway",
        "lighting": "villageHorror",
        "camFrom": [
          0.16,
          1.56,
          4.25
        ],
        "camTo": [
          0.06,
          1.58,
          3.65
        ],
        "lookFrom": [
          0.04,
          1.4,
          -1.0
        ],
        "lookTo": [
          0.02,
          1.42,
          -1.0
        ],
        "fov": 45,
        "camEasing": "linear",
        "mimicStage": "hallwayClose",
        "mimicEyeGlow": 1.0,
        "kitchenBulbOn": false,
        "lampFlicker": false,
        "platesClinking": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.54,
              0.0,
              0.15
            ],
            "rotationY": -0.1,
            "scale": 0.86,
            "mood": "shock",
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "incomingCallHospital",
            "heldPhoneEndAtFrame": 0,
            "teary": true,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 99,
            "eyeLookX": -0.65,
            "eyeLookY": 0.25,
            "headMotion": {
              "fromYaw": 0.0,
              "toYaw": -0.08,
              "fromPitch": 0.0,
              "toPitch": -0.03,
              "startFrame": 85,
              "endFrame": 175
            }
          }
        ]
      }
    }
  ],
  "words": [
    {
      "text": "PULANG",
      "startFrame": 3,
      "endFrame": 14,
      "highlight": false
    },
    {
      "text": "LEMBUR",
      "startFrame": 14,
      "endFrame": 25,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 25,
      "endFrame": 32,
      "highlight": false
    },
    {
      "text": "SEBELAS",
      "startFrame": 32,
      "endFrame": 41,
      "highlight": true
    },
    {
      "text": "MALAM",
      "startFrame": 41,
      "endFrame": 68,
      "highlight": false
    },
    {
      "text": "COWOK",
      "startFrame": 68,
      "endFrame": 77,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 77,
      "endFrame": 88,
      "highlight": false
    },
    {
      "text": "MASUK",
      "startFrame": 88,
      "endFrame": 95,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 95,
      "endFrame": 99,
      "highlight": false
    },
    {
      "text": "RUMAH",
      "startFrame": 99,
      "endFrame": 106,
      "highlight": false
    },
    {
      "text": "KAMPUNGNYA",
      "startFrame": 106,
      "endFrame": 127,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 127,
      "endFrame": 134,
      "highlight": false
    },
    {
      "text": "GELAP",
      "startFrame": 134,
      "endFrame": 147,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 147,
      "endFrame": 152,
      "highlight": false
    },
    {
      "text": "SEPI",
      "startFrame": 152,
      "endFrame": 181,
      "highlight": true
    },
    {
      "text": "RUANG",
      "startFrame": 181,
      "endFrame": 190,
      "highlight": false
    },
    {
      "text": "TAMUNYA",
      "startFrame": 190,
      "endFrame": 202,
      "highlight": false
    },
    {
      "text": "PADAM",
      "startFrame": 202,
      "endFrame": 230,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 230,
      "endFrame": 238,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 238,
      "endFrame": 245,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 245,
      "endFrame": 257,
      "highlight": false
    },
    {
      "text": "LAMPU",
      "startFrame": 257,
      "endFrame": 266,
      "highlight": false
    },
    {
      "text": "KUNING",
      "startFrame": 266,
      "endFrame": 274,
      "highlight": false
    },
    {
      "text": "REDUP",
      "startFrame": 274,
      "endFrame": 290,
      "highlight": false
    },
    {
      "text": "MENYALA",
      "startFrame": 290,
      "endFrame": 304,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 304,
      "endFrame": 313,
      "highlight": false
    },
    {
      "text": "ARAH",
      "startFrame": 313,
      "endFrame": 317,
      "highlight": false
    },
    {
      "text": "DAPUR",
      "startFrame": 317,
      "endFrame": 349,
      "highlight": true
    },
    {
      "text": "DARI",
      "startFrame": 349,
      "endFrame": 357,
      "highlight": false
    },
    {
      "text": "DALAM",
      "startFrame": 357,
      "endFrame": 365,
      "highlight": false
    },
    {
      "text": "SANA",
      "startFrame": 365,
      "endFrame": 389,
      "highlight": false
    },
    {
      "text": "TERDENGAR",
      "startFrame": 389,
      "endFrame": 401,
      "highlight": false
    },
    {
      "text": "SUARA",
      "startFrame": 401,
      "endFrame": 411,
      "highlight": false
    },
    {
      "text": "PIRING",
      "startFrame": 411,
      "endFrame": 422,
      "highlight": true
    },
    {
      "text": "BERADU",
      "startFrame": 422,
      "endFrame": 459,
      "highlight": false
    },
    {
      "text": "LALU",
      "startFrame": 459,
      "endFrame": 476,
      "highlight": false
    },
    {
      "text": "SUARA",
      "startFrame": 476,
      "endFrame": 485,
      "highlight": false
    },
    {
      "text": "LEMBUT",
      "startFrame": 485,
      "endFrame": 500,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 500,
      "endFrame": 511,
      "highlight": false
    },
    {
      "text": "MEMANGGIL",
      "startFrame": 511,
      "endFrame": 544,
      "highlight": true
    },
    {
      "text": "SUDAH",
      "startFrame": 544,
      "endFrame": 554,
      "highlight": false
    },
    {
      "text": "PULANG",
      "startFrame": 554,
      "endFrame": 567,
      "highlight": false
    },
    {
      "text": "NAK",
      "startFrame": 567,
      "endFrame": 578,
      "highlight": false
    },
    {
      "text": "AYO",
      "startFrame": 590,
      "endFrame": 618,
      "highlight": false
    },
    {
      "text": "MAKAN",
      "startFrame": 618,
      "endFrame": 624,
      "highlight": true
    },
    {
      "text": "DULU",
      "startFrame": 624,
      "endFrame": 632,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 632,
      "endFrame": 635,
      "highlight": false
    },
    {
      "text": "DAPUR",
      "startFrame": 635,
      "endFrame": 659,
      "highlight": true
    },
    {
      "text": "IBU",
      "startFrame": 659,
      "endFrame": 671,
      "highlight": false
    },
    {
      "text": "SUDAH",
      "startFrame": 671,
      "endFrame": 681,
      "highlight": false
    },
    {
      "text": "HANGATKAN",
      "startFrame": 681,
      "endFrame": 695,
      "highlight": false
    },
    {
      "text": "LAUKNYA",
      "startFrame": 695,
      "endFrame": 722,
      "highlight": false
    },
    {
      "text": "KARENA",
      "startFrame": 733,
      "endFrame": 745,
      "highlight": false
    },
    {
      "text": "CAPEK",
      "startFrame": 745,
      "endFrame": 759,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 759,
      "endFrame": 764,
      "highlight": false
    },
    {
      "text": "LAPAR",
      "startFrame": 764,
      "endFrame": 799,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 799,
      "endFrame": 807,
      "highlight": false
    },
    {
      "text": "LANGSUNG",
      "startFrame": 807,
      "endFrame": 817,
      "highlight": false
    },
    {
      "text": "MELANGKAH",
      "startFrame": 817,
      "endFrame": 831,
      "highlight": false
    },
    {
      "text": "PELAN",
      "startFrame": 831,
      "endFrame": 842,
      "highlight": false
    },
    {
      "text": "MELEWATI",
      "startFrame": 842,
      "endFrame": 859,
      "highlight": false
    },
    {
      "text": "LORONG",
      "startFrame": 859,
      "endFrame": 867,
      "highlight": true
    },
    {
      "text": "GELAP",
      "startFrame": 867,
      "endFrame": 880,
      "highlight": false
    },
    {
      "text": "MENUJU",
      "startFrame": 880,
      "endFrame": 889,
      "highlight": false
    },
    {
      "text": "DAPUR",
      "startFrame": 889,
      "endFrame": 903,
      "highlight": false
    },
    {
      "text": "SILUET",
      "startFrame": 920,
      "endFrame": 934,
      "highlight": true
    },
    {
      "text": "IBUNYA",
      "startFrame": 934,
      "endFrame": 949,
      "highlight": false
    },
    {
      "text": "TERLIHAT",
      "startFrame": 949,
      "endFrame": 962,
      "highlight": false
    },
    {
      "text": "SAMAR",
      "startFrame": 962,
      "endFrame": 977,
      "highlight": false
    },
    {
      "text": "BERDIRI",
      "startFrame": 977,
      "endFrame": 993,
      "highlight": false
    },
    {
      "text": "MEMBELAKANGI",
      "startFrame": 993,
      "endFrame": 1012,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 1012,
      "endFrame": 1040,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 1040,
      "endFrame": 1053,
      "highlight": false
    },
    {
      "text": "BARU",
      "startFrame": 1053,
      "endFrame": 1059,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 1059,
      "endFrame": 1066,
      "highlight": false
    },
    {
      "text": "LANGKAH",
      "startFrame": 1066,
      "endFrame": 1106,
      "highlight": false
    },
    {
      "text": "HP",
      "startFrame": 1106,
      "endFrame": 1117,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1117,
      "endFrame": 1120,
      "highlight": false
    },
    {
      "text": "SAKUNYA",
      "startFrame": 1120,
      "endFrame": 1138,
      "highlight": false
    },
    {
      "text": "TIBA-TIBA",
      "startFrame": 1138,
      "endFrame": 1155,
      "highlight": false
    },
    {
      "text": "BERDERING",
      "startFrame": 1155,
      "endFrame": 1172,
      "highlight": true
    },
    {
      "text": "KENCANG",
      "startFrame": 1172,
      "endFrame": 1198,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1198,
      "endFrame": 1207,
      "highlight": false
    },
    {
      "text": "LAYAR",
      "startFrame": 1207,
      "endFrame": 1217,
      "highlight": false
    },
    {
      "text": "TERTERA",
      "startFrame": 1217,
      "endFrame": 1231,
      "highlight": false
    },
    {
      "text": "JELAS",
      "startFrame": 1231,
      "endFrame": 1257,
      "highlight": false
    },
    {
      "text": "PANGGILAN",
      "startFrame": 1257,
      "endFrame": 1274,
      "highlight": false
    },
    {
      "text": "MASUK",
      "startFrame": 1274,
      "endFrame": 1282,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 1282,
      "endFrame": 1289,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 1289,
      "endFrame": 1306,
      "highlight": true
    },
    {
      "text": "HALO",
      "startFrame": 1320,
      "endFrame": 1335,
      "highlight": false
    },
    {
      "text": "NAK",
      "startFrame": 1335,
      "endFrame": 1363,
      "highlight": false
    },
    {
      "text": "KAMU",
      "startFrame": 1363,
      "endFrame": 1370,
      "highlight": false
    },
    {
      "text": "SUDAH",
      "startFrame": 1370,
      "endFrame": 1378,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 1378,
      "endFrame": 1385,
      "highlight": false
    },
    {
      "text": "RUMAH",
      "startFrame": 1385,
      "endFrame": 1402,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 1414,
      "endFrame": 1423,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 1423,
      "endFrame": 1430,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1430,
      "endFrame": 1433,
      "highlight": false
    },
    {
      "text": "RUMAH",
      "startFrame": 1433,
      "endFrame": 1440,
      "highlight": true
    },
    {
      "text": "SAKIT",
      "startFrame": 1440,
      "endFrame": 1455,
      "highlight": false
    },
    {
      "text": "NUNGGUIN",
      "startFrame": 1455,
      "endFrame": 1465,
      "highlight": false
    },
    {
      "text": "BAPAK",
      "startFrame": 1465,
      "endFrame": 1483,
      "highlight": false
    },
    {
      "text": "RUMAH",
      "startFrame": 1498,
      "endFrame": 1508,
      "highlight": false
    },
    {
      "text": "KOSONG",
      "startFrame": 1508,
      "endFrame": 1535,
      "highlight": true
    },
    {
      "text": "NGGAK",
      "startFrame": 1535,
      "endFrame": 1539,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 1539,
      "endFrame": 1545,
      "highlight": false
    },
    {
      "text": "SIAPA-SIAPA",
      "startFrame": 1545,
      "endFrame": 1572,
      "highlight": true
    },
    {
      "text": "KUNCI",
      "startFrame": 1587,
      "endFrame": 1596,
      "highlight": false
    },
    {
      "text": "PINTUNYA",
      "startFrame": 1596,
      "endFrame": 1608,
      "highlight": false
    },
    {
      "text": "BAIK-BAIK",
      "startFrame": 1608,
      "endFrame": 1625,
      "highlight": false
    },
    {
      "text": "YA",
      "startFrame": 1625,
      "endFrame": 1642,
      "highlight": false
    },
    {
      "text": "KAKINYA",
      "startFrame": 1660,
      "endFrame": 1680,
      "highlight": false
    },
    {
      "text": "LANGSUNG",
      "startFrame": 1680,
      "endFrame": 1688,
      "highlight": false
    },
    {
      "text": "MEMBEKU",
      "startFrame": 1688,
      "endFrame": 1707,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 1707,
      "endFrame": 1711,
      "highlight": false
    },
    {
      "text": "TENGAH",
      "startFrame": 1711,
      "endFrame": 1718,
      "highlight": false
    },
    {
      "text": "LORONG",
      "startFrame": 1718,
      "endFrame": 1747,
      "highlight": false
    },
    {
      "text": "SEKETIKA",
      "startFrame": 1747,
      "endFrame": 1785,
      "highlight": false
    },
    {
      "text": "SUARA",
      "startFrame": 1785,
      "endFrame": 1795,
      "highlight": false
    },
    {
      "text": "PIRING",
      "startFrame": 1795,
      "endFrame": 1806,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1806,
      "endFrame": 1810,
      "highlight": false
    },
    {
      "text": "DAPUR",
      "startFrame": 1810,
      "endFrame": 1824,
      "highlight": false
    },
    {
      "text": "BERHENTI",
      "startFrame": 1824,
      "endFrame": 1847,
      "highlight": true
    },
    {
      "text": "TOTAL",
      "startFrame": 1847,
      "endFrame": 1855,
      "highlight": false
    },
    {
      "text": "LAMPU",
      "startFrame": 1872,
      "endFrame": 1881,
      "highlight": false
    },
    {
      "text": "DAPUR",
      "startFrame": 1881,
      "endFrame": 1896,
      "highlight": false
    },
    {
      "text": "BERKEDIP",
      "startFrame": 1896,
      "endFrame": 1915,
      "highlight": true
    },
    {
      "text": "PELAN",
      "startFrame": 1915,
      "endFrame": 1944,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 1944,
      "endFrame": 1953,
      "highlight": false
    },
    {
      "text": "BALIK",
      "startFrame": 1953,
      "endFrame": 1960,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 1960,
      "endFrame": 1969,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1969,
      "endFrame": 1972,
      "highlight": false
    },
    {
      "text": "GELAP",
      "startFrame": 1972,
      "endFrame": 1986,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 1986,
      "endFrame": 2008,
      "highlight": false
    },
    {
      "text": "SUARA",
      "startFrame": 2008,
      "endFrame": 2023,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 2023,
      "endFrame": 2030,
      "highlight": false
    },
    {
      "text": "PERSIS",
      "startFrame": 2030,
      "endFrame": 2045,
      "highlight": true
    },
    {
      "text": "SUARA",
      "startFrame": 2045,
      "endFrame": 2054,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 2054,
      "endFrame": 2073,
      "highlight": false
    },
    {
      "text": "BERBISIK",
      "startFrame": 2073,
      "endFrame": 2097,
      "highlight": false
    },
    {
      "text": "JAUH",
      "startFrame": 2097,
      "endFrame": 2108,
      "highlight": false
    },
    {
      "text": "LEBIH",
      "startFrame": 2108,
      "endFrame": 2116,
      "highlight": false
    },
    {
      "text": "DEKAT",
      "startFrame": 2116,
      "endFrame": 2133,
      "highlight": true
    },
    {
      "text": "LOH",
      "startFrame": 2150,
      "endFrame": 2162,
      "highlight": false
    },
    {
      "text": "NAK",
      "startFrame": 2162,
      "endFrame": 2184,
      "highlight": false
    },
    {
      "text": "KOK",
      "startFrame": 2184,
      "endFrame": 2188,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 2188,
      "endFrame": 2194,
      "highlight": false
    },
    {
      "text": "JADI",
      "startFrame": 2194,
      "endFrame": 2200,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 2200,
      "endFrame": 2203,
      "highlight": false
    },
    {
      "text": "DAPUR",
      "startFrame": 2203,
      "endFrame": 2227,
      "highlight": true
    }
  ],
  "sfxCues": [
    {
      "id": "ep6-crickets",
      "src": "assets/suara-ibu-dapur/sfx/house_night_crickets.mp3",
      "startFrame": 0,
      "durationInFrames": 1500,
      "volume": 0.45
    },
    {
      "id": "ep6-plates-1",
      "src": "assets/suara-ibu-dapur/sfx/plate_clink.mp3",
      "startFrame": 352,
      "durationInFrames": 150,
      "volume": 0.65
    },
    {
      "id": "ep6-plates-2",
      "src": "assets/suara-ibu-dapur/sfx/plate_clink.mp3",
      "startFrame": 646,
      "durationInFrames": 140,
      "volume": 0.48
    },
    {
      "id": "ep6-footsteps",
      "src": "assets/suara-ibu-dapur/sfx/footsteps_tile.mp3",
      "startFrame": 768,
      "durationInFrames": 96,
      "volume": 0.68
    },
    {
      "id": "ep6-phone-ring",
      "src": "assets/suara-ibu-dapur/sfx/phone_ring_loud.mp3",
      "startFrame": 1102,
      "durationInFrames": 76,
      "volume": 0.72
    },
    {
      "id": "ep6-bulb-flicker",
      "src": "assets/suara-ibu-dapur/sfx/bulb_flicker_buzz.mp3",
      "startFrame": 1862,
      "durationInFrames": 60,
      "volume": 0.65
    },
    {
      "id": "ep6-door-creak",
      "src": "assets/suara-ibu-dapur/sfx/door_creak_slow.mp3",
      "startFrame": 2032,
      "durationInFrames": 66,
      "volume": 0.72
    }
  ]
};
