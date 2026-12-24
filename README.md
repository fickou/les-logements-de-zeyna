# Les Logements de ZEYNA

Plateforme de découverte de logements étudiants autour de l'Université Gaston Berger (UGB) et de Saint-Louis, avec annonces vérifiées, visites, demandes de location, gestion locative et financière et médiation des échanges par ZEYNA.

## État du projet

Le projet est en phase de cadrage fonctionnel du **MVP V1.0**. Le périmètre exhaustif est désormais fixé par DEC-054 et décrit dans [PER-MVP-001](docs/01-cadrage/perimetre-mvp-v1.md), à partir des 210 plans de travail relevés dans [FIGMA-INV-001](docs/01-cadrage/inventaire-ecrans-figma-v1.md). DEC-049 est conservée comme historique du cadrage initial, mais ses exclusions ont été remplacées.

La V1.0 couvre tous les domaines représentés dans Figma : site public, authentification, parcours étudiant et post-visite, bailleurs et annonces, back-office, demandes de location, contrats, gestion locative, paiements, cautions, réclamations/incidents et notifications.

## Référence de conception

La maquette et le Design System de référence sont conservés dans [Figma — Les Logements de ZEYNA](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-Zeyna).

La règle de travail est : **écran Figma → parcours → règle métier indispensable → spécification → modélisation V1.0 → contrat API → implémentation**. Une fonctionnalité ou un écran non nécessaire au MVP n'est pas ajouté au produit.

## Architecture technique de référence

L'architecture est organisée en quatre couches indépendantes. Le découpage technique ne modifie pas le périmètre fonctionnel du MVP V1.0.

### 1. Frontend — React, TypeScript et Vite

- Application monopage construite avec React et TypeScript.
- Navigation avec React Router ; appels et cache de données avec TanStack Query.
- Tailwind CSS, en utilisant les variables du Design System Figma.
- Pré-rendu au build des pages publiques concernées pour limiter le poids et améliorer l'affichage sur mobile.
- Le frontend communique exclusivement avec l'API REST ; il n'accède jamais directement à PostgreSQL.

### 2. API — Node.js, NestJS et NodeAdapter

- API REST construite avec NestJS et exécutée avec NodeAdapter ; Fastify n'est pas retenu.
- Les dix contrats OpenAPI 3.1.0 versionnés dans `docs/04-api/` sont la source contractuelle unique de l'API.
- Génération depuis ces contrats du client TypeScript frontend et des schémas Zod utilisés pour la validation d'exécution dans NestJS. `typed-openapi` est le candidat du prototype T0 ; son adoption et sa version restent conditionnées aux tests de compatibilité sur les contrats du projet.
- Les fichiers générés ne sont pas modifiés manuellement ; les règles métier restent vérifiées dans les services backend.
- Authentification par cookie de session `httpOnly`, contrôle des rôles sur chaque route, validation des entrées et application des règles métier.
- Réception des webhooks, vérification de leur signature puis mise en file pour traitement différé.

### 3. Worker — processus Node.js séparé

- Processus indépendant de l'API pour les tâches longues ou différées déjà prévues par le produit : génération de PDF, envoi des e-mails, relances, rapports et traitements autorisés.
- File de tâches avec pg-boss, stockée dans PostgreSQL ; aucun Redis n'est prévu.
- Les traitements doivent être rejouables et idempotents afin d'éviter les doublons.

### 4. Données — PostgreSQL et stockage objet

- PostgreSQL est l'unique base de données relationnelle.
- Modélisation et migrations versionnées avec Drizzle ORM.
- Docker / Docker Compose pour l'environnement local de développement ; le déploiement de production pourra utiliser un service PostgreSQL managé avec sauvegardes automatiques.
- Photos et PDF conservés dans un stockage objet compatible S3, hors de PostgreSQL.

Les versions précises des dépendances seront verrouillées dans les fichiers de configuration après vérification de compatibilité. Le traitement de paiements réels et l'activation de webhooks de paiement restent soumis aux arbitrages et validations FIN-OPEN-02 et OPEN-045.

## Principes validés du MVP

