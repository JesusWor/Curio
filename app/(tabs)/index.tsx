import { router } from 'expo-router';

import { ArticleCard } from '@/components/article-card';
import { AppText, Button, Glass, Screen } from '@/components/ui';
import { nextSlot } from '@/services/schedule';
import { useApp } from '@/state/app-state';
import { space } from '@/theme/theme';
import { formatDay, formatTime, isToday } from '@/utils/format';

export default function HomeScreen() {
  const { inbox, pending, library, offline, settings, download } = useApp();
  const now = new Date();
  const next = nextSlot(settings, now.getTime());
  const [featured, ...rest] = inbox.map((item) => item.article);
  const received = new Set(inbox.map((item) => item.article.id));
  const suggested = library
    .filter(({ id, categoryId }) => !received.has(id) && settings.categories.includes(categoryId))
    .slice(0, 2);

  const status = settings.paused
    ? 'Tus entregas están en pausa'
    : !pending.length
      ? 'Ya recibiste todas las lecturas de tus temas por ahora'
      : next
        ? `Próxima entrega: ${isToday(next) ? 'hoy' : formatDay(next)}, ${formatTime(next)}`
        : '';

  return (
    <Screen onRefresh={() => download(true)}>
      <AppText variant="caption" tone="textSecondary">
        {formatDay(now)}
      </AppText>
      <AppText variant="title">Tus lecturas</AppText>
      <AppText tone="textSecondary">{status}</AppText>
      {offline && (
        <AppText variant="caption" tone="textSecondary">
          No pudimos buscar lecturas nuevas. Las descargadas siguen disponibles.
        </AppText>
      )}

      {featured ? (
        <ArticleCard article={featured} featured />
      ) : (
        <Glass style={{ gap: space.md }}>
          <AppText variant="heading">Aún no hay lecturas</AppText>
          <AppText tone="textSecondary">
            Aparecerán aquí a la hora que elegiste. Agrega más temas para recibir otras.
          </AppText>
          <Button secondary label="Cambiar temas" onPress={() => router.push('/topics')} />
        </Glass>
      )}
      {rest.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}

      {suggested.length > 0 && <AppText variant="heading">De tus temas</AppText>}
      {suggested.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </Screen>
  );
}
