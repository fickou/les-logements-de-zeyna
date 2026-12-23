# Modèle logique de données — MVP V1.0 de ZEYNA

**Référence :** MLD-MVP-001  
**Version :** 0.12 — intégration de DEC-074/075 et contraintes d'idempotence des notifications, sans ajout d'entité ni d'attribut  
**Date :** 22 décembre 2026  
**Statut :** MLD validé pour le MVP V1.0 comme base du modèle physique. DEC-075 précise les contraintes d'unicité des notifications et tentatives à partir des attributs déjà présents. Cette validation ne lève pas les points explicitement ouverts en section 5, n'active pas les éléments provisoires et n'autorise aucun mouvement financier réel.  
**Source :** [MCD-MVP-002 v3.9](./mcd-mvp-complet-v1.md)  
**Branche :** `docs/visit-request-workflow`

## 1. Objectif et limites

Ce document traduit le MCD-MVP-002 v3.9 en relations, clés primaires et clés étrangères. Il conserve les **52 entités du MCD, sans en ajouter ni en supprimer**.

Cette version reste le modèle logique de référence ; elle ne constitue ni le schéma physique PostgreSQL, ni un schéma Drizzle implémenté, ni des migrations. Le typage PostgreSQL, les conventions physiques, les règles d'intégrité, le stockage, les transactions et les migrations sont documentés dans [MPD-MVP-001 v1.0](./mpd-mvp-v1.md). Les précisions encore ouvertes y sont signalées explicitement et ne modifient pas le MLD.

Règles appliquées :
- chaque entité du MCD devient une relation portant le même nom ;
- chaque relation reçoit une clé primaire technique de forme `id_<entite>` ;
- chaque association persistante devient une clé étrangère dans la relation du côté N ;
- les associations 1–1 sont traduites par une FK portant une contrainte d'unicité ;
- les relations plusieurs-à-plusieurs, si elles existent, nécessitent une relation d'association ; aucune relation de ce type n'est ajoutée sans être présente dans le MCD ;
- les instantanés conservés par le MCD restent des attributs propres à leur relation et ne sont pas remplacés par une simple lecture de la donnée courante.

## 2. Convention de lecture

- **PK** : clé primaire.
- **FK** : clé étrangère vers la relation indiquée.
- **FK?** : clé étrangère facultative.
- **UQ** : unicité à garantir.
- Les autres attributs reprennent les informations du MCD sous des noms techniques en snake_case.
- Les valeurs d'énumération mentionnées dans le MCD restent des domaines métier ; leur liste exhaustive n'est pas inventée ici.
- « facultatif », « si applicable » et « provisoire » conservent le sens donné dans le MCD. Ils ne deviennent pas obligatoires par défaut.

Les identifiants sont présentés sous la forme `id_<entite>`. Leur type concret n'est pas figé dans cette version. Les contraintes composites ci-dessous servent à garantir qu'une FK composée reste cohérente avec le parent métier auquel elle se rattache.

## 3. Relations proposées

### 3.1 Identité, comptes et autorisations

**PERSONNE**  
`PERSONNE(`  
- `id_personne` **PK**
- `prenom`, `nom`, `telephone_principal`, `email_contact`
- `date_creation`, `date_mise_a_jour`

**COMPTE**  
`COMPTE(`  
- `id_compte` **PK**
- `id_personne` **FK → PERSONNE**, **UQ**, obligatoire
- `identifiant_connexion` **UQ**, obligatoire ; `empreinte_secret`, `etat`
- `date_creation`, `date_activation`, `date_suspension`, `date_derniere_authentification` (facultative)

**PROFIL_COMPTE**  
`PROFIL_COMPTE(`  
- `id_profil` **PK**
- `id_compte` **FK → COMPTE**, obligatoire
- `type_profil`, `etat_profil`, `date_debut_activation`, `date_fin` (facultative)

**ROLE_INTERNE**  
`ROLE_INTERNE(`  
- `id_role` **PK**
- `code_role` **UQ**, `libelle`, `description`, `est_actif`

**AFFECTATION_ROLE_INTERNE**  
`AFFECTATION_ROLE_INTERNE(`  
- `id_affectation_role` **PK**
- `id_compte` **FK → COMPTE**, obligatoire
- `id_role` **FK → ROLE_INTERNE**, obligatoire
- `id_compte_attribuant` **FK → COMPTE**, obligatoire
- `date_debut_validite`, `date_fin_validite` (facultative)

**CODE_VERIFICATION_EMAIL**  
`CODE_VERIFICATION_EMAIL(`  
- `id_code_verification` **PK**
- `id_compte` **FK → COMPTE**, obligatoire
- `email_cible`, `finalite`, `empreinte_code`
- `date_emission`, `date_expiration`, `nombre_tentatives`, `etat`
- `date_validation`, `date_invalidation` (facultatives)

**EVENEMENT_SECURITE**  
`EVENEMENT_SECURITE(`  
- `id_evenement_securite` **PK**
- `id_compte` **FK? → COMPTE**
- `id_session_pseudonymise` (identifiant pseudonymisé, sans FK vers une table SESSION)
- `type_evenement`, `horodatage`, `empreinte_origine_technique`, `resultat`, `date_purge_prevue`

### 3.2 Candidature et validation du bailleur

**DEMANDE_BAILLEUR**  
`DEMANDE_BAILLEUR(`  
- `id_demande_bailleur` **PK**, `reference_demande` **UQ**
- `id_personne_candidate` **FK → PERSONNE**, obligatoire
- `id_compte_concerne` **FK? → COMPTE**
- `nature_demande`, `qualite_generale_declaree`, `nombre_logements_envisages`
- `quartier_principal`, `message`, `consentement_recontact`, `statut`
- `date_depot`, `date_prise_en_charge`, `date_decision`
- `id_compte_decision_initiale` **FK? → COMPTE**
- `motif_interne`, `motif_communicable`

