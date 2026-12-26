// Génère les types et les simulations depuis docs/04-api/. Rien n'est écrit à la main.
import { execSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contracts, mockRoutes } from './contracts.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '../src/generated');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const exportsLines = [];
for (const { domain, file } of contracts()) {
  execSync(`openapi-typescript "${file}" -o "${join(out, `${domain}.ts`)}"`, { stdio: 'inherit' });
  const name = domain.replace(/(^|-)(\w)/g, (_, __, letter) => letter.toUpperCase());
  exportsLines.push(`export type * as ${name} from './${domain}';`);
}
writeFileSync(join(out, 'index.ts'), `${exportsLines.join('\n')}\n`);
const routes = mockRoutes();
writeFileSync(join(out, 'mocks.json'), `${JSON.stringify(routes, null, 2)}\n`);
console.log(`${exportsLines.length} contrats, ${routes.length} routes simulées`);
