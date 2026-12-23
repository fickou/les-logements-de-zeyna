# Matrice des cas d'utilisation — ZEYNA V1.0

**Référence :** CU-MVP-001  
**Version :** 2.1 — changement de profil et administrateurs multiples  
**Date :** 22 décembre 2026  
**Statut :** Première matrice de travail dérivée du périmètre approuvé ; les points explicitement ouverts restent à arbitrer avant les spécifications détaillées  
**Périmètre directeur :** [PER-MVP-001 — Périmètre du MVP V1.0](./perimetre-mvp-v1.md) / DEC-054  
**Décisions de référence :** DEC-049 (historique) / DEC-054  
**Branche :** `docs/visit-request-workflow`

---

## 1. Objectif et règles de lecture

Cette matrice identifie les services que le système doit rendre pour couvrir tous les écrans fonctionnels présents dans Figma, y compris les demandes de location, contrats, gestion locative, paiements, cautions, réclamations/incidents et avis post-visite. Elle sert de base aux diagrammes UML, scénarios, MCD complet et contrats OpenAPI.

Un cas d'utilisation décrit un objectif métier observable par un acteur. Il ne décrit pas encore l'écran, l'endpoint HTTP, la table SQL ni la classe technique qui le réalisera.

Tous les écrans fonctionnels de FIGMA-INV-001 sont inclus par DEC-054. Les mentions **À préciser** signalent une règle, une entrée ou une transition manquante à résoudre avant l'implémentation ; elles ne constituent pas une exclusion de périmètre.

## 2. Acteurs du système

| Code | Acteur | Description et limites |
|---|---|---|
| A01 | Visiteur / demandeur non connecté | Consulte les logements publics et peut soumettre une demande de visite sans compte. Il peut ensuite créer un compte étudiant et rattacher sa demande après vérification de son adresse e-mail. |
| A02 | Étudiant connecté | Dispose d'un compte étudiant. Il consulte ses demandes de visite, envoie un avis après visite, initie une demande de location et peut demander le passage au profil bailleur ; ce changement utilise le même compte et n'intervient qu'après acceptation (DEC-058). |
| A03 | Candidat bailleur | Personne qui soumet une demande pour proposer un logement. Sa demande est étudiée par ZEYNA ; elle ne lui donne pas immédiatement accès à un espace bailleur. |
| A04 | Bailleur validé | Candidat dont la demande a été acceptée et dont l'espace a été activé. Il gère ses annonces, répond aux demandes relayées par ZEYNA et participe aux opérations de location et de fin de location prévues, sans échange direct avec l'étudiant. |
| A05 | Administrateur ZEYNA | Membre de l'équipe disposant de son propre compte et d'une affectation active du rôle ADMINISTRATEUR. Plusieurs membres peuvent porter ce même rôle ; ils disposent des mêmes permissions internes et toutes leurs décisions sont tracées par compte (DEC-057). |
| A06 | Services de communication | Services externes secondaires utilisés pour les notifications WhatsApp et e-mail actives dans la maquette. Ils transportent les messages et accusés disponibles, sans prendre de décision métier ; SMS reste inactif dans le prototype. |
| A07 | Locataire | Étudiant dont la demande de location a été acceptée et dont l'entrée dans les lieux a été confirmée. Il consulte les informations de sa location et reçoit les informations que ZEYNA lui communique. Ce contexte ne crée pas un profil bailleur supplémentaire. |

### 2.1 Principes concernant les acteurs

- Un compte ne peut pas avoir simultanément un profil étudiant et un profil bailleur actif, conformément à DEC-001. Un étudiant peut demander le passage au profil bailleur sur le même compte ; l'ancien profil est clôturé uniquement après acceptation (DEC-058).
- Le candidat bailleur n'est pas assimilé au bailleur validé : l'accès à l'espace bailleur intervient après validation et activation par ZEYNA.
- Le seul rôle interne est ADMINISTRATEUR ; il peut être attribué à plusieurs membres, chacun avec son propre compte, sans cumul avec un profil opérationnel actif (DEC-057).
- Les services de communication sont des acteurs techniques secondaires. WhatsApp et e-mail sont montrés comme canaux actifs ; SMS est « bientôt disponible ». Toute intégration réelle dépend de la disponibilité, du choix du fournisseur et des arbitrages techniques. Les relais manuels de ZEYNA doivent être traçables.
- Le visiteur et l'étudiant connecté peuvent consulter le catalogue public. L'étudiant dispose également du suivi des visites, du retour post-visite et de l'initiation explicite d'une demande de location. Le locataire est un contexte métier porté par le compte étudiant, non un profil bailleur.

## 3. Matrice synthétique des cas d'utilisation

### 3.1 Site public et visiteur

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-PUB-01 | Consulter l'accueil et les informations publiques | Visiteur | Présentation du service, accès au catalogue, aux informations et au contact | PUB-01, PUB-04, PUB-05 | Inclus V1.0 |
| UC-PUB-02 | Consulter le catalogue des logements | Visiteur | Liste limitée aux annonces publiées et visibles | PUB-02 | Inclus V1.0 |
| UC-PUB-03 | Rechercher et filtrer les logements | Visiteur | Résultats affinés par zone/quartier, type, budget et disponibilité | PUB-01, PUB-02 | Inclus V1.0 |
| UC-PUB-04 | Consulter la fiche d'un logement | Visiteur | Consultation des photos, caractéristiques, localisation et conditions affichées | PUB-03 | Inclus V1.0 |
| UC-PUB-05 | Envoyer un message à ZEYNA depuis la page Contact | Visiteur | Message transmis à l'équipe ZEYNA avec confirmation ou erreur d'envoi | PUB-05 | Inclus V1.0 |
| UC-VIS-01 | Soumettre une demande de visite sans compte | Visiteur / demandeur | Demande créée avec une référence et transmise à ZEYNA | LOC-00, formulaire PUB-03 | Inclus V1.0 |
| UC-VIS-02 | Consulter la confirmation d'envoi d'une demande | Visiteur / demandeur | Affichage de la référence et des prochaines étapes | LOC-00 | Inclus V1.0 |

