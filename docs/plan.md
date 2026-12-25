# Plan d'architecture et de réalisation — Les Logements de ZEYNA

**Référence :** PLAN-MVP-001  
**Version :** 1.0  
**Périmètre :** MVP V1.0  
**Statut :** Plan consolidé après validation des dix domaines API. Les points ouverts listés à la fin restent des prérequis aux fonctionnalités qu'ils affectent.
**État des contrôles API (23 décembre 2026) :** lint Redocly réussi sur les dix contrats et génération des déclarations de types TypeScript réussie sur les dix contrats. Les fichiers générés sont restés dans le répertoire temporaire local et ne sont pas intégrés au dépôt.  
**Références normatives :** PER-MVP-001, journal des décisions, spécifications de processus, MCD-MVP-002 v3.9, MLD-MVP-001 v0.12 et MPD-MVP-001 v1.0.

---

## Amendement du 25 décembre 2026 (DEC-080)

[ADR-003](adr/ADR-003-pile-et-contrats.md) remplace la génération de schémas Zod depuis OpenAPI (sections 3.2, 5.1, T0, T3 et question 9) : l'API valide avec Ajv 2020-12 directement depuis les contrats, et le front utilise openapi-typescript avec openapi-fetch. Zod reste utilisé pour les données JSONB. Docker suit [ADR-004](adr/ADR-004-docker.md).

---

## 1. Objectif

Ce document fixe l'ordre de réalisation du MVP V1.0 de la plateforme Les Logements de ZEYNA. Il traduit les écrans et parcours Figma, les règles métier validées, le modèle de données et les dix domaines API validés en un plan de travail exécutable par les équipes frontend et backend.

Il sert de référence commune à l'architecte, au développeur backend, au développeur frontend, au testeur et au relecteur.

La règle de réalisation est :

**Figma → parcours métier → spécification → MCD/MLD/MPD → contrat API → implémentation backend et frontend → tests → revue.**

Aucune fonctionnalité supplémentaire ne doit être ajoutée au MVP sans demande et décision explicites. Les points encore ouverts ne doivent pas être transformés en hypothèses présentées comme des règles validées.

Ce plan est un document d'architecture. Il ne constitue pas une autorisation de commencer immédiatement toutes les tâches : les prérequis métier, techniques et réglementaires indiqués dans les sections 8 et 9 doivent être respectés.

## 2. Fonctionnalités du MVP V1.0

Le MVP couvre les parcours présents dans le périmètre validé DEC-054 et dans les écrans Figma.

### 2.1 Site public

- Consulter les annonces publiées, visibles et disponibles.
- Filtrer les annonces par quartier, type de logement, budget maximal et date de disponibilité.
- Consulter le détail d'une annonce et ses photos adaptées à l'affichage.
- Envoyer un message à ZEYNA depuis le site public.
- Ne jamais exposer les coordonnées privées du bailleur, les marges internes, les références de stockage ou les annonces non publiées.

### 2.2 Authentification et identité

- Inscrire un étudiant.
- Ouvrir, consulter et fermer une session.
- Rattacher une demande de visite existante à un compte après vérification de l'adresse e-mail.
- Gérer les profils étudiant et bailleur selon les règles de cumul validées.
- Appliquer les contrôles d'accès côté API, et non uniquement dans l'interface.

Règles : une PERSONNE possède au maximum un COMPTE ; un compte ne possède qu'un profil opérationnel actif ; le rôle ADMINISTRATEUR ne se cumule pas avec un profil opérationnel actif. Aucun CAPTCHA n'est utilisé dans la V1.0. Les limites des codes e-mail, les règles d'identifiant/mot de passe et la politique de session suivent DEC-077.

### 2.3 Espace étudiant

- Consulter et modifier le profil étudiant.
- Déposer une demande de visite sans compte, avec rattachement ultérieur sécurisé possible.
- Consulter les demandes de visite rattachées au compte.
- Choisir un créneau, demander un autre moment ou annuler selon l'état de la demande.
- Déposer un avis post-visite uniquement après confirmation explicite de la visite par un administrateur ZEYNA.

### 2.4 Espace bailleur

- Déposer une candidature et demander un réexamen dans les conditions définies.
- Activer un compte après validation de la candidature.
- Gérer son profil.
- Créer et modifier des brouillons d'annonces.
- Soumettre une annonce ou une nouvelle version à ZEYNA.
- Déposer, ordonner et supprimer les photos autorisées.
- Signaler une indisponibilité, une suspension ou une remise en ligne dans les parcours validés.
- Consulter et traiter les demandes de visite en relayant les réponses par ZEYNA.

Les annonces soumises et les versions publiées respectent le versionnement validé. Une version candidate ne remplace pas automatiquement une version publiée encore sûre et disponible.

### 2.5 Back-office ZEYNA

- Consulter les tableaux de bord et les files de travail.
- Traiter les candidatures bailleurs et leurs réexamens.
- Contrôler les droits à proposer chaque logement et modérer les annonces.
- Coordonner les visites et conserver les échanges et notes internes.
- Traiter les demandes de location et les locations.
- Gérer les contrats et consulter les échéances.
- Consulter et traiter les mouvements financiers et les cautions, sous les restrictions réglementaires définies.
- Enregistrer et instruire les réclamations.
- Administrer les modèles de notification et consulter le journal d'envoi.

Tous les membres ayant une affectation ADMINISTRATEUR active disposent des permissions internes définies par DEC-056/057. Chaque action sensible conserve son auteur et sa date.

### 2.6 Demande de location et gestion locative

- Enregistrer une demande de location.
- Instruire la demande et conserver la décision ZEYNA.
- Créer une location après acceptation, dans le respect des contrôles métier.
- Gérer le contrat, ses versions et les informations de signature.
- Consulter les échéances de loyer et leur suivi.

Les champs de demande, les transitions, le contrat, les signatures et les règles de calendrier restent soumis aux points ouverts indiqués en section 8.

### 2.7 Paiements et cautions

- Présenter le circuit attendu selon la marge du loyer.
- Suivre les échéances et les mouvements sans confondre paiement direct bailleur et encaissement ZEYNA.
- Distinguer la caution de base et la marge ZEYNA sur caution.
- Enregistrer les mouvements, les propositions de retenue, les décisions, la remise du bailleur à ZEYNA puis la restitution à l'étudiant.
- Conserver une piste d'audit des mouvements et corrections.

**Blocage impératif :** les parcours et écrans financiers font partie de la V1.0, mais aucune collecte, détention, transmission, reversement ou restitution réelle de fonds n'est activée en production avant les validations juridiques, comptables, fiscales et réglementaires d'OPEN-045 (DEC-076). Avant cette validation, les essais utilisent uniquement un environnement hors production et des données fictives.

### 2.8 Réclamations et incidents

- Permettre à un membre ZEYNA de saisir manuellement un signalement reçu par WhatsApp, téléphone ou formulaire.
- Consulter, rechercher et filtrer les dossiers.
- Prendre en charge, contacter les personnes par l'intermédiaire de ZEYNA, ajouter des notes internes et tracer les décisions.
- Clôturer et conserver l'historique.

Aucun formulaire public autonome de réclamation ni téléversement de pièce non validé n'est ajouté.

### 2.9 Notifications

- Administrer les neuf modèles actifs définis par DEC-074.
- Versionner les modifications sans altérer les notifications déjà produites.
- Déclencher les notifications à partir des événements métier éligibles.
- Utiliser WhatsApp et e-mail uniquement ; SMS et le modèle « Visite effectuée » restent désactivés.
- Conserver les résultats par tentative et par canal.
- Vérifier un résultat incertain sans renvoi ; autoriser un renvoi manuel uniquement après échec définitif confirmé.
- Ne réaliser aucune relance automatique sans décision future.

