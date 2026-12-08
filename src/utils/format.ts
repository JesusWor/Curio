export const formatTime = (value: Date | number) =>
  new Date(value).toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' });

export const formatDay = (value: Date | number) =>
  new Date(value).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });

export const isToday = (value: number) =>
  new Date(value).toDateString() === new Date().toDateString();

export const normalize = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
