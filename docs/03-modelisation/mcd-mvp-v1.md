# MCD v0.1 — base partielle supersédée du MVP ZEYNA

**Référence :** MCD-MVP-001  
**Version :** 0.1 — supersédée, non validée, ne pas utiliser  
**Date :** 22 décembre 2026  
**Périmètre d'origine :** PER-MVP-001 / DEC-049 ; désormais incomplet au regard de DEC-054  
**Source fonctionnelle :** Figma « Les Logements de ZEYNA », parcours Desktop, complétés par les déclinaisons Tablette et Mobile.

> **AVERTISSEMENT — VERSION SUPERSEDÉE LE 22 DÉCEMBRE 2026 :**
>
> Le modèle conceptuel actif proposé est maintenant [MCD-MVP-002 — MCD complet V1.0](./mcd-mvp-complet-v1.md), accompagné de son [diagramme PlantUML](./uml/08-mcd-mvp-complet-v1.puml). ce MCD v0.1 ne couvre que les annonces et les visites. Depuis DEC-054, le MVP comprend aussi les demandes de location, les contrats, la gestion locative, les paiements, les cautions, les réclamations/incidents et les avis post-visite. Les 13 entités et 16 relations ci-dessous sont donc une base partielle, non validée et insuffisante. Ne pas produire de MLD, de schéma PostgreSQL ou de Prisma à partir de cette version. Le MCD complet sera reconstruit après spécification des nouveaux processus.

> Ce document est une proposition de modèle conceptuel. Il ne doit pas être traité comme un modèle validé ni servir directement à créer les tables PostgreSQL. Il sera corrigé à partir des arbitrages Figma, puis validé avant de produire le MLD.

## 1. Objectif

Cette version historique tentait de construire un premier modèle pour les parcours du cadrage initial de DEC-049. Elle ne représente pas l'ensemble du MVP actuel :

1. inscription et connexion des étudiants ;
2. demande d'activation d'un bailleur ;
3. dépôt, contrôle, correction et publication d'une annonce ;
4. consultation publique des annonces ;
5. demande et organisation d'une visite ;
6. rattachement sécurisé d'une demande à un compte étudiant ;
7. notifications e-mail et suivi minimal par ZEYNA ;
8. envoi d'un message depuis la page publique Contact.

Le modèle ne couvre que les domaines d'annonce et de visite. Les processus de location, contrat, gestion locative, paiement, caution, réclamation et avis post-visite sont absents. Il est conservé uniquement pour l'historique de conception.

## 2. Écrans Figma utilisés

| Écran | Données principales relevées |
|---|---|
| PUB-02 — Catalogue | recherche, zone/quartier, type de logement, budget, disponibilité |
| PUB-03 — Détail logement | titre, localisation, photos, description, caractéristiques, disponibilité, caution, charges, durée minimale, formulaire nom/téléphone/message |
| AUTH-01 / AUTH-02 | connexion ; inscription avec prénom, nom, e-mail, téléphone et mot de passe |
| AUTH-02 — Rattachement | rattachement d'une demande antérieure après vérification de l'adresse e-mail |
| LOC-00 à LOC-02 | référence de demande, logement concerné, message, statut, créneaux et réponse du demandeur |
| PRO-01 / PRO-02 | demande bailleur : identité, téléphone, e-mail facultatif, qualité, nombre de logements, quartier principal, message ; activation par identifiant et mot de passe |
| BAI-01 à BAI-05 | annonces du bailleur, statuts, dépôt en quatre étapes, photos, corrections et réponses aux demandes de visite |
| ADM-02 à ADM-06 | vérification d'annonce, décision bailleur, listes et traitement des demandes de visite |
| ADM-07 — Journal d'envoi | état et trace des notifications e-mail |
| PUB-05 — Contact | nom, téléphone, e-mail facultatif, profil, message et confirmation d'envoi |

Les pages et vues relatives à la demande de location, au contrat, à la location en cours, aux paiements, aux cautions opérationnelles et aux réclamations ont été observées dans le fichier Figma, mais sont hors du MVP selon DEC-049.

## 3. Entités proposées

Le modèle de travail comporte **13 entités**. Les attributs sont conceptuels : les types SQL, longueurs, index et contraintes physiques seront définis au MLD/MPD.

### 3.1 COMPTE

Représente un utilisateur authentifié de la plateforme.

Attributs proposés :
- identifiant du compte ;
- prénom et nom ;
- adresse e-mail ;
- numéro de téléphone ;
- identifiant de connexion si différent de l'e-mail ;
- mot de passe stocké sous forme de hash ;
- profil principal : étudiant, bailleur ou membre ZEYNA ;
- statut du compte : à activer, actif ou suspendu ;
- date de création et date de vérification de l'e-mail.