## 3. Architecture technique retenue

L'architecture est organisée en quatre couches indépendantes. Le frontend ne contacte que l'API ; l'API et le worker partagent les services métier et l'accès aux données, sans exposer PostgreSQL au navigateur.

### 3.1 Frontend — React, TypeScript et Vite

**Choix retenus :**
- React et TypeScript pour l'interface ;
- Vite pour le build et le serveur de développement ;
- React Router pour la navigation ;
- TanStack Query pour les appels, le cache et les états de chargement ;
- Tailwind CSS avec les variables du Design System Figma ;
- pré-rendu au build des pages publiques concernées.

**Justification :** cette combinaison correspond à l'architecture documentée dans le README, permet de reproduire le Design System Figma et sépare l'affichage de la logique serveur. Le pré-rendu est réservé aux pages publiques pertinentes ; les espaces authentifiés restent des interfaces applicatives.

Le frontend consomme un client TypeScript généré à partir du contrat OpenAPI. Il ne contient aucune règle d'autorisation faisant autorité et n'accède jamais directement à PostgreSQL ni au stockage objet.

### 3.2 API — Node.js, NestJS et NodeAdapter

**Choix retenus :**
- Node.js ;
- NestJS exécuté avec NodeAdapter ;
- API REST versionnée sous /api/v1 ;
- les dix contrats OpenAPI 3.1.0 versionnés dans `docs/04-api/` constituent la source contractuelle unique des routes, paramètres, corps, réponses, règles de sécurité et formats échangés ;
- génération automatisée du client TypeScript frontend et des schémas Zod de validation d'exécution à partir de ces contrats ; `typed-openapi` est le candidat retenu pour le prototype T0, sans version verrouillée avant vérification de compatibilité ;
- NestJS consomme les schémas Zod générés pour valider les entrées ; les règles métier complexes restent contrôlées dans les services métier ;
- les fichiers générés ne sont jamais édités manuellement et aucun contrat OpenAPI concurrent n'est régénéré depuis les contrôleurs NestJS ;
- session par cookie httpOnly ;
- contrôle des habilitations et règles métier sur chaque route.

**Justification :** NestJS fournit une structure modulaire adaptée aux dix domaines fonctionnels. Les dix contrats OpenAPI ont déjà été approuvés par domaine, validés par Redocly et utilisés pour générer les déclarations TypeScript ; les conserver comme référence évite de les retranscrire manuellement dans un second format. La génération depuis OpenAPI doit fournir à la fois le client frontend et les validateurs Zod utilisés à l'exécution. NodeAdapter est le choix indiqué par le README ; Fastify n'est pas retenu.

**Garde-fou T0 :** le prototype du générateur doit démontrer la prise en charge des schémas OpenAPI 3.1.0 effectivement utilisés, des paramètres de chemin/requête/en-têtes, des corps JSON et multipart, des réponses et erreurs, ainsi que des mécanismes de session/CSRF. Il doit respecter la sémantique OpenAPI de `additionalProperties` : lorsqu'elle est omise, sa valeur par défaut est `true` ; la configuration du générateur ne doit pas fermer implicitement ces objets. Si le candidat ne passe pas ces vérifications, un autre générateur sera évalué avant toute installation durable.

Sécurité Authentication validée par DEC-077 : cookie __Host-zeyna_session (HttpOnly, Secure, SameSite=Lax, Path=/, sans Domain), durée absolue de 12 heures et inactivité maximale de 30 minutes ; jeton opaque dont seule l'empreinte est stockée ; rotation après authentification et changement de privilèges ; révocation immédiate côté serveur. Les opérations authentifiées qui modifient l'état exigent X-CSRF-Token ; inscription et connexion contrôlent l'origine de la requête. Aucun CAPTCHA ni option « rester connecté » n'est prévu.

### 3.3 Worker — processus Node.js séparé

**Choix retenus :**
- processus Node.js indépendant de l'API ;
- pg-boss pour la file de tâches ;
- PostgreSQL comme stockage de la file ;
- aucun Redis prévu.

**Responsabilités prévues :**
- génération de PDF ;
- envoi des e-mails et traitements de notifications ;
- tâches différées explicitement prévues et autorisées ;
- rapports et traitements longs déjà inclus dans le périmètre.

Les événements métier sont persistés par l'API. Le worker traite les tâches de manière rejouable et idempotente. Les relances sans réponse restent manuelles dans la V1.0 ; aucun traitement automatique ne doit les déclencher.

### 3.4 Données — PostgreSQL, Drizzle et stockage objet

**Choix retenus :**
- PostgreSQL comme unique base relationnelle ;
- Drizzle ORM et Drizzle Kit pour le schéma et les migrations ;
- Docker Compose pour l'environnement local ;
- stockage objet compatible S3 pour les photos, PDF et fichiers autorisés ;
- aucune donnée binaire stockée en BYTEA dans PostgreSQL.

**Justification :** le MPD-MVP-001 v1.0 a validé PostgreSQL, les types physiques, les contraintes et le cycle de migrations Drizzle. Les fichiers binaires restent indépendants des transactions relationnelles ; la base conserve leurs clés de stockage et métadonnées nécessaires.

Les migrations partagées suivent le cycle : schéma Drizzle → génération SQL → revue du SQL → versionnement Git → application par drizzle-kit migrate. drizzle-kit push est réservé aux essais locaux contrôlés.

### 3.5 Versionnement des dépendances et cohérence du dépôt

Les versions exactes des dépendances seront verrouillées lors du bootstrap, après vérification de compatibilité. Aucun numéro de version ne doit être deviné dans ce plan.

Une incohérence documentaire existante doit être corrigée avant le bootstrap : le README et drizzle.config.ts retiennent Drizzle, alors que les commentaires de .env.example parlent encore de Prisma. La configuration et ses commentaires devront être harmonisés sur Drizzle, sans changer de technologie.

Le dépôt racine ne présente pas encore de manifeste de workspace/package clairement établi dans l'inventaire consulté. Le gestionnaire de paquets, la structure exacte du workspace et les scripts communs doivent être arrêtés au début du bootstrap et documentés avant installation des dépendances.

## 4. Modèle de données

### 4.1 Références validées

Le modèle de données de référence est :
- MCD-MVP-002 v3.9 ;
- MLD-MVP-001 v0.12 : 52 relations, 52 clés primaires et 118 références de clés étrangères ;
- MPD-MVP-001 v1.0 : PostgreSQL, types, contraintes, transactions, migrations et stockage.

Le plan ne crée aucune table, colonne ou relation supplémentaire. Les points ouverts ou entités provisoires ne sont pas activés par leur seule présence dans le modèle.

### 4.2 Regroupement des relations

