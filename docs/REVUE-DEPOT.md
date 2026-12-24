# Revue du dépôt (24/12/2026)

Statut : **partielle**. L’implémentation reste bloquée.

## Couverture

| Document | Lu |
|---|---|
| `README.md` | Oui (copie du 21/12) |
| `docs/01-cadrage/decision-log.md` | En partie : jusqu’au début de DEC-068 |
| `docs/02-specifications/processus-demande-visite.md` | Oui |
| Autres documents, `.github`, `.gitignore`, `.editorconfig` | Non |

## Constats

| Gravité | Constat | Correction |
|---|---|---|
| Bloquant | Le README cite DEC-003 et DEC-019 à DEC-033 comme validées. Elles sont absentes de la partie lue du journal. | Les retrouver (fin du fichier, historique Git) ou les retirer du README |
| Bloquant | DEC-014 exclut tout encaissement du MVP ; DEC-054 et DEC-059 incluent paiements et cautions. | Ajouter à DEC-014 une note d’évolution |
| Bloquant | La spécification des visites est un brouillon : ses statuts sont des propositions. | Valider les statuts et transitions avant le code des visites |
| Important | SPEC-VIS-001 cite DEC-077 (aucun CAPTCHA). DEC-009 et DEC-010, telles que lues, l’imposent encore, et le README aussi. | Marquer DEC-009 et DEC-010 comme remplacées sur ce point |
| Important | SPEC-VIS-001, VIS-OPEN-11 parle encore de suspensions ; le tableau des exceptions dit les règles de renvoi « à définir » alors que DEC-008 les fixe. | Mettre à jour les deux passages |
| Mineur | SPEC-VIS-001 laisse VIS-OPEN-08 dans les questions ouvertes (décidée par DEC-018) et annonce un MCD à venir. | Déplacer et mettre à jour |
| Important | Le README décrit un état ancien du projet (rien sur DEC-049 à DEC-068, MCD, MLD). | Le réécrire court, sans recopier les décisions |

## Erreurs dans mes livraisons précédentes (`zeyna-T1.zip`)

| Erreur | Règle |
|---|---|
| Modèle « Logement » à plat, sans Bâtiment, Annonce ni versions | DEC-036 à DEC-038 |
| Connexion du personnel par e-mail au lieu d’un identifiant | DEC-066 |
| `charges` et durée minimale obligatoires | DEC-067 |
| Périmètre réduit présenté sans tenir compte du MVP complet | DEC-054 |
| Contrat d’API écrit avant validation du sous-ensemble de données | DEC-049, conséquences |

## Décisions de travail

| Décision | Justification |
|---|---|
| Ne pas pousser `zeyna-T1.zip` ; fermer sa pull request si elle existe | Contrat et plan contredisent le journal |
| Autorité : journal, puis spécifications, puis Figma, puis README | Le README a divergé |
| Ne rien supprimer avant lecture complète | Une suppression sur lecture partielle peut perdre une règle |
| Ordre : cohérence documentaire, MCD/MLD, ADR, OpenAPI, code | Méthode du projet |
| Front indépendant, développé sur mocks issus du contrat | Exigence du responsable |

## À examiner pour suppression ou fusion

- `processus-contractuel-location.md` et `processus-gestion-location-et-contrat.md` : recouvrement possible.
- Décisions recopiées dans le README.