**REEXAMEN_DEMANDE_BAILLEUR**  
`REEXAMEN_DEMANDE_BAILLEUR(`  
- `id_reexamen` **PK**
- `id_demande_bailleur` **FK → DEMANDE_BAILLEUR**, **UQ**, obligatoire
- `id_personne_origine` **FK → PERSONNE**, obligatoire
- `motivation`, `statut`, `date_depot`, `date_decision`
- `id_compte_reviseur` **FK → COMPTE**, obligatoire
- `decision`, `motif_decision`

**CONTROLE_DROIT_PROPOSITION**  
`CONTROLE_DROIT_PROPOSITION(`  
- `id_controle_droit` **PK**
- `id_version_annonce` **FK → VERSION_ANNONCE**, obligatoire
- `id_personne_proposante` **FK → PERSONNE**, obligatoire
- `id_personne_titulaire_droit` **FK → PERSONNE**, obligatoire
- `qualite_examinee`, `resultat_controle`, `motif`, `reserve`
- `id_compte_verificateur` **FK → COMPTE**, obligatoire
- `date_verification`

**JUSTIFICATIF_DROIT_PROPOSITION**  
`JUSTIFICATIF_DROIT_PROPOSITION(`  
- `id_justificatif_droit` **PK**
- `id_controle_droit` **FK → CONTROLE_DROIT_PROPOSITION**, obligatoire
- `categorie`, `type_document`, `emetteur`, `dates_utiles` (facultatives)
- `resultat_verification`, `commentaire_interne`

### 3.3 Bâtiments, logements et annonces

**ENSEMBLE_IMMOBILIER**  
`ENSEMBLE_IMMOBILIER(`  
- `id_ensemble_immobilier` **PK**
- `nom_ou_designation`, `informations_communes` (si précisées)

**BATIMENT**  
`BATIMENT(`  
- `id_batiment` **PK**
- `id_ensemble_immobilier` **FK? → ENSEMBLE_IMMOBILIER**
- `designation`, `adresse_reference`, `quartier_zone`, `coordonnees_ou_repere`

