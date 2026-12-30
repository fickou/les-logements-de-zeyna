// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { resetMockSession } from '../../mocks/auth';
import { resetMockRentals } from '../../mocks/rentals';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetMockSession();
  resetMockRentals();
});
afterAll(() => server.close());

const page = '/logements/00000000-0000-4000-8000-000000000001/location';
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('demande de location', () => {
  it('propose de créer un compte', async () => {
    renderApp(page);
    expect(await screen.findByRole('link', { name: 'Créer mon compte' })).toBeDefined();
  });

  it('revient à la demande après connexion puis l’envoie', async () => {
    renderApp(page);
    fireEvent.click(await screen.findByRole('link', { name: 'J’ai déjà un compte' }));
    fill('Identifiant de connexion', 'awa');
    fill('Mot de passe', 'une-phrase-secrete');
    click('Se connecter');
    await screen.findByLabelText('Date d’entrée souhaitée');
    fill('Date d’entrée souhaitée', '2099-02-01');
    click('Envoyer ma demande');
    expect(await screen.findByText('n° LC-0108')).toBeDefined();
  });
});