### 3.2 Authentification et espace étudiant

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-AUT-01 | Créer un compte étudiant | Visiteur | Compte étudiant créé après validation des données et conditions applicables | AUTH-02 | Inclus V1.0 |
| UC-AUT-02 | Se connecter à son espace étudiant | Étudiant | Accès sécurisé aux demandes rattachées à son compte | AUTH-01 | Inclus V1.0 |
| UC-AUT-03 | Rattacher une demande de visite à son compte | Étudiant | Demande antérieure associée après validation du code envoyé à l'adresse de la demande | AUTH-02 — rattachement | Inclus V1.0 |
| UC-ETU-01 | Consulter ses demandes de visite | Étudiant | Liste des demandes personnelles et de leurs états | LOC-01 | Inclus V1.0 |
| UC-ETU-02 | Consulter le détail d'une demande | Étudiant | Consultation du logement concerné, des échanges relayés, des créneaux et de l'historique disponible | LOC-02 | Inclus V1.0 |
| UC-ETU-03 | Répondre à une proposition de créneau | Étudiant | Créneau accepté, autre moment demandé ou demande annulée ; réponse transmise à ZEYNA | LOC-02 | Inclus V1.0 |
| UC-ETU-04 | Consulter et modifier les informations essentielles du profil | Étudiant | Consultation des informations de compte nécessaires au service | LOC-03 | Inclus limité |
| UC-ETU-06 | Demander le passage du profil étudiant au profil bailleur | Étudiant connecté | Demande bailleur rattachée au compte existant ; le profil étudiant reste actif jusqu'à acceptation, puis un profil bailleur est activé sur le même compte | LOC-03 / PRO-01 — point d'entrée à concevoir | Inclus V1.0 / À préciser |

**Limite importante :** le dépôt initial d'une demande ne nécessite aucun compte. Le libre-service de suivi et de réponse dans l'espace étudiant suppose que la demande soit rattachée à un compte après vérification de l'adresse e-mail. Le cas d'un demandeur qui ne crée jamais de compte doit être traité par ZEYNA via le moyen de contact fourni, tant qu'aucun mécanisme public sécurisé de suivi n'a été décidé.

### 3.3 Demande et espace bailleur

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-BAI-01 | Soumettre une demande pour devenir bailleur | Candidat bailleur | Demande enregistrée et mise à disposition de ZEYNA pour examen | PRO-01 | Inclus V1.0 |
| UC-BAI-02 | Consulter la confirmation de sa demande bailleur | Candidat bailleur | Référence ou confirmation de dépôt et information sur la suite | PRO-01 — envoyée | Inclus V1.0 |
| UC-BAI-03 | Activer son espace après validation | Candidat bailleur validé par ZEYNA | Activation du compte unique après validation ; si un compte étudiant existe déjà, le profil bailleur est activé sur ce même compte sans nouvelle création | PRO-02 / DEC-058 | Inclus V1.0 |
| UC-BAI-04 | Se connecter à l'espace bailleur | Bailleur validé | Accès aux annonces et demandes qui lui sont autorisées | Authentification du bailleur | Inclus V1.0 |
| UC-BAI-05 | Consulter ses annonces et leurs statuts | Bailleur validé | Liste des annonces publiées, en vérification, à corriger ou en brouillon | BAI-01 | Inclus V1.0 |
| UC-BAI-06 | Créer ou reprendre un brouillon d'annonce | Bailleur validé | Données enregistrées sans publication publique | BAI-04, étapes 1 à 4 | Inclus V1.0 |
| UC-BAI-07 | Renseigner et soumettre une annonce | Bailleur validé | Annonce complète et photos transmises à ZEYNA pour vérification | BAI-04, étapes 1 à 4 | Inclus V1.0 |
| UC-BAI-08 | Consulter le résultat de la vérification d'une annonce | Bailleur validé | Consultation de la publication, de la demande de correction ou du refus et de son motif communicable | BAI-01, BAI-04 | Inclus V1.0 |
| UC-BAI-09 | Corriger et resoumettre une annonce | Bailleur validé | Nouvelle version soumise à ZEYNA tout en conservant l'historique requis | BAI-01, BAI-04 | Inclus V1.0 |
| UC-BAI-10 | Modifier une annonce publiée | Bailleur validé | Création d'une version candidate qui suit les règles de validation applicables | BAI-01, DEC-016 | Inclus V1.0 |
| UC-BAI-11 | Mettre à jour la disponibilité ou suspendre une annonce | Bailleur validé | Signalement d'une indisponibilité ou suspension volontaire, puis actualisation contrôlée de la visibilité | BAI-01, DEC-016 | Inclus V1.0 |
| UC-BAI-12 | Consulter les demandes de visite reçues par l'intermédiaire de ZEYNA | Bailleur validé | Consultation des demandes relatives à ses logements, relayées par ZEYNA | BAI-02 | Inclus V1.0 |
| UC-BAI-13 | Répondre à ZEYNA sur une demande de visite | Bailleur validé | Disponibilités, autres créneaux ou refus communiqués à ZEYNA, jamais directement à l'étudiant | BAI-03 | Inclus V1.0 |
| UC-BAI-14 | Confirmer ou invalider le créneau choisi par l'étudiant | Bailleur validé | Confirmation ou impossibilité communiquée à ZEYNA pour transmission séparée aux parties | BAI-03 | Inclus V1.0 |
| UC-BAI-15 | Consulter les informations essentielles du profil bailleur | Bailleur validé | Consultation et mise à jour des informations de compte autorisées | BAI-05 | Inclus limité |

