import { useColorScheme } from 'react-native';

// Paleta de la especificación. En el tema claro, textSecondary y accent van más oscuros
// que los originales (#747B91 y #159DBA) para alcanzar el contraste WCAG AA.
const palettes = {
  light: {
    background: '#F5F6FC',
    primary: '#6553D8',
    onPrimary: '#FFFFFF',
    accent: '#0B7189',
    text: '#202338',
    textSecondary: '#5C6379',
    glass: 'rgba(255,255,255,0.62)',
    glassBorder: 'rgba(255,255,255,0.9)',
    track: 'rgba(32,35,56,0.12)',
    glowA: 'rgba(117,100,232,0.30)',
    glowB: 'rgba(21,157,186,0.24)',
  },
  dark: {
    background: '#0B1020',
    primary: '#A197FF',
    onPrimary: '#0B1020',
    accent: '#39C6E6',
    text: '#F4F5FA',
    textSecondary: '#A7AEC5',
    glass: 'rgba(40,48,78,0.50)',
    glassBorder: 'rgba(255,255,255,0.14)',
    track: 'rgba(255,255,255,0.16)',
    glowA: 'rgba(139,124,255,0.34)',
    glowB: 'rgba(57,198,230,0.22)',
  },
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 12, md: 18, lg: 26 };

export const type = {
  display: { fontSize: 40, lineHeight: 46, fontWeight: '800', letterSpacing: -0.8 },
  title: { fontSize: 30, lineHeight: 36, fontWeight: '800', letterSpacing: -0.5 },
  heading: { fontSize: 21, lineHeight: 27, fontWeight: '700' },
  label: { fontSize: 17, lineHeight: 23, fontWeight: '600' },
  body: { fontSize: 17, lineHeight: 25 },
  caption: { fontSize: 14, lineHeight: 19 },
} as const;

export function useTheme() {
  const isDark = useColorScheme() === 'dark';
  return { isDark, colors: isDark ? palettes.dark : palettes.light };
}
