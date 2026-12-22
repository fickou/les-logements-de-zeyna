# Processus de réclamations et incidents — MVP V1.0

**Référence :** SPEC-ADM-001  
**Version :** 1.0 — formalisation des écrans ADM-10 et ADM-11  
**Date :** 22 décembre 2026  
**Statut :** Spécification de travail ; les types, transitions, délais, décisions et règles de preuve restent partiellement ouverts.  
**Écrans :** ADM-10 — Réclamations et incidents (liste et création) ; ADM-11 — Réclamation (traitement).  
**Couverture :** listes ADM-10 et traitement ADM-11 sur Desktop, Tablette et Mobile ; création « Nouvelle réclamation » visible uniquement sur Desktop.  
**Décisions de référence :** DEC-002, DEC-054.

## 1. Objectif et principe d'entrée

Ce processus décrit comment ZEYNA enregistre, traite et clôture les réclamations et incidents signalés au sujet d'une annonce, d'une visite ou d'une location.

La fenêtre « Nouvelle réclamation » d'ADM-10 est explicitement une **saisie manuelle par ZEYNA** d'une réclamation reçue par WhatsApp, téléphone ou formulaire. Elle ne représente pas un formulaire public disponible à l'étudiant ou au bailleur. Aucun écran autonome étudiant/bailleur de création de réclamation n'a été identifié dans les pages Figma examinées.

La personne concernée peut être un étudiant ou un bailleur. Le dossier peut être relié à un contexte métier si celui-ci est connu, mais le champ de lien est facultatif.

Tous les échanges entre étudiant et bailleur restent médiatisés par ZEYNA conformément à DEC-002. Un échange avec le bailleur depuis ADM-11 est une action interne de ZEYNA, et non l'ouverture d'un canal direct entre les parties.

## 2. Couverture Figma et variantes responsives

### 2.1 ADM-10 — Liste

La liste ADM-10 est présente sur Desktop, Tablette et Mobile.

Sur Desktop, elle présente :
- le compteur de réclamations et le nombre de dossiers ouverts ;
- des onglets « Toutes », « Ouvertes », « En cours » et « Résolues » ;
- une recherche par réclamation ou personne ;
- des filtres par type et statut ;
- un tableau qui affiche le sujet, la référence/type, la personne concernée, le contexte lié, le statut et la date de réception ;
- des actions « Traiter », « Vérifier » ou « Voir » selon le statut ;
- une pagination et une action d'export.

Les formats Tablette et Mobile présentent la liste sous forme de cartes, avec les mêmes informations principales et des filtres de statut adaptés à l'écran.

Des variantes Desktop de chargement, absence de résultat et erreur de chargement sont également présentes. Elles décrivent des états d'interface et n'ajoutent pas d'entités métier.

### 2.2 ADM-10 — Création manuelle

La fenêtre « Nouvelle réclamation » est visible uniquement sur Desktop. Elle contient :
- **Type** — obligatoire ;
- **Personne concernée** — obligatoire, avec recherche d'un étudiant ou d'un bailleur ;
- **Lié à** — facultatif, sélection parmi visite, location ou annonce ;
- **Canal d'entrée** — canal du signalement reçu, avec WhatsApp dans l'exemple ;
- **Description** — obligatoire.

La maquette rappelle que les champs marqués d'une étoile sont obligatoires. Une variante de validation « Champs manquants » montre une erreur sur Type, Personne concernée et Description.

Le texte de la fenêtre précise que la réclamation est saisie à partir d'un signalement reçu par WhatsApp, téléphone ou formulaire. Le formulaire Figma ne montre pas une pièce jointe, un champ de téléversement ou une création de personne. Ces fonctions ne sont donc pas considérées comme acquises.

Les exemples de types visibles dans la liste comprennent notamment « Logement non conforme », « Paiement ou caution », « Visite » et « Prix affiché ». Ils ne constituent pas un catalogue exhaustif décidé.

### 2.3 ADM-11 — Traitement

