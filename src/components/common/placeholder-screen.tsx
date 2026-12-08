import { Link, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/hooks/use-colors';

type Props = {
  title: string;
  description: string;
  links?: { label: string; href: Href }[];
};

// Pantalla provisional de la Fase 1. Cada fase la sustituye por la pantalla real.
export function PlaceholderScreen({ title, description, links = [] }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 32 }]}
    >
      <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
        {title}
      </Text>
      <Text style={[styles.description, { color: colors.text }]}>{description}</Text>
      {links.map(({ label, href }) => (
        <Link key={label} href={href} asChild>
          <Pressable
            accessibilityRole="link"
            style={{ ...styles.link, backgroundColor: colors.surface }}
          >
            <Text style={[styles.linkText, { color: colors.primary }]}>{label}</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 16 },
  title: { fontSize: 32, fontWeight: '700' },
  description: { fontSize: 17, lineHeight: 24 },
  link: { borderRadius: 16, padding: 16 },
  linkText: { fontSize: 17, fontWeight: '600' },
});
