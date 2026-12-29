// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { renderApp, server } from '../../test/renderApp';
import { readFilters } from './filters';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());

const card = (name: string) => screen.queryByRole('link', { name });

describe('liste des logements', () => {
  it('applique les critères de l’adresse', async () => {
    renderApp('/logements?typeLogement=CHAMBRE');
    expect(
      await screen.findByRole('link', { name: 'Chambre à proximité de l’UGB' }),
    ).toBeDefined();
    expect(card('Studio meublé à Sanar')).toBeNull();
  });

  it('met l’adresse à jour quand on filtre', async () => {
    renderApp('/logements');
    fireEvent.change(screen.getByLabelText('Budget mensuel max. (FCFA)'), {
      target: { value: '40000' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Appliquer le budget' }));
    expect(screen.getByTestId('adresse').textContent).toBe('/logements?budgetMax=40000');
    expect(
      await screen.findByRole('link', { name: 'Chambre à proximité de l’UGB' }),
    ).toBeDefined();
    expect(card('Appartement deux pièces')).toBeNull();
  });

  it('signale une recherche sans résultat', async () => {
    renderApp('/logements?quartier=Inconnu');
    expect(await screen.findByText(/Aucun logement ne correspond/)).toBeDefined();
  });

  it('écarte les critères mal formés', () => {
    const params = new URLSearchParams('budgetMax=abc&disponibleAu=demain&page=-2');
    expect(readFilters(params)).toEqual({});
  });
});