| Domaine de données | Relations principales |
|---|---|
| Identité, comptes et autorisations | PERSONNE, COMPTE, PROFIL_COMPTE, ROLE_INTERNE, AFFECTATION_ROLE_INTERNE, CODE_VERIFICATION_EMAIL, EVENEMENT_SECURITE |
| Candidature et contrôle bailleur | DEMANDE_BAILLEUR, REEXAMEN_DEMANDE_BAILLEUR, CONTROLE_DROIT_PROPOSITION, JUSTIFICATIF_DROIT_PROPOSITION |
| Bâtiments, logements et annonces | ENSEMBLE_IMMOBILIER, BATIMENT, LOGEMENT, ANNONCE, VERSION_ANNONCE, PHOTO_ANNONCE, DECISION_MODERATION, CONTROLE_LOYER, REFERENCE_COMPARAISON_LOYER, CONTROLE_CAUTION |
| Visites, médiation et avis | DEMANDE_VISITE, CRENEAU_VISITE, AVIS_POST_VISITE, MESSAGE_CONTACT, ECHANGE_MEDIATION, NOTE_INTERNE_VISITE |
| Demande de location | DEMANDE_LOCATION, PIECE_DEMANDE_LOCATION, DECISION_DEMANDE_LOCATION |
| Location, contrat et échéances | LOCATION, CONTRAT_LOCATION, VERSION_CONTRAT, SIGNATURE_CONTRAT, ECHEANCE_LOYER, DECLARATION_PAIEMENT_DIRECT |
| Caution et mouvements financiers | CAUTION_LOCATION, ECHEANCE_CAUTION, MOUVEMENT_FINANCIER, RETENUE_CAUTION, JUSTIFICATIF_RETENUE, SORTIE_LOCATION |
| Réclamations | RECLAMATION, PIECE_RECLAMATION, NOTE_INTERNE_RECLAMATION |
| Notifications et historique | MODELE_NOTIFICATION, VERSION_MODELE_NOTIFICATION, CONTENU_MODELE_NOTIFICATION, EVENEMENT_METIER, NOTIFICATION, TENTATIVE_ENVOI_NOTIFICATION, NOTE_INTERNE_SORTIE |

### 4.3 Règles de données non négociables

- Montants FCFA : entiers PostgreSQL BIGINT ; sérialisation API sous forme de chaînes décimales pour éviter toute perte de précision JavaScript.
- Dates civiles : format API YYYY-MM-DD et type PostgreSQL DATE.
- Instants : ISO 8601 avec fuseau explicite ; stockage TIMESTAMPTZ en UTC.
- Identifiants relationnels : UUID selon le MPD.
- Données structurées JSONB : validées par Zod ; JSONB ne remplace pas une relation métier.
- Historique : aucune suppression ou modification ne doit effacer les décisions, mouvements, versions, notifications ou traces qui doivent rester auditables.
- Sessions techniques : auth_session est un registre d'infrastructure PostgreSQL décrit dans le MPD uniquement ; il ne constitue pas une entité du MCD ni une relation métier du MLD. Le total de 52 relations métier reste inchangé.
- Fichiers : clés d'objet non prédictibles, jamais une URL temporaire persistée comme référence métier.
- Intégrité : FK, unicités simples/composites/conditionnelles et CHECK prévues par le MPD ; règles multi-lignes vérifiées dans des transactions métier.

## 5. Contrat API

### 5.1 Conventions communes

Les dix contrats OpenAPI de domaine sont la référence normative et ont été relus transversalement dans [REV-API-001](04-api/revue-transversale.md). Le lint des dix fichiers avec Redocly CLI et la génération des déclarations de types avec `openapi-typescript` ont réussi le 23 décembre 2026. Ces fichiers `.d.ts` sont restés dans un répertoire temporaire local. La stratégie retenue est de dériver du même OpenAPI le client frontend et les validateurs Zod backend ; le générateur et sa configuration doivent encore réussir le prototype T0 avant d'être verrouillés.

- Préfixe : /api/v1.
- Format de représentation : JSON UTF-8, sauf routes de fichiers explicitement prévues.
- Erreurs : application/problem+json selon RFC 9457 ; les détails ne doivent pas exposer de secrets ou de traces internes.
- Dates civiles : YYYY-MM-DD.
- Instants : ISO 8601 avec fuseau explicite.
- Montants : chaînes contenant des entiers FCFA.
- Pagination : paramètres page (défaut 1) et pageSize (défaut 20, maximum 100). Réponse commune : { items: [], pagination: { page, pageSize, totalItems, totalPages } }. Le tri par défaut est défini par domaine et doit être documenté dans chaque contrat de liste.
- Validation : schémas Zod côté API ; les contrôles métier sont appliqués côté serveur.
- Authentification : cookie __Host-zeyna_session (HttpOnly, Secure, SameSite=Lax, Path=/, sans Domain), durée absolue 12 h et inactivité maximale 30 min ; jeton opaque dont seule l'empreinte est stockée dans auth_session ; révocation immédiate côté serveur. La table auth_session est une structure technique décrite dans le MPD uniquement et ne modifie pas les 52 relations métier du MLD.
- CSRF : toute mutation authentifiée exige X-CSRF-Token lié à la session (HMAC-SHA-256 avec clé serveur) et un Origin autorisé ; inscription et connexion vérifient également Origin. Le jeton CSRF est retourné à l'ouverture et à la consultation de session.
- Autorisations : le rôle ADMINISTRATEUR doit être actif pour les routes d'administration. Les propriétaires de ressources ne peuvent accéder qu'à leurs propres données.
- Identifiants et auteurs : l'identité de l'auteur d'une action sensible est déduite de la session ; le client ne peut pas s'attribuer un autre compte.
- Transactions : les opérations multi-écritures qui forment une seule action métier sont atomiques.
- Fichiers : multipart uniquement sur les opérations explicitement conçues pour le dépôt ; l'accès au fichier est contrôlé par l'API.
- Aucune route du frontend ne contourne l'API pour lire ou écrire dans PostgreSQL.

### 5.2 Domaine 1 — Public

| Méthode | Route | Fonction |
|---|---|---|
| GET | /public/annonces | Liste filtrable et paginée des annonces publiées et disponibles |
| GET | /public/annonces/{annonceId} | Détail public d'une annonce |
| GET | /public/annonces/{annonceId}/photos/{photoId} | Délivrance d'une variante de photo |
| POST | /public/messages | Envoi d'un message à ZEYNA |

Filtres de liste : quartier, typeLogement, budgetMax, disponibleAu, page, pageSize. Le budget est comparé au loyer mensuel affiché à l'étudiant. Les données internes du bailleur, marges, références de stockage et annonces non publiées ne sont jamais exposées. Les variantes de photo, ETag et cache sont conformes aux règles déjà spécifiées. Le contrat détaillé est documenté dans [OpenAPI Public](04-api/public.openapi.yaml). Le corps de POST /public/messages et le rattachement à PERSONNE restent soumis à OPEN-050.

### 5.3 Domaine 2 — Authentication

| Méthode | Route | Fonction |
|---|---|---|
| POST | /auth/inscriptions/etudiants | Inscription étudiant |
| POST | /auth/sessions | Ouverture de session |
| GET | /auth/session | Consultation de la session courante |
| DELETE | /auth/session | Fermeture de session |
| POST | /auth/rattachements-demandes-visite/code | Demande d'envoi du code de rattachement |
| POST | /auth/rattachements-demandes-visite/verification | Vérification du code et rattachement autorisé |

Le code de rattachement est valable cinq minutes, autorise cinq tentatives au maximum et respecte les limites d'émission de DEC-008 ; aucun CAPTCHA n'est utilisé. L'identifiant et le mot de passe, la session et la protection CSRF suivent DEC-077. Les champs obligatoires d'AUTH-02, l'ouverture de session après inscription, le format du code et les limites d'échecs de connexion restent ouverts sous OPEN-049 ; la modification d'e-mail et les demandes multiples restent suivies dans OPEN-015. Contrat détaillé : [OpenAPI Authentication](04-api/authentication.openapi.yaml).

### 5.4 Domaine 3 — Student

