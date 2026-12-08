import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Chip, Glass, Icon } from '@/components/ui';
import { MAX_TIMES, sortTimes, type Time } from '@/services/schedule';
import { useApp } from '@/state/app-state';
import { space, useTheme } from '@/theme/theme';
import { formatTime } from '@/utils/format';

const days = [
  { value: 1, short: 'L', name: 'Lunes' },
  { value: 2, short: 'M', name: 'Martes' },
  { value: 3, short: 'X', name: 'Miércoles' },
  { value: 4, short: 'J', name: 'Jueves' },
  { value: 5, short: 'V', name: 'Viernes' },
  { value: 6, short: 'S', name: 'Sábado' },
  { value: 0, short: 'D', name: 'Domingo' },
];

const durations = [
  { value: null, label: 'Ambas' },
  { value: 5, label: 'Cortas (5 min)' },
  { value: 10, label: 'Largas (10 min)' },
] as const;

const toDate = ({ hour, minute }: Time) => new Date(2026, 0, 1, hour, minute);

export function ScheduleEditor() {
  const { settings, update } = useApp();
  const { colors, isDark } = useTheme();
  const { times, weekdays } = settings;

  const replaceTime = (index: number, date: Date) =>
    update({
      times: sortTimes(
        times.map((time, i) =>
          i === index ? { hour: date.getHours(), minute: date.getMinutes() } : time,
        ),
      ),
    });

  const addTime = () => {
    const hours = [8, 14, 20, 11, 17, 22, 6];
    const hour =
      hours.find((h) => !times.some((time) => time.hour === h && time.minute === 0)) ?? 12;
    update({ times: sortTimes([...times, { hour, minute: 0 }]) });
  };

  const toggleDay = (day: number) => {
    const next = weekdays.includes(day) ? weekdays.filter((d) => d !== day) : [...weekdays, day];
    if (next.length) update({ weekdays: next });
  };

  return (
    <>
      <Glass style={styles.group}>
        <AppText variant="heading">Duración</AppText>
        <View style={styles.chips}>
          {durations.map(({ value, label }) => (
            <Chip
              key={label}
              label={label}
              selected={settings.minutes === value}
              onPress={() => update({ minutes: value })}
            />
          ))}
        </View>
      </Glass>
      <Glass style={styles.group}>
        <AppText variant="heading">Horarios</AppText>
        {times.map((time, index) => (
          <View key={`${time.hour}:${time.minute}`} style={styles.row}>
            <AppText variant="label" style={styles.flex}>
              Entrega {index + 1}
            </AppText>
            {Platform.OS === 'web' ? (
              <AppText>{formatTime(toDate(time))}</AppText>
            ) : (
              <DateTimePicker
                mode="time"
                display="compact"
                locale="es-MX"
                themeVariant={isDark ? 'dark' : 'light'}
                accentColor={colors.primary}
                value={toDate(time)}
                onValueChange={(_, date) => replaceTime(index, date)}
              />
            )}
            {times.length > 1 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Quitar entrega ${index + 1}`}
                hitSlop={10}
                onPress={() => update({ times: times.filter((_, i) => i !== index) })}
              >
                <Icon
                  name={{ ios: 'minus.circle.fill', web: 'remove_circle' }}
                  size={24}
                  color={colors.textSecondary}
                />
              </Pressable>
            )}
          </View>
        ))}
        {times.length < MAX_TIMES && <Button secondary label="Agregar horario" onPress={addTime} />}
      </Glass>
      <Glass style={styles.group}>
        <AppText variant="heading">Días</AppText>
        <View style={styles.days}>
          {days.map(({ value, short, name }) => (
            <Chip
              key={value}
              label={short}
              accessibilityLabel={name}
              selected={weekdays.includes(value)}
              onPress={() => toggleDay(value)}
            />
          ))}
        </View>
      </Glass>
    </>
  );
}

const styles = StyleSheet.create({
  group: { gap: space.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  days: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 44 },
  flex: { flex: 1 },
});