### 3.4 Back-office et opérations ZEYNA

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-OPS-01 | Se connecter au back-office | Administrateur ZEYNA | Accès sécurisé à l'espace interne selon les permissions | ADM-00 ; écran de connexion interne à préciser | Inclus V1.0 |
| UC-OPS-02 | Consulter les priorités et listes de travail | Administrateur ZEYNA | Vue des demandes bailleurs, annonces et visites à traiter | ADM-00 à ADM-05 | Inclus V1.0 |
| UC-OPS-03 | Examiner une demande de bailleur | Administrateur ZEYNA | Dossier consulté et contrôle du candidat effectué | ADM-03, ADM-04 | Inclus V1.0 |
| UC-OPS-04 | Enregistrer le résultat du contrôle du droit à proposer un logement | Administrateur ZEYNA | Résultat, date, auteur, motif et référence non sensible consignés | PRO-01, ADM-04, DEC-011 | Inclus V1.0 |
| UC-OPS-05 | Accepter ou refuser une demande de bailleur | Administrateur ZEYNA | Décision motivée enregistrée ; activation possible après acceptation | ADM-04 | Inclus V1.0 |
| UC-OPS-06 | Activer ou suspendre un compte bailleur | Administrateur ZEYNA | Compte opérationnel activé ou accès suspendu selon une décision autorisée | ADM-04 | Inclus V1.0 |
| UC-OPS-07 | Examiner une annonce et ses photos | Administrateur ZEYNA | Vérification de la complétude, des informations, du droit à proposer, des photos et des conditions affichées | ADM-01, ADM-02 | Inclus V1.0 |
| UC-OPS-08 | Enregistrer le contrôle du prix et la marge destinée à l'annonce | Administrateur ZEYNA | Contrôle du loyer/caution et, lorsque nécessaire, détermination de la marge pour établir le prix affiché | ADM-02, processus annonce, DEC-014 | Inclus pour la publication |
| UC-OPS-09 | Demander une correction d'annonce | Administrateur ZEYNA | Motif et éléments à corriger transmis au bailleur ; annonce non publiée ou version publiée protégée selon DEC-016 | ADM-02 — correction | Inclus V1.0 |
| UC-OPS-10 | Refuser une annonce | Administrateur ZEYNA | Refus motivé enregistré et communiqué au bailleur | ADM-02 — refus | Inclus V1.0 |
| UC-OPS-11 | Publier une annonce vérifiée | Administrateur ZEYNA | Annonce visible au catalogue après confirmation de publication et respect de l'unicité par logement | ADM-02 — confirmation | Inclus V1.0 |
| UC-OPS-12 | Retirer ou suspendre une annonce | Administrateur ZEYNA | Annonce retirée du catalogue si elle est indisponible, inexacte ou présente un risque | ADM-02, DEC-016 | Inclus V1.0 |
| UC-VIS-03 | Examiner une nouvelle demande de visite | Administrateur ZEYNA | Demande contrôlée, logement et disponibilité vérifiés, dossier orienté vers la suite | ADM-05, ADM-06 | Inclus V1.0 |
| UC-VIS-04 | Relayer une demande au bailleur | Administrateur ZEYNA | Demande transmise au bailleur avec les seules informations nécessaires ; relais tracé | ADM-05, ADM-06 | Inclus V1.0 |
| UC-VIS-05 | Consigner la réponse ou les disponibilités du bailleur | Administrateur ZEYNA | Réponse reçue par un canal opérationnel saisie dans le dossier | ADM-06 | Inclus V1.0 |
| UC-VIS-06 | Proposer un ou plusieurs créneaux à l'étudiant | Administrateur ZEYNA | Proposition communiquée à l'étudiant et enregistrée dans l'historique | ADM-06, LOC-02 | Inclus V1.0 |
| UC-VIS-07 | Consigner la réponse de l'étudiant | Administrateur ZEYNA | Acceptation, demande d'un autre moment ou annulation enregistrée | LOC-02, ADM-06 | Inclus V1.0 |
| UC-VIS-08 | Soumettre le choix de l'étudiant au bailleur pour confirmation | Administrateur ZEYNA | Choix relayé au bailleur ; réponse attendue consignée | ADM-06 | Inclus V1.0 |
| UC-VIS-09 | Confirmer le rendez-vous et informer séparément les parties | Administrateur ZEYNA | Rendez-vous confirmé après retour du bailleur ; notifications adressées séparément à l'étudiant et au bailleur | LOC-02, ADM-06 | Inclus V1.0 |
| UC-VIS-10 | Traiter un refus, une indisponibilité ou une annulation | Administrateur ZEYNA | Demande mise à jour, partie concernée informée et historique conservé | LOC-02, ADM-05, ADM-06 | Inclus V1.0 |
| UC-NOT-01 | Déclencher et suivre une notification transactionnelle | Système, membre ZEYNA habilité | E-mail essentiel envoyé ; résultat de transmission consultable ou traçable | ADM-07 — résultat d'envoi | Inclus minimal |

