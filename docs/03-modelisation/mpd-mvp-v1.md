# Modèle physique de données — MVP V1.0 de ZEYNA

**Référence :** MPD-MVP-001  
**Version :** 1.0  
**Date :** 22 décembre 2026  
**Statut :** Référence de conception physique validée pour le MVP V1.0. Les précisions explicitement signalées comme ouvertes ne sont pas réputées arbitrées.  
**MCD source :** [MCD-MVP-002 v3.9](./mcd-mvp-complet-v1.md)  
**MLD source :** [MLD-MVP-001 v0.12](./mld-mvp-v1.md)  
**SGBD :** PostgreSQL  
**Schéma :** `public`

## 1. Objet et portée

Ce document fixe la traduction physique du MLD-MVP-001 v0.12 pour PostgreSQL. Il rassemble les choix techniques validés pendant la revue de modélisation : conventions de nommage, types de colonnes, intégrité référentielle, unicités, dates, montants, données structurées, stockage des fichiers, transactions, migrations et privilèges.

Le modèle conserve strictement les **52 relations** du MLD, réparties en neuf domaines. Il n'ajoute ni table, ni colonne, ni parcours, ni règle métier.

Les décisions métier et les points ouverts restent gouvernés par le journal des décisions et le registre des points à arbitrer. La présente validation physique :
- ne clôt aucun point ouvert ;
- n'active aucune entité ou collecte provisoire ;
- n'autorise aucune opération financière réelle ;
- ne constitue pas un script SQL, un schéma Drizzle implémenté ou une migration ;
- ne démarre pas l'implémentation.

Le MLD reste la référence pour les noms des relations, attributs, PK, FK et cardinalités. En cas de différence de formulation, le MLD prévaut pour la structure logique ; le présent document prévaut pour les choix physiques expressément validés.

## 2. Inventaire physique

| Domaine | Relations | Nombre |
|---|---|---:|
| Identité, comptes et autorisations | PERSONNE, COMPTE, PROFIL_COMPTE, ROLE_INTERNE, AFFECTATION_ROLE_INTERNE, CODE_VERIFICATION_EMAIL, EVENEMENT_SECURITE | 7 |
| Candidature et validation du bailleur | DEMANDE_BAILLEUR, REEXAMEN_DEMANDE_BAILLEUR, CONTROLE_DROIT_PROPOSITION, JUSTIFICATIF_DROIT_PROPOSITION | 4 |
| Bâtiments, logements et annonces | ENSEMBLE_IMMOBILIER, BATIMENT, LOGEMENT, ANNONCE, VERSION_ANNONCE, PHOTO_ANNONCE, DECISION_MODERATION, CONTROLE_LOYER, REFERENCE_COMPARAISON_LOYER, CONTROLE_CAUTION | 10 |
| Visites, médiation et avis | DEMANDE_VISITE, CRENEAU_VISITE, AVIS_POST_VISITE, MESSAGE_CONTACT, ECHANGE_MEDIATION, NOTE_INTERNE_VISITE | 6 |
| Demande de location et décision | DEMANDE_LOCATION, PIECE_DEMANDE_LOCATION, DECISION_DEMANDE_LOCATION | 3 |
| Location, contrat et échéances | LOCATION, CONTRAT_LOCATION, VERSION_CONTRAT, SIGNATURE_CONTRAT, ECHEANCE_LOYER, DECLARATION_PAIEMENT_DIRECT | 6 |
| Caution et mouvements financiers | CAUTION_LOCATION, ECHEANCE_CAUTION, MOUVEMENT_FINANCIER, RETENUE_CAUTION, JUSTIFICATIF_RETENUE, SORTIE_LOCATION | 6 |
| Réclamations et incidents | RECLAMATION, PIECE_RECLAMATION, NOTE_INTERNE_RECLAMATION | 3 |
| Notifications et historique | MODELE_NOTIFICATION, VERSION_MODELE_NOTIFICATION, CONTENU_MODELE_NOTIFICATION, EVENEMENT_METIER, NOTIFICATION, TENTATIVE_ENVOI_NOTIFICATION, NOTE_INTERNE_SORTIE | 7 |
| **Total** | **52 relations** | **52** |

Le MLD correspondant déclare 52 clés primaires et 118 références de clés étrangères. Ces références sont reprises sans modification.

## 3. Configuration PostgreSQL

| Élément | Choix retenu |
|---|---|
| Base relationnelle | PostgreSQL, base unique pour les données relationnelles du produit |
| Schéma | `public` |
| Encodage | `UTF8` |
| Fuseau horaire PostgreSQL | `UTC` |
| Fuseau d'affichage applicatif | `Africa/Dakar`, selon le contexte d'affichage |
| Collation | Celle de l'environnement PostgreSQL ; aucune collation linguistique supplémentaire imposée |
| Extensions | Aucune extension PostgreSQL supplémentaire prévue pour le MVP |
| Partitionnement | Aucune table partitionnée au lancement |
| Données binaires | Stockage objet compatible S3, séparé de PostgreSQL |

Les instants sont enregistrés en UTC. L'application assure leur présentation dans le fuseau pertinent. Les dates civiles ne sont pas converties en instants.