| Méthode | Route | Fonction |
|---|---|---|
| POST | /visites/demandes | Déposer une demande de visite, avec ou sans session |
| GET | /etudiant/profil | Consulter le profil étudiant |
| PATCH | /etudiant/profil | Modifier le profil étudiant |
| GET | /etudiant/demandes-visite | Lister les demandes rattachées |
| GET | /etudiant/demandes-visite/{demandeVisiteId} | Consulter une demande |
| POST | /etudiant/demandes-visite/{demandeVisiteId}/choix-creneau | Choisir un créneau proposé |
| POST | /etudiant/demandes-visite/{demandeVisiteId}/autre-moment | Demander un autre moment |
| POST | /etudiant/demandes-visite/{demandeVisiteId}/annulation | Annuler avant confirmation définitive |
| POST | /etudiant/demandes-visite/{demandeVisiteId}/demande-annulation | Demander une annulation après confirmation |
| POST | /etudiant/demandes-visite/{demandeVisiteId}/avis | Déposer l'avis post-visite autorisé |

Contrat détaillé : [OpenAPI Student](04-api/student.openapi.yaml). Les champs du formulaire de visite restent soumis à OPEN-012 ; les champs modifiables du profil, les codes d'état et la saisie d'un autre moment restent soumis à OPEN-052 à OPEN-054. Le changement d'e-mail reste soumis à OPEN-015.

Les créneaux initiaux sont préparés par ZEYNA ; le bailleur donne sa réponse, puis ZEYNA relaie les choix à l'étudiant. La confirmation finale nécessite l'accord des deux parties sur le même créneau. L'avis n'est disponible qu'après confirmation explicite de la visite par ZEYNA conformément à DEC-073.

### 5.5 Domaine 4 — Landlord

| Méthode | Route | Fonction |
|---|---|---|
| GET | /bailleur/profil | Consulter le profil bailleur |
| PATCH | /bailleur/profil | Modifier le profil bailleur |
| GET | /bailleur/annonces | Lister les annonces du bailleur |
| POST | /bailleur/annonces | Créer un brouillon |
| GET | /bailleur/annonces/{annonceId} | Consulter une annonce |
| PATCH | /bailleur/annonces/{annonceId} | Modifier le brouillon autorisé |
| POST | /bailleur/annonces/{annonceId}/soumission | Soumettre l'annonce |
| POST | /bailleur/annonces/{annonceId}/versions-candidates | Créer une version candidate |
| PATCH | /bailleur/annonces/{annonceId}/versions-candidates/{versionId} | Modifier la version candidate |
| POST | /bailleur/annonces/{annonceId}/versions-candidates/{versionId}/soumission | Soumettre la version candidate |
| POST | /bailleur/annonces/{annonceId}/photos | Déposer une photo au format multipart |
| PATCH | /bailleur/annonces/{annonceId}/photos/{photoId}/ordre | Modifier l'ordre d'une photo |
| DELETE | /bailleur/annonces/{annonceId}/photos/{photoId} | Supprimer une photo selon les états autorisés |
| POST | /bailleur/logements/{logementId}/indisponibilite | Signaler une indisponibilité |
| POST | /bailleur/logements/{logementId}/suspension | Demander ou enregistrer une suspension selon le processus validé |
| POST | /bailleur/logements/{logementId}/remise-en-ligne | Demander la remise en ligne |
| GET | /bailleur/demandes-visite | Lister les demandes de visite concernées |
| GET | /bailleur/demandes-visite/{demandeVisiteId} | Consulter une demande de visite |
| POST | /bailleur/demandes-visite/{demandeVisiteId}/choix-creneau | Répondre aux créneaux transmis |
| POST | /bailleur/demandes-visite/{demandeVisiteId}/autres-disponibilites | Proposer d'autres disponibilités |
| POST | /bailleur/demandes-visite/{demandeVisiteId}/declinaison | Décliner selon les motifs autorisés |
| POST | /bailleur/demandes-visite/{demandeVisiteId}/reponse-au-choix-etudiant | Signaler une indisponibilité tardive selon DEC-069 |

Contrat détaillé : [OpenAPI Landlord](04-api/landlord.openapi.yaml). Les points de profil et de sélection des bâtiments restent soumis à OPEN-055 et OPEN-056.

Les échanges restent relayés par ZEYNA. Le bailleur ne clôture pas lui-même une demande de visite. Les contrôles du droit à proposer le logement sont réalisés pour chaque logement/version avant publication.

### 5.6 Domaine 5 — LandlordApplication

| Méthode | Route | Fonction |
|---|---|---|
| POST | /candidatures-bailleurs | Déposer une candidature bailleur |
| POST | /candidatures-bailleurs/{demandeId}/reexamen | Demander le réexamen autorisé |
| POST | /candidatures-bailleurs/activation | Activer le compte après acceptation |

Une candidature associée à un compte étudiant réutilise sa PERSONNE et son compte ; le profil étudiant reste actif pendant l'instruction. Une demande de réexamen motivée est possible une seule fois après un refus, distinctement d'une nouvelle candidature (DEC-051/052). Après approbation définitive, le profil étudiant est clôturé et le profil bailleur est activé sur le même compte (DEC-058). Les candidatures anonymes n'activent aucun compte au dépôt. La continuité d'identité des candidatures sans compte et leur activation après acceptation restent ouvertes dans OPEN-058/059. Contrat détaillé : [OpenAPI LandlordApplication](04-api/landlord-application.openapi.yaml).

### 5.7 Domaine 6 — Administration

**Tableau de bord et files de travail**

| Méthode | Route |
|---|---|
| GET | /admin/tableau-de-bord |
| GET | /admin/candidatures-bailleurs |
| GET | /admin/annonces |
| GET | /admin/demandes-visite |

**Candidatures bailleurs et réexamens**

| Méthode | Route |
|---|---|
| GET | /admin/candidatures-bailleurs/{demandeId} |
| POST | /admin/candidatures-bailleurs/{demandeId}/prise-en-charge |
| POST | /admin/candidatures-bailleurs/{demandeId}/decision |
| POST | /admin/reexamens-candidatures-bailleurs/{reexamenId}/decision |

**Modération des annonces**

| Méthode | Route |
|---|---|
| GET | /admin/annonces/{annonceId} |
| GET | /admin/annonces/{annonceId}/versions/{versionId} |
| POST | /admin/annonces/{annonceId}/versions/{versionId}/prise-en-charge |
| POST | /admin/annonces/{annonceId}/versions/{versionId}/controle-droit |
| POST | /admin/annonces/{annonceId}/versions/{versionId}/controle-loyer |
| POST | /admin/annonces/{annonceId}/versions/{versionId}/controle-caution |
| POST | /admin/annonces/{annonceId}/versions/{versionId}/decision-moderation |
| POST | /admin/annonces/{annonceId}/retrait |

**Demandes de visite et médiation**

| Méthode | Route |
|---|---|
| GET | /admin/demandes-visite/{demandeVisiteId} |
| POST | /admin/demandes-visite/{demandeVisiteId}/creneaux-initiaux |
| POST | /admin/demandes-visite/{demandeVisiteId}/transmission-creneaux-etudiant |
| POST | /admin/demandes-visite/{demandeVisiteId}/echanges |
| POST | /admin/demandes-visite/{demandeVisiteId}/notes-internes |
| POST | /admin/demandes-visite/{demandeVisiteId}/cloture |
| POST | /admin/demandes-visite/{demandeVisiteId}/visite-effectuee |

Les opérations locatives, financières, de réclamation et de notification restent exposées par leurs domaines propriétaires ; Administration ne duplique pas leurs commandes métier.

### 5.8 Domaine 7 — Rental

**Demandes de location**

| Méthode | Route |
|---|---|
| POST | /demandes-location |
| GET | /admin/demandes-location |
| GET | /admin/demandes-location/{demandeLocationId} |
| POST | /admin/demandes-location/{demandeLocationId}/echanges |
| POST | /admin/demandes-location/{demandeLocationId}/decision |

