// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { resetMockSession } from '../../mocks/auth';
import { resetMockLocation } from '../../mocks/location';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetMockSession();
  resetMockLocation();
});
afterAll(() => server.close());

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

async function open(user: string) {
  renderApp('/connexion');
  fill('Identifiant de connexion', user);
  fill('Mot de passe', 'une-phrase-secrete');
  click('Se connecter');
  await screen.findByRole('button', { name: 'Se déconnecter' });
  cleanup();
  renderApp('/mon-espace/location');
  await screen.findByRole('heading', { level: 1, name: 'Ma location' });
}

describe('ma location', () => {
  it('annonce qu’il n’y a pas de location', async () => {
    await open('nouveau');
    expect(screen.getByText(/pas encore de location/)).toBeDefined();
  });

  it('déclare un loyer payé au bailleur', async () => {
    await open('awa');
    click('Déclarer mon paiement');
    fill('Date du paiement', '2026-12-01');
    fill('Référence', 'OM-123');
    click('Envoyer ma déclaration');
    expect(await screen.findByText(/en attente de confirmation/)).toBeDefined();
  });

  it('répond à une retenue', async () => {
    await open('sortie');
    fill('Votre réponse', 'Je conteste.');
    click('Envoyer ma réponse');
    expect(await screen.findByText(/a été envoyée à Zeyna/)).toBeDefined();
  });
});
