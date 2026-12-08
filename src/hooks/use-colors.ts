import { useColorScheme } from 'react-native';

import { colors } from '@/theme/colors';

export function useColors() {
  return colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
}
