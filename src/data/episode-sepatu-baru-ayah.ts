import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 9 Final (Renungan V3 — 100% Tanpa Adegan HP): "SEPATU BARU AYAH — TAK PERNAH DIPAKAI" (76.73s @ 30fps, 16 Shot 3D).
 * - 2 Set 3D Baru (Ep9Sets3D.tsx): Teras Rumah Pagi (rak sepatu kayu, sepatu kerja lama retak/dilem, kotak sepatu baru)
 *   & Kamar Lemari Kayu Ayah (hujan sore di jendela, payung di sudut, rak atas beralas kain putih berisi batik, peci hitam,
 *   sepatu kulit baru mengilap, dan kartu tulisan tangan Ayah).
 */
export const EPISODE_SEPATU_BARU_AYAH: EpisodeConfig = {
  "id": "SepatuBaruAyah",
  "title": {
    "line1": "SEPATU BARU AYAH",
    "line2": "TAK PERNAH DIPAKAI"
  },
  "voSrc": "assets/sepatu-baru-ayah/vo.mp3",
  "bgmSrc": "assets/sepatu-baru-ayah/bgm.mp3",
  "bgmVolume": 0.12,
  "bgmSilenceRange": [
    1525,
    2302
  ],
  "blackHoldFrames": 20,
  "shots": [
    {
      "id": "ep9-01-wide-teras-gaji",
      "durationInFrames": 128,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          -0.25,
          1.62,
          6.05
        ],
        "camTo": [
          -0.08,
          1.52,
          5.35
        ],
        "lookFrom": [
          0.15,
          0.68,
          -1.35
        ],
        "lookTo": [
          0.22,
          0.7,
          -1.35
        ],
        "fov": 52,
        "camEasing": "linear",
        "porchPropMode": "giftBoxClosedOnBench",
        "porchDoorOpen": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              -0.28,
              0.0,
              -0.78
            ],
            "rotationY": 0.65,
            "scale": 0.84,
            "mood": "warm",
            "armPose": "claspHands",
            "showLegs": true,
            "blinkOffset": 14
          },
          {
            "id": "ayah",
            "role": "ayah",
            "aged": true,
            "position": [
              1.68,
              0.0,
              -0.82
            ],
            "rotationY": -0.68,
            "scale": 0.84,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 28
          }
        ]
      }
    },
    {
      "id": "ep9-02-hadiah-sepatu-baru",
      "durationInFrames": 163,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          -1.05,
          1.44,
          4.35
        ],
        "camTo": [
          -0.72,
          1.36,
          3.78
        ],
        "lookFrom": [
          0.78,
          0.58,
          -1.35
        ],
        "lookTo": [
          0.85,
          0.56,
          -1.38
        ],
        "fov": 50,
        "camEasing": "linear",
        "porchPropMode": "giftBoxClosedOnBench",
        "porchDoorOpen": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.02,
              0.0,
              -0.88
            ],
            "rotationY": 0.78,
            "scale": 0.84,
            "mood": "warm",
            "armPose": "claspHands",
            "showLegs": true,
            "blinkOffset": 18
          },
          {
            "id": "ayah",
            "role": "ayah",
            "aged": true,
            "position": [
              1.82,
              0.0,
              -0.92
            ],
            "rotationY": -0.75,
            "scale": 0.84,
            "mood": "warm",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 32
          }
        ]
      }
    },
    {
      "id": "ep9-03-sepatu-lama-retak",
      "durationInFrames": 118,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          -1.38,
          0.52,
          1.75
        ],
        "camTo": [
          -1.05,
          0.38,
          1.18
        ],
        "lookFrom": [
          -0.38,
          -0.48,
          -0.98
        ],
        "lookTo": [
          -0.45,
          -0.54,
          -0.98
        ],
        "fov": 48,
        "camEasing": "linear",
        "porchPropMode": "giftBoxClosedOnBench",
        "porchDoorOpen": false,
        "actors": [
          {
            "id": "ayah",
            "role": "ayah",
            "aged": true,
            "position": [
              1.65,
              0.0,
              -0.85
            ],
            "rotationY": -0.65,
            "scale": 0.84,
            "mood": "warm",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 24
          }
        ]
      }
    },
    {
      "id": "ep9-04-sol-dilem-ulang",
      "durationInFrames": 113,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          0.35,
          0.24,
          0.55
        ],
        "camTo": [
          0.12,
          0.14,
          0.14
        ],
        "lookFrom": [
          -0.52,
          -0.66,
          -0.92
        ],
        "lookTo": [
          -0.54,
          -0.7,
          -0.92
        ],
        "fov": 45,
        "camEasing": "inOutQuad",
        "porchPropMode": "giftBoxClosedOnBench",
        "porchDoorOpen": false,
        "actors": []
      }
    },
    {
      "id": "ep9-05-bapak-senang-sekali",
      "durationInFrames": 175,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          0.55,
          1.42,
          4.35
        ],
        "camTo": [
          0.72,
          1.36,
          3.78
        ],
        "lookFrom": [
          0.95,
          0.58,
          -1.28
        ],
        "lookTo": [
          0.98,
          0.56,
          -1.32
        ],
        "fov": 50,
        "camEasing": "linear",
        "porchPropMode": "giftBoxOpenOnBench",
        "porchDoorOpen": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.05,
              0.0,
              -0.88
            ],
            "rotationY": 0.82,
            "scale": 0.84,
            "mood": "warm",
            "armPose": "claspHands",
            "showLegs": true,
            "blinkOffset": 14
          },
          {
            "id": "ayah",
            "role": "ayah",
            "aged": true,
            "position": [
              1.85,
              0.0,
              -0.92
            ],
            "rotationY": -0.62,
            "scale": 0.84,
            "mood": "warm",
            "armPose": "touchChest",
            "showLegs": true,
            "blinkOffset": 28,
            "speakingWindows": [
              [
                0,
                158
              ]
            ],
            "headMotion": {
              "fromPitch": 0.14,
              "toPitch": -0.02,
              "fromYaw": -0.08,
              "toYaw": 0.06,
              "startFrame": 12,
              "endFrame": 120
            }
          }
        ]
      }
    },
    {
      "id": "ep9-06-besok-tetap-sepatu-lama",
      "durationInFrames": 207,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          1.55,
          1.56,
          4.95
        ],
        "camTo": [
          1.15,
          1.46,
          4.28
        ],
        "lookFrom": [
          -0.25,
          0.55,
          -1.25
        ],
        "lookTo": [
          -0.18,
          0.52,
          -1.15
        ],
        "fov": 51,
        "camEasing": "linear",
        "porchPropMode": "emptyRackMorning",
        "porchDoorOpen": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              -0.72,
              0.0,
              -1.52
            ],
            "rotationY": 0.35,
            "scale": 0.84,
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 95,
              "mood": "sad"
            },
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 18,
            "eyeLookY": -0.35
          },
          {
            "id": "ayah",
            "role": "ayah",
            "aged": true,
            "position": [
              0.42,
              0.0,
              -0.42
            ],
            "rotationY": 0.25,
            "scale": 0.84,
            "mood": "warm",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 30
          }
        ]
      }
    },
    {
      "id": "ep9-07-rak-teras-kosong",
      "durationInFrames": 207,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          -0.95,
          1.24,
          3.65
        ],
        "camTo": [
          -0.75,
          1.15,
          3.05
        ],
        "lookFrom": [
          -1.15,
          -0.05,
          -1.48
        ],
        "lookTo": [
          -1.05,
          -0.1,
          -1.45
        ],
        "fov": 51,
        "camEasing": "linear",
        "porchPropMode": "oldShoesAtDoor",
        "porchDoorOpen": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.32,
              0.0,
              -0.95
            ],
            "rotationY": -0.68,
            "scale": 0.84,
            "mood": "sad",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 22,
            "headPitch": 0.18
          }
        ]
      }
    },
    {
      "id": "ep9-08-kecewa-dalam-hati",
      "durationInFrames": 172,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "terasRumahPagi",
        "lighting": "warmMorning",
        "camFrom": [
          1.15,
          1.48,
          4.25
        ],
        "camTo": [
          0.82,
          1.4,
          3.68
        ],
        "lookFrom": [
          -0.15,
          0.62,
          -1.25
        ],
        "lookTo": [
          -0.18,
          0.6,
          -1.25
        ],
        "fov": 50,
        "camEasing": "linear",
        "porchPropMode": "oldShoesAtDoor",
        "porchDoorOpen": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              -0.08,
              0.0,
              -0.82
            ],
            "rotationY": 0.15,
            "scale": 0.84,
            "mood": "sad",
            "armPose": "claspHands",
            "showLegs": true,
            "blinkOffset": 16,
            "headMotion": {
              "fromPitch": 0.04,
              "toPitch": 0.22,
              "fromYaw": 0.05,
              "toYaw": -0.18,
              "startFrame": 14,
              "endFrame": 135
            }
          }
        ]
      }
    },
    {
      "id": "ep9-09-hujan-sore-kamar-ayah",
      "durationInFrames": 153,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "overcastRain",
        "camFrom": [
          -0.55,
          1.65,
          4.45
        ],
        "camTo": [
          -0.28,
          1.55,
          3.85
        ],
        "lookFrom": [
          -0.15,
          0.62,
          -1.55
        ],
        "lookTo": [
          0.05,
          0.62,
          -1.62
        ],
        "fov": 52,
        "camEasing": "linear",
        "ayahWardrobeState": "closed",
        "actors": []
      }
    },
    {
      "id": "ep9-10-cari-payung-lemari",
      "durationInFrames": 131,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "overcastRain",
        "camFrom": [
          -1.15,
          1.54,
          3.95
        ],
        "camTo": [
          -0.85,
          1.46,
          3.38
        ],
        "lookFrom": [
          0.35,
          0.58,
          -1.62
        ],
        "lookTo": [
          0.42,
          0.6,
          -1.65
        ],
        "fov": 51,
        "camEasing": "linear",
        "ayahWardrobeState": "closed",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              -0.68,
              0.0,
              -0.45
            ],
            "rotationY": 0.58,
            "scale": 0.84,
            "mood": "neutral",
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 20,
            "headMotion": {
              "fromYaw": 0.25,
              "toYaw": -0.05,
              "startFrame": 15,
              "endFrame": 105
            }
          }
        ]
      }
    },
    {
      "id": "ep9-11-lemari-dibuka-terhenti",
      "durationInFrames": 156,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -1.25,
          1.52,
          3.55
        ],
        "camTo": [
          -0.95,
          1.46,
          2.95
        ],
        "lookFrom": [
          0.22,
          0.72,
          -1.72
        ],
        "lookTo": [
          0.32,
          0.82,
          -1.75
        ],
        "fov": 50,
        "camEasing": "inOutQuad",
        "ayahWardrobeState": "opening",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              -0.88,
              0.0,
              -0.52
            ],
            "rotationY": 0.68,
            "scale": 0.84,
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 42,
              "mood": "shock"
            },
            "teary": true,
            "armPose": "sadDown",
            "showLegs": true,
            "blinkOffset": 99
          }
        ]
      }
    },
    {
      "id": "ep9-12-rak-atas-kain-bersih",
      "durationInFrames": 158,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.28,
          1.18,
          2.15
        ],
        "camTo": [
          0.36,
          1.18,
          1.55
        ],
        "lookFrom": [
          0.42,
          0.85,
          -1.82
        ],
        "lookTo": [
          0.42,
          0.96,
          -1.82
        ],
        "fov": 48,
        "camEasing": "linear",
        "ayahWardrobeState": "openFull",
        "actors": []
      }
    },
    {
      "id": "ep9-13-batik-dan-peci",
      "durationInFrames": 118,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.18,
          1.26,
          1.48
        ],
        "camTo": [
          0.05,
          1.24,
          1.08
        ],
        "lookFrom": [
          0.36,
          1.06,
          -1.78
        ],
        "lookTo": [
          0.4,
          1.1,
          -1.78
        ],
        "fov": 47,
        "camEasing": "linear",
        "ayahWardrobeState": "openFull",
        "actors": []
      }
    },
    {
      "id": "ep9-14-tulisan-tangan-ayah",
      "durationInFrames": 112,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.52,
          1.28,
          1.12
        ],
        "camTo": [
          0.62,
          1.28,
          0.62
        ],
        "lookFrom": [
          0.64,
          1.18,
          -1.82
        ],
        "lookTo": [
          0.66,
          1.22,
          -1.85
        ],
        "fov": 45,
        "camEasing": "inOutQuad",
        "ayahWardrobeState": "openFull",
        "actors": []
      }
    },
    {
      "id": "ep9-15-jangan-dipakai-kasar",
      "durationInFrames": 122,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.62,
          1.28,
          0.62
        ],
        "camTo": [
          0.35,
          1.25,
          1.28
        ],
        "lookFrom": [
          0.66,
          1.22,
          -1.85
        ],
        "lookTo": [
          0.42,
          1.12,
          -1.82
        ],
        "fov": 46,
        "camEasing": "linear",
        "ayahWardrobeState": "openFull",
        "actors": []
      }
    },
    {
      "id": "ep9-16-hari-pernikahan-anak",
      "durationInFrames": 88,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kamarLemariAyah",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.95,
          1.44,
          3.05
        ],
        "camTo": [
          -1.22,
          1.5,
          3.65
        ],
        "lookFrom": [
          0.02,
          0.78,
          -1.65
        ],
        "lookTo": [
          0.0,
          0.8,
          -1.65
        ],
        "fov": 50,
        "camEasing": "linear",
        "ayahWardrobeState": "openFull",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              -0.82,
              0.0,
              -0.52
            ],
            "rotationY": 0.68,
            "scale": 0.84,
            "mood": "sad",
            "teary": true,
            "armPose": "touchChest",
            "showLegs": true,
            "blinkOffset": 18,
            "headPitch": -0.06
          }
        ]
      }
    }
  ],
  "words": [
    {
      "text": "WAKTU",
      "startFrame": 3,
      "endFrame": 16,
      "highlight": false
    },
    {
      "text": "PERTAMA",
      "startFrame": 16,
      "endFrame": 26,
      "highlight": false
    },
    {
      "text": "KALI",
      "startFrame": 26,
      "endFrame": 33,
      "highlight": false
    },
    {
      "text": "TERIMA",
      "startFrame": 33,
      "endFrame": 41,
      "highlight": false
    },
    {
      "text": "GAJI",
      "startFrame": 41,
      "endFrame": 68,
      "highlight": true
    },
    {
      "text": "HAL",
      "startFrame": 68,
      "endFrame": 75,
      "highlight": false
    },
    {
      "text": "PERTAMA",
      "startFrame": 75,
      "endFrame": 92,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 92,
      "endFrame": 96,
      "highlight": false
    },
    {
      "text": "DIBELI",
      "startFrame": 96,
      "endFrame": 106,
      "highlight": false
    },
    {
      "text": "ANAK",
      "startFrame": 106,
      "endFrame": 113,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 113,
      "endFrame": 128,
      "highlight": false
    },
    {
      "text": "BUKAN",
      "startFrame": 128,
      "endFrame": 140,
      "highlight": false
    },
    {
      "text": "BARANG",
      "startFrame": 140,
      "endFrame": 152,
      "highlight": false
    },
    {
      "text": "BUAT",
      "startFrame": 152,
      "endFrame": 157,
      "highlight": false
    },
    {
      "text": "DIRINYA",
      "startFrame": 157,
      "endFrame": 167,
      "highlight": false
    },
    {
      "text": "SENDIRI",
      "startFrame": 167,
      "endFrame": 193,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 193,
      "endFrame": 207,
      "highlight": false
    },
    {
      "text": "SEPASANG",
      "startFrame": 207,
      "endFrame": 220,
      "highlight": false
    },
    {
      "text": "SEPATU",
      "startFrame": 220,
      "endFrame": 231,
      "highlight": true
    },
    {
      "text": "KULIT",
      "startFrame": 231,
      "endFrame": 244,
      "highlight": false
    },
    {
      "text": "BARU",
      "startFrame": 244,
      "endFrame": 254,
      "highlight": true
    },
    {
      "text": "BUAT",
      "startFrame": 254,
      "endFrame": 262,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 262,
      "endFrame": 274,
      "highlight": false
    },
    {
      "text": "SOALNYA",
      "startFrame": 291,
      "endFrame": 310,
      "highlight": false
    },
    {
      "text": "SEPATU",
      "startFrame": 310,
      "endFrame": 323,
      "highlight": false
    },
    {
      "text": "KERJA",
      "startFrame": 323,
      "endFrame": 329,
      "highlight": false
    },
    {
      "text": "LAMA",
      "startFrame": 329,
      "endFrame": 341,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 341,
      "endFrame": 352,
      "highlight": false
    },
    {
      "text": "SUDAH",
      "startFrame": 352,
      "endFrame": 365,
      "highlight": false
    },
    {
      "text": "RETAK",
      "startFrame": 365,
      "endFrame": 376,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 376,
      "endFrame": 379,
      "highlight": false
    },
    {
      "text": "SANA-SINI",
      "startFrame": 379,
      "endFrame": 409,
      "highlight": false
    },
    {
      "text": "BAHKAN",
      "startFrame": 409,
      "endFrame": 423,
      "highlight": false
    },
    {
      "text": "SOL",
      "startFrame": 423,
      "endFrame": 430,
      "highlight": false
    },
    {
      "text": "BAWAHNYA",
      "startFrame": 430,
      "endFrame": 447,
      "highlight": false
    },
    {
      "text": "BERKALI-KALI",
      "startFrame": 447,
      "endFrame": 475,
      "highlight": false
    },
    {
      "text": "DILEM",
      "startFrame": 475,
      "endFrame": 485,
      "highlight": true
    },
    {
      "text": "ULANG",
      "startFrame": 485,
      "endFrame": 494,
      "highlight": false
    },
    {
      "text": "SENDIRI",
      "startFrame": 494,
      "endFrame": 522,
      "highlight": false
    },
    {
      "text": "WAH",
      "startFrame": 522,
      "endFrame": 556,
      "highlight": false
    },
    {
      "text": "BAGUS",
      "startFrame": 556,
      "endFrame": 566,
      "highlight": false
    },
    {
      "text": "BANGET",
      "startFrame": 566,
      "endFrame": 581,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 581,
      "endFrame": 586,
      "highlight": false
    },
    {
      "text": "NAK",
      "startFrame": 586,
      "endFrame": 608,
      "highlight": false
    },
    {
      "text": "MAKASIH",
      "startFrame": 608,
      "endFrame": 622,
      "highlight": false
    },
    {
      "text": "YA",
      "startFrame": 622,
      "endFrame": 638,
      "highlight": false
    },
    {
      "text": "BAPAK",
      "startFrame": 638,
      "endFrame": 647,
      "highlight": false
    },
    {
      "text": "SENANG",
      "startFrame": 647,
      "endFrame": 662,
      "highlight": true
    },
    {
      "text": "SEKALI",
      "startFrame": 662,
      "endFrame": 678,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 697,
      "endFrame": 709,
      "highlight": false
    },
    {
      "text": "BESOK",
      "startFrame": 709,
      "endFrame": 716,
      "highlight": false
    },
    {
      "text": "PAGINYA",
      "startFrame": 716,
      "endFrame": 742,
      "highlight": false
    },
    {
      "text": "WAKTU",
      "startFrame": 742,
      "endFrame": 752,
      "highlight": false
    },
    {
      "text": "PAMIT",
      "startFrame": 752,
      "endFrame": 761,
      "highlight": false
    },
    {
      "text": "BERANGKAT",
      "startFrame": 761,
      "endFrame": 771,
      "highlight": false
    },
    {
      "text": "KERJA",
      "startFrame": 771,
      "endFrame": 797,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 797,
      "endFrame": 817,
      "highlight": false
    },
    {
      "text": "TETAP",
      "startFrame": 817,
      "endFrame": 829,
      "highlight": false
    },
    {
      "text": "MEMAKAI",
      "startFrame": 829,
      "endFrame": 838,
      "highlight": false
    },
    {
      "text": "SEPATU",
      "startFrame": 838,
      "endFrame": 853,
      "highlight": false
    },
    {
      "text": "LAMA",
      "startFrame": 853,
      "endFrame": 860,
      "highlight": true
    },
    {
      "text": "YANG",
      "startFrame": 860,
      "endFrame": 863,
      "highlight": false
    },
    {
      "text": "SUDAH",
      "startFrame": 863,
      "endFrame": 871,
      "highlight": false
    },
    {
      "text": "PUDAR",
      "startFrame": 871,
      "endFrame": 879,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 879,
      "endFrame": 891,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 910,
      "endFrame": 925,
      "highlight": false
    },
    {
      "text": "DEMI",
      "startFrame": 925,
      "endFrame": 932,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 932,
      "endFrame": 941,
      "highlight": false
    },
    {
      "text": "BERLALU",
      "startFrame": 941,
      "endFrame": 970,
      "highlight": false
    },
    {
      "text": "SEPATU",
      "startFrame": 970,
      "endFrame": 983,
      "highlight": false
    },
    {
      "text": "BARUNYA",
      "startFrame": 983,
      "endFrame": 999,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 999,
      "endFrame": 1012,
      "highlight": false
    },
    {
      "text": "PERNAH",
      "startFrame": 1012,
      "endFrame": 1023,
      "highlight": false
    },
    {
      "text": "SEKALIPUN",
      "startFrame": 1023,
      "endFrame": 1037,
      "highlight": false
    },
    {
      "text": "TERLIHAT",
      "startFrame": 1037,
      "endFrame": 1048,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1048,
      "endFrame": 1051,
      "highlight": false
    },
    {
      "text": "RAK",
      "startFrame": 1051,
      "endFrame": 1057,
      "highlight": false
    },
    {
      "text": "TERAS",
      "startFrame": 1057,
      "endFrame": 1085,
      "highlight": true
    },
    {
      "text": "SI",
      "startFrame": 1085,
      "endFrame": 1093,
      "highlight": false
    },
    {
      "text": "ANAK",
      "startFrame": 1093,
      "endFrame": 1100,
      "highlight": false
    },
    {
      "text": "SEMPAT",
      "startFrame": 1100,
      "endFrame": 1109,
      "highlight": false
    },
    {
      "text": "KECEWA",
      "startFrame": 1109,
      "endFrame": 1123,
      "highlight": true
    },
    {
      "text": "DALAM",
      "startFrame": 1123,
      "endFrame": 1131,
      "highlight": false
    },
    {
      "text": "HATI",
      "startFrame": 1131,
      "endFrame": 1157,
      "highlight": false
    },
    {
      "text": "MENGIRA",
      "startFrame": 1157,
      "endFrame": 1181,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 1181,
      "endFrame": 1195,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1195,
      "endFrame": 1201,
      "highlight": false
    },
    {
      "text": "SUKA",
      "startFrame": 1201,
      "endFrame": 1213,
      "highlight": false
    },
    {
      "text": "SAMA",
      "startFrame": 1213,
      "endFrame": 1219,
      "highlight": false
    },
    {
      "text": "PILIHANNYA",
      "startFrame": 1219,
      "endFrame": 1246,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 1257,
      "endFrame": 1269,
      "highlight": false
    },
    {
      "text": "SUATU",
      "startFrame": 1269,
      "endFrame": 1279,
      "highlight": false
    },
    {
      "text": "SORE",
      "startFrame": 1279,
      "endFrame": 1298,
      "highlight": false
    },
    {
      "text": "SAAT",
      "startFrame": 1298,
      "endFrame": 1313,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 1313,
      "endFrame": 1322,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 1322,
      "endFrame": 1328,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 1328,
      "endFrame": 1333,
      "highlight": false
    },
    {
      "text": "MASJID",
      "startFrame": 1333,
      "endFrame": 1358,
      "highlight": false
    },
    {
      "text": "HUJAN",
      "startFrame": 1358,
      "endFrame": 1370,
      "highlight": true
    },
    {
      "text": "TURUN",
      "startFrame": 1370,
      "endFrame": 1380,
      "highlight": false
    },
    {
      "text": "DERAS",
      "startFrame": 1380,
      "endFrame": 1397,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 1397,
      "endFrame": 1404,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1404,
      "endFrame": 1413,
      "highlight": false
    },
    {
      "text": "MASUK",
      "startFrame": 1413,
      "endFrame": 1424,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 1424,
      "endFrame": 1428,
      "highlight": false
    },
    {
      "text": "KAMAR",
      "startFrame": 1428,
      "endFrame": 1440,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 1440,
      "endFrame": 1457,
      "highlight": false
    },
    {
      "text": "BUAT",
      "startFrame": 1457,
      "endFrame": 1465,
      "highlight": false
    },
    {
      "text": "CARI",
      "startFrame": 1465,
      "endFrame": 1473,
      "highlight": false
    },
    {
      "text": "PAYUNG",
      "startFrame": 1473,
      "endFrame": 1487,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 1487,
      "endFrame": 1489,
      "highlight": false
    },
    {
      "text": "SUDUT",
      "startFrame": 1489,
      "endFrame": 1497,
      "highlight": false
    },
    {
      "text": "LEMARI",
      "startFrame": 1497,
      "endFrame": 1517,
      "highlight": false
    },
    {
      "text": "WAKTU",
      "startFrame": 1535,
      "endFrame": 1548,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 1548,
      "endFrame": 1559,
      "highlight": false
    },
    {
      "text": "LEMARI",
      "startFrame": 1559,
      "endFrame": 1568,
      "highlight": false
    },
    {
      "text": "KAYU",
      "startFrame": 1568,
      "endFrame": 1577,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 1577,
      "endFrame": 1582,
      "highlight": false
    },
    {
      "text": "DIBUKA",
      "startFrame": 1582,
      "endFrame": 1612,
      "highlight": false
    },
    {
      "text": "LANGKAHNYA",
      "startFrame": 1612,
      "endFrame": 1636,
      "highlight": false
    },
    {
      "text": "LANGSUNG",
      "startFrame": 1636,
      "endFrame": 1650,
      "highlight": false
    },
    {
      "text": "TERHENTI",
      "startFrame": 1650,
      "endFrame": 1684,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 1684,
      "endFrame": 1688,
      "highlight": false
    },
    {
      "text": "RAK",
      "startFrame": 1688,
      "endFrame": 1696,
      "highlight": false
    },
    {
      "text": "PALING",
      "startFrame": 1696,
      "endFrame": 1703,
      "highlight": false
    },
    {
      "text": "ATAS",
      "startFrame": 1703,
      "endFrame": 1715,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1715,
      "endFrame": 1720,
      "highlight": false
    },
    {
      "text": "DIALASI",
      "startFrame": 1720,
      "endFrame": 1733,
      "highlight": false
    },
    {
      "text": "KAIN",
      "startFrame": 1733,
      "endFrame": 1739,
      "highlight": false
    },
    {
      "text": "BERSIH",
      "startFrame": 1739,
      "endFrame": 1766,
      "highlight": true
    },
    {
      "text": "KOTAK",
      "startFrame": 1766,
      "endFrame": 1775,
      "highlight": false
    },
    {
      "text": "SEPATU",
      "startFrame": 1775,
      "endFrame": 1786,
      "highlight": false
    },
    {
      "text": "PEMBERIANNYA",
      "startFrame": 1786,
      "endFrame": 1809,
      "highlight": false
    },
    {
      "text": "TERSIMPAN",
      "startFrame": 1809,
      "endFrame": 1827,
      "highlight": false
    },
    {
      "text": "RAPI",
      "startFrame": 1827,
      "endFrame": 1842,
      "highlight": true
    },
    {
      "text": "BERSAMA",
      "startFrame": 1842,
      "endFrame": 1856,
      "highlight": false
    },
    {
      "text": "KEMEJA",
      "startFrame": 1856,
      "endFrame": 1870,
      "highlight": false
    },
    {
      "text": "BATIK",
      "startFrame": 1870,
      "endFrame": 1880,
      "highlight": true
    },
    {
      "text": "TERBAIK",
      "startFrame": 1880,
      "endFrame": 1902,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 1902,
      "endFrame": 1910,
      "highlight": false
    },
    {
      "text": "PECI",
      "startFrame": 1910,
      "endFrame": 1922,
      "highlight": true
    },
    {
      "text": "HITAM",
      "startFrame": 1922,
      "endFrame": 1934,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 1934,
      "endFrame": 1960,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1960,
      "endFrame": 1964,
      "highlight": false
    },
    {
      "text": "TUTUP",
      "startFrame": 1964,
      "endFrame": 1973,
      "highlight": false
    },
    {
      "text": "KOTAKNYA",
      "startFrame": 1973,
      "endFrame": 2002,
      "highlight": false
    },
    {
      "text": "TERSELIP",
      "startFrame": 2002,
      "endFrame": 2014,
      "highlight": false
    },
    {
      "text": "TULISAN",
      "startFrame": 2014,
      "endFrame": 2027,
      "highlight": true
    },
    {
      "text": "TANGAN",
      "startFrame": 2027,
      "endFrame": 2039,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 2039,
      "endFrame": 2058,
      "highlight": false
    },
    {
      "text": "JANGAN",
      "startFrame": 2078,
      "endFrame": 2090,
      "highlight": false
    },
    {
      "text": "DIPAKAI",
      "startFrame": 2090,
      "endFrame": 2100,
      "highlight": false
    },
    {
      "text": "KERJA",
      "startFrame": 2100,
      "endFrame": 2113,
      "highlight": false
    },
    {
      "text": "KASAR",
      "startFrame": 2113,
      "endFrame": 2146,
      "highlight": true
    },
    {
      "text": "SIMPAN",
      "startFrame": 2146,
      "endFrame": 2162,
      "highlight": true
    },
    {
      "text": "BIAR",
      "startFrame": 2162,
      "endFrame": 2170,
      "highlight": false
    },
    {
      "text": "TETAP",
      "startFrame": 2170,
      "endFrame": 2179,
      "highlight": false
    },
    {
      "text": "BAGUS",
      "startFrame": 2179,
      "endFrame": 2194,
      "highlight": false
    },
    {
      "text": "BUAT",
      "startFrame": 2194,
      "endFrame": 2201,
      "highlight": false
    },
    {
      "text": "HARI",
      "startFrame": 2201,
      "endFrame": 2206,
      "highlight": false
    },
    {
      "text": "PERNIKAHAN",
      "startFrame": 2206,
      "endFrame": 2220,
      "highlight": true
    },
    {
      "text": "ANAK",
      "startFrame": 2220,
      "endFrame": 2226,
      "highlight": false
    },
    {
      "text": "BAPAK",
      "startFrame": 2226,
      "endFrame": 2237,
      "highlight": false
    },
    {
      "text": "NANTI",
      "startFrame": 2237,
      "endFrame": 2258,
      "highlight": false
    }
  ],
  "sfxCues": [
    {
      "id": "ep9-morning-birds",
      "src": "assets/sepatu-baru-ayah/sfx/morning_birds_porch.mp3",
      "startFrame": 0,
      "durationInFrames": 1257,
      "volume": 0.38
    },
    {
      "id": "ep9-box-open",
      "src": "assets/sepatu-baru-ayah/sfx/cardboard_box_open.mp3",
      "startFrame": 516,
      "durationInFrames": 48,
      "volume": 0.65
    },
    {
      "id": "ep9-old-steps",
      "src": "assets/sepatu-baru-ayah/sfx/old_shoes_step.mp3",
      "startFrame": 745,
      "durationInFrames": 52,
      "volume": 0.68
    },
    {
      "id": "ep9-rain-soft",
      "src": "assets/sepatu-baru-ayah/sfx/afternoon_rain_soft.mp3",
      "startFrame": 1248,
      "durationInFrames": 310,
      "volume": 0.42
    },
    {
      "id": "ep9-wardrobe-open",
      "src": "assets/sepatu-baru-ayah/sfx/wardrobe_wood_open.mp3",
      "startFrame": 1532,
      "durationInFrames": 52,
      "volume": 0.68
    },
    {
      "id": "ep9-paper-touch",
      "src": "assets/sepatu-baru-ayah/sfx/paper_note_touch.mp3",
      "startFrame": 1968,
      "durationInFrames": 38,
      "volume": 0.62
    }
  ]
};