Aucune extension de génération UUID ni extension géospatiale n'est imposée. Le mécanisme de génération des UUID doit être défini dans la conception d'implémentation, sans introduire de dépendance PostgreSQL non validée.

## 4. Conventions de nommage

- Schéma : `public`.
- Tables et colonnes : minuscules, `snake_case`, sans accents ; les noms de table sont au singulier.
- Clés primaires : `pk_<table>`.
- Clés étrangères : `fk_<table>_<colonne>`.
- Contraintes uniques : `uq_<table>_<colonne_ou_regle>`.
- Contraintes de vérification : `ck_<table>_<regle>`.
- Index : `idx_<table>_<colonnes>`.
- Les noms sont raccourcis de manière cohérente si nécessaire pour respecter la limite PostgreSQL de 63 octets par identifiant.

La convention logique du MLD (`id_<entite>`) est conservée pour les clés.

## 5. Types physiques

### 5.1 Règles communes

| Type PostgreSQL | Usage |
|---|---|
| `UUID` | Toutes les clés primaires et les clés étrangères relationnelles du MLD. |
| `TEXT` | Noms, libellés, descriptions, coordonnées de contact, contenus, codes, statuts, références de fichiers et identifiants externes textuels, sauf type plus précis indiqué ci-dessous. |
| `INTEGER` | Compteurs, nombres de pièces, numéros de version/tentative/échéance, dimensions et ordre de présentation. |
| `BIGINT` | Montants monétaires entiers en FCFA et taille de fichier en octets. |
| `NUMERIC(p, s)` | Surfaces, distances et écart numérique ; les valeurs de précision `p` et d'échelle `s` restent à déterminer selon l'unité et la règle de calcul. |
| `BOOLEAN` | Attributs réellement binaires (consentement, activation, meublé, photo principale, visibilité interne). |
| `DATE` | Date civile sans heure. |
| `TIMESTAMPTZ` | Instant daté, stocké et comparé en UTC. |
| `JSONB` | Donnée structurée variable, uniquement pour les attributs identifiés dans le tableau des relations. |

Les champs de type énumération métier restent en `TEXT` à ce stade. Une contrainte `CHECK` ne sera ajoutée que lorsque le vocabulaire concerné est suffisamment stabilisé. Les règles d'état et transitions métier restent également validées par l'API.

Toutes les clés relationnelles `id_*` du MLD sont de type `UUID`, sauf `EVENEMENT_SECURITE.id_session_pseudonymise`, qui est un identifiant pseudonymisé sans relation et reste de type `TEXT`.

### 5.2 Typage des 52 relations

Les colonnes d'identifiants et de références relationnelles (`id_*`) sont en `UUID`. Les références optionnelles restent nullables conformément au MLD. Les colonnes non listées dans une catégorie numérique, booléenne, date ou JSONB sont en `TEXT`, sauf identifiant relationnel UUID.

#### 5.2.1 Identité, comptes et autorisations

| Relation | Typage des attributs hors clés |
|---|---|
| `personne` | `TEXT` : `prenom`, `nom`, `telephone_principal`, `email_contact` ; `TIMESTAMPTZ` : `date_creation`, `date_mise_a_jour`. |
| `compte` | `TEXT` : `identifiant_connexion`, `empreinte_secret`, `etat` ; `TIMESTAMPTZ` : `date_creation`, `date_activation`, `date_suspension`, `date_derniere_authentification`. |
| `profil_compte` | `TEXT` : `type_profil`, `etat_profil` ; `TIMESTAMPTZ` : `date_debut_activation`, `date_fin`. |
| `role_interne` | `TEXT` : `code_role`, `libelle`, `description` ; `BOOLEAN` : `est_actif`. |
| `affectation_role_interne` | `TIMESTAMPTZ` : `date_debut_validite`, `date_fin_validite`. |
| `code_verification_email` | `TEXT` : `email_cible`, `finalite`, `empreinte_code`, `etat` ; `INTEGER` : `nombre_tentatives` ; `TIMESTAMPTZ` : `date_emission`, `date_expiration`, `date_validation`, `date_invalidation`. |
| `evenement_securite` | `TEXT` : `id_session_pseudonymise`, `type_evenement`, `empreinte_origine_technique`, `resultat` ; `TIMESTAMPTZ` : `horodatage`, `date_purge_prevue`. |

#### 5.2.2 Candidature et validation du bailleur

| Relation | Typage des attributs hors clés |
|---|---|
| `demande_bailleur` | `TEXT` : `reference_demande`, `nature_demande`, `qualite_generale_declaree`, `quartier_principal`, `message`, `statut`, `motif_interne`, `motif_communicable` ; `INTEGER` : `nombre_logements_envisages` ; `BOOLEAN` : `consentement_recontact` ; `TIMESTAMPTZ` : `date_depot`, `date_prise_en_charge`, `date_decision`. |
| `reexamen_demande_bailleur` | `TEXT` : `motivation`, `statut`, `decision`, `motif_decision` ; `TIMESTAMPTZ` : `date_depot`, `date_decision`. |
| `controle_droit_proposition` | `TEXT` : `qualite_examinee`, `resultat_controle`, `motif`, `reserve` ; `TIMESTAMPTZ` : `date_verification`. |
| `justificatif_droit_proposition` | `TEXT` : `categorie`, `type_document`, `emetteur`, `resultat_verification`, `commentaire_interne` ; type de `dates_utiles` **non figé**, à préciser selon sa structure exacte avant le DDL. |

