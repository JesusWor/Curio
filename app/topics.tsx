import { AppText, Screen } from '@/components/ui';
import { CategoryPicker } from '@/features/category-picker';

export default function TopicsScreen() {
  return (
    <Screen underHeader>
      <AppText tone="textSecondary">Recibirás lecturas de los temas marcados.</AppText>
      <CategoryPicker />
    </Screen>
  );
}
