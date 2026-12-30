// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { resetMockSession } from '../../mocks/auth';
import { resetMockVisits } from '../../mocks/visits';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetMockSession();
  resetMockVisits();
});
afterAll(() => server.close());

const first = '/mon-espace/demandes/00000000-0000-4000-8000-000000000101';

async function signIn() {
  renderApp('/connexion');
  fireEvent.change(screen.getByLabelText('Identifiant de connexion'), {
    target: { value: 'awa' },
  });
  fireEvent.change(screen.getByLabelText('Mot de passe'), {
    target: { value: 'une-phrase-secrete' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
  await screen.findByRole('heading', { level: 1, name: 'Mes demandes' });
  cleanup();
}

describe('espace étudiant', () => {
  it('exige une connexion', async () => {
    renderApp('/mon-espace/demandes');
    expect(await screen.findByRole('button', { name: 'Se connecter' })).toBeDefined();
  });

  it('liste puis filtre les demandes', async () => {
    await signIn();
    renderApp('/mon-espace/demandes');
    fireEvent.click(await screen.findByRole('button', { name: 'Terminées (1)' }));
    expect(screen.getByText('Appartement deux pièces')).toBeDefined();
    expect(screen.queryByText('Studio meublé à Sanar')).toBeNull();
  });

  it('confirme un créneau', async () => {
    await signIn();
    renderApp(first);
    fireEvent.click(await screen.findByRole('button', { name: 'Confirmer ce créneau' }));
    expect(await screen.findByText('Créneau confirmé')).toBeDefined();
  });
});