#### 5.2.3 Bâtiments, logements et annonces

| Relation | Typage des attributs hors clés |
|---|---|
| `ensemble_immobilier` | `TEXT` : `nom_ou_designation`, `informations_communes`. |
| `batiment` | `TEXT` : `designation`, `adresse_reference`, `quartier_zone`, `coordonnees_ou_repere`. Ces coordonnées restent descriptives ; aucun type spatial ni PostGIS n'est introduit. |
| `logement` | `TEXT` : `designation_unite`, `identifiant_local`, `type_categorie_unite` ; `NUMERIC(p, s)` : `surface` ; `INTEGER` : `nombre_pieces` ; `BOOLEAN` : `est_meuble` ; `JSONB` : `equipements_privatifs`, si sa structure est nécessaire. |
| `annonce` | `TEXT` : `statut_courant` ; `TIMESTAMPTZ` : `date_creation`. |
| `version_annonce` | `TEXT` : `titre`, `type_logement_instantane`, `description`, `quartier_public`, `adresse_repere_public`, `charges`, `etat_traitement` ; `BOOLEAN` : `est_meuble_instantane` ; `NUMERIC(p, s)` : `surface_instantanee`, `distance_ugb` ; `INTEGER` : `numero_version`, `nombre_pieces_instantane`, `duree_minimale` ; `DATE` : `disponible_a_partir_du` ; `BIGINT` : `loyer_mensuel_bailleur`, `marge_mensuelle_zeyna`, `loyer_mensuel_affiche`, `caution_bailleur`, `marge_zeyna_caution`, `caution_totale_affichee` ; `JSONB` : `equipements_caracteristiques` ; `TIMESTAMPTZ` : `date_creation`, `date_soumission`, `date_decision`. |
| `photo_annonce` | `TEXT` : `reference_stockage`, `format_reel`, `etat_conformite` ; `BIGINT` : `poids` ; `INTEGER` : `largeur`, `hauteur`, `ordre_presentation` ; `BOOLEAN` : `est_photo_principale`. |
| `decision_moderation` | `TEXT` : `resultat`, `motif_interne`, `commentaire_bailleur` ; `TIMESTAMPTZ` : `date_decision`, `date_prise_en_charge` ; `JSONB` : `elements_delai`. |
| `controle_loyer` | `BIGINT` : `loyer_demande`, `mediane_reference` ; `INTEGER` : `nombre_references` ; `TEXT` : `periode_references`, `justification_bailleur`, `resultat_controle`, `motif` ; `DATE` : `date_references` ; `NUMERIC(p, s)` : `ecart_calcule` ; `TIMESTAMPTZ` : `date_controle`. |
| `reference_comparaison_loyer` | `TEXT` : `provenance_source`, `type_logement`, `quartier`, `etat_validite`, `motif_exclusion` ; `DATE` : `date_collecte` ; `NUMERIC(p, s)` : `distance_ugb`, `surface` ; `BOOLEAN` : `est_meuble` ; `JSONB` : `caracteristiques_comparables` ; `BIGINT` : `loyer_reference`. |
| `controle_caution` | `BIGINT` : `loyer_reference`, `caution_demandee_bailleur`, `marge_zeyna_caution`, `caution_totale_affichee` ; `TEXT` : `regime_juridique_examine`, `plafond_ou_regle_appliquee`, `alerte`, `resultat`, `motif` ; `TIMESTAMPTZ` : `date_verification`. |

#### 5.2.4 Visites, médiation et avis

| Relation | Typage des attributs hors clés |
|---|---|
| `demande_visite` | `TEXT` : `reference_demande`, `nom_contact_instantane`, `telephone_contact_instantane`, `email_contact_instantane`, `message`, `statut` ; `TIMESTAMPTZ` : `date_soumission`, `date_mise_a_jour`. |
| `creneau_visite` | `TIMESTAMPTZ` : `debut`, `fin`, `date_proposition`, `date_selection_etudiant`, `date_validation_bailleur`, `date_confirmation_finale` ; `TEXT` : `origine_proposition`, `destinataire_metier`, `etat_creneau`, `decision`. |
| `avis_post_visite` | `TEXT` : `reponse_interet`, `commentaire`, `etat_retour` ; `TIMESTAMPTZ` : `date_soumission`. |
| `message_contact` | `TEXT` : `profil_declare`, `contenu`, `etat_transmission` ; `TIMESTAMPTZ` : `date_soumission` ; `JSONB` : `informations_contact_instantanees` si ces informations structurées sont nécessaires. |
| `echange_mediation` | `TEXT` : `role_au_moment_echange`, `destinataire_metier`, `sens`, `canal`, `contenu_ou_resume`, `visibilite`, `resultat_relais` ; `TIMESTAMPTZ` : `date_echange`. |
| `note_interne_visite` | `TEXT` : `contenu` ; `TIMESTAMPTZ` : `date_creation`. |

