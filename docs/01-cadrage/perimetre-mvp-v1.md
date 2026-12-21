# Périmètre produit — ZEYNA V1.0 (MVP)

**Référence :** PER-MVP-001  
**Version :** 1.0  
**Date :** 21 décembre 2026  
**Statut :** Périmètre fonctionnel V1.0 approuvé par le porteur du projet ; règles opérationnelles détaillées, conformité de production et critères techniques à finaliser avant implémentation  
**Décision de référence :** DEC-049  
**Branche de travail :** `docs/visit-request-workflow`

> Ce document fixe le périmètre de la première version livrable. Il ne remplace pas la vision globale de ZEYNA, le modèle métier général ni les décisions déjà prises. Il sert de filtre obligatoire pour les prochaines spécifications, la modélisation, l'architecture et le développement.

---

## 1. Objectif de la V1.0

La V1.0 doit permettre à ZEYNA de faire fonctionner de bout en bout le parcours suivant :

1. Un bailleur demande l'accès à la plateforme et, après validation humaine par ZEYNA, peut proposer un logement.
2. Le bailleur crée et soumet une annonce avec ses informations et ses photos.
3. ZEYNA contrôle l'annonce, demande une correction ou la publie.
4. Un visiteur consulte le catalogue public et soumet une demande de visite, sans devoir créer un compte au préalable.
5. ZEYNA coordonne les échanges avec le bailleur, recueille ses disponibilités, propose un créneau au demandeur et confirme le rendez-vous lorsque les deux parties ont répondu.
6. L'étudiant qui crée ensuite un compte avec la même adresse e-mail peut retrouver sa demande après vérification de cette adresse.

**Promesse V1.0 :** découvrir les logements vérifiés et disponibles, proposer un logement à la location via ZEYNA et organiser une visite sans échange direct entre étudiant et bailleur.

La V1.0 ne réalise pas encore une location. Elle s'arrête au parcours de découverte et d'organisation de visite.

## 2. Principes de cadrage

- **Un parcours principal :** publication d'une annonce puis demande et organisation d'une visite.
- **Un MVP exploitable :** les opérations que la plateforme ne doit pas automatiser au lancement restent effectuées manuellement par l'équipe ZEYNA, avec une trace minimale dans le système.
- **Pas d'automatisation prématurée :** pas d'intégration de calendrier externe, de moteur de décision automatique, de rapprochement de paiements ou de contrôles externes automatisés.
- **Pas de régression des décisions :** les règles métier déjà validées restent applicables, même lorsque leur mise en œuvre opérationnelle est manuelle.
- **Périmètre distinct de la vision :** les domaines reportés sont conservés dans le backlog global, mais ne doivent pas être ajoutés au produit V1.0 sans décision explicite de changement de périmètre.
- **Conception proportionnée :** aucune nouvelle entité ou table ne doit être ajoutée au modèle V1.0 sans démontrer qu'elle est nécessaire au parcours approuvé.

## 3. Fonctionnalités incluses en V1.0

### 3.1 Site public et catalogue

- Pages publiques de présentation de ZEYNA et d'information de contact.
- Consultation du catalogue des seules annonces publiées et visibles.
- Recherche simple et filtres essentiels : quartier/zone, type de logement, budget et disponibilité.
- Consultation d'une fiche logement avec photos, description, localisation, loyer, caution, charges et disponibilité tels qu'approuvés dans l'annonce.
- Présentation responsive sur ordinateur, tablette et mobile.
- États d'interface essentiels : chargement, résultats, absence de résultat, erreur et indisponibilité du logement.

Le catalogue ne présente jamais une annonce en brouillon, en vérification, à corriger ou refusée comme une offre publique.

### 3.2 Compte bailleur et dépôt d'annonce

- Formulaire de demande pour devenir bailleur.
- Étude et activation manuelles par ZEYNA.
- Authentification du bailleur validé.
- Espace bailleur minimal pour consulter ses annonces et leur état.
- Création et reprise d'un brouillon.
- Formulaire de dépôt en quatre étapes : logement ; localisation et conditions affichées ; photos ; récapitulatif et confirmation.
- Soumission à ZEYNA, consultation du motif de correction ou de refus, puis nouvelle soumission après correction.
- Modification d'une annonce publiée selon le principe de versionnement déjà défini par DEC-015 et DEC-016.

