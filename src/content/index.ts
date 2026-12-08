import { capaDeOzono } from './articles/capa-de-ozono';
import { guernica } from './articles/guernica';
import { nacimientoWeb } from './articles/nacimiento-web';
import { viruela } from './articles/viruela';
import { votoMujeresMexico } from './articles/voto-mujeres-mexico';
import type { Article } from './types';

export type { Article, ArticleMeta } from './types';

// Lecturas incluidas en la app: funcionan desde el primer momento y sin conexión.
export const catalog: Article[] = [
  capaDeOzono,
  votoMujeresMexico,
  guernica,
  viruela,
  nacimientoWeb,
];

export const findArticle = (id: string) => catalog.find((article) => article.id === id);

const LONG_READ = 7;

export const matchesLength = (minutes: number, preference: 5 | 10 | null) =>
  preference === null || (preference === 10) === minutes > LONG_READ;