#### 5.2.5 Demande de location et décision

| Relation | Typage des attributs hors clés |
|---|---|
| `demande_location` | `TEXT` : `reference_dossier`, `statut` ; `DATE` : `date_entree_souhaitee` ; `BIGINT` : `loyer_instantane`, `caution_instantanee` ; `TIMESTAMPTZ` : `date_depot`, `date_mise_a_jour`. |
| `piece_demande_location` | `TEXT` : `categorie_piece`, `reference_fichier`, `etat_verification`, `resultat_controle`, `commentaire` ; `TIMESTAMPTZ` : `date_depot`. |
| `decision_demande_location` | `TEXT` : `type_action`, `issue`, `motif_interne`, `message_etudiant`, `position_bailleur_relayee` ; `TIMESTAMPTZ` : `date_decision`. |

#### 5.2.6 Location, contrat et échéances

| Relation | Typage des attributs hors clés |
|---|---|
| `location` | `TEXT` : `reference_location`, `statut` ; `DATE` : `date_debut_convenue`, `date_fin_prevue`, `date_entree_effective`, `date_sortie_effective` ; `BIGINT` : `loyer_base_bailleur`, `marge_zeyna_loyer`, `loyer_mensuel_etudiant`, `caution_base_bailleur`, `marge_zeyna_caution`, `caution_totale_convenue`. |
| `contrat_location` | `TEXT` : `reference_contrat`, `statut` ; `TIMESTAMPTZ` : `date_generation`, `date_validation_finale`. |
| `version_contrat` | `INTEGER` : `numero_version` ; `TEXT` : `reference_pdf`, `empreinte_integrite`, `etat` ; `TIMESTAMPTZ` : `date_generation`, `date_finalisation`. |
| `signature_contrat` | `TEXT` : `qualite_signataire`, `methode_signature`, `etat_signature`, `reference_preuve` ; `TIMESTAMPTZ` : `date_signature`. |
| `echeance_loyer` | `DATE` : `debut_periode`, `fin_periode`, `date_echeance`, `date_reglement_constatee` ; `BIGINT` : `montant_total_du`, `montant_bailleur`, `marge_zeyna` ; `TEXT` : `circuit_paiement`, `statut_suivi`, `mode_preuve`, `reference_preuve`. |
| `declaration_paiement_direct` | `DATE` : `date_paiement_declaree` ; `BIGINT` : `montant_declare` ; `TEXT` : `mode_declare`, `reference_preuve`, `etat_declaration` ; `TIMESTAMPTZ` : `date_verification_zeyna`. |

#### 5.2.7 Caution et mouvements financiers

| Relation | Typage des attributs hors clés |
|---|---|
| `caution_location` | `BIGINT` : `montant_caution_base`, `marge_zeyna_caution`, `montant_total_etudiant`, `montant_exigible_entree`, `montant_restant_echelonne`, `montant_percu_zeyna`, `montant_base_transfere_bailleur`, `montant_marge_conservee_zeyna`, `montant_base_a_restituer` ; `TEXT` : `regime_juridique`, `statut`. |
| `echeance_caution` | `INTEGER` : `numero_echeance` ; `DATE` : `date_prevue`, `date_reglement` ; `BIGINT` : `montant_prevu` ; `TEXT` : `statut`. |
| `mouvement_financier` | `TEXT` : `reference_mouvement`, `type_mouvement`, `nature_partie_source`, `nature_partie_destinataire`, `mode`, `reference_transaction`, `statut`, `reference_preuve` ; `BIGINT` : `montant_brut`, `montant_marge_loyer`, `montant_marge_caution`, `montant_net` ; `DATE` : `date_prevue` ; `TIMESTAMPTZ` : `date_effective`. |
| `retenue_caution` | `BIGINT` : `montant_initial_propose`, `montant_final_retenu` ; `TEXT` : `motif`, `etat`, `decision`, `motif_decision` ; `TIMESTAMPTZ` : `date_proposition`, `date_decision`. |
| `justificatif_retenue` | `TEXT` : `reference_fichier`, `type_preuve`, `description` ; `TIMESTAMPTZ` : `date_depot`. |
| `sortie_location` | `DATE` : `date_sortie_constatee` ; `TEXT` : `etat_sortie`, `remarques` ; `TIMESTAMPTZ` : `date_validation`. |

#### 5.2.8 Réclamations et incidents

| Relation | Typage des attributs hors clés |
|---|---|
| `reclamation` | `TEXT` : `reference_reclamation`, `type_reclamation`, `description_origine`, `verbatim_initial`, `canal_entree`, `statut`, `decision_issue`, `motif_decision_cloture` ; `TIMESTAMPTZ` : `date_reception`, `date_prise_en_charge`, `date_resolution`, `date_cloture`. |
| `piece_reclamation` | `TEXT` : `reference_fichier`, `type_piece`, `description`, `auteur_source_depot` ; `TIMESTAMPTZ` : `date_depot`. |
| `note_interne_reclamation` | `TEXT` : `contenu` ; `TIMESTAMPTZ` : `date_creation` ; `BOOLEAN` : `visibilite_interne`. |

