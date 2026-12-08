import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { SymbolView } from 'expo-symbols';
import { useState, type ReactNode } from 'react';
import {
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextProps,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { findCategory, type IconName } from '@/content/categories';
import { radius, space, type, useTheme } from '@/theme/theme';

type Tone = 'text' | 'textSecondary' | 'primary' | 'accent';

export function AppText({
  variant = 'body',
  tone = 'text',
  style,
  ...props
}: TextProps & { variant?: keyof typeof type; tone?: Tone }) {
  const { colors } = useTheme();
  const isHeader = variant === 'display' || variant === 'title' || variant === 'heading';
  return (
    <Text
      accessibilityRole={isHeader ? 'header' : undefined}
      maxFontSizeMultiplier={1.6}
      style={[type[variant], { color: colors[tone] }, style]}
      {...props}
    />
  );
}

export function Icon({ name, size = 22, color }: { name: IconName; size?: number; color: string }) {
  return <SymbolView name={name} size={size} tintColor={color} />;
}

/** Fondo con degradados suaves: es lo que se difumina detrás de las tarjetas de cristal. */
export function Background() {
  const { colors } = useTheme();
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.glowA, 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.8, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['transparent', colors.glowB]}
        start={{ x: 0.2, y: 0.5 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

export function Screen({
  children,
  underHeader,
  onRefresh,
}: {
  children: ReactNode;
  underHeader?: boolean;
  onRefresh?: () => Promise<void>;
}) {
  const [refreshing, setRefreshing] = useState(false);
  const handleRefresh = async () => {
    setRefreshing(true);
    await onRefresh?.();
    setRefreshing(false);
  };
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.fill}>
      <Background />
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        refreshControl={
          onRefresh && (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              progressViewOffset={insets.top}
            />
          )
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + (underHeader ? 56 : Platform.OS === 'web' ? 80 : space.lg),
          paddingBottom: insets.bottom + 110,
          paddingHorizontal: 20,
          gap: space.md,
        }}
      >
        {children}
      </ScrollView>
    </View>
  );
}

export function Glass({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors, isDark } = useTheme();
  return (
    <View style={[styles.glass, { borderColor: colors.glassBorder }]}>
      <BlurView intensity={40} tint={isDark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
      <View style={[{ backgroundColor: colors.glass, padding: space.md }, style]}>{children}</View>
    </View>
  );
}

export function Button({
  label,
  onPress,
  secondary,
  disabled,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: secondary ? colors.track : colors.primary },
        { opacity: disabled ? 0.4 : pressed ? 0.75 : 1 },
      ]}
    >
      <Text style={[type.label, { color: secondary ? colors.text : colors.onPrimary }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Chip({
  label,
  selected,
  onPress,
  accessibilityLabel,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: selected ? colors.primary : colors.track }]}
    >
      <Text style={[type.label, { color: selected ? colors.onPrimary : colors.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Portada provisional: degradado e icono de la categoría. */
export function Cover({ categoryId, height }: { categoryId: string; height: number }) {
  const { gradient, icon } = findCategory(categoryId);
  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ height }}
    >
      <View style={styles.coverIcon}>
        <Icon name={icon} size={height * 0.42} color="rgba(255,255,255,0.85)" />
      </View>
    </LinearGradient>
  );
}

export function ProgressBar({ value }: { value: number }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.track, { backgroundColor: colors.track }]}>
      <View style={{ width: `${value * 100}%`, height: 4, backgroundColor: colors.primary }} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  glass: { borderRadius: radius.lg, borderWidth: 1, overflow: 'hidden' },
  button: {
    minHeight: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
  },
  chip: {
    minHeight: 44,
    minWidth: 40,
    borderRadius: 22,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverIcon: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  track: { height: 4, borderRadius: 2, overflow: 'hidden' },
});