Les règles de contenu des annonces, les exigences photo et l'unicité de publication par logement restent celles des décisions applicables, notamment DEC-013, DEC-015, DEC-016 et DEC-036 à DEC-038.

### 3.3 Vérification et publication par ZEYNA

- File de travail simple des demandes d'activation bailleur et des annonces soumises.
- Consultation du dossier de présentation du bailleur et vérification humaine de son identité et de son droit à proposer le logement.
- Vérification de la complétude, des informations, de l'adresse, des photos, du loyer et de la caution.
- Définition de la marge éventuelle par ZEYNA et contrôle de cohérence des montants présentés.
- Trois issues de modération : publication, demande de correction ou refus motivé.
- Retrait ou suspension d'une annonce devenue inexacte, indisponible ou présentant un risque sérieux.
- Conservation de l'auteur, de la date, de l'état et du motif des décisions importantes.
- Mise à jour de la disponibilité d'un logement par un acteur autorisé.

**Simplification documentaire V1.0 :** les contrôles du droit à proposer le logement restent obligatoires conformément à DEC-011, mais ils sont réalisés manuellement par ZEYNA. Tant que les formalités et conditions de conformité ne sont pas validées, l'application V1.0 ne comporte pas de dépôt ni de stockage de copies de pièces d'identité, titres, mandats ou autres justificatifs sensibles. Le membre ZEYNA habilité consulte les preuves par un processus externe sécurisé ou en présentiel et enregistre dans l'application uniquement le résultat du contrôle, sa date, son auteur, le motif et une référence non sensible si nécessaire. Ce mode opératoire doit lui-même être validé avant mise en production.

Les contrôles automatiques de format, taille, nombre et dimensions de photos peuvent être réalisés par la plateforme. L'appréciation de la conformité des photos, du droit à louer et des situations complexes reste humaine.

### 3.4 Demandes et organisation des visites

- Soumission publique d'une demande de visite sans compte étudiant préalable, avec référence unique.
- Enregistrement des coordonnées nécessaires pour que ZEYNA puisse recontacter le demandeur.
- Confirmation de réception et suivi de la demande.
- Vérification initiale par ZEYNA de la publication et de la disponibilité du logement.
- Transmission de la demande au bailleur par ZEYNA.
- Saisie ou réception des disponibilités du bailleur.
- Proposition d'un créneau au demandeur par ZEYNA.
- Réponse du demandeur : accepter le créneau, demander une autre disponibilité ou annuler sa demande.
- Confirmation du créneau par le bailleur, relayée séparément à l'étudiant et au bailleur par ZEYNA.
- Gestion simple du refus, de l'indisponibilité et des annulations.
- Historique des statuts et traçabilité des échanges et relais effectués par ZEYNA.

L'étudiant et le bailleur ne disposent d'aucun canal de communication directe, conformément à DEC-002.

### 3.5 Espace étudiant minimal

- Inscription et connexion d'un compte étudiant.
- Vérification de l'adresse e-mail selon les décisions DEC-005 à DEC-010.
- Rattachement d'une demande de visite préexistante après preuve du contrôle de la même adresse e-mail.
- Consultation des demandes personnelles, de leur état et des créneaux proposés.
- Réponse à une proposition de créneau et annulation selon les règles du processus de visite.

La création d'un compte n'est jamais exigée pour déposer une demande de visite. Les fonctions de candidature à la location, de profil étudiant avancé et de gestion d'une location ne font pas partie de cet espace en V1.0.

### 3.6 Notifications et administration

- Notifications transactionnelles essentielles par e-mail : vérification d'adresse, accusé de réception, proposition ou confirmation de créneau et information de changement d'état.
- Affichage des informations de suivi dans les espaces authentifiés concernés.
- Back-office ZEYNA simple : listes de travail, filtres essentiels, fiche annonce, fiche demande de visite, actions autorisées et historique.
- Gestion des accès par profils distincts : étudiant, bailleur et équipe ZEYNA.
- Journalisation des opérations sensibles et des décisions de modération.

