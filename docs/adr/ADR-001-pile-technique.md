# ADR-001 : pile technique

Statut : proposé (24/12/2026). Remplace la « Stack cible » du README.

| Domaine | Choix | Raison |
|---|---|---|
| Exécution | Node.js 26 LTS, pnpm (workspaces) | Version à support long |
| Langage | TypeScript 6 | Version visée par la migration NestJS 12 ; passage à 7 à tester plus tard |
| Web | Next.js 16.5 (correctif 16.5.2 au minimum), React 19 | Rendu serveur pour le catalogue ; 16.5.2 corrige des failles de décembre 2026 |
| Interface | Tailwind CSS 4, shadcn/ui | Composants accessibles, adaptables à la charte |
| Formulaires | React Hook Form, Zod | Validation claire |
| API | NestJS 12, validation Zod | Modules nets ; Standard Schema pris en charge |
| Contrat | OpenAPI 3.1, openapi-typescript, openapi-fetch | Types dérivés d’une seule source |
| Mocks | MSW | Mêmes simulations en développement et en test |
| Données | PostgreSQL 18, Prisma 7 | Prisma 8 était en préversion lors des sources consultées |
| Tests | Vitest, Testing Library, Playwright | Unitaires, composants, parcours |
| Qualité | Biome, GitHub Actions | Un seul outil de format et de lint |
| Déploiement | Docker Compose | Suffisant au démarrage |

Écartés pour l’instant : microservices, GraphQL, Kubernetes (trop lourds pour ce besoin).

À décider au lot 2 : outil d’authentification des étudiants (Better Auth à essayer face à `DEC-006` à `DEC-010`), envoi d’e-mails, stockage des photos.

Les versions exactes sont figées par `pnpm-lock.yaml` à l’initialisation, après essai de compatibilité.
