import { NativeTabs } from 'expo-router/native-tabs';

import { useTheme } from '@/theme/theme';

const tabs = [
  { name: 'index', label: 'Inicio', icon: 'house.fill' },
  { name: 'explore', label: 'Explorar', icon: 'safari.fill' },
  { name: 'saved', label: 'Guardados', icon: 'bookmark.fill' },
  { name: 'profile', label: 'Perfil', icon: 'person.fill' },
] as const;

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <NativeTabs tintColor={colors.primary}>
      {tabs.map(({ name, label, icon }) => (
        <NativeTabs.Trigger key={name} name={name}>
          <NativeTabs.Trigger.Icon sf={icon} />
          <NativeTabs.Trigger.Label>{label}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