Les alertes analytiques, tableaux de bord avancés, campagnes et notifications marketing ne sont pas inclus.

## 4. Parcours de validation de la V1.0

La version ne sera considérée comme prête que si les deux parcours complets suivants fonctionnent :

### Parcours A — publier un logement

1. Un candidat bailleur soumet sa demande.
2. ZEYNA examine le dossier et active le compte si le contrôle est satisfaisant.
3. Le bailleur crée et soumet une annonce complète.
4. Les contrôles techniques bloquants sont exécutés et ZEYNA effectue ses contrôles humains.
5. ZEYNA publie l'annonce ou demande une correction motivée.
6. Une annonce publiée apparaît dans le catalogue public ; une annonce non publiée n'y apparaît pas.
7. Une modification importante est versionnée et repasse par le contrôle requis.

### Parcours B — demander et confirmer une visite

1. Un visiteur consulte une annonce publiée.
2. Il envoie une demande de visite et reçoit une référence.
3. ZEYNA vérifie que le logement est encore disponible et prend en charge la demande.
4. ZEYNA transmet la demande au bailleur.
5. Le bailleur communique ses disponibilités à ZEYNA.
6. ZEYNA propose un créneau au demandeur.
7. Le demandeur accepte, demande un autre créneau ou annule.
8. Le bailleur confirme le créneau retenu.
9. ZEYNA transmet la confirmation aux deux parties et conserve la trace des échanges.
10. Si le compte étudiant est créé ultérieurement avec la même adresse, la demande est rattachée après vérification de l'adresse.

## 5. Hors périmètre V1.0 — versions ultérieures

Les éléments ci-dessous ne doivent pas être développés dans le MVP, sauf décision ultérieure explicite.

| Domaine | Fonctionnalités reportées | Cible indicative |
|---|---|---|
| Demande de location | Candidature individuelle, contrôle de recevabilité, décision finale du bailleur et cycle de statut | V1.1 |
| Réservation | Blocage temporaire du logement et prolongation | V1.1 ou ultérieure |
| Justificatifs étudiants | Collecte et vérification documentaire des futurs locataires | V1.1 / V1.2 |
| Colocation | Groupes, participants, compositions, reconfirmations et arbitrages | V1.2 |
| Contrat | Dossier contractuel, génération, versions du projet, signature et archivage | V1.2 |
| Location opérationnelle | Prise d'effet, remise des clés, locataires actifs, occupation, départ et remplacement | V1.3 |
| Finances | Encaissement du loyer, marge, reversement, paiements, reçus et rapprochement | V1.3 |
| Caution | Encaissement, détention, restitution, retenue et litiges | V1.3 |
| Exploitation avancée | Réclamations, incidents, renouvellements, avenants et reporting avancé | V1.3 ou ultérieure |
| Automatisation | Synchronisation de calendriers, messagerie temps réel, WhatsApp/SMS, contrôle automatique auprès de registres et automatisations avancées | Après V1.0 |

Les cibles sont indicatives ; elles ne constituent pas un engagement de calendrier ni une décision de réalisation.

## 6. Décisions et précisions nécessaires avant le développement

Le périmètre général est approuvé par DEC-049. Les points ci-dessous restent à préciser dans les spécifications avant de commencer le module concerné :

### Pour le catalogue et les annonces

- Champs obligatoires de la demande d'activation bailleur et critères d'acceptation.
- Informations exactes obligatoires d'une annonce V1.0 et filtres réellement utiles au lancement.
- Procédure humaine de vérification du droit à proposer le logement, chaîne de conservation hors application et responsable autorisé.
- Règles opérationnelles de disponibilité, retrait et remise en publication.
- Paramètres techniques de stockage et de diffusion des photos.

### Pour les visites

- Champs obligatoires du formulaire, notamment le caractère obligatoire du téléphone.
- Choix de la saisie des préférences de créneaux : au dépôt ou après la réponse du bailleur.
- Délais de réponse et de relance opérationnels de ZEYNA et du bailleur.
- Règles simples d'annulation, de refus, d'absence et d'indisponibilité.
- Événement qui marque la visite comme réalisée ; cette fonctionnalité peut être reportée si le MVP s'arrête à la confirmation du rendez-vous.
- Durées de conservation des demandes, échanges et coordonnées.
- Rôles ZEYNA autorisés à consulter, traiter et clôturer les demandes.

