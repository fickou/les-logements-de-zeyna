// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { handlers } from '../../mocks/handlers';
import { renderApp, server } from '../../test/renderApp';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());

describe('accueil', () => {
  it('affiche les logements avec leur loyer', async () => {
    renderApp('/');
    expect(await screen.findByRole('link', { name: 'Studio meublé à Sanar' })).toBeDefined();
    expect(screen.getByText(/60\s000 FCFA/)).toBeDefined();
  });

  it('indique qu’aucun logement n’est disponible', async () => {
    server.use(...handlers('empty'));
    renderApp('/');
    expect(await screen.findByText(/Aucun logement/)).toBeDefined();
  });

  it('propose de réessayer en cas d’erreur', async () => {
    server.use(...handlers('error'));
    renderApp('/');
    expect(await screen.findByRole('button', { name: 'Réessayer' })).toBeDefined();
  });

  it('ouvre la liste avec les critères saisis', () => {
    renderApp('/');
    fireEvent.change(screen.getByLabelText('Secteur'), { target: { value: 'Sanar' } });
    fireEvent.change(screen.getByLabelText('Type de logement'), { target: { value: 'STUDIO' } });
    fireEvent.click(screen.getByRole('button', { name: 'Rechercher' }));
    expect(screen.getByTestId('adresse').textContent).toBe(
      '/logements?quartier=Sanar&typeLogement=STUDIO',
    );
  });
});
