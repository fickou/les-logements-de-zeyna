# Revue d’alignement (25/12/2026)

## Corrigé

| Élément | Correction |
|---|---|
| `schema.ts` (issu du MLD v0.3) | Types et nullabilité selon MPD et MLD, clés composites, index partiels, `auth_session` |
| Contrats | En-tête `Origin`, statuts de visite, champs des formulaires publics (DEC-083) |
| Maquette, trois formats | Connexion par identifiant, « Se souvenir de moi » masqué, 15 caractères, e-mail à la visite, identifiant à l’inscription, logo non rogné |
| Documents | Doublons retirés, plan amendé, DEC-079 à DEC-083 |

## À vérifier par exécution

- `tools/t0` : types et schémas des dix contrats.
- `tools/db` : application du schéma sur PostgreSQL 18.

## Restant

| Point | Échéance |
|---|---|
| Activation d’un bailleur sans compte : aucune route ni donnée (OPEN-059) | Avant T5 |
| Variante « Visite effectuée » de LOC-02 à revoir selon DEC-073 | Avant T9 |
| PRO-01 propose des tranches, le contrat attend un nombre | Avant T7 |
| Adresse `zeydagroup01@gmail.com` à confirmer par le porteur | Avant la mise en ligne |
| Relecture écran par écran hors authentification, visite et contact | À chaque tâche |