Un compte ne peut pas cumuler les profils opérationnels étudiant et bailleur (DEC-001). Les permissions détaillées de l'équipe ZEYNA restent minimales pour la V1.0.

### 3.2 DEMANDE_BAILLEUR

Représente le formulaire PRO-01, soumis avant qu'un espace bailleur soit activé.

Attributs proposés :
- identifiant ;
- prénom, nom et téléphone ;
- e-mail de contact facultatif, comme affiché dans Figma ;
- qualité déclarée : propriétaire ou mandataire ;
- tranche du nombre de logements à proposer ;
- quartier principal ;
- message facultatif ;
- consentement à être recontacté ;
- statut de la demande ;
- dates de soumission et de décision ;
- motif communicable et note interne ;
- référence du compte créé après acceptation, lorsqu'il existe.

La demande et le compte actif restent deux objets distincts. Le refus, la suspension, une nouvelle demande ou le réexamen ne doivent pas être confondus.

### 3.3 BATIMENT

Représente le support physique auquel une ou plusieurs unités locatives peuvent être rattachées, conformément à DEC-037.

Attributs proposés :
- identifiant du bâtiment ;
- quartier ;
- adresse de référence.

Aucune entité ENSEMBLE_IMMOBILIER n'est incluse dans cette première proposition : Figma ne présente pas de saisie ou de gestion de regroupement de bâtiments. Son éventuelle nécessité sera réévaluée uniquement si un écran du MVP l'exige.

### 3.4 LOGEMENT

Représente l'unité locative précise proposée à la visite. Chaque logement appartient à un bâtiment ; un bâtiment peut contenir plusieurs logements (DEC-037).

Attributs proposés :
- identifiant du logement ;
- bâtiment de rattachement ;
- référence interne de l'unité, uniquement si elle est nécessaire pour distinguer plusieurs unités d'un même bâtiment.

Les caractéristiques qui apparaissent dans l'annonce et qui peuvent changer sont conservées dans la version d'annonce, pas dupliquées dans le logement.

### 3.5 ANNONCE

Représente le processus de publication d'une offre par un bailleur.

Attributs proposés :
- identifiant de l'annonce ;
- logement concerné ;
- compte bailleur propriétaire de l'annonce dans la plateforme ;
- statut courant ;
- date de création ;
- référence à la version publiée, s'il en existe une ;
- référence à la version candidate, lorsqu'une modification est en cours.

Un logement peut avoir plusieurs annonces successives, mais une seule annonce publiée au maximum à un instant donné (DEC-036). Une correction ou une modification versionnée ne crée pas une nouvelle annonce (DEC-015 et DEC-016).

### 3.6 VERSION_ANNONCE

Conserve une photographie immuable des informations soumises, vérifiées et publiées.

Attributs directement visibles dans le formulaire BAI-04 :
- identifiant de version et numéro de version ;
- titre de l'annonce ;
- type de logement ;
- caractère meublé ;
- surface ;
- nombre de pièces ;
- description ;
- quartier et adresse précise ;
- distance à l'UGB ;
- loyer mensuel demandé par le bailleur ;
- caution déclarée ;
- disponibilité à partir du ;
- statut de traitement ;
- dates de création et de soumission.

La marge éventuelle et le prix affiché sont établis par ZEYNA pendant la modération de l'annonce (PER-MVP-001). Ils sont à distinguer du loyer demandé par le bailleur. Aucun paiement n'est enregistré dans cette entité.

Les champs « charges » et « durée minimale » apparaissent sur PUB-03, mais ne sont pas présents dans les quatre étapes BAI-04 relevées. Ils ne sont donc pas ajoutés comme champs obligatoires à ce stade.

### 3.7 PHOTO_ANNONCE

Représente une photo attachée à une version précise d'une annonce.

Attributs proposés :
- identifiant de photo ;
- version d'annonce concernée ;
- clé de stockage du fichier ;
- format, poids et dimensions ;
- ordre d'affichage ;
- indicateur de photo principale.

La photo principale correspond au premier élément de la galerie. Les règles de qualité et de traitement suivent DEC-013.

### 3.8 DEMANDE_VISITE

Représente une demande émise depuis PUB-03, sans compte étudiant préalable.

Attributs proposés :
- identifiant interne et référence publique unique ;
- version publiée de l'annonce concernée ;
- nom et téléphone du demandeur ;
- adresse e-mail du demandeur ;
- message facultatif ;
- compte étudiant associé, facultatif tant que le rattachement sécurisé n'a pas eu lieu ;
- statut ;
- dates de soumission et de mise à jour.

L'e-mail est conservé comme donnée obligatoire du point de vue métier en application de DEC-005, même si le champ n'est pas visible dans le formulaire PUB-03 relevé. Cette différence est inscrite dans les points à arbitrer.

