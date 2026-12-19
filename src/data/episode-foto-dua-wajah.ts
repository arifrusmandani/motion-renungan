import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 5 Final: "SELALU ADA SATU ORANG LAGI — PADAHAL TINGGAL SENDIRI" (75.7s @ 30fps, 21 Shot Wide-Depth Tech-Horror).
 * - Framing anti-monoton & anti-full-close-up: Wide room, High-Corner CCTV, Low Doorway, Selfie POV HUD,
 *   Swipe Galeri 3D, dan Climax Split-Frame 2 Wajah Terdeteksi di mana kamar kos lengkap + bayangan 3D
 *   di latar belakang selalu terlihat jelas.
 */
export const EPISODE_FOTO_DUA_WAJAH: EpisodeConfig = {
  "id": "FotoDuaWajah",
  "title": {
    "line1": "FOTO DUA WAJAH",
    "line2": "PADAHAL SENDIRIAN"
  },
  "voSrc": "assets/foto-dua-wajah/vo.mp3",
  "bgmSrc": "assets/foto-dua-wajah/bgm.mp3",
  "bgmVolume": 0.42,
  "bgmSilenceRange": [
    1585,
    2272
  ],
  "blackHoldFrames": 20,
  "shots": [
    {
      "id": "ep5-01-wide-kos",
      "durationInFrames": 118,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          0.35,
          1.75,
          6.25
        ],
        "camTo": [
          0.1,
          1.62,
          5.55
        ],
        "lookFrom": [
          0.0,
          1.05,
          -1.2
        ],
        "lookTo": [
          0.0,
          1.05,
          -1.2
        ],
        "fov": 45,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "23:48",
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.52,
              0.0,
              0.05
            ],
            "rotationY": -0.22,
            "scale": 0.9,
            "mood": "warm",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "galleryWeek1",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 14,
            "headMotion": {
              "fromYaw": -0.1,
              "toYaw": 0.12,
              "fromPitch": 0.12,
              "toPitch": 0.04,
              "startFrame": 12,
              "endFrame": 100
            }
          }
        ]
      }
    },
    {
      "id": "ep5-02-high-cctv",
      "durationInFrames": 88,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          2.25,
          3.15,
          4.55
        ],
        "camTo": [
          1.85,
          2.95,
          3.95
        ],
        "lookFrom": [
          -0.35,
          0.72,
          -0.85
        ],
        "lookTo": [
          -0.25,
          0.78,
          -0.75
        ],
        "fov": 46,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "23:48",
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.45,
              0.0,
              0.05
            ],
            "rotationY": -0.18,
            "scale": 0.9,
            "mood": "warm",
            "armPose": "holdSelfie",
            "heldPhoneScreen": "off",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 22,
            "headMotion": {
              "fromYaw": 0.05,
              "toYaw": -0.06,
              "fromPitch": -0.04,
              "toPitch": 0.02,
              "startFrame": 10,
              "endFrame": 76
            }
          }
        ]
      }
    },
    {
      "id": "ep5-03-selfie-pov",
      "durationInFrames": 116,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "cameraHud": {
        "mode": "selfieFlash",
        "triggerAtFrame": 64,
        "face1Box": [
          45,
          31,
          34,
          24
        ],
        "timeLabel": "23:48"
      },
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          0.45,
          1.56,
          3.85
        ],
        "camTo": [
          0.35,
          1.56,
          3.55
        ],
        "lookFrom": [
          0.12,
          1.32,
          -1.5
        ],
        "lookTo": [
          0.08,
          1.32,
          -1.5
        ],
        "fov": 45,
        "camEasing": "linear",
        "showTable": false,
        "entityStage": "none",
        "clockText": "23:48",
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.55,
              0.0,
              0.0
            ],
            "rotationY": -0.14,
            "scale": 0.88,
            "mood": "warm",
            "armPose": "holdSelfie",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 18,
            "headMotion": {
              "fromRoll": -0.04,
              "toRoll": 0.06,
              "fromYaw": -0.04,
              "toYaw": 0.04,
              "startFrame": 12,
              "endFrame": 96
            }
          }
        ]
      }
    },
    {
      "id": "ep5-04-pintu-terkunci",
      "durationInFrames": 90,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          -0.95,
          1.25,
          2.55
        ],
        "camTo": [
          -0.45,
          1.18,
          1.15
        ],
        "lookFrom": [
          1.35,
          1.05,
          -3.35
        ],
        "lookTo": [
          1.45,
          1.02,
          -3.35
        ],
        "fov": 42,
        "camEasing": "inOutQuad",
        "showTable": true,
        "entityStage": "none",
        "clockText": "23:49",
        "lampFlicker": false,
        "actors": []
      }
    },
    {
      "id": "ep5-05-tinggal-sendirian",
      "durationInFrames": 62,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          -1.25,
          1.85,
          5.75
        ],
        "camTo": [
          -0.95,
          1.75,
          5.15
        ],
        "lookFrom": [
          0.15,
          1.05,
          -0.8
        ],
        "lookTo": [
          0.15,
          1.05,
          -0.8
        ],
        "fov": 44,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "23:50",
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.42,
              0.0,
              0.05
            ],
            "rotationY": -0.18,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "restTable",
            "showLegs": true,
            "blinkOffset": 30
          }
        ]
      }
    },
    {
      "id": "ep5-06-jam-satu-malam",
      "durationInFrames": 113,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          0.65,
          1.75,
          5.65
        ],
        "camTo": [
          0.25,
          1.62,
          4.95
        ],
        "lookFrom": [
          -0.1,
          1.25,
          -1.6
        ],
        "lookTo": [
          -0.1,
          1.22,
          -1.6
        ],
        "fov": 44,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "01:04",
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.55,
              0.0,
              0.1
            ],
            "rotationY": -0.32,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "galleryWeek1",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 16,
            "eyeLookY": -0.45,
            "headMotion": {
              "fromPitch": 0.14,
              "toPitch": 0.24,
              "fromYaw": -0.04,
              "toYaw": 0.04,
              "startFrame": 12,
              "endFrame": 88
            }
          }
        ]
      }
    },
    {
      "id": "ep5-07-buka-galeri",
      "durationInFrames": 98,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          1.85,
          1.78,
          3.65
        ],
        "camTo": [
          1.45,
          1.68,
          3.15
        ],
        "lookFrom": [
          -0.35,
          1.15,
          -1.0
        ],
        "lookTo": [
          -0.45,
          1.12,
          -1.2
        ],
        "fov": 44,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "01:04",
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.55,
              0.0,
              0.1
            ],
            "rotationY": -0.45,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "galleryWeek1",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 28,
            "eyeLookY": -0.5
          }
        ]
      }
    },
    {
      "id": "ep5-08-galeri-minggu1",
      "durationInFrames": 114,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "techHorror",
        "camFrom": [
          0.2,
          4.95,
          1.38
        ],
        "camTo": [
          0.02,
          4.18,
          0.92
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.02
        ],
        "lookTo": [
          0.0,
          0.05,
          0.0
        ],
        "fov": 36,
        "camEasing": "inOutQuad",
        "phoneScreenMode": "galleryWeek1",
        "actors": []
      }
    },
    {
      "id": "ep5-09-bayangan-pintu",
      "durationInFrames": 89,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          -0.55,
          1.52,
          4.45
        ],
        "camTo": [
          -0.15,
          1.42,
          3.25
        ],
        "lookFrom": [
          1.45,
          1.12,
          -2.85
        ],
        "lookTo": [
          1.85,
          1.25,
          -2.75
        ],
        "fov": 42,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "doorCorner",
        "entityEyeGlow": 0.45,
        "clockText": "23:48",
        "lampFlicker": true,
        "actors": []
      }
    },
    {
      "id": "ep5-10-pikirnya-baju",
      "durationInFrames": 88,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          -0.45,
          1.68,
          4.85
        ],
        "camTo": [
          -0.25,
          1.62,
          4.35
        ],
        "lookFrom": [
          0.25,
          1.18,
          -0.5
        ],
        "lookTo": [
          0.25,
          1.2,
          -0.5
        ],
        "fov": 44,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "01:04",
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.48,
              0.0,
              0.05
            ],
            "rotationY": -0.22,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "galleryWeek1",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 14,
            "headMotion": {
              "fromYaw": -0.1,
              "toYaw": 0.14,
              "fromRoll": -0.05,
              "toRoll": 0.06,
              "startFrame": 12,
              "endFrame": 76
            }
          }
        ]
      }
    },
    {
      "id": "ep5-11-galeri-minggu2",
      "durationInFrames": 102,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "techHorror",
        "camFrom": [
          -0.18,
          4.88,
          1.32
        ],
        "camTo": [
          0.0,
          4.15,
          0.9
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.02
        ],
        "lookTo": [
          0.0,
          0.05,
          0.0
        ],
        "fov": 36,
        "camEasing": "linear",
        "phoneScreenMode": "galleryWeek2",
        "actors": []
      }
    },
    {
      "id": "ep5-12-bayangan-lemari",
      "durationInFrames": 70,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          1.55,
          1.62,
          3.85
        ],
        "camTo": [
          1.15,
          1.54,
          2.95
        ],
        "lookFrom": [
          -1.45,
          1.15,
          -2.5
        ],
        "lookTo": [
          -1.25,
          1.25,
          -2.35
        ],
        "fov": 42,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "wardrobe",
        "entityEyeGlow": 0.65,
        "clockText": "00:12",
        "lampFlicker": true,
        "actors": []
      }
    },
    {
      "id": "ep5-13-galeri-minggu3",
      "durationInFrames": 102,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "techHorror",
        "camFrom": [
          0.16,
          4.78,
          1.26
        ],
        "camTo": [
          0.0,
          3.98,
          0.84
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.02
        ],
        "lookTo": [
          0.0,
          0.05,
          0.04
        ],
        "fov": 35,
        "camEasing": "linear",
        "phoneScreenMode": "galleryWeek3",
        "actors": []
      }
    },
    {
      "id": "ep5-14-bayangan-kasur",
      "durationInFrames": 134,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          2.15,
          3.05,
          4.45
        ],
        "camTo": [
          1.75,
          2.75,
          3.65
        ],
        "lookFrom": [
          -0.45,
          0.85,
          -0.55
        ],
        "lookTo": [
          -0.65,
          0.92,
          -0.55
        ],
        "fov": 45,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "bedEdge",
        "entityEyeGlow": 0.85,
        "clockText": "00:34",
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.58,
              0.0,
              0.15
            ],
            "rotationY": -0.25,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "galleryWeek3",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 40
          }
        ]
      }
    },
    {
      "id": "ep5-15-jantung-kencang",
      "durationInFrames": 110,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          -0.35,
          1.65,
          4.75
        ],
        "camTo": [
          -0.08,
          1.58,
          4.15
        ],
        "lookFrom": [
          0.15,
          1.22,
          -0.6
        ],
        "lookTo": [
          0.15,
          1.24,
          -0.6
        ],
        "fov": 44,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "01:04",
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.46,
              0.0,
              0.05
            ],
            "rotationY": -0.18,
            "scale": 0.88,
            "mood": "sad",
            "moodAfter": {
              "atLocalFrame": 52,
              "mood": "shock"
            },
            "armPose": "scrollPhone",
            "heldPhoneScreen": "galleryTonightEmpty",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 55,
            "eyeLookY": -0.45,
            "headMotion": {
              "fromPitch": 0.18,
              "toPitch": 0.06,
              "fromYaw": 0.0,
              "toYaw": -0.12,
              "startFrame": 12,
              "endFrame": 95
            }
          }
        ]
      }
    },
    {
      "id": "ep5-16-galeri-barusan-kosong",
      "durationInFrames": 124,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.14,
          4.82,
          1.26
        ],
        "camTo": [
          0.0,
          3.92,
          0.82
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.02
        ],
        "lookTo": [
          0.0,
          0.05,
          0.02
        ],
        "fov": 36,
        "camEasing": "inOutQuad",
        "phoneScreenMode": "galleryTonightEmpty",
        "actors": []
      }
    },
    {
      "id": "ep5-17-pintu-kosong",
      "durationInFrames": 108,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          -0.45,
          1.48,
          4.15
        ],
        "camTo": [
          -0.1,
          1.42,
          3.15
        ],
        "lookFrom": [
          1.55,
          1.1,
          -3.15
        ],
        "lookTo": [
          1.85,
          1.15,
          -3.15
        ],
        "fov": 42,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "01:04",
        "lampFlicker": false,
        "actors": []
      }
    },
    {
      "id": "ep5-18-kamar-kosong",
      "durationInFrames": 146,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          2.15,
          2.85,
          4.55
        ],
        "camTo": [
          1.55,
          2.55,
          4.05
        ],
        "lookFrom": [
          -0.85,
          0.95,
          -1.35
        ],
        "lookTo": [
          -0.45,
          0.95,
          -0.85
        ],
        "fov": 46,
        "camEasing": "linear",
        "showTable": true,
        "entityStage": "none",
        "clockText": "01:04",
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.55,
              0.0,
              0.15
            ],
            "rotationY": -0.45,
            "scale": 0.88,
            "mood": "shock",
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "galleryTonightEmpty",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 70,
            "eyeLookX": -0.55,
            "headMotion": {
              "fromYaw": -0.35,
              "toYaw": 0.35,
              "fromPitch": 0.02,
              "toPitch": -0.02,
              "startFrame": 10,
              "endFrame": 125
            }
          }
        ]
      }
    },
    {
      "id": "ep5-19-kamera-menyala",
      "durationInFrames": 122,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "cameraHud": {
        "mode": "detectTwoFaces",
        "triggerAtFrame": 999,
        "face1Box": [
          45,
          31,
          44,
          26
        ],
        "timeLabel": "01:04"
      },
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          0.22,
          1.56,
          4.45
        ],
        "camTo": [
          0.14,
          1.56,
          4.18
        ],
        "lookFrom": [
          0.06,
          1.4,
          -1.0
        ],
        "lookTo": [
          0.04,
          1.4,
          -1.0
        ],
        "fov": 45,
        "camEasing": "linear",
        "showTable": false,
        "entityStage": "behindShoulder",
        "entityEyeGlow": 0.65,
        "clockText": "01:04",
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.46,
              0.0,
              0.0
            ],
            "rotationY": -0.1,
            "scale": 0.86,
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 72,
              "mood": "shock"
            },
            "armPose": "holdSelfie",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 80,
            "headMotion": {
              "fromPitch": 0.08,
              "toPitch": 0.0,
              "fromYaw": 0.05,
              "toYaw": 0.0,
              "startFrame": 12,
              "endFrame": 95
            }
          }
        ]
      }
    },
    {
      "id": "ep5-20-deteksi-dua-wajah",
      "durationInFrames": 150,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "cameraHud": {
        "mode": "detectTwoFaces",
        "triggerAtFrame": 42,
        "face1Box": [
          45,
          31,
          46,
          27
        ],
        "face2Box": [
          4,
          24,
          39,
          24
        ],
        "timeLabel": "01:04"
      },
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          0.14,
          1.56,
          4.18
        ],
        "camTo": [
          0.06,
          1.56,
          3.88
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
        "showTable": false,
        "entityStage": "behindShoulder",
        "entityEyeGlow": 1.0,
        "clockText": "01:04",
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.46,
              0.0,
              0.0
            ],
            "rotationY": -0.08,
            "scale": 0.86,
            "mood": "shock",
            "armPose": "holdSelfie",
            "teary": true,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 99,
            "eyeLookX": -0.5,
            "eyeLookY": 0.25,
            "headMotion": {
              "fromYaw": 0.0,
              "toYaw": -0.06,
              "fromPitch": 0.0,
              "toPitch": -0.03,
              "startFrame": 45,
              "endFrame": 140
            }
          }
        ]
      }
    },
    {
      "id": "ep5-21-bisikan-belakangmu",
      "durationInFrames": 134,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "cameraHud": {
        "mode": "detectTwoFaces",
        "triggerAtFrame": 0,
        "face1Box": [
          45,
          30,
          48,
          28
        ],
        "face2Box": [
          3,
          23,
          41,
          25
        ],
        "timeLabel": "01:04"
      },
      "scene3d": {
        "set": "horrorKosBedroom",
        "lighting": "techHorror",
        "camFrom": [
          0.06,
          1.56,
          3.88
        ],
        "camTo": [
          0.02,
          1.58,
          3.62
        ],
        "lookFrom": [
          0.02,
          1.42,
          -1.0
        ],
        "lookTo": [
          0.0,
          1.44,
          -1.0
        ],
        "fov": 44,
        "camEasing": "linear",
        "showTable": false,
        "entityStage": "behindShoulder",
        "entityEyeGlow": 1.0,
        "clockText": "01:04",
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.46,
              0.0,
              0.0
            ],
            "rotationY": -0.08,
            "scale": 0.86,
            "mood": "shock",
            "armPose": "holdSelfie",
            "teary": true,
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 99,
            "eyeLookX": -0.65,
            "eyeLookY": 0.3
          }
        ]
      }
    }
  ],
  "words": [
    {
      "text": "BIAR",
      "startFrame": 3,
      "endFrame": 13,
      "highlight": false
    },
    {
      "text": "ORANG",
      "startFrame": 13,
      "endFrame": 21,
      "highlight": false
    },
    {
      "text": "TUA",
      "startFrame": 21,
      "endFrame": 28,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 28,
      "endFrame": 31,
      "highlight": false
    },
    {
      "text": "KAMPUNG",
      "startFrame": 31,
      "endFrame": 41,
      "highlight": false
    },
    {
      "text": "TENANG",
      "startFrame": 41,
      "endFrame": 73,
      "highlight": true
    },
    {
      "text": "MAHASISWA",
      "startFrame": 73,
      "endFrame": 91,
      "highlight": false
    },
    {
      "text": "RANTAU",
      "startFrame": 91,
      "endFrame": 99,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 99,
      "endFrame": 113,
      "highlight": false
    },
    {
      "text": "PUNYA",
      "startFrame": 113,
      "endFrame": 123,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 123,
      "endFrame": 135,
      "highlight": false
    },
    {
      "text": "KEBIASAAN",
      "startFrame": 135,
      "endFrame": 151,
      "highlight": false
    },
    {
      "text": "TIAP",
      "startFrame": 151,
      "endFrame": 159,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 159,
      "endFrame": 185,
      "highlight": false
    },
    {
      "text": "SEBELUM",
      "startFrame": 185,
      "endFrame": 200,
      "highlight": false
    },
    {
      "text": "TIDUR",
      "startFrame": 200,
      "endFrame": 224,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 224,
      "endFrame": 229,
      "highlight": false
    },
    {
      "text": "SELALU",
      "startFrame": 229,
      "endFrame": 238,
      "highlight": false
    },
    {
      "text": "FOTO",
      "startFrame": 238,
      "endFrame": 248,
      "highlight": false
    },
    {
      "text": "SELFIE",
      "startFrame": 248,
      "endFrame": 261,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 261,
      "endFrame": 265,
      "highlight": false
    },
    {
      "text": "KAMAR",
      "startFrame": 265,
      "endFrame": 274,
      "highlight": false
    },
    {
      "text": "KOS",
      "startFrame": 274,
      "endFrame": 284,
      "highlight": false
    },
    {
      "text": "BUAT",
      "startFrame": 284,
      "endFrame": 289,
      "highlight": false
    },
    {
      "text": "KIRIM",
      "startFrame": 289,
      "endFrame": 296,
      "highlight": false
    },
    {
      "text": "KABAR",
      "startFrame": 296,
      "endFrame": 310,
      "highlight": false
    },
    {
      "text": "KAMARNYA",
      "startFrame": 327,
      "endFrame": 341,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 341,
      "endFrame": 349,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 349,
      "endFrame": 358,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 358,
      "endFrame": 385,
      "highlight": false
    },
    {
      "text": "TERKUNCI",
      "startFrame": 385,
      "endFrame": 399,
      "highlight": true
    },
    {
      "text": "RAPAT",
      "startFrame": 399,
      "endFrame": 411,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 423,
      "endFrame": 428,
      "highlight": false
    },
    {
      "text": "TINGGAL",
      "startFrame": 428,
      "endFrame": 435,
      "highlight": false
    },
    {
      "text": "SENDIRIAN",
      "startFrame": 435,
      "endFrame": 469,
      "highlight": true
    },
    {
      "text": "SAMPAI",
      "startFrame": 469,
      "endFrame": 484,
      "highlight": false
    },
    {
      "text": "SUATU",
      "startFrame": 484,
      "endFrame": 494,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 494,
      "endFrame": 505,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 505,
      "endFrame": 513,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 513,
      "endFrame": 522,
      "highlight": false
    },
    {
      "text": "DINI",
      "startFrame": 522,
      "endFrame": 535,
      "highlight": true
    },
    {
      "text": "HARI",
      "startFrame": 535,
      "endFrame": 556,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 556,
      "endFrame": 563,
      "highlight": false
    },
    {
      "text": "ISENG",
      "startFrame": 563,
      "endFrame": 576,
      "highlight": false
    },
    {
      "text": "BUKA",
      "startFrame": 576,
      "endFrame": 585,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 585,
      "endFrame": 593,
      "highlight": false
    },
    {
      "text": "GALERI",
      "startFrame": 593,
      "endFrame": 603,
      "highlight": true
    },
    {
      "text": "FOTONYA",
      "startFrame": 603,
      "endFrame": 621,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 621,
      "endFrame": 628,
      "highlight": false
    },
    {
      "text": "AWAL",
      "startFrame": 628,
      "endFrame": 635,
      "highlight": false
    },
    {
      "text": "BULAN",
      "startFrame": 635,
      "endFrame": 650,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 666,
      "endFrame": 671,
      "highlight": false
    },
    {
      "text": "FOTO",
      "startFrame": 671,
      "endFrame": 678,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 678,
      "endFrame": 685,
      "highlight": false
    },
    {
      "text": "PERTAMA",
      "startFrame": 685,
      "endFrame": 724,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 724,
      "endFrame": 735,
      "highlight": false
    },
    {
      "text": "SILUET",
      "startFrame": 735,
      "endFrame": 745,
      "highlight": true
    },
    {
      "text": "HITAM",
      "startFrame": 745,
      "endFrame": 755,
      "highlight": false
    },
    {
      "text": "SAMAR",
      "startFrame": 755,
      "endFrame": 784,
      "highlight": false
    },
    {
      "text": "BERDIRI",
      "startFrame": 784,
      "endFrame": 801,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 801,
      "endFrame": 804,
      "highlight": false
    },
    {
      "text": "SUDUT",
      "startFrame": 804,
      "endFrame": 813,
      "highlight": false
    },
    {
      "text": "GELAP",
      "startFrame": 813,
      "endFrame": 824,
      "highlight": true
    },
    {
      "text": "BELAKANG",
      "startFrame": 824,
      "endFrame": 834,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 834,
      "endFrame": 846,
      "highlight": false
    },
    {
      "text": "PIKIRNYA",
      "startFrame": 863,
      "endFrame": 880,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 880,
      "endFrame": 890,
      "highlight": false
    },
    {
      "text": "BAYANGAN",
      "startFrame": 890,
      "endFrame": 901,
      "highlight": false
    },
    {
      "text": "BAJU",
      "startFrame": 901,
      "endFrame": 910,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 910,
      "endFrame": 914,
      "highlight": false
    },
    {
      "text": "DIGANTUNG",
      "startFrame": 914,
      "endFrame": 950,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 950,
      "endFrame": 961,
      "highlight": false
    },
    {
      "text": "PAS",
      "startFrame": 961,
      "endFrame": 967,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 967,
      "endFrame": 972,
      "highlight": false
    },
    {
      "text": "GESER",
      "startFrame": 972,
      "endFrame": 984,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 984,
      "endFrame": 991,
      "highlight": false
    },
    {
      "text": "FOTO",
      "startFrame": 991,
      "endFrame": 998,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 998,
      "endFrame": 1006,
      "highlight": false
    },
    {
      "text": "KEDUA",
      "startFrame": 1006,
      "endFrame": 1039,
      "highlight": false
    },
    {
      "text": "BAYANGAN",
      "startFrame": 1039,
      "endFrame": 1056,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 1056,
      "endFrame": 1063,
      "highlight": false
    },
    {
      "text": "PINDAH",
      "startFrame": 1063,
      "endFrame": 1079,
      "highlight": true
    },
    {
      "text": "KE",
      "startFrame": 1079,
      "endFrame": 1082,
      "highlight": false
    },
    {
      "text": "SAMPING",
      "startFrame": 1082,
      "endFrame": 1092,
      "highlight": false
    },
    {
      "text": "LEMARI",
      "startFrame": 1092,
      "endFrame": 1121,
      "highlight": true
    },
    {
      "text": "FOTO",
      "startFrame": 1121,
      "endFrame": 1130,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 1130,
      "endFrame": 1138,
      "highlight": false
    },
    {
      "text": "KETIGA",
      "startFrame": 1138,
      "endFrame": 1172,
      "highlight": false
    },
    {
      "text": "MAKIN",
      "startFrame": 1172,
      "endFrame": 1181,
      "highlight": false
    },
    {
      "text": "MAJU",
      "startFrame": 1181,
      "endFrame": 1195,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 1195,
      "endFrame": 1199,
      "highlight": false
    },
    {
      "text": "UJUNG",
      "startFrame": 1199,
      "endFrame": 1208,
      "highlight": false
    },
    {
      "text": "KASUR",
      "startFrame": 1208,
      "endFrame": 1219,
      "highlight": true
    },
    {
      "text": "SETIAP",
      "startFrame": 1234,
      "endFrame": 1246,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 1246,
      "endFrame": 1267,
      "highlight": false
    },
    {
      "text": "POSISINYA",
      "startFrame": 1267,
      "endFrame": 1283,
      "highlight": false
    },
    {
      "text": "MAKIN",
      "startFrame": 1283,
      "endFrame": 1295,
      "highlight": false
    },
    {
      "text": "DEKAT",
      "startFrame": 1295,
      "endFrame": 1304,
      "highlight": true
    },
    {
      "text": "KE",
      "startFrame": 1304,
      "endFrame": 1308,
      "highlight": false
    },
    {
      "text": "TEMPAT",
      "startFrame": 1308,
      "endFrame": 1318,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1318,
      "endFrame": 1324,
      "highlight": false
    },
    {
      "text": "BIASA",
      "startFrame": 1324,
      "endFrame": 1331,
      "highlight": false
    },
    {
      "text": "DUDUK",
      "startFrame": 1331,
      "endFrame": 1361,
      "highlight": false
    },
    {
      "text": "JANTUNGNYA",
      "startFrame": 1361,
      "endFrame": 1382,
      "highlight": false
    },
    {
      "text": "LANGSUNG",
      "startFrame": 1382,
      "endFrame": 1399,
      "highlight": false
    },
    {
      "text": "BERDEGUP",
      "startFrame": 1399,
      "endFrame": 1414,
      "highlight": false
    },
    {
      "text": "KENCANG",
      "startFrame": 1414,
      "endFrame": 1442,
      "highlight": true
    },
    {
      "text": "TANGANNYA",
      "startFrame": 1442,
      "endFrame": 1457,
      "highlight": false
    },
    {
      "text": "DINGIN",
      "startFrame": 1457,
      "endFrame": 1470,
      "highlight": false
    },
    {
      "text": "MEMBUKA",
      "startFrame": 1470,
      "endFrame": 1481,
      "highlight": false
    },
    {
      "text": "FOTO",
      "startFrame": 1481,
      "endFrame": 1493,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1493,
      "endFrame": 1498,
      "highlight": false
    },
    {
      "text": "BARUSAN",
      "startFrame": 1498,
      "endFrame": 1510,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1510,
      "endFrame": 1514,
      "highlight": false
    },
    {
      "text": "AMBIL",
      "startFrame": 1514,
      "endFrame": 1546,
      "highlight": false
    },
    {
      "text": "SEPULUH",
      "startFrame": 1546,
      "endFrame": 1553,
      "highlight": true
    },
    {
      "text": "DETIK",
      "startFrame": 1553,
      "endFrame": 1561,
      "highlight": false
    },
    {
      "text": "LALU",
      "startFrame": 1561,
      "endFrame": 1582,
      "highlight": false
    },
    {
      "text": "SUDUT",
      "startFrame": 1599,
      "endFrame": 1610,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 1610,
      "endFrame": 1626,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 1626,
      "endFrame": 1652,
      "highlight": false
    },
    {
      "text": "SEKARANG",
      "startFrame": 1652,
      "endFrame": 1666,
      "highlight": false
    },
    {
      "text": "KOSONG",
      "startFrame": 1666,
      "endFrame": 1692,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 1692,
      "endFrame": 1697,
      "highlight": false
    },
    {
      "text": "SAMPING",
      "startFrame": 1697,
      "endFrame": 1709,
      "highlight": false
    },
    {
      "text": "LEMARI",
      "startFrame": 1709,
      "endFrame": 1724,
      "highlight": false
    },
    {
      "text": "KOSONG",
      "startFrame": 1724,
      "endFrame": 1755,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 1755,
      "endFrame": 1760,
      "highlight": false
    },
    {
      "text": "UJUNG",
      "startFrame": 1760,
      "endFrame": 1767,
      "highlight": false
    },
    {
      "text": "KASUR",
      "startFrame": 1767,
      "endFrame": 1794,
      "highlight": false
    },
    {
      "text": "JUGA",
      "startFrame": 1794,
      "endFrame": 1802,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1802,
      "endFrame": 1808,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 1808,
      "endFrame": 1812,
      "highlight": false
    },
    {
      "text": "APA-APA",
      "startFrame": 1812,
      "endFrame": 1839,
      "highlight": true
    },
    {
      "text": "TIBA-TIBA",
      "startFrame": 1853,
      "endFrame": 1879,
      "highlight": false
    },
    {
      "text": "LAYAR",
      "startFrame": 1879,
      "endFrame": 1889,
      "highlight": false
    },
    {
      "text": "KAMERANYA",
      "startFrame": 1889,
      "endFrame": 1906,
      "highlight": false
    },
    {
      "text": "MENYALA",
      "startFrame": 1906,
      "endFrame": 1918,
      "highlight": false
    },
    {
      "text": "OTOMATIS",
      "startFrame": 1918,
      "endFrame": 1951,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 1951,
      "endFrame": 1956,
      "highlight": false
    },
    {
      "text": "ATAS",
      "startFrame": 1956,
      "endFrame": 1967,
      "highlight": false
    },
    {
      "text": "LAYAR",
      "startFrame": 1967,
      "endFrame": 1980,
      "highlight": false
    },
    {
      "text": "MUNCUL",
      "startFrame": 1980,
      "endFrame": 1994,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 1994,
      "endFrame": 2004,
      "highlight": false
    },
    {
      "text": "NOTIFIKASI",
      "startFrame": 2004,
      "endFrame": 2041,
      "highlight": true
    },
    {
      "text": "KAMERA",
      "startFrame": 2041,
      "endFrame": 2052,
      "highlight": false
    },
    {
      "text": "DEPAN",
      "startFrame": 2052,
      "endFrame": 2063,
      "highlight": false
    },
    {
      "text": "MENDETEKSI",
      "startFrame": 2063,
      "endFrame": 2083,
      "highlight": false
    },
    {
      "text": "DUA",
      "startFrame": 2083,
      "endFrame": 2090,
      "highlight": true
    },
    {
      "text": "WAJAH",
      "startFrame": 2090,
      "endFrame": 2112,
      "highlight": true
    },
    {
      "text": "DARI",
      "startFrame": 2126,
      "endFrame": 2138,
      "highlight": false
    },
    {
      "text": "TADI",
      "startFrame": 2138,
      "endFrame": 2175,
      "highlight": false
    },
    {
      "text": "AKU",
      "startFrame": 2175,
      "endFrame": 2181,
      "highlight": false
    },
    {
      "text": "SUDAH",
      "startFrame": 2181,
      "endFrame": 2194,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 2194,
      "endFrame": 2198,
      "highlight": false
    },
    {
      "text": "BELAKANGMU",
      "startFrame": 2198,
      "endFrame": 2232,
      "highlight": true
    }
  ],
  "sfxCues": [
    {
      "id": "ep5-room-hum-1",
      "src": "assets/foto-dua-wajah/sfx/room_hum_night.mp3",
      "startFrame": 0,
      "durationInFrames": 1585,
      "volume": 0.55
    },
    {
      "id": "ep5-shutter",
      "src": "assets/foto-dua-wajah/sfx/camera_shutter.mp3",
      "startFrame": 268,
      "durationInFrames": 36,
      "volume": 0.72
    },
    {
      "id": "ep5-flicker-1",
      "src": "assets/foto-dua-wajah/sfx/lamp_flicker.mp3",
      "startFrame": 482,
      "durationInFrames": 52,
      "volume": 0.55
    },
    {
      "id": "ep5-swipe-1",
      "src": "assets/foto-dua-wajah/sfx/swipe_tick.mp3",
      "startFrame": 672,
      "durationInFrames": 36,
      "volume": 0.65
    },
    {
      "id": "ep5-swipe-2",
      "src": "assets/foto-dua-wajah/sfx/swipe_tick.mp3",
      "startFrame": 952,
      "durationInFrames": 36,
      "volume": 0.68
    },
    {
      "id": "ep5-swipe-3",
      "src": "assets/foto-dua-wajah/sfx/swipe_tick.mp3",
      "startFrame": 1124,
      "durationInFrames": 36,
      "volume": 0.72
    },
    {
      "id": "ep5-flicker-2",
      "src": "assets/foto-dua-wajah/sfx/lamp_flicker.mp3",
      "startFrame": 1365,
      "durationInFrames": 52,
      "volume": 0.62
    },
    {
      "id": "ep5-swipe-4",
      "src": "assets/foto-dua-wajah/sfx/swipe_tick.mp3",
      "startFrame": 1470,
      "durationInFrames": 36,
      "volume": 0.7
    },
    {
      "id": "ep5-detect-beep",
      "src": "assets/foto-dua-wajah/sfx/face_detect_beep.mp3",
      "startFrame": 2008,
      "durationInFrames": 40,
      "volume": 0.78
    },
    {
      "id": "ep5-close-breath",
      "src": "assets/foto-dua-wajah/sfx/close_breath.mp3",
      "startFrame": 2096,
      "durationInFrames": 64,
      "volume": 0.85
    }
  ]
};
