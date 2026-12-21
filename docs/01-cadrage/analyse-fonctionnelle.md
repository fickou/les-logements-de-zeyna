# Les Logements de ZEYNA — Analyse fonctionnelle initiale

**Version :** 3.7 — périmètre MVP V1.0 approuvé après DEC-049
**Date :** 21 décembre 2026
**Source principale :** fichier Figma « Les Logements de Zeyna », pages Documentation & Références, Desktop, Tablette, Mobile et Design System.
**Statut :** analyse initiale à relire et valider avant modélisation définitive. Les décisions sur la non-cumulabilité des profils étudiant et bailleur, l’intermédiation relationnelle obligatoire par ZEYNA, le circuit de paiement des loyers/cautions, la demande de visite sans compte préalable, la séparation entre demande de visite et demande de location, l'obligation d'un compte étudiant authentifié, l'absence d'obligation de visite préalable, la structure du formulaire de demande de location et les principes de collecte progressive des justificatifs, la répartition entre contrôle de recevabilité par ZEYNA et décision finale du bailleur, les règles de demandes simultanées et de prévention des doublons, ainsi que le cycle de vie général des demandes de location, les délais cibles, les relances, les règles métier de notification, les principes de passage de la demande acceptée vers le processus contractuel, l'encadrement de la réservation temporaire et l'organisation générale du processus de préparation et de signature du contrat ainsi que la trame fonctionnelle et la gouvernance du modèle contractuel, les catégories de justificatifs nécessaires et conditionnels pour l'étudiant, le bailleur et le logement, les règles de collecte proportionnée et les principes de contrôle des justificatifs avec examen humain et statuts documentaires, les formats et limites de transmission, les seuils indicatifs de fraîcheur, les voies de vérification externe, les principes de conservation différenciée et les prérequis de conformité CDP sont décidés sous réserve de validation avant mise en production. Une structure initiale de modèle métier répartie en six domaines est validée comme base de travail par DEC-035. DEC-036 précise qu'un logement peut avoir plusieurs annonces successives, avec une seule annonce publiée au maximum à un instant donné. DEC-037 distingue le bâtiment physique de l'unité locative : un bâtiment peut regrouper plusieurs logements, chacun rattaché à un seul bâtiment ; DEC-038 valide le regroupement facultatif des bâtiments dans un ensemble immobilier. DEC-047 fixe les délais, canaux, contenus et traces des notifications d'arbitrage de colocation ; DEC-048 définit le droit de contestation, les délais et l'autorité du réexamen, ses effets sur le transfert et les issues possibles.

---

## 1. Objet du produit

Les Logements de ZEYNA est une plateforme de mise en relation et de suivi opérationnel autour de la recherche et de la gestion de logements à Saint-Louis et dans les environs de l’Université Gaston Berger (UGB).

La plateforme organise la relation entre :

- les personnes qui recherchent un logement, principalement les étudiants ;
- les propriétaires ou mandataires qui proposent des logements ;
- l'équipe ZEYNA, qui vérifie les bailleurs et les annonces, coordonne les demandes de visite, relaie obligatoirement les échanges entre étudiants et bailleurs et suit les locations.

**Principe structurant validé : ZEYNA est l'intermédiaire obligatoire.** Le circuit est `Étudiant → ZEYNA → Bailleur`, puis `Bailleur → ZEYNA → Étudiant`. Les étudiants et les bailleurs ne communiquent pas directement dans le cadre du service. Cette règle s'applique aux demandes, réponses, propositions de créneaux, confirmations, annulations et informations liées à une location. Le mode opératoire et les canaux utilisés par l'équipe ZEYNA restent à spécifier.

Le circuit financier est distinct de la médiation relationnelle : le loyer passe par ZEYNA lorsque celle-ci applique une marge ; sans marge, l'étudiant paie directement le bailleur. En revanche, les paiements et mouvements de caution passent toujours par ZEYNA, quelle que soit la situation du loyer (`DEC-003`).

Le produit dépasse donc le simple catalogue d'annonces. La maquette prévoit aussi des espaces authentifiés, une coordination des visites, un back-office, un suivi des locations, des paiements, des cautions et des réclamations.

## 2. Périmètre observé dans Figma

### 2.1 Pages Figma examinées

- `00 — Documentation & Références`
- `01 — Desktop`
- `02 — Tablette`
- `03 — Mobile`
- `04 — Design System`
- `06 — Charte graphique`

### 2.2 Inventaire des plans de travail de premier niveau

Les nombres ci-dessous comptent les frames de premier niveau par domaine. Ils incluent les variantes d'état (erreur, vide, confirmation, etc.) et les déclinaisons par appareil ; ils ne représentent donc pas le nombre de fonctionnalités métier uniques.

| Domaine | Desktop | Tablette | Mobile |
|---|---:|---:|---:|
| Site public | 7 | 7 | 8 |
| Authentification | 5 | 5 | 5 |
| Étudiant — visites et compte | 13 | 13 | 14 |
| Devenir bailleur | 4 | 4 | 4 |
| Espace bailleur | 15 | 15 | 16 |
| Back-office ZEYNA | 39 | 18 | 18 |
| **Total** | **83** | **62** | **65** |

Soit **210 frames de premier niveau** réparties sur les trois formats. Le back-office est sensiblement moins couvert sur tablette et mobile que sur Desktop : les modules Notifications, certaines vues de gestion des locations et la clôture/restitution de caution n'ont pas de déclinaison équivalente visible dans ces pages.

Les six grandes sections fonctionnelles inspectées sur la page Desktop contiennent environ **775 occurrences d'interactions de prototype**. Ce total inclut les navigations récurrentes dans les en-têtes et pieds de page ; il ne doit pas être interprété comme 775 exigences fonctionnelles distinctes ni comme un décompte consolidé de toutes les déclinaisons tablette et mobile.

### 2.3 Domaines fonctionnels

1. Site public : accueil, catalogue, détail d'un logement, à propos, contact et états du formulaire.
2. Authentification : connexion, inscription, erreurs de connexion/inscription et rattachement d'une demande à l'inscription.
3. Étudiant : confirmation de demande de visite, liste des demandes, détails et évolution d'une demande, profil.
4. Devenir bailleur : dépôt d'une demande, confirmation/erreur, activation du compte.
5. Espace bailleur : logements, demandes reçues, réponse/déclin d'une demande, dépôt d'annonce en quatre étapes, profil.
6. Back-office ZEYNA : tableau de bord, logements et modération, comptes bailleurs, visites, notifications, locations, réclamations/incidents, paiements et cautions.

## 3. Acteurs et profils

La documentation Figma identifie explicitement les profils suivants :

