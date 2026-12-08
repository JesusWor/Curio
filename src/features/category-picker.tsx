import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Glass, Icon } from '@/components/ui';
import { categories } from '@/content/categories';
import { useApp } from '@/state/app-state';
import { radius, space, useTheme } from '@/theme/theme';

export function CategoryPicker() {
  const { settings, library, update } = useApp();
  const { colors } = useTheme();

  const toggle = (id: string) =>
    update({
      categories: settings.categories.includes(id)
        ? settings.categories.filter((item) => item !== id)
        : [...settings.categories, id],
    });

  return categories.map(({ id, name, description, icon, gradient }) => {
    const selected = settings.categories.includes(id);
    const count = library.filter((article) => article.categoryId === id).length;
    return (
      <Pressable
        key={id}
        accessibilityRole="checkbox"
        accessibilityLabel={name}
        accessibilityState={{ checked: selected }}
        onPress={() => toggle(id)}
      >
        <Glass style={styles.row}>
          <View style={[styles.icon, { backgroundColor: gradient[0] }]}>
            <Icon name={icon} color="#FFFFFF" />
          </View>
          <View style={styles.text}>
            <AppText variant="label">{name}</AppText>
            <AppText variant="caption" tone="textSecondary">
              {count ? description : `${description}. Próximamente`}
            </AppText>
          </View>
          <Icon
            name={
              selected
                ? { ios: 'checkmark.circle.fill', web: 'check_circle' }
                : { ios: 'circle', web: 'circle' }
            }
            size={26}
            color={selected ? colors.primary : colors.textSecondary}
          />
        </Glass>
      </Pressable>
    );
  });
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1 },
});
