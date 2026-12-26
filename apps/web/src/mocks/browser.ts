import { setupWorker } from 'msw/browser';
import { handlers, type Scenario } from './handlers';

export async function startMocks() {
  const scenario = (import.meta.env.VITE_MOCK_SCENARIO || 'normal') as Scenario;
  await setupWorker(...handlers(scenario)).start({ onUnhandledRequest: 'bypass' });
}
