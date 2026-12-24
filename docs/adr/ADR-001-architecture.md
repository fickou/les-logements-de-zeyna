# ADR-001 : architecture et pile technique

Statut : acceptée (24/12/2026, par délégation du porteur du projet). Reprend l’architecture décrite dans le README.

| Domaine | Choix | Raison |
|---|---|---|
| Front | React, TypeScript, Vite, React Router, TanStack Query, Tailwind | Application statique, déployable et testable sans backend |
| Mocks | MSW, à partir des contrats | Mêmes simulations en développement et en test |
| API | NestJS (adaptateur Node), API REST | Modules et contrôle des accès côté serveur |
| Contrats | `docs/04-api/`, OpenAPI 3.1 | Source unique ; types et schémas en sont générés |
| Tâches différées | Worker Node.js, pg-boss | Pas de Redis à exploiter |
| Données | PostgreSQL 18, Drizzle ORM | 52 tables déjà écrites dans `src/database/schema.ts` |
| Fichiers | Stockage objet compatible S3 | Photos et PDF hors de la base |

## Indépendance du front

`apps/web` et `apps/api` n’importent rien l’un de l’autre. Leur seul lien est `docs/04-api/`.

## À vérifier avant de figer les versions

Prototype T0 : génération des types et des schémas depuis les dix contrats (`typed-openapi` est candidat).