**Locations et entrée dans les lieux**

| Méthode | Route |
|---|---|
| GET | /admin/locations |
| GET | /admin/locations/{locationId} |
| POST | /admin/locations/{locationId}/confirmation-entree |

**Contrat**

| Méthode | Route |
|---|---|
| GET | /admin/locations/{locationId}/contrat |
| POST | /admin/locations/{locationId}/contrat/generation |
| GET | /admin/locations/{locationId}/contrat/versions/{versionId}/pdf |

**Échéancier de loyer**

| Méthode | Route |
|---|---|
| GET | /admin/locations/{locationId}/echeances-loyer |

Le serveur dérive les prix et montants des données métier publiées et acceptées ; le client ne peut pas imposer un loyer ou une caution instantanée. Les décisions, états de location, signatures, génération d'échéancier, prorata et règles de période ne doivent pas être figés avant la résolution des OPEN-022 à OPEN-028.

### 5.9 Domaine 8 — Finance

| Méthode | Route | Fonction |
|---|---|---|
| GET | /admin/mouvements-financiers | Liste et filtres du registre |
| GET | /admin/mouvements-financiers/{mouvementId} | Détail d'un mouvement |
| POST | /admin/mouvements-financiers/{mouvementId}/enregistrement | Enregistrer l'exécution constatée d'un mouvement |
| GET | /admin/locations/{locationId}/caution | Consulter la caution et ses échéances |
| GET | /admin/sorties-location/{sortieLocationId}/retenues | Consulter les retenues |
| POST | /bailleur/sorties-location/{sortieLocationId}/retenues | Proposer une retenue |
| POST | /admin/retenues-caution/{retenueId}/decision | Décider d'une retenue |

Les circuits du loyer et de la caution suivent DEC-014, DEC-059 et DEC-076. La déclaration d'un paiement de loyer direct au bailleur ne reçoit pas de route dédiée tant qu'OPEN-031 n'est pas résolu. Les corrections, annulations, preuves, délais et rapprochements suivent OPEN-029 à OPEN-034. Les opérations réelles restent bloquées en production avant OPEN-045. Le contrat détaillé est documenté dans [OpenAPI Finance](04-api/finance.openapi.yaml).

### 5.10 Domaine 9 — Complaints

| Méthode | Route | Fonction |
|---|---|---|
| GET | /admin/reclamations | Liste, recherche et filtres |
| POST | /admin/reclamations | Saisie manuelle par ZEYNA |
| GET | /admin/reclamations/{reclamationId} | Détail du dossier |
| POST | /admin/reclamations/{reclamationId}/prise-en-charge | Prise en charge |
| POST | /admin/reclamations/{reclamationId}/echanges | Échange médiatisé |
| POST | /admin/reclamations/{reclamationId}/notes-internes | Note interne |
| POST | /admin/reclamations/{reclamationId}/decision | Enregistrer une décision |
| POST | /admin/reclamations/{reclamationId}/cloture | Clôturer le dossier |

La saisie est réalisée par ZEYNA à partir d'un signalement externe. Les types, transitions, conditions de clôture, réouverture et pièces restent soumis à OPEN-035 à OPEN-037. Le contrat détaillé est documenté dans [OpenAPI Complaints](04-api/complaints.openapi.yaml).

### 5.11 Domaine 10 — Notifications

**Modèles**

| Méthode | Route |
|---|---|
| GET | /admin/notifications/modeles |
| GET | /admin/notifications/modeles/{modeleId} |
| POST | /admin/notifications/modeles/{modeleId}/versions |
| POST | /admin/notifications/modeles/{modeleId}/desactivation |
| POST | /admin/notifications/modeles/{modeleId}/tests |

**Journal et tentatives**

| Méthode | Route |
|---|---|
| GET | /admin/notifications/envois |
| GET | /admin/notifications/envois/{notificationId} |
| POST | /admin/notifications/envois/{notificationId}/tentatives/{tentativeId}/verification |
| POST | /admin/notifications/envois/{notificationId}/tentatives/{tentativeId}/renvoi |
| POST | /admin/notifications/relances-sans-reponse | Relance manuelle sur un dossier éligible |

Les neuf modèles actifs, les quatre variables autorisées, les statuts normalisés, l'idempotence et les règles de reprise suivent DEC-074/075. Les fournisseurs ne sont pas sélectionnés. OPEN-020 reste applicable à la conservation. Le contrat détaillé est documenté dans [OpenAPI Notifications](04-api/notifications.openapi.yaml).

## 6. Séparation des responsabilités entre équipes

Les deux membres de l'équipe travaillent sur des périmètres distincts. Aucun membre ne modifie le domaine attribué à l'autre, même si une modification voisine semble nécessaire.

### 6.1 Architecte

- Maintient ce plan, les décisions et la cohérence du contrat API.
- Signale les incompatibilités entre spécifications, MLD, MPD et contrats.
- Ne développe pas l'application et ne modifie pas le backend ou le frontend.

### 6.2 Développeur backend

- Travaille exclusivement sur l'API, les services métier, le worker, les accès aux données et les migrations approuvées.
- Suit le contrat API et le modèle validés.
- Valide les entrées, contrôle les autorisations, gère les erreurs et protège les secrets.
- Lance les tests pertinents et vérifie le fonctionnement.
- Signale tout besoin de modification du plan avant de dévier du contrat.
- Termine chaque intervention par la liste des fichiers backend modifiés.

### 6.3 Développeur frontend

- Travaille exclusivement sur l'application React.
- Consomme le client généré depuis OpenAPI.
- Respecte les écrans et variables du Design System Figma.
- Implémente les états de chargement, erreur, absence de données et succès.
- Rend les interfaces accessibles et adaptées aux formats requis.
- Ne modifie pas le backend, les migrations ou les services API.
- Signale les routes, champs ou comportements manquants au lieu de les inventer.
- Termine chaque intervention par la liste des fichiers frontend modifiés.

### 6.4 Testeur

- Vérifie les critères d'acceptation sans ajouter de fonctionnalités.
- Exécute les tests API, intégration, interface et parcours pertinents.
- Documente les étapes de reproduction et les résultats.
- Ne modifie pas le code métier pendant la phase de vérification ; les anomalies sont transmises au responsable du périmètre concerné.

### 6.5 Relecteur

- Effectue une revue en lecture seule.
- Classe chaque constat en bloquant, important ou mineur.
- Vérifie le périmètre, les contrats, la sécurité, la cohérence des données et les critères d'acceptation.
- Déclare « Validé » lorsqu'aucun point bloquant ne subsiste.

### 6.6 Chef d'orchestre

Ordre de passage : architecte → validation du plan/contrat → backend et frontend selon leurs tâches séparées → testeur → relecteur. Deux cycles de correction au maximum avant une nouvelle décision d'architecture.

## 7. Tâches ordonnées et critères d'acceptation

Les tâches suivantes constituent l'ordre de réalisation. Une tâche ne commence que lorsque ses prérequis sont satisfaits et que le livrable précédent a été relu.

### T0 — Fermer les décisions préalables et harmoniser les références

**Travail :**
- Confirmer les arbitrages encore bloquants pour les parcours concernés.
- Corriger les incohérences documentaires, notamment la référence résiduelle à Prisma dans .env.example, pour correspondre à Drizzle.
- Vérifier les mentions CAPTCHA et les harmoniser avec l'exclusion validée de la V1.0.
- Confirmer les versions compatibles, le gestionnaire de paquets et l'organisation des workspaces avant le bootstrap.
- Prototyper le flux unique OpenAPI → schémas Zod d'exécution + client TypeScript, puis vérifier les cas représentatifs avant de verrouiller le générateur et sa version.