### 3.5 Services automatisés transversaux

Ces services sont des responsabilités internes du système. Ils ne représentent pas des acteurs humains supplémentaires.

| ID | Service système | Déclencheur | Comportement attendu | Priorité |
|---|---|---|---|---|
| UC-SYS-01 | Contrôler les données soumises | Soumission d'un formulaire ou d'une action | Validation côté serveur, refus des données invalides et messages d'erreur maîtrisés | Inclus V1.0 |
| UC-SYS-02 | Contrôler les photos d'annonce | Dépôt ou remplacement de photos | Vérification du format réel, du poids, des dimensions et du nombre ; génération des variantes optimisées et retrait des métadonnées personnelles | Inclus V1.0 |
| UC-SYS-03 | Vérifier le code de rattachement d'une demande | Demande de rattachement | Contrôle du code, expiration, tentatives et limites d'émission selon DEC-005 à DEC-008 et DEC-077 (sans CAPTCHA en V1.0) | Inclus V1.0 |
| UC-SYS-04 | Appliquer les autorisations d'accès | Toute lecture ou action protégée | Vérification du rôle, de la propriété de la ressource et de l'autorisation côté serveur | Inclus V1.0 |
| UC-SYS-05 | Historiser les événements métier sensibles | Décision de modération, relais, changement d'état, action de compte | Conservation minimale de l'auteur, de la date, de l'action, du résultat et du motif lorsque requis | Inclus V1.0 |


### 3.6 Retour post-visite et demande de location

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-VIS-11 | Enregistrer une visite effectuée | Administrateur ZEYNA | La réalisation du rendez-vous est consignée et l'écran LOC-02 passe à l'état approprié | LOC-02 — visite effectuée | Inclus V1.0 / À préciser |
| UC-ETU-05 | Donner un avis après une visite | Étudiant | Avis enregistré pour la visite concernée et confirmation affichée | LOC-02 — avis envoyé | Inclus V1.0 |
| UC-LOC-01 | Initier explicitement une demande de location | Étudiant | Demande distincte créée avec une référence et liée au logement/à la visite d'origine le cas échéant | DEC-018 ; écran d'entrée à concevoir | Inclus V1.0 / Écran manquant |
| UC-LOC-02 | Examiner une demande de location | Administrateur ZEYNA | Complétude examinée, décision et historique enregistrés | ADM-09 | Inclus V1.0 |
| UC-LOC-03 | Relayer une demande et recueillir la réponse du bailleur | Administrateur ZEYNA | Réponse du bailleur reçue par ZEYNA et décision communiquée à l'étudiant | DEC-002 ; ADM-09 à compléter | Inclus V1.0 / À préciser |

### 3.7 Location et contrat

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-LOC-04 | Valider une demande de location | Administrateur ZEYNA | Dossier accepté ou refusé selon les règles spécifiées ; issue tracée | ADM-09 — valider la demande | Inclus V1.0 |
| UC-LOC-05 | Confirmer l'entrée dans les lieux | Administrateur ZEYNA | Date d'entrée et état de location enregistrés | ADM-09 — confirmer l'entrée | Inclus V1.0 |
| UC-LOC-06 | Consulter la fiche de location | Administrateur ZEYNA | Parties, logement, montants, dates, échéancier, contrat et historique consultables | ADM-12 | Inclus V1.0 |
| UC-CTR-01 | Générer le contrat de location | Système / membre ZEYNA | Contrat versionné et rattaché à la location | ADM-12 | Inclus V1.0 / Signature à préciser |
| UC-CTR-02 | Faire signer et suivre le contrat | Étudiant, bailleur, membre ZEYNA | États de signature de chaque partie et document final consultables | ADM-12 | Inclus V1.0 / Parcours à spécifier |
| UC-CTR-03 | Télécharger le contrat final | Étudiant, bailleur, membre ZEYNA autorisé | PDF final récupérable par les parties autorisées | ADM-12 | Inclus V1.0 |

### 3.8 Paiements, loyers et cautions

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-PAY-01 | Consulter les mouvements financiers | Administrateur ZEYNA | Liste et filtres des encaissements, reversements et cautions disponibles | ADM-14 | Inclus V1.0 |
| UC-PAY-02 | Enregistrer un encaissement de loyer | Administrateur ZEYNA | Paiement reçu, date, mode, montant et référence enregistrés | ADM-14 — enregistrer un paiement ; ADM-12 | Inclus V1.0 |
| UC-PAY-03 | Suivre le reversement au bailleur | Administrateur ZEYNA | Montant dû, statut et date du reversement tracés | ADM-12, ADM-14 | Inclus V1.0 |
| UC-CAU-01 | Encaisser et reverser la caution à l'entrée | Administrateur ZEYNA | Caution enregistrée, détenue puis reversée au bailleur selon le jalon d'entrée | ADM-12, ADM-14 | Inclus V1.0 |
| UC-CAU-02 | Proposer une retenue sur caution | Bailleur | Retenue proposée avec montant, motif et justificatifs | ADM-13 | Inclus V1.0 |
| UC-CAU-03 | Valider ou refuser une retenue | Administrateur ZEYNA | Décision et montant net à restituer enregistrés | ADM-13 | Inclus V1.0 |
| UC-CAU-04 | Recevoir la remise et restituer la caution | Administrateur ZEYNA | Remise du bailleur à ZEYNA puis restitution au locataire, avec preuve et statut | ADM-13, ADM-14 | Inclus V1.0 |
| UC-PAY-04 | Enregistrer les modes et références de paiement | Administrateur ZEYNA | Mobile money ou espèces, date, montant et référence éventuelle conservés | ADM-14 | Inclus V1.0 |

