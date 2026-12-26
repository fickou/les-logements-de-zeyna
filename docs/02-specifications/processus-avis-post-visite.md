# Processus de visite effectuée et avis post-visite

**Référence :** SPEC-AVIS-001  
**Version :** 2.0  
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
- Un seul avis par demande, ni modifiable ni retirable (DEC-073).

## 6. États fonctionnels à couvrir

- visite planifiée / rendez-vous confirmé ;
- visite effectuée ;
- avis attendu ;
- avis envoyé.

La variante Figma « Visite effectuée (variante à arbitrer) » est à supprimer : l’écran principal fait foi.

## 7. Exceptions
- Demande annulée ou logement indisponible sans visite effectuée : aucun avis.
- Demande sans compte rattaché : l’avis n’est possible qu’après création et rattachement du compte.
- Une seconde soumission est refusée.

## 8. Critères d’acceptation
- L’avis exige une demande rattachée et une visite enregistrée comme effectuée.
- Le choix est obligatoire, le commentaire facultatif.
- La confirmation rappelle la référence, le logement et le choix.
- L’avis ne crée jamais une demande de location ; il n’est pas transmis au bailleur.
