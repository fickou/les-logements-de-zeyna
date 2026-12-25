# Paiements, loyers et cautions

**Référence :** SPEC-FIN-001  
**Version :** 2.0  
**Date :** 25 décembre 2026  
**Statut :** Validée pour la modélisation.  
**Écrans :** ADM-12, ADM-13, ADM-14  
**Décisions :** DEC-014, DEC-054, DEC-059, DEC-076, DEC-089, DEC-093

## 1. Limite de production
Les écrans sont inclus dans la V1.0, mais aucune collecte, détention, transfert ou restitution réelle n’est activée avant validation juridique, comptable et fiscale (OPEN-045). Les essais utilisent des données fictives. Aucune API de paiement n’est retenue.

## 2. Circuits
- **Loyer avec marge :** l’étudiant paie ZEYNA, qui reverse la part du bailleur.
- **Loyer sans marge :** l’étudiant paie le bailleur ; l’un d’eux le déclare, ZEYNA confirme. Aucun encaissement ZEYNA.
- **Caution :** toujours par ZEYNA. Total = caution du bailleur + marge distincte. Pour un loyer jusqu’à 500 000 FCFA, la caution ne dépasse pas deux mois : un mois à l’entrée, le reste en douze parts mensuelles (décret 2023-382, à confirmer par un juriste).

## 3. Mouvements (ADM-14)
Types : encaissement de loyer, reversement de loyer, encaissement de caution, reversement de caution au bailleur, remise de caution du bailleur, restitution à l’étudiant.

Un administrateur saisit : location, type, période s’il y a lieu, montant, date, mode (mobile money ou espèces) et référence, obligatoire pour le mobile money.

- Chaque échéance est réglée en une fois : pas de paiement partiel.
- Statuts : PREVU, EFFECTUE, ANNULE. Aucune suppression : une erreur s’annule, puis se ressaisit.
- Une même référence mobile money ne peut pas être enregistrée deux fois.
- Le reversement suit l’encaissement ; en cas d’échec, il reste PREVU.

## 4. Contrôles
Montant reçu, montant reversé et marges sont distincts. Loyer et caution ne se confondent jamais. Accès réservé aux administrateurs, avec auteur et date de chaque opération.
