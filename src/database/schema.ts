// Schéma Drizzle ORM 0.45.4 — PostgreSQL
// Source unique : MLD-MVP-001 v0.3 validé.
// Les noms SQL restent alignés sur les relations et colonnes du MLD.
// Les propriétés non explicitement obligatoires dans le MLD restent nullables.
// Les contraintes de cohérence complexes et index partiels sont reportés aux
// migrations SQL contrôlées ; aucune règle métier supplémentaire n'est créée.

import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";


export const personne = pgTable(
  "personne",
  {
    id_personne: uuid("id_personne").defaultRandom().primaryKey(),
    prenom: text("prenom"),
    nom: text("nom"),
    telephone_principal: text("telephone_principal"),
    email_contact: text("email_contact"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    date_mise_a_jour: timestamp("date_mise_a_jour", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const compte = pgTable(
  "compte",
  {
    id_compte: uuid("id_compte").defaultRandom().primaryKey(),
    id_personne: uuid("id_personne").references((): AnyPgColumn => personne.id_personne).notNull().unique(),
    identifiant_connexion: text("identifiant_connexion"),
    empreinte_secret: text("empreinte_secret"),
    etat: text("etat"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    date_activation: timestamp("date_activation", { withTimezone: true, precision: 3 }),
    date_suspension: timestamp("date_suspension", { withTimezone: true, precision: 3 }),
    date_derniere_authentification: timestamp("date_derniere_authentification", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_compte_id_compte_id_personne").on(table.id_compte, table.id_personne),
  ],
);

export const profilCompte = pgTable(
  "profil_compte",
  {
    id_profil: uuid("id_profil").defaultRandom().primaryKey(),
    id_compte: uuid("id_compte").references((): AnyPgColumn => compte.id_compte).notNull(),
    type_profil: text("type_profil"),
    etat_profil: text("etat_profil"),
    date_debut_activation: timestamp("date_debut_activation", { withTimezone: true, precision: 3 }),
    date_fin: timestamp("date_fin", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const roleInterne = pgTable(
  "role_interne",
  {
    id_role: uuid("id_role").defaultRandom().primaryKey(),
    code_role: text("code_role").notNull().unique(),
    libelle: text("libelle"),
    description: text("description"),
    est_actif: boolean("est_actif"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const affectationRoleInterne = pgTable(
  "affectation_role_interne",
  {
    id_affectation_role: uuid("id_affectation_role").defaultRandom().primaryKey(),
    id_compte: uuid("id_compte").references((): AnyPgColumn => compte.id_compte).notNull(),
    id_role: uuid("id_role").references((): AnyPgColumn => roleInterne.id_role).notNull(),
    id_compte_attribuant: uuid("id_compte_attribuant").references((): AnyPgColumn => compte.id_compte).notNull(),
    date_debut_validite: timestamp("date_debut_validite", { withTimezone: true, precision: 3 }),
    date_fin_validite: timestamp("date_fin_validite", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const codeVerificationEmail = pgTable(
  "code_verification_email",
  {
    id_code_verification: uuid("id_code_verification").defaultRandom().primaryKey(),
    id_compte: uuid("id_compte").references((): AnyPgColumn => compte.id_compte).notNull(),
    email_cible: text("email_cible"),
    finalite: text("finalite"),
    empreinte_code: text("empreinte_code"),
    date_emission: timestamp("date_emission", { withTimezone: true, precision: 3 }),
    date_expiration: timestamp("date_expiration", { withTimezone: true, precision: 3 }),
    nombre_tentatives: integer("nombre_tentatives"),
    etat: text("etat"),
    date_validation: timestamp("date_validation", { withTimezone: true, precision: 3 }),
    date_invalidation: timestamp("date_invalidation", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const evenementSecurite = pgTable(
  "evenement_securite",
  {
    id_evenement_securite: uuid("id_evenement_securite").defaultRandom().primaryKey(),
    id_compte: uuid("id_compte").references((): AnyPgColumn => compte.id_compte),
    id_session_pseudonymise: text("id_session_pseudonymise"),
    type_evenement: text("type_evenement"),
    horodatage: timestamp("horodatage", { withTimezone: true, precision: 3 }),
    empreinte_origine_technique: text("empreinte_origine_technique"),
    resultat: text("resultat"),
    date_purge_prevue: timestamp("date_purge_prevue", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const demandeBailleur = pgTable(
  "demande_bailleur",
  {
    id_demande_bailleur: uuid("id_demande_bailleur").defaultRandom().primaryKey(),
    reference_demande: text("reference_demande").notNull().unique(),
    id_personne_candidate: uuid("id_personne_candidate").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_compte_concerne: uuid("id_compte_concerne").references((): AnyPgColumn => compte.id_compte),
    nature_demande: text("nature_demande"),
    qualite_generale_declaree: text("qualite_generale_declaree"),
    nombre_logements_envisages: integer("nombre_logements_envisages"),
    quartier_principal: text("quartier_principal"),
    message: text("message"),
    consentement_recontact: boolean("consentement_recontact"),
    statut: text("statut"),
    date_depot: timestamp("date_depot", { withTimezone: true, precision: 3 }),
    date_prise_en_charge: timestamp("date_prise_en_charge", { withTimezone: true, precision: 3 }),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
    id_compte_decision_initiale: uuid("id_compte_decision_initiale").references((): AnyPgColumn => compte.id_compte),
    motif_interne: text("motif_interne"),
    motif_communicable: text("motif_communicable"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const reexamenDemandeBailleur = pgTable(
  "reexamen_demande_bailleur",
  {
    id_reexamen: uuid("id_reexamen").defaultRandom().primaryKey(),
    id_demande_bailleur: uuid("id_demande_bailleur").references((): AnyPgColumn => demandeBailleur.id_demande_bailleur).notNull().unique(),
    id_personne_origine: uuid("id_personne_origine").references((): AnyPgColumn => personne.id_personne).notNull(),
    motivation: text("motivation"),
    statut: text("statut"),
    date_depot: timestamp("date_depot", { withTimezone: true, precision: 3 }),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
    id_compte_reviseur: uuid("id_compte_reviseur").references((): AnyPgColumn => compte.id_compte).notNull(),
    decision: text("decision"),
    motif_decision: text("motif_decision"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const controleDroitProposition = pgTable(
  "controle_droit_proposition",
  {
    id_controle_droit: uuid("id_controle_droit").defaultRandom().primaryKey(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce).notNull(),
    id_personne_proposante: uuid("id_personne_proposante").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_personne_titulaire_droit: uuid("id_personne_titulaire_droit").references((): AnyPgColumn => personne.id_personne).notNull(),
    qualite_examinee: text("qualite_examinee"),
    resultat_controle: text("resultat_controle"),
    motif: text("motif"),
    reserve: text("reserve"),
    id_compte_verificateur: uuid("id_compte_verificateur").references((): AnyPgColumn => compte.id_compte).notNull(),
    date_verification: timestamp("date_verification", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const justificatifDroitProposition = pgTable(
  "justificatif_droit_proposition",
  {
    id_justificatif_droit: uuid("id_justificatif_droit").defaultRandom().primaryKey(),
    id_controle_droit: uuid("id_controle_droit").references((): AnyPgColumn => controleDroitProposition.id_controle_droit).notNull(),
    categorie: text("categorie"),
    type_document: text("type_document"),
    emetteur: text("emetteur"),
    dates_utiles: text("dates_utiles"),
    resultat_verification: text("resultat_verification"),
    commentaire_interne: text("commentaire_interne"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const ensembleImmobilier = pgTable(
  "ensemble_immobilier",
  {
    id_ensemble_immobilier: uuid("id_ensemble_immobilier").defaultRandom().primaryKey(),
    nom_ou_designation: text("nom_ou_designation"),
    informations_communes: text("informations_communes"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const batiment = pgTable(
  "batiment",
  {
    id_batiment: uuid("id_batiment").defaultRandom().primaryKey(),
    id_ensemble_immobilier: uuid("id_ensemble_immobilier").references((): AnyPgColumn => ensembleImmobilier.id_ensemble_immobilier),
    designation: text("designation"),
    adresse_reference: text("adresse_reference"),
    quartier_zone: text("quartier_zone"),
    coordonnees_ou_repere: text("coordonnees_ou_repere"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const logement = pgTable(
  "logement",
  {
    id_logement: uuid("id_logement").defaultRandom().primaryKey(),
    id_batiment: uuid("id_batiment").references((): AnyPgColumn => batiment.id_batiment).notNull(),
    designation_unite: text("designation_unite"),
    identifiant_local: text("identifiant_local"),
    type_categorie_unite: text("type_categorie_unite"),
    surface: numeric("surface", { precision: 10, scale: 2 }),
    nombre_pieces: integer("nombre_pieces"),
    est_meuble: boolean("est_meuble"),
    equipements_privatifs: text("equipements_privatifs"),
  },
  (table) => [
    unique("uq_logement_id_batiment_identifiant_local").on(table.id_batiment, table.identifiant_local),
    unique("uq_logement_id_logement_id_batiment").on(table.id_logement, table.id_batiment),
  ],
);

export const annonce = pgTable(
  "annonce",
  {
    id_annonce: uuid("id_annonce").defaultRandom().primaryKey(),
    id_logement: uuid("id_logement").references((): AnyPgColumn => logement.id_logement).notNull(),
    id_profil_bailleur_deposant: uuid("id_profil_bailleur_deposant").references((): AnyPgColumn => profilCompte.id_profil).notNull(),
    statut_courant: text("statut_courant"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    id_version_publiee: uuid("id_version_publiee").references((): AnyPgColumn => versionAnnonce.id_version_annonce),
    id_version_candidate: uuid("id_version_candidate").references((): AnyPgColumn => versionAnnonce.id_version_annonce),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const versionAnnonce = pgTable(
  "version_annonce",
  {
    id_version_annonce: uuid("id_version_annonce").defaultRandom().primaryKey(),
    id_annonce: uuid("id_annonce").references((): AnyPgColumn => annonce.id_annonce).notNull(),
    numero_version: integer("numero_version"),
    id_logement: uuid("id_logement").references((): AnyPgColumn => logement.id_logement).notNull(),
    id_batiment: uuid("id_batiment").references((): AnyPgColumn => batiment.id_batiment).notNull(),
    titre: text("titre"),
    type_logement_instantane: text("type_logement_instantane"),
    est_meuble_instantane: boolean("est_meuble_instantane"),
    surface_instantanee: numeric("surface_instantanee", { precision: 10, scale: 2 }),
    nombre_pieces_instantane: integer("nombre_pieces_instantane"),
    description: text("description"),
    equipements_caracteristiques: text("equipements_caracteristiques"),
    quartier_public: text("quartier_public"),
    adresse_repere_public: text("adresse_repere_public"),
    distance_ugb: numeric("distance_ugb", { precision: 10, scale: 2 }),
    disponible_a_partir_du: timestamp("disponible_a_partir_du", { withTimezone: true, precision: 3 }),
    loyer_mensuel_bailleur: numeric("loyer_mensuel_bailleur", { precision: 14, scale: 2 }),
    marge_mensuelle_zeyna: numeric("marge_mensuelle_zeyna", { precision: 14, scale: 2 }),
    loyer_mensuel_affiche: numeric("loyer_mensuel_affiche", { precision: 14, scale: 2 }),
    caution_bailleur: numeric("caution_bailleur", { precision: 14, scale: 2 }),
    marge_zeyna_caution: numeric("marge_zeyna_caution", { precision: 14, scale: 2 }),
    caution_totale_affichee: numeric("caution_totale_affichee", { precision: 14, scale: 2 }),
    charges: numeric("charges", { precision: 14, scale: 2 }),
    duree_minimale: text("duree_minimale"),
    etat_traitement: text("etat_traitement"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    date_soumission: timestamp("date_soumission", { withTimezone: true, precision: 3 }),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_version_annonce_id_annonce_numero_version").on(table.id_annonce, table.numero_version),
    unique("uq_version_annonce_id_annonce_id_version_annonce").on(table.id_annonce, table.id_version_annonce),
    unique("uq_version_annonce_id_version_annonce_id_logement").on(table.id_version_annonce, table.id_logement),
  ],
);

export const photoAnnonce = pgTable(
  "photo_annonce",
  {
    id_photo_annonce: uuid("id_photo_annonce").defaultRandom().primaryKey(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce).notNull(),
    reference_stockage: text("reference_stockage"),
    format_reel: text("format_reel"),
    poids: integer("poids"),
    largeur: integer("largeur"),
    hauteur: integer("hauteur"),
    ordre_presentation: integer("ordre_presentation"),
    est_photo_principale: boolean("est_photo_principale"),
    etat_conformite: text("etat_conformite"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const decisionModeration = pgTable(
  "decision_moderation",
  {
    id_decision_moderation: uuid("id_decision_moderation").defaultRandom().primaryKey(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce).notNull(),
    id_compte_administrateur: uuid("id_compte_administrateur").references((): AnyPgColumn => compte.id_compte).notNull(),
    resultat: text("resultat"),
    motif_interne: text("motif_interne"),
    commentaire_bailleur: text("commentaire_bailleur"),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
    date_prise_en_charge: timestamp("date_prise_en_charge", { withTimezone: true, precision: 3 }),
    elements_delai: text("elements_delai"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const controleLoyer = pgTable(
  "controle_loyer",
  {
    id_controle_loyer: uuid("id_controle_loyer").defaultRandom().primaryKey(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce).notNull(),
    loyer_demande: numeric("loyer_demande", { precision: 14, scale: 2 }),
    mediane_reference: numeric("mediane_reference", { precision: 14, scale: 2 }),
    nombre_references: integer("nombre_references"),
    periode_references: text("periode_references"),
    date_references: timestamp("date_references", { withTimezone: true, precision: 3 }),
    ecart_calcule: numeric("ecart_calcule", { precision: 14, scale: 2 }),
    justification_bailleur: text("justification_bailleur"),
    resultat_controle: text("resultat_controle"),
    motif: text("motif"),
    id_compte_administrateur: uuid("id_compte_administrateur").references((): AnyPgColumn => compte.id_compte).notNull(),
    date_controle: timestamp("date_controle", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const referenceComparaisonLoyer = pgTable(
  "reference_comparaison_loyer",
  {
    id_reference_loyer: uuid("id_reference_loyer").defaultRandom().primaryKey(),
    id_controle_loyer: uuid("id_controle_loyer").references((): AnyPgColumn => controleLoyer.id_controle_loyer).notNull(),
    provenance_source: text("provenance_source"),
    date_collecte: timestamp("date_collecte", { withTimezone: true, precision: 3 }),
    type_logement: text("type_logement"),
    quartier: text("quartier"),
    distance_ugb: numeric("distance_ugb", { precision: 10, scale: 2 }),
    surface: numeric("surface", { precision: 10, scale: 2 }),
    est_meuble: boolean("est_meuble"),
    caracteristiques_comparables: text("caracteristiques_comparables"),
    loyer_reference: numeric("loyer_reference", { precision: 14, scale: 2 }),
    etat_validite: text("etat_validite"),
    motif_exclusion: text("motif_exclusion"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const controleCaution = pgTable(
  "controle_caution",
  {
    id_controle_caution: uuid("id_controle_caution").defaultRandom().primaryKey(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce).notNull(),
    loyer_reference: numeric("loyer_reference", { precision: 14, scale: 2 }),
    caution_demandee_bailleur: numeric("caution_demandee_bailleur", { precision: 14, scale: 2 }),
    marge_zeyna_caution: numeric("marge_zeyna_caution", { precision: 14, scale: 2 }),
    caution_totale_affichee: numeric("caution_totale_affichee", { precision: 14, scale: 2 }),
    regime_juridique_examine: text("regime_juridique_examine"),
    plafond_ou_regle_appliquee: text("plafond_ou_regle_appliquee"),
    alerte: text("alerte"),
    resultat: text("resultat"),
    motif: text("motif"),
    id_compte_verificateur: uuid("id_compte_verificateur").references((): AnyPgColumn => compte.id_compte).notNull(),
    date_verification: timestamp("date_verification", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const demandeVisite = pgTable(
  "demande_visite",
  {
    id_demande_visite: uuid("id_demande_visite").defaultRandom().primaryKey(),
    reference_demande: text("reference_demande").notNull().unique(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce).notNull(),
    id_personne_demandeuse: uuid("id_personne_demandeuse").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_compte_etudiant: uuid("id_compte_etudiant").references((): AnyPgColumn => compte.id_compte),
    nom_contact_instantane: text("nom_contact_instantane"),
    telephone_contact_instantane: text("telephone_contact_instantane"),
    email_contact_instantane: text("email_contact_instantane"),
    message: text("message"),
    statut: text("statut"),
    date_soumission: timestamp("date_soumission", { withTimezone: true, precision: 3 }),
    date_mise_a_jour: timestamp("date_mise_a_jour", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const creneauVisite = pgTable(
  "creneau_visite",
  {
    id_creneau_visite: uuid("id_creneau_visite").defaultRandom().primaryKey(),
    id_demande_visite: uuid("id_demande_visite").references((): AnyPgColumn => demandeVisite.id_demande_visite).notNull(),
    debut: timestamp("debut", { withTimezone: true, precision: 3 }),
    fin: timestamp("fin", { withTimezone: true, precision: 3 }),
    origine_proposition: text("origine_proposition"),
    id_compte_auteur: uuid("id_compte_auteur").references((): AnyPgColumn => compte.id_compte),
    destinataire_metier: text("destinataire_metier"),
    etat_creneau: text("etat_creneau"),
    decision: text("decision"),
    date_proposition: timestamp("date_proposition", { withTimezone: true, precision: 3 }),
    date_selection_etudiant: timestamp("date_selection_etudiant", { withTimezone: true, precision: 3 }),
    date_validation_bailleur: timestamp("date_validation_bailleur", { withTimezone: true, precision: 3 }),
    date_confirmation_finale: timestamp("date_confirmation_finale", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const avisPostVisite = pgTable(
  "avis_post_visite",
  {
    id_avis_post_visite: uuid("id_avis_post_visite").defaultRandom().primaryKey(),
    id_demande_visite: uuid("id_demande_visite").references((): AnyPgColumn => demandeVisite.id_demande_visite).notNull().unique(),
    id_compte_etudiant_auteur: uuid("id_compte_etudiant_auteur").references((): AnyPgColumn => compte.id_compte).notNull(),
    reponse_interet: text("reponse_interet"),
    commentaire: text("commentaire"),
    date_soumission: timestamp("date_soumission", { withTimezone: true, precision: 3 }),
    etat_retour: text("etat_retour"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const messageContact = pgTable(
  "message_contact",
  {
    id_message_contact: uuid("id_message_contact").defaultRandom().primaryKey(),
    id_personne_expediteur: uuid("id_personne_expediteur").references((): AnyPgColumn => personne.id_personne).notNull(),
    profil_declare: text("profil_declare"),
    contenu: text("contenu"),
    date_soumission: timestamp("date_soumission", { withTimezone: true, precision: 3 }),
    etat_transmission: text("etat_transmission"),
    informations_contact_instantanees: text("informations_contact_instantanees"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const echangeMediation = pgTable(
  "echange_mediation",
  {
    id_echange_mediation: uuid("id_echange_mediation").defaultRandom().primaryKey(),
    id_demande_bailleur: uuid("id_demande_bailleur").references((): AnyPgColumn => demandeBailleur.id_demande_bailleur),
    id_annonce: uuid("id_annonce").references((): AnyPgColumn => annonce.id_annonce),
    id_demande_visite: uuid("id_demande_visite").references((): AnyPgColumn => demandeVisite.id_demande_visite),
    id_demande_location: uuid("id_demande_location").references((): AnyPgColumn => demandeLocation.id_demande_location),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location),
    id_reclamation: uuid("id_reclamation").references((): AnyPgColumn => reclamation.id_reclamation),
    id_compte_relais: uuid("id_compte_relais").references((): AnyPgColumn => compte.id_compte),
    id_personne_externe: uuid("id_personne_externe").references((): AnyPgColumn => personne.id_personne),
    role_au_moment_echange: text("role_au_moment_echange"),
    destinataire_metier: text("destinataire_metier"),
    sens: text("sens"),
    canal: text("canal"),
    contenu_ou_resume: text("contenu_ou_resume"),
    visibilite: text("visibilite"),
    date_echange: timestamp("date_echange", { withTimezone: true, precision: 3 }),
    resultat_relais: text("resultat_relais"),
  },
  (table) => [
    check("ck_echange_mediation_one_context", sql`num_nonnulls(${table.id_demande_bailleur}, ${table.id_annonce}, ${table.id_demande_visite}, ${table.id_demande_location}, ${table.id_location}, ${table.id_reclamation}) = 1`),
  ],
);

export const noteInterneVisite = pgTable(
  "note_interne_visite",
  {
    id_note_visite: uuid("id_note_visite").defaultRandom().primaryKey(),
    id_demande_visite: uuid("id_demande_visite").references((): AnyPgColumn => demandeVisite.id_demande_visite).notNull(),
    id_compte_administrateur: uuid("id_compte_administrateur").references((): AnyPgColumn => compte.id_compte).notNull(),
    contenu: text("contenu"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const demandeLocation = pgTable(
  "demande_location",
  {
    id_demande_location: uuid("id_demande_location").defaultRandom().primaryKey(),
    reference_dossier: text("reference_dossier").notNull().unique(),
    id_personne_etudiante: uuid("id_personne_etudiante").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_logement: uuid("id_logement").references((): AnyPgColumn => logement.id_logement).notNull(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce),
    id_demande_visite_origine: uuid("id_demande_visite_origine").references((): AnyPgColumn => demandeVisite.id_demande_visite),
    date_entree_souhaitee: timestamp("date_entree_souhaitee", { withTimezone: true, precision: 3 }),
    loyer_instantane: numeric("loyer_instantane", { precision: 14, scale: 2 }),
    caution_instantanee: numeric("caution_instantanee", { precision: 14, scale: 2 }),
    statut: text("statut"),
    date_depot: timestamp("date_depot", { withTimezone: true, precision: 3 }),
    date_mise_a_jour: timestamp("date_mise_a_jour", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_demande_location_id_demande_location_id_logement").on(table.id_demande_location, table.id_logement),
    unique("uq_demande_location_id_demande_location_id_personne_etudiante").on(table.id_demande_location, table.id_personne_etudiante),
  ],
);

export const pieceDemandeLocation = pgTable(
  "piece_demande_location",
  {
    id_piece_demande_location: uuid("id_piece_demande_location").defaultRandom().primaryKey(),
    id_demande_location: uuid("id_demande_location").references((): AnyPgColumn => demandeLocation.id_demande_location).notNull(),
    categorie_piece: text("categorie_piece"),
    reference_fichier: text("reference_fichier"),
    date_depot: timestamp("date_depot", { withTimezone: true, precision: 3 }),
    etat_verification: text("etat_verification"),
    resultat_controle: text("resultat_controle"),
    commentaire: text("commentaire"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const decisionDemandeLocation = pgTable(
  "decision_demande_location",
  {
    id_decision_demande_location: uuid("id_decision_demande_location").defaultRandom().primaryKey(),
    id_demande_location: uuid("id_demande_location").references((): AnyPgColumn => demandeLocation.id_demande_location).notNull(),
    id_compte_administrateur: uuid("id_compte_administrateur").references((): AnyPgColumn => compte.id_compte).notNull(),
    type_action: text("type_action"),
    issue: text("issue"),
    motif_interne: text("motif_interne"),
    message_etudiant: text("message_etudiant"),
    position_bailleur_relayee: text("position_bailleur_relayee"),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const location = pgTable(
  "location",
  {
    id_location: uuid("id_location").defaultRandom().primaryKey(),
    reference_location: text("reference_location").notNull().unique(),
    id_demande_location: uuid("id_demande_location").references((): AnyPgColumn => demandeLocation.id_demande_location).notNull().unique(),
    id_logement: uuid("id_logement").references((): AnyPgColumn => logement.id_logement).notNull(),
    id_personne_locataire: uuid("id_personne_locataire").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_compte_locataire: uuid("id_compte_locataire").references((): AnyPgColumn => compte.id_compte),
    id_profil_bailleur: uuid("id_profil_bailleur").references((): AnyPgColumn => profilCompte.id_profil).notNull(),
    date_debut_convenue: timestamp("date_debut_convenue", { withTimezone: true, precision: 3 }),
    date_fin_prevue: timestamp("date_fin_prevue", { withTimezone: true, precision: 3 }),
    date_entree_effective: timestamp("date_entree_effective", { withTimezone: true, precision: 3 }),
    date_sortie_effective: timestamp("date_sortie_effective", { withTimezone: true, precision: 3 }),
    loyer_base_bailleur: numeric("loyer_base_bailleur", { precision: 14, scale: 2 }),
    marge_zeyna_loyer: numeric("marge_zeyna_loyer", { precision: 14, scale: 2 }),
    loyer_mensuel_etudiant: numeric("loyer_mensuel_etudiant", { precision: 14, scale: 2 }),
    caution_base_bailleur: numeric("caution_base_bailleur", { precision: 14, scale: 2 }),
    marge_zeyna_caution: numeric("marge_zeyna_caution", { precision: 14, scale: 2 }),
    caution_totale_convenue: numeric("caution_totale_convenue", { precision: 14, scale: 2 }),
    statut: text("statut"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const contratLocation = pgTable(
  "contrat_location",
  {
    id_contrat_location: uuid("id_contrat_location").defaultRandom().primaryKey(),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location).notNull().unique(),
    reference_contrat: text("reference_contrat"),
    statut: text("statut"),
    date_generation: timestamp("date_generation", { withTimezone: true, precision: 3 }),
    date_validation_finale: timestamp("date_validation_finale", { withTimezone: true, precision: 3 }),
    id_version_finale: uuid("id_version_finale").references((): AnyPgColumn => versionContrat.id_version_contrat),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const versionContrat = pgTable(
  "version_contrat",
  {
    id_version_contrat: uuid("id_version_contrat").defaultRandom().primaryKey(),
    id_contrat_location: uuid("id_contrat_location").references((): AnyPgColumn => contratLocation.id_contrat_location).notNull(),
    numero_version: integer("numero_version"),
    reference_pdf: text("reference_pdf"),
    date_generation: timestamp("date_generation", { withTimezone: true, precision: 3 }),
    empreinte_integrite: text("empreinte_integrite"),
    etat: text("etat"),
    date_finalisation: timestamp("date_finalisation", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_version_contrat_id_contrat_location_numero_version").on(table.id_contrat_location, table.numero_version),
    unique("uq_version_contrat_id_contrat_location_id_version_contrat").on(table.id_contrat_location, table.id_version_contrat),
  ],
);

export const signatureContrat = pgTable(
  "signature_contrat",
  {
    id_signature_contrat: uuid("id_signature_contrat").defaultRandom().primaryKey(),
    id_version_contrat: uuid("id_version_contrat").references((): AnyPgColumn => versionContrat.id_version_contrat).notNull(),
    id_personne_signataire: uuid("id_personne_signataire").references((): AnyPgColumn => personne.id_personne).notNull(),
    qualite_signataire: text("qualite_signataire"),
    methode_signature: text("methode_signature"),
    etat_signature: text("etat_signature"),
    date_signature: timestamp("date_signature", { withTimezone: true, precision: 3 }),
    reference_preuve: text("reference_preuve"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const echeanceLoyer = pgTable(
  "echeance_loyer",
  {
    id_echeance_loyer: uuid("id_echeance_loyer").defaultRandom().primaryKey(),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location).notNull(),
    debut_periode: timestamp("debut_periode", { withTimezone: true, precision: 3 }),
    fin_periode: timestamp("fin_periode", { withTimezone: true, precision: 3 }),
    date_echeance: timestamp("date_echeance", { withTimezone: true, precision: 3 }),
    montant_total_du: numeric("montant_total_du", { precision: 14, scale: 2 }),
    montant_bailleur: numeric("montant_bailleur", { precision: 14, scale: 2 }),
    marge_zeyna: numeric("marge_zeyna", { precision: 14, scale: 2 }),
    circuit_paiement: text("circuit_paiement"),
    statut_suivi: text("statut_suivi"),
    date_reglement_constatee: timestamp("date_reglement_constatee", { withTimezone: true, precision: 3 }),
    mode_preuve: text("mode_preuve"),
    reference_preuve: text("reference_preuve"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const declarationPaiementDirect = pgTable(
  "declaration_paiement_direct",
  {
    id_declaration_paiement_direct: uuid("id_declaration_paiement_direct").defaultRandom().primaryKey(),
    id_echeance_loyer: uuid("id_echeance_loyer").references((): AnyPgColumn => echeanceLoyer.id_echeance_loyer).notNull(),
    id_personne_declarant: uuid("id_personne_declarant").references((): AnyPgColumn => personne.id_personne).notNull(),
    date_paiement_declaree: timestamp("date_paiement_declaree", { withTimezone: true, precision: 3 }),
    montant_declare: numeric("montant_declare", { precision: 14, scale: 2 }),
    mode_declare: text("mode_declare"),
    reference_preuve: text("reference_preuve"),
    date_verification_zeyna: timestamp("date_verification_zeyna", { withTimezone: true, precision: 3 }),
    etat_declaration: text("etat_declaration"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const cautionLocation = pgTable(
  "caution_location",
  {
    id_caution_location: uuid("id_caution_location").defaultRandom().primaryKey(),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location).notNull().unique(),
    montant_caution_base: numeric("montant_caution_base", { precision: 14, scale: 2 }),
    marge_zeyna_caution: numeric("marge_zeyna_caution", { precision: 14, scale: 2 }),
    montant_total_etudiant: numeric("montant_total_etudiant", { precision: 14, scale: 2 }),
    montant_exigible_entree: numeric("montant_exigible_entree", { precision: 14, scale: 2 }),
    montant_restant_echelonne: numeric("montant_restant_echelonne", { precision: 14, scale: 2 }),
    montant_percu_zeyna: numeric("montant_percu_zeyna", { precision: 14, scale: 2 }),
    montant_base_transfere_bailleur: numeric("montant_base_transfere_bailleur", { precision: 14, scale: 2 }),
    montant_marge_conservee_zeyna: numeric("montant_marge_conservee_zeyna", { precision: 14, scale: 2 }),
    montant_base_a_restituer: numeric("montant_base_a_restituer", { precision: 14, scale: 2 }),
    regime_juridique: text("regime_juridique"),
    statut: text("statut"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const echeanceCaution = pgTable(
  "echeance_caution",
  {
    id_echeance_caution: uuid("id_echeance_caution").defaultRandom().primaryKey(),
    id_caution_location: uuid("id_caution_location").references((): AnyPgColumn => cautionLocation.id_caution_location).notNull(),
    numero_echeance: integer("numero_echeance"),
    date_prevue: timestamp("date_prevue", { withTimezone: true, precision: 3 }),
    montant_prevu: numeric("montant_prevu", { precision: 14, scale: 2 }),
    statut: text("statut"),
    date_reglement: timestamp("date_reglement", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const mouvementFinancier = pgTable(
  "mouvement_financier",
  {
    id_mouvement_financier: uuid("id_mouvement_financier").defaultRandom().primaryKey(),
    reference_mouvement: text("reference_mouvement").notNull().unique(),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location).notNull(),
    id_echeance_loyer: uuid("id_echeance_loyer").references((): AnyPgColumn => echeanceLoyer.id_echeance_loyer),
    id_echeance_caution: uuid("id_echeance_caution").references((): AnyPgColumn => echeanceCaution.id_echeance_caution),
    id_caution_location: uuid("id_caution_location").references((): AnyPgColumn => cautionLocation.id_caution_location),
    id_sortie_location: uuid("id_sortie_location").references((): AnyPgColumn => sortieLocation.id_sortie_location),
    type_mouvement: text("type_mouvement"),
    nature_partie_source: text("nature_partie_source").notNull(),
    nature_partie_destinataire: text("nature_partie_destinataire").notNull(),
    id_personne_source: uuid("id_personne_source").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_personne_destinataire: uuid("id_personne_destinataire").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_compte_enregistreur: uuid("id_compte_enregistreur").references((): AnyPgColumn => compte.id_compte).notNull(),
    montant_brut: numeric("montant_brut", { precision: 14, scale: 2 }),
    montant_marge_loyer: numeric("montant_marge_loyer", { precision: 14, scale: 2 }),
    montant_marge_caution: numeric("montant_marge_caution", { precision: 14, scale: 2 }),
    montant_net: numeric("montant_net", { precision: 14, scale: 2 }),
    mode: text("mode"),
    date_prevue: timestamp("date_prevue", { withTimezone: true, precision: 3 }),
    date_effective: timestamp("date_effective", { withTimezone: true, precision: 3 }),
    reference_transaction: text("reference_transaction"),
    statut: text("statut"),
    id_mouvement_origine: uuid("id_mouvement_origine").references((): AnyPgColumn => mouvementFinancier.id_mouvement_financier),
    reference_preuve: text("reference_preuve"),
  },
  (table) => [
    check("ck_mouvement_financier_one_object", sql`num_nonnulls(${table.id_echeance_loyer}, ${table.id_echeance_caution}, ${table.id_caution_location}, ${table.id_sortie_location}) = 1`),
    check("ck_mouvement_financier_source_nature", sql`${table.nature_partie_source} in ('ZEYNA', 'PERSONNE') and ((${table.nature_partie_source} = 'PERSONNE' and ${table.id_personne_source} is not null) or (${table.nature_partie_source} = 'ZEYNA' and ${table.id_personne_source} is null))`),
    check("ck_mouvement_financier_dest_nature", sql`${table.nature_partie_destinataire} in ('ZEYNA', 'PERSONNE') and ((${table.nature_partie_destinataire} = 'PERSONNE' and ${table.id_personne_destinataire} is not null) or (${table.nature_partie_destinataire} = 'ZEYNA' and ${table.id_personne_destinataire} is null))`),
  ],
);

export const retenueCaution = pgTable(
  "retenue_caution",
  {
    id_retenue_caution: uuid("id_retenue_caution").defaultRandom().primaryKey(),
    id_sortie_location: uuid("id_sortie_location").references((): AnyPgColumn => sortieLocation.id_sortie_location).notNull(),
    id_profil_bailleur_proposant: uuid("id_profil_bailleur_proposant").references((): AnyPgColumn => profilCompte.id_profil).notNull(),
    montant_initial_propose: numeric("montant_initial_propose", { precision: 14, scale: 2 }),
    motif: text("motif"),
    date_proposition: timestamp("date_proposition", { withTimezone: true, precision: 3 }),
    etat: text("etat"),
    id_compte_administrateur_decision: uuid("id_compte_administrateur_decision").references((): AnyPgColumn => compte.id_compte),
    decision: text("decision"),
    motif_decision: text("motif_decision"),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
    montant_final_retenu: numeric("montant_final_retenu", { precision: 14, scale: 2 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const justificatifRetenue = pgTable(
  "justificatif_retenue",
  {
    id_justificatif_retenue: uuid("id_justificatif_retenue").defaultRandom().primaryKey(),
    id_retenue_caution: uuid("id_retenue_caution").references((): AnyPgColumn => retenueCaution.id_retenue_caution).notNull(),
    reference_fichier: text("reference_fichier"),
    type_preuve: text("type_preuve"),
    description: text("description"),
    date_depot: timestamp("date_depot", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const sortieLocation = pgTable(
  "sortie_location",
  {
    id_sortie_location: uuid("id_sortie_location").defaultRandom().primaryKey(),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location).notNull().unique(),
    date_sortie_constatee: timestamp("date_sortie_constatee", { withTimezone: true, precision: 3 }),
    id_compte_acteur: uuid("id_compte_acteur").references((): AnyPgColumn => compte.id_compte),
    etat_sortie: text("etat_sortie"),
    remarques: text("remarques"),
    date_validation: timestamp("date_validation", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const reclamation = pgTable(
  "reclamation",
  {
    id_reclamation: uuid("id_reclamation").defaultRandom().primaryKey(),
    reference_reclamation: text("reference_reclamation").notNull().unique(),
    id_personne_concernee: uuid("id_personne_concernee").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_demande_visite: uuid("id_demande_visite").references((): AnyPgColumn => demandeVisite.id_demande_visite),
    id_annonce: uuid("id_annonce").references((): AnyPgColumn => annonce.id_annonce),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location),
    type_reclamation: text("type_reclamation"),
    description_origine: text("description_origine"),
    verbatim_initial: text("verbatim_initial"),
    canal_entree: text("canal_entree"),
    statut: text("statut"),
    date_reception: timestamp("date_reception", { withTimezone: true, precision: 3 }),
    id_compte_createur: uuid("id_compte_createur").references((): AnyPgColumn => compte.id_compte).notNull(),
    id_compte_responsable: uuid("id_compte_responsable").references((): AnyPgColumn => compte.id_compte),
    date_prise_en_charge: timestamp("date_prise_en_charge", { withTimezone: true, precision: 3 }),
    decision_issue: text("decision_issue"),
    motif_decision_cloture: text("motif_decision_cloture"),
    date_resolution: timestamp("date_resolution", { withTimezone: true, precision: 3 }),
    date_cloture: timestamp("date_cloture", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    check("ck_reclamation_max_one_context", sql`num_nonnulls(${table.id_demande_visite}, ${table.id_annonce}, ${table.id_location}) <= 1`),
  ],
);

export const pieceReclamation = pgTable(
  "piece_reclamation",
  {
    id_piece_reclamation: uuid("id_piece_reclamation").defaultRandom().primaryKey(),
    id_reclamation: uuid("id_reclamation").references((): AnyPgColumn => reclamation.id_reclamation).notNull(),
    reference_fichier: text("reference_fichier"),
    type_piece: text("type_piece"),
    description: text("description"),
    auteur_source_depot: text("auteur_source_depot"),
    date_depot: timestamp("date_depot", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const noteInterneReclamation = pgTable(
  "note_interne_reclamation",
  {
    id_note_reclamation: uuid("id_note_reclamation").defaultRandom().primaryKey(),
    id_reclamation: uuid("id_reclamation").references((): AnyPgColumn => reclamation.id_reclamation).notNull(),
    id_compte_auteur: uuid("id_compte_auteur").references((): AnyPgColumn => compte.id_compte).notNull(),
    contenu: text("contenu"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    visibilite_interne: text("visibilite_interne"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const modeleNotification = pgTable(
  "modele_notification",
  {
    id_modele_notification: uuid("id_modele_notification").defaultRandom().primaryKey(),
    code_evenement_declencheur: text("code_evenement_declencheur"),
    libelle: text("libelle"),
    regle_ciblage_destinataires: text("regle_ciblage_destinataires"),
    etat: text("etat"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    date_derniere_modification: timestamp("date_derniere_modification", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const versionModeleNotification = pgTable(
  "version_modele_notification",
  {
    id_version_modele_notification: uuid("id_version_modele_notification").defaultRandom().primaryKey(),
    id_modele_notification: uuid("id_modele_notification").references((): AnyPgColumn => modeleNotification.id_modele_notification).notNull(),
    numero_version: integer("numero_version"),
    id_compte_auteur: uuid("id_compte_auteur").references((): AnyPgColumn => compte.id_compte).notNull(),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    etat_version: text("etat_version"),
  },
  (table) => [
    unique("uq_version_modele_notification_id_modele_notification_numero_version").on(table.id_modele_notification, table.numero_version),
    unique("uq_version_modele_notification_id_modele_notification_id_version_modele_notification").on(table.id_modele_notification, table.id_version_modele_notification),
  ],
);

export const contenuModeleNotification = pgTable(
  "contenu_modele_notification",
  {
    id_contenu_modele_notification: uuid("id_contenu_modele_notification").defaultRandom().primaryKey(),
    id_version_modele_notification: uuid("id_version_modele_notification").references((): AnyPgColumn => versionModeleNotification.id_version_modele_notification).notNull(),
    canal: text("canal"),
    objet_email: text("objet_email"),
    corps_message: text("corps_message"),
    variables_autorisees: text("variables_autorisees"),
    est_actif: boolean("est_actif"),
  },
  (table) => [
    unique("uq_contenu_modele_notification_id_version_modele_notification_canal").on(table.id_version_modele_notification, table.canal),
  ],
);

export const evenementMetier = pgTable(
  "evenement_metier",
  {
    id_evenement_metier: uuid("id_evenement_metier").defaultRandom().primaryKey(),
    id_demande_bailleur: uuid("id_demande_bailleur").references((): AnyPgColumn => demandeBailleur.id_demande_bailleur),
    id_annonce: uuid("id_annonce").references((): AnyPgColumn => annonce.id_annonce),
    id_demande_visite: uuid("id_demande_visite").references((): AnyPgColumn => demandeVisite.id_demande_visite),
    id_demande_location: uuid("id_demande_location").references((): AnyPgColumn => demandeLocation.id_demande_location),
    id_location: uuid("id_location").references((): AnyPgColumn => location.id_location),
    id_reclamation: uuid("id_reclamation").references((): AnyPgColumn => reclamation.id_reclamation),
    type_evenement: text("type_evenement"),
    id_compte_auteur: uuid("id_compte_auteur").references((): AnyPgColumn => compte.id_compte),
    id_personne_auteur: uuid("id_personne_auteur").references((): AnyPgColumn => personne.id_personne),
    etat_avant: text("etat_avant"),
    etat_apres: text("etat_apres"),
    motif_interne: text("motif_interne"),
    message_communicable: text("message_communicable"),
    date_evenement: timestamp("date_evenement", { withTimezone: true, precision: 3 }),
    metadonnees_audit: text("metadonnees_audit"),
  },
  (table) => [
    check("ck_evenement_metier_one_context", sql`num_nonnulls(${table.id_demande_bailleur}, ${table.id_annonce}, ${table.id_demande_visite}, ${table.id_demande_location}, ${table.id_location}, ${table.id_reclamation}) = 1`),
  ],
);

export const notification = pgTable(
  "notification",
  {
    id_notification: uuid("id_notification").defaultRandom().primaryKey(),
    id_evenement_metier: uuid("id_evenement_metier").references((): AnyPgColumn => evenementMetier.id_evenement_metier).notNull(),
    id_modele_notification: uuid("id_modele_notification").references((): AnyPgColumn => modeleNotification.id_modele_notification).notNull(),
    id_version_modele_notification: uuid("id_version_modele_notification").references((): AnyPgColumn => versionModeleNotification.id_version_modele_notification).notNull(),
    id_personne_destinataire: uuid("id_personne_destinataire").references((): AnyPgColumn => personne.id_personne).notNull(),
    id_compte_destinataire: uuid("id_compte_destinataire").references((): AnyPgColumn => compte.id_compte),
    categorie_profil_destinataire: text("categorie_profil_destinataire"),
    destination_utilisee: text("destination_utilisee"),
    reference_metier_affichable: text("reference_metier_affichable"),
    objet_instantane: text("objet_instantane"),
    contenu_final_instantane: text("contenu_final_instantane"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    etat_global: text("etat_global"),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

export const tentativeEnvoiNotification = pgTable(
  "tentative_envoi_notification",
  {
    id_tentative_envoi: uuid("id_tentative_envoi").defaultRandom().primaryKey(),
    id_notification: uuid("id_notification").references((): AnyPgColumn => notification.id_notification).notNull(),
    canal: text("canal"),
    numero_tentative: integer("numero_tentative"),
    fournisseur: text("fournisseur"),
    reference_externe: text("reference_externe"),
    date_tentative: timestamp("date_tentative", { withTimezone: true, precision: 3 }),
    resultat_fournisseur: text("resultat_fournisseur"),
    statut_normalise: text("statut_normalise"),
    code_erreur: text("code_erreur"),
    message_erreur: text("message_erreur"),
    date_remise: timestamp("date_remise", { withTimezone: true, precision: 3 }),
    date_lecture: timestamp("date_lecture", { withTimezone: true, precision: 3 }),
    date_mise_a_jour_resultat: timestamp("date_mise_a_jour_resultat", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_tentative_envoi_notification_id_notification_numero_tentative").on(table.id_notification, table.numero_tentative),
  ],
);

export const noteInterneSortie = pgTable(
  "note_interne_sortie",
  {
    id_note_sortie: uuid("id_note_sortie").defaultRandom().primaryKey(),
    id_sortie_location: uuid("id_sortie_location").references((): AnyPgColumn => sortieLocation.id_sortie_location).notNull(),
    id_compte_administrateur: uuid("id_compte_administrateur").references((): AnyPgColumn => compte.id_compte).notNull(),
    contenu: text("contenu"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    // Aucune contrainte composite ou CHECK supplémentaire dans le MLD pour cette table.
  ],
);

// Les FK simples sont déclarées sur les colonnes, y compris les références
// cycliques et les références multiples vers une même table.
// Les FK composites prévues au MLD (§4) seront ajoutées à la migration SQL
// initiale après génération, pour maîtriser les dépendances entre tables.
// Les index uniques conditionnels restent en attente des valeurs de statut
// exactes déjà définies dans les décisions et spécifications existantes.
