# Sortie de location et restitution de la caution

**Référence :** SPEC-LOC-004  
**Version :** 2.0  
**Date :** 25 décembre 2026  
**Statut :** Validée pour la modélisation.  
**Écrans :** ADM-13, ADM-14  
**Décisions :** DEC-002, DEC-059, DEC-076, DEC-089, DEC-093

## 1. Déroulement

| Statut de la sortie | Étape | Suivant |
|---|---|---|
| CONSTATEE | ZEYNA enregistre la sortie et sa date | RETENUE_A_DECIDER ou REMISE_ATTENDUE |
| RETENUE_A_DECIDER | Retenue proposée par le bailleur | REMISE_ATTENDUE |
| REMISE_ATTENDUE | Le bailleur doit remettre le montant net à ZEYNA | A_RESTITUER |
| A_RESTITUER | ZEYNA a reçu la remise | CLOTUREE |
| CLOTUREE | Étudiant restitué | aucune |

Si le montant net est nul, la sortie est clôturée après la décision. La location passe à TERMINEE dès la sortie constatée.

## 2. Retenue
- Le bailleur transmet montant, motif et justificatif à ZEYNA.
- L’étudiant dispose de 7 jours pour répondre.
- ZEYNA valide, modifie ou refuse, avec un motif. Les montants proposé et retenu sont conservés.
- Statuts : PROPOSEE, VALIDEE, REFUSEE.
- Étudiant et bailleur sont prévenus par e-mail et WhatsApp.
- Une contestation s’enregistre comme réclamation ; elle ne modifie pas la décision sans nouvelle saisie.

## 3. Montant
Montant net = caution du bailleur réellement encaissée − retenues validées. La marge sur caution n’est jamais restituée. La remise et la restitution sont deux mouvements distincts.

## 4. Notes et écarts
Les notes internes ne sont jamais transmises. Préavis, état des lieux et remise des clés restent hors application. ADM-13 et le formulaire de paiement d’ADM-14 sont conçus pour ordinateur (DEC-091).