#### 5.2.9 Notifications et historique

| Relation | Typage des attributs hors clés |
|---|---|
| `modele_notification` | `TEXT` : `code_evenement_declencheur`, `libelle`, `regle_ciblage_destinataires`, `etat` ; `TIMESTAMPTZ` : `date_creation`, `date_derniere_modification`. |
| `version_modele_notification` | `INTEGER` : `numero_version` ; `TEXT` : `etat_version` ; `TIMESTAMPTZ` : `date_creation`. |
| `contenu_modele_notification` | `TEXT` : `canal`, `objet_email`, `corps_message` ; `JSONB` : `variables_autorisees` ; `BOOLEAN` : `est_actif`. |
| `evenement_metier` | `TEXT` : `type_evenement`, `etat_avant`, `etat_apres`, `motif_interne`, `message_communicable` ; `TIMESTAMPTZ` : `date_evenement` ; `JSONB` : `metadonnees_audit`. |
| `notification` | `TEXT` : `categorie_profil_destinataire`, `destination_utilisee`, `reference_metier_affichable`, `objet_instantane`, `contenu_final_instantane`, `etat_global` ; `TIMESTAMPTZ` : `date_creation`. |
| `tentative_envoi_notification` | `INTEGER` : `numero_tentative` ; `TEXT` : `canal`, `fournisseur`, `reference_externe`, `resultat_fournisseur`, `statut_normalise`, `code_erreur`, `message_erreur` ; `TIMESTAMPTZ` : `date_tentative`, `date_remise`, `date_lecture`, `date_mise_a_jour_resultat`. |
| `note_interne_sortie` | `TEXT` : `contenu` ; `TIMESTAMPTZ` : `date_creation`. |

### 5.3 Dates civiles et instants

La convention repose sur la signification métier de chaque attribut :
- une date sans heure, représentant un jour civil, est de type `DATE` ;
- un événement horodaté, un début/une fin de créneau ou une date de traitement avec heure est de type `TIMESTAMPTZ` ;
- aucun fuseau horaire n'est stocké dans une colonne `DATE`.

**Harmonisation explicitement validée :**

| Relation | Attribut | Type |
|---|---|---|
| `echeance_loyer` | `date_reglement_constatee` | `DATE` |
| `echeance_caution` | `date_reglement` | `DATE` |

`mouvement_financier.date_effective` reste un `TIMESTAMPTZ`, car il désigne l'instant effectif du mouvement, et non une simple date civile.

### 5.4 Montants, surfaces et distances

- Tous les montants monétaires du modèle sont des entiers en FCFA et utilisent `BIGINT`.
- Aucune conversion en flottant n'est autorisée pour les montants.
- Les attributs `surface`, `surface_instantanee`, `distance_ugb` (dans les versions et références de comparaison) et `ecart_calcule` utilisent `NUMERIC(p, s)`.
- Les valeurs de `p` et `s` ne sont pas fixées arbitrairement : elles dépendent de l'unité, de l'échelle réellement nécessaire et de la définition de l'écart. Ces paramètres seront arrêtés avant le DDL final.

### 5.5 JSONB et données structurées

Les attributs identifiés comme structures variables sont :
- `logement.equipements_privatifs` ;
- `version_annonce.equipements_caracteristiques` ;
- `decision_moderation.elements_delai` ;
- `reference_comparaison_loyer.caracteristiques_comparables` ;
- `message_contact.informations_contact_instantanees`, si nécessaire ;
- `contenu_modele_notification.variables_autorisees` ;
- `evenement_metier.metadonnees_audit`.

Les objets JSON sont validés par l'API avec Zod. JSONB ne remplace aucune relation du MLD ni aucune colonne métier qui doit être filtrée, contrainte ou reliée.

Le type de `justificatif_droit_proposition.dates_utiles` reste à préciser ; il n'est pas transformé arbitrairement en JSONB ou en date unique.

## 6. Clés, contraintes et intégrité

### 6.1 Clés primaires et étrangères

- Chaque relation possède une PK UUID.
- Les 118 références FK du MLD sont conservées.
- Une FK obligatoire est déclarée `NOT NULL` ; une FK facultative reste nullable.
- Les contraintes composites ci-dessous complètent les FK du MLD pour garantir la cohérence des rattachements métier.

### 6.2 Unicités simples et composites

Les unicités logiques suivantes doivent être matérialisées par des contraintes ou index uniques :
- `compte(id_personne)` et `compte(identifiant_connexion)` ;
- `role_interne(code_role)` ;
- `demande_bailleur(reference_demande)` ;
- `reexamen_demande_bailleur(id_demande_bailleur)` ;
- `demande_visite(reference_demande)` ;
- `avis_post_visite(id_demande_visite)` ;
- `demande_location(reference_dossier)` ;
- `location(reference_location)` et `location(id_demande_location)` ;
- `contrat_location(id_location)` ;
- `caution_location(id_location)` ;
- `sortie_location(id_location)` ;
- `mouvement_financier(reference_mouvement)` ;
- `reclamation(reference_reclamation)` ;
- `logement(id_batiment, identifiant_local)` ;
- `version_annonce(id_annonce, numero_version)` ;
- `version_contrat(id_contrat_location, numero_version)` ;
- `version_modele_notification(id_modele_notification, numero_version)` ;
- `contenu_modele_notification(id_version_modele_notification, canal)` ;
- `notification(id_evenement_metier, id_modele_notification, id_personne_destinataire)` ;
- `tentative_envoi_notification(id_notification, canal, numero_tentative)`.

