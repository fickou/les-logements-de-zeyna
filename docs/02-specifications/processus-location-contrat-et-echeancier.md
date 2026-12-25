# Location, contrat et échéancier

**Référence :** SPEC-LOC-003  
**Version :** 2.0  
**Date :** 25 décembre 2026  
**Statut :** Validée pour la modélisation.  
**Écrans :** ADM-09, ADM-12  
**Décisions :** DEC-002, DEC-014, DEC-059, DEC-076, DEC-088, DEC-089, DEC-093

## 1. Relation locative
Une demande acceptée produit au plus une location. Elle distingue la date de début convenue, la fin prévue, l’entrée effective et la sortie effective ; aucune ne remplace automatiquement une autre.

| Statut | Signification | Transitions |
|---|---|---|
| EN_ATTENTE_PAIEMENT | Demande acceptée | PRETE, ANNULEE |
| PRETE | Contrat signé et sommes d’entrée réglées | EN_COURS, ANNULEE |
| EN_COURS | Entrée confirmée par un administrateur | TERMINEE |
| TERMINEE, ANNULEE | États finaux | aucune |

Les sommes d’entrée sont le premier loyer et la part de caution exigible. Avec une marge de loyer nulle, le premier loyer est réglé quand ZEYNA a confirmé la déclaration de paiement direct.

## 2. Contrat
- Un contrat par location, issu d’un modèle versionné, en français.
- Une version finalisée n’est jamais modifiée ; toute correction crée une version.
- La signature se fait hors application. ZEYNA enregistre la date et le fichier signé ; statuts A_SIGNER puis SIGNE. Aucune signature électronique.
- Les clauses sont à valider par un juriste avant la production (OPEN-045).

## 3. Montants
Loyer et caution gardent chacun la part du bailleur, la marge ZEYNA et le total. Ils sont figés à l’acceptation. La marge sur caution n’est pas restituée (DEC-059).

## 4. Échéancier
- Échéances mensuelles au jour d’entrée convenu, sans prorata automatique.
- Une fin ou une sortie anticipée annule les échéances futures, sans effacer l’historique.
- Statuts : A_VENIR, EN_RETARD, REGLEE, ANNULEE. Le reversement se lit sur les mouvements, pas sur l’échéance.
- Les relances sont manuelles.

## 5. Écran ADM-12
En-tête, parties, montants, échéances, contrat et historique. Actions : enregistrer un paiement, relancer l’étudiant par WhatsApp, préparer la fin de location.
