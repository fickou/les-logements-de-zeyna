// Prototype T0 : génère des schémas Zod depuis chaque contrat, puis vérifie les types.
import { execSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';

const api = '../../docs/04-api';
rmSync('out', { recursive: true, force: true });
mkdirSync('out');

function run(cmd) {
  try {
    execSync(cmd, { stdio: 'pipe' });
    return { ok: true, log: '' };
  } catch (e) {
    return { ok: false, log: `${e.stdout ?? ''}${e.stderr ?? ''}`.slice(0, 1500) };
  }
}

const lines = [`Node ${process.version}`];
let failed = false;
for (const file of readdirSync(api).filter((f) => f.endsWith('.openapi.yaml'))) {
  const name = file.replace('.openapi.yaml', '');
  const out = `out/${name}.ts`;
  const gen = run(`pnpm exec typed-openapi ${api}/${file} -r zod -o ${out}`);
  const tsc = gen.ok
    ? run(`pnpm exec tsc --noEmit --strict --skipLibCheck --target es2022 --module esnext --moduleResolution bundler ${out}`)
    : { ok: false, log: '' };
  const strict = gen.ok && /strictObject|\.strict\(\)/.test(readFileSync(out, 'utf8'));
  failed ||= !gen.ok || !tsc.ok || strict;
  lines.push(`${name} : génération ${gen.ok ? 'OK' : 'ÉCHEC'}, types ${tsc.ok ? 'OK' : 'ÉCHEC'}, objets fermés ${strict ? 'OUI (à examiner)' : 'non'}`);
  if (gen.log || tsc.log) lines.push(gen.log || tsc.log);
}
writeFileSync('rapport.txt', lines.join('\n') + '\n');
console.log(lines.join('\n'));
process.exitCode = failed ? 1 : 0;
