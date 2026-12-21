# Diagrammes UML — ZEYNA V1.0

**Référence :** UML-MVP-001  
**Version :** 1.0  
**Date :** 21 décembre 2026  
**Périmètre :** PER-MVP-001  
**Matrice de référence :** CU-MVP-001

Les diagrammes de ce dossier représentent les cas d'utilisation et les cycles d'état des principaux objets métier du MVP. Ils sont écrits en PlantUML afin de conserver des sources textuelles modifiables, versionnables et exportables en SVG ou PNG.

## 1. Diagrammes disponibles

| Fichier | Contenu |
|---|---|
| [01-cas-utilisation-global-v1.puml](./01-cas-utilisation-global-v1.puml) | Vue globale des acteurs et des services majeurs de la V1.0 |
| [02-cas-utilisation-publication-annonce-v1.puml](./02-cas-utilisation-publication-annonce-v1.puml) | Dépôt, vérification, correction, refus, publication et retrait d'une annonce |
| [03-cas-utilisation-visite-v1.puml](./03-cas-utilisation-visite-v1.puml) | Demande sans compte, rattachement étudiant, médiation ZEYNA et confirmation de visite |
| [04-etats-annonce-v1.puml](./04-etats-annonce-v1.puml) | Cycle de vie de l'annonce initiale et cycle distinct des versions candidates après publication |
| [05-etats-compte-bailleur-v1.puml](./05-etats-compte-bailleur-v1.puml) | Demande de devenir bailleur, examen par ZEYNA et activation de l'accès |
| [06-etats-demande-visite-v1.puml](./06-etats-demande-visite-v1.puml) | Réception, contrôle, médiation des créneaux et confirmation du rendez-vous dans le périmètre V1.0 |

## 2. Règles de lecture

- Un acteur est une personne ou un système externe qui interagit avec la plateforme.
- Une ellipse représente un objectif fonctionnel rendu par le système.
- `<<include>>` indique un comportement toujours requis par le cas d'utilisation principal.
- `<<extend>>` indique un comportement conditionnel qui complète le cas principal.
- Les identifiants `UC-...` renvoient aux cas de la matrice CU-MVP-001.
- Les cas d'utilisation sont des objectifs métier ; ils ne définissent ni endpoints HTTP, ni tables, ni composants d'interface.
- Dans un diagramme d'état, un état représente une situation persistante d'un objet métier et une transition décrit l'événement ou la décision qui permet d'en sortir.
- Les mentions « proposition à arbitrer » identifient des statuts ou transitions non validés. Elles ne doivent pas être considérées comme des règles métier approuvées.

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

Aucun export graphique n'est considéré comme validé tant que le rendu des six sources n'a pas été vérifié visuellement.

## 5. Vérifications de cohérence à effectuer

- Chaque identifiant de cas représenté existe dans CU-MVP-001.
- Les acteurs correspondent aux profils du MVP ; les permissions précises restent définies par les spécifications d'accès.
- Les relations `include` et `extend` expriment une dépendance fonctionnelle réelle et non un simple ordre chronologique.
- Le parcours de visite respecte DEC-002 et s'arrête à la confirmation du rendez-vous dans le MVP (DEC-049).
- La publication respecte DEC-011 à DEC-017 et DEC-036.
- Le cycle des annonces distingue le refus initial (DEC-015) des décisions portant sur une version candidate d'une annonce publiée (DEC-016).
- La suspension du compte bailleur et ses effets sur l'accès et les annonces suivent DEC-050 ; les motifs, habilitations, notifications, réactivation et états de refus/complement restent à arbitrer.
- Les statuts de visite restent des codes proposés tant qu'ils ne sont pas confirmés ; les points VIS-OPEN-03, VIS-OPEN-04 et VIS-OPEN-06 restent à arbitrer.
- Les fonctionnalités financières de collecte et de reversement restent exclues conformément à DEC-003 et DEC-049.