### 6.3 Unicités conditionnelles

Les index uniques partiels suivants sont requis par les règles validées :
- un seul profil actif par compte sur `profil_compte.id_compte` ;
- une seule affectation ADMINISTRATEUR active par compte sur `affectation_role_interne.id_compte` ;
- une seule annonce publiée simultanément par logement sur `annonce.id_logement` ;
- une seule demande de visite active par couple `(id_personne_demandeuse, id_version_annonce)`.

Les prédicats exacts des statuts terminaux/actifs ne sont pas inventés ici. Ils seront écrits lorsque les valeurs de statut correspondantes seront stabilisées. L'exclusivité entre profil opérationnel actif et affectation ADMINISTRATEUR active est une règle transversale : elle requiert un contrôle transactionnel côté service, en plus des index partiels.

### 6.4 Contraintes CHECK

Les contrôles de ligne suivants doivent être exprimés par des contraintes `CHECK` lorsque cela est possible :
- `reclamation` : au plus une FK de contexte parmi `id_demande_visite`, `id_annonce`, `id_location` ;
- `mouvement_financier` : exactement une FK d'objet financier parmi `id_echeance_loyer`, `id_echeance_caution`, `id_caution_location`, `id_sortie_location` ;
- `mouvement_financier` : les natures source et destinataire sont chacune limitées à `ZEYNA` ou `PERSONNE` ; une référence PERSONNE est obligatoire lorsque la nature correspondante vaut `PERSONNE` et nulle lorsqu'elle vaut `ZEYNA` ;
- `echange_mediation` : exactement une des six FK de dossier racine est renseignée ;
- `evenement_metier` : exactement une des six FK de dossier racine est renseignée.

Ces contraintes ne créent aucun champ supplémentaire. Elles ne remplacent pas les contrôles métiers qui dépendent d'autres lignes ou d'une séquence d'opérations.

### 6.5 Clés étrangères composites et cohérence inter-tables

Les paires/triplets suivants nécessitent des contraintes uniques composites correspondantes et des FK composites :
- `annonce(id_annonce, id_version_publiee)` et `annonce(id_annonce, id_version_candidate)` vers `version_annonce(id_annonce, id_version_annonce)` ;
- `contrat_location(id_contrat_location, id_version_finale)` vers `version_contrat(id_contrat_location, id_version_contrat)` ;
- `notification(id_modele_notification, id_version_modele_notification)` vers `version_modele_notification(id_modele_notification, id_version_modele_notification)` ;
- `version_annonce(id_logement, id_batiment)` vers `logement(id_logement, id_batiment)` ;
- `demande_location(id_version_annonce, id_logement)` vers `version_annonce(id_version_annonce, id_logement)`, lorsque la version est renseignée ;
- `location(id_compte_locataire, id_personne_locataire)` vers `compte(id_compte, id_personne)`, lorsque le compte est renseigné ;
- `notification(id_compte_destinataire, id_personne_destinataire)` vers `compte(id_compte, id_personne)`, lorsque le compte est renseigné ;
- `location(id_demande_location, id_logement)` et `location(id_demande_location, id_personne_locataire)` vers les couples correspondants de `demande_location`.

La cohérence entre `mouvement_financier.id_location` et l'objet financier rattaché doit aussi être garantie : FK composée pour les objets qui portent directement `id_location` ; contrôle transitif via `caution_location` pour `echeance_caution`.

### 6.6 Règles métier transactionnelles

Les contrôles qui dépendent de plusieurs lignes restent dans le service métier et dans une transaction, notamment :
- cohérence entre la demande de location acceptée et la LOCATION créée (même personne et même logement) ;
- cohérence d'appartenance de l'objet financier à la location du mouvement ;
- exclusivité entre profil opérationnel actif et rôle ADMINISTRATEUR actif ;
- préconditions de publication d'une annonce (contrôles favorables, version correspondante et photos conformes) ;
- transitions métier et contrôles d'autorisation.

Aucun trigger général de mise à jour des dates n'est ajouté.

## 7. Références circulaires

Deux cycles de références sont présents dans le MLD :
- `annonce` référence ses versions publiée/candidate, et `version_annonce` référence son annonce ;
- `contrat_location` référence sa version finale, et `version_contrat` référence son contrat.

La stratégie validée conserve des FK classiques non différables :
1. insérer l'annonce ou le contrat avec la référence de version à NULL ;
2. insérer la version correspondante ;
3. mettre à jour la référence vers la version ;
4. exécuter les trois opérations dans une seule transaction.

Cette séquence ne change pas les relations ni les cardinalités du MLD.

## 8. Suppression et conservation de l'historique

Règle générale : `ON DELETE RESTRICT` par défaut, afin d'empêcher la suppression d'une donnée encore référencée.