- Un compte ne cumule pas les profils opérationnels étudiant et bailleur (DEC-001).
- Tous les échanges entre étudiant et bailleur passent par ZEYNA ; aucun échange direct n'est proposé (DEC-002).
- Un visiteur peut demander une visite sans compte ; le rattachement ultérieur à un compte étudiant exige la vérification de l'adresse e-mail (DEC-004 à DEC-010).
- Le droit du bailleur à proposer le logement est vérifié par ZEYNA avant publication (DEC-011).
- Les règles de dépôt, de contrôle, de versionnement, de correction, de refus et de publication des annonces sont fixées par DEC-012 à DEC-017.
- Une seule annonce publiée au maximum est autorisée par logement ; les annonces portent sur une unité locative précisément identifiée (DEC-036 à DEC-038).
- La suspension d'un bailleur, les nouvelles demandes après refus, le réexamen d'un refus et le traitement médiatisé d'un refus de visite suivent DEC-050 à DEC-053.

Le détail et l'historique des décisions applicables sont dans le [journal des décisions](docs/01-cadrage/decision-log.md).

## Documentation du MVP

- [Périmètre produit V1.0](docs/01-cadrage/perimetre-mvp-v1.md) — référence normative du contenu du MVP.
- [Inventaire exhaustif Figma](docs/01-cadrage/inventaire-ecrans-figma-v1.md) — 210 plans de travail Desktop, Tablette et Mobile.
- [Analyse fonctionnelle issue de Figma](docs/01-cadrage/analyse-fonctionnelle.md) — écrans, acteurs et parcours de la V1.0.
- [Matrice des cas d'utilisation](docs/01-cadrage/matrice-cas-utilisation-v1.md) — services attendus par acteur et scénarios prioritaires.
- [Journal des décisions](docs/01-cadrage/decision-log.md) — décisions métier applicables au MVP.
- [Points à arbitrer](docs/02-specifications/points-a-arbitrer.md) — questions encore nécessaires à la réalisation de la V1.0.
- [Processus de publication d'une annonce](docs/02-specifications/processus-publication-annonce.md).
- [Processus de demande et d'organisation d'une visite](docs/02-specifications/processus-demande-visite.md).
- [Processus de visite effectuée et avis post-visite](docs/02-specifications/processus-avis-post-visite.md).
- [Processus de demande de location](docs/02-specifications/processus-demande-location.md).
- [Gestion d'une location et du contrat](docs/02-specifications/processus-gestion-location-et-contrat.md).
- [Paiements, loyers et cautions](docs/02-specifications/processus-paiements-et-caution.md).
- [Réclamations et incidents](docs/02-specifications/processus-reclamations-incidents.md).
- [Notifications et journal d'envoi](docs/02-specifications/processus-notifications.md).
- [MCD complet proposé V1.0](docs/03-modelisation/mcd-mvp-complet-v1.md) — modèle conceptuel de référence couvrant les domaines du MVP.
- [MLD MVP V1.0](docs/03-modelisation/mld-mvp-v1.md) — 52 relations, 52 clés primaires et 118 références de clés étrangères.
- [MPD MVP V1.0](docs/03-modelisation/mpd-mvp-v1.md) — typage PostgreSQL, contraintes physiques, stockage, transactions, migrations et points à préciser.
- [MCD v0.1 historique](docs/03-modelisation/mcd-mvp-v1.md) — ancienne proposition partielle, supersédée.
- [Diagrammes UML V1.0](docs/03-modelisation/uml/README.md).
- [Méthode de travail](docs/CONTRIBUTING.md).

## Limites du MVP

Les fonctionnalités visibles dans Figma sont incluses conformément à DEC-054. Les fonctions non représentées (notamment colocation, automatisations avancées, campagnes marketing et tableau de bord financier analytique) ne sont pas ajoutées sans décision explicite. Les lacunes des parcours déjà représentés sont listées et doivent être spécifiées.

## Méthode

La maquette Figma guide la portée et le comportement des écrans. Les opérations qui ne nécessitent pas d'automatisation au lancement sont réalisées manuellement par ZEYNA, avec les traces minimales prévues. Les règles non confirmées par Figma ou par une décision explicite restent des points à arbitrer, pas des fonctionnalités inventées.
