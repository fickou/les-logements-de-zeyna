// @vitest-environment jsdom
import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterAll(() => server.close());

// jsdom n’implémente pas l’ouverture des fenêtres modales.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open');
  };
});
afterEach(cleanup);

describe('structure publique', () => {
  it('affiche l’en-tête, le titre et le pied de page', () => {
    renderApp('/logements');
    expect(screen.getByRole('banner')).toBeDefined();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Trouvez votre prochain logement.',
    );
    expect(screen.getByRole('contentinfo')).toBeDefined();
  });

  it('ouvre le menu mobile, navigue puis le referme', () => {
    renderApp('/');
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const menu = screen.getByRole('dialog', { name: 'Menu principal' });
    fireEvent.click(within(menu).getByRole('link', { name: 'Contact' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Une question ? Écrivez-nous.');
  });

  it('signale une adresse inconnue', () => {
    renderApp('/inconnue');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Page introuvable.');
  });
});
