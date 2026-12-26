# Démarrer le projet

Prérequis : Node.js 22.19 ou plus, pnpm 11, Docker Desktop.

```powershell
Copy-Item .env.example .env
pnpm install
pnpm verify
```

| Besoin | Commande |
|---|---|
| Front seul, sans backend | `pnpm dev:web` avec `VITE_API_MODE=mock` |
| Front sur l’API réelle | `VITE_API_MODE=http`, puis `pnpm dev:web` |
| Base et e-mails de test | `docker compose up -d` |
| Tout en conteneurs | `docker compose --profile full up --build` |
| API | `pnpm dev:api` |
| Worker | `pnpm dev:worker` |

Les types et les simulations sont générés depuis `docs/04-api/` : ne pas les modifier à la main.