Ces précisions ne justifient pas d'ajouter d'autres domaines à la V1.0. Si une question peut être traitée par une procédure manuelle sans nuire à la sécurité ou à l'expérience essentielle, elle doit être reportée plutôt que transformée en nouveau module.

## 7. Exigences transversales minimales

La V1.0 doit disposer au minimum de :

- authentification sécurisée et contrôle d'accès serveur par rôle ;
- isolation des données : un étudiant ne voit que ses demandes, un bailleur que ses annonces et dossiers autorisés ;
- HTTPS, secrets non versionnés, validation des entrées et protections contre les abus ;
- protection des fichiers et des photos déposés, contrôle des types réels et limites côté serveur ;
- journalisation des actions sensibles sans exposer les mots de passe, codes ou contenus confidentiels ;
- sauvegardes testées et procédure de restauration ;
- gestion des états de chargement, d'erreur, de réussite et d'absence de résultat ;
- tests des règles métier et des principaux parcours de bout en bout ;
- information de confidentialité, finalités, durées et formalités applicables validées avant collecte en production.

Aucune mise en production de traitement de données personnelles ne doit avoir lieu avant la validation des prérequis juridiques et réglementaires effectivement applicables, notamment les formalités CDP, l'hébergement, les éventuels transferts et les durées de conservation.

## 8. Règle de gestion du périmètre

Toute nouvelle fonctionnalité proposée pendant la conception ou le développement devra répondre à trois questions :

1. Est-elle indispensable à la publication d'un logement ou à l'organisation d'une visite ?
2. Est-elle nécessaire à la sécurité, à la conformité ou à la fiabilité de l'un de ces parcours ?
3. Peut-elle être assurée temporairement par une procédure manuelle clairement définie ?

Si les deux premières réponses sont négatives et qu'une procédure manuelle est raisonnable, la fonctionnalité est reportée. Une modification de la V1.0 exige une décision explicite du porteur du projet et la mise à jour de ce document et de DEC-049.

## 9. Conditions de sortie du MVP

La V1.0 peut être livrée lorsque :

- les parcours A et B de la section 4 sont réalisables sans intervention technique ou correction manuelle des données ;
- seules les annonces publiées et disponibles sont visibles dans le catalogue ;
- les contrôles serveur bloquent les annonces incomplètes ou non conformes ;
- les décisions de publication, corrections, refus et retraits sont tracées ;
- toute demande de visite possède une référence et son historique ;
- tous les échanges étudiant–bailleur sont médiatisés par ZEYNA ;
- les propositions et confirmations de créneaux sont traçables et sans ambiguïté ;
- les accès étudiants, bailleurs et équipe ZEYNA sont séparés et testés ;
- les cas d'erreur, d'indisponibilité, d'annulation et de reprise sont testés ;
- les sauvegardes et la restauration ont été vérifiées ;
- les prérequis juridiques, de protection des données et de sécurité nécessaires à la production sont validés.

## 10. Documents de référence

- [Matrice des cas d'utilisation V1.0](./matrice-cas-utilisation-v1.md) — CU-MVP-001, acteurs, cas inclus, relations, scénarios prioritaires et points à arbitrer.
- [Diagrammes UML V1.0](../03-modelisation/uml/README.md) — vue globale et diagrammes ciblés de publication et de visite.
- [Analyse fonctionnelle](./analyse-fonctionnelle.md)
- [Journal des décisions](./decision-log.md) — DEC-049
- [Processus de publication d'une annonce](../02-specifications/processus-publication-annonce.md)
- [Processus de demande et d'organisation d'une visite](../02-specifications/processus-demande-visite.md)
- [Points à arbitrer](../02-specifications/points-a-arbitrer.md)
- [MCD initial](../03-modelisation/mcd-initial.md)
- [MLD initial](../03-modelisation/mld-initial.md)

Le MCD et le MLD actuels représentent une vision métier plus large. Ils ne signifient pas que toutes leurs entités doivent être construites en V1.0. Un sous-ensemble V1.0 sera identifié à partir du périmètre approuvé avant toute conception physique ou implémentation.
