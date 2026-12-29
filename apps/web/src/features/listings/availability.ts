const dayMonth = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

/** « 1er janvier », « 5 janvier ». */
export const shortDay = (date: string) =>
  dayMonth.format(new Date(date)).replace(/^1 /, '1er ');

export function availability(date: string, today = new Date().toISOString().slice(0, 10)) {
  return date <= today ? 'Disponible maintenant' : `Disponible dès le ${shortDay(date)}`;
}
