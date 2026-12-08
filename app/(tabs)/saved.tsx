import { ArticleCard } from '@/components/article-card';
import { AppText, Screen } from '@/components/ui';
import type { ArticleMeta } from '@/content';
import { useApp } from '@/state/app-state';

export default function SavedScreen() {
  const { bookmarks, history, downloaded, library, pending } = useApp();
  const known = new Map([...library, ...downloaded].map((article) => [article.id, article]));
  const upcoming = new Set(pending.map((article) => article.id));
  const saved = new Set(bookmarks);

  return (
    <Screen>
      <AppText variant="title">Guardados</AppText>
      <ArticleList
        articles={bookmarks.map((id) => known.get(id))}
        empty="Toca el marcador en una lectura para conservarla. Las guardadas no se borran."
      />
      <AppText variant="heading">Descargadas</AppText>
      <ArticleList
        articles={downloaded.filter(({ id }) => !saved.has(id) && !upcoming.has(id))}
        empty="Aquí verás las lecturas que puedes abrir sin conexión."
      />
      <AppText variant="heading">Historial</AppText>
      <ArticleList
        articles={history.map((event) => known.get(event.articleId))}
        empty="Aquí verás las lecturas que hayas abierto."
      />
    </Screen>
  );
}

function ArticleList({
  articles,
  empty,
}: {
  articles: (ArticleMeta | undefined)[];
  empty: string;
}) {
  const found = articles.filter((article) => article !== undefined);
  if (!found.length) return <AppText tone="textSecondary">{empty}</AppText>;
  return found.map((article) => <ArticleCard key={article.id} article={article} />);
}