| Acteur | Description | Accès / capacités observés |
|---|---|---|
| Visiteur | Personne non authentifiée | Consulter les pages publiques, rechercher et consulter des logements, contacter ZEYNA, déposer une demande de visite depuis une fiche. |
| Étudiant | Utilisateur inscrit qui recherche un logement | Créer ses demandes auprès de ZEYNA, recevoir les réponses et propositions relayées par ZEYNA, répondre à ZEYNA, suivre ses dossiers, gérer son profil et donner un avis après visite. |
| Candidat bailleur | Propriétaire ou mandataire ayant soumis une demande | Déposer une demande d'accès ; attendre l'étude et la validation par ZEYNA. |
| Bailleur validé | Propriétaire/mandataire dont l'espace est activé | Créer et gérer ses annonces, recevoir de ZEYNA les demandes qui le concernent, communiquer ses réponses et disponibilités à ZEYNA et modifier son profil. |
| Administrateur / équipe ZEYNA | Équipe opérationnelle | Vérifier les annonces et bailleurs, recevoir et relayer les demandes et réponses, coordonner les visites, gérer les notifications, locations, réclamations, paiements et cautions. |

**Décision validée par le porteur du projet :** une même personne ne peut pas cumuler les profils opérationnels étudiant et bailleur. Le modèle devra donc empêcher l’activation simultanée de ces deux profils sur un même compte. La manière exacte de représenter cette exclusivité (type de compte, rôle principal ou profil métier) sera définie pendant la modélisation. Cette décision ne tranche pas encore le cumul éventuel avec des rôles internes à l’équipe ZEYNA.

**Autre point non spécifié :** les permissions fines entre administrateur, gestionnaire, opérateur financier et autres membres de l'équipe ZEYNA ne sont pas encore décrites. Un rôle administrateur unique est visible dans le prototype, mais un RBAC plus fin devra être étudié.

## 4. Fonctionnalités par domaine

### 4.1 Site public

- Présenter ZEYNA et son service autour de l'UGB et de Saint-Louis.
- Afficher une sélection de logements sur la page d'accueil.
- Rechercher dans le catalogue.
- Filtrer par zone/quartier, type de logement, budget et disponibilité.
- Trier les résultats (la maquette montre un tri par pertinence).
- Consulter une fiche logement : galerie, loyer, description, caractéristiques, disponibilité, caution, charges, durée minimale, localisation et éléments de proximité.
- Envoyer une demande depuis la fiche : nom, téléphone et message.
- Consulter les pages À propos et Contact.
- Soumettre le formulaire de contact avec choix du profil (étudiant, bailleur, autre), coordonnées et message.
- Visualiser les états succès et erreur du formulaire de contact.

### 4.2 Authentification

- Connecter un utilisateur à partir d'un identifiant et d'un mot de passe.
- Créer un compte étudiant avec prénom, nom, adresse e-mail, téléphone, mot de passe et confirmation.
- Recueillir l'acceptation des conditions d'utilisation et de la politique de confidentialité.
- Permettre à un visiteur non connecté de soumettre une demande de visite sans créer préalablement un compte étudiant, avec une adresse e-mail obligatoire.
- Fournir une référence de suivi après l'enregistrement de la demande.
Les règles de renvoi sont définies par DEC-008 ; le CAPTCHA initial suit DEC-009 ; les suspensions renforcées et la conservation des journaux suivent DEC-010 (DEC-004 à DEC-010).
- Afficher les erreurs de saisie/connexion.

La documentation indique que l'inscription publique crée un compte étudiant. Une demande de visite peut toutefois être créée avant l'inscription par un visiteur non connecté ; si le visiteur crée ensuite un compte avec la même adresse e-mail et valide le code envoyé à cette adresse, la demande est automatiquement rattachée conformément à DEC-004 et DEC-005. Ce mécanisme vérifie le contrôle de l'adresse e-mail, et non l'identité civile. L'activation d'un espace bailleur suit un circuit distinct après validation de sa demande.

### 4.3 Espace étudiant et visites

- Confirmer qu'une demande de visite a été envoyée et présenter sa référence.
- Afficher les demandes de l'étudiant, avec filtres par statut et état vide.
- Consulter le détail d'une demande, le logement concerné, les messages relayés par ZEYNA et le suivi des étapes.
- Recevoir de ZEYNA les créneaux communiqués par le bailleur.
- Envoyer à ZEYNA le choix d'un créneau ou une demande d'un autre moment ; ZEYNA transmet cette réponse au bailleur.
- Afficher les états : créneau proposé, confirmé, autre moment demandé, toujours en attente, annulée, logement indisponible, visite effectuée et avis envoyé.
- Permettre de donner un avis après la visite (intéressé / pas intéressé et commentaire dans la maquette).
- Gérer les informations de profil.

Le libellé « Poursuivre ma démarche » est signalé comme inactif / non défini dans la documentation Figma. Son objectif doit être clarifié.

### 4.4 Devenir bailleur et activation

- Envoyer une demande sans disposer au préalable d'un espace bailleur actif.
- Renseigner prénom, nom, téléphone/WhatsApp, e-mail facultatif, qualité (propriétaire ou mandataire), nombre de logements, quartier principal et message facultatif.
- Accepter les conditions prévues dans le formulaire.
- Afficher un accusé de réception et les prochaines étapes.
- Après validation de ZEYNA, activer l'accès à l'espace bailleur avec identifiant et mot de passe.

La maquette ne fournit pas encore tous les états finaux : l'écran après refus d'une demande bailleur et l'écran après suspension d'un compte actif ne sont pas présents. Les effets métier de la suspension sont toutefois fixés par DEC-050 : accès et nouvelles opérations bloqués, sans retrait automatique global des annonces ; ZEYNA les examine individuellement selon DEC-016.

### 4.5 Espace bailleur

- Consulter les annonces et les filtrer par statut : toutes, publiées, en vérification, à corriger, brouillons.
- Créer une annonce en quatre étapes, selon le processus détaillé dans [Processus métier — Dépôt, vérification et publication d'une annonce](../02-specifications/processus-publication-annonce.md) :
  1. **Le logement :** titre, type (chambre, studio, appartement), meublé ou non, surface, nombre de pièces, description.
  2. **Localisation et loyer :** quartier, adresse précise, distance à l'UGB, loyer mensuel, caution et date de disponibilité.
  3. **Photos :** ajouter et consulter les photos.
  4. **Récapitulatif :** vérifier les informations, accepter les conditions et soumettre.
- Afficher la confirmation de dépôt et les prochaines étapes de vérification.
- Enregistrer un brouillon à chaque étape ; soumettre l'annonce à ZEYNA uniquement après le récapitulatif et la confirmation d'exactitude des informations.
- Consulter les statuts « Publiée », « En vérification », « À corriger » et « Brouillon » ; les détails du refus, des modifications et des nouvelles soumissions restent à arbitrer.
- Consulter les demandes transmises par ZEYNA avec filtres par statut.
- Étudier le détail d'une demande relayée par ZEYNA et communiquer ses disponibilités à ZEYNA.
- Envoyer sa réponse à ZEYNA, qui la transmet à l'étudiant ; aucun canal direct avec l'étudiant n'est ouvert.
- Traiter les relances et demandes de précision envoyées par ZEYNA.
- Gérer les informations du profil et les préférences de notification.

### 4.6 Back-office ZEYNA

- Tableau de bord : volumes à traiter, priorités du jour, visites planifiées et points d'attention.
- Gestion des logements : liste, recherche, filtres, détail, vérification, contrôle des photos et des informations, vérification de l'adresse, contrôle du prix du bailleur, définition de la marge, demande de correction, refus motivé et confirmation de publication. Voir [Processus métier — Dépôt, vérification et publication d'une annonce](../02-specifications/processus-publication-annonce.md).
- Vérification d'annonce : contrôler photos, complétude, adresse, prix du bailleur et marge ; la maquette mentionne notamment un contrôle d'au moins trois photos.
- Gestion des comptes bailleurs : liste, étude, validation, refus, fiche active et suspension.
- Gestion des demandes de visite : réception des demandes étudiantes, liste, filtres, détails, transmission au bailleur, réception de sa réponse, relais vers l'étudiant, proposition de créneaux, confirmation d'envoi et relance du bailleur.
- Médiation des échanges : centralisation des échanges entre étudiant et bailleur, suivi des relais et conservation d'un historique consultable par les personnes ZEYNA autorisées.
- Notifications : modèles, journal d'envoi et modification d'un modèle.
- Locations : liste, validation d'une demande, confirmation d'entrée, fiche de location et fin de location/restitution de caution.
- Réclamations/incidents : liste, états vide/chargement/erreur, création et traitement d'un ticket.
- Paiements et cautions : liste des mouvements, filtres, enregistrement d'un paiement et suivi des montants à encaisser, à reverser, détenus ou à restituer.