### 3.9 CRENEAU_VISITE

Représente chaque créneau proposé, retenu ou refusé au cours de l'organisation d'une visite.

Attributs proposés :
- identifiant du créneau ;
- demande de visite concernée ;
- date et heure de début ;
- date et heure de fin ;
- origine de la proposition ;
- statut du créneau ;
- dates de sélection et de confirmation, lorsqu'elles existent.

Une demande peut comporter plusieurs créneaux. Le créneau retenu doit être identifiable sans écraser les propositions précédentes. Les transitions exactes entre bailleur, ZEYNA et étudiant restent à confirmer à partir du parcours Figma.

### 3.10 CODE_VERIFICATION_EMAIL

Représente un code de vérification utilisé notamment pour rattacher une demande de visite à un compte étudiant.

Attributs proposés :
- identifiant ;
- compte concerné ;
- adresse e-mail ciblée ;
- hash du code, jamais le code en clair ;
- date d'émission et date d'expiration ;
- nombre de tentatives ;
- date d'invalidation et date de validation ;
- empreinte technique pseudonymisée nécessaire aux limites anti-abus.

La durée, les tentatives, les limites de renvoi et les contrôles de sécurité suivent DEC-005 à DEC-010. Les traces doivent respecter les exigences de confidentialité.

### 3.11 EVENEMENT_METIER

Conserve l'historique minimal des opérations qui alimentent les panneaux de suivi Figma et permettent à ZEYNA de justifier les actions.

Types d'objets suivis :
- demande de bailleur ;
- annonce ;
- demande de visite.

Attributs proposés :
- identifiant de l'événement ;
- objet métier concerné ;
- type d'action ;
- statut avant et après, si applicable ;
- auteur, lorsqu'une personne est à l'origine de l'action ;
- date et heure ;
- motif interne ;
- message communicable, lorsqu'une information doit être transmise à un utilisateur.

Une seule cible métier doit être associée à un événement. Le choix du mécanisme relationnel précis sera confirmé au MLD.

### 3.12 NOTIFICATION_EMAIL

Conserve le suivi des e-mails transactionnels essentiels et du journal d'envoi ADM-07.

Attributs proposés :
- identifiant ;
- événement déclencheur, lorsqu'il existe ;
- compte destinataire, lorsqu'il existe ;
- adresse e-mail destinataire ;
- type de notification ;
- statut d'envoi ;
- dates de création et d'envoi ;
- motif d'échec, si nécessaire.

La V1.0 conserve un journal d'envoi minimal. Elle ne nécessite pas un centre avancé d'édition des modèles de notification ni une gestion multi-canal.

### 3.13 MESSAGE_CONTACT

Représente le formulaire public PUB-05.

Attributs proposés :
- identifiant ;
- nom ;
- téléphone ;
- e-mail facultatif ;
- profil déclaré : étudiant, bailleur ou autre ;
- contenu du message ;
- date de soumission ;
- résultat de transmission à ZEYNA.

Aucun module de gestion de réclamations ou de support avancé n'est associé à cette entité.

## 4. Relations et cardinalités proposées

| Relation | Cardinalité proposée | Justification |
|---|---|---|
| Bâtiment — Logement | 1 bâtiment contient 1 à N logements ; un logement appartient à 1 bâtiment | DEC-037 |
| Logement — Annonce | 1 logement possède 0 à N annonces successives ; une annonce concerne 1 logement | DEC-036 |
| Compte bailleur — Annonce | 1 compte bailleur peut déposer 0 à N annonces ; une annonce est déposée par 1 compte bailleur | Écrans BAI-01 / BAI-04 |
| Annonce — Version annonce | 1 annonce possède 1 à N versions ; une version appartient à 1 annonce | DEC-015 / DEC-016 |
| Version annonce — Photo | 1 version possède 0 à N photos ; une photo appartient à 1 version | BAI-04 / DEC-013 |
| Version publiée — Demande de visite | 1 version publiée peut être associée à 0 à N demandes ; une demande vise 1 version publiée | PUB-03 / LOC-00 |
| Compte étudiant — Demande de visite | 1 compte peut suivre 0 à N demandes ; une demande est liée à 0 ou 1 compte | DEC-004 / DEC-005 |
| Demande de visite — Créneau | 1 demande possède 0 à N créneaux ; un créneau appartient à 1 demande | LOC-02 / BAI-03 |
| Demande bailleur — Compte bailleur | une demande acceptée peut conduire à 0 ou 1 compte ; un compte bailleur provient d'une demande acceptée | PRO-01 / PRO-02 |
| Compte — Code de vérification | 1 compte peut recevoir 0 à N codes ; un code vise 1 compte | DEC-005 à DEC-010 |
| Objet suivi — Événement métier | 1 demande bailleur, annonce ou demande de visite possède 0 à N événements | Panneaux Historique Figma |
| Événement — Notification | 1 événement peut déclencher 0 à N notifications ; une notification se rapporte à 0 ou 1 événement | ADM-07 |
| Formulaire Contact — Message | chaque soumission crée 1 message de contact | PUB-05 |

