import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Appearance, AppState, Platform } from 'react-native';

import { catalog, matchesLength, type Article, type ArticleMeta } from '@/content';
import * as db from '@/database/database';
import { fetchArticle, fetchIndex } from '@/services/feed';
import { hasPermission, rescheduleNotifications } from '@/services/notifications';
import { dueSlots } from '@/services/schedule';

const FETCH_INTERVAL_MS = 30 * 60 * 1000;
const DAYS_AHEAD = 3;
const MAX_AHEAD = 18;

function snapshot() {
  const settings = db.loadSettings();
  return {
    settings,
    pending: pendingFor(settings),
    inbox: db.getInbox(Date.now()),
    bookmarks: db.getBookmarks(),
    history: db.getHistory(),
    downloaded: db.getDownloaded(),
    library: [...db.getRemoteIndex(), ...catalog] as ArticleMeta[],
    storage: db.getStorage(),
  };
}

const wanted = (settings: db.Settings, article: ArticleMeta) =>
  settings.categories.includes(article.categoryId) &&
  matchesLength(article.minutes, settings.minutes);

/** Lecturas listas para entregar: primero las descargadas más recientes, al final las incluidas. */
function pendingFor(settings: db.Settings): Article[] {
  const delivered = new Set(db.deliveredIds());
  // Una lectura retirada del índice ya no se entrega, aunque esté descargada.
  const published = new Set(db.getRemoteIndex().map((item) => item.id));
  const downloaded = db
    .getDownloaded()
    .filter((article) => article.date && published.has(article.id))
    .sort((a, b) => (a.date! < b.date! ? 1 : -1));
  return [...downloaded, ...catalog].filter(
    (article) => !delivered.has(article.id) && wanted(settings, article),
  );
}

/** Borra lo caducado y entrega lo que tocaba desde la última vez que se abrió la app. */
function synchronize() {
  const now = Date.now();
  db.purgeExpired(now);
  const settings = db.loadSettings();
  if (!settings.onboarded) return;
  const pending = pendingFor(settings);
  let lastSync = now;
  for (const slot of dueSlots(settings, settings.lastSync, now)) {
    const article = pending.shift();
    if (!article) {
      // Sin lecturas: las entregas de hoy quedan pendientes por si se descargan más tarde.
      lastSync = Math.max(slot, new Date(now).setHours(0, 0, 0, 0)) - 1;
      break;
    }
    db.addDelivery(slot, article, now);
  }
  db.saveSettings({ ...settings, lastSync });
}

/** Descarga por adelantado las lecturas de los próximos días, según los temas y horarios. */
async function downloadAhead() {
  const index = await fetchIndex();
  db.saveRemoteIndex(index);
  db.removeWithdrawn();
  const settings = db.loadSettings();
  const delivered = new Set(db.deliveredIds());
  const cached = new Set(db.getDownloaded().map((article) => article.id));
  const candidates = index.filter((item) => !delivered.has(item.id) && wanted(settings, item));
  const target = Math.min(settings.times.length * DAYS_AHEAD, MAX_AHEAD);
  const missing = candidates.slice(0, target).filter((item) => !cached.has(item.id));
  const results = await Promise.allSettled(missing.map((item) => fetchArticle(item.id)));
  for (const result of results) {
    if (result.status === 'fulfilled') db.cacheArticle(result.value, Date.now());
  }
  db.saveSettings({ ...db.loadSettings(), lastFetch: Date.now() });
}

const syncNotifications = () => {
  const settings = db.loadSettings();
  rescheduleNotifications(settings, pendingFor(settings));
};

type AppContext = ReturnType<typeof snapshot> & {
  /** true si no se pudo consultar si hay lecturas nuevas. */
  offline: boolean;
  refresh: () => void;
  download: (force?: boolean) => Promise<void>;
  update: (patch: Partial<db.Settings>) => void;
  finishOnboarding: (notifications: boolean) => void;
  toggleBookmark: (id: string) => void;
  clearCache: () => void;
};

const Context = createContext<AppContext | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => {
    db.openDatabase();
    synchronize();
    return snapshot();
  });

  const refresh = useCallback(() => {
    synchronize();
    setState(snapshot());
  }, []);

  const [offline, setOffline] = useState(false);

  const download = useCallback(
    async (force = false) => {
      const { lastFetch, onboarded } = db.loadSettings();
      if (!onboarded) return;
      if (force || Math.abs(Date.now() - lastFetch) > FETCH_INTERVAL_MS) {
        try {
          await downloadAhead();
          setOffline(false);
        } catch (error) {
          console.log('No se pudieron descargar lecturas', error);
          setOffline(true);
        }
      }
      refresh();
      syncNotifications();
    },
    [refresh],
  );

  // Espera a que el usuario termine de elegir antes de descargar.
  const downloadTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const scheduleDownload = useCallback(() => {
    clearTimeout(downloadTimer.current);
    downloadTimer.current = setTimeout(() => void download(true), 2500);
  }, [download]);

  const update = useCallback(
    (patch: Partial<db.Settings>) => {
      synchronize(); // Cierra las entregas con el horario anterior antes de cambiarlo.
      const settings = { ...db.loadSettings(), ...patch };
      db.saveSettings(settings);
      syncNotifications();
      setState(snapshot());
      const affectsContent: (keyof db.Settings)[] = ['categories', 'minutes', 'times'];
      if (affectsContent.some((key) => key in patch)) scheduleDownload();
    },
    [scheduleDownload],
  );

  const finishOnboarding = useCallback(
    (notifications: boolean) => {
      const now = Date.now();
      const [first] = pendingFor(db.loadSettings());
      if (first) db.addDelivery(now, first, now);
      update({ onboarded: true, notifications, lastSync: now });
      void download(true);
    },
    [update, download],
  );

  const toggleBookmark = useCallback((id: string) => {
    db.setBookmark(id, !db.getBookmarks().includes(id));
    setState(snapshot());
  }, []);

  const clearCache = useCallback(() => {
    db.clearCache();
    setState(snapshot());
  }, []);

  // Al volver al primer plano, y cada minuto mientras está abierta.
  useEffect(() => {
    const onActive = async () => {
      refresh();
      await download();
      // El permiso se puede retirar desde Ajustes de iOS.
      if (Platform.OS !== 'web' && db.loadSettings().notifications && !(await hasPermission())) {
        update({ notifications: false });
      }
    };
    const first = setTimeout(() => void download(), 0);
    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') void onActive();
    });
    const timer = setInterval(refresh, 60_000);
    return () => {
      clearTimeout(first);
      subscription.remove();
      clearInterval(timer);
    };
  }, [refresh, download, update]);

  const { theme } = state.settings;
  useEffect(() => {
    if (Platform.OS !== 'web')
      Appearance.setColorScheme(theme === 'system' ? 'unspecified' : theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      ...state,
      offline,
      refresh,
      download,
      update,
      finishOnboarding,
      toggleBookmark,
      clearCache,
    }),
    [state, offline, refresh, download, update, finishOnboarding, toggleBookmark, clearCache],
  );
  return <Context value={value}>{children}</Context>;
}

export function useApp() {
  const value = use(Context);
  if (!value) throw new Error('useApp debe usarse dentro de AppProvider');
  return value;
}