La documentation précise que les réclamations sont des tickets simples liés à une visite ou à une location, et que les paiements correspondent au suivi et à l'enregistrement des reçus. Cela devra être confirmé dans les règles détaillées.

## 5. Parcours utilisateurs principaux

### 5.1 Rechercher un logement et demander une visite

`PUB-01 Accueil → PUB-02 Catalogue → PUB-03 Détail logement → LOC-00 Demande envoyée`

La demande est d'abord créée sans compte ; après inscription de l'étudiant avec la même adresse e-mail et validation du code envoyé à cette adresse, elle est automatiquement rattachée à son compte conformément à DEC-004 et DEC-005. Le parcours est :

`LOC-00 → AUTH-02 Inscription → LOC-01 Mes demandes`

Suivi :

`LOC-01 Mes demandes → LOC-02 Détail demande`

### 5.2 Devenir bailleur

`PRO-01 Demande bailleur → ADM-04 Étude/validation du compte → PRO-02 Activation → BAI-01 Mes logements`

### 5.3 Publier un logement

`BAI-01 Mes logements → BAI-04 Dépôt d'annonce (4 étapes) → ADM-02 Vérification → Publication / correction / refus`

### 5.4 Répondre à une demande de visite

`Étudiant → ZEYNA (réception de la demande) → Bailleur (demande relayée) → ZEYNA (réponse reçue) → Étudiant (réponse relayée)`

Le bailleur ne reçoit pas la demande directement de l'étudiant et ne lui répond pas directement. L'équipe ZEYNA assure le relais dans les deux sens. Le fonctionnement détaillé (traitement humain, automatisation ou combinaison des deux) sera précisé dans les spécifications et diagrammes de séquence.

### 5.5 Piloter les opérations

`ADM-00 Tableau de bord → ADM-01 Logements / ADM-03 Comptes bailleurs / ADM-05 Demandes de visite`

Les modules de location, réclamation et paiement existent dans la maquette, mais leurs liens de navigation et leurs transitions ne sont pas complètement définis.

## 6. Règles métier déjà documentées

Les règles ci-dessous sont reprises de la documentation Figma. Elles ne sont pas encore traduites en spécifications techniques complètes.

### 6.1 Comptes et rôles

- L'inscription publique crée un compte étudiant.
- Un bailleur soumet d'abord une demande ; son espace n'est activé qu'après validation.
- Un administrateur / membre de l'équipe ZEYNA intervient dans les opérations de validation et de coordination.
- Pour rattacher une demande de visite créée sans compte, le demandeur valide un code envoyé à l'adresse e-mail utilisée lors de la demande ; ce contrôle vérifie la possession de l'adresse, pas l'identité civile (DEC-005).

### 6.2 Intermédiation obligatoire des échanges

- Tout échange entre un étudiant et un bailleur passe par ZEYNA.
- L'étudiant adresse ses demandes, réponses et informations à ZEYNA ; ZEYNA les transmet au bailleur concerné.
- Le bailleur adresse ses réponses, disponibilités et informations à ZEYNA ; ZEYNA les transmet à l'étudiant concerné.
- Aucun échange direct entre les deux parties n'est prévu dans le service, que ce soit par une messagerie de la plateforme ou par la communication de leurs coordonnées personnelles.
- ZEYNA doit pouvoir suivre l'état de chaque transmission et consulter l'historique des échanges selon ses autorisations.
- Cette règle s'applique notamment aux demandes de visite, aux propositions de créneaux, aux confirmations, aux annulations et au suivi d'une location.
- Le circuit des paiements est défini séparément dans `DEC-003` : la médiation relationnelle obligatoire ne signifie pas que tous les loyers sont encaissés par ZEYNA.

Les règles de divulgation éventuelle de coordonnées, les canaux de transmission et le partage entre relais humains et automatisation restent à définir.

### 6.3 Prix, marge et encaissement

- Prix affiché = prix demandé par le bailleur + marge ZEYNA.
- La marge est un montant fixé par ZEYNA, et non un pourcentage obligatoire ; le pourcentage est indicatif.
- Une marge peut être fixée sur le loyer et, si nécessaire, sur la caution ; le mode de calcul et de ventilation d'une éventuelle marge sur la caution reste à préciser.
- Si ZEYNA applique une marge sur le loyer, l'étudiant paie ZEYNA ; ZEYNA reverse ensuite au bailleur la somme qui lui revient.
- Si ZEYNA n'applique aucune marge sur le loyer, l'étudiant paie directement le bailleur ; ZEYNA n'encaisse pas ce loyer.
- **Dans tous les cas, la caution passe par ZEYNA** : ZEYNA l'encaisse et la gère dans le cycle de location, indépendamment de l'existence d'une marge sur le loyer.
- À l'entrée dans les lieux, le reversement de la caution au bailleur suit le processus géré par ZEYNA ; à la sortie, la restitution à l'étudiant et les éventuelles retenues sont également traitées par ZEYNA. Les modalités précises restent à spécifier.
- Le paiement direct du loyer au bailleur en l'absence de marge ne modifie pas la règle relationnelle : les communications entre étudiant et bailleur passent toujours par ZEYNA.
- Lorsque le loyer est encaissé par ZEYNA, le reversement au bailleur est prévu dès réception.
- Les moyens de paiement mentionnés sont mobile money et espèces.
- Un contrat de location est généré par la plateforme.
- Le cadre juridique de ce mécanisme reste explicitement à confirmer.

**Conséquence de conception :** aucune opération financière réelle ne doit être activée avant validation des règles contractuelles, fiscales, comptables et juridiques applicables. Le système devra distinguer l'argent dû, encaissé, détenu, reversé et restitué, avec un historique traçable.

### 6.4 Locations et réclamations

