import { router } from 'expo-router';

import { AppText, Button, Screen } from '@/components/ui';
import { CategoryPicker } from '@/features/category-picker';
import { useApp } from '@/state/app-state';

export default function CategoriesScreen() {
  const count = useApp().settings.categories.length;
  return (
    <Screen underHeader>
      <AppText variant="title">¿Qué te interesa?</AppText>
      <AppText tone="textSecondary">Elige al menos un tema. Puedes cambiarlos después.</AppText>
      <CategoryPicker />
      <Button label="Continuar" disabled={!count} onPress={() => router.push('/schedule')} />
    </Screen>
  );
}
