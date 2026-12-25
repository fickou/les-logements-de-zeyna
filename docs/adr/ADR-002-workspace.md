# ADR-002 : gestionnaire de paquets et workspaces

Statut : acceptée (25/12/2026, par délégation). Répond à la question 1 de la section 9 du plan.

Choix : pnpm workspaces.

| Dossier | Contenu | Peut importer |
|---|---|---|
| `apps/web` | Front React | `packages/contracts` |
| `apps/api` | API NestJS | `packages/contracts`, `packages/database` |
| `apps/worker` | Worker pg-boss | `packages/database` |
| `packages/contracts` | Code généré depuis `docs/04-api/` | rien |
| `packages/database` | Schéma et migrations Drizzle | rien |

`apps/web` n’importe jamais `apps/api` ni `packages/database`. Le front se compile et se teste avec MSW, sans API ni base.

Les versions exactes sont verrouillées par `pnpm-lock.yaml` à la tâche T1, après le prototype T0.
