// Schéma Drizzle ORM — PostgreSQL
// Source : MPD-MVP-001 (types et contraintes) et MLD-MVP-001 (relations et nullabilité).
// Exclusivité profil actif / administrateur : contrôlée par le service, en transaction.

import { sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  check,
  date,
  foreignKey,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  type AnyPgColumn,
  unique,
  uniqueIndex,
  uuid,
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
    uniqueIndex("uq_profil_actif").on(table.id_compte).where(sql`${table.etat_profil} = 'ACTIF'`),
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
    uniqueIndex("uq_affectation_active").on(table.id_compte).where(sql`${table.date_fin_validite} is null`),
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
    dates_utiles: jsonb("dates_utiles"),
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
    surface: numeric("surface", { precision: 7, scale: 2 }),
    nombre_pieces: integer("nombre_pieces"),
    est_meuble: boolean("est_meuble"),
    equipements_privatifs: jsonb("equipements_privatifs"),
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
    foreignKey({ name: "fk_annonce_version_publiee", columns: [table.id_annonce, table.id_version_publiee], foreignColumns: [versionAnnonce.id_annonce, versionAnnonce.id_version_annonce] }),
    foreignKey({ name: "fk_annonce_version_candidate", columns: [table.id_annonce, table.id_version_candidate], foreignColumns: [versionAnnonce.id_annonce, versionAnnonce.id_version_annonce] }),
    uniqueIndex("uq_annonce_publiee_logement").on(table.id_logement).where(sql`${table.statut_courant} = 'PUBLIEE'`),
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
    surface_instantanee: numeric("surface_instantanee", { precision: 7, scale: 2 }),
    nombre_pieces_instantane: integer("nombre_pieces_instantane"),
    description: text("description"),
    equipements_caracteristiques: jsonb("equipements_caracteristiques"),
    quartier_public: text("quartier_public"),
    adresse_repere_public: text("adresse_repere_public"),
    distance_ugb: numeric("distance_ugb", { precision: 6, scale: 2 }),
    disponible_a_partir_du: date("disponible_a_partir_du"),
    loyer_mensuel_bailleur: bigint("loyer_mensuel_bailleur", { mode: "bigint" }),
    marge_mensuelle_zeyna: bigint("marge_mensuelle_zeyna", { mode: "bigint" }),
    loyer_mensuel_affiche: bigint("loyer_mensuel_affiche", { mode: "bigint" }),
    caution_bailleur: bigint("caution_bailleur", { mode: "bigint" }),
    marge_zeyna_caution: bigint("marge_zeyna_caution", { mode: "bigint" }),
    caution_totale_affichee: bigint("caution_totale_affichee", { mode: "bigint" }),
    charges: text("charges"),
    duree_minimale: integer("duree_minimale"),
    etat_traitement: text("etat_traitement"),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }),
    date_soumission: timestamp("date_soumission", { withTimezone: true, precision: 3 }),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_version_annonce_id_annonce_numero_version").on(table.id_annonce, table.numero_version),
    unique("uq_version_annonce_id_annonce_id_version_annonce").on(table.id_annonce, table.id_version_annonce),
    unique("uq_version_annonce_id_version_annonce_id_logement").on(table.id_version_annonce, table.id_logement),
    foreignKey({ name: "fk_version_annonce_logement", columns: [table.id_logement, table.id_batiment], foreignColumns: [logement.id_logement, logement.id_batiment] }),
  ],
);

