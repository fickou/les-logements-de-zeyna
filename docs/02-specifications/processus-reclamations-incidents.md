# Processus de traitement des réclamations et incidents

**Référence :** SPEC-REC-001  
**Version :** 1.0 — spécification initiale à compléter  
**Date :** 22 décembre 2026  
**Écrans :** ADM-10 — Réclamations et incidents ; ADM-11 — Réclamation, traitement  
**Décision :** DEC-054

## 1. Objectif

Le processus permet à ZEYNA d'enregistrer, d'instruire et de clôturer les réclamations et incidents visibles dans le back-office. Les écrans montrent une liste avec recherche et filtres, des états vide/chargement/erreur, un formulaire de saisie manuelle et une fiche de traitement.

Il ne s'agit pas d'un portail de réclamation étudiant ou bailleur déjà dessiné. La saisie initiale est réalisée par un membre ZEYNA à partir d'un signalement reçu par WhatsApp, téléphone ou formulaire.

## 2. Acteurs

- Personne concernée : étudiant, locataire ou bailleur.
- Membre ZEYNA habilité à saisir, prendre en charge et traiter le dossier.
- Personne contactée par ZEYNA pour obtenir des informations ou transmettre une décision.

Tout échange entre étudiant et bailleur passe par ZEYNA (DEC-002).

## 3. Création d'une réclamation — ADM-10

Le formulaire de saisie manuelle affiche :
- type de réclamation ;
- personne concernée (recherche étudiant/bailleur) ;
- objet lié : visite, location ou annonce ;
- canal d'entrée (exemple affiché : WhatsApp) ;
- description ;
- contrôles des champs obligatoires.

L'écran de liste expose notamment la référence, le sujet/type, la personne concernée, l'objet lié, le statut et la date de réception. Les filtres portent sur le type et le statut. Les états aucun résultat, chargement et erreur de chargement font partie du MVP.

## 4. Types illustrés

Les exemples Figma comprennent :
- logement non conforme aux photos ;
- question sur paiement ou caution ;
- rendez-vous non honoré ;
- prix affiché incorrect ;
- erreur sur le jour de visite.

Cette liste est illustrative ; la taxonomie complète doit être arbitrée.

## 5. Traitement — ADM-11

La fiche de traitement montre :
- référence et statut ;
- personne concernée et date de réception ;
- canal d'entrée ;
- type de réclamation ;
- objet lié et logement ;
- bailleur concerné le cas échéant ;
- message ou description d'origine ;
- note interne visible uniquement par l'équipe ZEYNA ;
- actions de prise en charge, contact du bailleur et clôture sans suite ;
- historique en cinq étapes : réclamation reçue, prise en charge, échanges avec les personnes concernées, décision, clôture.

La maquette ne détaille pas toutes les étapes de décision ni l'éventuelle réouverture ; celles-ci sont à spécifier.

## 6. Déroulement fonctionnel

1. ZEYNA reçoit un signalement via un canal existant.
2. Un membre autorisé crée une fiche à partir des informations reçues.
3. Le système attribue une référence et initialise le statut de la réclamation.
4. Le membre associe la personne concernée et, si possible, une visite, une annonce ou une location.
5. Le membre prend en charge le dossier ; l'auteur et la date sont conservés.
6. ZEYNA contacte les personnes utiles et enregistre les échanges relayés.
7. Le membre ajoute ses notes internes, invisibles aux personnes externes.
8. ZEYNA décide de la suite : action, réponse, classement ou clôture sans suite selon les règles à définir.
9. Le dossier est clôturé avec auteur, date et motif, et reste consultable aux personnes habilitées.

## 7. Règles de confidentialité

- Les notes internes ne sont jamais montrées à l'étudiant ou au bailleur.
- Les données et preuves ne sont accessibles qu'aux personnes autorisées.
- Les coordonnées ne sont pas partagées directement entre étudiant et bailleur.
- Les pièces et messages doivent être liés à la réclamation et conserver leur origine.
- Une réclamation ne crée pas automatiquement une modification de contrat, un remboursement, une sanction de bailleur ou une décision juridique ; ces effets nécessitent le processus et l'autorisation appropriés.

## 8. Points ouverts

- OPEN-035 : types, statuts, délais, responsables et règles de clôture.
- OPEN-036 : canaux d'entrée et données saisies manuellement.
- OPEN-037 : pièces jointes, preuve et conservation.
- OPEN-042 : habilitations et séparation des responsabilités.
- OPEN-045 : validation juridique et protection des données.

## 9. Critères d'acceptation provisoires

- Un membre ZEYNA autorisé peut enregistrer manuellement une réclamation.
- Les champs obligatoires sont contrôlés.
- La réclamation est reliée à une personne et éventuellement à une visite, une annonce ou une location.
- Les vues liste, aucun résultat, chargement et erreur sont couvertes.
- Le traitement expose les cinq étapes d'historique montrées.
- Les notes internes ne sont pas visibles aux utilisateurs externes.
- Les échanges et décisions sont tracés.
- La clôture ne supprime pas le dossier et son historique.