- `SET NULL` est réservé aux FK facultatives pour lesquelles la disparition de la référence est acceptable et explicitement prévue.
- `CASCADE` est réservé aux données strictement dépendantes dont la suppression conjointe est autorisée.
- Aucune cascade ne doit supprimer automatiquement un dossier métier, un contrat, un mouvement financier, une décision, une notification historisée ou une trace d'audit.
- Les durées de conservation, d'archivage et de suppression restent celles des arbitrages existants ; ce MPD n'en fixe aucune nouvelle.

## 9. Indexation

- Les contraintes `PRIMARY KEY`, `UNIQUE` et les index uniques partiels matérialisent les règles d'intégrité listées dans ce document.
- Les index de consultation supplémentaires sont ajoutés uniquement lorsqu'une requête réelle du MVP les justifie.
- Les index nécessaires aux recherches, tris, filtres, files de traitement et jointures sont définis à partir des requêtes effectivement implémentées et de plans d'exécution observés.
- Aucun index JSONB ou partitionnement n'est ajouté par anticipation.
- Les noms suivent la convention `idx_<table>_<colonnes>`.

## 10. Transactions et concurrence

- Niveau d'isolation par défaut : `READ COMMITTED`.
- Les écritures qui doivent réussir ou échouer ensemble sont regroupées dans une transaction Drizzle.
- `SELECT ... FOR UPDATE` est utilisé de façon ciblée lorsqu'une opération concurrente peut modifier le même enregistrement.
- Les contraintes `UNIQUE`, `CHECK` et FK restent la dernière protection de l'intégrité, y compris en cas d'accès concurrent.
- Les contrôles nécessitant plusieurs tables sont réalisés dans la même transaction que les écritures concernées.
- Le recours à un niveau d'isolation plus strict n'est pas généralisé ; il doit répondre à un cas concret démontré.

## 11. Dates par défaut et mises à jour

- Une colonne de création purement technique peut utiliser `DEFAULT CURRENT_TIMESTAMP`.
- Les colonnes de mise à jour sont renseignées explicitement par l'API au moment de la modification.
- Les dates métier sont renseignées par l'API au moment de l'événement concerné ; elles ne reçoivent pas une valeur automatique arbitraire.
- Aucun trigger général n'est prévu pour mettre à jour les colonnes de date.
- Les dates civiles restent de type `DATE` et ne reçoivent pas de valeur d'heure ou de fuseau.

## 12. Stockage des photos, PDF et justificatifs

- Les fichiers binaires ne sont pas stockés dans PostgreSQL ; aucun attribut `BYTEA` n'est introduit.
- Les photos et PDF sont conservés dans un stockage objet compatible S3.
- PostgreSQL conserve les références de stockage et les métadonnées déjà prévues par le MLD (format, poids, dimensions, empreinte ou type, selon la relation).
- La référence persistée est une clé d'objet, non une URL temporaire du fournisseur.
- L'API contrôle l'accès aux fichiers et délivre l'adresse nécessaire à leur consultation.
- Les noms physiques des objets doivent être non prédictibles ; ils ne doivent pas révéler le statut métier du dossier ou du fichier.

Le type exact de stockage, le fournisseur et les politiques opérationnelles de conservation ne sont pas choisis par le présent document.

## 13. Migrations et gestion des privilèges

### 13.1 Migrations

Drizzle ORM et Drizzle Kit sont retenus pour le modèle et les migrations PostgreSQL.

Cycle attendu :
1. définir ou modifier le schéma Drizzle ;
2. générer une migration SQL versionnée avec `drizzle-kit generate` ;
3. relire et valider le SQL généré ;
4. versionner la migration dans Git ;
5. appliquer la migration avec `drizzle-kit migrate`.

`drizzle-kit push` reste réservé aux essais locaux contrôlés ; il ne constitue pas la procédure de mise à jour d'un environnement partagé ou de production. Les migrations doivent être ordonnées, relisibles et reproductibles.

### 13.2 Comptes PostgreSQL

Deux catégories de privilèges sont séparées :
- **Compte de migration :** privilèges nécessaires à la création et à la modification du schéma et des objets PostgreSQL.
- **Compte d'exécution :** privilèges de lecture et d'écriture nécessaires à l'API et au worker, sans droit de modification structurelle.

Les secrets et chaînes de connexion ne sont jamais commis dans Git. Ils sont fournis par variables d'environnement ou par un gestionnaire de secrets.

## 14. Points à préciser ou à maintenir ouverts

Les éléments suivants ne sont pas clos par le présent document :

