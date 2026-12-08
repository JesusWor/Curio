import { FEED_URL } from '@/config';
import type { Article, ArticleMeta } from '@/content';

const TIMEOUT_MS = 12_000;

const isText = (value: unknown): value is string => typeof value === 'string';

const isMeta = (item: ArticleMeta) =>
  /^[a-z0-9-]+$/.test(item?.id) &&
  isText(item.categoryId) &&
  isText(item.title) &&
  isText(item.subtitle) &&
  Number.isFinite(item.minutes);

const isArticle = (item: Article) =>
  isMeta(item) &&
  isText(item.intro) &&
  isText(item.conclusion) &&
  item.sections.every((section) => isText(section.title) && isText(section.body)) &&
  item.facts.every(isText) &&
  item.sources.length > 0 &&
  item.sources.every((source) => isText(source.name) && source.url.startsWith('https://'));

async function getJson<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${FEED_URL}/${path}`, { signal: controller.signal });
    if (!response.ok) throw new Error(`${response.status} en ${path}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchIndex(): Promise<ArticleMeta[]> {
  return (await getJson<ArticleMeta[]>('index.json')).filter(isMeta);
}

export async function fetchArticle(id: string): Promise<Article> {
  const article = await getJson<Article>(`articles/${encodeURIComponent(id)}.json`);
  if (!isArticle(article) || article.id !== id) throw new Error(`Lectura no válida: ${id}`);
  return article;
}
