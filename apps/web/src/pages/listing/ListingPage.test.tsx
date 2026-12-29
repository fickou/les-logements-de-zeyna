// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());

const studio = '/logements/00000000-0000-4000-8000-000000000001';
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const send = () => fireEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande' }));

async function openAndFill() {
  renderApp(studio);
  await screen.findByRole('heading', { level: 1, name: 'Studio meublé à Sanar' });
  fill('Nom', 'Awa Diop');
  fill('Téléphone', '77 000 00 00');
  fill('E-mail (facultatif)', 'awa@example.com');
}

describe('fiche logement', () => {
  it('signale une annonce introuvable', async () => {
    renderApp('/logements/inconnu');
    expect(await screen.findByText('Ce logement n’est plus disponible.')).toBeDefined();
  });

  it('refuse un formulaire incomplet et place le curseur sur l’erreur', async () => {
    renderApp(studio);
    await screen.findByRole('button', { name: 'Envoyer ma demande' });
    send();
    expect(screen.getByText('Veuillez renseigner votre nom.')).toBeDefined();
    expect(document.activeElement).toBe(screen.getByLabelText('Nom'));
  });

  it('envoie la demande et affiche la référence', async () => {
    await openAndFill();
    send();
    expect(await screen.findByText(/ZY-0412/)).toBeDefined();
    expect(screen.getByTestId('adresse').textContent).toBe('/visite/envoyee');
  });

  it('garde la saisie après un échec', async () => {
    server.use(http.post('*/visites/demandes', () => HttpResponse.json({}, { status: 409 })));
    await openAndFill();
    send();
    expect(await screen.findByText(/déjà en cours/)).toBeDefined();
    expect((screen.getByLabelText('Nom') as HTMLInputElement).value).toBe('Awa Diop');
  });

  it('accepte une demande sans e-mail', async () => {
    renderApp(studio);
    await screen.findByRole('heading', { level: 1, name: 'Studio meublé à Sanar' });
    fill('Nom', 'Awa Diop');
    fill('Téléphone', '77 000 00 00');
    send();
    expect(await screen.findByText(/ZY-0412/)).toBeDefined();
  });

});
