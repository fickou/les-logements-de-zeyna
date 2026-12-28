// Jeton anti-CSRF reçu avec la session, renvoyé sur chaque écriture.
let token: string | null = null;

export const setCsrfToken = (value: string | null) => {
  token = value;
};

export function addCsrfHeader(request: Request) {
  if (token && request.method !== 'GET') request.headers.set('X-CSRF-Token', token);
  return request;
}