La fiche de traitement ADM-11 est présente sur Desktop, Tablette et Mobile. Elle présente :
- le statut et la référence de la réclamation ;
- l'identité de la personne concernée et la date/canal de réception ;
- le type de réclamation ;
- le contexte lié, s'il existe ;
- le bailleur concerné lorsque la réclamation nécessite son intervention ;
- le message ou verbatim initial ;
- un panneau « Note interne » explicitement réservé à l'équipe ZEYNA ;
- les actions « Prendre en charge », « Contacter le bailleur » et « Clôturer sans suite » ;
- un historique des étapes du dossier.

Le contenu fonctionnel est commun aux trois formats ; la mise en page varie. L'écran ne montre pas une variante de formulaire de décision détaillée, un formulaire de résolution, ni une action explicite de réouverture.

## 3. Création et données du dossier

La création est effectuée par un membre de l'équipe ZEYNA. Les champs obligatoires constatés sont le type, la personne concernée et la description. Le canal d'entrée documente comment le signalement est arrivé à ZEYNA.

Le champ « Lié à » est un sélecteur unique facultatif. Il autorise au plus un lien parmi :
- une demande de visite ;
- une annonce ;
- une location.

Une réclamation peut donc exister sans lien métier. La maquette ne montre pas de lien direct vers une demande de candidature bailleur ou vers un contrat en tant qu'objet autonome ; un signalement portant sur un de ces sujets peut être rattaché au contexte fonctionnel le plus pertinent, mais la règle exacte reste à préciser si nécessaire.

ADM-10 rend la personne concernée obligatoire et permet de rechercher un étudiant ou un bailleur. La maquette ne décrit pas la procédure si cette personne n'existe pas encore dans le référentiel PERSONNE. Ce point reste ouvert.

Le MCD conserve le compte Administrateur ayant saisi le dossier et le compte Administrateur responsable de son traitement. La date de réception du signalement et la date de création dans la plateforme sont deux notions différentes si la saisie est différée ; la date réelle de réception doit être préservée.

## 4. Liste, statuts et actions

ADM-10 affiche trois statuts :
- « Ouverte » ;
- « En cours » ;
- « Résolue ».

L'interface présente aussi les filtres « Toutes », « Ouvertes », « En cours » et « Résolues ». Ces libellés sont les états constatés ; ils ne définissent pas à eux seuls toutes les règles de passage d'un état à l'autre.

Dans la liste, une action « Traiter » est disponible sur les dossiers ouverts, tandis que les dossiers déjà en cours ou résolus présentent une action « Voir ». Une action « Vérifier » apparaît également dans certains exemples de ligne. Les permissions exactes et la différence fonctionnelle entre ces actions restent à préciser.

L'export est visible sur Desktop. Son format, son contenu, ses habilitations et les règles de protection des données restent à définir.

## 5. Traitement dans ADM-11

### 5.1 Prise en charge

La fiche affiche un panneau de décision qui demande à l'équipe de prendre en charge la réclamation puis de contacter les personnes concernées. L'action « Prendre en charge » matérialise le début du traitement.

Le modèle doit conserver l'auteur de la prise en charge et sa date. L'attribution à un compte Administrateur responsable est distincte du compte ayant initialement saisi le signalement, même si les deux peuvent être le même compte.

### 5.2 Échanges avec les personnes concernées

ADM-11 expose une action « Contacter le bailleur » dans l'exemple. Cette action est exécutée par ZEYNA ; les réponses du bailleur sont reçues et relayées selon le principe de médiation DEC-002. Si l'étudiant doit être contacté, cette communication passe également par ZEYNA. Il n'est pas supposé que l'étudiant et le bailleur échangent directement leurs coordonnées ou leurs messages.

Les échanges externes du dossier sont conservés dans ECHANGE_MEDIATION. Ils sont distincts :
- du message ou verbatim initial du signalement ;
- des notes internes rédigées par l'équipe ZEYNA.

L'écran ne détaille pas les modèles de message, les accusés de réception ou les délais de réponse ; ces éléments dépendent des règles générales de notification et restent à arbitrer.

### 5.3 Note interne