- Les locations sont destinées à être gérées dans la plateforme.
- Les paiements sont destinés au suivi et à l'enregistrement des reçus.
- Les réclamations sont des tickets simples rattachés à une visite ou à une location.

## 7. États observés dans les interfaces

Cette liste est une extraction des libellés et variantes de la maquette. Les statuts et transitions de demande de location ont toutefois été normalisés et validés par DEC-026.

### 7.1 Annonce

- Brouillon
- En vérification / à vérifier
- À corriger
- Publiée
- Indisponible
- Louée

### 7.2 Compte bailleur

- Nouvelle demande
- En cours d'étude
- Validé / actif
- Refusé
- Suspendu (action de suspension conçue, état final à préciser)

### 7.3 Demande de visite

- Nouvelle
- À relayer
- En attente du bailleur / réponse attendue
- Créneau proposé / à confirmer
- Confirmée / planifiée
- Autre moment demandé
- Annulée
- Logement indisponible
- Visite effectuée
- Avis envoyé
- Traitée

Les statuts exacts et les événements autorisant chaque transition doivent être normalisés. Certaines vues emploient des libellés proches qui pourraient désigner des étapes différentes.

### 7.4 Demande de location — DEC-026

**Statuts actifs**
- Soumise
- En vérification ZEYNA
- En attente de complément
- En examen par le bailleur
- Acceptée — préparation

**Statuts terminaux**
- Non recevable
- Refusée
- Retirée
- Clôturée — logement indisponible
- Clôturée — location préparée

Les transitions générales, les règles de complément, de retrait, de clôture et le principe de réexamen sont définis dans `SPEC-LOC-001` et le journal des décisions. Les motifs normalisés, les modalités précises du réexamen et certains cas opérationnels restent à détailler.

### 7.5 Réclamation

- Ouverte
- En cours
- Résolue

### 7.6 Mouvement financier

Les vues affichent notamment :

- À encaisser
- Reçu
- À reverser
- Reversé
- Détenue / caution détenue
- À recevoir
- En attente de la remise
- À restituer
- En retard
- À venir

Il faudra séparer les statuts d'une échéance de loyer, d'un encaissement, d'un reversement et d'une caution : ce ne sont pas nécessairement les mêmes objets métier.

## 8. États d'interface et exigences de qualité visibles

La maquette comprend plusieurs états non nominaux, à prendre en compte dès les spécifications :

- formulaires valides, invalides et envoyés ;
- listes avec résultats et états vides ;
- chargement et erreur de chargement sur certains écrans d'administration ;
- demandes en attente, confirmées, annulées ou indisponibles ;
- confirmations avant certaines opérations sensibles ;
- badges de statut qui doivent toujours afficher un libellé, pas seulement une couleur.

Le Design System précise notamment :

- couleurs principales : Indigo `#1F3A5F`, Terre `#A4511F`, Sable `#F6F1E8`, Encre `#1C1A17`, Vert `#2F6B52` ;
- typographies : Manrope et DM Serif Display ;
- rayon standard : 6 px ;
- texte minimal annoncé : 12 px ;
- contraste AA annoncé (hors textes sur photo) ;
- cibles de boutons mobiles de 44 px minimum ;
- absence de dégradés ;
- répartition conseillée des couleurs : 60 % blanc/sable, 30 % indigo/encre, 10 % terre ; la teinte terre ne doit pas être utilisée en grand aplat ;
- photos de logements en noir et blanc, photos du campus de l'UGB en couleur ;
- logo à préserver sans déformation ni recoloration. La page Charte graphique indique « Sous le même toit » comme choix retenu pour le moment ; une piste « La porte de Zeyna » apparaît également et devra être considérée comme une piste distincte tant que le logo final n'est pas confirmé.

La conception responsive doit être vérifiée pour chaque fonctionnalité, et pas seulement pour les pages publiques.

## 9. Écarts, liens manquants et décisions à arbitrer

### 9.1 Écarts explicitement signalés dans Figma

1. Le parcours de connexion par profil est incomplet ; aucun écran de connexion administrateur n'est prévu dans la maquette.
2. Le bouton « Poursuivre ma démarche » dans le détail étudiant est inactif et sa destination reste à définir.
3. Les motifs de refus et le parcours de correction sont couverts par DEC-015 ; les règles de modification et de maintien de visibilité des annonces publiées sont couvertes par DEC-016. La référence fonctionnelle globale est validée dans DEC-017 ; les détails d'interface, d'exploitation et de gouvernance restent à préciser.
4. Aucun état final après refus d'un compte bailleur ni après confirmation d'une suspension n'est dessiné.
5. Des actions de priorité du tableau de bord ADM-00 ne sont pas reliées.
6. Le lien Nom du formulaire de PUB-03 Desktop est vide.
7. Les liens « Se connecter » et « S'inscrire » des en-têtes n'utilisent pas encore le composant Bouton du Design System.
8. Environ 150 textes sont signalés comme n'ayant pas de style typographique appliqué.
9. Les écrans ADM-09 à ADM-14 ne sont pas tous reliés entre eux ; certains n'existent qu'en Desktop.
10. Une variante de l'écran « Visite effectuée » est encore à arbitrer.
11. Les écrans de demandes dans l'espace bailleur doivent être relus pour rendre explicite le rôle de ZEYNA comme relais obligatoire, sans laisser croire à un échange direct avec l'étudiant.

### 9.2 Fonctionnalités sans écran dans le fichier

- gestion des prix et marges ;
- suivi financier consolidé ;
- gestion des utilisateurs et des rôles ;
- journal d'audit ;
- paramètres ;
- mot de passe oublié ;
- pages légales.

Certaines de ces fonctions sont indispensables au fonctionnement sécurisé et à l'exploitation, même si elles ne sont pas encore dessinées.

### 9.3 Décisions métier ouvertes

1. Le principe de demande de location distincte, créée explicitement après une visite positive, est décidé par `DEC-018`. Le processus détaillé de demande de location reste à spécifier.
2. Quel est le parcours exact de connexion pour étudiant, bailleur et administrateur ?
3. Quels sont les motifs définitifs et les conséquences d'un refus ou d'une demande de correction d'annonce ?
4. Que voit et que peut faire un bailleur après suspension ou refus ?
5. Quelle est la règle définitive de marge sur le loyer et la caution, et quelles opérations ZEYNA est-elle juridiquement autorisée à effectuer ?
6. Quel est le workflow exact de remise, restitution et retenue sur caution ?
7. Quelle est la variante finale du parcours après une visite effectuée ?
8. Quels sont les horaires, contacts et délais de réponse affichés par ZEYNA ?
9. Quels écrans doivent être disponibles pour les opérations administratives sur tablette et mobile ?
10. Quels canaux et quel niveau d'automatisation ZEYNA utilise-t-elle pour relayer les échanges entre étudiant et bailleur ?
11. Quels justificatifs, moyens, délais et règles de suivi s'appliquent aux loyers payés directement au bailleur lorsque ZEYNA n'applique aucune marge ?

## 10. Périmètre du MVP V1.0 — arbitrage validé

