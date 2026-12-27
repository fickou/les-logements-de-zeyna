// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { App } from '../../App';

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

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('structure publique', () => {
  it('affiche l’en-tête, le titre et le pied de page', () => {
    renderAt('/logements');
    expect(screen.getByRole('banner')).toBeDefined();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Logements');
    expect(screen.getByRole('contentinfo')).toBeDefined();
  });

  it('ouvre le menu mobile, navigue puis le referme', () => {
    renderAt('/');
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const menu = screen.getByRole('dialog', { name: 'Menu principal' });
    fireEvent.click(within(menu).getByRole('link', { name: 'Contact' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Contact');
  });

  it('signale une adresse inconnue', () => {
    renderAt('/inconnue');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Page introuvable.');
  });
});
