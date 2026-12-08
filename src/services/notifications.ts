import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { Article } from '@/content';
import type { Settings } from '@/database/database';
import { DAY_MS, slotsBetween } from '@/services/schedule';

// iOS conserva como máximo 64 notificaciones pendientes.
const MAX_PENDING = 60;

export async function requestPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

export async function hasPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  return (await Notifications.getPermissionsAsync()).granted;
}

let queue: Promise<unknown> = Promise.resolve();

/**
 * Programa un aviso por cada lectura pendiente, en el mismo orden en que se entregarán, para no
 * avisar cuando no hay nada nuevo. iOS los dispara aunque la app esté cerrada. Va en cola para
 * que dos cambios seguidos no se mezclen.
 */
export function rescheduleNotifications(settings: Settings, pending: Article[]) {
  if (Platform.OS === 'web') return;
  queue = queue
    .then(async () => {
      await Notifications.cancelAllScheduledNotificationsAsync();
      if (!settings.onboarded || !settings.notifications) return;
      const now = Date.now();
      const slots = slotsBetween(settings, now, now + 60 * DAY_MS);
      const total = Math.min(slots.length, pending.length, MAX_PENDING);
      for (let i = 0; i < total; i++) {
        await Notifications.scheduleNotificationAsync({
          content: { title: 'Tu lectura está lista', body: pending[i].title, sound: true },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: slots[i],
          },
        });
      }
    })
    .catch((error) => console.warn('No se pudieron programar las notificaciones', error));
}