## 5. Règles d'intégrité à préserver

- Le rôle principal d'un compte est unique ; un même compte ne peut pas être à la fois étudiant et bailleur (DEC-001).
- Une demande de visite peut exister sans compte ; le compte est rattaché après preuve de contrôle de l'adresse e-mail (DEC-004 et DEC-005).
- Une seule annonce au maximum peut être publiée par logement à un instant donné (DEC-036).
- Les versions d'annonce sont conservées ; une version déjà soumise/publiée ne doit pas être écrasée (DEC-015 et DEC-016).
- Une demande de visite pointe vers une version effectivement publiée à sa création.
- Les créneaux et les décisions qui les concernent restent historisés.
- Le refus d'une demande de visite est contrôlé et communiqué par ZEYNA conformément à DEC-053.
- Le journal d'envoi n'est pas un module de messagerie directe entre étudiant et bailleur.
- Les opérations non incluses dans le MVP ne doivent pas réintroduire de tables dans le modèle V1.0.

## 6. Objets volontairement absents

Le présent MCD ne contient pas d'entités pour :
- demande de location ou réservation ;
- candidat locataire et dossier de justificatifs locatifs ;
- contrat, signataire ou signature ;
- location en cours, échéance ou remise de clés ;
- paiement, encaissement, reversement ou mouvement de caution ;
- groupe de colocation ou arbitrage de colocation ;
- réclamation, incident ou avis post-visite ;
- ensemble immobilier, tant qu'aucun écran V1.0 ne permet de le renseigner ou de l'exploiter.

Ces objets ne seront pas ajoutés pour anticiper une version ultérieure.

## 7. Écarts Figma à résoudre avant le MLD

| Référence | Écran concerné | Observation | Effet sur le modèle |
|---|---|---|---|
| DATA-OPEN-01 | PUB-03 / AUTH-02 | DEC-005 exige l'e-mail pour rattacher une demande, mais le formulaire PUB-03 relevé affiche nom, téléphone et message sans champ e-mail. | Champ requis à ajouter dans Figma ou règle à revoir avant de rendre la donnée obligatoire dans l'API. |
| DATA-OPEN-02 | PRO-01 / PRO-02 | L'e-mail de la demande bailleur est facultatif ; l'activation demande un « identifiant » sans préciser s'il s'agit de l'e-mail, du téléphone ou d'un nom d'utilisateur. | Déterminer la clé de connexion et le moyen d'activer le compte avant de fixer l'unicité. |
| DATA-OPEN-03 | PUB-03 / BAI-04 | La fiche publique affiche les charges et la durée minimale, mais les quatre étapes de dépôt BAI-04 relevées ne montrent pas de champs correspondants. | Ne pas ajouter ces attributs comme champs obligatoires tant que les écrans de saisie ne sont pas alignés. |
| DATA-OPEN-04 | BAI-04 | DEC-037 distingue le bâtiment de l'unité locative, mais le formulaire ne montre pas de champ explicite de référence d'unité. | Confirmer comment identifier deux logements distincts d'un même bâtiment. |
| DATA-OPEN-05 | BAI-03 / LOC-02 / ADM-06 | Les écrans présentent plusieurs créneaux et des actions successives côté bailleur, ZEYNA et étudiant. | Confirmer l'ordre exact de proposition, sélection et confirmation avant de fixer les statuts de CRENEAU_VISITE. |
| DATA-OPEN-06 | PRO-01 / ADM-04 | DEC-051 autorise une nouvelle demande après refus. | Déterminer comment rapprocher plusieurs demandes d'un même candidat sans exiger un compte bailleur avant acceptation ; ne pas créer d'entité supplémentaire avant d'avoir vérifié la solution la plus simple. |

Ces points sont ajoutés au registre [points-a-arbitrer.md](../02-specifications/points-a-arbitrer.md). Ils sont les seules divergences Figma–données relevées qui empêchent de finaliser certains attributs ou transitions.

## 8. Étape suivante

Après validation du périmètre des entités et résolution des points DATA-OPEN-01 à DATA-OPEN-05 :
1. corriger ce MCD ;
2. produire le MLD V1.0 uniquement à partir de ce MCD ;
3. vérifier les clés, cardinalités, contraintes d'unicité et règles de suppression ;
4. traduire ensuite le MLD en modèle PostgreSQL et en contrats OpenAPI.

Aucun MPD, schéma Prisma ou script SQL ne doit être généré avant validation du MCD et du MLD.
