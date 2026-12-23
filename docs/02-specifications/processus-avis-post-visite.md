# Processus de visite effectuée et avis post-visite

**Référence :** SPEC-AVIS-001  
**Version :** 1.0 — spécification fonctionnelle initiale  
**Date :** 22 décembre 2026  
**Écrans :** LOC-02 — visite effectuée, avis ; LOC-02 — avis envoyé  
**Décisions :** DEC-002, DEC-018, DEC-054, DEC-073

## 1. Objectif et portée

Ce processus couvre la confirmation qu'une visite a été effectuée et le retour de l'étudiant tel qu'il est présenté dans LOC-02. Il fait partie du MVP puisque les deux états « Visite effectuée, avis » et « Avis envoyé » existent dans Figma.

Le retour post-visite ne vaut pas demande de location. Selon DEC-018, l'étudiant doit initier explicitement une demande de location distincte s'il veut poursuivre.

## 2. Acteurs

- Étudiant ayant une demande de visite rattachée à son compte.
- Membre ZEYNA habilité, responsable de l'enregistrement ou du contrôle de la visite effectuée.
- Bailleur, qui transmet les informations à ZEYNA et ne communique pas directement avec l'étudiant (DEC-002).

## 3. Informations affichées

L'écran LOC-02 présente :
- la référence de la demande ;
- le logement concerné et le lien vers l'annonce ;
- le message initial de l'étudiant ;
- un message de ZEYNA indiquant que la visite a eu lieu et demandant si le logement lui a plu ;
- deux choix : « Oui, ça m'intéresse » et « Non, pas pour moi » ;
- un commentaire facultatif ;
- l'historique des étapes : demande envoyée, étudiée par ZEYNA, créneau confirmé, visite effectuée.

L'écran de confirmation récapitule la référence, le logement et le choix de l'étudiant.

## 4. Déroulement

1. Le rendez-vous a été confirmé dans le processus de visite.
2. Après le rendez-vous, un compte disposant du rôle ADMINISTRATEUR actif examine l'information reçue de l'étudiant ou du bailleur par l'intermédiaire de ZEYNA, puis enregistre explicitement la visite comme effectuée (DEC-073). La date prévue du rendez-vous ne déclenche aucune confirmation automatique et aucune pièce justificative supplémentaire n'est imposée.
3. Lorsque l'état « Visite effectuée » est enregistré, l'espace étudiant présente le panneau de retour.
4. L'étudiant choisit obligatoirement l'une des deux réponses affichées.
5. Il peut ajouter un commentaire facultatif.
6. Il envoie son retour.
7. Le système enregistre le choix, le commentaire, l'auteur, la demande de visite et la date de soumission.
8. L'écran de confirmation est affiché et l'historique de la demande est mis à jour.

## 5. Règles métier

- Un avis est rattaché à une demande de visite identifiée.
- Le choix binaire observé dans Figma est obligatoire ; le commentaire est facultatif.
- L'étudiant ne peut pas répondre avant que la visite soit enregistrée comme effectuée.
- Le retour est utilisé par ZEYNA pour comprendre l'intérêt de l'étudiant et éventuellement lui proposer d'autres logements, comme indiqué dans Figma.
- L'avis ne crée pas automatiquement une demande de location (DEC-018).
- Les réponses et commentaires ne sont pas transmis directement au bailleur ; toute communication éventuelle passe par ZEYNA (DEC-002).
- Les règles de modification ou de retrait d'un avis après son envoi ne sont pas établies par Figma.

## 6. États fonctionnels à couvrir

- visite planifiée / rendez-vous confirmé ;
- visite effectuée ;
- avis attendu ;
- avis envoyé.

L'état « Visite effectuée (variante à arbitrer) » présent dans Figma doit être rapproché des autres variantes LOC-02. Aucun nouveau statut ne doit être inventé avant cet arbitrage.

## 7. Exceptions et contrôles

- Demande annulée ou logement indisponible : aucun avis de visite effectuée n'est demandé, sauf preuve que la visite a effectivement eu lieu.
- Demande sans compte étudiant rattaché : Figma ne montre pas le formulaire d'avis pour un demandeur non connecté ; le mécanisme de recueil éventuel par ZEYNA reste à décider.
- Double soumission : le système doit empêcher les créations accidentelles multiples ou définir une règle de remplacement, encore à arbitrer.

## 8. Points ouverts

- OPEN-038 : résolu par DEC-073 pour la visibilité, les accès et le caractère définitif de l'avis. La conservation reste soumise à OPEN-020.
- OPEN-039 : résolu par DEC-073 ; l'action explicite est réalisée par un compte ADMINISTRATEUR actif après examen d'une information reçue via ZEYNA, sans preuve supplémentaire imposée.
- Visite effectuée (variante à arbitrer) : harmonisation de l'état et des actions avec les artboards principaux.
- CU-OPEN-01 : parcours d'un demandeur qui n'a jamais créé de compte.

## 9. Critères d'acceptation

- Un étudiant ne peut envoyer son retour que pour une demande rattachée et marquée « Visite effectuée ».
- Le choix « Oui, ça m'intéresse » ou « Non, pas pour moi » est enregistré.
- Le commentaire peut être omis.
- Après envoi, l'écran de confirmation montre la référence, le logement et le choix fourni.
- L'avis ne convertit jamais automatiquement la visite en demande de location.
- Les échanges avec le bailleur restent médiatisés par ZEYNA.