export const photoAnnonce = pgTable(
  "photo_annonce",
  {
    id_photo_annonce: uuid("id_photo_annonce").defaultRandom().primaryKey(),
    id_version_annonce: uuid("id_version_annonce").references((): AnyPgColumn => versionAnnonce.id_version_annonce).notNull(),
    reference_stockage: text("reference_stockage"),
    format_reel: text("format_reel"),
    poids: bigint("poids", { mode: "bigint" }),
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
    elements_delai: jsonb("elements_delai"),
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
    loyer_demande: bigint("loyer_demande", { mode: "bigint" }),
    mediane_reference: bigint("mediane_reference", { mode: "bigint" }),
    nombre_references: integer("nombre_references"),
    periode_references: text("periode_references"),
    date_references: date("date_references"),
    ecart_calcule: numeric("ecart_calcule", { precision: 7, scale: 2 }),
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
    date_collecte: date("date_collecte"),
    type_logement: text("type_logement"),
    quartier: text("quartier"),
    distance_ugb: numeric("distance_ugb", { precision: 6, scale: 2 }),
    surface: numeric("surface", { precision: 7, scale: 2 }),
    est_meuble: boolean("est_meuble"),
    caracteristiques_comparables: jsonb("caracteristiques_comparables"),
    loyer_reference: bigint("loyer_reference", { mode: "bigint" }),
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
    loyer_reference: bigint("loyer_reference", { mode: "bigint" }),
    caution_demandee_bailleur: bigint("caution_demandee_bailleur", { mode: "bigint" }),
    marge_zeyna_caution: bigint("marge_zeyna_caution", { mode: "bigint" }),
    caution_totale_affichee: bigint("caution_totale_affichee", { mode: "bigint" }),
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
    statut: text("statut").notNull().default("NOUVELLE"),
    date_soumission: timestamp("date_soumission", { withTimezone: true, precision: 3 }),
    date_mise_a_jour: timestamp("date_mise_a_jour", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    uniqueIndex("uq_demande_visite_active").on(table.id_personne_demandeuse, table.id_version_annonce).where(sql`${table.statut} not in ('CLOTUREE', 'ANNULEE', 'REFUSEE', 'LOGEMENT_INDISPONIBLE')`),
    check("ck_demande_visite_statut", sql`${table.statut} in ('NOUVELLE', 'EN_VERIFICATION', 'ATTENTE_BAILLEUR', 'ATTENTE_ETUDIANT', 'CRENEAU_A_CONVENIR', 'PLANIFIEE', 'EFFECTUEE', 'CLOTUREE', 'ANNULEE', 'REFUSEE', 'LOGEMENT_INDISPONIBLE')`),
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
    informations_contact_instantanees: jsonb("informations_contact_instantanees"),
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
    date_entree_souhaitee: date("date_entree_souhaitee"),
    loyer_instantane: bigint("loyer_instantane", { mode: "bigint" }),
    caution_instantanee: bigint("caution_instantanee", { mode: "bigint" }),
    statut: text("statut"),
    date_depot: timestamp("date_depot", { withTimezone: true, precision: 3 }),
    date_mise_a_jour: timestamp("date_mise_a_jour", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_demande_location_id_demande_location_id_logement").on(table.id_demande_location, table.id_logement),
    unique("uq_demande_location_id_demande_location_id_personne_etudiante").on(table.id_demande_location, table.id_personne_etudiante),
    foreignKey({ name: "fk_demande_location_version", columns: [table.id_version_annonce, table.id_logement], foreignColumns: [versionAnnonce.id_version_annonce, versionAnnonce.id_logement] }),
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
    date_debut_convenue: date("date_debut_convenue"),
    date_fin_prevue: date("date_fin_prevue"),
    date_entree_effective: date("date_entree_effective"),
    date_sortie_effective: date("date_sortie_effective"),
    loyer_base_bailleur: bigint("loyer_base_bailleur", { mode: "bigint" }),
    marge_zeyna_loyer: bigint("marge_zeyna_loyer", { mode: "bigint" }),
    loyer_mensuel_etudiant: bigint("loyer_mensuel_etudiant", { mode: "bigint" }),
    caution_base_bailleur: bigint("caution_base_bailleur", { mode: "bigint" }),
    marge_zeyna_caution: bigint("marge_zeyna_caution", { mode: "bigint" }),
    caution_totale_convenue: bigint("caution_totale_convenue", { mode: "bigint" }),
    statut: text("statut"),
  },
  (table) => [
    foreignKey({ name: "fk_location_compte", columns: [table.id_compte_locataire, table.id_personne_locataire], foreignColumns: [compte.id_compte, compte.id_personne] }),
    foreignKey({ name: "fk_location_demande_logement", columns: [table.id_demande_location, table.id_logement], foreignColumns: [demandeLocation.id_demande_location, demandeLocation.id_logement] }),
    foreignKey({ name: "fk_location_demande_personne", columns: [table.id_demande_location, table.id_personne_locataire], foreignColumns: [demandeLocation.id_demande_location, demandeLocation.id_personne_etudiante] }),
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
    foreignKey({ name: "fk_contrat_version_finale", columns: [table.id_contrat_location, table.id_version_finale], foreignColumns: [versionContrat.id_contrat_location, versionContrat.id_version_contrat] }),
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
    debut_periode: date("debut_periode"),
    fin_periode: date("fin_periode"),
    date_echeance: date("date_echeance"),
    montant_total_du: bigint("montant_total_du", { mode: "bigint" }),
    montant_bailleur: bigint("montant_bailleur", { mode: "bigint" }),
    marge_zeyna: bigint("marge_zeyna", { mode: "bigint" }),
    circuit_paiement: text("circuit_paiement"),
    statut_suivi: text("statut_suivi"),
    date_reglement_constatee: date("date_reglement_constatee"),
    mode_preuve: text("mode_preuve"),
    reference_preuve: text("reference_preuve"),
  },
  (table) => [
    unique("uq_echeance_loyer_id_location").on(table.id_echeance_loyer, table.id_location),
  ],
);

export const declarationPaiementDirect = pgTable(
  "declaration_paiement_direct",
  {
    id_declaration_paiement_direct: uuid("id_declaration_paiement_direct").defaultRandom().primaryKey(),
    id_echeance_loyer: uuid("id_echeance_loyer").references((): AnyPgColumn => echeanceLoyer.id_echeance_loyer).notNull(),
    id_personne_declarant: uuid("id_personne_declarant").references((): AnyPgColumn => personne.id_personne).notNull(),
    date_paiement_declaree: date("date_paiement_declaree"),
    montant_declare: bigint("montant_declare", { mode: "bigint" }),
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
    montant_caution_base: bigint("montant_caution_base", { mode: "bigint" }),
    marge_zeyna_caution: bigint("marge_zeyna_caution", { mode: "bigint" }),
    montant_total_etudiant: bigint("montant_total_etudiant", { mode: "bigint" }),
    montant_exigible_entree: bigint("montant_exigible_entree", { mode: "bigint" }),
    montant_restant_echelonne: bigint("montant_restant_echelonne", { mode: "bigint" }),
    montant_percu_zeyna: bigint("montant_percu_zeyna", { mode: "bigint" }),
    montant_base_transfere_bailleur: bigint("montant_base_transfere_bailleur", { mode: "bigint" }),
    montant_marge_conservee_zeyna: bigint("montant_marge_conservee_zeyna", { mode: "bigint" }),
    montant_base_a_restituer: bigint("montant_base_a_restituer", { mode: "bigint" }),
    regime_juridique: text("regime_juridique"),
    statut: text("statut"),
  },
  (table) => [
    unique("uq_caution_location_id_location").on(table.id_caution_location, table.id_location),
  ],
);

export const echeanceCaution = pgTable(
  "echeance_caution",
  {
    id_echeance_caution: uuid("id_echeance_caution").defaultRandom().primaryKey(),
    id_caution_location: uuid("id_caution_location").references((): AnyPgColumn => cautionLocation.id_caution_location).notNull(),
    numero_echeance: integer("numero_echeance"),
    date_prevue: date("date_prevue"),
    montant_prevu: bigint("montant_prevu", { mode: "bigint" }),
    statut: text("statut"),
    date_reglement: date("date_reglement"),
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
    id_personne_source: uuid("id_personne_source").references((): AnyPgColumn => personne.id_personne),
    id_personne_destinataire: uuid("id_personne_destinataire").references((): AnyPgColumn => personne.id_personne),
    id_compte_enregistreur: uuid("id_compte_enregistreur").references((): AnyPgColumn => compte.id_compte).notNull(),
    montant_brut: bigint("montant_brut", { mode: "bigint" }),
    montant_marge_loyer: bigint("montant_marge_loyer", { mode: "bigint" }),
    montant_marge_caution: bigint("montant_marge_caution", { mode: "bigint" }),
    montant_net: bigint("montant_net", { mode: "bigint" }),
    mode: text("mode"),
    date_prevue: date("date_prevue"),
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
    foreignKey({ name: "fk_mouvement_echeance_loyer", columns: [table.id_echeance_loyer, table.id_location], foreignColumns: [echeanceLoyer.id_echeance_loyer, echeanceLoyer.id_location] }),
    foreignKey({ name: "fk_mouvement_caution_location", columns: [table.id_caution_location, table.id_location], foreignColumns: [cautionLocation.id_caution_location, cautionLocation.id_location] }),
    foreignKey({ name: "fk_mouvement_sortie_location", columns: [table.id_sortie_location, table.id_location], foreignColumns: [sortieLocation.id_sortie_location, sortieLocation.id_location] }),
  ],
);

export const retenueCaution = pgTable(
  "retenue_caution",
  {
    id_retenue_caution: uuid("id_retenue_caution").defaultRandom().primaryKey(),
    id_sortie_location: uuid("id_sortie_location").references((): AnyPgColumn => sortieLocation.id_sortie_location).notNull(),
    id_profil_bailleur_proposant: uuid("id_profil_bailleur_proposant").references((): AnyPgColumn => profilCompte.id_profil).notNull(),
    montant_initial_propose: bigint("montant_initial_propose", { mode: "bigint" }),
    motif: text("motif"),
    date_proposition: timestamp("date_proposition", { withTimezone: true, precision: 3 }),
    etat: text("etat"),
    id_compte_administrateur_decision: uuid("id_compte_administrateur_decision").references((): AnyPgColumn => compte.id_compte),
    decision: text("decision"),
    motif_decision: text("motif_decision"),
    date_decision: timestamp("date_decision", { withTimezone: true, precision: 3 }),
    montant_final_retenu: bigint("montant_final_retenu", { mode: "bigint" }),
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
    date_sortie_constatee: date("date_sortie_constatee"),
    id_compte_acteur: uuid("id_compte_acteur").references((): AnyPgColumn => compte.id_compte),
    etat_sortie: text("etat_sortie"),
    remarques: text("remarques"),
    date_validation: timestamp("date_validation", { withTimezone: true, precision: 3 }),
  },
  (table) => [
    unique("uq_sortie_location_id_location").on(table.id_sortie_location, table.id_location),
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
    visibilite_interne: boolean("visibilite_interne"),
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
    variables_autorisees: jsonb("variables_autorisees"),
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
    metadonnees_audit: jsonb("metadonnees_audit"),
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
    foreignKey({ name: "fk_notification_version", columns: [table.id_modele_notification, table.id_version_modele_notification], foreignColumns: [versionModeleNotification.id_modele_notification, versionModeleNotification.id_version_modele_notification] }),
    foreignKey({ name: "fk_notification_compte", columns: [table.id_compte_destinataire, table.id_personne_destinataire], foreignColumns: [compte.id_compte, compte.id_personne] }),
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

// Registre technique des sessions (MPD section 17). Hors des 52 relations métier.
export const authSession = pgTable(
  "auth_session",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    id_compte: uuid("id_compte").references((): AnyPgColumn => compte.id_compte).notNull(),
    empreinte_jeton: text("empreinte_jeton").notNull().unique(),
    empreinte_csrf: text("empreinte_csrf").notNull(),
    date_creation: timestamp("date_creation", { withTimezone: true, precision: 3 }).notNull().defaultNow(),
    date_derniere_activite: timestamp("date_derniere_activite", { withTimezone: true, precision: 3 }).notNull().defaultNow(),
    date_expiration: timestamp("date_expiration", { withTimezone: true, precision: 3 }).notNull(),
    date_revocation: timestamp("date_revocation", { withTimezone: true, precision: 3 }),
  },
  (table) => [index("idx_auth_session_id_compte").on(table.id_compte)],
);
