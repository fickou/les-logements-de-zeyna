# Diagrammes UML — ZEYNA V1.0

**Référence :** UML-MVP-001  
**Version :** 1.0  
**Date :** 21 décembre 2026  
**Périmètre :** PER-MVP-001  
**Matrice de référence :** CU-MVP-001

Les diagrammes de ce dossier représentent les cas d'utilisation du MVP. Ils sont écrits en PlantUML afin de conserver des sources textuelles modifiables, versionnables et exportables en SVG ou PNG.

## 1. Diagrammes disponibles

| Fichier | Contenu |
|---|---|
| [01-cas-utilisation-global-v1.puml](./01-cas-utilisation-global-v1.puml) | Vue globale des acteurs et des services majeurs de la V1.0 |
| [02-cas-utilisation-publication-annonce-v1.puml](./02-cas-utilisation-publication-annonce-v1.puml) | Dépôt, vérification, correction, refus, publication et retrait d'une annonce |
| [03-cas-utilisation-visite-v1.puml](./03-cas-utilisation-visite-v1.puml) | Demande sans compte, rattachement étudiant, médiation ZEYNA et confirmation de visite |

## 2. Règles de lecture

- Un acteur est une personne ou un système externe qui interagit avec la plateforme.
- Une ellipse représente un objectif fonctionnel rendu par le système.
- `<<include>>` indique un comportement toujours requis par le cas d'utilisation principal.
- `<<extend>>` indique un comportement conditionnel qui complète le cas principal.
- Les identifiants `UC-...` renvoient aux cas de la matrice CU-MVP-001.
- Les cas d'utilisation sont des objectifs métier ; ils ne définissent ni endpoints HTTP, ni tables, ni composants d'interface.

## 3. Règles de périmètre et de responsabilité

1. Les diagrammes décrivent uniquement le périmètre fonctionnel V1.0 approuvé dans PER-MVP-001.
2. Les demandes de location, contrats, gestion locative, encaissements, reversements, cautions opérationnelles, colocation et réclamations ne sont pas représentés comme des fonctionnalités V1.0.
3. Le contrôle du prix et l'établissement éventuel d'une marge sont représentés uniquement comme des opérations de validation/publication d'annonce. Aucun flux d'encaissement ou de reversement n'est inclus.
4. Les contrôles du droit à proposer un logement restent humains. Le système enregistre le résultat du contrôle ; le dépôt de justificatifs sensibles dans l'application reste soumis aux prérequis juridiques et de protection des données.
5. Les échanges entre étudiant et bailleur passent obligatoirement par ZEYNA. Les diagrammes ne représentent aucun lien direct entre ces deux acteurs.
6. Les points non tranchés (notamment suivi d'un demandeur non connecté, champs exacts du formulaire, délais de relance et règle de fin de visite) restent dans le registre des questions de CU-MVP-001 ; le diagramme ne doit pas être lu comme une décision sur ces points.

## 4. Prévisualisation et export

Les fichiers `.puml` sont les sources de référence. Pour les visualiser, ouvrir le dossier dans un éditeur disposant de PlantUML ou utiliser le rendu PlantUML de l'environnement de documentation choisi par l'équipe. Les exports SVG/PNG, lorsqu'ils seront générés, devront être produits à partir de ces sources sans modification manuelle de l'image.

Exemple avec l'outil PlantUML installé localement :

```bash
plantuml -tsvg docs/03-modelisation/uml/*.puml
```

Aucun export graphique n'est considéré comme validé tant que le rendu des trois sources n'a pas été vérifié visuellement.

## 5. Vérifications de cohérence à effectuer

- Chaque identifiant de cas représenté existe dans CU-MVP-001.
- Les acteurs correspondent aux profils du MVP ; les permissions précises restent définies par les spécifications d'accès.
- Les relations `include` et `extend` expriment une dépendance fonctionnelle réelle et non un simple ordre chronologique.
- Le parcours de visite respecte DEC-002.
- La publication respecte DEC-011 à DEC-017 et DEC-036.
- Les fonctionnalités financières de collecte et de reversement restent exclues conformément à DEC-003 et DEC-049.
