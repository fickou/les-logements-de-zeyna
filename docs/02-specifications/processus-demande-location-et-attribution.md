# Demande de location et attribution

**Référence :** SPEC-LOC-001  
**Version :** 2.0  
**Date :** 25 décembre 2026  
**Statut :** Validée pour la modélisation.  
**Écrans :** PUB-03, LOC-03, ADM-09  
**Décisions :** DEC-002, DEC-018, DEC-057, DEC-088, DEC-093

## 1. Règles
- La demande est volontaire : une visite ou un avis positif n’en crée jamais (DEC-018). Aucune visite préalable n’est exigée.
- Elle exige un compte étudiant et se fait depuis la fiche d’un logement publié et disponible.
- Saisie : date d’entrée souhaitée (obligatoire) et message (facultatif). Loyer et caution sont repris de l’annonce, non modifiables.
- Une seule demande active par étudiant et par logement ; plusieurs étudiants peuvent demander le même logement, sans priorité automatique.
- Aucune pièce n’est exigée au dépôt ; ZEYNA peut enregistrer celles qu’elle reçoit, avec accès réservé aux administrateurs.
- Tout échange entre bailleur et étudiant passe par ZEYNA.

## 2. Statuts de la demande

| Statut | Terminal | Transitions |
|---|---|---|
| SOUMISE | non | EN_EXAMEN, ANNULEE |
| EN_EXAMEN | non | COMPLEMENT_DEMANDE, ACCEPTEE, REFUSEE, ANNULEE |
| COMPLEMENT_DEMANDE | non | EN_EXAMEN, ANNULEE |
| ACCEPTEE, REFUSEE, ANNULEE | oui | aucune |

## 3. Décision (ADM-09)
ZEYNA recueille l’avis du bailleur, puis décide avec un motif consigné et un message communicable distinct. L’acceptation demande une confirmation explicite. Elle :
- crée une location au statut EN_ATTENTE_PAIEMENT ;
- refuse les autres demandes actives sur ce logement et prévient leurs auteurs ;
- retire le logement de la recherche ;
- envoie les instructions de paiement à l’étudiant et informe le bailleur.

Si la location est annulée avant l’entrée, l’annonce est remise en ligne après vérification de disponibilité.

## 4. Écarts de maquette
- Le formulaire de demande côté étudiant et le suivi associé n’existent pas : à créer sur les trois formats.
- ADM-09 n’existe qu’en Desktop ; il reste conçu pour ordinateur (DEC-091).
