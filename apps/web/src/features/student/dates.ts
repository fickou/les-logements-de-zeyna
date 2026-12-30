const zone = { timeZone: 'Africa/Dakar' } as const;
const short = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', ...zone });
const long = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'short',
  ...zone,
});
const hour = new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', minute: '2-digit', ...zone });

export const shortDate = (value: string) => short.format(new Date(value));

const time = (value: string) => hour.format(new Date(value)).replace(':00', ' h').replace(':', ' h ');

/** « Jeudi 10 déc. · 10 h – 12 h » */
export function slotLabel(start: string, end: string) {
  const day = long.format(new Date(start));
  return `${day.charAt(0).toUpperCase()}${day.slice(1)} · ${time(start)} – ${time(end)}`;
}
