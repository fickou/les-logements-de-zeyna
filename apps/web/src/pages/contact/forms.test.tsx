// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('contact', () => {
  it('signale les champs manquants', () => {
    renderApp('/contact');
    click('Envoyer le message');
    expect(screen.getByText('Veuillez renseigner votre nom.')).toBeDefined();
    expect(document.activeElement).toBe(screen.getByLabelText('Nom'));
  });

  it('envoie un message sans e-mail', async () => {
    renderApp('/contact');
    fill('Nom', 'Awa Diop');
    fill('Téléphone / WhatsApp', '77 000 00 00');
    fill('Message', 'Bonjour.');
    click('Envoyer le message');
    expect(await screen.findByRole('heading', { name: 'Message envoyé' })).toBeDefined();
  });
});

describe('demande bailleur', () => {
  it('exige l’e-mail, puis affiche la référence', async () => {
    renderApp('/proposer-un-logement');
    fill('Prénom', 'Awa');
    fill('Nom', 'Diop');
    fill('Téléphone / WhatsApp', '77 000 00 00');
    fireEvent.click(screen.getByLabelText('2 à 5'));
    fill('Quartier principal', 'Sanar');
    fireEvent.click(screen.getByRole('checkbox'));
    click('Envoyer ma demande');
    expect(screen.getByText('Veuillez renseigner une adresse e-mail valide.')).toBeDefined();

    fill('E-mail', 'awa@example.com');
    click('Envoyer ma demande');
    expect(await screen.findByText(/Référence : ZY-0412/)).toBeDefined();
  });
});
