import { useWindowDimensions, type TextStyle } from 'react-native';

// Design tokens. Change a color here and the whole site updates.
// Big flat color fields (like Poro-blue snow, snax pink, hextech gold) do most of the work.
export const colors = {
  sky: '#8fd3f4', // main hero field
  skyDeep: '#4fb3e8',
  snow: '#f6fafd', // light band background
  mist: '#dcebf5', // hairlines, soft fills
  ink: '#16263a', // text
  night: '#0f2238', // dark section
  nightSoft: '#1a3250',
  snax: '#ff8fa8', // poro snax pink
  sun: '#ffd86b', // hextech gold
  aurora: '#b9a8f0', // freljord aurora
  white: '#ffffff',
  fog: '#8aa0b5',
  stone: '#5d7791',
};

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
};

export const MAX_WIDTH = 1180;
export const BREAKPOINT = 760;

// Small uppercase "eyebrow" labels used all over the place.
export const micro: TextStyle = {
  fontFamily: fonts.semibold,
  fontSize: 12,
  letterSpacing: 2.4,
  textTransform: 'uppercase',
};

// Fluid sizing: type scales with the window like CSS clamp().
export function useFluid() {
  const { width, height } = useWindowDimensions();
  const clamp = (min: number, v: number, max: number) => Math.round(Math.min(max, Math.max(min, v)));
  return {
    width,
    height,
    compact: width < BREAKPOINT,
    titleSize: clamp(44, width * 0.115, 140), // giant display titles
    headingSize: clamp(26, width * 0.04, 50), // statement headings
  };
}
