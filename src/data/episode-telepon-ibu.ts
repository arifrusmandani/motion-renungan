import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 2 Final: "TELEPON IBU — SELALU DUA MENIT" (70.4s @ 30fps, 17 Shot 3D Cel-Shaded V2).
 * - Karakter V2: eye catchlights, tatapan mata dinamis, mata berkaca-kaca, kerah & rambut side-part,
 *   hijab berlapis dengan ciput & juntai bahu, headMotion keyframed, dan koreografi lengan memegang HP 3D.
 * - Set 3D baru: Kamar Kos Malam (bokeh kota + lampu belajar), Ruang Tamu Kampung Malam (jam dinding 20:00
 *   berdetak + bulan sabit), dan Smartphone 3D dengan 5 layar hidup animasi (Call, Ended, Call Log, Timer 02:00).
 */
export const EPISODE_TELEPON_IBU: EpisodeConfig = {
  "id": "TeleponIbu",
  "title": {
    "line1": "TELEPON IBU",
    "line2": "SELALU DUA MENIT"
  },
  "voSrc": "assets/telepon-ibu/vo.mp3",
  "bgmSrc": "assets/telepon-ibu/bgm.mp3",
  "bgmVolume": 0.22,
  "bgmSilenceRange": [
    1366,
    1698
  ],
  "blackHoldFrames": 18,
  "shots": [
    {
      "id": "ep2-01-hook",
      "durationInFrames": 105,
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
          0.08,
          1.98,
          3.78
        ],
        "lookFrom": [
          0.0,
          1.65,
          -0.15
        ],
        "lookTo": [
          0.0,
          1.7,
          -0.15
        ],
        "fov": 38,
        "camEasing": "linear",
        "showTable": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "holdPhoneEar",
            "heldPhoneScreen": "callActive",
            "blinkOffset": 14,
            "headMotion": {
              "fromYaw": -0.05,
              "toYaw": 0.08,
              "fromPitch": 0.02,
              "toPitch": -0.03,
              "fromRoll": -0.03,
              "toRoll": 0.06,
              "startFrame": 12,
              "endFrame": 90
            }
          }
        ]
      }
    },
    {
      "id": "ep2-02-aneh",
      "durationInFrames": 147,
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
          2.82
        ],
        "lookFrom": [
          0.0,
          1.72,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.78,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "moodAfter": {
              "atLocalFrame": 48,
              "mood": "neutral"
            },
            "armPose": "holdPhoneEar",
            "heldPhoneScreen": "callActive",
            "blinkOffset": 30,
            "eyeLookX": 0.25,
            "headMotion": {
              "fromYaw": 0.04,
              "toYaw": -0.1,
              "fromPitch": 0.0,
              "toPitch": 0.06,
              "fromRoll": 0.0,
              "toRoll": 0.09,
              "startFrame": 35,
              "endFrame": 125
            }
          }
        ]
      }
    },
    {
      "id": "ep2-03-ibu-sibuk",
      "durationInFrames": 96,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungLivingRoom",
        "lighting": "cozyNight",
        "camFrom": [
          0.18,
          1.98,
          4.48
        ],
        "camTo": [
          0.04,
          1.94,
          3.85
        ],
        "lookFrom": [
          0.05,
          1.66,
          -0.2
        ],
        "lookTo": [
          0.02,
          1.7,
          -0.2
        ],
        "fov": 38,
        "camEasing": "linear",
        "showTable": true,
        "showClock": true,
        "actors": [
          {
            "id": "ibu",
            "role": "ibu",
            "position": [
              -0.08,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "moodAfter": {
              "atLocalFrame": 56,
              "mood": "sad"
            },
            "armPose": "hangUpPhone",
            "heldPhoneScreen": "callEnded",
            "heldPhoneEndAtFrame": 76,
            "blinkOffset": 18,
            "speakingWindows": [
              [
                4,
                88
              ]
            ],
            "headMotion": {
              "fromYaw": 0.04,
              "toYaw": -0.14,
              "fromPitch": -0.02,
              "toPitch": 0.18,
              "fromRoll": -0.04,
              "toRoll": 0.04,
              "startFrame": 45,
              "endFrame": 88
            }
          }
        ]
      }
    },
    {
      "id": "ep2-04-klik-mati",
      "durationInFrames": 76,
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
          4.15,
          0.88
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.05
        ],
        "lookTo": [
          0.0,
          0.05,
          0.05
        ],
        "fov": 36,
        "camEasing": "linear",
        "phoneScreenMode": "callEnded",
        "phoneEndAtFrame": 12,
        "actors": []
      }
    },
    {
      "id": "ep2-05-kalender",
      "durationInFrames": 101,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "calendarWall",
        "lighting": "cozyNight",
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
          1,
          8,
          15,
          22
        ],
        "calendarActiveDay": 29,
        "actors": []
      }
    },
    {
      "id": "ep2-06-call-log",
      "durationInFrames": 112,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "cozyNight",
        "camFrom": [
          -0.22,
          4.85,
          1.4
        ],
        "camTo": [
          0.02,
          3.98,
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
        "fov": 36,
        "camEasing": "linear",
        "phoneScreenMode": "callLog",
        "actors": []
      }
    },
    {
      "id": "ep2-07-pamit-duluan",
      "durationInFrames": 81,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "cozyNight",
        "camFrom": [
          0.16,
          1.94,
          3.35
        ],
        "camTo": [
          0.02,
          1.88,
          2.86
        ],
        "lookFrom": [
          0.0,
          1.68,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.62,
          -0.2
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 22,
              "mood": "sad"
            },
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "callEnded",
            "heldPhoneEndAtFrame": 18,
            "blinkOffset": 10,
            "eyeLookY": -0.55,
            "headMotion": {
              "fromYaw": 0.0,
              "toYaw": 0.08,
              "fromPitch": 0.0,
              "toPitch": 0.24,
              "fromRoll": 0.0,
              "toRoll": -0.05,
              "startFrame": 16,
              "endFrame": 68
            }
          }
        ]
      }
    },
    {
      "id": "ep2-08-mulai-dingin",
      "durationInFrames": 95,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "cozyNight",
        "camFrom": [
          -0.22,
          1.96,
          3.55
        ],
        "camTo": [
          -0.04,
          1.92,
          3.05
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
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 45,
              "mood": "sad"
            },
            "armPose": "sadDown",
            "blinkOffset": 42,
            "eyeLookX": -0.65,
            "bodyLeanX": 0.05,
            "headMotion": {
              "fromYaw": 0.06,
              "toYaw": -0.24,
              "fromPitch": 0.04,
              "toPitch": 0.14,
              "fromRoll": 0.0,
              "toRoll": -0.06,
              "startFrame": 10,
              "endFrame": 80
            }
          }
        ]
      }
    },
    {
      "id": "ep2-09-ibu-sendiri",
      "durationInFrames": 112,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungLivingRoom",
        "lighting": "cozyNight",
        "camFrom": [
          0.35,
          2.08,
          4.75
        ],
        "camTo": [
          0.1,
          1.98,
          4.02
        ],
        "lookFrom": [
          0.0,
          1.62,
          -0.25
        ],
        "lookTo": [
          0.0,
          1.65,
          -0.25
        ],
        "fov": 38,
        "camEasing": "linear",
        "showTable": true,
        "showClock": true,
        "phoneScreenMode": "off",
        "actors": [
          {
            "id": "ibu",
            "role": "ibu",
            "position": [
              -0.22,
              0.0,
              -0.35
            ],
            "rotationY": 0.16,
            "mood": "neutral",
            "armPose": "claspHands",
            "blinkOffset": 24,
            "headMotion": {
              "fromYaw": 0.12,
              "toYaw": -0.08,
              "fromPitch": 0.06,
              "toPitch": 0.16,
              "startFrame": 15,
              "endFrame": 95
            }
          }
        ]
      }
    },
    {
      "id": "ep2-10-pulang-lebaran",
      "durationInFrames": 119,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungLivingRoom",
        "lighting": "cozyNight",
        "camFrom": [
          -0.32,
          2.04,
          4.65
        ],
        "camTo": [
          -0.08,
          1.96,
          3.88
        ],
        "lookFrom": [
          0.0,
          1.56,
          -0.15
        ],
        "lookTo": [
          0.0,
          1.5,
          -0.15
        ],
        "fov": 38,
        "camEasing": "inOutQuad",
        "showTable": true,
        "showClock": true,
        "phoneScreenMode": "timerReveal",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              -0.15,
              0.0,
              -0.35
            ],
            "mood": "neutral",
            "armPose": "sadDown",
            "blinkOffset": 8,
            "headMotion": {
              "fromYaw": -0.22,
              "toYaw": 0.12,
              "fromPitch": 0.0,
              "toPitch": 0.18,
              "startFrame": 18,
              "endFrame": 95
            }
          }
        ]
      }
    },
    {
      "id": "ep2-11-lihat-hp",
      "durationInFrames": 120,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungLivingRoom",
        "lighting": "cozyNight",
        "camFrom": [
          0.32,
          2.15,
          3.55
        ],
        "camTo": [
          0.08,
          1.72,
          2.48
        ],
        "lookFrom": [
          0.02,
          1.05,
          0.35
        ],
        "lookTo": [
          0.05,
          0.72,
          0.72
        ],
        "fov": 36,
        "camEasing": "inOutQuad",
        "showTable": true,
        "showClock": false,
        "phoneScreenMode": "timerReveal",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              -0.18,
              0.0,
              -0.38
            ],
            "mood": "neutral",
            "moodAfter": {
              "atLocalFrame": 68,
              "mood": "shock"
            },
            "armPose": "restTable",
            "blinkOffset": 36,
            "eyeLookY": -0.75,
            "bodyLeanX": 0.08,
            "headMotion": {
              "fromPitch": 0.14,
              "toPitch": 0.3,
              "fromYaw": 0.08,
              "toYaw": 0.02,
              "startFrame": 10,
              "endFrame": 96
            }
          }
        ]
      }
    },
    {
      "id": "ep2-12a-pengingat",
      "durationInFrames": 130,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "cozyNight",
        "camFrom": [
          0.28,
          5.25,
          1.48
        ],
        "camTo": [
          0.02,
          4.35,
          0.96
        ],
        "lookFrom": [
          0.0,
          0.05,
          -0.05
        ],
        "lookTo": [
          0.0,
          0.05,
          -0.02
        ],
        "fov": 36,
        "camEasing": "inOutQuad",
        "phoneScreenMode": "timerReveal",
        "actors": []
      }
    },
    {
      "id": "ep2-12b-timer-2menit",
      "durationInFrames": 106,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.04,
          3.85,
          0.95
        ],
        "camTo": [
          0.0,
          3.25,
          0.62
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.12
        ],
        "lookTo": [
          0.0,
          0.05,
          0.14
        ],
        "fov": 34,
        "camEasing": "linear",
        "phoneScreenMode": "timerReveal",
        "actors": []
      }
    },
    {
      "id": "ep2-13-twist-ibu",
      "durationInFrames": 164,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungLivingRoom",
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
          1.62,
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
        "showClock": false,
        "actors": [
          {
            "id": "ibu",
            "role": "ibu",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "sad",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 20,
            "speakingWindows": [
              [
                6,
                84
              ],
              [
                94,
                152
              ]
            ],
            "headMotion": {
              "fromYaw": -0.06,
              "toYaw": 0.04,
              "fromPitch": 0.06,
              "toPitch": -0.02,
              "fromRoll": 0.04,
              "toRoll": -0.09,
              "startFrame": 12,
              "endFrame": 140
            }
          }
        ]
      }
    },
    {
      "id": "ep2-14-anak-syok",
      "durationInFrames": 160,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungLivingRoom",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.1,
          1.92,
          3.22
        ],
        "camTo": [
          0.0,
          1.92,
          2.66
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
        "showClock": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "sad",
            "moodAfter": {
              "atLocalFrame": 46,
              "mood": "shock"
            },
            "armPose": "sadDown",
            "teary": true,
            "blinkOffset": 46,
            "headMotion": {
              "fromPitch": 0.16,
              "toPitch": -0.02,
              "fromRoll": -0.02,
              "toRoll": 0.06,
              "startFrame": 18,
              "endFrame": 120
            }
          }
        ]
      }
    },
    {
      "id": "ep2-15-flashback-ibu",
      "durationInFrames": 145,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "kampungLivingRoom",
        "lighting": "nightFlashback",
        "camFrom": [
          0.24,
          2.02,
          4.25
        ],
        "camTo": [
          0.04,
          1.92,
          3.55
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
        "showClock": true,
        "phoneScreenMode": "timerTicking",
        "actors": [
          {
            "id": "ibu",
            "role": "ibu",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "sad",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 30,
            "eyeLookY": -0.65,
            "headMotion": {
              "fromPitch": 0.12,
              "toPitch": 0.24,
              "fromRoll": 0.0,
              "toRoll": -0.06,
              "startFrame": 10,
              "endFrame": 115
            }
          }
        ]
      }
    },
    {
      "id": "ep2-16-rumah-sepi",
      "durationInFrames": 103,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kampungLivingRoom",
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
        "showClock": false,
        "actors": [
          {
            "id": "ibu",
            "role": "ibu",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "warm",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 12,
            "headMotion": {
              "fromYaw": -0.08,
              "toYaw": 0.06,
              "fromRoll": -0.04,
              "toRoll": 0.05,
              "startFrame": 10,
              "endFrame": 85
            }
          }
        ]
      }
    },
    {
      "id": "ep2-17-ending-hangat",
      "durationInFrames": 174,
      "transitionIn": "hard",
      "cameraPreset": "calmPush",
      "scene3d": {
        "set": "kampungLivingRoom",
        "lighting": "cozyNight",
        "camFrom": [
          -0.14,
          2.08,
          6.15
        ],
        "camTo": [
          -0.02,
          1.98,
          5.25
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
        "showClock": true,
        "phoneScreenMode": "off",
        "phoneFaceDown": true,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantauTeal",
            "position": [
              -0.82,
              0.0,
              -0.22
            ],
            "rotationY": 0.22,
            "mood": "sad",
            "moodAfter": {
              "atLocalFrame": 92,
              "mood": "warm"
            },
            "armPose": "placePhoneDown",
            "teary": true,
            "blinkOffset": 18,
            "bodyLeanZ": -0.04,
            "headMotion": {
              "fromYaw": 0.0,
              "toYaw": 0.24,
              "fromPitch": 0.14,
              "toPitch": 0.0,
              "startFrame": 24,
              "endFrame": 135
            }
          },
          {
            "id": "ibu",
            "role": "ibu",
            "position": [
              0.82,
              0.0,
              -0.22
            ],
            "rotationY": -0.22,
            "mood": "warm",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 44,
            "bodyLeanZ": 0.04,
            "headMotion": {
              "fromYaw": 0.0,
              "toYaw": -0.22,
              "fromRoll": 0.0,
              "toRoll": 0.06,
              "startFrame": 30,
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
      "endFrame": 17,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 17,
      "endFrame": 26,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 26,
      "endFrame": 51,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 51,
      "endFrame": 65,
      "highlight": false
    },
    {
      "text": "SELALU",
      "startFrame": 65,
      "endFrame": 82,
      "highlight": false
    },
    {
      "text": "NELPON",
      "startFrame": 82,
      "endFrame": 95,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 107,
      "endFrame": 119,
      "highlight": false
    },
    {
      "text": "ANEHNYA",
      "startFrame": 119,
      "endFrame": 149,
      "highlight": false
    },
    {
      "text": "BARU",
      "startFrame": 149,
      "endFrame": 154,
      "highlight": false
    },
    {
      "text": "NGOBROL",
      "startFrame": 154,
      "endFrame": 165,
      "highlight": false
    },
    {
      "text": "DUA",
      "startFrame": 165,
      "endFrame": 170,
      "highlight": true
    },
    {
      "text": "MENIT",
      "startFrame": 170,
      "endFrame": 191,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 191,
      "endFrame": 203,
      "highlight": false
    },
    {
      "text": "PASTI",
      "startFrame": 203,
      "endFrame": 218,
      "highlight": false
    },
    {
      "text": "BURU-BURU",
      "startFrame": 218,
      "endFrame": 230,
      "highlight": false
    },
    {
      "text": "NUTUP",
      "startFrame": 230,
      "endFrame": 254,
      "highlight": true
    },
    {
      "text": "UDAH",
      "startFrame": 254,
      "endFrame": 264,
      "highlight": false
    },
    {
      "text": "DULU",
      "startFrame": 264,
      "endFrame": 273,
      "highlight": false
    },
    {
      "text": "YA",
      "startFrame": 273,
      "endFrame": 279,
      "highlight": false
    },
    {
      "text": "NAK",
      "startFrame": 279,
      "endFrame": 297,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 297,
      "endFrame": 304,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 304,
      "endFrame": 312,
      "highlight": false
    },
    {
      "text": "SIBUK",
      "startFrame": 312,
      "endFrame": 341,
      "highlight": true
    },
    {
      "text": "KLIK",
      "startFrame": 352,
      "endFrame": 366,
      "highlight": false
    },
    {
      "text": "TELEPON",
      "startFrame": 378,
      "endFrame": 395,
      "highlight": false
    },
    {
      "text": "MATI",
      "startFrame": 395,
      "endFrame": 424,
      "highlight": true
    },
    {
      "text": "TIGA",
      "startFrame": 424,
      "endFrame": 433,
      "highlight": false
    },
    {
      "text": "TAHUN",
      "startFrame": 433,
      "endFrame": 443,
      "highlight": true
    },
    {
      "text": "MERANTAU",
      "startFrame": 443,
      "endFrame": 472,
      "highlight": false
    },
    {
      "text": "SELALU",
      "startFrame": 472,
      "endFrame": 486,
      "highlight": false
    },
    {
      "text": "BEGITU",
      "startFrame": 486,
      "endFrame": 512,
      "highlight": false
    },
    {
      "text": "SETIAP",
      "startFrame": 512,
      "endFrame": 527,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 527,
      "endFrame": 541,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 541,
      "endFrame": 547,
      "highlight": false
    },
    {
      "text": "DELAPAN",
      "startFrame": 547,
      "endFrame": 556,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 556,
      "endFrame": 582,
      "highlight": false
    },
    {
      "text": "BELUM",
      "startFrame": 582,
      "endFrame": 592,
      "highlight": false
    },
    {
      "text": "SEMPAT",
      "startFrame": 592,
      "endFrame": 604,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 604,
      "endFrame": 616,
      "highlight": false
    },
    {
      "text": "CERITA",
      "startFrame": 616,
      "endFrame": 625,
      "highlight": false
    },
    {
      "text": "PANJANG",
      "startFrame": 625,
      "endFrame": 652,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 652,
      "endFrame": 662,
      "highlight": false
    },
    {
      "text": "UDAH",
      "startFrame": 662,
      "endFrame": 667,
      "highlight": false
    },
    {
      "text": "PAMIT",
      "startFrame": 667,
      "endFrame": 676,
      "highlight": true
    },
    {
      "text": "DULUAN",
      "startFrame": 676,
      "endFrame": 690,
      "highlight": false
    },
    {
      "text": "LAMA-LAMA",
      "startFrame": 709,
      "endFrame": 743,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 743,
      "endFrame": 752,
      "highlight": false
    },
    {
      "text": "MULAI",
      "startFrame": 752,
      "endFrame": 763,
      "highlight": false
    },
    {
      "text": "DINGIN",
      "startFrame": 763,
      "endFrame": 791,
      "highlight": true
    },
    {
      "text": "PIKIRNYA",
      "startFrame": 791,
      "endFrame": 817,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 817,
      "endFrame": 822,
      "highlight": false
    },
    {
      "text": "RUMAH",
      "startFrame": 822,
      "endFrame": 832,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 832,
      "endFrame": 841,
      "highlight": false
    },
    {
      "text": "MEMANG",
      "startFrame": 841,
      "endFrame": 848,
      "highlight": false
    },
    {
      "text": "SUDAH",
      "startFrame": 848,
      "endFrame": 856,
      "highlight": false
    },
    {
      "text": "PUNYA",
      "startFrame": 856,
      "endFrame": 863,
      "highlight": false
    },
    {
      "text": "KESIBUKAN",
      "startFrame": 863,
      "endFrame": 875,
      "highlight": false
    },
    {
      "text": "SENDIRI",
      "startFrame": 875,
      "endFrame": 901,
      "highlight": true
    },
    {
      "text": "SAMPAI",
      "startFrame": 913,
      "endFrame": 925,
      "highlight": false
    },
    {
      "text": "LEBARAN",
      "startFrame": 925,
      "endFrame": 935,
      "highlight": true
    },
    {
      "text": "KEMARIN",
      "startFrame": 935,
      "endFrame": 959,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 959,
      "endFrame": 971,
      "highlight": false
    },
    {
      "text": "PULANG",
      "startFrame": 971,
      "endFrame": 983,
      "highlight": false
    },
    {
      "text": "TANPA",
      "startFrame": 983,
      "endFrame": 990,
      "highlight": false
    },
    {
      "text": "KABAR",
      "startFrame": 990,
      "endFrame": 1002,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 1019,
      "endFrame": 1031,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 1031,
      "endFrame": 1050,
      "highlight": false
    },
    {
      "text": "MATANYA",
      "startFrame": 1050,
      "endFrame": 1066,
      "highlight": false
    },
    {
      "text": "TERTUJU",
      "startFrame": 1066,
      "endFrame": 1081,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 1081,
      "endFrame": 1086,
      "highlight": false
    },
    {
      "text": "HP",
      "startFrame": 1086,
      "endFrame": 1093,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 1093,
      "endFrame": 1105,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1105,
      "endFrame": 1110,
      "highlight": false
    },
    {
      "text": "MEJA",
      "startFrame": 1110,
      "endFrame": 1120,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1139,
      "endFrame": 1145,
      "highlight": false
    },
    {
      "text": "LAYAR",
      "startFrame": 1145,
      "endFrame": 1153,
      "highlight": false
    },
    {
      "text": "HP",
      "startFrame": 1153,
      "endFrame": 1160,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 1160,
      "endFrame": 1184,
      "highlight": false
    },
    {
      "text": "ADA",
      "startFrame": 1184,
      "endFrame": 1192,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 1192,
      "endFrame": 1204,
      "highlight": false
    },
    {
      "text": "PENGINGAT",
      "startFrame": 1204,
      "endFrame": 1218,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1218,
      "endFrame": 1223,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1223,
      "endFrame": 1232,
      "highlight": false
    },
    {
      "text": "PERNAH",
      "startFrame": 1232,
      "endFrame": 1242,
      "highlight": false
    },
    {
      "text": "DIHAPUS",
      "startFrame": 1242,
      "endFrame": 1276,
      "highlight": false
    },
    {
      "text": "TIMER",
      "startFrame": 1276,
      "endFrame": 1292,
      "highlight": true
    },
    {
      "text": "DUA",
      "startFrame": 1292,
      "endFrame": 1300,
      "highlight": false
    },
    {
      "text": "MENIT",
      "startFrame": 1300,
      "endFrame": 1321,
      "highlight": false
    },
    {
      "text": "SETIAP",
      "startFrame": 1321,
      "endFrame": 1337,
      "highlight": false
    },
    {
      "text": "MINGGU",
      "startFrame": 1337,
      "endFrame": 1345,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 1345,
      "endFrame": 1364,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 1380,
      "endFrame": 1390,
      "highlight": false
    },
    {
      "text": "TAKUT",
      "startFrame": 1390,
      "endFrame": 1399,
      "highlight": false
    },
    {
      "text": "GANGGU",
      "startFrame": 1399,
      "endFrame": 1408,
      "highlight": true
    },
    {
      "text": "WAKTU",
      "startFrame": 1408,
      "endFrame": 1418,
      "highlight": false
    },
    {
      "text": "ISTIRAHATMU",
      "startFrame": 1418,
      "endFrame": 1444,
      "highlight": false
    },
    {
      "text": "NAK",
      "startFrame": 1444,
      "endFrame": 1457,
      "highlight": false
    },
    {
      "text": "KAMU",
      "startFrame": 1469,
      "endFrame": 1478,
      "highlight": false
    },
    {
      "text": "KAN",
      "startFrame": 1478,
      "endFrame": 1483,
      "highlight": false
    },
    {
      "text": "CAPEK",
      "startFrame": 1483,
      "endFrame": 1498,
      "highlight": true
    },
    {
      "text": "KERJA",
      "startFrame": 1498,
      "endFrame": 1507,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1507,
      "endFrame": 1511,
      "highlight": false
    },
    {
      "text": "KOTA",
      "startFrame": 1511,
      "endFrame": 1526,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 1543,
      "endFrame": 1552,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 1552,
      "endFrame": 1560,
      "highlight": false
    },
    {
      "text": "MAU",
      "startFrame": 1560,
      "endFrame": 1565,
      "highlight": false
    },
    {
      "text": "DENGER",
      "startFrame": 1565,
      "endFrame": 1574,
      "highlight": false
    },
    {
      "text": "SUARAMU",
      "startFrame": 1574,
      "endFrame": 1589,
      "highlight": false
    },
    {
      "text": "SEBENTAR",
      "startFrame": 1589,
      "endFrame": 1627,
      "highlight": true
    },
    {
      "text": "ASAL",
      "startFrame": 1627,
      "endFrame": 1637,
      "highlight": false
    },
    {
      "text": "TAU",
      "startFrame": 1637,
      "endFrame": 1649,
      "highlight": false
    },
    {
      "text": "KAMU",
      "startFrame": 1649,
      "endFrame": 1656,
      "highlight": false
    },
    {
      "text": "SEHAT",
      "startFrame": 1656,
      "endFrame": 1685,
      "highlight": true
    },
    {
      "text": "TIGA",
      "startFrame": 1705,
      "endFrame": 1712,
      "highlight": false
    },
    {
      "text": "TAHUN",
      "startFrame": 1712,
      "endFrame": 1726,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1726,
      "endFrame": 1731,
      "highlight": false
    },
    {
      "text": "KIRA",
      "startFrame": 1731,
      "endFrame": 1746,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 1746,
      "endFrame": 1760,
      "highlight": false
    },
    {
      "text": "TERLALU",
      "startFrame": 1760,
      "endFrame": 1774,
      "highlight": false
    },
    {
      "text": "SIBUK",
      "startFrame": 1774,
      "endFrame": 1789,
      "highlight": true
    },
    {
      "text": "BUAT",
      "startFrame": 1789,
      "endFrame": 1792,
      "highlight": false
    },
    {
      "text": "DENGERIN",
      "startFrame": 1792,
      "endFrame": 1803,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1803,
      "endFrame": 1830,
      "highlight": false
    },
    {
      "text": "PADAHAL",
      "startFrame": 1830,
      "endFrame": 1861,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1861,
      "endFrame": 1866,
      "highlight": false
    },
    {
      "text": "RUMAH",
      "startFrame": 1866,
      "endFrame": 1873,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1873,
      "endFrame": 1878,
      "highlight": false
    },
    {
      "text": "SEPI",
      "startFrame": 1878,
      "endFrame": 1892,
      "highlight": true
    },
    {
      "text": "ITU",
      "startFrame": 1892,
      "endFrame": 1918,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 1918,
      "endFrame": 1929,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 1929,
      "endFrame": 1938,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 1938,
      "endFrame": 1942,
      "highlight": false
    },
    {
      "text": "NAHAN",
      "startFrame": 1942,
      "endFrame": 1952,
      "highlight": false
    },
    {
      "text": "RINDU",
      "startFrame": 1952,
      "endFrame": 1981,
      "highlight": true
    },
    {
      "text": "SUPAYA",
      "startFrame": 1981,
      "endFrame": 1992,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 1992,
      "endFrame": 1998,
      "highlight": false
    },
    {
      "text": "JADI",
      "startFrame": 1998,
      "endFrame": 2002,
      "highlight": false
    },
    {
      "text": "BEBAN",
      "startFrame": 2002,
      "endFrame": 2015,
      "highlight": true
    },
    {
      "text": "ANAKNYA",
      "startFrame": 2015,
      "endFrame": 2036,
      "highlight": false
    }
  ],
  "sfxCues": [
    {
      "id": "ep2-ring",
      "src": "assets/telepon-ibu/sfx/phone_ring.mp3",
      "startFrame": 14,
      "durationInFrames": 72,
      "volume": 0.72
    },
    {
      "id": "ep2-call-end-1",
      "src": "assets/telepon-ibu/sfx/call_end.mp3",
      "startFrame": 348,
      "durationInFrames": 42,
      "volume": 0.75
    },
    {
      "id": "ep2-marker",
      "src": "assets/telepon-ibu/sfx/marker_circle.mp3",
      "startFrame": 436,
      "durationInFrames": 45,
      "volume": 0.82
    },
    {
      "id": "ep2-clock-act2",
      "src": "assets/telepon-ibu/sfx/clock_tick.mp3",
      "startFrame": 512,
      "durationInFrames": 295,
      "volume": 0.85
    },
    {
      "id": "ep2-call-end-2",
      "src": "assets/telepon-ibu/sfx/call_end.mp3",
      "startFrame": 656,
      "durationInFrames": 42,
      "volume": 0.55
    },
    {
      "id": "ep2-crickets-act2",
      "src": "assets/telepon-ibu/sfx/night_crickets.mp3",
      "startFrame": 910,
      "durationInFrames": 400,
      "volume": 0.78
    },
    {
      "id": "ep2-phone-tap-1",
      "src": "assets/telepon-ibu/sfx/phone_tap.mp3",
      "startFrame": 1110,
      "durationInFrames": 45,
      "volume": 0.65
    },
    {
      "id": "ep2-clock-flashback",
      "src": "assets/telepon-ibu/sfx/clock_tick.mp3",
      "startFrame": 1700,
      "durationInFrames": 135,
      "volume": 0.82
    },
    {
      "id": "ep2-crickets-ending",
      "src": "assets/telepon-ibu/sfx/night_crickets.mp3",
      "startFrame": 1825,
      "durationInFrames": 270,
      "volume": 0.72
    }
  ]
};
