# Les Logements de ZEYNA

Plateforme de découverte de logements étudiants autour de l'Université Gaston Berger (UGB) et de Saint-Louis, avec annonces vérifiées, visites, demandes de location, gestion locative et financière et médiation des échanges par ZEYNA.

## État du projet

Le projet est en phase de cadrage fonctionnel du **MVP V1.0**. Le périmètre exhaustif est désormais fixé par DEC-054 et décrit dans [PER-MVP-001](docs/01-cadrage/perimetre-mvp-v1.md), à partir des 210 plans de travail relevés dans [FIGMA-INV-001](docs/01-cadrage/inventaire-ecrans-figma-v1.md). DEC-049 est conservée comme historique du cadrage initial, mais ses exclusions ont été remplacées.

La V1.0 couvre tous les domaines représentés dans Figma : site public, authentification, parcours étudiant et post-visite, bailleurs et annonces, back-office, demandes de location, contrats, gestion locative, paiements, cautions, réclamations/incidents et notifications.

## Référence de conception

La maquette et le Design System de référence sont conservés dans [Figma — Les Logements de ZEYNA](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-Zeyna).

La règle de travail est : **écran Figma → parcours → règle métier indispensable → spécification → modélisation V1.0 → contrat API → implémentation**. Une fonctionnalité ou un écran non nécessaire au MVP n'est pas ajouté au produit.

## Phase actuelle et équipe

Cadrage et modélisation uniquement : aucun code avant validation de l’ensemble. Une seule personne mène la conception ; une seconde rejoindra pour l’implémentation, l’une au front, l’autre au backend. Leur seule frontière est le contrat d’API (`docs/04-api/`).

## Architecture cible

Voir [ADR-001](docs/adr/ADR-001-architecture.md).

## Documentation du MVP

- [Périmètre produit V1.0](docs/01-cadrage/perimetre-mvp-v1.md) — référence normative du contenu du MVP.
- [Inventaire exhaustif Figma](docs/01-cadrage/inventaire-ecrans-figma-v1.md) — 210 plans de travail Desktop, Tablette et Mobile.
- [Analyse fonctionnelle issue de Figma](docs/01-cadrage/analyse-fonctionnelle.md) — écrans, acteurs et parcours de la V1.0.
- [Matrice des cas d'utilisation](docs/01-cadrage/matrice-cas-utilisation-v1.md) — services attendus par acteur et scénarios prioritaires.
- [Journal des décisions](docs/01-cadrage/decision-log.md) — décisions métier applicables au MVP.
- [Points à arbitrer](docs/02-specifications/points-a-arbitrer.md) — questions encore nécessaires à la réalisation de la V1.0.
- [Processus de publication d'une annonce](docs/02-specifications/processus-publication-annonce.md).
- [Processus de demande et d'organisation d'une visite](docs/02-specifications/processus-visites-et-mediation.md).
- [Processus de visite effectuée et avis post-visite](docs/02-specifications/processus-avis-post-visite.md).
- [Processus de demande de location](docs/02-specifications/processus-demande-location-et-attribution.md).
- [Gestion d'une location et du contrat](docs/02-specifications/processus-location-contrat-et-echeancier.md).
- [Paiements, loyers et cautions](docs/02-specifications/processus-paiements-et-caution.md).
- [Réclamations et incidents](docs/02-specifications/processus-reclamations-et-incidents.md).
- [Notifications et journal d'envoi](docs/02-specifications/processus-notifications.md).
- [MCD complet proposé V1.0](docs/03-modelisation/mcd-mvp-complet-v1.md) — modèle conceptuel de référence couvrant les domaines du MVP.
- [MLD MVP V1.0](docs/03-modelisation/mld-mvp-v1.md) — 52 relations, 52 clés primaires et 118 références de clés étrangères.
- [MPD MVP V1.0](docs/03-modelisation/mpd-mvp-v1.md) — typage PostgreSQL, contraintes physiques, stockage, transactions, migrations et points à préciser.
- [Diagrammes UML V1.0](docs/03-modelisation/uml/README.md).
- [Méthode de travail](docs/CONTRIBUTING.md).

## Limites du MVP

Les fonctionnalités visibles dans Figma sont incluses conformément à DEC-054. Les fonctions non représentées (notamment colocation, automatisations avancées, campagnes marketing et tableau de bord financier analytique) ne sont pas ajoutées sans décision explicite. Les lacunes des parcours déjà représentés sont listées et doivent être spécifiées.

## Méthode

La maquette Figma guide la portée et le comportement des écrans. Les opérations qui ne nécessitent pas d'automatisation au lancement sont réalisées manuellement par ZEYNA, avec les traces minimales prévues. Les règles non confirmées par Figma ou par une décision explicite restent des points à arbitrer, pas des fonctionnalités inventées.
