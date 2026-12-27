import routes from '@zeyna/contracts/mocks.json';
import { delay, HttpResponse, http, type RequestHandler } from 'msw';

import { filterListings, placeholderPhoto } from './fixtures';

export type Scenario = 'normal' | 'empty' | 'error' | 'slow';

type Route = (typeof routes)[number];
type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';

const problem = { type: 'about:blank', title: 'Erreur simulée', status: 500 };

function emptied(body: unknown) {
  if (body && typeof body === 'object' && 'items' in body) {
    return {
      ...body,
      items: [],
      ...('total' in body ? { total: 0 } : {}),
      ...('pagination' in body
        ? { pagination: { page: 1, pageSize: 12, totalItems: 0, totalPages: 0 } }
        : {}),
    };
  }
  return body;
}

function respond(route: Route, scenario: Scenario, url: string) {
  if (scenario === 'error') {
    return HttpResponse.json(problem, {
      status: 500,
      headers: { 'content-type': 'application/problem+json' },
    });
  }
  const { status, contentType } = route;
  // Les données de démonstration remplacent les exemples peu réalistes du contrat.
  const body: unknown = route.path === '/api/v1/public/annonces'
      ? filterListings(new URL(url).searchParams)
      : route.body;
  if (contentType?.startsWith('image/')) {
    return new HttpResponse(placeholderPhoto, {
      status,
      headers: { 'content-type': 'image/svg+xml' },
    });
  }
  if (!contentType) return new HttpResponse(null, { status });
  if (contentType.includes('json')) {
    const value = scenario === 'empty' ? emptied(body) : body;
    return HttpResponse.json(value as Record<string, unknown>, { status });
  }
  // Fichiers : contenu factice du bon type.
  const content = typeof body === 'string' ? body : '';
  return new HttpResponse(content, { status, headers: { 'content-type': contentType } });
}

export function handlers(scenario: Scenario = 'normal'): RequestHandler[] {
  return routes.map((route) =>
    http[route.method as Method](`*${route.path}`, async ({ request }) => {
      if (scenario === 'slow') await delay(2000);
      return respond(route, scenario, request.url);
    }),
  );
}