Le périmètre de la première version n'est plus une simple proposition de découpage : il est approuvé par le porteur du projet et enregistré dans `DEC-049`. Le document normatif est [PER-MVP-001 — Périmètre du MVP V1.0](perimetre-mvp-v1.md). En cas de doute sur l'inclusion d'une fonctionnalité, ce document prévaut.

### 10.1 Fonctionnalités incluses

- **Site public :** accueil, catalogue, recherche et filtres essentiels, fiche logement, contact et informations de présentation.
- **Visites et étudiant :** demande publique sans compte obligatoire, suivi, rattachement ultérieur sécurisé à un compte étudiant, consultation des statuts et réponse aux propositions de créneaux.
- **Bailleurs :** demande d'accès, validation et activation par ZEYNA, espace bailleur, dépôt d'annonce en quatre étapes, brouillon, correction, nouvelle soumission et suivi du statut.
- **Modération ZEYNA :** contrôle des bailleurs et des annonces, publication, demande de correction, refus motivé, retrait ou suspension selon les règles décidées.
- **Demandes de visite :** traitement et médiation par ZEYNA, recueil des disponibilités du bailleur, proposition et confirmation des créneaux, annulation et suivi des états.
- **Administration minimale :** listes de travail, fiches et actions essentielles, notifications transactionnelles et traçabilité minimale.
- **Socle transversal :** authentification, permissions, protection des formulaires et des photos, contrôles d'accès, sauvegardes, tests et adaptation Desktop/Tablette/Mobile.

### 10.2 Fonctionnalités reportées

Les domaines suivants restent dans la vision globale, mais ne font pas partie de la V1.0 :

- demande de location et instruction de candidature ;
- réservation temporaire et collecte des justificatifs de futurs locataires ;
- colocation et arbitrage des groupes ;
- préparation, génération et signature des contrats ;
- gestion opérationnelle des locations, échéances et départs ;
- paiements, reversements, marges opérationnelles, cautions et restitutions ;
- réclamations, incidents, avis et évaluations ;
- tableaux de bord financiers et administration avancée.

Les règles déjà décidées pour ces domaines ne sont pas annulées par leur report. En particulier, les échanges étudiant–bailleur restent médiatisés par ZEYNA ; les loyers suivent la règle conditionnelle de `DEC-003` et les cautions passent toujours par ZEYNA lorsque le domaine financier sera activé.

### 10.3 Règle de conception

Les opérations qui peuvent être assurées manuellement au lancement restent sous la responsabilité de l'équipe ZEYNA et doivent être tracées de façon proportionnée. Aucun écran présent dans Figma, aucune entité du modèle global et aucune décision métier future ne suffisent, à eux seuls, à rendre une fonction prioritaire pour la V1.0.

Le MCD et le MLD spécifiques à la première version doivent être dérivés de PER-MVP-001. Les documents métier et de données généraux sont conservés comme vision à long terme ; ils ne doivent pas être implémentés intégralement dans le premier lot.

## 11. Pré-modèle du domaine — hypothèses à étudier

Les concepts suivants appartiennent à la vision métier globale et semblent nécessaires à terme. Cette liste n'est pas le modèle de données à implémenter intégralement pour le MVP : le sous-ensemble V1.0 sera sélectionné à partir de PER-MVP-001 et limité à l'identité/aux accès, aux annonces/logements/photos, aux demandes de bailleurs, aux visites/créneaux, à la médiation ZEYNA et aux notifications essentielles.

Les concepts suivants semblent nécessaires au regard des écrans, mais la liste n'est pas encore le MCD/MLD définitif :

- identité et accès : `User`, `Role`, `UserRole` (à confirmer), `StudentProfile`, `LandlordProfile`, `LandlordApplication` ;
- catalogue : `Property`, `PropertyImage`, `PropertyFeature` ou caractéristiques équivalentes, `District`/`Neighborhood` ;
- visites et médiation : `VisitRequest`, `VisitSlot`, `VisitResponse`, `VisitStatusHistory`, ainsi que des concepts de fil de communication, message et événement de relais à préciser ;
- demandes et gestion locative : `RentalRequest` (concept de demande de location distinct de `VisitRequest`), `Rental`, `LeaseContract`, `RentSchedule` ;
- finance : `Payment`, `PaymentReceipt`, `LandlordRemittance`, `Deposit`, `DepositMovement` ;
- support : `Claim`, `Notification`, `NotificationTemplate`, `NotificationLog` ;
- gouvernance : `AuditLog`.

Ces noms sont des concepts de travail et ne constituent pas le MCD définitif. Conformément à DEC-018, `RentalRequest` devra être distinct de `VisitRequest`, avec son propre identifiant et son propre cycle de vie ; le lien avec le logement et la demande de visite d'origine devra être défini. Conformément à DEC-020, une demande de location est rattachée à un compte étudiant authentifié au moment de son dépôt. Conformément à DEC-021, aucune visite préalable n'est requise, mais le logement doit être publié et disponible. Conformément à DEC-022, le formulaire de demande de location prévoit notamment les coordonnées de l'étudiant, le logement et les montants repris de l'annonce, la date d'entrée souhaitée, ainsi que des champs facultatifs de durée et de message ; ces éléments guideront l'analyse des attributs de RentalRequest sans préjuger du MCD définitif. Conformément à DEC-023, les justificatifs sont collectés progressivement, selon la nécessité du dossier, avec accès restreint et traçabilité ; les pièces acceptables et durées de conservation détaillées restent à préciser. Conformément à DEC-024, le processus distingue le contrôle initial de recevabilité et de conformité réalisé par ZEYNA de la décision finale d'acceptation ou de refus de la candidature prise par le bailleur ; les décisions et leurs motifs doivent être tracés. Conformément à DEC-025, un étudiant peut avoir plusieurs demandes simultanées pour des logements différents mais une seule demande active par logement ; plusieurs étudiants peuvent candidater au même logement tant qu'il est disponible, sans réservation ni priorité automatique au dépôt. Conformément à DEC-026, `RentalRequest` suit dix statuts, répartis entre états actifs et terminaux ; les transitions principales, les règles de retrait et de clôture, l'historisation append-only et le réexamen avec conservation de la décision initiale sont définis avant la modélisation détaillée. Conformément à DEC-027, le processus prévoit des délais cibles en jours ouvrables, des relances progressives pour les compléments étudiants et les réponses des bailleurs, la suspension des décomptes relevant de ZEYNA pendant certaines attentes, ainsi que des notifications tracées selon des destinataires et canaux définis. Conformément à DEC-028, après acceptation par le bailleur, l'étudiant confirme explicitement sa volonté de poursuivre ; ZEYNA vérifie la disponibilité du logement, les éléments nécessaires et les conditions finales ; le transfert vers le processus contractuel intervient après accord des deux parties. Le contrat est signé par l'étudiant et le bailleur, et l'acceptation ne crée pas de réservation automatique. Conformément à DEC-029, une réservation temporaire distincte du cycle de vie de la demande peut ensuite être convenue explicitement par l'étudiant et le bailleur : elle dure trois jours ouvrables, peut être prolongée une seule fois de deux jours ouvrables avec l'accord des deux parties avant l'échéance, suspend les nouvelles candidatures et met en attente les candidatures déjà déposées. À son expiration ou à son annulation, la remise en disponibilité et la reprise des candidatures dépendent de la confirmation du bailleur ; aucun frais de réservation n'est exigé. Conformément à DEC-030, le processus contractuel est distinct de la demande de location et suit sept étapes, de l'ouverture du dossier aux vérifications, à la confirmation des conditions, à la préparation et à la validation versionnée du projet, à la signature par l'étudiant et le bailleur, puis à la remise et à l'archivage. ZEYNA coordonne le processus sans être automatiquement signataire ; les clauses, pièces, délais, modalités de signature et exigences juridiques restent à préciser dans SPEC-CON-001. Conformément à DEC-031, le bail suit une trame fonctionnelle de huit rubriques et repose sur un modèle principal centralisé, identifié, versionné et juridiquement validé avant activation ; les variantes, notamment meublé/non meublé, ne sont créées que si elles sont juridiquement justifiées. Les contrôles doivent tenir compte du COCC et du décret n° 2023-382 selon leur champ d'application ; le contenu final des clauses, les pièces et la qualification des différentes formes d'occupation restent à valider. Conformément à DEC-032, les catégories de justificatifs nécessaires et conditionnels sont définies pour l'étudiant, le bailleur et le logement. Conformément à DEC-033, les contrôles communs et ciblés, les états de vérification de chaque document, la traçabilité et le principe d'examen humain sont établis ; les formats, critères spécifiques de validité/fraîcheur, canaux externes autorisés, règles de second contrôle et durées de conservation restent à préciser. Il faudra également déterminer si un reçu est un justificatif attaché à un paiement ou une entité autonome, si une caution est un dépôt financier avec mouvements séparés, et si les statuts sont modélisés par enums ou par tables de référence.

