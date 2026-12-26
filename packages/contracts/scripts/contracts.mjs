// Lecture des dix contrats, sans les modifier.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

export const apiDir = join(dirname(fileURLToPath(import.meta.url)), '../../../docs/04-api');

export function contracts() {
  return readdirSync(apiDir)
    .filter((file) => file.endsWith('.openapi.yaml'))
    .sort()
    .map((file) => ({
      domain: file.replace('.openapi.yaml', ''),
      file: join(apiDir, file),
      document: parse(readFileSync(join(apiDir, file), 'utf8')),
    }));
}

const METHODS = ['get', 'post', 'put', 'patch', 'delete'];

/** Une réponse simulée par route, tirée de l'exemple du contrat. */
export function mockRoutes() {
  const routes = [];
  for (const { domain, document } of contracts()) {
    const prefix = document.servers?.[0]?.url ?? '';
    for (const [path, item] of Object.entries(document.paths)) {
      for (const method of METHODS.filter((name) => item[name])) {
        const [status, response] = Object.entries(item[method].responses).find(([code]) =>
          code.startsWith('2'),
        );
        const [contentType, media] = Object.entries(response.content ?? {})[0] ?? [];
        routes.push({
          domain,
          method,
          path: prefix + path.replace(/\{(\w+)\}/g, ':$1'),
          status: Number(status),
          contentType: contentType ?? null,
          body: media?.example ?? null,
        });
      }
    }
  }
  // Les chemins fixes passent avant les chemins à paramètre (/export avant /:id).
  const weight = (route) => route.path.split('/').map((part) => (part.startsWith(':') ? '1' : '0')).join('');
  return routes.sort((a, b) => weight(a).localeCompare(weight(b)) || a.path.localeCompare(b.path));
}