**Critères d'acceptation :**
- Les documents de référence ne se contredisent pas.
- Les points ouverts sont listés avec leur responsable et leur condition de clôture.
- Aucun choix technique non validé n'est présenté comme acquis.
- Les versions et outils retenus sont compatibles et verrouillables.
- Les contrats OpenAPI sont la source contractuelle unique.
- Le prototype du générateur passe les tests de compatibilité représentatifs ; la version et la configuration du générateur sont documentées et verrouillables.
- Les schémas Zod backend et le client frontend sont générés depuis les contrats, sans duplication manuelle non contrôlée.

### T1 — Initialiser la structure technique commune

**Travail :**
- Définir le workspace et la séparation frontend, API, worker et packages partagés.
- Préparer les scripts de développement, build, lint, typecheck et test.
- Harmoniser les fichiers d'environnement et les exemples sans secret.
- Préparer Docker Compose pour PostgreSQL et les services locaux nécessaires.

**Critères d'acceptation :**
- Les applications et processus peuvent être installés et exécutés séparément.
- Les commandes communes sont documentées et reproductibles.
- Les secrets ne sont pas suivis par Git.
- Le service PostgreSQL est sain et accessible via la configuration locale.
- Aucun écran ou endpoint métier n'est encore implémenté dans cette tâche.

### T2 — Implémenter la base relationnelle selon MPD

**Travail :**
- Traduire les 52 relations, clés et contraintes du MPD dans Drizzle.
- Définir les types UUID, BIGINT, DATE, TIMESTAMPTZ, NUMERIC et JSONB conformément au MPD.
- Résoudre les précisions numériques et types encore ouverts avant leur DDL.
- Produire les migrations versionnées ; relire le SQL généré avant application.
- Séparer les privilèges de migration et d'exécution.

**Critères d'acceptation :**
- Les relations, clés primaires et clés étrangères correspondent au MLD.
- Les contraintes uniques, composites, partielles et CHECK prévues sont présentes lorsque leurs prédicats sont fixés.
- Les montants ne sont jamais stockés en flottant.
- Les dates civiles restent de type DATE.
- Les cycles de référence sont gérés dans une transaction.
- Les migrations sont versionnées et exécutables sur une base vierge.
- Aucun élément provisoire n'est activé sans arbitrage.

### T3 — Mettre en place le socle API transverse

**Travail :**
- Initialiser NestJS avec NodeAdapter et l'organisation modulaire par domaine.
- Intégrer les schémas Zod générés depuis OpenAPI et le client TypeScript généré depuis les mêmes contrats.
- Appliquer les conventions communes de réponse, erreur RFC 9457, validation, journalisation et configuration.
- Implémenter la session cookie httpOnly, les contrôles d'accès et la protection CSRF décidée.
- Mettre en place les tests du socle et les mécanismes d'identifiant de requête.

**Critères d'acceptation :**
- Les contrats OpenAPI versionnés restent la source contractuelle unique.
- Les schémas Zod backend et le client TypeScript frontend sont générés de manière reproductible depuis ces contrats.
- Les fichiers générés ne sont jamais édités manuellement ; leur régénération ne produit aucune dérive contractuelle.
- Les erreurs respectent le format commun sans fuite de données sensibles.
- Les routes privées refusent les sessions absentes ou non autorisées.
- Les accès administrateur exigent une affectation active.
- Le cookie de session respecte __Host-zeyna_session, Secure, HttpOnly, SameSite=Lax, Path=/ et l'absence de Domain ; les expirations absolue (12 h) et d'inactivité (30 min), la rotation et la révocation sont testées.
- Toute mutation authentifiée exige un jeton CSRF valide ; l'inscription et la connexion vérifient l'origine autorisée.
- Les conventions date, instant et montant sont testées.

### T4 — Domaine Public

**Travail :**
- Implémenter liste, filtres, détail, messages publics et délivrance des photos.
- Contrôler la visibilité des annonces et le filtrage des données publiques.
- Appliquer les variantes de photos, ETag et cache validés.

**Critères d'acceptation :**
- Seules les versions publiées, visibles et disponibles sont présentées.
- Les filtres appliquent les règles de prix et de disponibilité prévues.
- Aucune donnée privée ou marge interne n'est exposée.
- Les photos sont délivrées par les variantes prévues et respectent les règles HTTP.
- Les tests couvrent résultat vide, pagination, annonce inconnue et photo inconnue.

### T5 — Domaine Authentication

**Travail :**
- Implémenter inscription, ouverture/consultation/fermeture de session et rattachement sécurisé des demandes de visite.
- Appliquer les règles de compte, profil et rôle.
- Mettre en place les limites d'émission et de vérification des codes e-mail.
- Appliquer la politique de session et de sécurité validée.

**Critères d'acceptation :**
- Une PERSONNE ne peut pas posséder deux comptes.
- L'identifiant de connexion est unique et indépendant de l'e-mail et du téléphone.
- Les règles de profil actif et d'exclusivité ADMINISTRATEUR sont testées.
- Un code expiré, déjà consommé ou au-delà des tentatives est refusé.
- Aucun CAPTCHA n'est demandé ; les anciennes dispositions CAPTCHA de DEC-008 à DEC-010 sont remplacées pour la V1.0 par DEC-077.
- Les tests couvrent les accès non authentifiés, les sessions expirées et les refus d'accès.

### T6 — Domaines Student et LandlordApplication

**Travail :**
- Implémenter demandes de visite avec et sans session.
- Implémenter profil étudiant, consultation des demandes, choix de créneau, autre moment, annulation et avis post-visite.
- Implémenter candidature bailleur, réexamen et activation.
- Appliquer le rattachement sécurisé et le passage étudiant vers bailleur après approbation.

**Critères d'acceptation :**
- Une demande de visite sans compte reste accessible uniquement après rattachement sécurisé.
- Une seule demande active est autorisée par personne et version publiée.
- Les créneaux ne sont confirmés que lorsque l'étudiant et le bailleur ont validé le même créneau, avec médiation ZEYNA.
- L'avis n'est accessible qu'après confirmation explicite de visite par ZEYNA.
- Le réexamen initial respecte son unicité.
- L'approbation réutilise le compte existant lorsqu'il existe.

### T7 — Domaine Landlord et publication des annonces

**Travail :**
- Implémenter profil bailleur, brouillons, versions candidates, soumission et dépôt/ordre/suppression des photos.
- Implémenter les opérations de disponibilité prévues.
- Appliquer le contrôle du droit par logement/version et les contrôles de modération.
- Implémenter la lecture et les réponses bailleur aux demandes de visite.

**Critères d'acceptation :**
- Une annonce ne peut être publiée sans les contrôles obligatoires favorables.
- Une version candidate ne remplace pas la version publiée avant décision.
- Les contraintes de photos sont appliquées (nombre, formats, taille et dimensions validées).
- Les photos ne sont pas altérées de façon trompeuse.
- Le bailleur ne peut modifier que ses ressources et les états modifiables.
- Les échanges de visite passent exclusivement par ZEYNA.

### T8 — Domaine Administration

**Travail :**
- Implémenter tableau de bord et files de travail.
- Implémenter prise en charge, contrôles du droit, du loyer et de la caution, décisions de modération et retrait.
- Implémenter la préparation des créneaux, la transmission, les échanges, notes internes, clôture et confirmation explicite de visite effectuée.

**Critères d'acceptation :**
- Toutes les opérations sont réservées aux administrateurs actifs.
- L'auteur et l'instant de chaque action sensible sont enregistrés.
- Les contrôles et décisions ne peuvent pas être remplacés par un simple changement de statut côté client.
- La confirmation de visite est explicite et historisée.
- Les notes internes ne sont jamais accessibles aux utilisateurs externes.

