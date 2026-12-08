import { router } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Background, Button, Glass } from '@/components/ui';
import { space } from '@/theme/theme';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <Background />
      <View
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          padding: 20,
          paddingBottom: insets.bottom + space.lg,
        }}
      >
        <Glass style={{ padding: space.lg, gap: space.md }}>
          <AppText variant="display">Curio</AppText>
          <AppText>
            Aprende algo nuevo cada día con lecturas breves sobre historia, arte, tecnología,
            feminismo y medio ambiente. Tú eliges los temas y la hora.
          </AppText>
          <Button label="Comenzar" onPress={() => router.push('/categories')} />
        </Glass>
      </View>
    </View>
  );
}
