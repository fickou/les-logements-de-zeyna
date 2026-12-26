import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import './styles.css';

async function enableMocks() {
  if (import.meta.env.VITE_API_MODE !== 'mock') return;
  const { startMocks } = await import('./mocks/browser');
  await startMocks();
}

const queryClient = new QueryClient();

enableMocks().then(() => {
  const root = document.getElementById('root');
  if (!root) throw new Error('Élément #root introuvable');
  createRoot(root).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </StrictMode>,
  );
});
