// @vitest-environment jsdom
import { cleanup, fireEvent, screen, waitFor } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { resetMockSession } from '../../mocks/auth';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetMockSession();
});
afterAll(() => server.close());

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const submit = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const address = () => screen.getByTestId('adresse').textContent;

describe('connexion', () => {
  it('refuse de mauvais identifiants', async () => {
    renderApp('/connexion');
    fill('Identifiant de connexion', 'awa');
    fill('Mot de passe', 'erreur');
    submit('Se connecter');
    expect(await screen.findByText('Identifiant ou mot de passe incorrect.')).toBeDefined();
  });

  it('ouvre l’espace puis permet de se déconnecter', async () => {
    renderApp('/connexion');
    fill('Identifiant de connexion', 'bailleur.fall');
    fill('Mot de passe', 'une-phrase-secrete');
    submit('Se connecter');
    const logout = await screen.findByRole('button', { name: 'Se déconnecter' });
    // La redirection suit l’ouverture de la session.
    await waitFor(() => expect(address()).toBe('/bailleur'));
    fireEvent.click(logout);
    expect(await screen.findByRole('link', { name: 'Se connecter' })).toBeDefined();
  });
});

describe('inscription et mot de passe', () => {
  it('exige un mot de passe long', () => {
    renderApp('/inscription');
    fill('Mot de passe', 'court');
    submit('Créer mon compte');
    expect(screen.getByText('Le mot de passe compte de 15 à 128 caractères.')).toBeDefined();
  });

  it('enchaîne la demande de code et le nouveau mot de passe', async () => {
    renderApp('/mot-de-passe-oublie');
    fill('Identifiant de connexion', 'awa');
    submit('Recevoir un code');
    await screen.findByLabelText('Code reçu');
    fill('Code reçu', '123456');
    fill('Nouveau mot de passe', 'une-phrase-secrete-longue');
    fill('Confirmation du mot de passe', 'une-phrase-secrete-longue');
    submit('Changer mon mot de passe');
    expect(await screen.findByText('Mot de passe changé.')).toBeDefined();
    expect(address()).toBe('/connexion');
  });
});