Le panneau « Note interne » indique « Visible uniquement par l'équipe Zeyna ». Les notes sont donc stockées dans NOTE_INTERNE_RECLAMATION, avec leur auteur, leur contenu et leur date.

Une note interne n'est ni un message au bailleur, ni un message à l'étudiant, ni une décision communicable. Elle ne doit jamais être insérée automatiquement dans les notifications ou échanges relayés.

### 5.4 Décision et clôture

La frise ADM-11 présente cinq jalons :
1. Réclamation reçue ;
2. Prise en charge ;
3. Échanges avec les personnes concernées ;
4. Décision ;
5. Clôture.

Le panneau propose l'action « Clôturer sans suite ». Toutefois, la maquette ne détaille pas les critères de décision, les motifs autorisés, la différence exhaustive entre résolution et clôture sans suite, les informations communiquées aux parties, ni les conditions de réouverture.

Le MCD prévoit des champs de décision, de motif et de date de clôture pour conserver la traçabilité. Les valeurs, transitions, délais et règles de réouverture restent ouverts dans OPEN-035 ; aucune machine à états complète n'est inventée dans cette spécification.

## 6. Pièces et preuves

Aucun contrôle de téléversement de pièce jointe n'a été identifié dans la fenêtre « Nouvelle réclamation » d'ADM-10 ni dans la fiche ADM-11. Le signalement peut toutefois avoir été reçu par un canal externe avec une photo ou un document ; le traitement de ces pièces par ZEYNA n'est pas précisé.

PIECE_RECLAMATION reste donc une entité conditionnelle dans le MCD. Elle ne doit pas être interprétée comme la preuve d'une fonction de téléversement déjà validée. Les sources acceptées, formats, tailles, droits de consultation, durée de conservation, journalisation et purge restent ouverts dans OPEN-037 et OPEN-045.

## 7. Historique et notifications

L'historique du dossier doit permettre de reconstituer :
- la réception initiale et le canal ;
- la création/saisie du dossier ;
- sa prise en charge et son responsable ;
- les échanges médiatisés ;
- les notes internes ;
- la décision ;
- la clôture ou la résolution.

Les notifications à l'étudiant ou au bailleur doivent être émises à partir d'événements identifiés, avec le bon destinataire. Le fait que l'écran montre une action de contact ne permet pas de présumer le contenu, le canal ou le déclenchement de chaque notification ; ces détails restent soumis aux points OPEN-040 et OPEN-041.

## 8. Correspondance avec le MCD

| Besoin Figma | Entités principales |
|---|---|
| Dossier et cycle de vie | RECLAMATION |
| Personne concernée | PERSONNE |
| Compte ayant saisi ou pris en charge | COMPTE |
| Contexte métier facultatif et unique | DEMANDE_VISITE, ANNONCE ou LOCATION |
| Échanges médiatisés | ECHANGE_MEDIATION |
| Notes privées de l'équipe | NOTE_INTERNE_RECLAMATION |
| Pièces éventuelles, sous réserve d'arbitrage | PIECE_RECLAMATION |
| Historique transversal | EVENEMENT_METIER |

Le lien contextuel reste facultatif et exclusif : zéro ou un seul objet parmi visite, annonce et location. Les échanges de médiation et les notes internes restent des données distinctes.

## 9. Points à arbitrer

- **OPEN-035 :** catalogue complet des types, transitions, responsables, délais, décisions, clôture sans suite, résolution et réouverture.
- **OPEN-036 :** réception réelle des signalements, provenance, rattachement à une personne existante ou création de la fiche PERSONNE.
- **OPEN-037 :** import éventuel des photos/documents reçus hors application, formats, taille, accès, conservation et purge.
- **OPEN-043 :** fenêtre de création ADM-10 absente des variantes Tablette/Mobile.
- **OPEN-040 / OPEN-041 :** modèles, destinataires, accusés de réception et résultats des notifications.
- **OPEN-045 :** protection des données, règles de conservation et conformité juridique avant mise en production.

Aucune fonctionnalité de formulaire public, de téléversement de pièces, de décision automatisée ou de communication directe étudiant–bailleur n'est ajoutée par supposition.