## 12. Décisions validées depuis l’analyse
| Référence | Décision | Conséquence | Statut |
|---|---|---|---|
| `DEC-001` | Un même compte ne peut pas être à la fois étudiant et bailleur. | Le modèle d'identité et les règles d'autorisation devront imposer l'exclusivité entre ces deux profils opérationnels. | Validée |
| `DEC-002` | Tous les échanges entre étudiant et bailleur passent obligatoirement par ZEYNA, dans les deux sens. | Les flux métier, les écrans, les notifications et le modèle de données doivent prévoir une médiation et un historique des relais ; aucun canal direct n'est ouvert entre les deux parties. | Validée |
| `DEC-003` | Le paiement du loyer passe par ZEYNA si une marge est appliquée ; sans marge, il est payé directement au bailleur ; la caution passe toujours par ZEYNA. | Le modèle financier doit séparer le circuit conditionnel du loyer du circuit systématique de la caution, sans remettre en cause la médiation relationnelle prévue par `DEC-002`. | Validée |
| `DEC-004` | Un visiteur non connecté peut soumettre une demande de visite ; sa demande peut ensuite être rattachée à son compte étudiant après vérification. | Le parcours public accepte les demandes sans compte et prévoit un rattachement ultérieur sécurisé. | Validée |
| `DEC-005` | Le rattachement est effectué après validation d'un code envoyé à l'adresse e-mail fournie dans la demande. | L'adresse e-mail est obligatoire dans le formulaire public ; le compte étudiant doit utiliser cette même adresse et le contrôle prouve sa possession, pas l'identité civile. | Validée |
| `DEC-006` | Le code de vérification par e-mail est valable cinq minutes à compter de son émission. | L'expiration doit être contrôlée côté serveur ; un code expiré est refusé et n'autorise pas le rattachement. | Validée |
| `DEC-007` | Chaque code de vérification par e-mail autorise au maximum cinq tentatives ; il est invalidé après cinq saisies incorrectes. | Le compteur est géré par code ; un code invalidé ne peut plus servir au rattachement. | Validée |
| `DEC-008` | Le renvoi est limité à un code toutes les 60 secondes, trois codes par 15 minutes (blocage 30 minutes) et dix codes par 24 heures glissantes par adresse. Des protections anti-automatisation et de confidentialité sont obligatoires. | Tout nouveau code invalide l'ancien ; CAPTCHA conditionnel, limitations temporaires graduées, messages non révélateurs et absence de codes en clair dans les journaux. | Validée |
| `DEC-009` | Un CAPTCHA est déclenché à partir de la sixième demande de code en dix minutes depuis une même IP vers plusieurs adresses e-mail ; après échec, les demandes sont suspendues quinze minutes pour la session concernée. | Le seuil est évalué sur une fenêtre glissante ; une IP partagée n'entraîne pas de blocage permanent et systématique. Les contrôles sont renforcés progressivement en cas de récidive. | Validée |
| `DEC-010` | Deuxième échec CAPTCHA dans les 24 heures : suspension de la session pendant une heure. Comportement suspect persistant : CAPTCHA systématique sur les demandes suivantes de la session pendant 24 heures. | Journaux de sécurité conservés 90 jours, avec date/heure, type de tentative, résultat CAPTCHA et identifiants pseudonymisés ; accès réservé aux membres autorisés, sans codes en clair, purge automatique sous réserve des obligations légales. | Validée |
| `DEC-018` | La demande de visite et la demande de location sont deux processus distincts ; la demande de location est créée explicitement par l'étudiant et n'est jamais générée automatiquement par une visite positive. | Le futur modèle distinguera les deux demandes, leurs identifiants et leurs cycles de vie, tout en permettant un lien explicite avec le logement et la visite d'origine. | Validée |
| `DEC-020` | La soumission d'une demande de location exige un compte étudiant et une authentification au moment du dépôt. | Le dépôt est accessible uniquement depuis un espace étudiant authentifié et la demande est rattachée au compte connecté. La demande de visite reste accessible sans compte. | Validée |
| `DEC-021` | Aucune visite préalable n'est exigée pour déposer une demande de location ; le logement doit être publié et disponible au moment du dépôt. | Un étudiant authentifié peut déposer une demande sans visite antérieure. Une demande de visite existante peut être associée facultativement. | Validée |
| `DEC-022` | Le formulaire de demande de location est structuré en trois parties : informations de l'étudiant, projet de location, récapitulatif et confirmation. | Le téléphone et la date d'entrée souhaitée sont obligatoires ; la durée et le message sont facultatifs ; le logement, le loyer et la caution sont repris de l'annonce et non modifiables. Aucun justificatif n'est demandé dans le formulaire initial. | Validée |
| `DEC-023` | Les justificatifs sont collectés progressivement et uniquement lorsqu'ils sont nécessaires à l'examen du dossier ou à la préparation du contrat. | Aucune pièce au dépôt initial ; pièces ciblées après examen par ZEYNA puis pièces nécessaires avant contrat. Transmission limitée, accès habilité et tracé, information préalable de l'étudiant ; durées de conservation à préciser. | Validée |
| `DEC-024` | ZEYNA contrôle la recevabilité et la conformité du dossier pour la poursuite du traitement ; le bailleur prend la décision finale d'accepter ou de refuser la candidature. | Les décisions de ZEYNA concernant la transmission et celles du bailleur sont motivées lorsque nécessaire et enregistrées avec leur auteur et leur date ; ZEYNA communique la réponse à l'étudiant, sans échange direct avec le bailleur. | Validée |
| `DEC-025` | Un étudiant peut déposer plusieurs demandes simultanées pour des logements différents, mais une seule demande active par logement ; plusieurs étudiants peuvent candidater au même logement disponible ; aucun dépôt ne réserve le logement ni ne crée de priorité automatique. | Le modèle doit gérer l'unicité d'une demande active par couple étudiant–logement, les candidatures concurrentes et les contrôles répétés de disponibilité. | Validée |
| `DEC-026` | Le cycle de vie d'une demande de location est défini par dix statuts, des transitions contrôlées, des règles de retrait et de clôture, un historique append-only et un principe de réexamen. | Le modèle doit distinguer statuts actifs et terminaux, décisions ZEYNA/bailleur, historique de statut et réouverture éventuelle avec conservation de la décision initiale. | Validée — principes |
| `DEC-027` | Les délais cibles, relances, suspensions des décomptes ZEYNA et règles de notification des demandes de location sont définis. | Le modèle et les services devront suivre les échéances par étape, les alertes, les destinataires, les canaux et l'historique d'envoi, sans décision automatique en cas de retard. | Validée — principes métier |
| `DEC-028` | Le passage de la demande acceptée à la préparation contractuelle est conditionné à la confirmation de l'étudiant, aux vérifications ZEYNA et à l'accord des deux parties sur les conditions finales ; le contrat est signé par l'étudiant et le bailleur, sans réservation automatique. | Le processus doit distinguer acceptation, confirmation, préparation, réservation éventuelle et contrat signé, avec une traçabilité propre à chaque étape. | Validée — principes métier |
| `DEC-029` | Une réservation temporaire exige l'accord explicite des deux parties ; sa durée initiale est de trois jours ouvrables avec une unique prolongation possible de deux jours ouvrables, les candidatures nouvelles sont suspendues et les candidatures existantes mises en attente. Aucun frais n'est exigé ; le logement n'est remis en disponibilité qu'après confirmation du bailleur. | La réservation doit être suivie séparément des statuts de la demande, minutée, annulable et historisée ; les candidatures antérieures doivent pouvoir reprendre après confirmation de disponibilité. | Validée — règles métier ; formalisation juridique restante |
| `DEC-030` | Le dossier contractuel suit sept étapes générales, de son ouverture après transfert à la vérification des parties/pièces, la confirmation des conditions, la préparation et la validation versionnée du projet, la signature par l'étudiant et le bailleur, puis la remise et l'archivage. | Le modèle de données et les processus doivent distinguer la demande, le dossier contractuel, les versions du projet, le contrat signé et ses preuves ; les détails juridiques et opérationnels restent à préciser. | Validée — organisation générale ; détails juridiques restants |
| `DEC-031` | Le contrat suit une trame fonctionnelle en huit rubriques et utilise un modèle principal centralisé, identifié et versionné, validé juridiquement avant toute génération ; les variantes sont créées uniquement si une différence est juridiquement établie. | Le système doit gérer les versions approuvées, conserver pour chaque projet la version source exacte et vérifier les règles impératives du COCC et des textes réglementaires applicables avant génération. | Validée — trame et gouvernance ; validation juridique finale restante |
| `DEC-032` | Les justificatifs du dossier contractuel sont collectés progressivement : les éléments nécessaires à l'identification de l'étudiant et du bailleur et à la justification du droit de louer sont requis avant préparation finale ; les pièces étudiantes, de garant, de représentation, de personne morale et de logement restent conditionnelles selon la situation. Aucune pièce n'est exigée au dépôt initial. | Le système devra distinguer documents et informations obligatoires/conditionnels, enregistrer la finalité, le stade de collecte, les destinataires, l'accès et la conservation ; la liste exhaustive, la validité et les contrôles restent à préciser et à valider juridiquement. | Validée — catégories et principes de collecte ; détails et validation juridique restants |
| `DEC-033` | Les justificatifs sont contrôlés selon des critères communs (lisibilité, intégrité apparente, cohérence, validité/actualité et origine) et des vérifications adaptées à leur catégorie. Chaque document dispose de son propre statut ; les anomalies et résultats automatisés incertains sont soumis à un examen humain. | Le système devra séparer le cycle de vérification documentaire de celui du dossier contractuel, tracer les contrôles, motifs, sources et remplacements, bloquer la préparation uniquement pour une pièce nécessaire non validée et ne jamais rejeter automatiquement sur un signal logiciel. | Validée — principes de contrôle et statuts ; critères spécifiques, formats et conservation restants |
| `DEC-034` | Les justificatifs utilisent les formats PDF/JPG/JPEG/PNG avec une limite initiale de 10 Mo par fichier ; les seuils de fraîcheur sont indicatifs par catégorie, les vérifications externes doivent être autorisées et la conservation/suppression est différenciée selon la finalité. | Le système devra configurer les limites et règles d'actualité, permettre l'examen humain et les vérifications externes traçables, gérer les durées par type de pièce, supprimer les copies devenues inutiles et bloquer la collecte en production tant que les formalités CDP, les durées et les transferts/hébergement ne sont pas validés. | Validée comme base fonctionnelle provisoire — paramètres et durées définitifs, conformité CDP et validation juridique restantes |
| `DEC-035` | Le modèle métier initial est organisé en six domaines (identité et parties, logements et annonces, visites et communications, demandes et réservations, contrats et justificatifs, locations et finances). Les concepts sont recensés comme entités candidates, sans figer les tables. | Le document de modélisation doit distinguer les cycles de vie et les responsabilités des objets. Les relations, cardinalités, identifiants, attributs et règles d'unicité seront définis puis validés avant le MCD. | Validée comme base conceptuelle — relations et cardinalités à valider |
| `DEC-036` | Un même logement peut avoir plusieurs annonces successives, mais une seule annonce au maximum peut être publiée à un instant donné. Les modifications d'une annonce publiée restent des versions sous le même identifiant ; une nouvelle offre distincte utilise un nouvel identifiant. | Le modèle doit conserver toutes les annonces successives et leurs historiques tout en garantissant l'unicité de l'annonce publiée par logement. Les brouillons et annonces non publiées ne sont pas interdits par cette règle. | Validée |
| `DEC-037` | Le modèle distingue le bâtiment physique de l'unité locative. Un bâtiment peut contenir plusieurs logements indépendants ; chaque logement est rattaché à un seul bâtiment. | Les annonces et caractéristiques propres à la location portent sur l'unité locative ; les informations communes d'adresse et de bâtiment sont séparées. | Validée — distinction et relation Bâtiment–Logement |
| `DEC-038` | Plusieurs bâtiments d'une même résidence ou d'un même complexe peuvent être regroupés dans un EnsembleImmobilier. Un bâtiment appartient à zéro ou un ensemble ; un bâtiment autonome reste possible. | La hiérarchie devient EnsembleImmobilier (facultatif) → Bâtiment → Logement ; les annonces continuent de porter sur un seul logement et l'unicité de publication reste contrôlée par logement. | Validée |
| `DEC-039` | Un même logement peut être loué par plusieurs étudiants en colocation, qui peuvent être plusieurs locataires signataires d'un même contrat. | La Location enregistre 1..N locataires identifiés individuellement et le ContratBail conserve la signature de chacun. | Validée |
| `DEC-040` | Chaque colocataire dépose individuellement une demande depuis son compte ; ZEYNA regroupe ensuite les demandes confirmées concernant le même logement dans un GroupeCandidatureColocation et un dossier contractuel commun. | Les demandes et décisions individuelles sont conservées ; le groupe ne vaut ni acceptation automatique ni réservation. | Validée |
| `DEC-041` | Le refus ou le retrait d'un membre n'empêche pas automatiquement les autres de poursuivre ; tous les membres restants et le bailleur doivent confirmer la nouvelle composition. | Les participations et historiques sont conservés ; si deux étudiants ou plus restent, le groupe continue ; si un seul reste, son dossier suit le parcours individuel après confirmation. Les finances et changements en cours de bail restent ouverts (OPEN-032). | Validée — règle de poursuite et reconfirmation |
| `DEC-042` | Après modification de la composition, chaque étudiant restant et le bailleur disposent de 48 heures à compter de leur notification pour confirmer explicitement. | À l'échéance sans réponse, ZEYNA relance le destinataire et bloque le transfert contractuel jusqu'à réception de toutes les confirmations ; le silence ne vaut ni accord ni refus. | Validée — délai initial et première relance |
| `DEC-043` | Après la relance, le destinataire dispose d'une seconde période de 48 heures pour confirmer. | Si cette seconde période expire sans réponse, le transfert reste bloqué et aucune poursuite, clôture ou suppression automatique n'est déclenchée ; un arbitrage explicite demeure nécessaire. | Validée — seconde période de réponse |
| `DEC-044` | Après expiration de la seconde période sans réponse, ZEYNA est responsable d'arbitrer la suite opérationnelle du groupe, après consultation du bailleur et des étudiants concernés. | L'arbitrage est motivé, daté et tracé ; il ne vaut pas consentement, ne remplace pas les confirmations explicites de la composition finale et n'autorise pas à lui seul le transfert contractuel. | Validée — responsabilité de l'arbitrage |
| `DEC-045` | ZEYNA peut maintenir temporairement le dossier en attente, proposer une nouvelle composition à confirmer explicitement ou clôturer le projet collectif lorsqu'aucune composition commune viable ne peut être retenue. | Le maintien indique un motif, un responsable et une date de réexamen ; une proposition ne retire automatiquement personne ; une clôture collective ne clôture ni ne refuse automatiquement les demandes individuelles. Le transfert contractuel reste soumis aux confirmations explicites de la composition finale. | Validée — issues possibles |
| `DEC-046` | Les critères de choix entre les trois issues et l'habilitation de l'arbitrage ZEYNA sont définis : maintien si le logement reste disponible et la situation est encore clarifiable ; nouvelle composition si au moins deux étudiants souhaitent explicitement poursuivre et les retraits/refus sont établis explicitement ; clôture en présence d'éléments objectifs de non-viabilité. Le silence ne suffit jamais à retirer un participant ou à clôturer. | Le gestionnaire du dossier instruit et recommande ; le responsable habilité des opérations locatives rend et valide la décision finale. L'habilitation est attribuée dans la matrice RBAC et l'arbitrage est tracé. | Validée — critères et responsabilités ; calendrier, consultation préalable, recours externes et règles financières restant à préciser (OPEN-032) |
| `DEC-047` | Après validation de l'arbitrage, ZEYNA notifie le bailleur et les étudiants concernés dans les 24 heures ouvrables ; le maintien indique motif, responsable et date de réexamen au plus tard sous cinq jours ouvrables ; une nouvelle composition est soumise aux périodes de 48 heures et à la relance de DEC-042/043 ; la clôture collective ne clôt pas les demandes individuelles. | Notification dans l'espace personnel ZEYNA, par e-mail et, en complément ou secours, par SMS ; traçabilité du destinataire, contenu, canal, horodatage, résultat de transmission et lecture si disponible ; échec signalé au gestionnaire. Le silence ne vaut pas consentement et le transfert reste soumis aux confirmations explicites. | Validée — modalités de notification ; calendrier ouvrable, échecs techniques, consultation préalable, recours externes et règles financières restant à préciser (OPEN-032) |
| `DEC-048` | Le bailleur, les étudiants concernés et tout participant directement affecté peuvent demander le réexamen d'un arbitrage dans les trois jours ouvrables suivant sa notification individuelle. ZEYNA accuse réception sous un jour ouvrable et rend une décision motivée dans les trois jours ouvrables suivant la réception. | Le réexamen est confié à un responsable ZEYNA habilité, distinct du décideur initial lorsque possible ; il confirme, modifie ou annule l'arbitrage. L'issue contestée est suspendue dans la mesure nécessaire et le transfert reste bloqué si le réexamen peut l'affecter. Les demandes individuelles ne sont pas automatiquement suspendues/clôturées ; les voies de recours légales restent préservées. | Validée — délais, instruction et effets du réexamen ; calendrier ouvrable et articulation juridique des recours externes restant à préciser (OPEN-032) |

