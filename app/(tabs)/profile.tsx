import { router } from 'expo-router';
import { Alert, Linking, Platform, StyleSheet, Switch, View } from 'react-native';

import { AppText, Button, Chip, Glass, Screen } from '@/components/ui';
import { requestPermission } from '@/services/notifications';
import { useApp } from '@/state/app-state';
import { space, useTheme } from '@/theme/theme';
import { formatDay } from '@/utils/format';

const themes = [
  { value: 'system', label: 'Automático' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
] as const;

export default function ProfileScreen() {
  const { settings, storage, history, update, clearCache } = useApp();
  const completed = history.filter((event) => event.completedAt).length;

  const setNotifications = async (enabled: boolean) => {
    if (!enabled) return update({ notifications: false });
    if (await requestPermission()) return update({ notifications: true });
    Alert.alert('Avisos desactivados', 'Permite las notificaciones en Ajustes.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Abrir Ajustes', onPress: () => void Linking.openSettings() },
    ]);
  };

  return (
    <Screen>
      <AppText variant="title">Perfil</AppText>
      <AppText tone="textSecondary">
        {completed === 1 ? '1 lectura terminada' : `${completed} lecturas terminadas`}
      </AppText>

      <Glass style={styles.group}>
        <AppText variant="heading">Entregas</AppText>
        <Toggle label="Avisos" value={settings.notifications} onChange={setNotifications} />
        <Toggle
          label="Pausar entregas"
          value={settings.paused}
          onChange={(paused) => update({ paused })}
        />
        <Button secondary label="Mis temas" onPress={() => router.push('/topics')} />
        <Button secondary label="Horarios y duración" onPress={() => router.push('/delivery')} />
      </Glass>

      {Platform.OS !== 'web' && (
        <Glass style={styles.group}>
          <AppText variant="heading">Apariencia</AppText>
          <View style={styles.chips}>
            {themes.map(({ value, label }) => (
              <Chip
                key={value}
                label={label}
                selected={settings.theme === value}
                onPress={() => update({ theme: value })}
              />
            ))}
          </View>
        </Glass>
      )}

      <Glass style={styles.group}>
        <AppText variant="heading">Almacenamiento</AppText>
        <AppText tone="textSecondary">
          {`Lecturas descargadas: ${storage.count} (${(storage.bytes / 1024).toFixed(0)} KB). Se borran solas a los 15 días, salvo las que guardes.`}
          {storage.nextExpiry ? ` La próxima, el ${formatDay(storage.nextExpiry)}.` : ''}
        </AppText>
        <Button secondary label="Borrar descargas" disabled={!storage.count} onPress={clearCache} />
      </Glass>
    </Screen>
  );
}

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <AppText style={styles.flex}>{label}</AppText>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.primary }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: space.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  flex: { flex: 1 },
});
