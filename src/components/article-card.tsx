import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText, Cover, Glass, ProgressBar } from '@/components/ui';
import type { ArticleMeta } from '@/content';
import { findCategory } from '@/content/categories';
import { useApp } from '@/state/app-state';
import { space } from '@/theme/theme';

export function ArticleCard({ article, featured }: { article: ArticleMeta; featured?: boolean }) {
  const { history, bookmarks } = useApp();
  const event = history.find((item) => item.articleId === article.id);
  const status = [
    `${article.minutes} min`,
    event?.completedAt ? 'Leída' : null,
    bookmarks.includes(article.id) ? 'Guardada' : null,
  ].filter(Boolean);

  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => router.push({ pathname: '/article/[id]', params: { id: article.id } })}
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
    >
      <Glass style={{ padding: 0 }}>
        <Cover categoryId={article.categoryId} height={featured ? 170 : 84} />
        <View style={{ padding: space.md, gap: 6 }}>
          <AppText variant="caption" tone="accent">
            {findCategory(article.categoryId).name}
          </AppText>
          <AppText variant="heading">{article.title}</AppText>
          <AppText variant="caption" tone="textSecondary">
            {article.subtitle}
          </AppText>
          <AppText variant="caption" tone="textSecondary">
            {status.join('  ·  ')}
          </AppText>
          {event && !event.completedAt && <ProgressBar value={event.progress} />}
        </View>
      </Glass>
    </Pressable>
  );
}