La distinction entre profil métier, rôle d'autorisation et statut du compte sera approfondie dans le modèle d'identité et la matrice RBAC. Le processus et les canaux de médiation seront détaillés dans les spécifications métier.

## 13. Critères de validation de cette analyse

L'analyse fonctionnelle pourra être considérée comme validée lorsque :

- chaque fonctionnalité visible aura un acteur, un déclencheur, des préconditions, un résultat attendu et des règles d'erreur ;
- les rôles et permissions seront explicités ;
- les parcours de bout en bout seront cohérents entre visiteur, étudiant, bailleur et équipe ZEYNA ;
- les états des annonces, comptes, visites, locations, réclamations et mouvements financiers seront définis sans ambiguïté ;
- les décisions ouvertes de la section 9.3 seront arbitrées ou explicitement reportées ;
- les écarts responsive et les écrans manquants auront une décision (à concevoir, à reporter ou non requis) ;
- le périmètre du premier lot de livraison sera approuvé.

---

## 14. Prochaine étape

Le périmètre fonctionnel V1.0 est approuvé par DEC-049 et détaillé dans PER-MVP-001. La matrice des cas d'utilisation par acteur est établie dans CU-MVP-001. Les diagrammes de cas d'utilisation globaux et ciblés (publication d'annonce et organisation de visite) sont disponibles dans [le dossier UML V1.0](../03-modelisation/uml/README.md). La prochaine étape consiste à détailler les scénarios prioritaires et à établir les diagrammes d'état des annonces, comptes bailleurs et demandes de visite. Le MCD et le MLD V1.0 seront dérivés de ces éléments et resteront distincts du modèle global qui conserve les domaines reportés. Les contrats OpenAPI 3.1 et l'architecture technique seront établis après validation de ce modèle ciblé.