### T9 — Domaine Rental

**Travail :**
- Implémenter demandes de location, files admin, échanges et décisions après clôture d'OPEN-022 à OPEN-025.
- Implémenter création/consultation de la location et confirmation d'entrée.
- Implémenter contrats et versions après clôture d'OPEN-026 et OPEN-027.
- Implémenter échéancier et suivi après clôture d'OPEN-028.

**Critères d'acceptation :**
- Une demande acceptée produit au maximum une location.
- La location reprend le même étudiant et le même logement que la demande acceptée.
- Les prix et instantanés proviennent du serveur et des données métier de référence.
- Les versions de contrat sont conservées et leur PDF est contrôlé.
- Les échéances respectent le calendrier et les règles de prorata formellement arbitrés.
- Aucun mécanisme de signature ou état non décidé n'est inventé.

### T10 — Domaine Finance

**Travail :**
- Implémenter consultation du registre et détail d'un mouvement.
- Implémenter l'enregistrement des mouvements et leurs preuves après clôture des OPEN-029 et OPEN-030.
- Implémenter la caution, ses échéances, les retenues et les mouvements de sortie après clôture des OPEN-019 et OPEN-032 à OPEN-034.
- Implémenter le suivi du paiement direct uniquement après clôture d'OPEN-031.
- Garder les opérations réelles désactivées en production jusqu'à OPEN-045.

**Critères d'acceptation :**
- Le circuit du loyer dépend de la marge conformément à DEC-014.
- Le loyer à marge nulle n'est jamais enregistré comme encaissement ZEYNA.
- La caution passe toujours par ZEYNA.
- La caution de base et la marge de caution sont distinctes.
- La marge de caution n'entre pas dans le montant restituable à l'étudiant.
- Une retenue réduit la base restituable uniquement après décision ZEYNA.
- La remise du bailleur à ZEYNA et la restitution de ZEYNA à l'étudiant sont deux mouvements distincts.
- Doublons, corrections, preuves et rapprochements sont testés.
- Les opérations financières réelles restent bloquées en production avant le feu vert de conformité.

### T11 — Domaine Complaints

**Travail :**
- Implémenter la saisie manuelle par ZEYNA, liste, filtres, détail, prise en charge, échanges médiatisés et notes internes.
- Implémenter décisions, clôture et réouverture uniquement après arbitrage d'OPEN-035.
- N'activer les pièces qu'après décision sur OPEN-037.

**Critères d'acceptation :**
- La création n'est pas accessible comme formulaire public étudiant/bailleur.
- La personne concernée et le contexte facultatif unique sont vérifiés.
- Les transitions et décisions respectent le cycle validé.
- Les notes internes ne sont jamais visibles à l'extérieur.
- Les échanges passent par ZEYNA.
- La clôture conserve intégralement l'historique.

### T12 — Domaine Notifications et Worker

**Travail :**
- Initialiser le worker pg-boss et le traitement des tâches.
- Implémenter les neuf modèles actifs, leurs versions et contenus.
- Implémenter création de notifications logiques, tentatives par canal, journal, vérification fournisseur et renvoi manuel.
- Sélectionner/configurer les fournisseurs après validation technique et opérationnelle.
- Conserver les restrictions d'export et les règles de confidentialité.

**Critères d'acceptation :**
- Les neuf modèles actifs correspondent à DEC-074 ; « Visite effectuée » et SMS restent désactivés.
- Les tests de modèle sont envoyés uniquement à l'administrateur déclencheur.
- Une notification conserve son modèle/version, destinataire, destination et contenu final.
- Les statuts n'affirment jamais une remise ou lecture non confirmée.
- Aucune reprise automatique n'est exécutée.
- Le renvoi manuel exige un échec définitif confirmé.
- Les clés d'idempotence empêchent les notifications et tentatives dupliquées.
- Le worker peut rejouer une tâche sans produire d'effet métier en double.

### T13 — Intégration frontend par parcours

**Travail :**
- Intégrer les écrans publics, étudiant, bailleur et back-office en consommant le client OpenAPI généré.
- Appliquer les composants et variables du Design System Figma.
- Mettre en place navigation, formulaires, retours d'erreur, états vides, chargement et succès.
- Appliquer les variantes responsive prévues par l'inventaire Figma et les décisions OPEN-009/043.

**Critères d'acceptation :**
- Aucun accès direct à PostgreSQL depuis le navigateur.
- Les actions affichées sont autorisées par l'API et cohérentes avec l'état métier.
- Les écrans possèdent des états de chargement, erreur et absence de données.
- Les formulaires affichent les erreurs de validation compréhensibles et accessibles.
- Les parcours respectent les maquettes et ne créent pas de communication directe étudiant–bailleur.
- Les formats d'affichage Desktop/Tablette/Mobile suivent le périmètre confirmé.

### T14 — Vérification complète, sécurité et recette

**Travail :**
- Exécuter tests unitaires, tests d'intégration PostgreSQL, tests API, tests frontend et tests de parcours critiques.
- Vérifier autorisations, cloisonnement des données, validation des entrées, fichiers, sessions, CSRF et journalisation.
- Tester les migrations depuis une base vide et depuis la version précédente.
- Exécuter les tests de concurrence/idempotence sur visites, candidatures, mouvements et notifications.
- Réaliser la revue lecture seule et corriger les constats.

**Critères d'acceptation :**
- Tous les critères d'acceptation des domaines livrés passent.
- Les migrations peuvent être appliquées de manière reproductible.
- Aucun secret ni donnée personnelle sensible n'apparaît dans les logs ou exports non autorisés.
- Les tests négatifs d'accès et de validation passent.
- Les mouvements financiers réels restent désactivés tant qu'OPEN-045 n'est pas clôturé.
- Le testeur fournit un rapport reproductible ; le relecteur ne relève aucun blocage.

### T15 — Préparation de mise en production

**Travail :**
- Finaliser configuration des environnements, sauvegardes, supervision et procédure de restauration.
- Sélectionner et configurer les fournisseurs de notification.
- Valider juridiquement, comptablement, fiscalement et réglementairement les opérations concernées.
- Préparer la procédure de déploiement et de retour arrière.

**Critères d'acceptation :**
- Les secrets sont injectés depuis une configuration sécurisée.
- Sauvegarde et restauration sont testées.
- Les migrations de production sont relues et exécutées selon une procédure contrôlée.
- Les fournisseurs de communication sont testés sur leurs capacités réelles.
- Les opérations financières réelles ne sont activées qu'après clôture formelle d'OPEN-045.
- Aucun point bloquant de sécurité, conformité ou recette ne subsiste.

## 8. Points ouverts et garde-fous

Les points suivants ne sont pas clos par la validation des routes API. Ils restent des conditions de conception ou de réalisation pour les fonctionnalités concernées.

