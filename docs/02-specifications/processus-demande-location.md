# Processus de demande de location

**Référence :** SPEC-LOC-001  
**Version :** 1.0 — spécification initiale à compléter  
**Date :** 22 décembre 2026  
**Écrans liés :** LOC-02 (après visite) ; ADM-09 (liste et validation d'une demande)  
**Décisions :** DEC-002, DEC-018, DEC-054

## 1. Objectif

Décrire la démarche par laquelle un étudiant qui souhaite louer un logement après une visite formule une demande explicite, puis la fait examiner par ZEYNA. Ce processus est distinct de la demande de visite et de l'avis post-visite.

Le formulaire initial de demande de location n'est pas présent dans les pages Figma inventoriées. Son absence est une lacune de conception et ne retire pas le processus du MVP (OPEN-022).

## 2. Acteurs

- Étudiant demandeur.
- Membre ZEYNA habilité à instruire le dossier.
- Bailleur du logement, dont la réponse est recueillie par ZEYNA.
- Services de notification lorsque les canaux sont activés.

## 3. Principes métier

- La demande de visite, l'avis post-visite et la demande de location sont trois objets et processus différents (DEC-018).
- Une visite effectuée ou un avis positif ne crée pas automatiquement une demande de location.
- L'étudiant doit initier explicitement la demande.
- Chaque demande de location possède sa propre référence et son propre cycle de vie.
- La demande peut être liée au logement et, lorsqu'elle existe, à la demande de visite d'origine.
- Les échanges avec le bailleur passent obligatoirement par ZEYNA (DEC-002).
- ADM-09 montre qu'il peut exister plusieurs demandes sur un même logement ; le traitement de ces cas doit être décidé avant implémentation (OPEN-024).

## 4. Parcours cible à compléter

1. Depuis le parcours étudiant, l'utilisateur choisit explicitement de demander la location du logement visité.
2. Le système affiche un formulaire à concevoir et recueille les informations et pièces que le porteur du projet aura validées.
3. Le système vérifie les champs requis, enregistre une demande avec une référence distincte et affiche une confirmation.
4. La demande apparaît dans la file ADM-09 avec le logement, l'étudiant, le bailleur, le loyer, la caution, la période souhaitée et son statut, lorsque ces données sont disponibles.
5. ZEYNA examine la complétude, les conditions et les éventuels dossiers concurrents.
6. ZEYNA transmet au bailleur les informations nécessaires et recueille sa réponse.
7. ZEYNA décide de l'issue communicable à l'étudiant et historise les actions.
8. Lorsqu'une demande est acceptée, ADM-09 présente un écran de validation récapitulant les parties, la date d'entrée souhaitée, le loyer et la caution.
9. La validation de la demande déclenche les préparatifs nécessaires (contrat, paiement et entrée), sans confirmer automatiquement l'entrée dans les lieux.
10. Une action distincte permet ultérieurement de confirmer l'entrée, selon le processus de gestion de location.

## 5. Données visibles dans ADM-09

La liste représente notamment :
- référence de location/demande ;
- logement ;
- étudiant ;
- bailleur ;
- loyer mensuel et indication du circuit d'encaissement ;
- caution et état d'encaissement ;
- période ou date d'entrée souhaitée ;
- état de traitement ;
- indication d'autres demandes concernant le même logement.

Le récapitulatif de validation montre également l'effet sur les autres demandes et la visibilité du logement dans la recherche. Ces règles de concurrence doivent être précisées (OPEN-024).

## 6. États affichés dans la liste

Les exemples ADM-09 présentent :
- À valider ;
- En attente de paiement ;
- Prête à démarrer ;
- En cours ;
- Terminée ;
- Annulée.

Ces libellés sont des états d'affichage confirmés dans la maquette. Les transitions exactes, les déclencheurs et les possibilités de retour arrière doivent être spécifiés avant de les figer comme énumération technique.

## 7. Sécurité et confidentialité

- L'étudiant ne consulte que ses propres demandes.
- Le bailleur ne reçoit que les informations nécessaires à l'examen du dossier.
- Les pièces sensibles ne sont visibles que par les rôles autorisés.
- Les notes internes ZEYNA et motifs internes ne sont pas transmis tels quels à l'étudiant ou au bailleur.
- Aucun échange direct étudiant–bailleur n'est permis (DEC-002).

## 8. Points ouverts bloquants

- OPEN-022 : écran d'entrée et formulaire de demande.
- OPEN-023 : dossier, pièces et critères d'éligibilité.
- OPEN-024 : plusieurs candidatures pour un même logement, ordre de traitement et autres candidats.
- OPEN-025 : statuts, motifs, décision, délais et rôle du bailleur.
- OPEN-028 : période locative et calendrier.
- OPEN-042 : habilitations internes.
- OPEN-045 : validation juridique et conformité.

## 9. Critères d'acceptation provisoires

- Une demande de visite ou un avis post-visite ne crée jamais automatiquement une demande de location.
- L'étudiant peut initier explicitement une demande distincte.
- Chaque demande reçoit une référence unique et possède son propre historique.
- Le dossier est visible dans ADM-09 pour les membres ZEYNA autorisés.
- Les échanges avec le bailleur sont relayés par ZEYNA.
- Une demande acceptée peut être validée séparément de la confirmation d'entrée.
- Les conflits de demandes multiples sont traités selon une règle approuvée, non selon un ordre technique implicite.
