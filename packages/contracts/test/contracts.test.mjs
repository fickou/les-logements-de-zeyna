// Preuve T0 : Ajv lit les schémas OpenAPI 3.1 tels quels, pour la validation côté API.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { contracts, mockRoutes } from '../scripts/contracts.mjs';

for (const { domain, document } of contracts()) {
  test(`${domain} : tous les schémas se compilent`, () => {
    const ajv = new Ajv2020({ strict: false, logger: false });
    addFormats(ajv);
    ajv.addSchema(document, domain);
    for (const name of Object.keys(document.components.schemas)) {
      ajv.compile({ $ref: `${domain}#/components/schemas/${name}` });
    }
  });
}

test('chaque route a une réponse simulée exploitable', () => {
  const routes = mockRoutes();
  assert.ok(routes.length >= 100);
  for (const route of routes) {
    if (/json|csv/.test(route.contentType ?? '')) assert.notEqual(route.body, null, `${route.method} ${route.path}`);
  }
  const keys = routes.map((route) => `${route.method} ${route.path}`);
  assert.equal(new Set(keys).size, keys.length);
});
