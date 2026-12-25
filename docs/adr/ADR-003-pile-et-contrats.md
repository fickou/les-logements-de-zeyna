# ADR-003 : contrats, versions et outils

Statut : acceptée (25/12/2026, par délégation, DEC-080).

## Rejet de typed-openapi 4.1.0 (prototype T0)

- Les fichiers générés commencent par `// @ts-nocheck` : la vérification des types ne prouvait rien.
- `Problem`, sans `additionalProperties`, devient un objet fermé, contre la sémantique OpenAPI.
- Les en-têtes sont des objets fermés : valider une requête réelle échouerait.

## Choix

| Besoin | Outil | Raison |
|---|---|---|
| Types | openapi-typescript | Déjà réussi sur les dix contrats (plan, 5.1) |
| Client du front | openapi-fetch | Léger, typé par les contrats |
| Mocks | MSW avec openapi-msw | Simulations typées, sans backend |
| Validation côté API | Ajv 2020-12 et ajv-formats | Lit les schémas OpenAPI 3.1 sans les traduire |
| JSONB | Zod | Données internes, hors contrat |

L’API valide paramètres et corps avec Ajv. Les en-têtes déclarés sont vérifiés sans refuser les autres.

## Versions majeures

Node.js 24 LTS, pnpm 11, TypeScript 5.9 (exigé par openapi-typescript 7), NestJS 12, PostgreSQL 18, Vitest, Playwright, Biome.
Le verrou exact est `pnpm-lock.yaml`, créé à T1.
