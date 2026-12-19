import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 4 Final: "VOICE NOTE ALMARHUM — JANGAN PULANG DULU" (73.1s @ 30fps, 23 Shot 3D Cel-Shaded + B4 Thriller Hybrid).
 * - Menggabungkan engine 3D Cel-Shaded V2 dengan aturan penyutradaraan horor B4 (directing-stickman-videos):
 *   First-Frame Audio Gate, 3-Second Visual Escalation, Horror Visibility Proof (23:40 vs 00:10), Voice Note
 *   perspektif speaker HP, dan Intentional AUDIO CUT saat twist pesan Kakak.
 * - 3 Set 3D baru khusus Ep 4 (Ep4Sets3D.tsx): Jalan Hutan Berkabut + Lampu Jalan Berkedip + Jembatan Lama,
 *   Warung Kopi 24 Jam Malam Terang + Teh Hangat Beruap, dan Flashback Jembatan Berkabut Halo Ibu.
 */
export const EPISODE_VOICE_NOTE_IBU: EpisodeConfig = {
  "id": "VoiceNoteIbu",
  "title": {
    "line1": "VOICE NOTE ALMARHUM",
    "line2": "JANGAN PULANG DULU"
  },
  "voSrc": "assets/voice-note-ibu/vo.mp3",
  "bgmSrc": "assets/voice-note-ibu/bgm.mp3",
  "bgmVolume": 0.85,
  "bgmSilenceRange": [
    1374,
    1636
  ],
  "blackHoldFrames": 18,
  "shots": [
    {
      "id": "ep4-01-hook-bertengkar",
      "durationInFrames": 88,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "cozyNight",
        "camFrom": [
          0.2,
          2.02,
          4.3
        ],
        "camTo": [
          0.04,
          1.96,
          3.72
        ],
        "lookFrom": [
          0.0,
          1.66,
          -0.18
        ],
        "lookTo": [
          0.0,
          1.7,
          -0.18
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
            "mood": "stern",
            "armPose": "hangUpPhone",
            "heldPhoneScreen": "callEnded",
            "heldPhoneEndAtFrame": 48,
            "blinkOffset": 14,
            "eyeLookX": -0.25,
            "headMotion": {
              "fromYaw": 0.08,
              "toYaw": -0.14,
              "fromPitch": -0.02,
              "toPitch": 0.08,
              "fromRoll": -0.04,
              "toRoll": 0.06,
              "startFrame": 10,
              "endFrame": 76
            }
          }
        ]
      }
    },
    {
      "id": "ep4-02-nekat-pulang",
      "durationInFrames": 82,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "kosRoom",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.14,
          1.94,
          3.25
        ],
        "camTo": [
          0.02,
          1.92,
          2.76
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
            "mood": "stern",
            "armPose": "sadDown",
            "blinkOffset": 30,
            "eyeLookX": 0.45,
            "headMotion": {
              "fromYaw": -0.12,
              "toYaw": 0.16,
              "fromPitch": 0.04,
              "toPitch": -0.04,
              "startFrame": 8,
              "endFrame": 72
            }
          }
        ]
      }
    },
    {
      "id": "ep4-03-jalan-hutan",
      "durationInFrames": 121,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "nightRoadFog",
        "lighting": "horrorFog",
        "camFrom": [
          0.18,
          1.85,
          3.85
        ],
        "camTo": [
          0.0,
          1.72,
          2.35
        ],
        "lookFrom": [
          0.0,
          1.18,
          -6.5
        ],
        "lookTo": [
          0.0,
          1.15,
          -7.8
        ],
        "fov": 40,
        "camEasing": "linear",
        "fogDensity": 0.85,
        "showBridgeAhead": true,
        "actors": []
      }
    },
    {
      "id": "ep4-04-tidak-mau-dengar",
      "durationInFrames": 117,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "nightRoadFog",
        "lighting": "horrorFog",
        "camFrom": [
          -0.18,
          1.96,
          3.45
        ],
        "camTo": [
          0.02,
          1.92,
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
        "fogDensity": 0.9,
        "showBridgeAhead": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "stern",
            "armPose": "sadDown",
            "blinkOffset": 20,
            "eyeLookX": -0.35,
            "headMotion": {
              "fromYaw": 0.12,
              "toYaw": -0.14,
              "fromPitch": 0.02,
              "toPitch": 0.08,
              "startFrame": 14,
              "endFrame": 100
            }
          }
        ]
      }
    },
    {
      "id": "ep4-05-hp-bergetar",
      "durationInFrames": 79,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "nightRoadFog",
        "lighting": "horrorFog",
        "camFrom": [
          0.16,
          1.96,
          3.4
        ],
        "camTo": [
          0.0,
          1.9,
          2.9
        ],
        "lookFrom": [
          0.0,
          1.66,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.6,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "fogDensity": 0.95,
        "showBridgeAhead": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "stern",
            "moodAfter": {
              "atLocalFrame": 36,
              "mood": "neutral"
            },
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "voiceNotePlay",
            "blinkOffset": 12,
            "eyeLookY": -0.55,
            "headMotion": {
              "fromPitch": 0.02,
              "toPitch": 0.24,
              "fromYaw": 0.0,
              "toYaw": 0.08,
              "startFrame": 18,
              "endFrame": 68
            }
          }
        ]
      }
    },
    {
      "id": "ep4-06-notif-vn",
      "durationInFrames": 70,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "horrorFog",
        "camFrom": [
          0.22,
          5.05,
          1.4
        ],
        "camTo": [
          0.02,
          4.3,
          0.95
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
        "fov": 36,
        "camEasing": "inOutQuad",
        "phoneScreenMode": "voiceNotePlay",
        "actors": []
      }
    },
    {
      "id": "ep4-07-vn-ibu-play",
      "durationInFrames": 154,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "cozyNight",
        "camFrom": [
          -0.08,
          4.18,
          0.92
        ],
        "camTo": [
          0.0,
          3.68,
          0.7
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.02
        ],
        "lookTo": [
          0.0,
          0.05,
          -0.02
        ],
        "fov": 35,
        "camEasing": "linear",
        "phoneScreenMode": "voiceNotePlay",
        "actors": []
      }
    },
    {
      "id": "ep4-08-jembatan-kabut",
      "durationInFrames": 70,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "nightRoadFog",
        "lighting": "horrorFog",
        "camFrom": [
          -0.12,
          1.72,
          2.25
        ],
        "camTo": [
          0.04,
          1.62,
          0.75
        ],
        "lookFrom": [
          0.0,
          1.25,
          -8.5
        ],
        "lookTo": [
          0.0,
          1.32,
          -8.8
        ],
        "fov": 38,
        "camEasing": "linear",
        "fogDensity": 1.35,
        "showBridgeAhead": true,
        "actors": []
      }
    },
    {
      "id": "ep4-09-anak-dengar-vn",
      "durationInFrames": 78,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "nightRoadFog",
        "lighting": "horrorFog",
        "camFrom": [
          0.14,
          1.94,
          3.25
        ],
        "camTo": [
          0.0,
          1.9,
          2.78
        ],
        "lookFrom": [
          0.0,
          1.66,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.68,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "fogDensity": 1.15,
        "showBridgeAhead": false,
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
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "voiceNotePlay",
            "blinkOffset": 24,
            "eyeLookY": -0.45,
            "headMotion": {
              "fromYaw": -0.08,
              "toYaw": 0.1,
              "fromPitch": 0.16,
              "toPitch": 0.06,
              "startFrame": 10,
              "endFrame": 68
            }
          }
        ]
      }
    },
    {
      "id": "ep4-10-tetap-melaju",
      "durationInFrames": 102,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "nightRoadFog",
        "lighting": "horrorFog",
        "camFrom": [
          -0.18,
          1.96,
          3.38
        ],
        "camTo": [
          0.02,
          1.92,
          2.82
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
        "fogDensity": 1.25,
        "showBridgeAhead": false,
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              0.0,
              0.0,
              -0.22
            ],
            "mood": "stern",
            "armPose": "sadDown",
            "blinkOffset": 18,
            "eyeLookX": 0.3,
            "headMotion": {
              "fromYaw": 0.12,
              "toYaw": -0.1,
              "fromRoll": -0.04,
              "toRoll": 0.05,
              "startFrame": 10,
              "endFrame": 88
            }
          }
        ]
      }
    },
    {
      "id": "ep4-11-kabut-pekat",
      "durationInFrames": 110,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "nightRoadFog",
        "lighting": "horrorFog",
        "camFrom": [
          0.12,
          1.68,
          1.95
        ],
        "camTo": [
          -0.04,
          1.56,
          0.15
        ],
        "lookFrom": [
          0.0,
          1.22,
          -8.5
        ],
        "lookTo": [
          0.0,
          1.26,
          -8.8
        ],
        "fov": 38,
        "camEasing": "linear",
        "fogDensity": 1.85,
        "showBridgeAhead": true,
        "actors": []
      }
    },
    {
      "id": "ep4-12-sinyal-hilang",
      "durationInFrames": 74,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "horrorFog",
        "camFrom": [
          -0.18,
          4.9,
          1.32
        ],
        "camTo": [
          0.0,
          4.05,
          0.86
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
        "phoneScreenMode": "signalLost",
        "actors": []
      }
    },
    {
      "id": "ep4-13-menepi-warung",
      "durationInFrames": 135,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "warungNight",
        "lighting": "cozyNight",
        "camFrom": [
          0.24,
          2.04,
          4.65
        ],
        "camTo": [
          0.04,
          1.96,
          3.92
        ],
        "lookFrom": [
          0.0,
          1.58,
          -0.15
        ],
        "lookTo": [
          0.0,
          1.6,
          -0.15
        ],
        "fov": 38,
        "camEasing": "inOutQuad",
        "showTable": true,
        "phoneScreenMode": "signalLost",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              -0.1,
              0.0,
              -0.26
            ],
            "mood": "neutral",
            "armPose": "restTable",
            "blinkOffset": 20,
            "eyeLookX": -0.25,
            "headMotion": {
              "fromYaw": -0.16,
              "toYaw": 0.14,
              "fromPitch": 0.04,
              "toPitch": 0.1,
              "startFrame": 14,
              "endFrame": 108
            }
          }
        ]
      }
    },
    {
      "id": "ep4-14-sinyal-kembali",
      "durationInFrames": 72,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "warungNight",
        "lighting": "cozyNight",
        "camFrom": [
          -0.16,
          1.96,
          3.45
        ],
        "camTo": [
          0.0,
          1.9,
          2.95
        ],
        "lookFrom": [
          0.0,
          1.62,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.54,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": true,
        "phoneScreenMode": "kakakChatTwist",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              -0.08,
              0.0,
              -0.26
            ],
            "mood": "neutral",
            "armPose": "restTable",
            "blinkOffset": 14,
            "eyeLookY": -0.68,
            "bodyLeanX": 0.06,
            "headMotion": {
              "fromPitch": 0.04,
              "toPitch": 0.28,
              "fromYaw": 0.0,
              "toYaw": 0.08,
              "startFrame": 12,
              "endFrame": 60
            }
          }
        ]
      }
    },
    {
      "id": "ep4-15-pesan-kakak-masuk",
      "durationInFrames": 56,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "cozyNight",
        "camFrom": [
          0.18,
          4.95,
          1.36
        ],
        "camTo": [
          0.02,
          4.28,
          0.94
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.02
        ],
        "lookTo": [
          0.0,
          0.05,
          0.05
        ],
        "fov": 36,
        "camEasing": "linear",
        "phoneScreenMode": "kakakChatTwist",
        "actors": []
      }
    },
    {
      "id": "ep4-16-twist-chat-kakak",
      "durationInFrames": 112,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.02,
          4.25,
          0.94
        ],
        "camTo": [
          0.0,
          3.55,
          0.72
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.08
        ],
        "lookTo": [
          0.0,
          0.05,
          0.16
        ],
        "fov": 35,
        "camEasing": "linear",
        "phoneScreenMode": "kakakChatTwist",
        "phoneEndAtFrame": 0,
        "actors": []
      }
    },
    {
      "id": "ep4-17-anak-syok-beku",
      "durationInFrames": 74,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "warungNight",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.08,
          1.94,
          3.25
        ],
        "camTo": [
          0.0,
          1.92,
          2.58
        ],
        "lookFrom": [
          0.0,
          1.66,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.72,
          -0.22
        ],
        "fov": 35,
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
            "mood": "shock",
            "armPose": "sadDown",
            "teary": true,
            "blinkOffset": 60,
            "eyeLookY": -0.25,
            "headMotion": {
              "fromPitch": 0.16,
              "toPitch": -0.02,
              "fromRoll": 0.0,
              "toRoll": -0.05,
              "startFrame": 6,
              "endFrame": 56
            }
          }
        ]
      }
    },
    {
      "id": "ep4-18-jam-2340",
      "durationInFrames": 68,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          0.0,
          3.52,
          0.72
        ],
        "camTo": [
          0.0,
          3.18,
          0.62
        ],
        "lookFrom": [
          0.0,
          0.05,
          0.18
        ],
        "lookTo": [
          0.0,
          0.05,
          0.22
        ],
        "fov": 34,
        "camEasing": "linear",
        "phoneScreenMode": "kakakChatTwist",
        "phoneEndAtFrame": 0,
        "actors": []
      }
    },
    {
      "id": "ep4-19-tangan-gemetar",
      "durationInFrames": 108,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "warungNight",
        "lighting": "cozyNight",
        "camFrom": [
          0.16,
          1.96,
          3.4
        ],
        "camTo": [
          0.0,
          1.9,
          2.86
        ],
        "lookFrom": [
          0.0,
          1.64,
          -0.22
        ],
        "lookTo": [
          0.0,
          1.58,
          -0.22
        ],
        "fov": 36,
        "camEasing": "linear",
        "showTable": true,
        "phoneScreenMode": "voiceNotePlay",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              -0.06,
              0.0,
              -0.24
            ],
            "mood": "sad",
            "armPose": "lowerPhoneLook",
            "heldPhoneScreen": "voiceNotePlay",
            "teary": true,
            "blinkOffset": 26,
            "eyeLookY": -0.6,
            "bodyLeanX": 0.05,
            "headMotion": {
              "fromPitch": 0.08,
              "toPitch": 0.24,
              "fromRoll": -0.03,
              "toRoll": 0.05,
              "startFrame": 10,
              "endFrame": 94
            }
          }
        ]
      }
    },
    {
      "id": "ep4-20-bukti-0010",
      "durationInFrames": 118,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "dramaticSpotlight",
        "camFrom": [
          -0.14,
          4.88,
          1.28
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
          0.04
        ],
        "fov": 36,
        "camEasing": "inOutQuad",
        "phoneScreenMode": "timestampProof",
        "actors": []
      }
    },
    {
      "id": "ep4-21-flashback-ibu-kabut",
      "durationInFrames": 101,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "mistyBridgeFlashback",
        "lighting": "nightFlashback",
        "camFrom": [
          0.22,
          2.02,
          4.45
        ],
        "camTo": [
          0.02,
          1.94,
          3.72
        ],
        "lookFrom": [
          0.0,
          1.6,
          -0.2
        ],
        "lookTo": [
          0.0,
          1.64,
          -0.2
        ],
        "fov": 37,
        "camEasing": "linear",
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
            "blinkOffset": 18,
            "headMotion": {
              "fromYaw": -0.08,
              "toYaw": 0.06,
              "fromPitch": 0.02,
              "toPitch": -0.03,
              "startFrame": 10,
              "endFrame": 84
            }
          }
        ]
      }
    },
    {
      "id": "ep4-22-senyum-ibu-jaga",
      "durationInFrames": 72,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "scene3d": {
        "set": "mistyBridgeFlashback",
        "lighting": "nightFlashback",
        "camFrom": [
          -0.12,
          1.94,
          3.25
        ],
        "camTo": [
          0.0,
          1.92,
          2.78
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
            "blinkOffset": 34,
            "headMotion": {
              "fromRoll": -0.04,
              "toRoll": 0.06,
              "fromPitch": 0.0,
              "toPitch": -0.02,
              "startFrame": 8,
              "endFrame": 64
            }
          }
        ]
      }
    },
    {
      "id": "ep4-23-ending-warung",
      "durationInFrames": 165,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "calmPush",
      "scene3d": {
        "set": "warungNight",
        "lighting": "cozyNight",
        "camFrom": [
          -0.16,
          2.06,
          4.7
        ],
        "camTo": [
          0.0,
          1.96,
          3.88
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
        "phoneScreenMode": "voiceNotePlay",
        "actors": [
          {
            "id": "anak",
            "role": "anakRantau",
            "position": [
              -0.12,
              0.0,
              -0.24
            ],
            "rotationY": 0.08,
            "mood": "sad",
            "armPose": "claspHands",
            "teary": true,
            "blinkOffset": 22,
            "eyeLookY": -0.55,
            "bodyLeanX": 0.05,
            "headMotion": {
              "fromPitch": 0.06,
              "toPitch": 0.24,
              "fromYaw": 0.0,
              "toYaw": 0.08,
              "fromRoll": 0.0,
              "toRoll": -0.05,
              "startFrame": 18,
              "endFrame": 135
            }
          }
        ]
      }
    }
  ],
  "words": [
    {
      "text": "HABIS",
      "startFrame": 3,
      "endFrame": 15,
      "highlight": false
    },
    {
      "text": "BERTENGKAR",
      "startFrame": 15,
      "endFrame": 29,
      "highlight": true
    },
    {
      "text": "HEBAT",
      "startFrame": 29,
      "endFrame": 45,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 45,
      "endFrame": 55,
      "highlight": false
    },
    {
      "text": "TELEPON",
      "startFrame": 55,
      "endFrame": 83,
      "highlight": false
    },
    {
      "text": "COWOK",
      "startFrame": 83,
      "endFrame": 94,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 94,
      "endFrame": 104,
      "highlight": false
    },
    {
      "text": "NEKAT",
      "startFrame": 104,
      "endFrame": 118,
      "highlight": false
    },
    {
      "text": "PULANG",
      "startFrame": 118,
      "endFrame": 125,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 125,
      "endFrame": 130,
      "highlight": false
    },
    {
      "text": "KAMPUNG",
      "startFrame": 130,
      "endFrame": 140,
      "highlight": false
    },
    {
      "text": "MALAM-MALAM",
      "startFrame": 140,
      "endFrame": 157,
      "highlight": true
    },
    {
      "text": "HUJAN",
      "startFrame": 171,
      "endFrame": 183,
      "highlight": false
    },
    {
      "text": "GERIMIS",
      "startFrame": 183,
      "endFrame": 212,
      "highlight": false
    },
    {
      "text": "JALAN",
      "startFrame": 212,
      "endFrame": 224,
      "highlight": false
    },
    {
      "text": "PINTAS",
      "startFrame": 224,
      "endFrame": 237,
      "highlight": false
    },
    {
      "text": "HUTAN",
      "startFrame": 237,
      "endFrame": 249,
      "highlight": false
    },
    {
      "text": "SEPI",
      "startFrame": 249,
      "endFrame": 277,
      "highlight": true
    },
    {
      "text": "PIKIRANNYA",
      "startFrame": 277,
      "endFrame": 292,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 292,
      "endFrame": 301,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 301,
      "endFrame": 315,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 327,
      "endFrame": 337,
      "highlight": false
    },
    {
      "text": "MAU",
      "startFrame": 337,
      "endFrame": 346,
      "highlight": false
    },
    {
      "text": "DENGAR",
      "startFrame": 346,
      "endFrame": 356,
      "highlight": false
    },
    {
      "text": "OMELAN",
      "startFrame": 356,
      "endFrame": 365,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 365,
      "endFrame": 376,
      "highlight": false
    },
    {
      "text": "LAGI",
      "startFrame": 376,
      "endFrame": 385,
      "highlight": false
    },
    {
      "text": "TEPAT",
      "startFrame": 406,
      "endFrame": 418,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 418,
      "endFrame": 425,
      "highlight": false
    },
    {
      "text": "DUA",
      "startFrame": 425,
      "endFrame": 430,
      "highlight": false
    },
    {
      "text": "BELAS",
      "startFrame": 430,
      "endFrame": 437,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 437,
      "endFrame": 447,
      "highlight": false
    },
    {
      "text": "SEPULUH",
      "startFrame": 447,
      "endFrame": 471,
      "highlight": true
    },
    {
      "text": "HP-NYA",
      "startFrame": 471,
      "endFrame": 483,
      "highlight": false
    },
    {
      "text": "BERGETAR",
      "startFrame": 483,
      "endFrame": 519,
      "highlight": false
    },
    {
      "text": "SATU",
      "startFrame": 519,
      "endFrame": 531,
      "highlight": false
    },
    {
      "text": "VOICE",
      "startFrame": 531,
      "endFrame": 541,
      "highlight": true
    },
    {
      "text": "NOTE",
      "startFrame": 541,
      "endFrame": 548,
      "highlight": false
    },
    {
      "text": "MASUK",
      "startFrame": 548,
      "endFrame": 562,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 562,
      "endFrame": 567,
      "highlight": false
    },
    {
      "text": "KONTAK",
      "startFrame": 567,
      "endFrame": 577,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 577,
      "endFrame": 602,
      "highlight": true
    },
    {
      "text": "NAK",
      "startFrame": 602,
      "endFrame": 633,
      "highlight": false
    },
    {
      "text": "JANGAN",
      "startFrame": 633,
      "endFrame": 641,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 641,
      "endFrame": 648,
      "highlight": false
    },
    {
      "text": "JEMBATAN",
      "startFrame": 648,
      "endFrame": 662,
      "highlight": true
    },
    {
      "text": "LAMA",
      "startFrame": 662,
      "endFrame": 671,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 671,
      "endFrame": 678,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 678,
      "endFrame": 688,
      "highlight": false
    },
    {
      "text": "YA",
      "startFrame": 688,
      "endFrame": 698,
      "highlight": false
    },
    {
      "text": "PUTAR",
      "startFrame": 712,
      "endFrame": 722,
      "highlight": true
    },
    {
      "text": "BALIK",
      "startFrame": 722,
      "endFrame": 746,
      "highlight": false
    },
    {
      "text": "CARI",
      "startFrame": 746,
      "endFrame": 753,
      "highlight": false
    },
    {
      "text": "TEMPAT",
      "startFrame": 753,
      "endFrame": 762,
      "highlight": false
    },
    {
      "text": "TERANG",
      "startFrame": 762,
      "endFrame": 791,
      "highlight": true
    },
    {
      "text": "TUNGGU",
      "startFrame": 791,
      "endFrame": 806,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 806,
      "endFrame": 815,
      "highlight": false
    },
    {
      "text": "SUBUH",
      "startFrame": 815,
      "endFrame": 837,
      "highlight": false
    },
    {
      "text": "KESAL",
      "startFrame": 848,
      "endFrame": 861,
      "highlight": false
    },
    {
      "text": "DIKIRA",
      "startFrame": 861,
      "endFrame": 872,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 872,
      "endFrame": 879,
      "highlight": false
    },
    {
      "text": "NGATUR",
      "startFrame": 879,
      "endFrame": 911,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 911,
      "endFrame": 917,
      "highlight": false
    },
    {
      "text": "TETAP",
      "startFrame": 917,
      "endFrame": 925,
      "highlight": false
    },
    {
      "text": "MELAJU",
      "startFrame": 925,
      "endFrame": 941,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 956,
      "endFrame": 964,
      "highlight": false
    },
    {
      "text": "MAKIN",
      "startFrame": 964,
      "endFrame": 974,
      "highlight": false
    },
    {
      "text": "DEKAT",
      "startFrame": 974,
      "endFrame": 982,
      "highlight": false
    },
    {
      "text": "JEMBATAN",
      "startFrame": 982,
      "endFrame": 1011,
      "highlight": false
    },
    {
      "text": "KABUT",
      "startFrame": 1011,
      "endFrame": 1025,
      "highlight": true
    },
    {
      "text": "MAKIN",
      "startFrame": 1025,
      "endFrame": 1033,
      "highlight": false
    },
    {
      "text": "PEKAT",
      "startFrame": 1033,
      "endFrame": 1064,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 1064,
      "endFrame": 1069,
      "highlight": false
    },
    {
      "text": "SINYALNYA",
      "startFrame": 1069,
      "endFrame": 1090,
      "highlight": false
    },
    {
      "text": "HILANG",
      "startFrame": 1090,
      "endFrame": 1107,
      "highlight": true
    },
    {
      "text": "TOTAL",
      "startFrame": 1107,
      "endFrame": 1119,
      "highlight": false
    },
    {
      "text": "AKHIRNYA",
      "startFrame": 1136,
      "endFrame": 1155,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1155,
      "endFrame": 1160,
      "highlight": false
    },
    {
      "text": "TERPAKSA",
      "startFrame": 1160,
      "endFrame": 1174,
      "highlight": false
    },
    {
      "text": "MENEPI",
      "startFrame": 1174,
      "endFrame": 1187,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1187,
      "endFrame": 1191,
      "highlight": false
    },
    {
      "text": "WARUNG",
      "startFrame": 1191,
      "endFrame": 1198,
      "highlight": true
    },
    {
      "text": "PINGGIR",
      "startFrame": 1198,
      "endFrame": 1208,
      "highlight": false
    },
    {
      "text": "JALAN",
      "startFrame": 1208,
      "endFrame": 1219,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1219,
      "endFrame": 1222,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 1222,
      "endFrame": 1233,
      "highlight": false
    },
    {
      "text": "BUKA",
      "startFrame": 1233,
      "endFrame": 1241,
      "highlight": false
    },
    {
      "text": "BEGITU",
      "startFrame": 1258,
      "endFrame": 1268,
      "highlight": false
    },
    {
      "text": "SINYAL",
      "startFrame": 1268,
      "endFrame": 1277,
      "highlight": false
    },
    {
      "text": "KEMBALI",
      "startFrame": 1277,
      "endFrame": 1301,
      "highlight": false
    },
    {
      "text": "PESAN",
      "startFrame": 1301,
      "endFrame": 1312,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 1312,
      "endFrame": 1318,
      "highlight": false
    },
    {
      "text": "KAKAKNYA",
      "startFrame": 1318,
      "endFrame": 1335,
      "highlight": false
    },
    {
      "text": "LANGSUNG",
      "startFrame": 1335,
      "endFrame": 1349,
      "highlight": false
    },
    {
      "text": "MENUMPUK",
      "startFrame": 1349,
      "endFrame": 1371,
      "highlight": true
    },
    {
      "text": "DEK",
      "startFrame": 1388,
      "endFrame": 1407,
      "highlight": false
    },
    {
      "text": "KAMU",
      "startFrame": 1407,
      "endFrame": 1415,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1415,
      "endFrame": 1424,
      "highlight": false
    },
    {
      "text": "MANA",
      "startFrame": 1424,
      "endFrame": 1434,
      "highlight": false
    },
    {
      "text": "CEPAT",
      "startFrame": 1446,
      "endFrame": 1455,
      "highlight": false
    },
    {
      "text": "PULANG",
      "startFrame": 1455,
      "endFrame": 1462,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 1462,
      "endFrame": 1466,
      "highlight": false
    },
    {
      "text": "RUMAH",
      "startFrame": 1466,
      "endFrame": 1471,
      "highlight": true
    },
    {
      "text": "SAKIT",
      "startFrame": 1471,
      "endFrame": 1487,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 1498,
      "endFrame": 1509,
      "highlight": false
    },
    {
      "text": "BARU",
      "startFrame": 1509,
      "endFrame": 1515,
      "highlight": false
    },
    {
      "text": "SAJA",
      "startFrame": 1515,
      "endFrame": 1522,
      "highlight": false
    },
    {
      "text": "MENINGGAL",
      "startFrame": 1522,
      "endFrame": 1558,
      "highlight": true
    },
    {
      "text": "JAM",
      "startFrame": 1558,
      "endFrame": 1566,
      "highlight": false
    },
    {
      "text": "SEBELAS",
      "startFrame": 1566,
      "endFrame": 1575,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 1575,
      "endFrame": 1584,
      "highlight": false
    },
    {
      "text": "EMPAT",
      "startFrame": 1584,
      "endFrame": 1590,
      "highlight": true
    },
    {
      "text": "PULUH",
      "startFrame": 1590,
      "endFrame": 1599,
      "highlight": false
    },
    {
      "text": "TADI",
      "startFrame": 1599,
      "endFrame": 1618,
      "highlight": false
    },
    {
      "text": "TANGANNYA",
      "startFrame": 1640,
      "endFrame": 1657,
      "highlight": false
    },
    {
      "text": "GEMETAR",
      "startFrame": 1657,
      "endFrame": 1672,
      "highlight": true
    },
    {
      "text": "MEMBUKA",
      "startFrame": 1672,
      "endFrame": 1686,
      "highlight": false
    },
    {
      "text": "ULANG",
      "startFrame": 1686,
      "endFrame": 1699,
      "highlight": false
    },
    {
      "text": "VOICE",
      "startFrame": 1699,
      "endFrame": 1705,
      "highlight": false
    },
    {
      "text": "NOTE",
      "startFrame": 1705,
      "endFrame": 1710,
      "highlight": false
    },
    {
      "text": "TADI",
      "startFrame": 1710,
      "endFrame": 1736,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 1736,
      "endFrame": 1746,
      "highlight": false
    },
    {
      "text": "TERKIRIMNYA",
      "startFrame": 1746,
      "endFrame": 1765,
      "highlight": false
    },
    {
      "text": "TERTERA",
      "startFrame": 1765,
      "endFrame": 1777,
      "highlight": false
    },
    {
      "text": "JELAS",
      "startFrame": 1777,
      "endFrame": 1808,
      "highlight": false
    },
    {
      "text": "NOL-NOL",
      "startFrame": 1808,
      "endFrame": 1830,
      "highlight": true
    },
    {
      "text": "SEPULUH",
      "startFrame": 1830,
      "endFrame": 1863,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 1863,
      "endFrame": 1870,
      "highlight": false
    },
    {
      "text": "PULUH",
      "startFrame": 1870,
      "endFrame": 1878,
      "highlight": false
    },
    {
      "text": "MENIT",
      "startFrame": 1878,
      "endFrame": 1890,
      "highlight": false
    },
    {
      "text": "SETELAH",
      "startFrame": 1890,
      "endFrame": 1899,
      "highlight": false
    },
    {
      "text": "IBUNYA",
      "startFrame": 1899,
      "endFrame": 1911,
      "highlight": false
    },
    {
      "text": "TIADA",
      "startFrame": 1911,
      "endFrame": 1945,
      "highlight": true
    },
    {
      "text": "BAHKAN",
      "startFrame": 1945,
      "endFrame": 1959,
      "highlight": false
    },
    {
      "text": "SETELAH",
      "startFrame": 1959,
      "endFrame": 1970,
      "highlight": false
    },
    {
      "text": "BERPULANG",
      "startFrame": 1970,
      "endFrame": 2007,
      "highlight": true
    },
    {
      "text": "SEORANG",
      "startFrame": 2007,
      "endFrame": 2019,
      "highlight": false
    },
    {
      "text": "IBU",
      "startFrame": 2019,
      "endFrame": 2031,
      "highlight": false
    },
    {
      "text": "MASIH",
      "startFrame": 2031,
      "endFrame": 2043,
      "highlight": false
    },
    {
      "text": "SEMPAT",
      "startFrame": 2043,
      "endFrame": 2058,
      "highlight": false
    },
    {
      "text": "MENJAGA",
      "startFrame": 2058,
      "endFrame": 2068,
      "highlight": true
    },
    {
      "text": "JALAN",
      "startFrame": 2068,
      "endFrame": 2079,
      "highlight": false
    },
    {
      "text": "PULANG",
      "startFrame": 2079,
      "endFrame": 2089,
      "highlight": false
    },
    {
      "text": "ANAKNYA",
      "startFrame": 2089,
      "endFrame": 2113,
      "highlight": false
    }
  ],
  "sfxCues": [
    {
      "id": "ep4-rain-road",
      "src": "assets/voice-note-ibu/sfx/night_rain_wind.mp3",
      "startFrame": 0,
      "durationInFrames": 1145,
      "volume": 0.38
    },
    {
      "id": "ep4-vibrate",
      "src": "assets/voice-note-ibu/sfx/phone_vibrate.mp3",
      "startFrame": 468,
      "durationInFrames": 48,
      "volume": 0.62
    },
    {
      "id": "ep4-vn-click",
      "src": "assets/voice-note-ibu/sfx/vn_play_click.mp3",
      "startFrame": 584,
      "durationInFrames": 42,
      "volume": 0.58
    },
    {
      "id": "ep4-warung-bed-1",
      "src": "assets/voice-note-ibu/sfx/warung_night.mp3",
      "startFrame": 1126,
      "durationInFrames": 248,
      "volume": 0.42
    },
    {
      "id": "ep4-notif-burst",
      "src": "assets/voice-note-ibu/sfx/notif_burst.mp3",
      "startFrame": 1278,
      "durationInFrames": 66,
      "volume": 0.65
    },
    {
      "id": "ep4-heartbeat",
      "src": "assets/voice-note-ibu/sfx/heartbeat_low.mp3",
      "startFrame": 1492,
      "durationInFrames": 120,
      "volume": 0.55
    },
    {
      "id": "ep4-warung-bed-2",
      "src": "assets/voice-note-ibu/sfx/warung_night.mp3",
      "startFrame": 1640,
      "durationInFrames": 534,
      "volume": 0.4
    }
  ]
};
