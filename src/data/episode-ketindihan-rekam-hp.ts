import type { EpisodeConfig } from './episode.schema';

/**
 * Episode 8 Final: "KETINDIHAN JAM TIGA — REKAMAN DI MEJA" (84.17s @ 30fps, 19 Shot 3D Sleep Paralysis Horror).
 * - Set 3D Kamar Kos Ketindihan (Ep8Sets3D.tsx): karakter tidur telentang kaku hanya melirik panik, ujung kasur
 *   melesak pelan, jam digital 03:15, lemari kayu 2 pintu berengsel 3D yang terbuka sendiri di rekaman HP meja,
 *   serta bisikan tepat di dekat mikrofon HP!
 */
export const EPISODE_KETINDIHAN_REKAM_HP: EpisodeConfig = {
  "id": "KetindihanRekamHP",
  "title": {
    "line1": "KETINDIHAN 03:15",
    "line2": "REKAMAN DI MEJA"
  },
  "voSrc": "assets/ketindihan-rekam-hp/vo.mp3",
  "bgmSrc": "assets/ketindihan-rekam-hp/bgm.mp3",
  "bgmVolume": 0.34,
  "bgmSilenceRange": [
    1805,
    2508
  ],
  "blackHoldFrames": 20,
  "shots": [
    {
      "id": "ep8-01-wide-kamar-subuh",
      "durationInFrames": 130,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.75,
          3.05,
          3.85
        ],
        "camTo": [
          1.35,
          2.75,
          3.25
        ],
        "lookFrom": [
          -0.25,
          0.05,
          -1.05
        ],
        "lookTo": [
          -0.3,
          0.05,
          -1.1
        ],
        "fov": 50,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-02-topdown-ketindihan",
      "durationInFrames": 111,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          -0.2,
          3.55,
          0.95
        ],
        "camTo": [
          -0.35,
          3.12,
          0.55
        ],
        "lookFrom": [
          -0.55,
          -0.05,
          -0.95
        ],
        "lookTo": [
          -0.62,
          -0.05,
          -1.02
        ],
        "fov": 50,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-03-side-badan-kaku",
      "durationInFrames": 106,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.62,
          0.95,
          0.85
        ],
        "camTo": [
          1.25,
          0.8,
          0.45
        ],
        "lookFrom": [
          -0.55,
          0.06,
          -1.12
        ],
        "lookTo": [
          -0.65,
          0.08,
          -1.18
        ],
        "fov": 48,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-04-beban-berat",
      "durationInFrames": 126,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          -0.85,
          0.78,
          2.65
        ],
        "camTo": [
          -0.72,
          0.65,
          2.12
        ],
        "lookFrom": [
          -0.32,
          0.14,
          -1.65
        ],
        "lookTo": [
          -0.38,
          0.16,
          -1.65
        ],
        "fov": 49,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": true,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-05-cerita-teman",
      "durationInFrames": 95,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "cozyNight",
        "camFrom": [
          -1.15,
          1.58,
          3.85
        ],
        "camTo": [
          -0.82,
          1.5,
          3.28
        ],
        "lookFrom": [
          0.25,
          0.92,
          -0.85
        ],
        "lookTo": [
          0.28,
          0.95,
          -0.85
        ],
        "fov": 48,
        "camEasing": "linear",
        "sleeperMode": "none",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": false,
        "clockText": "21:40",
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.32,
              0.0,
              0.15
            ],
            "rotationY": -0.22,
            "scale": 0.88,
            "mood": "sad",
            "armPose": "scrollPhone",
            "heldPhoneScreen": "friendSleepAdviceChat",
            "showLegs": true,
            "phoneCyanGlow": true,
            "blinkOffset": 16,
            "eyeLookY": -0.42
          }
        ]
      }
    },
    {
      "id": "ep8-06-chat-medis",
      "durationInFrames": 127,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "phoneCloseUp",
        "lighting": "cozyNight",
        "camFrom": [
          0.16,
          5.38,
          1.44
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
        "phoneScreenMode": "friendSleepAdviceChat",
        "phoneEndAtFrame": 999,
        "actors": []
      }
    },
    {
      "id": "ep8-07-saran-rekam",
      "durationInFrames": 182,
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
          4.38,
          0.94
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
        "phoneScreenMode": "friendSleepAdviceChat",
        "phoneEndAtFrame": 0,
        "actors": []
      }
    },
    {
      "id": "ep8-08-sandarkan-hp",
      "durationInFrames": 153,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          -1.55,
          1.62,
          4.05
        ],
        "camTo": [
          -1.15,
          1.52,
          3.45
        ],
        "lookFrom": [
          0.55,
          0.62,
          0.15
        ],
        "lookTo": [
          0.62,
          0.58,
          0.25
        ],
        "fov": 49,
        "camEasing": "linear",
        "sleeperMode": "none",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": true,
        "clockText": "22:45",
        "actors": [
          {
            "id": "mhs",
            "role": "mahasiswa",
            "position": [
              0.48,
              0.0,
              1.18
            ],
            "rotationY": 1.25,
            "scale": 0.88,
            "mood": "neutral",
            "armPose": "claspHands",
            "showLegs": true,
            "blinkOffset": 18,
            "headPitch": 0.18
          }
        ]
      }
    },
    {
      "id": "ep8-09-arah-kasur-lemari",
      "durationInFrames": 116,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.62,
          0.72,
          2.38
        ],
        "camTo": [
          1.45,
          0.65,
          2.08
        ],
        "lookFrom": [
          -0.08,
          0.26,
          -1.45
        ],
        "lookTo": [
          -0.05,
          0.28,
          -1.55
        ],
        "fov": 52,
        "camEasing": "linear",
        "sleeperMode": "paralyzedClosed",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": true,
        "clockText": "22:50",
        "actors": []
      }
    },
    {
      "id": "ep8-10-mata-terbuka-0315",
      "durationInFrames": 162,
      "transitionIn": "dissolve",
      "dissolveFrames": 13,
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          0.92,
          0.98,
          1.85
        ],
        "camTo": [
          0.58,
          0.84,
          1.32
        ],
        "lookFrom": [
          -0.42,
          0.02,
          -1.52
        ],
        "lookTo": [
          -0.48,
          0.04,
          -1.55
        ],
        "fov": 48,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": true,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-11-melirik-panik",
      "durationInFrames": 127,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          -1.85,
          1.92,
          1.45
        ],
        "camTo": [
          -1.52,
          1.68,
          1.05
        ],
        "lookFrom": [
          -0.25,
          0.05,
          -0.88
        ],
        "lookTo": [
          -0.18,
          0.08,
          -0.95
        ],
        "fov": 49,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": true,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-12-kasur-ambles",
      "durationInFrames": 91,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          0.95,
          1.18,
          2.58
        ],
        "camTo": [
          0.68,
          0.98,
          2.08
        ],
        "lookFrom": [
          -0.68,
          0.12,
          -0.25
        ],
        "lookTo": [
          -0.72,
          0.08,
          -0.05
        ],
        "fov": 49,
        "camEasing": "inOutQuad",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": true,
        "deskPhoneProp": true,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-13-bisa-gerak-bangun",
      "durationInFrames": 139,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.45,
          1.48,
          3.35
        ],
        "camTo": [
          1.12,
          1.38,
          2.82
        ],
        "lookFrom": [
          -0.32,
          0.42,
          -1.15
        ],
        "lookTo": [
          -0.38,
          0.44,
          -1.18
        ],
        "fov": 49,
        "camEasing": "linear",
        "sleeperMode": "sittingGasping",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": true,
        "clockText": "03:20",
        "actors": []
      }
    },
    {
      "id": "ep8-14-kira-halusinasi",
      "durationInFrames": 175,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          0.28,
          1.48,
          3.65
        ],
        "camTo": [
          0.52,
          1.38,
          3.15
        ],
        "lookFrom": [
          -0.32,
          0.52,
          -1.18
        ],
        "lookTo": [
          -0.36,
          0.54,
          -1.2
        ],
        "fov": 49,
        "camEasing": "linear",
        "sleeperMode": "watchingPhoneOnBed",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": false,
        "clockText": "03:20",
        "actors": []
      }
    },
    {
      "id": "ep8-15-putar-rekaman",
      "durationInFrames": 108,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          -1.95,
          1.52,
          1.35
        ],
        "camTo": [
          -1.62,
          1.42,
          0.95
        ],
        "lookFrom": [
          -0.15,
          0.44,
          -1.28
        ],
        "lookTo": [
          -0.18,
          0.46,
          -1.32
        ],
        "fov": 49,
        "camEasing": "linear",
        "sleeperMode": "watchingPhoneOnBed",
        "wardrobeMode": "closed",
        "mattressSink": false,
        "deskPhoneProp": false,
        "clockText": "03:21",
        "actors": []
      }
    },
    {
      "id": "ep8-16-playback-terbaring",
      "durationInFrames": 152,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "cameraHud": {
        "mode": "sleepRecordingPlayback",
        "timeLabel": "03:15:04",
        "triggerAtFrame": 999
      },
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.55,
          0.96,
          2.52
        ],
        "camTo": [
          1.46,
          0.92,
          2.32
        ],
        "lookFrom": [
          0.04,
          0.42,
          -1.75
        ],
        "lookTo": [
          0.1,
          0.44,
          -1.78
        ],
        "fov": 54,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "closed",
        "mattressSink": true,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-17-playback-lemari-terbuka",
      "durationInFrames": 144,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "cameraHud": {
        "mode": "sleepRecordingPlayback",
        "timeLabel": "03:15:18",
        "triggerAtFrame": 26,
        "face1Box": [
          46,
          18,
          44,
          46
        ]
      },
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.46,
          0.92,
          2.32
        ],
        "camTo": [
          1.32,
          0.88,
          1.96
        ],
        "lookFrom": [
          0.14,
          0.46,
          -1.78
        ],
        "lookTo": [
          0.28,
          0.52,
          -1.82
        ],
        "fov": 54,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "creakingOpen",
        "mattressSink": true,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-18-playback-dekat-mic",
      "durationInFrames": 140,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "cameraHud": {
        "mode": "sleepRecordingPlayback",
        "timeLabel": "03:15:28",
        "triggerAtFrame": 0,
        "micSpikeAtFrame": 95
      },
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.58,
          0.98,
          2.62
        ],
        "camTo": [
          1.48,
          0.94,
          2.38
        ],
        "lookFrom": [
          0.02,
          0.46,
          -0.95
        ],
        "lookTo": [
          0.08,
          0.5,
          -0.82
        ],
        "fov": 54,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "openNearMic",
        "mattressSink": true,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    },
    {
      "id": "ep8-19-bisikan-melek",
      "durationInFrames": 130,
      "transitionIn": "hard",
      "cameraPreset": "narrativePush",
      "nightTint": true,
      "cameraHud": {
        "mode": "sleepRecordingPlayback",
        "timeLabel": "03:15:33",
        "triggerAtFrame": 0,
        "micSpikeAtFrame": 0
      },
      "scene3d": {
        "set": "sleepParalysisKos",
        "lighting": "sleepHorror",
        "camFrom": [
          1.48,
          0.94,
          2.38
        ],
        "camTo": [
          1.34,
          0.9,
          2.08
        ],
        "lookFrom": [
          0.08,
          0.5,
          -0.82
        ],
        "lookTo": [
          0.16,
          0.54,
          -0.65
        ],
        "fov": 54,
        "camEasing": "linear",
        "sleeperMode": "paralyzedDarting",
        "wardrobeMode": "openNearMic",
        "mattressSink": true,
        "deskPhoneProp": false,
        "clockText": "03:15",
        "actors": []
      }
    }
  ],
  "words": [
    {
      "text": "HAMPIR",
      "startFrame": 3,
      "endFrame": 16,
      "highlight": false
    },
    {
      "text": "TIAP",
      "startFrame": 16,
      "endFrame": 25,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 25,
      "endFrame": 46,
      "highlight": false
    },
    {
      "text": "TEPAT",
      "startFrame": 46,
      "endFrame": 61,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 61,
      "endFrame": 70,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 70,
      "endFrame": 80,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 80,
      "endFrame": 89,
      "highlight": false
    },
    {
      "text": "LIMA",
      "startFrame": 89,
      "endFrame": 94,
      "highlight": false
    },
    {
      "text": "BELAS",
      "startFrame": 94,
      "endFrame": 101,
      "highlight": false
    },
    {
      "text": "SUBUH",
      "startFrame": 101,
      "endFrame": 130,
      "highlight": true
    },
    {
      "text": "ANAK",
      "startFrame": 130,
      "endFrame": 140,
      "highlight": false
    },
    {
      "text": "KOS",
      "startFrame": 140,
      "endFrame": 145,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 145,
      "endFrame": 154,
      "highlight": false
    },
    {
      "text": "SELALU",
      "startFrame": 154,
      "endFrame": 171,
      "highlight": false
    },
    {
      "text": "KEBANGUN",
      "startFrame": 171,
      "endFrame": 184,
      "highlight": false
    },
    {
      "text": "DALAM",
      "startFrame": 184,
      "endFrame": 193,
      "highlight": false
    },
    {
      "text": "POSISI",
      "startFrame": 193,
      "endFrame": 205,
      "highlight": false
    },
    {
      "text": "KETINDIHAN",
      "startFrame": 205,
      "endFrame": 224,
      "highlight": true
    },
    {
      "text": "BADANNYA",
      "startFrame": 241,
      "endFrame": 257,
      "highlight": false
    },
    {
      "text": "KAKU",
      "startFrame": 257,
      "endFrame": 275,
      "highlight": true
    },
    {
      "text": "TOTAL",
      "startFrame": 275,
      "endFrame": 283,
      "highlight": false
    },
    {
      "text": "NGGAK",
      "startFrame": 283,
      "endFrame": 286,
      "highlight": false
    },
    {
      "text": "BISA",
      "startFrame": 286,
      "endFrame": 293,
      "highlight": false
    },
    {
      "text": "GERAK",
      "startFrame": 293,
      "endFrame": 317,
      "highlight": false
    },
    {
      "text": "DADANYA",
      "startFrame": 317,
      "endFrame": 332,
      "highlight": false
    },
    {
      "text": "SESAK",
      "startFrame": 332,
      "endFrame": 347,
      "highlight": true
    },
    {
      "text": "KAYAK",
      "startFrame": 347,
      "endFrame": 357,
      "highlight": false
    },
    {
      "text": "DITINDIH",
      "startFrame": 357,
      "endFrame": 370,
      "highlight": false
    },
    {
      "text": "BEBAN",
      "startFrame": 370,
      "endFrame": 380,
      "highlight": false
    },
    {
      "text": "BERAT",
      "startFrame": 380,
      "endFrame": 404,
      "highlight": false
    },
    {
      "text": "MAU",
      "startFrame": 404,
      "endFrame": 411,
      "highlight": false
    },
    {
      "text": "TERIAK",
      "startFrame": 411,
      "endFrame": 423,
      "highlight": false
    },
    {
      "text": "PUN",
      "startFrame": 423,
      "endFrame": 427,
      "highlight": false
    },
    {
      "text": "SUARANYA",
      "startFrame": 427,
      "endFrame": 440,
      "highlight": false
    },
    {
      "text": "HABIS",
      "startFrame": 440,
      "endFrame": 473,
      "highlight": true
    },
    {
      "text": "WAKTU",
      "startFrame": 473,
      "endFrame": 485,
      "highlight": false
    },
    {
      "text": "CERITA",
      "startFrame": 485,
      "endFrame": 494,
      "highlight": false
    },
    {
      "text": "KE",
      "startFrame": 494,
      "endFrame": 497,
      "highlight": false
    },
    {
      "text": "TEMANNYA",
      "startFrame": 497,
      "endFrame": 521,
      "highlight": false
    },
    {
      "text": "TEMANNYA",
      "startFrame": 521,
      "endFrame": 533,
      "highlight": false
    },
    {
      "text": "MALAH",
      "startFrame": 533,
      "endFrame": 542,
      "highlight": false
    },
    {
      "text": "BILANG",
      "startFrame": 542,
      "endFrame": 568,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 568,
      "endFrame": 578,
      "highlight": false
    },
    {
      "text": "MAH",
      "startFrame": 578,
      "endFrame": 586,
      "highlight": false
    },
    {
      "text": "SLEEP",
      "startFrame": 586,
      "endFrame": 592,
      "highlight": false
    },
    {
      "text": "PARALYSIS",
      "startFrame": 592,
      "endFrame": 606,
      "highlight": false
    },
    {
      "text": "MEDIS",
      "startFrame": 606,
      "endFrame": 618,
      "highlight": true
    },
    {
      "text": "BRO",
      "startFrame": 618,
      "endFrame": 640,
      "highlight": false
    },
    {
      "text": "GARA-GARA",
      "startFrame": 640,
      "endFrame": 653,
      "highlight": false
    },
    {
      "text": "LU",
      "startFrame": 653,
      "endFrame": 657,
      "highlight": false
    },
    {
      "text": "KECAPEKAN",
      "startFrame": 657,
      "endFrame": 681,
      "highlight": true
    },
    {
      "text": "COBA",
      "startFrame": 695,
      "endFrame": 705,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 705,
      "endFrame": 712,
      "highlight": false
    },
    {
      "text": "INI",
      "startFrame": 712,
      "endFrame": 722,
      "highlight": false
    },
    {
      "text": "TARUH",
      "startFrame": 722,
      "endFrame": 731,
      "highlight": false
    },
    {
      "text": "HP",
      "startFrame": 731,
      "endFrame": 740,
      "highlight": false
    },
    {
      "text": "NYALA",
      "startFrame": 740,
      "endFrame": 749,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 749,
      "endFrame": 753,
      "highlight": false
    },
    {
      "text": "MEJA",
      "startFrame": 753,
      "endFrame": 764,
      "highlight": false
    },
    {
      "text": "MENGHADAP",
      "startFrame": 764,
      "endFrame": 774,
      "highlight": false
    },
    {
      "text": "KASUR",
      "startFrame": 774,
      "endFrame": 801,
      "highlight": false
    },
    {
      "text": "REKAM",
      "startFrame": 801,
      "endFrame": 815,
      "highlight": true
    },
    {
      "text": "PAS",
      "startFrame": 815,
      "endFrame": 822,
      "highlight": false
    },
    {
      "text": "LU",
      "startFrame": 822,
      "endFrame": 828,
      "highlight": false
    },
    {
      "text": "TIDUR",
      "startFrame": 828,
      "endFrame": 838,
      "highlight": false
    },
    {
      "text": "BIAR",
      "startFrame": 838,
      "endFrame": 844,
      "highlight": false
    },
    {
      "text": "TENANG",
      "startFrame": 844,
      "endFrame": 866,
      "highlight": false
    },
    {
      "text": "MALAM",
      "startFrame": 877,
      "endFrame": 893,
      "highlight": false
    },
    {
      "text": "ITU",
      "startFrame": 893,
      "endFrame": 901,
      "highlight": false
    },
    {
      "text": "SEBELUM",
      "startFrame": 901,
      "endFrame": 911,
      "highlight": false
    },
    {
      "text": "TIDUR",
      "startFrame": 911,
      "endFrame": 937,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 937,
      "endFrame": 944,
      "highlight": false
    },
    {
      "text": "MENYANDARKAN",
      "startFrame": 944,
      "endFrame": 963,
      "highlight": false
    },
    {
      "text": "HP",
      "startFrame": 963,
      "endFrame": 976,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 976,
      "endFrame": 980,
      "highlight": false
    },
    {
      "text": "MEJA",
      "startFrame": 980,
      "endFrame": 987,
      "highlight": false
    },
    {
      "text": "BELAJAR",
      "startFrame": 987,
      "endFrame": 1017,
      "highlight": false
    },
    {
      "text": "MEREKAM",
      "startFrame": 1017,
      "endFrame": 1031,
      "highlight": true
    },
    {
      "text": "KE",
      "startFrame": 1031,
      "endFrame": 1035,
      "highlight": false
    },
    {
      "text": "ARAH",
      "startFrame": 1035,
      "endFrame": 1042,
      "highlight": false
    },
    {
      "text": "KASUR",
      "startFrame": 1042,
      "endFrame": 1061,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 1061,
      "endFrame": 1069,
      "highlight": false
    },
    {
      "text": "LEMARI",
      "startFrame": 1069,
      "endFrame": 1078,
      "highlight": true
    },
    {
      "text": "KAYU",
      "startFrame": 1078,
      "endFrame": 1089,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1089,
      "endFrame": 1091,
      "highlight": false
    },
    {
      "text": "SUDUT",
      "startFrame": 1091,
      "endFrame": 1100,
      "highlight": false
    },
    {
      "text": "KAMAR",
      "startFrame": 1100,
      "endFrame": 1121,
      "highlight": false
    },
    {
      "text": "TEPAT",
      "startFrame": 1133,
      "endFrame": 1148,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 1148,
      "endFrame": 1157,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 1157,
      "endFrame": 1167,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 1167,
      "endFrame": 1177,
      "highlight": false
    },
    {
      "text": "LIMA",
      "startFrame": 1177,
      "endFrame": 1181,
      "highlight": false
    },
    {
      "text": "BELAS",
      "startFrame": 1181,
      "endFrame": 1216,
      "highlight": false
    },
    {
      "text": "MATANYA",
      "startFrame": 1216,
      "endFrame": 1226,
      "highlight": false
    },
    {
      "text": "MENDADAK",
      "startFrame": 1226,
      "endFrame": 1239,
      "highlight": false
    },
    {
      "text": "TERBUKA",
      "startFrame": 1239,
      "endFrame": 1255,
      "highlight": true
    },
    {
      "text": "SENDIRI",
      "startFrame": 1255,
      "endFrame": 1265,
      "highlight": false
    },
    {
      "text": "BADANNYA",
      "startFrame": 1282,
      "endFrame": 1297,
      "highlight": false
    },
    {
      "text": "TERKUNCI",
      "startFrame": 1297,
      "endFrame": 1311,
      "highlight": true
    },
    {
      "text": "LAGI",
      "startFrame": 1311,
      "endFrame": 1337,
      "highlight": false
    },
    {
      "text": "DARI",
      "startFrame": 1337,
      "endFrame": 1347,
      "highlight": false
    },
    {
      "text": "SUDUT",
      "startFrame": 1347,
      "endFrame": 1357,
      "highlight": false
    },
    {
      "text": "MATANYA",
      "startFrame": 1357,
      "endFrame": 1370,
      "highlight": false
    },
    {
      "text": "YANG",
      "startFrame": 1370,
      "endFrame": 1373,
      "highlight": false
    },
    {
      "text": "MELIRIK",
      "startFrame": 1373,
      "endFrame": 1387,
      "highlight": false
    },
    {
      "text": "PANIK",
      "startFrame": 1387,
      "endFrame": 1409,
      "highlight": true
    },
    {
      "text": "DIA",
      "startFrame": 1409,
      "endFrame": 1415,
      "highlight": false
    },
    {
      "text": "NGERASA",
      "startFrame": 1415,
      "endFrame": 1429,
      "highlight": false
    },
    {
      "text": "UJUNG",
      "startFrame": 1429,
      "endFrame": 1439,
      "highlight": false
    },
    {
      "text": "KASURNYA",
      "startFrame": 1439,
      "endFrame": 1457,
      "highlight": false
    },
    {
      "text": "AMBLES",
      "startFrame": 1457,
      "endFrame": 1469,
      "highlight": true
    },
    {
      "text": "PELAN",
      "startFrame": 1469,
      "endFrame": 1489,
      "highlight": false
    },
    {
      "text": "LIMA",
      "startFrame": 1500,
      "endFrame": 1509,
      "highlight": false
    },
    {
      "text": "MENIT",
      "startFrame": 1509,
      "endFrame": 1515,
      "highlight": false
    },
    {
      "text": "KEMUDIAN",
      "startFrame": 1515,
      "endFrame": 1548,
      "highlight": false
    },
    {
      "text": "UJUNG",
      "startFrame": 1548,
      "endFrame": 1559,
      "highlight": false
    },
    {
      "text": "JARINYA",
      "startFrame": 1559,
      "endFrame": 1574,
      "highlight": false
    },
    {
      "text": "AKHIRNYA",
      "startFrame": 1574,
      "endFrame": 1584,
      "highlight": false
    },
    {
      "text": "BISA",
      "startFrame": 1584,
      "endFrame": 1591,
      "highlight": false
    },
    {
      "text": "GERAK",
      "startFrame": 1591,
      "endFrame": 1620,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1620,
      "endFrame": 1627,
      "highlight": false
    },
    {
      "text": "LANGSUNG",
      "startFrame": 1627,
      "endFrame": 1639,
      "highlight": false
    },
    {
      "text": "TERDUDUK",
      "startFrame": 1639,
      "endFrame": 1658,
      "highlight": false
    },
    {
      "text": "LEMAS",
      "startFrame": 1658,
      "endFrame": 1669,
      "highlight": false
    },
    {
      "text": "SAMBIL",
      "startFrame": 1669,
      "endFrame": 1679,
      "highlight": false
    },
    {
      "text": "MENGATUR",
      "startFrame": 1679,
      "endFrame": 1689,
      "highlight": false
    },
    {
      "text": "NAPAS",
      "startFrame": 1689,
      "endFrame": 1717,
      "highlight": false
    },
    {
      "text": "MENGIRA",
      "startFrame": 1717,
      "endFrame": 1737,
      "highlight": false
    },
    {
      "text": "BARUSAN",
      "startFrame": 1737,
      "endFrame": 1751,
      "highlight": false
    },
    {
      "text": "CUMA",
      "startFrame": 1751,
      "endFrame": 1759,
      "highlight": false
    },
    {
      "text": "HALUSINASI",
      "startFrame": 1759,
      "endFrame": 1776,
      "highlight": true
    },
    {
      "text": "TIDUR",
      "startFrame": 1776,
      "endFrame": 1797,
      "highlight": false
    },
    {
      "text": "SAMPAI",
      "startFrame": 1814,
      "endFrame": 1829,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 1829,
      "endFrame": 1837,
      "highlight": false
    },
    {
      "text": "MEMUTAR",
      "startFrame": 1837,
      "endFrame": 1850,
      "highlight": false
    },
    {
      "text": "HASIL",
      "startFrame": 1850,
      "endFrame": 1862,
      "highlight": false
    },
    {
      "text": "REKAMAN",
      "startFrame": 1862,
      "endFrame": 1874,
      "highlight": true
    },
    {
      "text": "VIDEO",
      "startFrame": 1874,
      "endFrame": 1886,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1886,
      "endFrame": 1892,
      "highlight": false
    },
    {
      "text": "HP-NYA",
      "startFrame": 1892,
      "endFrame": 1922,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 1922,
      "endFrame": 1927,
      "highlight": false
    },
    {
      "text": "MENIT",
      "startFrame": 1927,
      "endFrame": 1937,
      "highlight": false
    },
    {
      "text": "JAM",
      "startFrame": 1937,
      "endFrame": 1945,
      "highlight": false
    },
    {
      "text": "TIGA",
      "startFrame": 1945,
      "endFrame": 1954,
      "highlight": false
    },
    {
      "text": "LEWAT",
      "startFrame": 1954,
      "endFrame": 1963,
      "highlight": false
    },
    {
      "text": "LIMA",
      "startFrame": 1963,
      "endFrame": 1968,
      "highlight": false
    },
    {
      "text": "BELAS",
      "startFrame": 1968,
      "endFrame": 1992,
      "highlight": false
    },
    {
      "text": "TUBUHNYA",
      "startFrame": 1992,
      "endFrame": 2009,
      "highlight": false
    },
    {
      "text": "MEMANG",
      "startFrame": 2009,
      "endFrame": 2016,
      "highlight": false
    },
    {
      "text": "TERBARING",
      "startFrame": 2016,
      "endFrame": 2030,
      "highlight": false
    },
    {
      "text": "KAKU",
      "startFrame": 2030,
      "endFrame": 2041,
      "highlight": true
    },
    {
      "text": "DI",
      "startFrame": 2041,
      "endFrame": 2046,
      "highlight": false
    },
    {
      "text": "KASUR",
      "startFrame": 2046,
      "endFrame": 2074,
      "highlight": false
    },
    {
      "text": "TAPI",
      "startFrame": 2074,
      "endFrame": 2084,
      "highlight": false
    },
    {
      "text": "PINTU",
      "startFrame": 2084,
      "endFrame": 2093,
      "highlight": false
    },
    {
      "text": "LEMARI",
      "startFrame": 2093,
      "endFrame": 2104,
      "highlight": true
    },
    {
      "text": "KAYU",
      "startFrame": 2104,
      "endFrame": 2112,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 2112,
      "endFrame": 2116,
      "highlight": false
    },
    {
      "text": "BELAKANGNYA",
      "startFrame": 2116,
      "endFrame": 2153,
      "highlight": false
    },
    {
      "text": "BENERAN",
      "startFrame": 2153,
      "endFrame": 2162,
      "highlight": false
    },
    {
      "text": "TERBUKA",
      "startFrame": 2162,
      "endFrame": 2182,
      "highlight": true
    },
    {
      "text": "PELAN",
      "startFrame": 2182,
      "endFrame": 2189,
      "highlight": false
    },
    {
      "text": "SENDIRI",
      "startFrame": 2189,
      "endFrame": 2218,
      "highlight": false
    },
    {
      "text": "DAN",
      "startFrame": 2218,
      "endFrame": 2225,
      "highlight": false
    },
    {
      "text": "TEPAT",
      "startFrame": 2225,
      "endFrame": 2238,
      "highlight": false
    },
    {
      "text": "DI",
      "startFrame": 2238,
      "endFrame": 2242,
      "highlight": false
    },
    {
      "text": "DEKAT",
      "startFrame": 2242,
      "endFrame": 2250,
      "highlight": false
    },
    {
      "text": "MIKROFON",
      "startFrame": 2250,
      "endFrame": 2263,
      "highlight": true
    },
    {
      "text": "HP",
      "startFrame": 2263,
      "endFrame": 2285,
      "highlight": false
    },
    {
      "text": "TEREKAM",
      "startFrame": 2285,
      "endFrame": 2299,
      "highlight": false
    },
    {
      "text": "SUARA",
      "startFrame": 2299,
      "endFrame": 2309,
      "highlight": false
    },
    {
      "text": "BISIKAN",
      "startFrame": 2309,
      "endFrame": 2321,
      "highlight": true
    },
    {
      "text": "PELAN",
      "startFrame": 2321,
      "endFrame": 2340,
      "highlight": false
    },
    {
      "text": "JANGAN",
      "startFrame": 2363,
      "endFrame": 2373,
      "highlight": false
    },
    {
      "text": "BERISIK",
      "startFrame": 2373,
      "endFrame": 2409,
      "highlight": true
    },
    {
      "text": "KAYAKNYA",
      "startFrame": 2409,
      "endFrame": 2430,
      "highlight": false
    },
    {
      "text": "DIA",
      "startFrame": 2430,
      "endFrame": 2438,
      "highlight": false
    },
    {
      "text": "UDAH",
      "startFrame": 2438,
      "endFrame": 2445,
      "highlight": false
    },
    {
      "text": "MELEK",
      "startFrame": 2445,
      "endFrame": 2464,
      "highlight": true
    }
  ],
  "sfxCues": [
    {
      "id": "ep8-room-hum",
      "src": "assets/ketindihan-rekam-hp/sfx/night_room_hum.mp3",
      "startFrame": 0,
      "durationInFrames": 1805,
      "volume": 0.42
    },
    {
      "id": "ep8-heartbeat-1",
      "src": "assets/ketindihan-rekam-hp/sfx/muffled_heartbeat.mp3",
      "startFrame": 205,
      "durationInFrames": 134,
      "volume": 0.62
    },
    {
      "id": "ep8-heartbeat-2",
      "src": "assets/ketindihan-rekam-hp/sfx/muffled_heartbeat.mp3",
      "startFrame": 1220,
      "durationInFrames": 134,
      "volume": 0.66
    },
    {
      "id": "ep8-mattress",
      "src": "assets/ketindihan-rekam-hp/sfx/mattress_creak.mp3",
      "startFrame": 1418,
      "durationInFrames": 72,
      "volume": 0.62
    },
    {
      "id": "ep8-gasp",
      "src": "assets/ketindihan-rekam-hp/sfx/gasp_wakeup.mp3",
      "startFrame": 1496,
      "durationInFrames": 48,
      "volume": 0.58
    },
    {
      "id": "ep8-tap-play",
      "src": "assets/ketindihan-rekam-hp/sfx/phone_tap_play.mp3",
      "startFrame": 1806,
      "durationInFrames": 36,
      "volume": 0.72
    },
    {
      "id": "ep8-wardrobe-creak",
      "src": "assets/ketindihan-rekam-hp/sfx/wardrobe_creak_mic.mp3",
      "startFrame": 2096,
      "durationInFrames": 82,
      "volume": 0.68
    }
  ]
};
