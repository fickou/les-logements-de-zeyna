# Diagrammes UML — ZEYNA V1.0

**Référence :** UML-MVP-001  
**Version :** 1.1 — périmètre limité au MVP  
**Périmètre :** PER-MVP-001  
**Matrice :** CU-MVP-001

Les sources PlantUML de ce dossier représentent les cas d'utilisation, les cycles d'état et une première proposition du modèle conceptuel de données nécessaires aux parcours V1.0. Elles sont conservées sous forme textuelle pour rester modifiables et versionnables. Le MCD reste une proposition à valider avant tout MLD.

## 1. Diagrammes disponibles

| Fichier | Contenu |
|---|---|
| [01-cas-utilisation-global-v1.puml](./01-cas-utilisation-global-v1.puml) | Vue globale des acteurs et services du MVP |
| [02-cas-utilisation-publication-annonce-v1.puml](./02-cas-utilisation-publication-annonce-v1.puml) | Dépôt, vérification, correction, refus, publication et retrait d'une annonce |
| [03-cas-utilisation-visite-v1.puml](./03-cas-utilisation-visite-v1.puml) | Demande sans compte, rattachement étudiant et organisation d'une visite |
| [04-etats-annonce-v1.puml](./04-etats-annonce-v1.puml) | Cycle de vie des annonces et versions candidates |
| [05-etats-compte-bailleur-v1.puml](./05-etats-compte-bailleur-v1.puml) | Examen d'une demande bailleur, activation et suspension du compte |
| [06-etats-demande-visite-v1.puml](./06-etats-demande-visite-v1.puml) | Réception, médiation, refus et confirmation d'une demande de visite |
| [07-mcd-mvp-v1.puml](./07-mcd-mvp-v1.puml) | Première proposition de modèle conceptuel des données V1.0 ; à valider |

## 2. Règles de lecture

- Les cas d'utilisation sont des objectifs métier ; ils ne définissent ni endpoints HTTP, ni tables, ni composants d'interface.
- Dans un diagramme d'état, un état représente une situation d'un objet métier ; une transition correspond à un événement ou à une décision.
- Une mention « proposition à arbitrer » n'est pas une règle métier approuvée.
- Les identifiants UC renvoient à la matrice CU-MVP-001.

## 3. Règles de périmètre

1. Les diagrammes ne représentent que les parcours inclus dans PER-MVP-001.
2. La visite s'arrête au rendez-vous confirmé ; aucun état post-visite n'est modélisé.
3. Aucun parcours de location, contrat, gestion locative, encaissement, reversement, caution opérationnelle, colocation ou réclamation n'est présent dans ces diagrammes.
4. Le contrôle du droit à proposer un logement est humain ; l'application conserve le résultat du contrôle prévu par DEC-011.
5. Les échanges entre étudiant et bailleur passent obligatoirement par ZEYNA.
6. Les suivis opérationnels du MVP peuvent être manuels ; les automatisations avancées ne sont pas présumées.

## 4. Prévisualisation et export

Les fichiers `.puml` sont les sources de référence. Pour les visualiser, ouvrir le dossier dans un éditeur disposant de PlantUML ou utiliser le rendu PlantUML de l'environnement de documentation retenu.

```bash
plantuml -tsvg docs/03-modelisation/uml/*.puml
```

Aucun export SVG/PNG n'est considéré comme validé tant que le rendu des sources n'a pas été contrôlé visuellement.

## 5. Vérifications fonctionnelles

- Chaque identifiant de cas représenté existe dans CU-MVP-001.
- Les acteurs correspondent aux profils du MVP.
- Le parcours de visite respecte DEC-002, DEC-053 et s'arrête à la confirmation conformément à DEC-049.
- La publication suit DEC-011 à DEC-017 et DEC-036 à DEC-038.
- Le cycle du bailleur applique DEC-050 à DEC-052.
- Les statuts et transitions encore ouverts restent identifiés dans OPEN-MVP-001.