**LOGEMENT**  
`LOGEMENT(`  
- `id_logement` **PK**
- `id_batiment` **FK → BATIMENT**, obligatoire
- `designation_unite`, `identifiant_local` (obligatoire ; champ « Repère de l'unité », DEC-068), `type_categorie_unite`
- `surface`, `nombre_pieces`, `est_meuble`, `equipements_privatifs` (si nécessaire)

**ANNONCE**  
`ANNONCE(`  
- `id_annonce` **PK**
- `id_logement` **FK → LOGEMENT**, obligatoire
- `id_profil_bailleur_deposant` **FK → PROFIL_COMPTE**, obligatoire
- `statut_courant`, `date_creation`
- `id_version_publiee` **FK? → VERSION_ANNONCE**
- `id_version_candidate` **FK? → VERSION_ANNONCE**

**VERSION_ANNONCE**  
`VERSION_ANNONCE(`  
- `id_version_annonce` **PK**
- `id_annonce` **FK → ANNONCE**, obligatoire
- `numero_version`
- `id_logement` **FK → LOGEMENT**, obligatoire
- `id_batiment` **FK → BATIMENT**, obligatoire
- `titre`, `type_logement_instantane`, `est_meuble_instantane`
- `surface_instantanee`, `nombre_pieces_instantane`, `description`
- `equipements_caracteristiques`, `quartier_public`, `adresse_repere_public`
- `distance_ugb`, `disponible_a_partir_du`
- `loyer_mensuel_bailleur`, `marge_mensuelle_zeyna`, `loyer_mensuel_affiche`
- `caution_bailleur`, `marge_zeyna_caution`, `caution_totale_affichee`
- `charges` (texte facultatif décrivant les charges comprises), `duree_minimale` (nombre entier de mois, facultatif) — DEC-067
- `etat_traitement`, `date_creation`, `date_soumission`, `date_decision`

**PHOTO_ANNONCE**  
`PHOTO_ANNONCE(`  
- `id_photo_annonce` **PK**
- `id_version_annonce` **FK → VERSION_ANNONCE**, obligatoire
- `reference_stockage`, `format_reel`, `poids`, `largeur`, `hauteur`
- `ordre_presentation`, `est_photo_principale`, `etat_conformite`

**DECISION_MODERATION**  
`DECISION_MODERATION(`  
- `id_decision_moderation` **PK**
- `id_version_annonce` **FK → VERSION_ANNONCE**, obligatoire
- `id_compte_administrateur` **FK → COMPTE**, obligatoire
- `resultat`, `motif_interne`, `commentaire_bailleur`
- `date_decision`, `date_prise_en_charge`, `elements_delai`

**CONTROLE_LOYER**  
`CONTROLE_LOYER(`  
- `id_controle_loyer` **PK**
- `id_version_annonce` **FK → VERSION_ANNONCE**, obligatoire
- `loyer_demande`, `mediane_reference`, `nombre_references`
- `periode_references`, `date_references`, `ecart_calcule`
- `justification_bailleur`, `resultat_controle`, `motif`
- `id_compte_administrateur` **FK → COMPTE**, obligatoire
- `date_controle`

**REFERENCE_COMPARAISON_LOYER**  
`REFERENCE_COMPARAISON_LOYER(`  
- `id_reference_loyer` **PK**
- `id_controle_loyer` **FK → CONTROLE_LOYER**, obligatoire
- `provenance_source`, `date_collecte`, `type_logement`, `quartier`
- `distance_ugb`, `surface`, `est_meuble`, `caracteristiques_comparables`
- `loyer_reference`, `etat_validite`, `motif_exclusion`

**CONTROLE_CAUTION**  
`CONTROLE_CAUTION(`  
- `id_controle_caution` **PK**
- `id_version_annonce` **FK → VERSION_ANNONCE**, obligatoire
- `loyer_reference`, `caution_demandee_bailleur`, `marge_zeyna_caution`, `caution_totale_affichee`
- `regime_juridique_examine`, `plafond_ou_regle_appliquee`
- `alerte`, `resultat`, `motif`
- `id_compte_verificateur` **FK → COMPTE**, obligatoire
- `date_verification`

### 3.4 Visites, médiation et avis

**DEMANDE_VISITE**  
`DEMANDE_VISITE(`  
- `id_demande_visite` **PK**, `reference_demande` **UQ**
- `id_version_annonce` **FK → VERSION_ANNONCE**, obligatoire
- `id_personne_demandeuse` **FK → PERSONNE**, obligatoire
- `id_compte_etudiant` **FK? → COMPTE**
- `nom_contact_instantane`, `telephone_contact_instantane`, `email_contact_instantane`
- `message`, `statut` (issue `DECLINED` uniquement après décision de clôture par ZEYNA ; annulation conservée dans le dossier), `date_soumission`, `date_mise_a_jour`

L'étudiant peut annuler depuis LOC-02 avant la confirmation définitive d'un créneau et avant la réalisation de la visite. Après confirmation, une demande d'annulation ou de changement est relayée par ZEYNA, qui coordonne avec le bailleur et peut clôturer la demande après examen. Le bailleur informe ZEYNA s'il ne peut plus honorer le créneau et ne clôture pas directement la demande. Aucune annulation rétroactive n'est possible après visite effectuée. Les événements, auteurs, dates et motifs disponibles sont tracés dans EVENEMENT_METIER ; les échanges et relais sont conservés dans ECHANGE_MEDIATION (DEC-002/071). Aucun nouveau champ n'est requis.

Pour un même couple (id_personne_demandeuse, id_version_annonce), une seule DEMANDE_VISITE peut être active (DEC-072). La contrainte logique est une unicité conditionnelle sur ces deux clés pour les demandes dont le statut n'est pas terminal (annulée, refusée ou clôturée). Après un état terminal, une nouvelle ligne est permise si la version est toujours publiée et disponible. Le prédicat physique exact dépendra de la stabilisation de l'énumération des statuts ; aucun champ de statut supplémentaire n'est ajouté. L'accès au dossier existant reste soumis au rattachement sécurisé par e-mail de DEC-004 à DEC-008 et DEC-077 lorsqu'il n'est pas déjà lié au compte ; une référence de demande seule ne donne pas accès.

**CRENEAU_VISITE**  
`CRENEAU_VISITE(`  
- `id_creneau_visite` **PK**
- `id_demande_visite` **FK → DEMANDE_VISITE**, obligatoire
- `debut`, `fin`, `origine_proposition`
- `id_compte_auteur` **FK? → COMPTE**
- `destinataire_metier`, `etat_creneau`, `decision`
- `date_proposition`, `date_selection_etudiant`, `date_validation_bailleur`, `date_confirmation_finale`

**AVIS_POST_VISITE**  
`AVIS_POST_VISITE(`  
- `id_avis_post_visite` **PK**
- `id_demande_visite` **FK → DEMANDE_VISITE**, **UQ**, obligatoire
- `id_compte_etudiant_auteur` **FK → COMPTE**, obligatoire
- `reponse_interet`, `commentaire`, `date_soumission`, `etat_retour`

L'avis n'est soumis qu'après confirmation explicite de la visite effectuée par un compte ADMINISTRATEUR actif de ZEYNA. L'étudiant auteur peut consulter son avis ; les comptes ADMINISTRATEUR actifs peuvent consulter le retour complet pour le traitement interne. Aucun accès direct n'est accordé au bailleur et aucun avis n'est public. Après envoi, l'avis est définitif et non modifiable. La durée de conservation et les règles d'archivage/suppression restent soumises à OPEN-020. Ces règles d'accès ne nécessitent aucun attribut supplémentaire.

**MESSAGE_CONTACT**  
`MESSAGE_CONTACT(`  
- `id_message_contact` **PK**
- `id_personne_expediteur` **FK → PERSONNE**, obligatoire
- `profil_declare`, `contenu`, `date_soumission`, `etat_transmission`
- `informations_contact_instantanees` (si nécessaires)

**ECHANGE_MEDIATION**  
`ECHANGE_MEDIATION(`  
- `id_echange_mediation` **PK**
- `id_demande_bailleur` **FK? → DEMANDE_BAILLEUR**
- `id_annonce` **FK? → ANNONCE**
- `id_demande_visite` **FK? → DEMANDE_VISITE**
- `id_demande_location` **FK? → DEMANDE_LOCATION**
- `id_location` **FK? → LOCATION**
- `id_reclamation` **FK? → RECLAMATION**
- `id_compte_relais` **FK? → COMPTE**
- `id_personne_externe` **FK? → PERSONNE**
- `role_au_moment_echange`, `destinataire_metier`, `sens`, `canal`
- `contenu_ou_resume`, `visibilite`, `date_echange`, `resultat_relais`

**NOTE_INTERNE_VISITE**  
`NOTE_INTERNE_VISITE(`  
- `id_note_visite` **PK**
- `id_demande_visite` **FK → DEMANDE_VISITE**, obligatoire
- `id_compte_administrateur` **FK → COMPTE**, obligatoire
- `contenu`, `date_creation`

### 3.5 Demande de location et décision

**DEMANDE_LOCATION**  
`DEMANDE_LOCATION(`  
- `id_demande_location` **PK**, `reference_dossier` **UQ**
- `id_personne_etudiante` **FK → PERSONNE**, obligatoire
- `id_logement` **FK → LOGEMENT**, obligatoire
- `id_version_annonce` **FK? → VERSION_ANNONCE**
- `id_demande_visite_origine` **FK? → DEMANDE_VISITE**
- `date_entree_souhaitee`, `loyer_instantane`, `caution_instantanee`
- `statut`, `date_depot`, `date_mise_a_jour`

**PIECE_DEMANDE_LOCATION** *(entité provisoire : collecte à ne pas activer avant OPEN-023)*  
`PIECE_DEMANDE_LOCATION(`  
- `id_piece_demande_location` **PK**
- `id_demande_location` **FK → DEMANDE_LOCATION**, obligatoire
- `categorie_piece`, `reference_fichier`, `date_depot`, `etat_verification`
- `resultat_controle`, `commentaire`

**DECISION_DEMANDE_LOCATION**  
`DECISION_DEMANDE_LOCATION(`  
- `id_decision_demande_location` **PK**
- `id_demande_location` **FK → DEMANDE_LOCATION**, obligatoire
- `id_compte_administrateur` **FK → COMPTE**, obligatoire
- `type_action`, `issue`, `motif_interne`, `message_etudiant`
- `position_bailleur_relayee`, `date_decision`

### 3.6 Location, contrat et échéances

**LOCATION**  
`LOCATION(`  
- `id_location` **PK**, `reference_location` **UQ**
- `id_demande_location` **FK → DEMANDE_LOCATION**, **UQ**, obligatoire
- `id_logement` **FK → LOGEMENT**, obligatoire
- `id_personne_locataire` **FK → PERSONNE**, obligatoire
- `id_compte_locataire` **FK? → COMPTE**
- `id_profil_bailleur` **FK → PROFIL_COMPTE**, obligatoire
- `date_debut_convenue`, `date_fin_prevue`, `date_entree_effective`, `date_sortie_effective`
- `loyer_base_bailleur`, `marge_zeyna_loyer`, `loyer_mensuel_etudiant`
- `caution_base_bailleur`, `marge_zeyna_caution`, `caution_totale_convenue`
- `statut`

**CONTRAT_LOCATION**  
`CONTRAT_LOCATION(`  
- `id_contrat_location` **PK**
- `id_location` **FK → LOCATION**, **UQ**, obligatoire
- `reference_contrat`, `statut`, `date_generation`, `date_validation_finale`
- `id_version_finale` **FK? → VERSION_CONTRAT**

**VERSION_CONTRAT**  
`VERSION_CONTRAT(`  
- `id_version_contrat` **PK**
- `id_contrat_location` **FK → CONTRAT_LOCATION**, obligatoire
- `numero_version`, `reference_pdf`, `date_generation`, `empreinte_integrite`
- `etat`, `date_finalisation`

**SIGNATURE_CONTRAT**  
`SIGNATURE_CONTRAT(`  
- `id_signature_contrat` **PK**
- `id_version_contrat` **FK → VERSION_CONTRAT**, obligatoire
- `id_personne_signataire` **FK → PERSONNE**, obligatoire
- `qualite_signataire`, `methode_signature`, `etat_signature`
- `date_signature`, `reference_preuve`

**ECHEANCE_LOYER**  
`ECHEANCE_LOYER(`  
- `id_echeance_loyer` **PK**
- `id_location` **FK → LOCATION**, obligatoire
- `debut_periode`, `fin_periode`, `date_echeance`
- `montant_total_du`, `montant_bailleur`, `marge_zeyna`
- `circuit_paiement`, `statut_suivi`, `date_reglement_constatee`
- `mode_preuve`, `reference_preuve`

**DECLARATION_PAIEMENT_DIRECT** *(entité provisoire : suivi à confirmer selon OPEN-031)*  
`DECLARATION_PAIEMENT_DIRECT(`  
- `id_declaration_paiement_direct` **PK**
- `id_echeance_loyer` **FK → ECHEANCE_LOYER**, obligatoire
- `id_personne_declarant` **FK → PERSONNE**, obligatoire
- `date_paiement_declaree`, `montant_declare`, `mode_declare`
- `reference_preuve`, `date_verification_zeyna`, `etat_declaration`

### 3.7 Caution et mouvements financiers

**CAUTION_LOCATION**  
`CAUTION_LOCATION(`  
- `id_caution_location` **PK**
- `id_location` **FK → LOCATION**, **UQ**, obligatoire
- `montant_caution_base`, `marge_zeyna_caution`, `montant_total_etudiant`
- `montant_exigible_entree`, `montant_restant_echelonne`
- `montant_percu_zeyna`, `montant_base_transfere_bailleur`
- `montant_marge_conservee_zeyna`, `montant_base_a_restituer`
- `regime_juridique`, `statut`

**ECHEANCE_CAUTION**  
`ECHEANCE_CAUTION(`  
- `id_echeance_caution` **PK**
- `id_caution_location` **FK → CAUTION_LOCATION**, obligatoire
- `numero_echeance`, `date_prevue`, `montant_prevu`, `statut`, `date_reglement`

**MOUVEMENT_FINANCIER**  
`MOUVEMENT_FINANCIER(`  
- `id_mouvement_financier` **PK**, `reference_mouvement` **UQ**
- `id_location` **FK → LOCATION**, obligatoire
- `id_echeance_loyer` **FK? → ECHEANCE_LOYER**
- `id_echeance_caution` **FK? → ECHEANCE_CAUTION**
- `id_caution_location` **FK? → CAUTION_LOCATION**
- `id_sortie_location` **FK? → SORTIE_LOCATION**
- `type_mouvement`, `nature_partie_source` (obligatoire, valeur contrôlée ZEYNA ou PERSONNE), `nature_partie_destinataire` (obligatoire, valeur contrôlée ZEYNA ou PERSONNE)
- `id_personne_source` **FK? → PERSONNE** (obligatoire si nature source PERSONNE, nul si ZEYNA)
- `id_personne_destinataire` **FK? → PERSONNE** (obligatoire si nature destinataire PERSONNE, nul si ZEYNA)
- `id_compte_enregistreur` **FK → COMPTE**, obligatoire
- `montant_brut`, `montant_marge_loyer`, `montant_marge_caution`, `montant_net`
- `mode`, `date_prevue`, `date_effective`, `reference_transaction`, `statut`
- `id_mouvement_origine` **FK? → MOUVEMENT_FINANCIER**
- `reference_preuve`

**RETENUE_CAUTION**  
`RETENUE_CAUTION(`  
- `id_retenue_caution` **PK**
- `id_sortie_location` **FK → SORTIE_LOCATION**, obligatoire
- `id_profil_bailleur_proposant` **FK → PROFIL_COMPTE**, obligatoire
- `montant_initial_propose`, `motif`, `date_proposition`, `etat`
- `id_compte_administrateur_decision` **FK? → COMPTE**
- `decision`, `motif_decision`, `date_decision`, `montant_final_retenu`

**JUSTIFICATIF_RETENUE**  
`JUSTIFICATIF_RETENUE(`  
- `id_justificatif_retenue` **PK**
- `id_retenue_caution` **FK → RETENUE_CAUTION**, obligatoire
- `reference_fichier`, `type_preuve`, `description`, `date_depot`

**SORTIE_LOCATION**  
`SORTIE_LOCATION(`  
- `id_sortie_location` **PK**
- `id_location` **FK → LOCATION**, **UQ**, obligatoire
- `date_sortie_constatee`, `id_compte_acteur` **FK? → COMPTE**
- `etat_sortie`, `remarques`, `date_validation`

### 3.8 Réclamations et incidents

**RECLAMATION**  
`RECLAMATION(`  
- `id_reclamation` **PK**, `reference_reclamation` **UQ**
- `id_personne_concernee` **FK → PERSONNE**, obligatoire
- `id_demande_visite` **FK? → DEMANDE_VISITE**
- `id_annonce` **FK? → ANNONCE**
- `id_location` **FK? → LOCATION**
- `type_reclamation`, `description_origine`, `verbatim_initial`, `canal_entree`
- `statut`, `date_reception`
- `id_compte_createur` **FK → COMPTE**, obligatoire
- `id_compte_responsable` **FK? → COMPTE**
- `date_prise_en_charge`, `decision_issue`, `motif_decision_cloture`
- `date_resolution`, `date_cloture`

**PIECE_RECLAMATION**  
`PIECE_RECLAMATION(`  
- `id_piece_reclamation` **PK**
- `id_reclamation` **FK → RECLAMATION**, obligatoire
- `reference_fichier`, `type_piece`, `description`, `auteur_source_depot`, `date_depot`

**NOTE_INTERNE_RECLAMATION**  
`NOTE_INTERNE_RECLAMATION(`  
- `id_note_reclamation` **PK**
- `id_reclamation` **FK → RECLAMATION**, obligatoire
- `id_compte_auteur` **FK → COMPTE**, obligatoire
- `contenu`, `date_creation`, `visibilite_interne`

### 3.9 Notifications et historique

**MODELE_NOTIFICATION**  
`MODELE_NOTIFICATION(`  
- `id_modele_notification` **PK**
- `code_evenement_declencheur`, `libelle`, `regle_ciblage_destinataires`
- `etat`, `date_creation`, `date_derniere_modification`

**VERSION_MODELE_NOTIFICATION**  
`VERSION_MODELE_NOTIFICATION(`  
- `id_version_modele_notification` **PK**
- `id_modele_notification` **FK → MODELE_NOTIFICATION**, obligatoire
- `numero_version`
- `id_compte_auteur` **FK → COMPTE**, obligatoire
- `date_creation`, `etat_version`

**CONTENU_MODELE_NOTIFICATION**  
`CONTENU_MODELE_NOTIFICATION(`  
- `id_contenu_modele_notification` **PK**
- `id_version_modele_notification` **FK → VERSION_MODELE_NOTIFICATION**, obligatoire
- `canal`, `objet_email`, `corps_message`, `variables_autorisees`, `est_actif`

**EVENEMENT_METIER**  
`EVENEMENT_METIER(`  
- `id_evenement_metier` **PK**
- `id_demande_bailleur` **FK? → DEMANDE_BAILLEUR**
- `id_annonce` **FK? → ANNONCE**
- `id_demande_visite` **FK? → DEMANDE_VISITE**
- `id_demande_location` **FK? → DEMANDE_LOCATION**
- `id_location` **FK? → LOCATION**
- `id_reclamation` **FK? → RECLAMATION**
- `type_evenement`
- `id_compte_auteur` **FK? → COMPTE**
- `id_personne_auteur` **FK? → PERSONNE**
- `etat_avant`, `etat_apres`, `motif_interne`, `message_communicable`
- `date_evenement`, `metadonnees_audit`

Pour un refus de demande de visite (DEC-053/070), le motif sélectionné et la demande éventuelle de retrait sont historisés dans l'événement du dossier ; l'examen, la clôture et le motif communicable sont attribués à ZEYNA. L'échange reçu du bailleur et le relais vers l'étudiant sont conservés dans ECHANGE_MEDIATION. Le statut `DECLINED` ne qualifie pas l'état du logement.

Pour la confirmation de réalisation (DEC-073), l'événement DEMANDE_VISITE conserve le compte ADMINISTRATEUR auteur, la date, le statut avant/après et les métadonnées d'audit ; les informations reçues de l'étudiant ou du bailleur sont conservées dans ECHANGE_MEDIATION. Les attributs existants suffisent et aucune colonne ni preuve téléversée n'est ajoutée.

**NOTIFICATION**  
`NOTIFICATION(`  
- `id_notification` **PK**
- `id_evenement_metier` **FK → EVENEMENT_METIER**, obligatoire
- `id_modele_notification` **FK → MODELE_NOTIFICATION**, obligatoire
- `id_version_modele_notification` **FK → VERSION_MODELE_NOTIFICATION**, obligatoire
- `id_personne_destinataire` **FK → PERSONNE**, obligatoire
- `id_compte_destinataire` **FK? → COMPTE**
- `categorie_profil_destinataire`, `destination_utilisee`, `reference_metier_affichable`
- `objet_instantane`, `contenu_final_instantane`
- `date_creation`, `etat_global`

**TENTATIVE_ENVOI_NOTIFICATION**  
`TENTATIVE_ENVOI_NOTIFICATION(`  
- `id_tentative_envoi` **PK**
- `id_notification` **FK → NOTIFICATION**, obligatoire
- `canal`, `numero_tentative`, `fournisseur`, `reference_externe`
- `date_tentative`, `resultat_fournisseur`, `statut_normalise`
- `code_erreur`, `message_erreur`, `date_remise`, `date_lecture`
- `date_mise_a_jour_resultat`

La séquence `numero_tentative` est propre à chaque couple notification/canal. Les reprises sont uniquement manuelles après échec définitif confirmé ; une issue incertaine entraîne une vérification du statut fournisseur sans nouvel envoi (DEC-075).

**NOTE_INTERNE_SORTIE**  
`NOTE_INTERNE_SORTIE(`  
- `id_note_sortie` **PK**
- `id_sortie_location` **FK → SORTIE_LOCATION**, obligatoire
- `id_compte_administrateur` **FK → COMPTE**, obligatoire
- `contenu`, `date_creation`

## 4. Contraintes relationnelles à préserver

Les contraintes suivantes découlent directement du MCD et des décisions citées. Leur traduction physique (index uniques partiels, contraintes différées, triggers ou transactions) sera définie seulement après validation du MLD.

| Contrainte | Traduction logique |
|---|---|
| Une PERSONNE possède au maximum un COMPTE (DEC-055). | Unicité de COMPTE.id_personne. |
| Chaque DEMANDE_VISITE conserve une adresse e-mail de contact obligatoire au dépôt (DEC-005). | DEMANDE_VISITE.email_contact_instantane est obligatoire, y compris lorsque la demande est créée sans compte étudiant. |
| Une seule demande de visite active par PERSONNE et VERSION_ANNONCE publiée (DEC-072). | Unicité conditionnelle de DEMANDE_VISITE(id_personne_demandeuse, id_version_annonce) pour les statuts non terminaux ; le prédicat exact sera traduit au modèle physique après stabilisation des statuts. |
| Chaque COMPTE possède un identifiant de connexion obligatoire, unique et indépendant des coordonnées e-mail/téléphone (DEC-066). | Unicité de COMPTE.identifiant_connexion ; valeur obligatoire. |
| Un compte n'a qu'un seul profil actif à la fois. | Unicité conditionnelle de PROFIL_COMPTE.id_compte pour les profils actifs. |
| Une affectation ADMINISTRATEUR active par compte au maximum. | Unicité conditionnelle de AFFECTATION_ROLE_INTERNE.id_compte pour les affectations actives ; l'exclusivité avec un profil opérationnel actif implique aussi un contrôle transversal. |
| Un seul réexamen par demande refusée (DEC-052). | Unicité de REEXAMEN_DEMANDE_BAILLEUR.id_demande_bailleur. |
| Chaque LOGEMENT possède un identifiant local obligatoire, unique au sein de son bâtiment (DEC-037/068). | Valeur obligatoire et unicité composée de LOGEMENT(id_batiment, identifiant_local). |
| Un logement ne peut avoir qu'une annonce publiée simultanément (DEC-036). | Unicité conditionnelle de ANNONCE.id_logement sur les annonces publiées. |
| Le numéro d'une version est propre à son annonce. | Unicité composée de VERSION_ANNONCE(id_annonce, numero_version). |
| Le numéro d'une version de contrat est propre à son contrat. | Unicité composée de VERSION_CONTRAT(id_contrat_location, numero_version). |
| Un avis au maximum par demande de visite. | Unicité de AVIS_POST_VISITE.id_demande_visite. |
| Une demande de location acceptée produit au plus une LOCATION. | Unicité de LOCATION.id_demande_location. |
| Un contrat logique au maximum par location dans le modèle initial. | Unicité de CONTRAT_LOCATION.id_location. |
| Une caution au maximum par location dans le modèle initial. | Unicité de CAUTION_LOCATION.id_location. |
| Une sortie au maximum par location. | Unicité de SORTIE_LOCATION.id_location. |
| Une réclamation peut viser zéro ou un seul contexte parmi visite, annonce et location. | Au plus une des trois FK de RECLAMATION est renseignée. |
| Un mouvement est rattaché à un seul objet financier. | Une et une seule FK parmi ECHEANCE_LOYER, ECHEANCE_CAUTION, CAUTION_LOCATION et SORTIE_LOCATION est renseignée. |
| Une notification logique ne doit pas être créée deux fois pour le même événement, modèle et destinataire. | Unicité composée de NOTIFICATION(id_evenement_metier, id_modele_notification, id_personne_destinataire) (DEC-075). |
| Les tentatives d'une notification sont ordonnées indépendamment par canal. | Unicité composée de TENTATIVE_ENVOI_NOTIFICATION(id_notification, canal, numero_tentative) (DEC-075). |
| Une version de modèle appartient à un modèle ; un contenu appartient à une version. | FK obligatoires ; unicité composée de VERSION_MODELE_NOTIFICATION(id_modele_notification, numero_version) et de CONTENU_MODELE_NOTIFICATION(id_version_modele_notification, canal). |
| Une version publiée/candidate d'annonce appartient à l'annonce qui la référence. | FK composée entre ANNONCE(id_annonce, id_version_publiee/candidate) et VERSION_ANNONCE(id_annonce, id_version_annonce). |
| Une version finale de contrat appartient au contrat qui la référence. | FK composée entre CONTRAT_LOCATION(id_contrat_location, id_version_finale) et VERSION_CONTRAT(id_contrat_location, id_version_contrat). |
| Une version de modèle utilisée par une notification appartient au modèle indiqué dans cette notification. | FK composée entre NOTIFICATION(id_modele_notification, id_version_modele_notification) et VERSION_MODELE_NOTIFICATION(id_modele_notification, id_version_modele_notification). |
| Le bâtiment d'une version d'annonce est bien le bâtiment du logement référencé. | FK composée entre VERSION_ANNONCE(id_logement, id_batiment) et LOGEMENT(id_logement, id_batiment). |
| La version d'annonce d'une demande de location correspond au logement demandé. | FK composée entre DEMANDE_LOCATION(id_version_annonce, id_logement) et VERSION_ANNONCE(id_version_annonce, id_logement), lorsque la version est renseignée. |
| Le compte associé à une personne destinataire/locataire appartient bien à cette personne. | FK composée entre LOCATION(id_compte_locataire, id_personne_locataire) et COMPTE(id_compte, id_personne), et entre NOTIFICATION(id_compte_destinataire, id_personne_destinataire) et COMPTE(id_compte, id_personne), lorsque le compte est renseigné. |
| Une demande de location et la location issue de son acceptation concernent la même personne et le même logement. | Contrôle de cohérence relationnelle sur les identifiants de personne et de logement entre DEMANDE_LOCATION et LOCATION ; les colonnes correspondantes sont déjà présentes. |
| Chaque échange de médiation concerne exactement un dossier métier parmi les six contextes. | Exactement une des six FK contextuelles de ECHANGE_MEDIATION est renseignée (DEC-063). |
| Chaque événement métier concerne exactement un dossier métier racine parmi les six contextes. | Exactement une des six FK contextuelles de EVENEMENT_METIER est renseignée (DEC-063) ; les objets enfants sont historisés sur leur dossier racine. |
| La source et le destinataire d'un mouvement sont chacun ZEYNA ou une PERSONNE. | Les deux natures sont obligatoires et prennent une valeur contrôlée parmi ZEYNA/PERSONNE ; si la nature = PERSONNE, la FK vers PERSONNE est non nulle ; si la nature = ZEYNA, la FK est nulle (DEC-064). |

Les cardinalités minimales et les règles de publication (ex. contrôle favorable du droit, photos conformes et contrôles de prix) restent des contrôles métier transactionnels lorsque leur vérification ne peut pas être exprimée par une simple FK ou contrainte d'unicité.

Pour les FK composées indiquées ci-dessus, les colonnes référencées doivent porter une contrainte d'unicité composite correspondante, même lorsque l'une des colonnes est déjà une PK. Il s'agit de contraintes d'intégrité entre données déjà prévues par le MCD, et non de nouvelles informations métier.

Les couples à rendre uniques pour permettre ces références sont : LOGEMENT(id_logement, id_batiment) ; VERSION_ANNONCE(id_annonce, id_version_annonce) et VERSION_ANNONCE(id_version_annonce, id_logement) ; VERSION_CONTRAT(id_contrat_location, id_version_contrat) ; VERSION_MODELE_NOTIFICATION(id_modele_notification, id_version_modele_notification) ; COMPTE(id_compte, id_personne). Pour contrôler que la LOCATION reprend bien la demande acceptée, DEMANDE_LOCATION doit également exposer les couples uniques (id_demande_location, id_logement) et (id_demande_location, id_personne_etudiante), référencés respectivement par LOCATION(id_demande_location, id_logement) et LOCATION(id_demande_location, id_personne_locataire).

La cohérence entre MOUVEMENT_FINANCIER.id_location et l'objet financier associé doit également être vérifiée : l'échéance, la caution ou la sortie référencée doit appartenir à la même LOCATION. Pour les objets qui portent directement id_location (ECHEANCE_LOYER, CAUTION_LOCATION et SORTIE_LOCATION), cette cohérence peut être garantie par une FK composée après ajout des couples uniques correspondants ; pour ECHEANCE_CAUTION, elle nécessite un contrôle transitif via CAUTION_LOCATION. La traduction exacte (FK composée ou contrôle transactionnel) dépendra de la structure finale des clés composites. Les quatre FK d'objet restent mutuellement exclusives, conformément à la règle de rattachement.

Les six références de dossier d'ECHANGE_MEDIATION et d'EVENEMENT_METIER sont mutuellement exclusives ; une contrainte de contrôle garantit qu'exactement une FK est renseignée dans chaque enregistrement. Les événements relatifs à un objet enfant sont rattachés à la ligne racine du dossier concerné.

Deux cycles de FK sont inhérents aux références de version conservées dans le MCD : ANNONCE pointe vers ses versions publiée/candidate tandis que VERSION_ANNONCE pointe vers ANNONCE ; CONTRAT_LOCATION pointe vers sa version finale tandis que VERSION_CONTRAT pointe vers CONTRAT_LOCATION. Le chargement initial et la modification de ces références devront tenir compte de cette dépendance circulaire au moment du modèle physique.

## 5. Points qui restent explicitement ouverts

Cette version intègre les arbitrages DEC-063 à DEC-075, dont les références métier, les règles de visite, la gouvernance des modèles de notification et les résultats d'envoi. DEC-069 à DEC-074 ne nécessitent aucune modification structurelle des relations. DEC-075 précise deux contraintes d'unicité sur les attributs déjà présents de NOTIFICATION et TENTATIVE_ENVOI_NOTIFICATION ; aucune entité ni aucun attribut n'est ajouté. Les autres points métier non résolus ci-dessous restent distincts et ne justifient pas d'ajout de périmètre :

1. **OPEN-022 à OPEN-028.** Les champs et pièces de demande locative, le cycle décisionnel, le contrat, la signature et le calendrier restent soumis aux arbitrages déjà recensés.
2. **OPEN-029 à OPEN-034 / FIN-OPEN-02 / OPEN-045.** Les preuves, paiements directs, mouvements réels, échéances et règles de caution restent soumis aux validations correspondantes. Aucun mouvement réel n'est autorisé par ce document.
3. **OPEN-035 à OPEN-037.** Les types de réclamation, leurs transitions et les pièces éventuelles restent soumis aux arbitrages correspondants. OPEN-038 et OPEN-039 sont résolus par DEC-073 ; OPEN-040 et OPEN-041 sont résolus par DEC-074/075. Le choix des fournisseurs et les durées de conservation des notifications restent hors de ces décisions, selon OPEN-020.

Les entités PIECE_DEMANDE_LOCATION et DECLARATION_PAIEMENT_DIRECT sont maintenues dans la représentation MCD 3.9 ; leur caractère provisoire reste attaché aux questions de collecte ou de preuve indiquées dans OPEN-023 et OPEN-031. PIECE_RECLAMATION reste également soumise à OPEN-037.

DEC-065 harmonise le rattachement du déclarant : DECLARATION_PAIEMENT_DIRECT référence exclusivement PERSONNE. Aucun lien direct vers COMPTE n'est requis dans le MLD.

## 6. Vérifications de cohérence de cette version

- Les 52 relations portent les noms des 52 entités du MCD-MVP-002 v3.9.
- Chaque relation possède une PK.
- Les clés étrangères listées correspondent aux relations décrites dans le MCD ; ECHANGE_MEDIATION et EVENEMENT_METIER utilisent les six FK typées exclusives de DEC-063.
- Les instantanés métier sont conservés dans les relations concernées.
- Aucune entité, aucun écran, aucun parcours et aucune règle métier nouvelle n'est introduit.
- Aucun type SQL, schéma Prisma, script SQL ou migration n'est livré dans cette version.

## 7. Validation finale du MLD

La revue de la version 0.12 est effectuée sur la branche de travail après intégration de DEC-074/075. Les contrôles donnent les résultats suivants :

- Correspondance exacte entre les 52 entités du MCD 3.9 et les 52 relations du MLD : aucune relation manquante, supplémentaire ou dupliquée.
- 52 clés primaires déclarées, soit une par relation.
- 118 références de clés étrangères ; chacune cible une relation existante dans le MLD.
- DEC-063 est appliquée : les six références typées et exclusives sont présentes dans ECHANGE_MEDIATION et EVENEMENT_METIER.
- DEC-064 est appliquée : les natures ZEYNA/PERSONNE et les références conditionnelles vers PERSONNE sont présentes pour la source et le destinataire de MOUVEMENT_FINANCIER.
- DEC-065 est appliquée : DECLARATION_PAIEMENT_DIRECT référence PERSONNE, sans lien direct supplémentaire vers COMPTE.
- DEC-066 est appliquée : COMPTE.identifiant_connexion est obligatoire, unique et indépendant des coordonnées de contact.
- DEC-068 est appliquée : LOGEMENT.identifiant_local est obligatoire et unique dans son BATIMENT ; la contrainte composée correspondante est conservée.
- DEC-069 est appliquée : les trois créneaux initiaux sont préparés par ZEYNA, l'acceptation du bailleur précède le relais à l'étudiant et la confirmation finale exige les deux accords sur le même créneau ; les attributs existants suffisent, sans ajout de colonne.
- DEC-070 est appliquée : les motifs de refus et la demande éventuelle de retrait sont tracés au moyen des attributs existants ; le statut `DECLINED` n'est posé qu'après décision de ZEYNA et ne signifie pas que le logement est indisponible.
- DEC-071 est appliquée : l'annulation avant confirmation et la médiation après confirmation utilisent le statut existant de DEMANDE_VISITE et les structures d'historique existantes ; aucune nouvelle colonne n'est ajoutée.
- DEC-072 est appliquée : l'unicité conditionnelle des demandes actives utilise les deux clés existantes PERSONNE et VERSION_ANNONCE ; aucune nouvelle colonne n'est ajoutée. Le contrôle ne rapproche pas des fiches PERSONNE distinctes.
- DEC-073 est appliquée : la confirmation de visite et l'accès à l'avis utilisent les acteurs, dates et états déjà conservés dans EVENEMENT_METIER, ECHANGE_MEDIATION et AVIS_POST_VISITE ; aucune nouvelle colonne n'est ajoutée. La durée de conservation reste soumise à OPEN-020.
- DEC-074 est appliquée : les neuf modèles actifs, les destinataires/déclencheurs, les canaux et les variables autorisées sont définis ; les tests sont adressés uniquement à l'administrateur déclencheur et ne créent pas de notification métier.
- DEC-075 est appliquée : NOTIFICATION est unique par événement/modèle/personne ; TENTATIVE_ENVOI_NOTIFICATION est unique par notification/canal/numéro. Les statuts normalisés, l'agrégation globale et les reprises manuelles après échec définitif sont définis sans ajout d'attribut.
- Les contraintes d'unicité, les relations 1–1 et les contrôles d'intégrité décrits en section 4 sont conservés.
- Les points non résolus et les éléments provisoires de la section 5 restent explicitement signalés ; cette validation ne vaut pas arbitrage de ces sujets.
- Aucun élément du modèle physique n'est créé dans ce document : pas de SQL PostgreSQL, de schéma Prisma ni de migration.

**Le MLD-MVP-001 version 0.12 est validé comme base du modèle physique du MVP V1.0.**
