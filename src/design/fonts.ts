import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadPlusJakartaSans } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';

export const { fontFamily: MONTSERRAT_FONT_FAMILY } = loadMontserrat('normal', {
  weights: ['800', '900'],
  subsets: ['latin'],
});

export const { fontFamily: JAKARTA_FONT_FAMILY } = loadPlusJakartaSans('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

export const { fontFamily: FRAUNCES_FONT_FAMILY } = loadFraunces('normal', {
  weights: ['700', '800'],
  subsets: ['latin'],
});

export const { fontFamily: FRAUNCES_ITALIC_FONT_FAMILY } = loadFraunces('italic', {
  weights: ['700'],
  subsets: ['latin'],
});
