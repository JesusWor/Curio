import { Stack } from 'expo-router';

import { useTheme } from '@/theme/theme';

export const unstable_settings = { anchor: 'welcome' };

export default function OnboardingLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        title: '',
        headerTransparent: true,
        headerTintColor: colors.primary,
        headerBackButtonDisplayMode: 'minimal',
      }}
    >
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="categories" />
      <Stack.Screen name="schedule" />
    </Stack>
  );
}
