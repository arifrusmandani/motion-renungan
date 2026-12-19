/**
 * Single source of truth untuk warna HEX, dimensi kanvas, tipografi, dan atmosfer.
 * Seluruh nilai diturunkan langsung dari hasil bedah di ../desain.md.
 */
export const DESIGN_TOKENS = {
  canvas: {
    width: 1080,
    height: 1920,
    fps: 30,
  },
  colors: {
    overlay: {
      titlePrimary: '#FFFFFF',
      titleAccent: '#EDC154',
      subtitleDefault: '#FFFFFF',
      subtitleHighlight: '#EFC051',
      subtitleStroke: '#000000',
      blackHold: '#000000',
    },
    atmosphere: {
      toonOutline: '#140017',
      toonOutlineShadow: '#0E0011',
      wallLit: '#84817D',
      wallMid: '#736D74',
      wallShadow: '#4A4547',
      nightMultiply: '#242238',
      nightHighlight: '#4B4E56',
      vignetteGradient:
        'radial-gradient(ellipse 75% 75% at 50% 48%, rgba(0, 0, 0, 0) 48%, rgba(10, 6, 8, 0.22) 78%, rgba(10, 6, 8, 0.52) 100%)',
    },
    characters: {
      suami: {
        skin: '#C78856',
        skinShadow: '#B17343',
        hair: '#0C0200',
        shirt: '#80A7CA',
        shirtShadow: '#6A8FB2',
      },
      istri: {
        skin: '#E1AB7E',
        skinShadow: '#D49F74',
        hijab: '#DAA31B',
        hijabShadow: '#BC860E',
        dressAct1: '#954757',
        dressAct1Shadow: '#823A4B',
        dressTimeSkip: '#146562',
        dressTimeSkipShadow: '#105755',
      },
      ibu: {
        skin: '#C58C57',
        skinShadow: '#8E4C1A',
        hijab: '#894A19',
        hijabShadow: '#6F3910',
        shirt: '#545629',
        shirtShadow: '#484B22',
      },
    },
    props: {
      tableclothRed: '#955046',
      tableclothCream: '#C0B4A4',
      rawonBroth: '#2C1203',
      rawonBeef: '#713007',
      rawonScallion: '#5F902B',
      kluwek: '#533232',
      ceramicCream: '#F1DFC6',
      steelGrey: '#807776',
      tikarTan: '#B2935A',
      calendarPaper: '#A4917A',
      calendarHeaderGreen: '#1D2F00',
      calendarMarkerRed: '#C30819',
      phoneTeal: '#023D3C',
      phoneEndRed: '#BF281A',
      mudikSky: '#799FC1',
      mudikTree: '#496E2E',
      mudikGround: '#85633C',
    },
  },
  typography: {
    title: {
      topPercent: '16.2%',
      line1Size: 86,
      line2Size: 74,
      gap: 12,
      shadow: '0px 5px 15px rgba(0, 0, 0, 0.65)',
    },
    subtitle: {
      topPercent: '73.1%',
      fontSize: 116,
      strokeWidthPx: 8,
      shadow: '0px 6px 16px rgba(0, 0, 0, 0.50)',
    },
  },
  audio: {
    voVolume: 1.0,
    bgmVolumeDuringVo: 0.13,
    bgmVolumeIdle: 0.18,
    sfxDefaultVolume: 0.75,
  },
} as const;