1. **Précision numérique :** valeurs `p` et `s` pour les surfaces, distances et écarts, à définir après confirmation des unités et règles de calcul.
2. **`justificatif_droit_proposition.dates_utiles` :** structure et type physique à préciser.
3. **Coordonnées de bâtiment :** le MLD prévoit une adresse/coordonnée ou un repère descriptif ; aucune géométrie spatiale ni règle de géocodage n'est définie.
4. **Prédicats des index partiels :** les valeurs exactes des statuts actifs et terminaux doivent être stabilisées avant rédaction du DDL.
5. **Génération des UUID :** mécanisme de création à fixer dans la conception d'implémentation, sans imposer d'extension PostgreSQL.
6. **Montants BIGINT dans les échanges JSON :** le format de sérialisation API (notamment chaîne décimale pour éviter toute perte de précision côté JavaScript) doit être arrêté dans le contrat API.
7. **Éléments provisoires :** `piece_demande_location` (OPEN-023), `declaration_paiement_direct` (OPEN-031) et `piece_reclamation` (OPEN-037) restent soumis à leurs arbitrages. Leur présence au MLD ne vaut pas autorisation d'activer la collecte correspondante.
8. **Paiements et cautions :** les validations juridiques, comptables, fiscales et réglementaires suivies dans OPEN-045 restent préalables à toute opération réelle en production. Le paiement direct du loyer et sa déclaration restent également soumis à OPEN-031.
9. **Conservation :** les durées, règles d'archivage et de suppression, notamment pour les événements, avis, notifications et traces de sécurité, restent soumises aux points ouverts existants (dont OPEN-020).

Les questions ouvertes ne justifient aucun ajout au périmètre V1.0. Elles doivent être résolues dans les documents de spécification et le journal des décisions avant toute règle physique qui en dépend.

## 15. Critères de conformité du MPD

Avant de produire le DDL final ou les migrations, la revue devra vérifier que :
- les 52 relations du MLD sont présentes une seule fois ;
- les 52 PK et les 118 références FK sont conservées ;
- les types des colonnes correspondent au tableau de typage ;
- les deux dates de règlement harmonisées sont en `DATE` ;
- tous les montants financiers sont en `BIGINT` ;
- les précisions `NUMERIC(p, s)` ne sont pas devinées ;
- les contraintes uniques, partielles, composites et `CHECK` couvrent les règles recensées ;
- les cycles annonce/version et contrat/version sont créés et modifiés transactionnellement ;
- les règles de suppression protègent l'historique métier ;
- aucun fichier binaire n'est stocké en base relationnelle ;
- les migrations sont versionnées et relues avant application ;
- aucun point ouvert ou élément provisoire n'est réputé résolu par le MPD.

## 16. Validation et limites de réalisation

Le MPD-MVP-001 v1.0 est la référence de conception physique PostgreSQL du MVP V1.0. Il complète le MCD-MVP-002 v3.9 et le MLD-MVP-001 v0.12 sans les remplacer.

**Cette validation porte sur la conception.** Aucun DDL, schéma Drizzle, fichier de migration, dépendance, configuration d'exécution ou code applicatif n'est livré par ce document.


## 17. Registre technique des sessions — `auth_session`

Cette table est une structure d'infrastructure nécessaire à la révocation serveur des sessions et au contrôle de leur expiration. Elle est ajoutée au MPD uniquement : elle ne représente pas une entité métier du MCD et n'ajoute aucune relation au MLD-MVP-001. Le total reste de 52 relations métier.

| Colonne | Type PostgreSQL | Nullabilité / contrainte | Rôle |
|---|---|---|---|
| `id` | UUID | PK | Identifiant technique de session |
| `id_compte` | UUID | FK obligatoire vers `compte.id_compte`, index | Compte authentifié |
| `empreinte_jeton` | TEXT | Obligatoire, UNIQUE | Empreinte du jeton opaque reçu dans le cookie |
| `empreinte_csrf` | TEXT | Obligatoire | Valeur HMAC-SHA-256 du jeton de session, liée à la session et restituée au client comme jeton CSRF |
| `date_creation` | TIMESTAMPTZ | Obligatoire | Date de création |
| `date_derniere_activite` | TIMESTAMPTZ | Obligatoire | Base de calcul de l'expiration après inactivité |
| `date_expiration` | TIMESTAMPTZ | Obligatoire | Expiration absolue, au plus tard 12 heures après création |
| `date_revocation` | TIMESTAMPTZ | Nullable | Date de révocation immédiate éventuelle |

**Règles physiques et d'exploitation :**
- Le jeton brut de session n'est jamais persisté ; seule son empreinte est conservée.
- Le cookie `__Host-zeyna_session` porte `HttpOnly; Secure; SameSite=Lax; Path=/` et aucun attribut `Domain`.
- Une session est invalide si elle est révoquée, si son expiration absolue est atteinte ou si son inactivité dépasse 30 minutes.
- Le jeton CSRF est dérivé par HMAC-SHA-256 du jeton de session avec une clé serveur ; la valeur est conservée dans `empreinte_csrf`, restituée par les routes de création et de consultation de session, puis comparée en temps constant via `X-CSRF-Token` pour les mutations authentifiées.
- La rotation après authentification et changement de privilèges invalide l'ancien jeton. La déconnexion inscrit la date de révocation.
- Une politique de purge des lignes de sessions expirées/révoquées doit être appliquée sans effacer les journaux de sécurité qui relèvent de leur propre durée de conservation.
- Cette table ne modifie ni les 52 relations, ni les 52 clés primaires, ni les 118 références de clés étrangères du MLD métier.

## 18. Précisions de DEC-082

Les précisions `NUMERIC`, le type de `dates_utiles`, la génération des UUID et les prédicats des index partiels sont fixés par DEC-082. Ils remplacent les mentions « à préciser » des sections précédentes.