### 3.9 Réclamations et incidents

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-CLM-01 | Saisir manuellement une réclamation reçue par un canal externe | Administrateur ZEYNA | Réclamation créée avec type, personne, objet lié, canal et description | ADM-10 | Inclus V1.0 |
| UC-CLM-02 | Consulter et filtrer les réclamations | Administrateur ZEYNA | Liste, recherche, filtres et états vide/chargement/erreur disponibles | ADM-10 | Inclus V1.0 |
| UC-CLM-03 | Prendre en charge une réclamation | Administrateur ZEYNA | Responsable et date de prise en charge consignés | ADM-11 | Inclus V1.0 |
| UC-CLM-04 | Échanger avec les personnes concernées | Administrateur ZEYNA | Contacts et relais médiatisés par ZEYNA sont tracés | ADM-11, DEC-002 | Inclus V1.0 |
| UC-CLM-05 | Ajouter une note interne | Administrateur ZEYNA | Note visible uniquement aux membres autorisés | ADM-11 | Inclus V1.0 |
| UC-CLM-06 | Décider et clôturer une réclamation | Administrateur ZEYNA | Issue, motif et date de clôture enregistrés | ADM-11 | Inclus V1.0 |

### 3.10 Notifications et états d'interface

| ID | Cas d'utilisation | Acteur principal | Résultat attendu | Figma / référence | Priorité |
|---|---|---|---|---|---|
| UC-NOT-02 | Consulter les modèles de notification | Administrateur ZEYNA | Événement, destinataire, canaux et état consultables | ADM-07 | Inclus V1.0 |
| UC-NOT-03 | Modifier un modèle de notification | Administrateur ZEYNA | Nouveau contenu enregistré pour les prochains envois | ADM-07 — modifier un modèle | Inclus V1.0 |
| UC-NOT-04 | Consulter le journal d'envoi | Administrateur ZEYNA | Date, événement, destinataire, canal et résultat consultables | ADM-07 — journal d'envoi | Inclus V1.0 |
| UC-SYS-06 | Afficher les états de chargement, erreur, vide et succès | Tous les acteurs concernés | Chaque écran gère les états prévus sans perte des données métier | États de toutes les pages | Inclus V1.0 |

## 4. Relations entre cas d'utilisation

Les relations ci-dessous seront représentées dans les diagrammes UML. Le mot « inclut » signifie qu'un cas fait obligatoirement appel à un autre comportement. « Étend » désigne un comportement conditionnel qui n'est exécuté que dans certaines circonstances.

| Cas principal | Relation | Cas associé | Règle |
|---|---|---|---|
| UC-PUB-02 — Consulter le catalogue | peut utiliser | UC-PUB-03 — Rechercher et filtrer | La recherche et les filtres affinent la consultation du catalogue. |
| UC-PUB-04 — Consulter une fiche logement | peut déclencher | UC-VIS-01 — Soumettre une demande de visite | La demande est liée au logement consulté. |
| UC-AUT-01 — Créer un compte étudiant | peut être suivi de | UC-AUT-03 — Rattacher une demande | Seulement si une demande antérieure existe avec la même adresse et que le code est validé. |
| UC-BAI-06 — Créer ou reprendre un brouillon | prépare | UC-BAI-07 — Soumettre une annonce | Le brouillon n'est pas public. |
| UC-BAI-07 — Soumettre une annonce | déclenche | UC-OPS-07 — Examiner une annonce | La soumission place l'annonce dans la file de modération. |
| UC-OPS-07 — Examiner une annonce | permet l'une des issues | UC-OPS-09, UC-OPS-10 ou UC-OPS-11 | Correction, refus ou publication ; une seule issue est retenue pour la décision. |
| UC-VIS-03 — Examiner une demande de visite | précède | UC-VIS-04 — Relayer la demande | Seule une demande exploitable pour un logement publié et disponible est relayée. |
| UC-VIS-05 — Consigner la réponse du bailleur | prépare | UC-VIS-06 — Proposer des créneaux | La proposition à l'étudiant dépend des disponibilités reçues et contrôlées par ZEYNA. |
| UC-VIS-07 — Consigner la réponse de l'étudiant | précède | UC-VIS-08 — Soumettre le choix au bailleur | L'étudiant ne répond pas directement au bailleur. |
| UC-VIS-08 — Soumettre le choix au bailleur | précède | UC-VIS-09 — Confirmer le rendez-vous | Le créneau n'est confirmé qu'après retour du bailleur et validation par ZEYNA. |
| UC-OPS-05 — Accepter une demande bailleur | autorise | UC-BAI-03 — Activer son espace | L'activation n'est possible qu'après validation. |
| Cas nécessitant un e-mail | inclut | UC-NOT-01 — Déclencher une notification | Le résultat de l'envoi doit être traçable selon l'importance de l'événement. |

## 5. Règles métier transversales appliquées aux cas

### 5.1 Catalogue et annonces

