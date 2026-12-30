// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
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
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('activation d’un bailleur', () => {
  it('signale un lien sans jeton', () => {
    renderApp('/activation');
    expect(screen.getByText('Lien d’activation incomplet.')).toBeDefined();
  });

  it('active l’espace puis renvoie à la connexion', async () => {
    renderApp('/activation#jeton=abc');
    fill('Identifiant', 'bailleur.fall');
    fill('Mot de passe', 'une-phrase-secrete-longue');
    fill('Confirmation du mot de passe', 'une-phrase-secrete-longue');
    fireEvent.click(screen.getByRole('checkbox'));
    click('Activer mon espace');
    expect(await screen.findByText(/espace bailleur est activé/)).toBeDefined();
    expect(screen.getByTestId('adresse').textContent).toBe('/connexion');
  });
});

describe('rattachement d’une demande', () => {
  it('demande un code puis le vérifie', async () => {
    renderApp('/connexion');
    fill('Identifiant de connexion', 'awa');
    fill('Mot de passe', 'une-phrase-secrete');
    click('Se connecter');
    await screen.findByRole('button', { name: 'Se déconnecter' });
    cleanup();

    renderApp('/mon-espace/rattachement');
    fireEvent.click(await screen.findByRole('button', { name: 'Recevoir un code' }));
    await screen.findByLabelText('Code reçu');
    fill('Code reçu', '123456');
    click('Valider le code');
    expect(await screen.findByText(/sont rattachées/)).toBeDefined();
  });
});
