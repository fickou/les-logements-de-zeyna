# Revue du dépôt (24/12/2026)

Base : archive complète de `main`.

## Contrôles effectués

| Contrôle | Résultat |
|---|---|
| 10 contrats : lecture YAML, références internes, doublons de routes | 105 opérations, aucune anomalie |
| Liens Markdown locaux (après correctifs) | Aucun lien cassé |
| Décisions citées mais absentes du journal | Aucune |
| Colonnes du MPD présentes dans `schema.ts` | 353 sur 353, dans 52 tables |

Non contrôlés : validation OpenAPI par un outil dédié, rendu PlantUML, types et nullabilité du schéma, conformité écran par écran à Figma, contenu détaillé des contrats et spécifications hors visites.

## Corrections

- Retrait de `docs/openapi.yaml`, `docs/plan.md` et de l’ancien ADR, qui doublaient ou contredisaient l’existant.
- Suppression de cinq spécifications remplacées par une version plus récente, du MCD v0.1 et de son diagramme.
- DEC-079 : statuts de visite. Dispositions CAPTCHA marquées comme remplacées.

## Correction de la revue précédente

Elle reposait sur une copie ancienne. Le README ne cite pas les décisions absentes du journal, et DEC-076 règle la contradiction sur les encaissements.

## Restant avant le code

- `drizzle.config.ts` et `schema.ts` ne sont pas exécutables : aucun `package.json` (tâche B1).
- `demande_visite.statut` accepte le vide dans le schéma : à contraindre selon DEC-079 (tâche B2).
- Prototype T0 de génération depuis les contrats, avant le front.
