import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Button, Cover, Glass, Icon, ProgressBar } from '@/components/ui';
import { findArticle, type Article } from '@/content';
import { findCategory, type IconName } from '@/content/categories';
import { cacheArticle, getCachedArticle, saveProgress } from '@/database/database';
import { fetchArticle } from '@/services/feed';
import { useApp } from '@/state/app-state';
import { space, type, useTheme } from '@/theme/theme';

const fontScales = [1, 1.15, 1.3, 0.9];

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [article, setArticle] = useState(() => getCachedArticle(id) ?? findArticle(id));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (article || failed) return;
    let active = true;
    fetchArticle(id)
      .then((result) => active && setArticle(result))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [id, article, failed]);

  if (!article) {
    return (
      <View style={{ flex: 1, padding: space.lg, gap: space.md }}>
        <AppText>
          {failed
            ? 'No pudimos descargar esta lectura. Revisa tu conexión.'
            : 'Descargando la lectura...'}
        </AppText>
        {failed && <Button secondary label="Reintentar" onPress={() => setFailed(false)} />}
      </View>
    );
  }
  return <Reader article={article} />;
}

function Reader({ article }: { article: Article }) {
  const { settings, bookmarks, history, update, toggleBookmark, refresh } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const previous = history.find((event) => event.articleId === article.id);
  const start = previous && !previous.completedAt ? previous.progress : 0;
  const [progress, setProgress] = useState(start);
  const latest = useRef(start);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const size = useRef({ content: 0, viewport: 0 });
  const restored = useRef(false);
  const saved = bookmarks.includes(article.id);

  // Se guarda al abrir y al salir. Al terminar se guarda en onScroll.
  useEffect(() => {
    cacheArticle(article, Date.now());
    saveProgress(article.id, latest.current, false);
    return () => {
      saveProgress(article.id, latest.current, latest.current >= 0.97);
      refresh();
    };
  }, [article, refresh]);

  const onScroll = ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
    const total = contentSize.height - layoutMeasurement.height;
    const value = total > 0 ? Math.min(1, Math.max(0, contentOffset.y / total)) : 1;
    if (value >= 0.97 && latest.current < 0.97) saveProgress(article.id, 1, true);
    latest.current = value;
    setProgress(value);
  };

  // Retoma la lectura donde se quedó, una sola vez, cuando ya se conocen ambas medidas.
  const restore = () => {
    const { content, viewport } = size.current;
    if (restored.current || !content || !viewport) return;
    restored.current = true;
    if (start > 0.02) {
      scroll.current?.scrollTo({ y: start * (content - viewport), animated: false });
    }
  };

  const nextScale = () =>
    update({
      fontScale: fontScales[(fontScales.indexOf(settings.fontScale) + 1) % fontScales.length],
    });

  const share = () =>
    Share.share({
      message: `${article.title}\n${article.subtitle}\n\n${article.conclusion}\n\nFuente: ${article.sources[0].url}`,
    }).catch(() => {});

  const body = {
    fontSize: Math.round(18 * settings.fontScale),
    lineHeight: Math.round(29 * settings.fontScale),
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <View style={styles.actions}>
              <HeaderButton
                label="Cambiar tamaño de letra"
                icon={{ ios: 'textformat.size', web: 'format_size' }}
                onPress={nextScale}
              />
              <HeaderButton
                label="Compartir"
                icon={{ ios: 'square.and.arrow.up', web: 'share' }}
                onPress={share}
              />
              <HeaderButton
                label={saved ? 'Quitar de guardados' : 'Guardar'}
                icon={
                  saved
                    ? { ios: 'bookmark.fill', web: 'bookmark_added' }
                    : { ios: 'bookmark', web: 'bookmark' }
                }
                onPress={() => toggleBookmark(article.id)}
              />
            </View>
          ),
        }}
      />
      <ProgressBar value={progress} />
      <ScrollView
        ref={scroll}
        testID="reader"
        onScroll={onScroll}
        scrollEventThrottle={64}
        onLayout={(event) => {
          size.current.viewport = event.nativeEvent.layout.height;
          restore();
        }}
        onContentSizeChange={(_, height) => {
          size.current.content = height;
          restore();
        }}
        contentContainerStyle={{ paddingBottom: insets.bottom + space.xl }}
      >
        <Cover categoryId={article.categoryId} height={200} />
        <View style={styles.content}>
          <AppText variant="caption" tone="accent">
            {[findCategory(article.categoryId).name, article.eventDate, `${article.minutes} min`]
              .filter(Boolean)
              .join('  ·  ')}
          </AppText>
          <AppText variant="title">{article.title}</AppText>
          <AppText tone="textSecondary">{article.subtitle}</AppText>
          {article.generated && (
            <AppText variant="caption" tone="textSecondary">
              Redactada con IA a partir de la fuente citada al final y cotejada con ella de forma
              automática. Puede contener errores.
            </AppText>
          )}
          {article.reviewed === false && (
            <AppText variant="caption" tone="textSecondary">
              Lectura de muestra, pendiente de revisión editorial.
            </AppText>
          )}
          <AppText style={[body, styles.intro]}>{article.intro}</AppText>
          {article.sections.map((section) => (
            <View key={section.title} style={styles.section}>
              <AppText variant="heading">{section.title}</AppText>
              {section.body.split('\n\n').map((paragraph) => (
                <AppText key={paragraph} style={body}>
                  {paragraph}
                </AppText>
              ))}
            </View>
          ))}
          <Glass style={styles.section}>
            <AppText variant="heading">Datos curiosos</AppText>
            {article.facts.map((fact) => (
              <AppText key={fact} style={body}>
                {fact}
              </AppText>
            ))}
          </Glass>
          <View style={styles.section}>
            <AppText variant="heading">Para quedarte con algo</AppText>
            <AppText style={body}>{article.conclusion}</AppText>
          </View>
          <View style={styles.section}>
            <AppText variant="heading">Fuentes</AppText>
            {article.sources.map(({ name, url }) => (
              <Pressable
                key={url}
                accessibilityRole="link"
                style={styles.source}
                onPress={() => void Linking.openURL(url)}
              >
                <AppText tone="primary" style={type.caption}>
                  {name}
                </AppText>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function HeaderButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: IconName;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.headerButton}
    >
      <Icon name={icon} color={colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row' },
  headerButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: space.md },
  intro: { fontWeight: '500' },
  section: { gap: space.md },
  source: { minHeight: 44, justifyContent: 'center' },
});
