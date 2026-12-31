import { HttpResponse, http } from 'msw';
import type { Session } from '../features/auth/auth';

// Session simulée, conservée pendant l’onglet pour survivre à un rechargement.
const key = 'zeyna-session-simulee';
let memory: string | null = null;

const read = () => globalThis.sessionStorage?.getItem(key) ?? memory;
function write(value: string | null) {
  memory = value;
  if (value) globalThis.sessionStorage?.setItem(key, value);
  else globalThis.sessionStorage?.removeItem(key);
}

export const resetMockSession = () => write(null);
/** Identifiant connecté, pour choisir les données de démonstration. */
export const mockUser = read;

/** « admin » et « bailleur » choisissent le profil ; tout autre identifiant est étudiant. */
function sessionFor(identifiant: string): Session {
  const admin = identifiant.startsWith('admin');
  return {
    compte: { id: '00000000-0000-4000-8000-0000000000aa', identifiantConnexion: identifiant },
    profilActif: identifiant.startsWith('bailleur') ? 'BAILLEUR' : admin ? null : 'ETUDIANT',
    rolesInternes: admin ? ['ADMINISTRATEUR'] : [],
    csrfToken: 'jeton-csrf-simule',
    expirationAbsolue: '2030-01-01T00:00:00Z',
  };
}

const unauthorized = () =>
  HttpResponse.json({ type: 'about:blank', title: 'Non connecté', status: 401 }, { status: 401 });

export const authHandlers = () => [
  http.get('*/api/v1/auth/session', () => {
    const identifiant = read();
    return identifiant ? HttpResponse.json(sessionFor(identifiant)) : unauthorized();
  }),
  http.post('*/api/v1/auth/sessions', async ({ request }) => {
    const body = (await request.json()) as { identifiantConnexion: string; motDePasse: string };
    if (body.motDePasse === 'erreur') return unauthorized();
    write(body.identifiantConnexion);
    return HttpResponse.json(sessionFor(body.identifiantConnexion));
  }),
  http.delete('*/api/v1/auth/session', () => {
    write(null);
    return new HttpResponse(null, { status: 204 });
  }),
];
