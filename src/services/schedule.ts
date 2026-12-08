export type Time = { hour: number; minute: number };
export type Schedule = { times: Time[]; weekdays: number[]; paused: boolean };

export const DAY_MS = 24 * 60 * 60 * 1000;
export const RETENTION_MS = 15 * DAY_MS;
export const MAX_TIMES = 6;

/** Horas de entrega dentro de (from, to], en la hora local del dispositivo. */
export function slotsBetween(schedule: Schedule, from: number, to: number): number[] {
  if (schedule.paused) return [];
  const slots: number[] = [];
  const day = new Date(from);
  day.setHours(0, 0, 0, 0);
  while (day.getTime() <= to) {
    if (schedule.weekdays.includes(day.getDay())) {
      for (const { hour, minute } of schedule.times) {
        const slot = new Date(day);
        slot.setHours(hour, minute);
        if (slot.getTime() > from && slot.getTime() <= to) slots.push(slot.getTime());
      }
    }
    day.setDate(day.getDate() + 1);
  }
  return slots.sort((a, b) => a - b);
}

/** Entregas pendientes desde la última revisión. Nunca mira más allá del periodo de retención. */
export const dueSlots = (schedule: Schedule, lastSync: number, now: number) =>
  slotsBetween(schedule, Math.max(lastSync, now - RETENTION_MS), now);

export const nextSlot = (schedule: Schedule, now: number): number | undefined =>
  slotsBetween(schedule, now, now + 8 * DAY_MS)[0];

export const sortTimes = (times: Time[]) =>
  [...new Map(times.map((time) => [time.hour * 60 + time.minute, time])).entries()]
    .sort(([a], [b]) => a - b)
    .map(([, time]) => time);
