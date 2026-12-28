import type * as Contracts from '@zeyna/contracts';
import createClient from 'openapi-fetch';
import { addCsrfHeader } from './csrf';

const baseUrl =
  import.meta.env.VITE_API_BASE_URL || `${globalThis.location?.origin ?? 'http://localhost'}/api/v1`;

// `fetch` est résolu à chaque appel pour que les simulations puissent l'intercepter.
const options = {
  baseUrl,
  credentials: 'include' as const,
  fetch: (request: Request) => globalThis.fetch(addCsrfHeader(request)),
};

// Un client par contrat : les types restent exactement ceux du domaine.
export const api = {
  admin: createClient<Contracts.Admin.paths>(options),
  authentication: createClient<Contracts.Authentication.paths>(options),
  complaints: createClient<Contracts.Complaints.paths>(options),
  finance: createClient<Contracts.Finance.paths>(options),
  landlord: createClient<Contracts.Landlord.paths>(options),
  landlordApplication: createClient<Contracts.LandlordApplication.paths>(options),
  notifications: createClient<Contracts.Notifications.paths>(options),
  public: createClient<Contracts.Public.paths>(options),
  rental: createClient<Contracts.Rental.paths>(options),
  student: createClient<Contracts.Student.paths>(options),
};
