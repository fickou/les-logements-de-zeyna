# Les Logements de ZEYNA : consignes pour Claude

## Sources de vérité, dans cet ordre
1. `docs/01-cadrage/decision-log.md` et `perimetre-mvp-v1.md`
2. `docs/02-specifications/`
3. `docs/03-modelisation/` et `docs/04-api/`
4. La maquette Figma (fichier `p8gbKpfVoZxjDKXdGIAG3H`)
5. `README.md`

Lire le dépôt avant de proposer un modèle, un contrat ou un plan. Ne jamais en créer un second à côté de l’existant.

Le plan d’architecture est `docs/plan.md` (PLAN-MVP-001) : le compléter, ne jamais le remplacer.

## Décisions
Claude tranche les points ouverts nécessaires à la tâche, avec une justification, et les inscrit dans le journal comme prises par délégation. Les points juridiques, l’argent réel et les données personnelles restent soumis à validation (DEC-076).

## Architecture
`docs/adr/ADR-001-architecture.md`. Le front est indépendant du backend.

## Avant d’écrire un fichier
Vérifier qu’il n’existe pas déjà. Ne jamais écraser un fichier existant.

## Git
- Une branche par tâche, créée depuis `main` à jour.
- Le responsable du projet fait les commits et les push.
- Claude livre un correctif (`.patch`) ou une archive, avec les commandes.

## Phase actuelle
Cadrage et modélisation. Aucun code, script, paquet ni fichier d’exécution avant validation de l’ensemble par le porteur du projet.
Le porteur travaille seul pour le moment ; à l’implémentation, une seconde personne prendra le front ou le backend, qui restent indépendants : le contrat d’API est leur seule frontière.
Relire chaque contenu existant au lieu de le tenir pour juste.
