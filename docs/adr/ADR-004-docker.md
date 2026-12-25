# ADR-004 : Docker

Statut : acceptée (25/12/2026, par délégation). Mise en œuvre à T1.

- `docker compose up` démarre PostgreSQL et Mailpit : le développement courant lance le front et l’API hors conteneur.
- Le profil `full` ajoute la migration, l’API, le worker et le web.
- Images multi-étapes, utilisateur non root, contrôles de santé.
- Le web est compilé en fichiers statiques et servi par Nginx, qui relaie `/api` : même origine, donc pas de CORS et cookie `__Host-` valide.
- La migration est un conteneur séparé, avec ses propres droits (plan, T2).
- Secrets fournis par l’environnement, jamais dans les images.
- Kubernetes écarté : trop lourd pour ce MVP.
- Le stockage S3 local sera choisi à T7.
