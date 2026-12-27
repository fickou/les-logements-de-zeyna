export const isPhone = (value: string) =>
  value.replace(/\D/g, '').length >= 9 && value.length <= 32;

export const isEmail = (value: string) =>
  value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const phoneError = 'Numéro invalide. Exemple : 77 000 00 00.';

/** Valeurs texte d’un formulaire, sans espaces aux extrémités. */
export function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  return (name: string) => String(data.get(name) ?? '').trim();
}

/** Place le curseur sur le premier champ en erreur, dans l’ordre d’affichage. */
export function focusFirstError(form: HTMLFormElement, errors: Record<string, unknown>) {
  const names = new Set(Object.keys(errors));
  const first = Array.from(form.elements).find((element) =>
    names.has(element.getAttribute('name') ?? ''),
  );
  if (first instanceof HTMLElement) first.focus();
  return names.size > 0;
}
