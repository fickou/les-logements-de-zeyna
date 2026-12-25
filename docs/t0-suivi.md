# Suivi de T0

| Critère du plan | État |
|---|---|
| Références sans contradiction | Prisma et CAPTCHA traités ; statuts de visite fixés par DEC-079 |
| Gestionnaire de paquets et workspaces | ADR-002 |
| Prototype de génération | À exécuter : `tools/t0` |
| Schémas multipart, erreurs, paramètres, session et CSRF | À vérifier sur le code généré |
| Versions verrouillables | Après le prototype |

## Points ouverts touchant les premières tâches

| Point | Tâche bloquée | Responsable | Clôture |
|---|---|---|---|
| Précisions `NUMERIC(p,s)` et `dates_utiles` | T2 | Architecte | Inscrites au MPD avant la migration |
| Génération des UUID | T2 | Architecte | Décision documentée |
| OPEN-049 | T5 | Porteur du projet ou délégation | Décision au journal |
| OPEN-053, partie créneaux | T6 | Architecte | Statuts de `CRENEAU_VISITE` au journal |
| OPEN-051 | T4 | Architecte | Contrat Public complété |
