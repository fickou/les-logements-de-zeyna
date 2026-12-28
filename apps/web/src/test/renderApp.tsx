import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { configure, render } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { MemoryRouter, useLocation } from 'react-router';
import { App } from '../App';
import { handlers } from '../mocks/handlers';

// Le premier écran d’un fichier de test peut mettre plusieurs secondes à s’afficher.
configure({ asyncUtilTimeout: 5000 });

export const server = setupServer(...handlers());

function CurrentAddress() {
  const { pathname, search } = useLocation();
  return <output data-testid="adresse">{pathname + search}</output>;
}

export function renderApp(path: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <App />
        <CurrentAddress />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}
