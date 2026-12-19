import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 3 Final: "TRANSFERAN KAKAK — SELALU BILANG BONUS" (67.9s @ 30fps, 18 Shot 3D Cel-Shaded V2).
 * - Karakter V2: Adik (kemeja krem -> jaket teal pasca 2 tahun), Kakak Office (ilusi sukses di kota),
 *   dan Kakak Ojol (jaket hijau-hitam #2D6B3C dengan strip reflektif perak & mata berkaca-kaca).
 * - 3 Set 3D baru khusus Ep 3: Pintu Kos & Jaket Ojol Basah Menetes ke Genangan (WetJacketDoorSet3D),
 *   Buku Catatan Shift Malam 21:00-02:00 + Helm Ojol 3D (ShiftNotebookSet3D), dan Kamar Kos Hujan Deras
 *   30 Tetes (RainyKosSet3D), plus layar HP Notifikasi Transfer Bank +Rp 1.500.000.
 */
export const EPISODE_TRANSFERAN_KAKAK: EpisodeConfig = {
  "id": "TransferanKakak",
  "title": {
    "line1": "TRANSFERAN KAKAK",
    "line2": "SELALU BILANG BONUS"
  },
  "voSrc": "assets/transferan-kakak/vo.mp3",
  "bgmSrc": "assets/transferan-kakak/bgm.mp3",
  "bgmVolume": 0.3,
  "bgmSilenceRange": [
    1305,
    1558
  ],
  "blackHoldFrames": 18,
  "shots": [
    {
      "id": "ep3-01-hook",
      "durationInFrames": 95,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "cozyNight",
        "camFrom": [
          0.22,
          2.02,
          4.35
        ],
        "camTo": [
          0.06,
          1.96,
          3.76
        ],
        "lookFrom": [
          0.0,
          1.62,
          -0.15
        ],
        "lookTo": [
          0.0,
          1.66,
          -0.15
        ],
        "fov": 38,
        "camEasing": "linear",
        "showTable": true,
        "actors": [
          {
            "id": "adik",
            "role": "adik",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "transferNotif",
            "blinkOffset": 16,
            "eyeLookY": -0.35,
            "headMotion": {
              "fromYaw": -0.06,
              "toYaw": 0.05,
              "fromPitch": 0.06,
              "toPitch": 0.14,
              "fromRoll": -0.03,
              "toRoll": 0.05,
              "startFrame": 12,
              "endFrame": 85
            }
          }
        ]
      }
    },
    {
      "id": "ep3-02-notif-bank",
      "durationInFrames": 65,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "cozyNight",
        "camFrom": [
          0.18,
          4.95,
          1.35
        ],
        "camTo": [
          0.0,
          4.08,
          0.85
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
        "camEasing": "linear",
        "phoneScreenMode": "transferNotif",
        "actors": []
      }
    },
    {
      "id": "ep3-03-tanya-kakak",
      "durationInFrames": 96,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "cozyNight",
        "camFrom": [
          -0.14,
          1.94,
          3.35
        ],
        "camTo": [
          0.04,
          1.94,
          2.84
        ],
        "lookFrom": [
          0.0,
          1.7,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.74,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": false,
        "actors": [
          {
            "id": "adik",
            "role": "adik",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "holdPhoneEar",
            "heldPhoneScreen": "callActive",
            "blinkOffset": 28,
            "eyeLookX": 0.22,
            "headMotion": {
              "fromYaw": 0.05,
              "toYaw": -0.09,
              "fromPitch": 0.02,
              "toPitch": -0.04,
              "fromRoll": -0.03,
              "toRoll": 0.08,
              "startFrame": 14,
              "endFrame": 86
            }
          }
        ]
      }
    },
    {
      "id": "ep3-04-kakak-bonus",
      "durationInFrames": 116,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "warmMorning",
        "camFrom": [
          0.18,
          1.96,
          3.72
        ],
        "camTo": [
          0.02,
          1.94,
          3.12
        ],
        "lookFrom": [
          0.0,
          1.68,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.72,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": true,
        "actors": [
          {
            "id": "kakak",
            "role": "kakakOffice",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "holdPhoneEar",
            "heldPhoneScreen": "callActive",
            "blinkOffset": 20,
            "speakingWindows": [
              [
                2,
                46
              ],
              [
                48,
                102
              ]
            ],
            "headMotion": {
              "fromYaw": -0.08,
              "toYaw": 0.08,
              "fromPitch": -0.02,
              "toPitch": 0.04,
              "fromRoll": -0.04,
              "toRoll": 0.06,
              "startFrame": 8,
              "endFrame": 100
            }
          }
        ]
      }
    },
    {
      "id": "ep3-05-kalender-2tahun",
      "durationInFrames": 139,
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
          27,
          29
        ],
        "calendarActiveDay": 28,
        "actors": []
      }
    },
    {
      "id": "ep3-06-adik-percaya",
      "durationInFrames": 84,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "warmMorning",
        "camFrom": [
          0.16,
          1.94,
          3.4
        ],
        "camTo": [
          0.0,
          1.92,
          2.88
        ],
        "lookFrom": [
          0.0,
          1.68,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.72,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": true,
        "actors": [
          {
            "id": "adik",
            "role": "adik",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "restTable",
            "blinkOffset": 12,
            "headMotion": {
              "fromYaw": -0.06,
              "toYaw": 0.06,
              "fromPitch": -0.04,
              "toPitch": 0.05,
              "fromRoll": -0.03,
              "toRoll": 0.04,
              "startFrame": 10,
              "endFrame": 72
            }
          }
        ]
      }
    },
    {
      "id": "ep3-07-lancar-banget",
      "durationInFrames": 106,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "warmMorning",
        "camFrom": [
          -0.2,
          2.0,
          4.05
        ],
        "camTo": [
          -0.02,
          1.94,
          3.38
        ],
        "lookFrom": [
          0.0,
          1.66,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.7,
          -0.22
        ],
        "fov": 37,
        "camEasing": "linear",
        "showTable": true,
        "actors": [
          {
            "id": "kakak",
            "role": "kakakOffice",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "gentleTalk",
            "blinkOffset": 34,
            "headMotion": {
              "fromYaw": 0.08,
              "toYaw": -0.08,
              "fromPitch": -0.02,
              "toPitch": 0.03,
              "startFrame": 12,
              "endFrame": 94
            }
          }
        ]
      }
    },
    {
      "id": "ep3-08-malam-hujan",
      "durationInFrames": 159,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "rainyKos",
        "lighting": "overcastRain",
        "camFrom": [
          -0.28,
          2.04,
          4.75
        ],
        "camTo": [
          -0.06,
          1.94,
          3.92
        ],
        "lookFrom": [
          0.0,
          1.56,
          -0.15
        ],
        "lookTo": [
          0.0,
          1.54,
          -0.15
        ],
        "fov": 38,
        "camEasing": "inOutQuad",
        "showTable": true,
        "showHelmetOnDesk": true,
        "actors": [
          {
            "id": "adik",
            "role": "adikTeal",
            "position": [
              -0.18,
              0.0,
              -0.32
            ],
            "rotationY": 0.14,
            "mood": "neutral",
            "armPose": "sadDown",
            "blinkOffset": 18,
            "eyeLookX": 0.35,
            "headMotion": {
              "fromYaw": -0.2,
              "toYaw": 0.22,
              "fromPitch": 0.02,
              "toPitch": 0.12,
              "startFrame": 16,
              "endFrame": 130
            }
          }
        ]
      }
    },
    {
      "id": "ep3-09-kamar-gelap",
      "durationInFrames": 108,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "rainyKos",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.24,
          1.98,
          3.65
        ],
        "camTo": [
          0.02,
          1.9,
          2.98
        ],
        "lookFrom": [
          0.0,
          1.62,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.66,
          -0.22
        ],
        "fov": 36,
        "camEasing": "inOutQuad",
        "showTable": true,
        "showHelmetOnDesk": true,
        "actors": [
          {
            "id": "adik",
            "role": "adikTeal",
            "position": [
              -0.08,
              0.0,
              -0.24
            ],
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 58,
              "mood": "shock"
            },
            "armPose": "sadDown",
            "blinkOffset": 38,
            "eyeLookX": 0.55,
            "headMotion": {
              "fromYaw": -0.12,
              "toYaw": 0.18,
              "fromPitch": 0.06,
              "toPitch": -0.02,
              "startFrame": 14,
              "endFrame": 94
            }
          }
        ]
      }
    },
    {
      "id": "ep3-10-jaket-ojol",
      "durationInFrames": 126,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "wetJacketDoor",
        "lighting": "overcastRain",
        "camFrom": [
          0.22,
          0.92,
          5.95
        ],
        "camTo": [
          0.0,
          0.72,
          4.9
        ],
        "lookFrom": [
          0.0,
          0.74,
          -0.1
        ],
        "lookTo": [
          0.0,
          0.68,
          -0.1
        ],
        "fov": 38,
        "camEasing": "linear",
        "actors": []
      }
    },
    {
      "id": "ep3-11-buku-catatan",
      "durationInFrames": 92,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "shiftNotebook",
        "lighting": "cozyNight",
        "camFrom": [
          0.16,
          7.15,
          1.48
        ],
        "camTo": [
          -0.06,
          6.25,
          1.08
        ],
        "lookFrom": [
          0.02,
          0.04,
          0.1
        ],
        "lookTo": [
          -0.1,
          0.04,
          0.16
        ],
        "fov": 38,
        "camEasing": "inOutQuad",
        "actors": []
      }
    },
    {
      "id": "ep3-12-shift-malam",
      "durationInFrames": 154,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "shiftNotebook",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.06,
          6.15,
          1.04
        ],
        "camTo": [
          -0.12,
          5.55,
          0.86
        ],
        "lookFrom": [
          -0.12,
          0.04,
          0.18
        ],
        "lookTo": [
          -0.12,
          0.04,
          0.28
        ],
        "fov": 38,
        "camEasing": "linear",
        "actors": []
      }
    },
    {
      "id": "ep3-13-twist-kakak",
      "durationInFrames": 140,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "rainyKos",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.12,
          1.92,
          3.35
        ],
        "camTo": [
          0.0,
          1.92,
          2.74
        ],
        "lookFrom": [
          0.0,
          1.64,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.68,
          -0.22
        ],
        "fov": 35,
        "camEasing": "linear",
        "showTable": false,
        "actors": [
          {
            "id": "kakak",
            "role": "kakakOjol",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "sad",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 22,
            "speakingWindows": [
              [
                5,
                53
              ],
              [
                65,
                130
              ]
            ],
            "headMotion": {
              "fromYaw": -0.06,
              "toYaw": 0.04,
              "fromPitch": 0.08,
              "toPitch": -0.02,
              "fromRoll": 0.04,
              "toRoll": -0.08,
              "startFrame": 12,
              "endFrame": 128
            }
          }
        ]
      }
    },
    {
      "id": "ep3-14-adik-syok",
      "durationInFrames": 106,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "rainyKos",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.1,
          1.92,
          3.22
        ],
        "camTo": [
          0.0,
          1.92,
          2.68
        ],
        "lookFrom": [
          0.0,
          1.64,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.7,
          -0.22
        ],
        "fov": 35,
        "camEasing": "linear",
        "showTable": false,
        "actors": [
          {
            "id": "adik",
            "role": "adikTeal",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "sad",
            "moodAfter": {
              "atLocalFrame": 38,
              "mood": "shock"
            },
            "armPose": "sadDown",
            "teary": true,
            "blinkOffset": 44,
            "headMotion": {
              "fromPitch": 0.14,
              "toPitch": -0.02,
              "fromRoll": -0.02,
              "toRoll": 0.06,
              "startFrame": 12,
              "endFrame": 94
            }
          }
        ]
      }
    },
    {
      "id": "ep3-15-flashback-kakak",
      "durationInFrames": 135,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "rainyKos",
        "lighting": "nightFlashback",
        "camFrom": [
          0.24,
          2.02,
          4.35
        ],
        "camTo": [
          0.04,
          1.92,
          3.6
        ],
        "lookFrom": [
          0.0,
          1.5,
          -0.1
        ],
        "lookTo": [
          0.0,
          1.48,
          -0.1
        ],
        "fov": 37,
        "camEasing": "linear",
        "showTable": true,
        "showHelmetOnDesk": true,
        "actors": [
          {
            "id": "kakak",
            "role": "kakakOjol",
            "position": [
              -0.14,
              0.0,
              -0.24
            ],
            "mood": "sad",
            "armPose": "restTable",
            "teary": true,
            "blinkOffset": 30,
            "eyeLookY": -0.6,
            "bodyLeanX": 0.06,
            "headMotion": {
              "fromPitch": 0.12,
              "toPitch": 0.24,
              "fromRoll": 0.0,
              "toRoll": -0.06,
              "startFrame": 10,
              "endFrame": 110
            }
          }
        ]
      }
    },
    {
      "id": "ep3-16-tidak-ada-bonus",
      "durationInFrames": 82,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "wetJacketDoor",
        "lighting": "nightFlashback",
        "camFrom": [
          -0.14,
          0.96,
          5.25
        ],
        "camTo": [
          0.0,
          0.86,
          4.55
        ],
        "lookFrom": [
          0.0,
          0.95,
          -0.1
        ],
        "lookTo": [
          0.0,
          0.98,
          -0.1
        ],
        "fov": 36,
        "camEasing": "linear",
        "actors": []
      }
    },
    {
      "id": "ep3-17-senyum-kakak",
      "durationInFrames": 95,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "rainyKos",
        "lighting": "cozyNight",
        "camFrom": [
          -0.14,
          1.94,
          3.35
        ],
        "camTo": [
          0.0,
          1.94,
          2.86
        ],
        "lookFrom": [
          0.0,
          1.66,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.7,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": false,
        "actors": [
          {
            "id": "kakak",
            "role": "kakakOjol",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 14,
            "headMotion": {
              "fromYaw": -0.08,
              "toYaw": 0.06,
              "fromRoll": -0.04,
              "toRoll": 0.05,
              "startFrame": 8,
              "endFrame": 74
            }
          }
        ]
      }
    },
    {
      "id": "ep3-18-ending-hangat",
      "durationInFrames": 174,
      "transitionIn": "hard",
      "cameraPreset": "calmPush",
      "scene3d": {
        "set": "rainyKos",
        "lighting": "cozyNight",
        "camFrom": [
          -0.12,
          2.08,
          6.55
        ],
        "camTo": [
          -0.02,
          2.0,
          5.75
        ],
        "lookFrom": [
          0.0,
          1.54,
          -0.15
        ],
        "lookTo": [
          0.0,
          1.56,
          -0.15
        ],
        "fov": 38,
        "camEasing": "linear",
        "showTable": true,
        "showHelmetOnDesk": true,
        "actors": [
          {
            "id": "adik",
            "role": "adikTeal",
            "position": [
              -0.82,
              0.0,
              -0.22
            ],
            "rotationY": 0.22,
            "mood": "sad",
            "moodAfter": {
              "atLocalFrame": 96,
              "mood": "warm"
            },
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 18,
            "bodyLeanZ": -0.04,
            "headMotion": {
              "fromYaw": 0.0,
              "toYaw": 0.24,
              "fromPitch": 0.14,
              "toPitch": 0.0,
              "startFrame": 22,
              "endFrame": 135
            }
          },
          {
            "id": "kakak",
            "role": "kakakOjol",
            "position": [
              0.82,
              0.0,
              -0.22
            ],
            "rotationY": -0.22,
            "mood": "warm",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 42,
            "bodyLeanZ": 0.04,
            "headMotion": {
              "fromYaw": 0.0,
              "toYaw": -0.22,
              "fromRoll": 0.0,
              "toRoll": 0.06,
              "startFrame": 28,
              "endFrame": 140
            }
          }
        ]
      }
    }
  ],
  "words": [
    {
      "text": "TIAP",
      "startFrame": 9,
      "endFrame": 22,
      "highlight": false
    },
    {
      "text": "AKHIR",
      "startFrame": 22,
      "endFrame": 28,
      "highlight": false
    },
    {
      "text": "BULAN",
      "startFrame": 28,
      "endFrame": 57,
      "highlight": false
    },
    {
      "text": "ADIKNYA",
      "startFrame": 57,
      "endFrame": 69,
      "highlight": false
    },
    {
      "text": "SELALU",
      "startFrame": 69,
      "endFrame": 79,
      "highlight": false
    },
    {
      "text": "DAPAT",
      "startFrame": 79,
      "endFrame": 92,
      "highlight": false
    },
    {
      "text": "TRANSFERAN",
      "startFrame": 92,
      "endFrame": 103,
      "highlight": true
    },
    {
      "text": "TAMBAHAN",
      "startFrame": 103,
      "endFrame": 119,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 119,
      "endFrame": 126,
      "highlight": false
    },
    {
      "text": "KAKAKNYA",
      "startFrame": 126,
      "endFrame": 160,
      "highlight": false
    },
    {
      "text": "SETIAP",
      "startFrame": 160,
      "endFrame": 171,
      "highlight": false
    },
    {
      "text": "DITANYA",
      "startFrame": 171,
      "endFrame": 196,
      "highlight": false
    },
    {
      "text": "JAWABANNYA",
      "startFrame": 196,
      "endFrame": 215,
      "highlight": false
    },
    {
      "text": "SELALU",
      "startFrame": 215,
      "endFrame": 232,
      "highlight": false
    },
    {
      "text": "SAMA",
      "startFrame": 232,
      "endFrame": 256,
      "highlight": false
    },
    {
      "text": "TENANG",
      "startFrame": 256,
      "endFrame": 271,
      "highlight": false
    },
    {
      "text": "AJA",
      "startFrame": 271,
      "endFrame": 278,
      "highlight": false
    },
    {
      "text": "DEK",
      "startFrame": 278,
      "endFrame": 302,
      "highlight": false
    },
    {
      "text": "KAKAK",
      "startFrame": 302,
      "endFrame": 312,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 312,
      "endFrame": 316,
      "highlight": false
    },
    {
      "text": "DAPAT",
      "startFrame": 316,
      "endFrame": 327,
      "highlight": false
    },
    {
      "text": "BONUS",
      "startFrame": 327,
      "endFrame": 333,
      "highlight": true
    },
    {
      "text": "KANTOR",
      "startFrame": 333,
      "endFrame": 357,
      "highlight": false
    },
    {
      "text": "DUA",
      "startFrame": 376,
      "endFrame": 385,
      "highlight": false
    },
    {
      "text": "TAHUN",
      "startFrame": 385,
      "endFrame": 392,
      "highlight": true
    },
    {
      "text": "KULIAH",
      "startFrame": 392,
      "endFrame": 403,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 403,
      "endFrame": 407,
      "highlight": false
    },
    {
      "text": "PERANTAUAN",
      "startFrame": 407,
      "endFrame": 439,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 439,
      "endFrame": 448,
      "highlight": false
    },
    {
      "text": "PERNAH",
      "startFrame": 448,
      "endFrame": 462,
      "highlight": false
    },
    {
      "text": "TELAT",
      "startFrame": 462,
      "endFrame": 470,
      "highlight": true
    },
    {
      "text": "SEHARIPUN",
      "startFrame": 470,
      "endFrame": 498,
      "highlight": false
    },
    {
      "text": "ADIKNYA",
      "startFrame": 498,
      "endFrame": 511,
      "highlight": false
    },
    {
      "text": "PERCAYA",
      "startFrame": 511,
      "endFrame": 522,
      "highlight": true
    },
    {
      "text": "AJA",
      "startFrame": 522,
      "endFrame": 551,
      "highlight": false
    },
    {
      "text": "PIKIRNYA",
      "startFrame": 551,
      "endFrame": 582,
      "highlight": false
    },
    {
      "text": "KERJAAN",
      "startFrame": 582,
      "endFrame": 590,
      "highlight": false
    },
    {
      "text": "KAKAKNYA",
      "startFrame": 590,
      "endFrame": 604,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 604,
      "endFrame": 610,
      "highlight": false
    },
    {
      "text": "KOTA",
      "startFrame": 610,
      "endFrame": 623,
      "highlight": false
    },
    {
      "text": "PASTI",
      "startFrame": 623,
      "endFrame": 637,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 637,
      "endFrame": 644,
      "highlight": false
    },
    {
      "text": "LANCAR",
      "startFrame": 644,
      "endFrame": 654,
      "highlight": true
    },
    {
      "text": "BANGET",
      "startFrame": 654,
      "endFrame": 680,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 692,
      "endFrame": 707,
      "highlight": false
    },
    {
      "text": "SUATU",
      "startFrame": 707,
      "endFrame": 716,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 716,
      "endFrame": 725,
      "highlight": false
    },
    {
      "text": "HUJAN",
      "startFrame": 725,
      "endFrame": 733,
      "highlight": true
    },
    {
      "text": "DERAS",
      "startFrame": 733,
      "endFrame": 757,
      "highlight": false
    },
    {
      "text": "ADIKNYA",
      "startFrame": 757,
      "endFrame": 768,
      "highlight": false
    },
    {
      "text": "MAMPIR",
      "startFrame": 768,
      "endFrame": 781,
      "highlight": false
    },
    {
      "text": "MENDADAK",
      "startFrame": 781,
      "endFrame": 796,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 796,
      "endFrame": 800,
      "highlight": false
    },
    {
      "text": "KOS",
      "startFrame": 800,
      "endFrame": 804,
      "highlight": false
    },
    {
      "text": "KAKAKNYA",
      "startFrame": 804,
      "endFrame": 834,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 834,
      "endFrame": 845,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 845,
      "endFrame": 848,
      "highlight": false
    },
    {
      "text": "DIKUNCI",
      "startFrame": 848,
      "endFrame": 876,
      "highlight": false
    },
    {
      "text": "KAMARNYA",
      "startFrame": 876,
      "endFrame": 894,
      "highlight": false
    },
    {
      "text": "SEMPIT",
      "startFrame": 894,
      "endFrame": 911,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 911,
      "endFrame": 916,
      "highlight": false
    },
    {
      "text": "GELAP",
      "startFrame": 916,
      "endFrame": 942,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 942,
      "endFrame": 946,
      "highlight": false
    },
    {
      "text": "BELAKANG",
      "startFrame": 946,
      "endFrame": 956,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 956,
      "endFrame": 976,
      "highlight": false
    },
    {
      "text": "TERGANTUNG",
      "startFrame": 976,
      "endFrame": 990,
      "highlight": false
    },
    {
      "text": "JAKET",
      "startFrame": 990,
      "endFrame": 1000,
      "highlight": false
    },
    {
      "text": "OJEK",
      "startFrame": 1000,
      "endFrame": 1009,
      "highlight": true
    },
    {
      "text": "ONLINE",
      "startFrame": 1009,
      "endFrame": 1021,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1021,
      "endFrame": 1026,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 1026,
      "endFrame": 1038,
      "highlight": false
    },
    {
      "text": "BASAH",
      "startFrame": 1038,
      "endFrame": 1045,
      "highlight": true
    },
    {
      "text": "KUYUP",
      "startFrame": 1045,
      "endFrame": 1057,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1072,
      "endFrame": 1078,
      "highlight": false
    },
    {
      "text": "ATAS",
      "startFrame": 1078,
      "endFrame": 1084,
      "highlight": false
    },
    {
      "text": "MEJA",
      "startFrame": 1084,
      "endFrame": 1105,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 1105,
      "endFrame": 1111,
      "highlight": false
    },
    {
      "text": "BUKU",
      "startFrame": 1111,
      "endFrame": 1120,
      "highlight": false
    },
    {
      "text": "CATATAN",
      "startFrame": 1120,
      "endFrame": 1132,
      "highlight": false
    },
    {
      "text": "KECIL",
      "startFrame": 1132,
      "endFrame": 1160,
      "highlight": false
    },
    {
      "text": "SHIFT",
      "startFrame": 1160,
      "endFrame": 1172,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 1172,
      "endFrame": 1196,
      "highlight": true
    },
    {
      "text": "JAM",
      "startFrame": 1196,
      "endFrame": 1204,
      "highlight": false
    },
    {
      "text": "SEMBILAN",
      "startFrame": 1204,
      "endFrame": 1223,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 1223,
      "endFrame": 1232,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 1232,
      "endFrame": 1238,
      "highlight": false
    },
    {
      "text": "DUA",
      "startFrame": 1238,
      "endFrame": 1244,
      "highlight": false
    },
    {
      "text": "PAGI",
      "startFrame": 1244,
      "endFrame": 1268,
      "highlight": true
    },
    {
      "text": "SETIAP",
      "startFrame": 1268,
      "endFrame": 1285,
      "highlight": false
    },
    {
      "text": "HARI",
      "startFrame": 1285,
      "endFrame": 1302,
      "highlight": false
    },
    {
      "text": "JANGAN",
      "startFrame": 1319,
      "endFrame": 1331,
      "highlight": false
    },
    {
      "text": "BILANG",
      "startFrame": 1331,
      "endFrame": 1338,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 1338,
      "endFrame": 1350,
      "highlight": true
    },
    {
      "text": "YA",
      "startFrame": 1350,
      "endFrame": 1354,
      "highlight": false
    },
    {
      "text": "DEK",
      "startFrame": 1354,
      "endFrame": 1367,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1379,
      "endFrame": 1384,
      "highlight": false
    },
    {
      "text": "PENTING",
      "startFrame": 1384,
      "endFrame": 1403,
      "highlight": false
    },
    {
      "text": "KULIAHMU",
      "startFrame": 1403,
      "endFrame": 1418,
      "highlight": true
    },
    {
      "text": "SELESAI",
      "startFrame": 1418,
      "endFrame": 1428,
      "highlight": false
    },
    {
      "text": "DULU",
      "startFrame": 1428,
      "endFrame": 1444,
      "highlight": false
    },
    {
      "text": "SOAL",
      "startFrame": 1458,
      "endFrame": 1478,
      "highlight": false
    },
    {
      "text": "CAPEK",
      "startFrame": 1478,
      "endFrame": 1505,
      "highlight": true
    },
    {
      "text": "KAKAK",
      "startFrame": 1505,
      "endFrame": 1514,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 1514,
      "endFrame": 1524,
      "highlight": false
    },
    {
      "text": "KUAT",
      "startFrame": 1524,
      "endFrame": 1545,
      "highlight": true
    },
    {
      "text": "DUA",
      "startFrame": 1565,
      "endFrame": 1572,
      "highlight": false
    },
    {
      "text": "TAHUN",
      "startFrame": 1572,
      "endFrame": 1586,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1586,
      "endFrame": 1594,
      "highlight": false
    },
    {
      "text": "KIRA",
      "startFrame": 1594,
      "endFrame": 1606,
      "highlight": false
    },
    {
      "text": "KAKAKNYA",
      "startFrame": 1606,
      "endFrame": 1620,
      "highlight": false
    },
    {
      "text": "SELALU",
      "startFrame": 1620,
      "endFrame": 1639,
      "highlight": false
    },
    {
      "text": "DAPAT",
      "startFrame": 1639,
      "endFrame": 1646,
      "highlight": false
    },
    {
      "text": "BONUS",
      "startFrame": 1646,
      "endFrame": 1655,
      "highlight": false
    },
    {
      "text": "KANTOR",
      "startFrame": 1655,
      "endFrame": 1682,
      "highlight": false
    },
    {
      "text": "PADAHAL",
      "startFrame": 1682,
      "endFrame": 1708,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1708,
      "endFrame": 1716,
      "highlight": false
    },
    {
      "text": "PERNAH",
      "startFrame": 1716,
      "endFrame": 1730,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 1730,
      "endFrame": 1735,
      "highlight": false
    },
    {
      "text": "BONUS",
      "startFrame": 1735,
      "endFrame": 1764,
      "highlight": true
    },
    {
      "text": "YANG",
      "startFrame": 1764,
      "endFrame": 1771,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 1771,
      "endFrame": 1783,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 1783,
      "endFrame": 1790,
      "highlight": false
    },
    {
      "text": "SEORANG",
      "startFrame": 1790,
      "endFrame": 1800,
      "highlight": false
    },
    {
      "text": "KAKAK",
      "startFrame": 1800,
      "endFrame": 1829,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1829,
      "endFrame": 1832,
      "highlight": false
    },
    {
      "text": "DIAM-DIAM",
      "startFrame": 1832,
      "endFrame": 1853,
      "highlight": false
    },
    {
      "text": "JUAL",
      "startFrame": 1853,
      "endFrame": 1862,
      "highlight": false
    },
    {
      "text": "WAKTU",
      "startFrame": 1862,
      "endFrame": 1870,
      "highlight": false
    },
    {
      "text": "TIDURNYA",
      "startFrame": 1870,
      "endFrame": 1901,
      "highlight": true
    },
    {
      "text": "SUPAYA",
      "startFrame": 1901,
      "endFrame": 1913,
      "highlight": false
    },
    {
      "text": "ADIKNYA",
      "startFrame": 1913,
      "endFrame": 1926,
      "highlight": false
    },
    {
      "text": "BISA",
      "startFrame": 1926,
      "endFrame": 1932,
      "highlight": false
    },
    {
      "text": "TIDUR",
      "startFrame": 1932,
      "endFrame": 1943,
      "highlight": false
    },
    {
      "text": "TENANG",
      "startFrame": 1943,
      "endFrame": 1963,
      "highlight": true
    }
  ],
  "sfxCues": [
    {
      "id": "ep3-notif",
      "src": "assets/transferan-kakak/sfx/notif_ping.mp3",
      "startFrame": 94,
      "durationInFrames": 48,
      "volume": 0.65
    },
    {
      "id": "ep3-marker",
      "src": "assets/transferan-kakak/sfx/marker_circle.mp3",
      "startFrame": 388,
      "durationInFrames": 48,
      "volume": 0.78
    },
    {
      "id": "ep3-rain-act2",
      "src": "assets/transferan-kakak/sfx/heavy_rain.mp3",
      "startFrame": 680,
      "durationInFrames": 625,
      "volume": 0.72
    },
    {
      "id": "ep3-door",
      "src": "assets/transferan-kakak/sfx/door_creak.mp3",
      "startFrame": 835,
      "durationInFrames": 66,
      "volume": 0.8
    },
    {
      "id": "ep3-drip-1",
      "src": "assets/transferan-kakak/sfx/water_drip.mp3",
      "startFrame": 948,
      "durationInFrames": 110,
      "volume": 0.85
    },
    {
      "id": "ep3-notebook",
      "src": "assets/transferan-kakak/sfx/notebook_page.mp3",
      "startFrame": 1072,
      "durationInFrames": 54,
      "volume": 0.75
    },
    {
      "id": "ep3-rain-aftermath",
      "src": "assets/transferan-kakak/sfx/heavy_rain.mp3",
      "startFrame": 1560,
      "durationInFrames": 460,
      "volume": 0.52
    },
    {
      "id": "ep3-drip-2",
      "src": "assets/transferan-kakak/sfx/water_drip.mp3",
      "startFrame": 1688,
      "durationInFrames": 76,
      "volume": 0.68
    }
  ]
};
