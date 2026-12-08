import { openDatabaseAsync, openDatabaseSync, type SQLiteDatabase } from 'expo-sqlite';

import type { Article, ArticleMeta } from '@/content';
import { RETENTION_MS, type Time } from '@/services/schedule';

export type Settings = {
  onboarded: boolean;
  categories: string[];
  /** null: lecturas de cualquier duración. */
  minutes: 5 | 10 | null;
  times: Time[];
  /** 0 es domingo, igual que Date.getDay(). */
  weekdays: number[];
  paused: boolean;
  notifications: boolean;
  theme: 'system' | 'light' | 'dark';
  fontScale: number;
  lastSync: number;
  /** Última vez que se consultaron las lecturas publicadas. */
  lastFetch: number;
};

export type ReadingEvent = {
  articleId: string;
  progress: number;
  updatedAt: number;
  completedAt: number | null;
};

const defaults: Settings = {
  onboarded: false,
  categories: [],
  minutes: null,
  times: [8, 14, 20].map((hour) => ({ hour, minute: 0 })),
  weekdays: [0, 1, 2, 3, 4, 5, 6],
  paused: false,
  notifications: false,
  theme: 'system',
  fontScale: 1,
  lastSync: 0,
  lastFetch: 0,
};

let db: SQLiteDatabase;

/** Solo en web: hay que esperar a que cargue SQLite antes de usarlo de forma síncrona. */
export const warmUpWeb = () => openDatabaseAsync('warmup.db');

export function openDatabase() {
  db = openDatabaseSync('curio.db');
  // Guardados, historial y preferencias viven fuera de cached_articles para sobrevivir al borrado.
  db.execSync(`
  CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS cached_articles (
    id TEXT PRIMARY KEY, content TEXT NOT NULL,
    downloaded_at INTEGER NOT NULL, expires_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS remote_articles (id TEXT PRIMARY KEY, meta TEXT NOT NULL, position INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS deliveries (slot INTEGER PRIMARY KEY, article_id TEXT NOT NULL UNIQUE);
  CREATE TABLE IF NOT EXISTS bookmarks (article_id TEXT PRIMARY KEY, created_at INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS reading_events (
    article_id TEXT PRIMARY KEY, progress REAL NOT NULL,
    updated_at INTEGER NOT NULL, completed_at INTEGER
  );
`);
}

export function loadSettings(): Settings {
  const [row] = db.getAllSync<{ value: string }>('SELECT value FROM settings WHERE id = 1');
  return row ? { ...defaults, ...JSON.parse(row.value) } : defaults;
}

export function saveSettings(settings: Settings) {
  db.runSync('INSERT OR REPLACE INTO settings (id, value) VALUES (1, ?)', JSON.stringify(settings));
}

/** Guarda la lectura para leerla sin conexión. Si ya estaba, conserva su fecha de caducidad. */
export function cacheArticle(article: Article, now: number) {
  db.runSync(
    'INSERT OR IGNORE INTO cached_articles VALUES (?, ?, ?, ?)',
    article.id,
    JSON.stringify(article),
    now,
    now + RETENTION_MS,
  );
}

export function getCachedArticle(id: string): Article | undefined {
  const [row] = db.getAllSync<{ content: string }>(
    'SELECT content FROM cached_articles WHERE id = ?',
    id,
  );
  return row && JSON.parse(row.content);
}

export function purgeExpired(now: number) {
  db.runSync(
    `DELETE FROM cached_articles
     WHERE expires_at <= ? AND id NOT IN (SELECT article_id FROM bookmarks)`,
    now,
  );
}

export function clearCache() {
  db.runSync('DELETE FROM cached_articles WHERE id NOT IN (SELECT article_id FROM bookmarks)');
}

export function addDelivery(slot: number, article: Article, now: number) {
  db.withTransactionSync(() => {
    db.runSync('INSERT OR IGNORE INTO deliveries VALUES (?, ?)', slot, article.id);
    cacheArticle(article, now);
    // Los 15 días cuentan desde que se recibe, no desde que se descargó por adelantado.
    db.runSync(
      'UPDATE cached_articles SET expires_at = ? WHERE id = ?',
      now + RETENTION_MS,
      article.id,
    );
  });
}

