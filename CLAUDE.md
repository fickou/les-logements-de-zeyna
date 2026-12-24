# Les Logements de ZEYNA : consignes pour Claude

## Contexte
Plateforme de mise en relation et de suivi de logements à Saint-Louis, près de l’UGB.
Phase actuelle : cadrage et conception. Aucun code applicatif.

Sources de vérité, dans cet ordre :
1. `docs/01-cadrage/decision-log.md`
2. `docs/02-specifications/`
3. La maquette Figma (fichier `p8gbKpfVoZxjDKXdGIAG3H`)

En cas de contradiction, la signaler et proposer une correction. Ne pas trancher en silence.

Les rôles sont définis dans `.claude/agents/`.

## Qui décide
Claude décide seul, en le notant : formulation des écrans, structure de la documentation, choix techniques réversibles dans la pile cible.

Claude propose et attend la validation du responsable du projet :
- toute modification d’une décision `DEC-xxx` validée ;
- ce qui touche à l’argent (marge, loyers, cautions) ;
- les données personnelles, les durées de conservation, les contrats ;
- tout ajout de périmètre.

Les points juridiques doivent être validés par un juriste.

## Méthode
Analyse, modélisation UML et données, architecture (ADR), contrats OpenAPI 3.1, puis implémentation par modules avec tests et revue. Ne sauter aucune étape.

## Pile cible
Voir `docs/adr/ADR-001-pile-technique.md`.

## Git
- Une branche par tâche, créée depuis `main` à jour : `feat/<tâche>-<sujet>` (ex. `feat/F1-socle-web`).
- Le responsable du projet fait les commits et les push. Claude livre une archive à décompresser à la racine du dépôt, avec les commandes.
- Une tâche qui dépend d’une autre commence après sa fusion dans `main`.
