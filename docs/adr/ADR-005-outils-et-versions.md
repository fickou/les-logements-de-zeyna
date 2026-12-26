# ADR-005 : outils et versions (T0)

Statut : acceptée (26/12/2026). Complète ADR-003.

| Besoin | Outil |
|---|---|
| Gestionnaire | pnpm 11, workspaces |
| Exécution | Node.js 24 LTS (CI, Docker) ; 22.19 accepté en local |
| Langage | TypeScript 5.9 |
| Types depuis les contrats | openapi-typescript 7 |
| Appels du front | openapi-fetch, un client par domaine |
| Simulations | MSW 2, à partir des exemples des contrats |
| Validation côté API | Ajv 2020-12 |
| Contrôle des contrats | Redocly |
| Qualité | Biome (lint), Vitest |

Les fichiers générés ne sont pas versionnés. Les versions exactes sont verrouillées par `pnpm-lock.yaml`.

## Preuve

`pnpm verify` doit réussir : lint des contrats, génération, typecheck, tests et build.
