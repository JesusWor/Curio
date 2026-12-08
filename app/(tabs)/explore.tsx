import { useState } from 'react';
import { ScrollView, TextInput } from 'react-native';

import { ArticleCard } from '@/components/article-card';
import { AppText, Button, Chip, Glass, Screen } from '@/components/ui';
import { categories, findCategory } from '@/content/categories';
import { useApp } from '@/state/app-state';
import { space, type, useTheme } from '@/theme/theme';
import { normalize } from '@/utils/format';

const PAGE = 30;

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const { colors, isDark } = useTheme();

  const { library, download } = useApp();
  const [limit, setLimit] = useState(PAGE);
  const available = categories.filter(({ id }) => library.some((a) => a.categoryId === id));
  const results = library.filter(
    (article) =>
      (!category || article.categoryId === category) &&
      normalize(`${findCategory(article.categoryId).name} ${JSON.stringify(article)}`).includes(
        normalize(query.trim()),
      ),
  );

  return (
    <Screen onRefresh={() => download(true)}>
      <AppText variant="title">Explorar</AppText>
      <Glass style={{ paddingVertical: 4 }}>
        <TextInput
          accessibilityLabel="Buscar lecturas"
          placeholder="Buscar lecturas"
          placeholderTextColor={colors.textSecondary}
          keyboardAppearance={isDark ? 'dark' : 'light'}
          clearButtonMode="while-editing"
          returnKeyType="search"
          value={query}
          onChangeText={setQuery}
          style={{ fontSize: type.body.fontSize, color: colors.text, minHeight: 44 }}
        />
      </Glass>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -20, flexGrow: 0 }}
        contentContainerStyle={{ gap: space.sm, paddingHorizontal: 20 }}
      >
        <Chip label="Todas" selected={!category} onPress={() => setCategory(null)} />
        {available.map(({ id, name }) => (
          <Chip key={id} label={name} selected={category === id} onPress={() => setCategory(id)} />
        ))}
      </ScrollView>
      {results.slice(0, limit).map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
      {results.length > limit && (
        <Button secondary label="Ver más" onPress={() => setLimit(limit + PAGE)} />
      )}
      {results.length === 0 && <AppText tone="textSecondary">No encontramos lecturas.</AppText>}
    </Screen>
  );
}