| Référence | Sujet | Effet sur le plan |
|---|---|---|
| OPEN-003 / OPEN-004 | Motifs, suspensions, réactivation et réexamens bailleurs | Fixer les vocabulaires et transitions avant finalisation de la modération |
| OPEN-008 | Coordonnées officielles ZEYNA | Nécessaire aux pages publiques et communications |
| OPEN-009 / OPEN-043 | Responsive du back-office et écrans sans variantes Figma | Confirmer les formats opérables et les écarts frontend |
| OPEN-016 | Pièces exactes et vérifications du droit de proposer un logement | Conserver le contrôle humain ; ne pas stocker des copies sensibles non validées |
| OPEN-017 | Calendrier de jours ouvrables pour la modération | Définir les délais calculés et leur affichage |
| OPEN-018 | Profils techniques des photos | Fixer compression, dimensions et variantes définitives |
| OPEN-019 | Régime juridique de la caution et assiette de sa marge | Bloque les règles de contrôle et le traitement réel de la caution |
| OPEN-020 | Durées de conservation et accès | Bloque les politiques définitives d'archivage, export et purge |
| OPEN-021 | Champs d'annonce nécessitant une nouvelle vérification | Fixer les transitions de version et le comportement du catalogue |
| OPEN-022 à OPEN-028 | Demande de location, pièces, candidatures multiples, décisions, contrat, signature et calendrier | Bloque les parties correspondantes de Rental |
| OPEN-029 à OPEN-034 | Preuves, corrections, reversements, paiement direct, caution, retenues et restitution | Bloque les opérations financières correspondantes |
| OPEN-035 à OPEN-037 | Cycle de réclamation, saisie/personne et pièces | Bloque la finalisation des décisions et fichiers de Complaints |
| OPEN-045 | Conformité juridique, comptable, fiscale, réglementaire et protection des données | Prérequis à toute activation de flux financiers réels en production |
| OPEN-050 | Résolu par DEC-083 | Aucun |
| OPEN-051 | Structure typée des caractéristiques et équipements d'annonce | Finaliser equipementsCaracteristiques dans le contrat Public avant génération du client TypeScript |
| OPEN-052 | Champs modifiables du profil étudiant | Finaliser les champs PATCH de LOC-03, sans autoriser le changement d'e-mail avant OPEN-015 |
| OPEN-053 | Codes d'état des demandes de visite | Demandes fixées par DEC-079 ; stabiliser les états des créneaux |
| OPEN-054 | Saisie d'une demande d'autre moment | Confirmer si l'étudiant indique ses disponibilités en texte libre ou en données structurées |
| OPEN-055 | Champs modifiables du profil bailleur | Confirmer les champs modifiables du profil bailleur ; le changement d'e-mail reste soumis à OPEN-015 |
| OPEN-056 | Consultation des bâtiments réutilisables | Décider si une route GET dédiée est nécessaire pour sélectionner les bâtiments liés aux logements du bailleur |
| OPEN-057 | Format des autres disponibilités du bailleur | Confirmer les champs et la structure de saisie des disponibilités avant de figer ce contrat |
| OPEN-058 | Continuité d'identité des candidatures bailleur sans compte | Définir le rattachement des demandes successives et le contrôle d'accès d'un candidat sans compte |
| OPEN-059 | Activation initiale après acceptation sans compte | Définir le contrôle d'accès au dossier accepté et la création initiale des identifiants |
| OPEN-060 | Champs et validations du formulaire PRO-01 | Confirmer les champs obligatoires et les contraintes du formulaire de candidature |
| OPEN-061 | Variables contextuelles pour le test des modèles | Définir comment fournir logement, créneaux et référence au test sans créer de notification métier ni envoyer à un tiers |
| OPEN-062 | Export du journal des notifications | Déterminer si l'export est produit côté client ou par une route API dédiée, ainsi que son format et les champs autorisés |

Les entités PIECE_DEMANDE_LOCATION, DECLARATION_PAIEMENT_DIRECT et PIECE_RECLAMATION restent provisoires selon les points ouverts correspondants. Leur présence dans le MLD ne vaut pas autorisation de collecte ni d'activation.

Les fournisseurs WhatsApp et e-mail ne sont pas encore sélectionnés. Les durées de conservation des notifications et des journaux restent soumises à OPEN-020.

## 9. Questions techniques à confirmer avant le bootstrap

Les choix suivants ne sont pas figés dans les références techniques consultées et ne doivent pas être devinés :

1. Gestionnaire de paquets et workspaces : décidés par [ADR-002](adr/ADR-002-workspace.md).
2. Versions exactes compatibles de Node.js, NestJS, NodeAdapter, Zod, intégration OpenAPI, Drizzle, pg-boss et React.
3. Forme commune de l'enveloppe de pagination et règles de tri.
4. Limites contre les échecs répétés de connexion, format exact du code e-mail et champs personnels obligatoires d'AUTH-02, y compris la décision d'ouvrir automatiquement une session après inscription (OPEN-049).
5. Choix du fournisseur de stockage S3 compatible et des fournisseurs WhatsApp/e-mail.
6. Valeurs de précision NUMERIC(p,s) et structure physique de justificatif_droit_proposition.dates_utiles, selon le MPD.
7. Mécanisme applicatif de génération UUID.
8. Stratégie précise de pré-rendu et d'hébergement des pages publiques.
9. Prototype et sélection finale du générateur OpenAPI → Zod/client TypeScript : vérifier la compatibilité avec les dix contrats, les schémas multipart, les réponses d'erreur, les paramètres, la sécurité, les références partagées et la sémantique `additionalProperties`, puis verrouiller une version compatible. Le principe d'une source contractuelle unique OpenAPI est retenu.

Ces choix doivent être arbitrés, documentés et vérifiés par compatibilité avant l'installation des dépendances. Ils ne modifient pas le périmètre fonctionnel.

## 10. Conditions de passage à l'implémentation

Le démarrage du développement métier est autorisé uniquement lorsque :

- le présent plan a été relu et validé ;
- les contrats OpenAPI détaillés nécessaires au lot sont rédigés et validés ;
- les points ouverts bloquants pour ce lot sont résolus ou explicitement exclus de son périmètre ;
- le schéma Drizzle et les migrations du lot sont alignés sur le MPD ;
- le backend et le frontend ont reçu les mêmes contrats et critères d'acceptation ;
- chaque membre connaît son périmètre et ne modifie pas le travail de l'autre.

Le backend et le frontend peuvent ensuite avancer en parallèle uniquement sur des contrats stabilisés. Une divergence doit être signalée à l'architecte ; elle ne doit pas être corrigée unilatéralement dans le périmètre de l'autre membre.

---

## Références du dépôt

- [Périmètre MVP V1.0](01-cadrage/perimetre-mvp-v1.md)
- [Journal des décisions](01-cadrage/decision-log.md)
- [Points à arbitrer](02-specifications/points-a-arbitrer.md)
- [MCD complet V1.0](03-modelisation/mcd-mvp-complet-v1.md)
- [MLD V1.0](03-modelisation/mld-mvp-v1.md)
- [MPD V1.0](03-modelisation/mpd-mvp-v1.md)
- [Spécification des paiements et cautions](02-specifications/processus-paiements-et-caution.md)
- [Spécification des réclamations et incidents](02-specifications/processus-reclamations-et-incidents.md)
- [Spécification des notifications](02-specifications/processus-notifications.md)
- [Méthode de contribution](CONTRIBUTING.md)
- [Contrat OpenAPI Authentication](04-api/authentication.openapi.yaml)
- [Contrat OpenAPI Public](04-api/public.openapi.yaml)
- [Contrat OpenAPI Student](04-api/student.openapi.yaml)
- [Contrat OpenAPI Landlord](04-api/landlord.openapi.yaml)
- [Contrat OpenAPI LandlordApplication](04-api/landlord-application.openapi.yaml)
- [Contrat OpenAPI Administration](04-api/admin.openapi.yaml)
- [Contrat OpenAPI Rental](04-api/rental.openapi.yaml)
- [Contrat OpenAPI Finance](04-api/finance.openapi.yaml)
- [Contrat OpenAPI Complaints](04-api/complaints.openapi.yaml)
- [Contrat OpenAPI Notifications](04-api/notifications.openapi.yaml)
- [Revue transversale des contrats API](04-api/revue-transversale.md)