1. Seules les annonces publiées et visibles apparaissent dans le catalogue.
2. Une annonce en brouillon, en vérification, à corriger, refusée ou suspendue n'est pas présentée comme une offre publique.
3. Une annonce soumise n'est jamais publiée automatiquement.
4. Une annonce doit satisfaire les exigences de contenu et de photos de DEC-013 avant publication : entre 3 et 15 photos JPEG/JPG ou PNG, 8 Mo maximum par photo et dimensions minimales de 1 000 × 700 pixels (grand côté × petit côté).
5. Une seule annonce au maximum peut être publiée pour un même logement à un instant donné (DEC-036).
6. Les modifications d'une annonce publiée suivent le mécanisme de version candidate et les règles de visibilité de DEC-016.
7. Le contrôle de la qualité de l'annonce et le contrôle humain du droit à proposer le logement restent sous la responsabilité de ZEYNA (DEC-011 à DEC-017).

### 5.2 Comptes et rattachement

1. Le visiteur peut envoyer une demande de visite sans compte (DEC-004).
2. Le rattachement ultérieur exige la même adresse e-mail que celle de la demande et la validation d'un code (DEC-005).
3. Le code est valable cinq minutes, autorise cinq tentatives au maximum et respecte les limites d'émission et la journalisation de DEC-006 à DEC-010, avec exclusion de tout CAPTCHA en V1.0 conformément à DEC-077.
4. La vérification d'adresse prouve le contrôle de l'adresse e-mail ; elle ne prouve pas l'identité civile.
5. Le compte étudiant et le profil opérationnel bailleur sont exclusifs pour un même compte (DEC-001).

### 5.3 Médiation des visites

1. Les flux sont exclusivement Étudiant → ZEYNA → Bailleur et Bailleur → ZEYNA → Étudiant (DEC-002).
2. La demande est examinée par ZEYNA avant sa transmission au bailleur.
3. Les coordonnées personnelles ne sont pas échangées directement par défaut.
4. Le bailleur transmet ses disponibilités ou son refus à ZEYNA.
5. ZEYNA transmet les propositions à l'étudiant, recueille sa réponse puis retourne le choix au bailleur.
6. Le rendez-vous n'est confirmé qu'après validation du retour du bailleur et communication distincte de la confirmation aux deux parties.
7. Les communications manuelles doivent être consignées dans la plateforme avec auteur, date, canal et résultat.

### 5.4 Visite, avis et demande de location

Le rendez-vous, la visite effectuée, l'avis post-visite et la demande de location sont des événements/processus distincts. Conformément à DEC-018, la visite ou l'avis ne crée jamais automatiquement une demande de location : l'étudiant doit initier explicitement cette démarche. La V1.0 couvre toutefois les écrans post-visite et location présents dans Figma, conformément à DEC-054.

### 5.5 Prix, paiements et caution

Le prix affiché comprend le loyer du bailleur et la marge ZEYNA définie comme un montant. Si la marge sur le loyer est positive, le locataire paie ZEYNA qui reverse la part du bailleur. Si elle est nulle, le locataire paie directement le bailleur et ce paiement n'est pas inscrit dans le registre des encaissements ZEYNA. La caution passe toujours par ZEYNA ; à la sortie, les retenues proposées et justifiées par le bailleur sont validées ou refusées par ZEYNA, puis le montant dû au locataire est remis à ZEYNA et restitué par ZEYNA. Mobile money et espèces sont les modes présentés dans Figma. Ces opérations sont incluses et doivent être spécifiées, sous réserve de validation juridique/comptable avant production.

## 6. Scénarios principaux à détailler ensuite

Les scénarios ci-dessous sont les candidats prioritaires pour les fiches détaillées et les diagrammes de séquence.

### SC-01 — Publier une annonce

**Acteur déclencheur :** bailleur validé.  
**Acteurs secondaires :** membre ZEYNA habilité, service de courrier électronique.

1. Le bailleur crée ou reprend un brouillon.
2. Il renseigne les quatre étapes et joint les photos conformes.
3. Il vérifie le récapitulatif et soumet l'annonce.
4. Le système enregistre la soumission et place l'annonce dans la file ZEYNA.
5. Le membre ZEYNA vérifie les informations, le droit à proposer le logement, les photos et les conditions de prix.
6. ZEYNA demande une correction, refuse l'annonce ou confirme sa publication.
7. Si elle est publiée, le système la rend consultable dans le catalogue et informe le bailleur.
8. L'historique conserve la version, l'auteur, les dates et la décision.

**Variantes :** dossier incomplet, photos non conformes, droit à proposer non établi, prix nécessitant une revue renforcée, correction puis resoumission, refus, indisponibilité avant publication ou annonce déjà publiée pour le même logement.

### SC-02 — Demander une visite en tant que visiteur

**Acteur déclencheur :** visiteur / demandeur non connecté.  
**Acteur responsable du traitement :** membre ZEYNA habilité.

1. Le visiteur consulte une annonce publiée.
2. Il ouvre le formulaire de demande de visite.
3. Il renseigne les informations demandées et soumet sa demande.
4. Le système contrôle les champs, vérifie que l'annonce est encore consultable et crée une demande avec une référence unique.
5. Le système confirme l'envoi au demandeur.
6. La demande apparaît dans la file de travail ZEYNA.
7. ZEYNA vérifie la disponibilité et prend en charge la suite.

**Variantes :** annonce retirée, logement indisponible, informations manquantes, erreur d'envoi ou demande déjà créée à la suite d'une soumission répétée. La règle exacte de détection et de traitement des doublons reste à préciser.

### SC-03 — Rattacher une demande antérieure à un compte étudiant

**Acteur déclencheur :** étudiant qui a déjà envoyé une demande en tant que visiteur.  
**Acteur secondaire :** service de courrier électronique.

