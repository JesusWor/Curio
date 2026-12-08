import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { warmUpWeb } from '@/database/database';
import { AppProvider, useApp } from '@/state/app-state';
import { useTheme } from '@/theme/theme';

export default function RootLayout() {
  const [ready, setReady] = useState(Platform.OS !== 'web');
  useEffect(() => {
    if (Platform.OS === 'web') void warmUpWeb().then(() => setReady(true));
  }, []);
  if (!ready) return null;
  return (
    <AppProvider>
      <RootStack />
    </AppProvider>
  );
}

function RootStack() {
  const { onboarded } = useApp().settings;
  const { colors, isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Protected guard={!onboarded}>
          <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
        </Stack.Protected>
        <Stack.Protected guard={onboarded}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="article/[id]" options={{ title: '' }} />
          <Stack.Screen
            name="topics"
            options={{ title: 'Mis temas', headerTransparent: true, headerStyle: {} }}
          />
          <Stack.Screen
            name="delivery"
            options={{ title: 'Entregas', headerTransparent: true, headerStyle: {} }}
          />
        </Stack.Protected>
      </Stack>
    </>
  );
}
