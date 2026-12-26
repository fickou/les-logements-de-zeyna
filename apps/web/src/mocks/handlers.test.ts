import { setupServer } from 'msw/node';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { api } from '../api/client';
import { handlers } from './handlers';

const server = setupServer(...handlers());
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('le front fonctionne sans backend', () => {
  it('reçoit la réponse tirée du contrat', async () => {
    const { response, data } = await api.public.GET('/public/annonces');
    expect(response.status).toBe(200);
    expect(data).toBeDefined();
  });

  it('simule une erreur', async () => {
    server.use(...handlers('error'));
    const { response, error } = await api.public.GET('/public/annonces');
    expect(response.status).toBe(500);
    expect(error).toBeDefined();
  });
});