1. L'utilisateur crée un compte étudiant avec l'adresse e-mail enregistrée dans la demande.
2. Il déclenche le rattachement.
3. Le système envoie un code à l'adresse de la demande conformément aux limites de sécurité définies.
4. L'utilisateur saisit le code.
5. Le système vérifie sa validité, son expiration et le nombre de tentatives.
6. Si le code est valide, la demande est rattachée au compte étudiant.
7. L'étudiant peut alors consulter cette demande dans son espace.

**Variantes :** adresse différente, code expiré, code erroné, limite de renvoi atteinte, absence de CAPTCHA en V1.0 ou demande déjà rattachée.

### SC-04 — Coordonner une visite de bout en bout

**Acteur déclencheur :** membre ZEYNA habilité après réception d'une demande.  
**Acteurs secondaires :** bailleur validé, étudiant connecté ou demandeur contacté par ZEYNA.

1. ZEYNA contrôle la demande et la disponibilité du logement.
2. ZEYNA transmet au bailleur les informations utiles.
3. Le bailleur communique ses disponibilités ou son impossibilité à ZEYNA.
4. ZEYNA consigne la réponse.
5. ZEYNA propose un ou plusieurs créneaux à l'étudiant.
6. L'étudiant accepte un créneau, demande un autre moment ou annule.
7. ZEYNA transmet le choix au bailleur.
8. Le bailleur confirme ou indique que le créneau n'est plus possible.
9. ZEYNA confirme le rendez-vous ou reprend la recherche d'un créneau.
10. Les deux parties sont informées séparément et les relais sont historisés.

**Variantes :** absence de réponse, refus, indisponibilité, autre moment, annulation ou créneau devenu impossible.

### SC-05 — Valider une demande de bailleur

**Acteur déclencheur :** membre ZEYNA habilité.  
**Acteur secondaire :** candidat bailleur.

1. ZEYNA ouvre la demande.
2. Le membre habilité examine les informations et réalise le contrôle du droit à proposer le logement par le processus approuvé.
3. Le résultat du contrôle est consigné sans déposer dans l'application des copies de justificatifs sensibles tant que les prérequis juridiques et de protection des données ne sont pas validés.
4. ZEYNA accepte ou refuse la demande avec un résultat traçable.
5. Après acceptation, le candidat reçoit les instructions permettant d'activer son espace.
6. L'activation autorise l'accès au dépôt d'annonces.

**Variantes :** dossier incomplet, droit non vérifiable, situation nécessitant un examen renforcé ou refus motivé.

## 7. Portée exhaustive de la matrice

Cette matrice couvre tous les domaines et états fonctionnels de Figma conformément à DEC-054 et à FIGMA-INV-001. Les écrans présents sans parcours complet (notamment la demande de location, la signature du contrat, les liens ADM-09 et le cycle de réclamation) restent inclus et doivent être spécifiés avant leur réalisation.

## 8. Points à arbitrer avant les spécifications détaillées

| ID | Sujet | Décision nécessaire | Cas concernés | Impact |
|---|---|---|---|---|
| CU-OPEN-01 | Suivi d'un demandeur sans compte | Définir comment un visiteur non inscrit reçoit les propositions et répond : relais manuel par ZEYNA uniquement, lien sécurisé temporaire ou autre mécanisme. Aucun accès public de suivi ne doit être inventé. | UC-VIS-01, UC-VIS-06, UC-VIS-07 | Important pour le parcours visiteur |
| CU-OPEN-02 | Champs du formulaire de visite | Confirmer les champs obligatoires, notamment téléphone, nom et e-mail, et le caractère facultatif du message. | UC-VIS-01 | Important avant la conception du formulaire et de l'API |
| CU-OPEN-03 | Créneaux souhaités | Décider si le demandeur indique ses préférences dès la demande ou seulement après le retour du bailleur. | UC-VIS-05, UC-VIS-06 | Modèle et séquence métier |
| CU-OPEN-04 | Refus d'une visite | Définir les motifs qui peuvent être saisis par le bailleur et ceux qui peuvent être communiqués à l'étudiant. | UC-BAI-13, UC-VIS-10 | États, confidentialité et notifications |
| CU-OPEN-05 | Authentification interne | Définir le parcours de connexion des membres ZEYNA disposant chacun de leur compte Administrateur et l'écran de connexion correspondant ; Figma ne prévoit pas encore d'écran dédié. | UC-OPS-01 | Accès au back-office |
| CU-OPEN-06 | Rôles internes | **Résolu par DEC-057 :** un seul type de rôle ADMINISTRATEUR, attribuable à plusieurs membres avec un compte personnel chacun ; pas de cumul avec un profil opérationnel actif. Les obligations de double validation restent à examiner dans OPEN-045. | UC-OPS-01 à UC-VIS-10 | Accès interne unique en type de rôle |
| CU-OPEN-14 | Parcours de changement de profil | Définir le point d'entrée, la confirmation et le suivi d'une demande de passage étudiant vers bailleur, sans créer de deuxième compte. | UC-ETU-06, UC-BAI-01 | Interface et continuité du parcours |
| CU-OPEN-07 | Délais et relances des visites | Définir les délais opérationnels, relances et escalades lorsqu'un bailleur ou un étudiant ne répond pas. | UC-VIS-03 à UC-VIS-10 | Exploitation du service |
| CU-OPEN-08 | Annulation et replanification | Fixer les règles après confirmation, y compris les conséquences d'une annulation par le bailleur ou par l'étudiant. | UC-ETU-03, UC-BAI-14, UC-VIS-10 | Transitions d'état |
| CU-OPEN-09 | Variante de l'état « visite effectuée » | Harmoniser les deux artboards LOC-02 : état visite effectuée avec avis et variante à arbitrer ; le recueil d'un avis est inclus dans la V1.0. | UC-VIS-11, UC-ETU-05 | Cohérence des transitions et du contenu affiché |
| CU-OPEN-10 | Marge et publication | Confirmer les champs, contrôles et validations nécessaires pour établir le prix affiché sans activer les flux de paiement. | UC-OPS-08 | Publication et transparence du prix |
| CU-OPEN-11 | Notification par e-mail | Définir les événements, destinataires, contenus, tentatives en cas d'échec et données de suivi conservées. | UC-NOT-01 | Fiabilité et protection des données |
| CU-OPEN-12 | États du bailleur | Définir les états, notifications et effets opérationnels d'un refus ou d'une suspension du compte. | UC-OPS-05, UC-OPS-06 | Accès et sécurité |
| CU-OPEN-13 | Disponibilité d'une annonce publiée | Définir le traitement opérationnel des annonces devenues indisponibles et leur réactivation éventuelle. | UC-BAI-11, UC-OPS-12 | Exactitude du catalogue |

