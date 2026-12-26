# Demande bailleur et contrôle du droit

**Référence :** SPEC-PRO-001  
**Version :** 2.0  
**Date :** 25 décembre 2026  
**Statut :** Validée pour la modélisation.  
**Écrans :** PRO-01, PRO-02, BAI-04, ADM-01, ADM-02  
**Décisions :** DEC-011, DEC-050 à DEC-052, DEC-055, DEC-058, DEC-060 à DEC-062, DEC-086, DEC-094

## 1. Deux contrôles distincts
La demande PRO-01 ouvre l’accès à l’espace bailleur. Le droit de proposer un logement est ensuite vérifié avant la publication de chaque annonce ; l’acceptation d’un bailleur ne vaut pas autorisation de publier.

## 2. Formulaire PRO-01

| Champ | Règle |
|---|---|
| Prénom, nom | Obligatoires, 100 caractères au plus |
| Téléphone / WhatsApp, e-mail | Obligatoires |
| Qualité | Propriétaire, titulaire d’un autre droit ou représentant mandaté |
| Nombre de logements | Entier de 1 à 100 |
| Quartier principal | 100 caractères au plus |
| Message | Facultatif, 1 000 caractères au plus |
| Consentement au recontact | Obligatoire |

Un étudiant connecté utilise son compte ; aucun second compte n’est créé.

## 3. Statuts de la demande

| Statut | Suivant |
|---|---|
| SOUMISE | EN_EXAMEN |
| EN_EXAMEN | PRECISIONS_DEMANDEES, ACCEPTEE, REFUSEE |
| PRECISIONS_DEMANDEES | EN_EXAMEN, REFUSEE |
| ACCEPTEE, REFUSEE | états finaux |

Un refus est motivé. Une nouvelle demande est possible si la situation a changé (DEC-051). Un seul réexamen peut être demandé auprès de ZEYNA ; il est confié si possible à un autre administrateur et conclut MAINTENUE ou INFIRMEE (DEC-052).

## 4. Activation
- Compte étudiant existant : à l’acceptation, le profil étudiant est clôturé et le profil bailleur activé sur le même compte.
- Sans compte : lien à usage unique, valable 72 heures, envoyé à l’e-mail de la demande ; le candidat choisit identifiant et mot de passe. ZEYNA peut renvoyer le lien, ce qui annule le précédent.

## 5. Contrôle du droit par logement
Le dossier identifie la personne qui propose, le titulaire du droit, la qualité examinée, le résultat, la date, le motif et l’administrateur. L’application ne stocke aucune copie des pièces. Les personnes morales, indivisions et successions sont hors du parcours standard. Il n’existe pas de gestion de mandats.

Les pièces juridiquement recevables restent à valider (OPEN-016).

## 6. Écarts de maquette
PRO-01 : e-mail obligatoire et nombre saisi en chiffres. PRO-02 : parcours d’activation par lien, identifiant et mot de passe de 15 caractères au moins.
