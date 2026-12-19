import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 7 Final: "CERMIN KONTRAKAN — TELAT BERKEDIP" (75.2s @ 30fps, 18 Shot 3D Portal Mirror Horror).
 * - Set 3D Kontrakan Tua + Cermin Kayu Besar Dipaku Mati (Ep7Sets3D.tsx): memantulkan ruangan kembar,
 *   kardus pindahan, dan Kembaran 3D yang terlambat menoleh/berkedip 1 detik lalu berdiri tersenyum lebar
 *   sendiri saat karakter asli menunduk mengambil kunci jatuh!
 */
export const EPISODE_CERMIN_KONTRAKAN: EpisodeConfig = {
  "id": "CerminKontrakan",
  "title": {
    "line1": "CERMIN KONTRAKAN",
    "line2": "TELAT BERKEDIP"
  },
  "voSrc": "assets/cermin-kontrakan/vo.mp3",
  "bgmSrc": "assets/cermin-kontrakan/bgm.mp3",
  "bgmVolume": 0.14,
  "bgmSilenceRange": [
    1616,
    2256
  ],
  "blackHoldFrames": 20,
  "shots": [
    {
      "id": "ep7-01-wide-kontrakan",
      "durationInFrames": 112,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.52,
          1.78,
          6.35
        ],
        "camTo": [
          -0.28,
          1.68,
          5.65
        ],
        "lookFrom": [
          0.05,
          1.12,
          -2.0
        ],
        "lookTo": [
          0.05,
          1.15,
          -2.1
        ],
        "fov": 50,
        "camEasing": "linear",
        "mirrorMode": "synced",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.78,
              0.0,
              -0.55
            ],
            "rotationY": -1.35,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 18
          }
        ]
      }
    },
    {
      "id": "ep7-02-high-corner",
      "durationInFrames": 102,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          2.35,
          3.15,
          4.45
        ],
        "camTo": [
          1.95,
          2.92,
          3.85
        ],
        "lookFrom": [
          -0.2,
          0.92,
          -1.8
        ],
        "lookTo": [
          -0.12,
          0.98,
          -2.0
        ],
        "fov": 48,
        "camEasing": "linear",
        "mirrorMode": "synced",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.78,
              0.0,
              -0.55
            ],
            "rotationY": -1.45,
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
      "id": "ep7-03-cermin-dipaku",
      "durationInFrames": 138,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          0.22,
          1.44,
          4.65
        ],
        "camTo": [
          0.04,
          1.36,
          3.75
        ],
        "lookFrom": [
          0.0,
          1.12,
          -2.2
        ],
        "lookTo": [
          0.0,
          1.15,
          -2.2
        ],
        "fov": 48,
        "camEasing": "inOutQuad",
        "mirrorMode": "hidden",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": []
      }
    },
    {
      "id": "ep7-04-pesan-aneh",
      "durationInFrames": 144,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.95,
          1.62,
          4.45
        ],
        "camTo": [
          -0.65,
          1.56,
          3.85
        ],
        "lookFrom": [
          0.2,
          1.12,
          -1.4
        ],
        "lookTo": [
          0.22,
          1.14,
          -1.4
        ],
        "fov": 47,
        "camEasing": "linear",
        "mirrorMode": "hidden",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.64,
              0.0,
              0.05
            ],
            "rotationY": -0.25,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "landlordWarningChat",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 16,
            "eyeLookY": -0.45,
            "headMotion": {
              "fromPitch": 0.12,
              "toPitch": 0.22,
              "fromYaw": 0.0,
              "toYaw": 0.06,
              "startFrame": 14,
              "endFrame": 115
            }
          }
        ]
      }
    },
    {
      "id": "ep7-05-chat-pak-hendra-1",
      "durationInFrames": 152,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "mirrorHorror",
        "camFrom": [
          0.18,
          5.45,
          1.48
        ],
        "camTo": [
          0.02,
          4.85,
          1.12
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
        "fov": 38,
        "camEasing": "inOutQuad",
        "phoneScreenMode": "landlordWarningChat",
        "phoneEndAtFrame": 20,
        "actors": []
      }
    },
    {
      "id": "ep7-06-jangan-ngaca",
      "durationInFrames": 123,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.02,
          4.85,
          1.12
        ],
        "camTo": [
          0.0,
          4.35,
          0.92
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.04
        ],
        "lookTo": [
          0.0,
          0.05,
          0.08
        ],
        "fov": 37,
        "camEasing": "linear",
        "phoneScreenMode": "landlordWarningChat",
        "phoneEndAtFrame": 0,
        "actors": []
      }
    },
    {
      "id": "ep7-07-kardus-berantakan",
      "durationInFrames": 138,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -1.35,
          1.62,
          5.35
        ],
        "camTo": [
          -0.95,
          1.54,
          4.65
        ],
        "lookFrom": [
          0.05,
          1.05,
          -2.0
        ],
        "lookTo": [
          0.08,
          1.08,
          -2.1
        ],
        "fov": 48,
        "camEasing": "linear",
        "mirrorMode": "synced",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.76,
              0.0,
              -0.65
            ],
            "rotationY": -1.35,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 20
          }
        ]
      }
    },
    {
      "id": "ep7-08-berdiri-depan-cermin",
      "durationInFrames": 161,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.98,
          1.56,
          3.85
        ],
        "camTo": [
          -0.84,
          1.52,
          3.35
        ],
        "lookFrom": [
          0.16,
          1.18,
          -2.0
        ],
        "lookTo": [
          0.16,
          1.22,
          -2.0
        ],
        "fov": 47,
        "camEasing": "linear",
        "mirrorMode": "synced",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.74,
              0.0,
              -0.65
            ],
            "rotationY": -1.3,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "claspHands",
            "showLegs": true,
            "blinkOffset": 18
          }
        ]
      }
    },
    {
      "id": "ep7-09-biasa-aja",
      "durationInFrames": 67,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          0.16,
          1.48,
          3.25
        ],
        "camTo": [
          0.06,
          1.46,
          2.75
        ],
        "lookFrom": [
          -0.14,
          1.22,
          -3.45
        ],
        "lookTo": [
          -0.16,
          1.25,
          -3.45
        ],
        "fov": 46,
        "camEasing": "linear",
        "mirrorMode": "synced",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": []
      }
    },
    {
      "id": "ep7-10-telat-menoleh",
      "durationInFrames": 194,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.95,
          1.54,
          3.42
        ],
        "camTo": [
          -0.85,
          1.52,
          3.08
        ],
        "lookFrom": [
          0.16,
          1.22,
          -1.95
        ],
        "lookTo": [
          0.15,
          1.24,
          -1.95
        ],
        "fov": 47,
        "camEasing": "linear",
        "mirrorMode": "delayedTurn",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.72,
              0.0,
              -0.65
            ],
            "rotationY": -1.26,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 99,
            "headMotion": {
              "fromYaw": -0.08,
              "toYaw": 0.38,
              "fromPitch": 0.0,
              "toPitch": 0.03,
              "startFrame": 12,
              "endFrame": 38
            }
          }
        ]
      }
    },
    {
      "id": "ep7-11-telat-berkedip",
      "durationInFrames": 108,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.85,
          1.52,
          3.08
        ],
        "camTo": [
          -0.76,
          1.5,
          2.82
        ],
        "lookFrom": [
          0.16,
          1.26,
          -1.95
        ],
        "lookTo": [
          0.15,
          1.28,
          -1.95
        ],
        "fov": 46,
        "camEasing": "linear",
        "mirrorMode": "delayedBlink",
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.72,
              0.0,
              -0.65
            ],
            "rotationY": -1.22,
            "scale": 0.88,
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 68,
              "mood": "shock"
            },
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 99,
            "forcedBlinkAt": 14,
            "eyeLookX": -0.28
          }
        ]
      }
    },
    {
      "id": "ep7-12-tangan-gemetar",
      "durationInFrames": 112,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          0.95,
          1.56,
          3.55
        ],
        "camTo": [
          0.68,
          1.52,
          3.05
        ],
        "lookFrom": [
          0.15,
          1.18,
          -1.8
        ],
        "lookTo": [
          0.12,
          1.18,
          -1.9
        ],
        "fov": 47,
        "camEasing": "linear",
        "mirrorMode": "synced",
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.68,
              0.0,
              -0.55
            ],
            "rotationY": -0.35,
            "scale": 0.88,
            "mood": "shock",
            "armPose": "claspHands",
            "teary": true,
            "showLegs": true,
            "blinkOffset": 90
          }
        ]
      }
    },
    {
      "id": "ep7-13-kunci-jatuh",
      "durationInFrames": 92,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.75,
          0.44,
          1.35
        ],
        "camTo": [
          -0.48,
          0.28,
          0.68
        ],
        "lookFrom": [
          0.22,
          -0.54,
          -1.18
        ],
        "lookTo": [
          0.22,
          -0.62,
          -1.12
        ],
        "fov": 45,
        "camEasing": "inOutQuad",
        "mirrorMode": "synced",
        "kitchenBulbOn": true,
        "showDroppedKey": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.76,
              0.0,
              -0.65
            ],
            "rotationY": -1.35,
            "scale": 0.88,
            "mood": "shock",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 90
          }
        ]
      }
    },
    {
      "id": "ep7-14-refleks-menunduk",
      "durationInFrames": 108,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.95,
          1.34,
          4.15
        ],
        "camTo": [
          -0.8,
          1.28,
          3.65
        ],
        "lookFrom": [
          0.16,
          0.78,
          -1.95
        ],
        "lookTo": [
          0.14,
          0.84,
          -2.05
        ],
        "fov": 48,
        "camEasing": "linear",
        "mirrorMode": "standWhileBending",
        "kitchenBulbOn": true,
        "lampFlicker": false,
        "showDroppedKey": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.72,
              -0.68,
              -0.68
            ],
            "rotationY": -1.35,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 99,
            "bodyLeanX": 0.65,
            "headPitch": 0.42
          }
        ]
      }
    },
    {
      "id": "ep7-15-tidak-ikut-menunduk",
      "durationInFrames": 167,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          -0.8,
          1.28,
          3.65
        ],
        "camTo": [
          -0.62,
          1.3,
          3.15
        ],
        "lookFrom": [
          0.14,
          0.88,
          -2.05
        ],
        "lookTo": [
          0.08,
          0.96,
          -2.2
        ],
        "fov": 48,
        "camEasing": "linear",
        "mirrorMode": "standWhileBending",
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "showDroppedKey": true,
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.72,
              -0.68,
              -0.68
            ],
            "rotationY": -1.25,
            "scale": 0.88,
            "mood": "shock",
            "armPose": "sadDown",
            "teary": true,
            "showLegs": true,
            "blinkOffset": 99,
            "bodyLeanX": 0.55,
            "headPitch": -0.28,
            "eyeLookX": -0.35,
            "eyeLookY": 0.42
          }
        ]
      }
    },
    {
      "id": "ep7-16-berdiri-tersenyum",
      "durationInFrames": 183,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          0.12,
          1.42,
          3.35
        ],
        "camTo": [
          -0.02,
          1.44,
          2.45
        ],
        "lookFrom": [
          -0.18,
          1.24,
          -3.35
        ],
        "lookTo": [
          -0.2,
          1.28,
          -3.35
        ],
        "fov": 46,
        "camEasing": "linear",
        "mirrorMode": "standWhileBending",
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "showDroppedKey": true,
        "actors": []
      }
    },
    {
      "id": "ep7-17-bisikan-cermin",
      "durationInFrames": 124,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          0.04,
          1.44,
          2.45
        ],
        "camTo": [
          0.0,
          1.46,
          1.85
        ],
        "lookFrom": [
          -0.04,
          1.32,
          -2.74
        ],
        "lookTo": [
          -0.04,
          1.35,
          -2.74
        ],
        "fov": 46,
        "camEasing": "linear",
        "mirrorMode": "tapGlassClose",
        "kitchenBulbOn": true,
        "lampFlicker": true,
        "mirrorSpeakingWindows": [
          [
            18,
            110
          ]
        ],
        "actors": []
      }
    },
    {
      "id": "ep7-18-lampu-mati",
      "durationInFrames": 24,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "kontrakanMirror",
        "lighting": "mirrorHorror",
        "camFrom": [
          0.0,
          1.46,
          1.85
        ],
        "camTo": [
          0.0,
          1.46,
          1.72
        ],
        "lookFrom": [
          -0.04,
          1.35,
          -2.74
        ],
        "lookTo": [
          -0.04,
          1.35,
          -2.74
        ],
        "fov": 46,
        "camEasing": "linear",
        "mirrorMode": "tapGlassClose",
        "kitchenBulbOn": false,
        "lampFlicker": false,
        "actors": []
      }
    }
  ],
  "words": [
    {
      "text": "DEMI",
      "startFrame": 3,
      "endFrame": 16,
      "highlight": false
    },
    {
      "text": "HEMAT",
      "startFrame": 16,
      "endFrame": 25,
      "highlight": false
    },
    {
      "text": "BIAYA",
      "startFrame": 25,
      "endFrame": 39,
      "highlight": false
    },
    {
      "text": "KERJA",
      "startFrame": 39,
      "endFrame": 63,
      "highlight": false
    },
    {
      "text": "COWOK",
      "startFrame": 63,
      "endFrame": 73,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 73,
      "endFrame": 82,
      "highlight": false
    },
    {
      "text": "NEKAT",
      "startFrame": 82,
      "endFrame": 99,
      "highlight": false
    },
    {
      "text": "SEWA",
      "startFrame": 99,
      "endFrame": 106,
      "highlight": false
    },
    {
      "text": "KONTRAKAN",
      "startFrame": 106,
      "endFrame": 121,
      "highlight": false
    },
    {
      "text": "TUA",
      "startFrame": 121,
      "endFrame": 130,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 130,
      "endFrame": 135,
      "highlight": false
    },
    {
      "text": "TERKENAL",
      "startFrame": 135,
      "endFrame": 147,
      "highlight": false
    },
    {
      "text": "SEPI",
      "startFrame": 147,
      "endFrame": 164,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 164,
      "endFrame": 173,
      "highlight": false
    },
    {
      "text": "MURAH",
      "startFrame": 173,
      "endFrame": 188,
      "highlight": true
    },
    {
      "text": "BANGET",
      "startFrame": 188,
      "endFrame": 214,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 214,
      "endFrame": 219,
      "highlight": false
    },
    {
      "text": "RUANG",
      "startFrame": 219,
      "endFrame": 226,
      "highlight": false
    },
    {
      "text": "TENGAHNYA",
      "startFrame": 226,
      "endFrame": 253,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 253,
      "endFrame": 261,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 261,
      "endFrame": 269,
      "highlight": false
    },
    {
      "text": "CERMIN",
      "startFrame": 269,
      "endFrame": 279,
      "highlight": true
    },
    {
      "text": "KAYU",
      "startFrame": 279,
      "endFrame": 286,
      "highlight": false
    },
    {
      "text": "BESAR",
      "startFrame": 286,
      "endFrame": 301,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 301,
      "endFrame": 305,
      "highlight": false
    },
    {
      "text": "DIPAKU",
      "startFrame": 305,
      "endFrame": 317,
      "highlight": true
    },
    {
      "text": "MATI",
      "startFrame": 317,
      "endFrame": 328,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 328,
      "endFrame": 332,
      "highlight": false
    },
    {
      "text": "TEMBOK",
      "startFrame": 332,
      "endFrame": 344,
      "highlight": false
    },
    {
      "text": "WAKTU",
      "startFrame": 361,
      "endFrame": 373,
      "highlight": false
    },
    {
      "text": "SERAH",
      "startFrame": 373,
      "endFrame": 377,
      "highlight": false
    },
    {
      "text": "TERIMA",
      "startFrame": 377,
      "endFrame": 387,
      "highlight": false
    },
    {
      "text": "KUNCI",
      "startFrame": 387,
      "endFrame": 412,
      "highlight": false
    },
    {
      "text": "PEMILIK",
      "startFrame": 412,
      "endFrame": 425,
      "highlight": false
    },
    {
      "text": "KONTRAKAN",
      "startFrame": 425,
      "endFrame": 442,
      "highlight": false
    },
    {
      "text": "SEMPAT",
      "startFrame": 442,
      "endFrame": 452,
      "highlight": false
    },
    {
      "text": "KIRIM",
      "startFrame": 452,
      "endFrame": 463,
      "highlight": false
    },
    {
      "text": "PESAN",
      "startFrame": 463,
      "endFrame": 469,
      "highlight": false
    },
    {
      "text": "ANEH",
      "startFrame": 469,
      "endFrame": 496,
      "highlight": true
    },
    {
      "text": "MAS",
      "startFrame": 496,
      "endFrame": 520,
      "highlight": false
    },
    {
      "text": "CERMIN",
      "startFrame": 520,
      "endFrame": 533,
      "highlight": false
    },
    {
      "text": "BESAR",
      "startFrame": 533,
      "endFrame": 542,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 542,
      "endFrame": 545,
      "highlight": false
    },
    {
      "text": "RUANG",
      "startFrame": 545,
      "endFrame": 554,
      "highlight": false
    },
    {
      "text": "TENGAH",
      "startFrame": 554,
      "endFrame": 570,
      "highlight": false
    },
    {
      "text": "JANGAN",
      "startFrame": 570,
      "endFrame": 580,
      "highlight": false
    },
    {
      "text": "PERNAH",
      "startFrame": 580,
      "endFrame": 593,
      "highlight": false
    },
    {
      "text": "DICOPOT",
      "startFrame": 593,
      "endFrame": 609,
      "highlight": true
    },
    {
      "text": "ATAU",
      "startFrame": 609,
      "endFrame": 614,
      "highlight": false
    },
    {
      "text": "DITUTUP",
      "startFrame": 614,
      "endFrame": 626,
      "highlight": false
    },
    {
      "text": "KAIN",
      "startFrame": 626,
      "endFrame": 635,
      "highlight": false
    },
    {
      "text": "YA",
      "startFrame": 635,
      "endFrame": 642,
      "highlight": false
    },
    {
      "text": "KALAU",
      "startFrame": 657,
      "endFrame": 665,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 665,
      "endFrame": 673,
      "highlight": false
    },
    {
      "text": "TENGAH",
      "startFrame": 673,
      "endFrame": 681,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 681,
      "endFrame": 713,
      "highlight": true
    },
    {
      "text": "JANGAN",
      "startFrame": 713,
      "endFrame": 722,
      "highlight": false
    },
    {
      "text": "LAMA-LAMA",
      "startFrame": 722,
      "endFrame": 734,
      "highlight": false
    },
    {
      "text": "NGACA",
      "startFrame": 734,
      "endFrame": 760,
      "highlight": true
    },
    {
      "text": "MALAM",
      "startFrame": 771,
      "endFrame": 781,
      "highlight": false
    },
    {
      "text": "PERTAMA",
      "startFrame": 781,
      "endFrame": 795,
      "highlight": false
    },
    {
      "text": "KARDUS",
      "startFrame": 812,
      "endFrame": 823,
      "highlight": true
    },
    {
      "text": "PINDAHAN",
      "startFrame": 823,
      "endFrame": 842,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 842,
      "endFrame": 850,
      "highlight": false
    },
    {
      "text": "BERANTAKAN",
      "startFrame": 850,
      "endFrame": 868,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 868,
      "endFrame": 872,
      "highlight": false
    },
    {
      "text": "LANTAI",
      "startFrame": 872,
      "endFrame": 886,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 905,
      "endFrame": 915,
      "highlight": false
    },
    {
      "text": "SETENGAH",
      "startFrame": 915,
      "endFrame": 923,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 923,
      "endFrame": 932,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 932,
      "endFrame": 957,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 957,
      "endFrame": 964,
      "highlight": false
    },
    {
      "text": "BERDIRI",
      "startFrame": 964,
      "endFrame": 977,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 977,
      "endFrame": 981,
      "highlight": false
    },
    {
      "text": "DEPAN",
      "startFrame": 981,
      "endFrame": 989,
      "highlight": false
    },
    {
      "text": "CERMIN",
      "startFrame": 989,
      "endFrame": 1004,
      "highlight": true
    },
    {
      "text": "SAMBIL",
      "startFrame": 1004,
      "endFrame": 1016,
      "highlight": false
    },
    {
      "text": "MERAPIKAN",
      "startFrame": 1016,
      "endFrame": 1030,
      "highlight": false
    },
    {
      "text": "JAKET",
      "startFrame": 1030,
      "endFrame": 1057,
      "highlight": false
    },
    {
      "text": "AWALNYA",
      "startFrame": 1057,
      "endFrame": 1073,
      "highlight": false
    },
    {
      "text": "KELIHATAN",
      "startFrame": 1073,
      "endFrame": 1089,
      "highlight": false
    },
    {
      "text": "BIASA",
      "startFrame": 1089,
      "endFrame": 1101,
      "highlight": false
    },
    {
      "text": "AJA",
      "startFrame": 1101,
      "endFrame": 1124,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 1124,
      "endFrame": 1138,
      "highlight": false
    },
    {
      "text": "WAKTU",
      "startFrame": 1138,
      "endFrame": 1148,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1148,
      "endFrame": 1153,
      "highlight": false
    },
    {
      "text": "MENOLEH",
      "startFrame": 1153,
      "endFrame": 1162,
      "highlight": true
    },
    {
      "text": "KE",
      "startFrame": 1162,
      "endFrame": 1167,
      "highlight": false
    },
    {
      "text": "SAMPING",
      "startFrame": 1167,
      "endFrame": 1203,
      "highlight": false
    },
    {
      "text": "BAYANGANNYA",
      "startFrame": 1203,
      "endFrame": 1219,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1219,
      "endFrame": 1222,
      "highlight": false
    },
    {
      "text": "CERMIN",
      "startFrame": 1222,
      "endFrame": 1237,
      "highlight": false
    },
    {
      "text": "BARU",
      "startFrame": 1237,
      "endFrame": 1246,
      "highlight": false
    },
    {
      "text": "IKUT",
      "startFrame": 1246,
      "endFrame": 1256,
      "highlight": false
    },
    {
      "text": "MENOLEH",
      "startFrame": 1256,
      "endFrame": 1270,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 1270,
      "endFrame": 1280,
      "highlight": false
    },
    {
      "text": "DETIK",
      "startFrame": 1280,
      "endFrame": 1287,
      "highlight": true
    },
    {
      "text": "KEMUDIAN",
      "startFrame": 1287,
      "endFrame": 1318,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1318,
      "endFrame": 1327,
      "highlight": false
    },
    {
      "text": "BERKEDIP",
      "startFrame": 1327,
      "endFrame": 1359,
      "highlight": true
    },
    {
      "text": "PANTULANNYA",
      "startFrame": 1359,
      "endFrame": 1378,
      "highlight": false
    },
    {
      "text": "TELAT",
      "startFrame": 1378,
      "endFrame": 1390,
      "highlight": true
    },
    {
      "text": "BERKEDIP",
      "startFrame": 1390,
      "endFrame": 1421,
      "highlight": false
    },
    {
      "text": "TANGANNYA",
      "startFrame": 1421,
      "endFrame": 1443,
      "highlight": false
    },
    {
      "text": "LANGSUNG",
      "startFrame": 1443,
      "endFrame": 1453,
      "highlight": false
    },
    {
      "text": "GEMETAR",
      "startFrame": 1453,
      "endFrame": 1475,
      "highlight": true
    },
    {
      "text": "HEBAT",
      "startFrame": 1475,
      "endFrame": 1501,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 1501,
      "endFrame": 1510,
      "highlight": false
    },
    {
      "text": "KUNCI",
      "startFrame": 1510,
      "endFrame": 1520,
      "highlight": true
    },
    {
      "text": "RUMAH",
      "startFrame": 1520,
      "endFrame": 1531,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1531,
      "endFrame": 1534,
      "highlight": false
    },
    {
      "text": "GENGGAMANNYA",
      "startFrame": 1534,
      "endFrame": 1561,
      "highlight": false
    },
    {
      "text": "JATUH",
      "startFrame": 1561,
      "endFrame": 1576,
      "highlight": false
    },
    {
      "text": "BERDENTING",
      "startFrame": 1576,
      "endFrame": 1591,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 1591,
      "endFrame": 1594,
      "highlight": false
    },
    {
      "text": "LANTAI",
      "startFrame": 1594,
      "endFrame": 1616,
      "highlight": false
    },
    {
      "text": "REFLEKS",
      "startFrame": 1634,
      "endFrame": 1663,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1663,
      "endFrame": 1668,
      "highlight": false
    },
    {
      "text": "MENUNDUK",
      "startFrame": 1668,
      "endFrame": 1682,
      "highlight": true
    },
    {
      "text": "BUAT",
      "startFrame": 1682,
      "endFrame": 1691,
      "highlight": false
    },
    {
      "text": "AMBIL",
      "startFrame": 1691,
      "endFrame": 1697,
      "highlight": false
    },
    {
      "text": "KUNCI",
      "startFrame": 1697,
      "endFrame": 1706,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 1706,
      "endFrame": 1728,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 1728,
      "endFrame": 1739,
      "highlight": false
    },
    {
      "text": "WAKTU",
      "startFrame": 1739,
      "endFrame": 1750,
      "highlight": false
    },
    {
      "text": "MATANYA",
      "startFrame": 1750,
      "endFrame": 1762,
      "highlight": false
    },
    {
      "text": "MELIRIK",
      "startFrame": 1762,
      "endFrame": 1771,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 1771,
      "endFrame": 1783,
      "highlight": false
    },
    {
      "text": "ATAS",
      "startFrame": 1783,
      "endFrame": 1813,
      "highlight": false
    },
    {
      "text": "BAYANGAN",
      "startFrame": 1813,
      "endFrame": 1825,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1825,
      "endFrame": 1828,
      "highlight": false
    },
    {
      "text": "DALAM",
      "startFrame": 1828,
      "endFrame": 1836,
      "highlight": false
    },
    {
      "text": "CERMIN",
      "startFrame": 1836,
      "endFrame": 1853,
      "highlight": false
    },
    {
      "text": "SAMA",
      "startFrame": 1853,
      "endFrame": 1867,
      "highlight": false
    },
    {
      "text": "SEKALI",
      "startFrame": 1867,
      "endFrame": 1876,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1876,
      "endFrame": 1882,
      "highlight": false
    },
    {
      "text": "IKUT",
      "startFrame": 1882,
      "endFrame": 1886,
      "highlight": false
    },
    {
      "text": "MENUNDUK",
      "startFrame": 1886,
      "endFrame": 1901,
      "highlight": false
    },
    {
      "text": "BAYANGAN",
      "startFrame": 1915,
      "endFrame": 1931,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 1931,
      "endFrame": 1939,
      "highlight": false
    },
    {
      "text": "TETAP",
      "startFrame": 1939,
      "endFrame": 1949,
      "highlight": false
    },
    {
      "text": "BERDIRI",
      "startFrame": 1949,
      "endFrame": 1961,
      "highlight": false
    },
    {
      "text": "TEGAK",
      "startFrame": 1961,
      "endFrame": 1985,
      "highlight": true
    },
    {
      "text": "MENATAP",
      "startFrame": 1985,
      "endFrame": 1999,
      "highlight": false
    },
    {
      "text": "LURUS",
      "startFrame": 1999,
      "endFrame": 2012,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 2012,
      "endFrame": 2016,
      "highlight": false
    },
    {
      "text": "ARAHNYA",
      "startFrame": 2016,
      "endFrame": 2035,
      "highlight": false
    },
    {
      "text": "SAMBIL",
      "startFrame": 2035,
      "endFrame": 2050,
      "highlight": false
    },
    {
      "text": "TERSENYUM",
      "startFrame": 2050,
      "endFrame": 2065,
      "highlight": true
    },
    {
      "text": "LEBAR",
      "startFrame": 2065,
      "endFrame": 2086,
      "highlight": false
    },
    {
      "text": "AKHIRNYA",
      "startFrame": 2106,
      "endFrame": 2152,
      "highlight": true
    },
    {
      "text": "ADA",
      "startFrame": 2152,
      "endFrame": 2157,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 2157,
      "endFrame": 2160,
      "highlight": false
    },
    {
      "text": "NEMENIN",
      "startFrame": 2160,
      "endFrame": 2176,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 2176,
      "endFrame": 2180,
      "highlight": false
    },
    {
      "text": "SINI",
      "startFrame": 2180,
      "endFrame": 2199,
      "highlight": false
    }
  ],
  "sfxCues": [
    {
      "id": "ep7-wind",
      "src": "assets/cermin-kontrakan/sfx/old_house_wind.mp3",
      "startFrame": 0,
      "durationInFrames": 1616,
      "volume": 0.44
    },
    {
      "id": "ep7-chat-ping",
      "src": "assets/cermin-kontrakan/sfx/chat_ping.mp3",
      "startFrame": 472,
      "durationInFrames": 40,
      "volume": 0.65
    },
    {
      "id": "ep7-cloth",
      "src": "assets/cermin-kontrakan/sfx/cloth_rustle.mp3",
      "startFrame": 995,
      "durationInFrames": 45,
      "volume": 0.68
    },
    {
      "id": "ep7-key-drop",
      "src": "assets/cermin-kontrakan/sfx/key_drop_tile.mp3",
      "startFrame": 1565,
      "durationInFrames": 54,
      "volume": 0.78
    },
    {
      "id": "ep7-glass-tap",
      "src": "assets/cermin-kontrakan/sfx/glass_tap.mp3",
      "startFrame": 2084,
      "durationInFrames": 54,
      "volume": 0.82
    },
    {
      "id": "ep7-bulb-off",
      "src": "assets/cermin-kontrakan/sfx/bulb_snap_off.mp3",
      "startFrame": 2208,
      "durationInFrames": 46,
      "volume": 0.78
    }
  ]
};