Un point est bloquant uniquement pour le cas d'utilisation qu'il concerne. Les éléments non nécessaires à un parcours du MVP peuvent rester reportés selon PER-MVP-001.

## 9. Traçabilité vers Figma et les spécifications

| Domaine V1.0 | Codes d'écrans Figma | Spécification / décision principale |
|---|---|---|
| Site public | PUB-01 à PUB-05 | PER-MVP-001 ; catalogue et détail logement |
| Authentification étudiant | AUTH-01 et AUTH-02 | DEC-001, DEC-004 à DEC-010 |
| Demandes et suivi étudiant | LOC-00 à LOC-03 | SPEC-VIS-001 ; DEC-002, DEC-004 et DEC-005 |
| Demande et activation bailleur | PRO-01 et PRO-02 | DEC-011 |
| Espace bailleur | BAI-01 à BAI-05 | Processus de publication d'annonce ; DEC-013, DEC-015 et DEC-016 |
| Back-office annonces et comptes | ADM-00 à ADM-04 | Processus de publication d'annonce ; DEC-011 à DEC-017 |
| Back-office visites | ADM-05 et ADM-06 | SPEC-VIS-001 ; DEC-002 |
| Notifications | ADM-07 | SPEC-NOT-001 ; canaux actifs, modèles et journal d'envoi |
| Location et contrat | ADM-09, ADM-12 | SPEC-LOC-001 et SPEC-GER-001 ; demande explicite, validation, entrée et contrat |
| Paiements et caution | ADM-12 à ADM-14 | SPEC-FIN-001 ; encaissements, reversements, caution et restitution |
| Réclamations/incidents | ADM-10 à ADM-11 | SPEC-REC-001 ; saisie interne, traitement et clôture |
| Avis post-visite | LOC-02 | SPEC-AVIS-001 ; choix d'intérêt et commentaire facultatif |

Les codes d'écran indiquent les références de conception ; les déclinaisons Desktop, Tablette et Mobile et leurs états doivent être conservés. Les lacunes constatées dans le fichier Figma sont recensées dans OPEN-MVP-001.

## 10. Critères de validation de la matrice

La matrice sera considérée suffisamment stabilisée pour produire les diagrammes UML lorsque :

- chaque acteur V1.0 est identifié et ses limites d'accès sont explicites ;
- chaque fonctionnalité du périmètre PER-MVP-001 est couverte par au moins un cas d'utilisation ;
- les cas d'utilisation reportés ne sont pas inclus par erreur dans les diagrammes V1.0 ;
- les flux étudiant–bailleur respectent l'intermédiation obligatoire de ZEYNA ;
- les préconditions, résultats et exceptions des parcours de publication et de visite sont identifiés ;
- les questions CU-OPEN-01 à CU-OPEN-13 sont décidées ou explicitement reportées avec leur impact ;
- la traçabilité vers Figma, les processus métier et les décisions est conservée.

## 11. Diagrammes UML produits

Les trois diagrammes de cas d'utilisation correspondant à cette matrice sont disponibles dans le dossier [UML V1.0](../03-modelisation/uml/README.md) :

1. [Vue globale des cas d'utilisation](../03-modelisation/uml/01-cas-utilisation-global-v1.puml).
2. [Dépôt, vérification et publication d'une annonce](../03-modelisation/uml/02-cas-utilisation-publication-annonce-v1.puml).
3. [Demande et organisation d'une visite](../03-modelisation/uml/03-cas-utilisation-visite-v1.puml).

Les sources sont en PlantUML pour rester modifiables et versionnables. Le rendu SVG/PNG n'est pas encore généré ni validé visuellement ; les sources doivent être rendues puis relues avant de considérer les diagrammes comme graphiquement finalisés.

## 12. Étape suivante

La suite du travail consiste à :

1. spécifier les parcours incomplets de location, contrat, paiement, caution, réclamation et avis post-visite ;
2. établir les diagrammes d'état de ces domaines et les liens avec les écrans ;
3. reconstruire un MCD complet couvrant tous les processus avant tout MLD et contrat OpenAPI.

Aucun endpoint, table ou composant ne doit être décidé uniquement à partir du nom d'un cas d'utilisation. Ces choix seront faits dans les livrables techniques correspondants.