export function deliveredIds(): string[] {
  return db
    .getAllSync<{ article_id: string }>('SELECT article_id FROM deliveries')
    .map((row) => row.article_id);
}

export function getInbox(now: number): { slot: number; article: Article }[] {
  return db
    .getAllSync<{ slot: number; content: string }>(
      `SELECT d.slot, c.content FROM deliveries d JOIN cached_articles c ON c.id = d.article_id
       WHERE d.slot > ? ORDER BY d.slot DESC`,
      now - RETENTION_MS,
    )
    .map((row) => ({ slot: row.slot, article: JSON.parse(row.content) }));
}

export function getBookmarks(): string[] {
  return db
    .getAllSync<{ article_id: string }>('SELECT article_id FROM bookmarks ORDER BY created_at DESC')
    .map((row) => row.article_id);
}

export function setBookmark(id: string, saved: boolean) {
  if (saved) db.runSync('INSERT OR IGNORE INTO bookmarks VALUES (?, ?)', id, Date.now());
  else db.runSync('DELETE FROM bookmarks WHERE article_id = ?', id);
}

export function getHistory(): ReadingEvent[] {
  return db.getAllSync<ReadingEvent>(
    `SELECT article_id AS articleId, progress, updated_at AS updatedAt, completed_at AS completedAt
     FROM reading_events ORDER BY updated_at DESC`,
  );
}

export function saveProgress(id: string, progress: number, completed: boolean) {
  const now = Date.now();
  db.runSync(
    `INSERT INTO reading_events VALUES (?, ?, ?, ?)
     ON CONFLICT (article_id) DO UPDATE SET
       progress = excluded.progress, updated_at = excluded.updated_at,
       completed_at = COALESCE(completed_at, excluded.completed_at)`,
    id,
    progress,
    now,
    completed ? now : null,
  );
}

export function getStorage() {
  const [row] = db.getAllSync<{ count: number; bytes: number; nextExpiry: number | null }>(
    `SELECT COUNT(*) AS count, COALESCE(SUM(LENGTH(CAST(content AS BLOB))), 0) AS bytes,
       MIN(CASE WHEN id NOT IN (SELECT article_id FROM bookmarks) THEN expires_at END) AS nextExpiry
     FROM cached_articles`,
  );
  return row;
}

export function getDownloaded(): Article[] {
  return db
    .getAllSync<{ content: string }>(
      'SELECT content FROM cached_articles ORDER BY downloaded_at DESC',
    )
    .map((row) => JSON.parse(row.content));
}

/** Lista de lecturas publicadas, de la más reciente a la más antigua. */
export function getRemoteIndex(): ArticleMeta[] {
  return db
    .getAllSync<{ meta: string }>('SELECT meta FROM remote_articles ORDER BY position')
    .map((row) => JSON.parse(row.meta));
}

export function saveRemoteIndex(items: ArticleMeta[]) {
  db.withTransactionSync(() => {
    db.runSync('DELETE FROM remote_articles');
    items.forEach((item, position) =>
      db.runSync(
        'INSERT OR IGNORE INTO remote_articles VALUES (?, ?, ?)',
        item.id,
        JSON.stringify(item),
        position,
      ),
    );
  });
}

/** Quita lo descargado por adelantado que se retiró del índice antes de entregarse o abrirse. */
export function removeWithdrawn() {
  db.runSync(
    `DELETE FROM cached_articles
     WHERE json_extract(content, '$.date') IS NOT NULL
       AND id NOT IN (SELECT id FROM remote_articles)
       AND id NOT IN (SELECT article_id FROM deliveries)
       AND id NOT IN (SELECT article_id FROM bookmarks)
       AND id NOT IN (SELECT article_id FROM reading_events)`,
  );
}
