import { Screen } from '@/components/ui';
import { ScheduleEditor } from '@/features/schedule-editor';

export default function DeliveryScreen() {
  return (
    <Screen underHeader>
      <ScheduleEditor />
    </Screen>
  );
}
