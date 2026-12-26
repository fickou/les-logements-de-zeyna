# Diagrammes UML — ZEYNA V1.0

**Référence :** UML-MVP-001  
**Version :** 1.4 — MCD complet version 3.0  
**Périmètre :** PER-MVP-001  
**Matrice :** CU-MVP-001

Les diagrammes de cas d'utilisation et d'états 01 à 06 couvrent encore principalement les parcours de publication et de visite du cadrage initial : ils restent à étendre aux domaines locatifs, financiers, aux réclamations et aux avis. Le MCD 07 est historique et partiel. Le MCD 08 est le référentiel conceptuel validé en version 3.0. Il intègre les arbitrages DEC-063 à DEC-065 sur les références typées des dossiers, les contreparties financières et le déclarant de paiement direct. Le MLD correspondant est documenté dans [MLD-MVP-001](../mld-mvp-v1.md).

## 1. Diagrammes disponibles

| Fichier | Contenu |
|---|---|
| [01-cas-utilisation-global-v1.puml](./01-cas-utilisation-global-v1.puml) | Vue globale des acteurs et services du MVP |
| [02-cas-utilisation-publication-annonce-v1.puml](./02-cas-utilisation-publication-annonce-v1.puml) | Dépôt, vérification, correction, refus, publication et retrait d'une annonce |
| [03-cas-utilisation-visite-v1.puml](./03-cas-utilisation-visite-v1.puml) | Demande sans compte, rattachement étudiant et organisation d'une visite |
| [04-etats-annonce-v1.puml](./04-etats-annonce-v1.puml) | Cycle de vie des annonces et versions candidates |
| [05-etats-compte-bailleur-v1.puml](./05-etats-compte-bailleur-v1.puml) | Examen d'une demande bailleur, activation et suspension du compte |
| [06-etats-demande-visite-v1.puml](./06-etats-demande-visite-v1.puml) | Réception, médiation, refus et confirmation d'une demande de visite |
| [08-mcd-mvp-complet-v1.puml](./08-mcd-mvp-complet-v1.puml) | MCD complet validé, révision 3.0 ; référentiel conceptuel à utiliser avec [MCD-MVP-002](../mcd-mvp-complet-v1.md) |

## 2. Règles de lecture

- Les cas d'utilisation sont des objectifs métier ; ils ne définissent ni endpoints HTTP, ni tables, ni composants d'interface.
- Dans un diagramme d'état, un état représente une situation d'un objet métier ; une transition correspond à un événement ou à une décision.
- Une mention « proposition à arbitrer » n'est pas une règle métier approuvée.
- Les identifiants UC renvoient à la matrice CU-MVP-001.

## 3. Règles de périmètre

1. Le MCD 08 doit couvrir tous les domaines des écrans présents dans [FIGMA-INV-001](../../01-cadrage/inventaire-ecrans-figma-v1.md).
2. Les diagrammes de cas d'utilisation et d'états 01 à 06 restent incomplets pour la location, le contrat, la gestion locative, les paiements, les cautions, les réclamations/incidents et les avis post-visite.
3. Le contrôle du droit à proposer un logement est humain ; l'application conserve le résultat du contrôle prévu par DEC-011.
4. Les échanges entre étudiant et bailleur passent obligatoirement par ZEYNA (DEC-002), y compris après une visite.
5. Les étapes manuelles prévues dans Figma doivent être traçables ; aucune automatisation ou intégration externe non décidée n'est présumée.

## 4. Prévisualisation et export

Les fichiers `.puml` sont les sources de référence. Pour les visualiser, ouvrir le dossier dans un éditeur disposant de PlantUML ou utiliser le rendu PlantUML de l'environnement de documentation retenu.

```bash
plantuml -tsvg docs/03-modelisation/uml/*.puml
```

Aucun export SVG/PNG n'est considéré comme validé tant que le rendu des sources n'a pas été contrôlé visuellement.

## 5. Vérifications fonctionnelles

- Chaque identifiant de cas représenté existe dans CU-MVP-001.
- Les acteurs correspondent aux profils du MVP.
- Le parcours de visite respecte DEC-002 et DEC-053 ; les états post-visite et avis doivent être ajoutés conformément à DEC-054.
- La publication suit DEC-011 à DEC-017 et DEC-036 à DEC-038.
- Le cycle du bailleur applique DEC-050 à DEC-052.
- Les statuts et transitions encore ouverts restent identifiés dans OPEN-MVP-001.
- Les entités et cardinalités du MCD 08 sont cohérentes avec les processus et les décisions ; les références de dossiers sont des FK typées et exclusives conformément à DEC-063 ; les contreparties financières suivent DEC-064.

## Diagrammes d’états ajoutés

- `09-etats-demande-location-v1.puml`
- `10-etats-location-v1.puml`
- `11-etats-sortie-v1.puml`
- `12-etats-reclamation-v1.puml`
