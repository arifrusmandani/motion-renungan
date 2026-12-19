import type { EpisodeConfig } from './episode.schema';

/**
 * Episode demo 4 babak (~14 detik) untuk langsung mengetes seluruh mekanik desain.md:
 * - Opening Title 2 baris (0..75f)
 * - Hard cut antar shot dialog normal
 * - Linear cross-dissolve 13f pada lompatan waktu (time-skip) & flashback malam
 * - 3 preset kamera (narrativePush, calmPush, revealDolly)
 * - Subtitle 1-kata pop-in 3f dengan ~14% highlight emas (#EFC051)
 * - Hard cut ke layar hitam 18f (0.60s) di penutup
 *
 * Cara pakai episode nyata: duplikat file ini jadi episode-01.ts, lalu isi assetSrc,
 * voSrc, bgmSrc, dan sfxCues dengan path file di dalam folder public/.
 */
export const EPISODE_DEMO: EpisodeConfig = {
  id: 'EpisodeDemo',
  title: {
    line1: 'MASAKAN ISTRI',
    line2: 'VS MASAKAN IBU',
  },
  // Isi ketika aset audio sudah dimasukkan ke public/assets/demo/
  // voSrc: 'assets/demo/vo.mp3',
  // bgmSrc: 'assets/demo/bgm-dminor-100bpm.mp3',
  bgmSilenceRange: [240, 315],
  blackHoldFrames: 18,
  shots: [
    {
      id: 'shot-01',
      durationInFrames: 84, // 2.80s — Act 1 Hook
      transitionIn: 'hard',
      cameraPreset: 'narrativePush',
      origin: '50% 42%',
      placeholder: {
        character: 'suami',
        mood: 'neutral',
        label: 'Act 1 · Hook',
        note: 'Hard In · narrativePush',
      },
    },
    {
      id: 'shot-02',
      durationInFrames: 54, // 1.80s — Act 1 Reaksi
      transitionIn: 'hard',
      cameraPreset: 'narrativePush',
      origin: '50% 40%',
      placeholder: {
        character: 'istri',
        mood: 'sad',
        label: 'Act 1 · Reaksi Diam',
        note: 'Hard Cut · narrativePush',
      },
    },
    {
      id: 'shot-03',
      durationInFrames: 66, // 2.20s — Act 2 Time-Skip (+2 tahun, baju ganti teal)
      transitionIn: 'dissolve',
      dissolveFrames: 13,
      cameraPreset: 'narrativePush',
      origin: '50% 42%',
      placeholder: {
        character: 'istriTimeSkip',
        mood: 'neutral',
        label: 'Act 2 · Time-Skip 2 Tahun',
        note: 'Dissolve 13f · Gamis Teal',
      },
    },
    {
      id: 'shot-04',
      durationInFrames: 78, // 2.60s — Act 3 Twist (BGM silence drop!)
      transitionIn: 'hard',
      cameraPreset: 'narrativePush',
      origin: '50% 38%',
      placeholder: {
        character: 'ibu',
        mood: 'neutral',
        label: 'Act 3 · Twist Reveal',
        note: 'Hard Cut · BGM Silence Drop',
      },
    },
    {
      id: 'shot-05',
      durationInFrames: 84, // 2.80s — Act 4 Flashback malam (nightTint + revealDolly)
      transitionIn: 'dissolve',
      dissolveFrames: 13,
      cameraPreset: 'revealDolly',
      panX: -40,
      panY: 16,
      origin: '50% 48%',
      nightTint: true,
      placeholder: {
        character: 'scene',
        mood: 'night',
        label: 'Act 4 · Flashback Malam',
        note: 'Dissolve 13f · nightTint · revealDolly',
      },
    },
    {
      id: 'shot-06',
      durationInFrames: 102, // 3.40s — Act 4 Aftermath lambat
      transitionIn: 'dissolve',
      dissolveFrames: 13,
      cameraPreset: 'calmPush',
      origin: '50% 44%',
      placeholder: {
        character: 'suami',
        mood: 'shock',
        label: 'Act 4 · Renungan Akhir',
        note: 'Dissolve 13f · calmPush -> Black 18f',
      },
    },
  ],
  words: [
    // Act 1 (f=9..138)
    { text: 'TIAP', startFrame: 9, endFrame: 21 },
    { text: 'ISTRINYA', startFrame: 21, endFrame: 35 },
    { text: 'MASAK', startFrame: 35, endFrame: 47 },
    { text: 'RAWON', startFrame: 47, endFrame: 66 },
    { text: 'MASIH', startFrame: 66, endFrame: 78 },
    { text: 'KALAH', startFrame: 78, endFrame: 96, highlight: true },
    { text: 'SAMA', startFrame: 96, endFrame: 108 },
    { text: 'IBU', startFrame: 108, endFrame: 124 },
    { text: 'DIAM', startFrame: 124, endFrame: 138 },
    // Act 2 Time-Skip (f=144..195)
    { text: 'DUA', startFrame: 144, endFrame: 156 },
    { text: 'TAHUN', startFrame: 156, endFrame: 174, highlight: true },
    { text: 'BEGITU', startFrame: 174, endFrame: 192 },
    // Act 3 Twist (f=200..268)
    { text: 'ITU', startFrame: 200, endFrame: 214 },
    { text: 'ISTRIMU', startFrame: 214, endFrame: 236, highlight: true },
    { text: 'YANG', startFrame: 236, endFrame: 248 },
    { text: 'MASAK', startFrame: 248, endFrame: 266 },
    // Act 4 Flashback & Ending (f=276..415)
    { text: 'TAKARANNYA', startFrame: 276, endFrame: 298 },
    { text: 'SAMA', startFrame: 298, endFrame: 318, highlight: true },
    { text: 'KLUWEK', startFrame: 318, endFrame: 334 },
    { text: 'LIMA', startFrame: 334, endFrame: 350, highlight: true },
    { text: 'RENDAM', startFrame: 350, endFrame: 368 },
    { text: 'SEMALAM', startFrame: 368, endFrame: 392 },
    { text: 'KALAH', startFrame: 392, endFrame: 416, highlight: true },
  ],
  sfxCues: [
    // Contoh pemakaian SFX Foley (aktifkan setelah file .wav/.mp3 tersedia di public/assets/demo/sfx/):
    // { id: 'sfx-plop', src: 'assets/demo/sfx/water-plop.wav', startFrame: 290, volume: 0.25 },
  ],
};
