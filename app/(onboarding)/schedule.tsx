import { AppText, Button, Screen } from '@/components/ui';
import { ScheduleEditor } from '@/features/schedule-editor';
import { requestPermission } from '@/services/notifications';
import { useApp } from '@/state/app-state';

export default function ScheduleScreen() {
  const { finishOnboarding } = useApp();
  return (
    <Screen underHeader>
      <AppText variant="title">¿Cuándo quieres leer?</AppText>
      <AppText tone="textSecondary">Te avisaremos a esa hora cuando tu lectura esté lista.</AppText>
      <ScheduleEditor />
      <Button
        label="Activar avisos y empezar"
        onPress={async () => finishOnboarding(await requestPermission())}
      />
      <Button secondary label="Empezar sin avisos" onPress={() => finishOnboarding(false)} />
    </Screen>
  );
}
