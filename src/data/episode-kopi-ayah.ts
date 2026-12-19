import type { EpisodeConfig } from './episode.schema';

/**
 * Episode Final Lengkap: "KOPI AYAH SELALU KEMANISAN" (64.0s @ 30fps, 18 Shot 3D Cel-Shaded).
 * - VO 2 karakter (Narator + Ibu) dari ElevenLabs eleven_v4 dengan alignment kata presisi.
 * - BGM D-minor gitar akustik + cello drone + Dramatic Silence Drop di momen twist (f=1148..1446).
 * - 9 cue Foley diegetik asli (clink keramik, aduk sendok, spidol kalender, hujan L-cut, kertas medis, tuang kopi).
 * - 100% animasi 3D cel-shaded real-time via @remotion/three (bukan static image upscale).
 */
export const EPISODE_KOPI_AYAH: EpisodeConfig = {
  "id": "KopiAyah",
  "title": {
    "line1": "KOPI AYAH",
    "line2": "SELALU KEMANISAN"
  },
  "voSrc": "assets/kopi-ayah/vo.mp3",
  "bgmSrc": "assets/kopi-ayah/bgm.mp3",
  "bgmSilenceRange": [
    1148,
    1446
  ],
  "blackHoldFrames": 18,
  "shots": [
    {
      "id": "shot-01-hook",
      "durationInFrames": 114,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          0.18,
          2.02,
          4.45
        ],
        "camTo": [
          0.06,
          1.98,
          3.82
        ],
        "lookFrom": [
          0.0,
          1.62,
          0.0
        ],
        "lookTo": [
          0.0,
          1.68,
          0.0
        ],
        "fov": 38,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 1.0,
        "showSugarJar": true,
        "actors": [
          {
            "id": "ayah",
            "role": "ayah",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "neutral",
            "armPose": "restTable",
            "blinkOffset": 12,
            "headYaw": 0.04
          }
        ]
      }
    },
    {
      "id": "shot-02-sip",
      "durationInFrames": 66,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          -0.35,
          1.92,
          3.35
        ],
        "camTo": [
          -0.18,
          1.88,
          2.95
        ],
        "lookFrom": [
          0.0,
          1.68,
          -0.1
        ],
        "lookTo": [
          0.0,
          1.72,
          -0.1
        ],
        "fov": 36,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 0.9,
        "showSugarJar": true,
        "actors": [
          {
            "id": "ayah",
            "role": "ayah",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 38,
              "mood": "stern"
            },
            "armPose": "sipCup",
            "blinkOffset": 28,
            "headPitch": 0.05
          }
        ]
      }
    },
    {
      "id": "shot-03-terlalu-manis",
      "durationInFrames": 90,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          0.12,
          1.96,
          2.85
        ],
        "camTo": [
          0.04,
          1.95,
          2.45
        ],
        "lookFrom": [
          0.0,
          1.78,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.8,
          -0.2
        ],
        "fov": 35,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 0.85,
        "showSugarJar": true,
        "actors": [
          {
            "id": "ayah",
            "role": "ayah",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "stern",
            "armPose": "restTable",
            "blinkOffset": 5,
            "speakingWindows": [
              [
                4,
                32
              ],
              [
                48,
                86
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "shot-04-anak-diam",
      "durationInFrames": 54,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          -0.15,
          1.85,
          3.35
        ],
        "camTo": [
          -0.04,
          1.85,
          2.95
        ],
        "lookFrom": [
          0.0,
          1.52,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.56,
          -0.2
        ],
        "fov": 36,
        "camEasing": "linear",
        "mugCount": 0,
        "showSugarJar": false,
        "showTable": false,
        "actors": [
          {
            "id": "anak",
            "role": "anak",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "warm",
            "moodAfter": {
              "atLocalFrame": 14,
              "mood": "sad"
            },
            "armPose": "sadDown",
            "blinkOffset": 40,
            "headPitch": 0.08
          }
        ]
      }
    },
    {
      "id": "shot-05-aduk-kopi",
      "durationInFrames": 96,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "coffeeInsert",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          0.22,
          2.38,
          1.88
        ],
        "camTo": [
          0.08,
          1.98,
          1.52
        ],
        "lookFrom": [
          0.16,
          0.72,
          0.72
        ],
        "lookTo": [
          0.08,
          0.76,
          0.72
        ],
        "fov": 34,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 1.0,
        "mugSpoon": true,
        "mugStirring": true,
        "showSugarJar": true,
        "actors": []
      }
    },
    {
      "id": "shot-06-masih-kemanisan",
      "durationInFrames": 84,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          -0.25,
          2.02,
          4.45
        ],
        "camTo": [
          -0.05,
          1.96,
          3.92
        ],
        "lookFrom": [
          0.0,
          1.56,
          -0.15
        ],
        "lookTo": [
          0.05,
          1.62,
          -0.15
        ],
        "fov": 38,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 0.8,
        "showSugarJar": true,
        "actors": [
          {
            "id": "anak",
            "role": "anak",
            "position": [
              -0.72,
              0.0,
              -0.45
            ],
            "rotationY": 0.25,
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 26,
              "mood": "sad"
            },
            "armPose": "sadDown",
            "blinkOffset": 15
          },
          {
            "id": "ayah",
            "role": "ayah",
            "position": [
              0.58,
              0.0,
              -0.18
            ],
            "rotationY": -0.22,
            "mood": "stern",
            "armPose": "restTable",
            "blinkOffset": 48,
            "speakingWindows": [
              [
                4,
                48
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "shot-07-kalender-3tahun",
      "durationInFrames": 73,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "calendarWall",
        "lighting": "warmMorning",
        "camFrom": [
          -0.08,
          0.12,
          5.85
        ],
        "camTo": [
          0.02,
          0.04,
          5.15
        ],
        "lookFrom": [
          0.0,
          0.02,
          0.0
        ],
        "lookTo": [
          0.04,
          -0.04,
          0.0
        ],
        "fov": 38,
        "camEasing": "linear",
        "calendarMonth": "MARET 2026",
        "calendarCircledDays": [
          7,
          14,
          21
        ],
        "calendarActiveDay": 28,
        "actors": []
      }
    },
    {
      "id": "shot-08-tanpa-gula",
      "durationInFrames": 135,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "coffeeInsert",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          -0.18,
          2.38,
          1.68
        ],
        "camTo": [
          0.02,
          1.92,
          1.28
        ],
        "lookFrom": [
          0.06,
          0.86,
          0.74
        ],
        "lookTo": [
          0.06,
          0.9,
          0.74
        ],
        "fov": 34,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 0.95,
        "mugSpoon": true,
        "mugStirring": true,
        "showSugarJar": false,
        "actors": []
      }
    },
    {
      "id": "shot-09-anak-lelah-teal",
      "durationInFrames": 63,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          0.16,
          1.95,
          3.35
        ],
        "camTo": [
          0.04,
          1.92,
          2.95
        ],
        "lookFrom": [
          0.0,
          1.72,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.75,
          -0.2
        ],
        "fov": 36,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 0.65,
        "showSugarJar": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakTeal",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "sad",
            "armPose": "sadDown",
            "blinkOffset": 20,
            "headPitch": 0.14
          }
        ]
      }
    },
    {
      "id": "shot-10-ayah-menua",
      "durationInFrames": 90,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "warmMorning",
        "weather": "morning",
        "camFrom": [
          -0.14,
          1.95,
          3.05
        ],
        "camTo": [
          0.02,
          1.94,
          2.58
        ],
        "lookFrom": [
          0.0,
          1.76,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.78,
          -0.2
        ],
        "fov": 35,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 0.55,
        "showSugarJar": false,
        "actors": [
          {
            "id": "ayah",
            "role": "ayah",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "neutral",
            "armPose": "restTable",
            "blinkOffset": 34,
            "headPitch": 0.1,
            "aged": true
          }
        ]
      }
    },
    {
      "id": "shot-11-hujan-kursi-kosong",
      "durationInFrames": 127,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "overcastRain",
        "weather": "rain",
        "camFrom": [
          0.42,
          2.15,
          5.15
        ],
        "camTo": [
          0.08,
          1.88,
          3.95
        ],
        "lookFrom": [
          0.0,
          1.25,
          -0.15
        ],
        "lookTo": [
          0.0,
          1.15,
          -0.15
        ],
        "fov": 38,
        "camEasing": "inOutQuad",
        "mugCount": 1,
        "mugSteam": 0.25,
        "showSugarJar": false,
        "showEmptyChair": true,
        "actors": []
      }
    },
    {
      "id": "shot-12-beresin-kamar",
      "durationInFrames": 78,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "overcastRain",
        "weather": "rain",
        "camFrom": [
          -0.2,
          1.88,
          3.55
        ],
        "camTo": [
          -0.05,
          1.84,
          3.08
        ],
        "lookFrom": [
          0.0,
          1.48,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.45,
          -0.2
        ],
        "fov": 36,
        "camEasing": "linear",
        "mugCount": 0,
        "showSugarJar": false,
        "showTable": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakTeal",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "sad",
            "armPose": "holdPaper",
            "blinkOffset": 10,
            "headPitch": 0.24
          }
        ]
      }
    },
    {
      "id": "shot-13-catatan-dokter",
      "durationInFrames": 111,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "doctorDesk",
        "lighting": "overcastRain",
        "camFrom": [
          0.55,
          6.45,
          2.05
        ],
        "camTo": [
          0.12,
          5.05,
          1.15
        ],
        "lookFrom": [
          0.12,
          0.02,
          0.08
        ],
        "lookTo": [
          0.05,
          0.02,
          0.1
        ],
        "fov": 38,
        "camEasing": "inOutQuad",
        "actors": []
      }
    },
    {
      "id": "shot-14-twist-ibu",
      "durationInFrames": 165,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "dramaticSpotlight",
        "weather": "rain",
        "camFrom": [
          0.1,
          1.9,
          3.35
        ],
        "camTo": [
          0.0,
          1.9,
          2.75
        ],
        "lookFrom": [
          0.0,
          1.58,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.64,
          -0.2
        ],
        "fov": 35,
        "camEasing": "linear",
        "mugCount": 0,
        "showSugarJar": false,
        "showTable": false,
        "actors": [
          {
            "id": "ibu",
            "role": "ibu",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "sad",
            "armPose": "gentleTalk",
            "blinkOffset": 22,
            "speakingWindows": [
              [
                8,
                96
              ],
              [
                104,
                162
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "shot-15-anak-syok",
      "durationInFrames": 126,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "dramaticSpotlight",
        "weather": "rain",
        "camFrom": [
          -0.12,
          1.9,
          3.25
        ],
        "camTo": [
          0.0,
          1.9,
          2.72
        ],
        "lookFrom": [
          0.0,
          1.62,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.68,
          -0.2
        ],
        "fov": 35,
        "camEasing": "linear",
        "mugCount": 0,
        "showSugarJar": false,
        "showTable": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakTeal",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "sad",
            "moodAfter": {
              "atLocalFrame": 45,
              "mood": "shock"
            },
            "armPose": "sadDown",
            "blinkOffset": 48,
            "headPitch": 0.04
          }
        ]
      }
    },
    {
      "id": "shot-16-bikin-kopi-lagi",
      "durationInFrames": 120,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "overcastRain",
        "weather": "rain",
        "camFrom": [
          -0.26,
          2.02,
          4.35
        ],
        "camTo": [
          -0.08,
          1.94,
          3.68
        ],
        "lookFrom": [
          0.0,
          1.48,
          0.05
        ],
        "lookTo": [
          0.0,
          1.42,
          0.15
        ],
        "fov": 38,
        "camEasing": "linear",
        "mugCount": 2,
        "mugSteam": 1.0,
        "showSugarJar": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakTeal",
            "position": [
              -0.32,
              0.0,
              -0.35
            ],
            "rotationY": 0.22,
            "mood": "sad",
            "armPose": "pourCoffee",
            "blinkOffset": 18,
            "headPitch": 0.16
          }
        ]
      }
    },
    {
      "id": "shot-17-flashback-senyum-ayah",
      "durationInFrames": 139,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "diningRoom",
        "lighting": "nightFlashback",
        "weather": "night",
        "camFrom": [
          0.14,
          1.96,
          3.25
        ],
        "camTo": [
          0.0,
          1.95,
          2.72
        ],
        "lookFrom": [
          0.0,
          1.74,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.78,
          -0.2
        ],
        "fov": 35,
        "camEasing": "linear",
        "mugCount": 1,
        "mugSteam": 0.9,
        "showSugarJar": false,
        "actors": [
          {
            "id": "ayah",
            "role": "ayah",
            "position": [
              0.0,
              0.0,
              -0.25
            ],
            "mood": "warm",
            "armPose": "restTable",
            "blinkOffset": 30,
            "aged": true
          }
        ]
      }
    },
    {
      "id": "shot-18-ending-renungan",
      "durationInFrames": 223,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "calmPush",
      "scene3d": {
        "set": "diningRoom",
        "lighting": "overcastRain",
        "weather": "rain",
        "camFrom": [
          -0.28,
          2.15,
          5.85
        ],
        "camTo": [
          -0.14,
          1.98,
          4.88
        ],
        "lookFrom": [
          -0.15,
          1.48,
          -0.15
        ],
        "lookTo": [
          -0.1,
          1.42,
          -0.15
        ],
        "fov": 38,
        "camEasing": "linear",
        "mugCount": 2,
        "mugSteam": 0.95,
        "showSugarJar": false,
        "showEmptyChair": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakTeal",
            "position": [
              -0.66,
              0.0,
              -0.15
            ],
            "rotationY": 0.34,
            "mood": "sad",
            "armPose": "restTable",
            "blinkOffset": 24,
            "headYaw": 0.14,
            "headPitch": 0.1
          }
        ]
      }
    }
  ],
  "words": [
    {
      "text": "TIAP",
      "startFrame": 9,
      "endFrame": 23,
      "highlight": false
    },
    {
      "text": "PAGI",
      "startFrame": 23,
      "endFrame": 43,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 43,
      "endFrame": 55,
      "highlight": false
    },
    {
      "text": "BIKIN",
      "startFrame": 55,
      "endFrame": 64,
      "highlight": false
    },
    {
      "text": "KOPI",
      "startFrame": 64,
      "endFrame": 77,
      "highlight": false
    },
    {
      "text": "BUAT",
      "startFrame": 77,
      "endFrame": 86,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 86,
      "endFrame": 115,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 115,
      "endFrame": 128,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 128,
      "endFrame": 136,
      "highlight": false
    },
    {
      "text": "BILANG",
      "startFrame": 136,
      "endFrame": 146,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 146,
      "endFrame": 155,
      "highlight": false
    },
    {
      "text": "KALIMAT",
      "startFrame": 155,
      "endFrame": 170,
      "highlight": false
    },
    {
      "text": "TERLALU",
      "startFrame": 184,
      "endFrame": 196,
      "highlight": false
    },
    {
      "text": "MANIS",
      "startFrame": 196,
      "endFrame": 212,
      "highlight": true
    },
    {
      "text": "NAK",
      "startFrame": 212,
      "endFrame": 229,
      "highlight": false
    },
    {
      "text": "KURANGI",
      "startFrame": 229,
      "endFrame": 238,
      "highlight": false
    },
    {
      "text": "GULANYA",
      "startFrame": 238,
      "endFrame": 273,
      "highlight": true
    },
    {
      "text": "ANAKNYA",
      "startFrame": 273,
      "endFrame": 286,
      "highlight": false
    },
    {
      "text": "DIAM",
      "startFrame": 286,
      "endFrame": 302,
      "highlight": false
    },
    {
      "text": "AJA",
      "startFrame": 302,
      "endFrame": 326,
      "highlight": false
    },
    {
      "text": "BESOKNYA",
      "startFrame": 326,
      "endFrame": 357,
      "highlight": false
    },
    {
      "text": "GULANYA",
      "startFrame": 357,
      "endFrame": 371,
      "highlight": false
    },
    {
      "text": "DIKURANGI",
      "startFrame": 371,
      "endFrame": 386,
      "highlight": false
    },
    {
      "text": "SETENGAH",
      "startFrame": 386,
      "endFrame": 397,
      "highlight": false
    },
    {
      "text": "SENDOK",
      "startFrame": 397,
      "endFrame": 407,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 424,
      "endFrame": 435,
      "highlight": false
    },
    {
      "text": "KEMANISAN",
      "startFrame": 435,
      "endFrame": 470,
      "highlight": true
    },
    {
      "text": "KATA",
      "startFrame": 470,
      "endFrame": 477,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 477,
      "endFrame": 491,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 508,
      "endFrame": 520,
      "highlight": false
    },
    {
      "text": "TAHUN",
      "startFrame": 520,
      "endFrame": 532,
      "highlight": true
    },
    {
      "text": "BEGITU",
      "startFrame": 532,
      "endFrame": 559,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 559,
      "endFrame": 568,
      "highlight": false
    },
    {
      "text": "DUA",
      "startFrame": 568,
      "endFrame": 575,
      "highlight": false
    },
    {
      "text": "SENDOK",
      "startFrame": 575,
      "endFrame": 601,
      "highlight": false
    },
    {
      "text": "JADI",
      "startFrame": 601,
      "endFrame": 607,
      "highlight": false
    },
    {
      "text": "SETENGAH",
      "startFrame": 607,
      "endFrame": 631,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 631,
      "endFrame": 643,
      "highlight": false
    },
    {
      "text": "AKHIRNYA",
      "startFrame": 643,
      "endFrame": 651,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 651,
      "endFrame": 657,
      "highlight": false
    },
    {
      "text": "PAKAI",
      "startFrame": 657,
      "endFrame": 667,
      "highlight": false
    },
    {
      "text": "GULA",
      "startFrame": 667,
      "endFrame": 675,
      "highlight": true
    },
    {
      "text": "SAMA",
      "startFrame": 675,
      "endFrame": 681,
      "highlight": false
    },
    {
      "text": "SEKALI",
      "startFrame": 681,
      "endFrame": 693,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 707,
      "endFrame": 722,
      "highlight": false
    },
    {
      "text": "MULAI",
      "startFrame": 722,
      "endFrame": 729,
      "highlight": false
    },
    {
      "text": "LELAH",
      "startFrame": 729,
      "endFrame": 755,
      "highlight": true
    },
    {
      "text": "PIKIRNYA",
      "startFrame": 755,
      "endFrame": 787,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 787,
      "endFrame": 799,
      "highlight": false
    },
    {
      "text": "MEMANG",
      "startFrame": 799,
      "endFrame": 805,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 805,
      "endFrame": 813,
      "highlight": false
    },
    {
      "text": "PERNAH",
      "startFrame": 813,
      "endFrame": 825,
      "highlight": false
    },
    {
      "text": "PUAS",
      "startFrame": 825,
      "endFrame": 837,
      "highlight": true
    },
    {
      "text": "SAMPAI",
      "startFrame": 856,
      "endFrame": 868,
      "highlight": false
    },
    {
      "text": "SUATU",
      "startFrame": 868,
      "endFrame": 878,
      "highlight": false
    },
    {
      "text": "PAGI",
      "startFrame": 878,
      "endFrame": 887,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 887,
      "endFrame": 893,
      "highlight": false
    },
    {
      "text": "BULAN",
      "startFrame": 893,
      "endFrame": 898,
      "highlight": false
    },
    {
      "text": "HUJAN",
      "startFrame": 898,
      "endFrame": 922,
      "highlight": false
    },
    {
      "text": "KURSI",
      "startFrame": 922,
      "endFrame": 933,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 933,
      "endFrame": 938,
      "highlight": false
    },
    {
      "text": "KOSONG",
      "startFrame": 938,
      "endFrame": 955,
      "highlight": true
    },
    {
      "text": "WAKTU",
      "startFrame": 971,
      "endFrame": 983,
      "highlight": false
    },
    {
      "text": "BERESIN",
      "startFrame": 983,
      "endFrame": 993,
      "highlight": false
    },
    {
      "text": "MEJA",
      "startFrame": 993,
      "endFrame": 1001,
      "highlight": false
    },
    {
      "text": "KAMAR",
      "startFrame": 1001,
      "endFrame": 1024,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 1024,
      "endFrame": 1035,
      "highlight": false
    },
    {
      "text": "NEMU",
      "startFrame": 1035,
      "endFrame": 1046,
      "highlight": false
    },
    {
      "text": "CATATAN",
      "startFrame": 1046,
      "endFrame": 1057,
      "highlight": false
    },
    {
      "text": "DOKTER",
      "startFrame": 1057,
      "endFrame": 1065,
      "highlight": true
    },
    {
      "text": "LAMA",
      "startFrame": 1065,
      "endFrame": 1077,
      "highlight": false
    },
    {
      "text": "TERTANGGAL",
      "startFrame": 1089,
      "endFrame": 1113,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 1113,
      "endFrame": 1123,
      "highlight": false
    },
    {
      "text": "TAHUN",
      "startFrame": 1123,
      "endFrame": 1132,
      "highlight": false
    },
    {
      "text": "LALU",
      "startFrame": 1132,
      "endFrame": 1149,
      "highlight": false
    },
    {
      "text": "AYAHMU",
      "startFrame": 1163,
      "endFrame": 1183,
      "highlight": false
    },
    {
      "text": "DIVONIS",
      "startFrame": 1183,
      "endFrame": 1197,
      "highlight": false
    },
    {
      "text": "DIABETES",
      "startFrame": 1197,
      "endFrame": 1213,
      "highlight": true
    },
    {
      "text": "SEJAK",
      "startFrame": 1213,
      "endFrame": 1223,
      "highlight": false
    },
    {
      "text": "DULU",
      "startFrame": 1223,
      "endFrame": 1234,
      "highlight": false
    },
    {
      "text": "NAK",
      "startFrame": 1234,
      "endFrame": 1259,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1259,
      "endFrame": 1264,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1264,
      "endFrame": 1271,
      "highlight": false
    },
    {
      "text": "MAU",
      "startFrame": 1271,
      "endFrame": 1281,
      "highlight": false
    },
    {
      "text": "KAMU",
      "startFrame": 1281,
      "endFrame": 1288,
      "highlight": false
    },
    {
      "text": "KEPIKIRAN",
      "startFrame": 1288,
      "endFrame": 1322,
      "highlight": true
    },
    {
      "text": "MAKANYA",
      "startFrame": 1322,
      "endFrame": 1343,
      "highlight": false
    },
    {
      "text": "TIAP",
      "startFrame": 1343,
      "endFrame": 1355,
      "highlight": false
    },
    {
      "text": "PAGI",
      "startFrame": 1355,
      "endFrame": 1372,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1372,
      "endFrame": 1377,
      "highlight": false
    },
    {
      "text": "PURA-PURA",
      "startFrame": 1377,
      "endFrame": 1393,
      "highlight": true
    },
    {
      "text": "BILANG",
      "startFrame": 1393,
      "endFrame": 1401,
      "highlight": false
    },
    {
      "text": "KEMANISAN",
      "startFrame": 1401,
      "endFrame": 1432,
      "highlight": true
    },
    {
      "text": "PAGI",
      "startFrame": 1452,
      "endFrame": 1462,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 1462,
      "endFrame": 1483,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 1483,
      "endFrame": 1497,
      "highlight": false
    },
    {
      "text": "BIKIN",
      "startFrame": 1497,
      "endFrame": 1504,
      "highlight": false
    },
    {
      "text": "KOPI",
      "startFrame": 1504,
      "endFrame": 1517,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 1517,
      "endFrame": 1538,
      "highlight": false
    },
    {
      "text": "TANPA",
      "startFrame": 1538,
      "endFrame": 1550,
      "highlight": false
    },
    {
      "text": "GULA",
      "startFrame": 1550,
      "endFrame": 1574,
      "highlight": false
    },
    {
      "text": "HITAM",
      "startFrame": 1574,
      "endFrame": 1589,
      "highlight": true
    },
    {
      "text": "PEKAT",
      "startFrame": 1589,
      "endFrame": 1618,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 1618,
      "endFrame": 1627,
      "highlight": false
    },
    {
      "text": "TAHUN",
      "startFrame": 1627,
      "endFrame": 1639,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1639,
      "endFrame": 1644,
      "highlight": false
    },
    {
      "text": "KIRA",
      "startFrame": 1644,
      "endFrame": 1655,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 1655,
      "endFrame": 1662,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1662,
      "endFrame": 1668,
      "highlight": false
    },
    {
      "text": "PERNAH",
      "startFrame": 1668,
      "endFrame": 1680,
      "highlight": false
    },
    {
      "text": "PUAS",
      "startFrame": 1680,
      "endFrame": 1706,
      "highlight": false
    },
    {
      "text": "PADAHAL",
      "startFrame": 1706,
      "endFrame": 1740,
      "highlight": false
    },
    {
      "text": "AYAHNYA",
      "startFrame": 1740,
      "endFrame": 1750,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 1750,
      "endFrame": 1757,
      "highlight": false
    },
    {
      "text": "INGIN",
      "startFrame": 1757,
      "endFrame": 1764,
      "highlight": false
    },
    {
      "text": "HIDUP",
      "startFrame": 1764,
      "endFrame": 1771,
      "highlight": true
    },
    {
      "text": "SEDIKIT",
      "startFrame": 1771,
      "endFrame": 1788,
      "highlight": false
    },
    {
      "text": "LEBIH",
      "startFrame": 1788,
      "endFrame": 1799,
      "highlight": false
    },
    {
      "text": "LAMA",
      "startFrame": 1799,
      "endFrame": 1817,
      "highlight": false
    },
    {
      "text": "BUAT",
      "startFrame": 1817,
      "endFrame": 1823,
      "highlight": false
    },
    {
      "text": "NEMENIN",
      "startFrame": 1823,
      "endFrame": 1834,
      "highlight": true
    },
    {
      "text": "DIA",
      "startFrame": 1834,
      "endFrame": 1853,
      "highlight": false
    }
  ],
  "sfxCues": [
    {
      "id": "sfx-clink-1",
      "src": "assets/kopi-ayah/sfx/ceramic_clink.mp3",
      "startFrame": 152,
      "durationInFrames": 45,
      "volume": 0.65
    },
    {
      "id": "sfx-stir-1",
      "src": "assets/kopi-ayah/sfx/spoon_stir.mp3",
      "startFrame": 332,
      "durationInFrames": 75,
      "volume": 0.9
    },
    {
      "id": "sfx-clink-2",
      "src": "assets/kopi-ayah/sfx/ceramic_clink.mp3",
      "startFrame": 424,
      "durationInFrames": 45,
      "volume": 0.6
    },
    {
      "id": "sfx-marker-1",
      "src": "assets/kopi-ayah/sfx/marker_circle.mp3",
      "startFrame": 512,
      "durationInFrames": 45,
      "volume": 0.85
    },
    {
      "id": "sfx-stir-2",
      "src": "assets/kopi-ayah/sfx/spoon_stir.mp3",
      "startFrame": 576,
      "durationInFrames": 75,
      "volume": 0.78
    },
    {
      "id": "sfx-rain-act2",
      "src": "assets/kopi-ayah/sfx/rain_window.mp3",
      "startFrame": 846,
      "durationInFrames": 300,
      "volume": 1.0
    },
    {
      "id": "sfx-paper-1",
      "src": "assets/kopi-ayah/sfx/paper_open.mp3",
      "startFrame": 1020,
      "durationInFrames": 60,
      "volume": 0.72
    },
    {
      "id": "sfx-pour-act4",
      "src": "assets/kopi-ayah/sfx/coffee_pour.mp3",
      "startFrame": 1456,
      "durationInFrames": 90,
      "volume": 0.95
    },
    {
      "id": "sfx-rain-act4",
      "src": "assets/kopi-ayah/sfx/rain_window.mp3",
      "startFrame": 1500,
      "durationInFrames": 360,
      "volume": 0.88
    }
  ]
};
