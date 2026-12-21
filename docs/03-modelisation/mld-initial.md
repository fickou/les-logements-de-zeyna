# MLD initial — Les Logements de ZEYNA

**Référence :** MLD-001  
**Version :** 0.9 — modélisation des justificatifs contractuels, contrôles, accès et conservation  
**Date :** 21 décembre 2026  
**Statut :** Brouillon de travail relu — relations, clés, contraintes logiques et traçabilité des annonces, demandes, compositions, arbitrages, consultations, notifications, réexamens et contrats structurées ; attributs métier complémentaires et types physiques à finaliser  
**Référence conceptuelle :** [MCD-001 v1.1](./mcd-initial.md)

## 1. Objectif et périmètre

Ce document traduit le MCD-001 v1.1 en relations logiques. Il identifie les tables, leurs identifiants, les clés étrangères et les contraintes déjà déductibles des décisions validées.

Ce n'est pas encore un MPD ni un script SQL exécutable. Les types ci-dessous sont des types logiques (ID, Code, Texte, DateHeure, Date, Booléen, Montant) ; leur traduction en types PostgreSQL, tailles, précision, index et contraintes physiques sera faite au MPD.

Les attributs fonctionnels du domaine immobilier/annonces, des demandes étudiantes, du suivi des groupes de colocation, du noyau contractuel et du cycle documentaire des justificatifs contractuels ont été complétés à partir des décisions et spécifications applicables. Les listes exhaustives de pièces, les règles juridiques finales de validité, les durées de conservation, les formalités CDP et la matrice détaillée d'habilitation restent ouvertes dans OPEN-030 et OPEN-031 ; elles ne sont pas transformées en règles définitives dans le présent MLD.

## 2. Conventions

- **PK** : clé primaire.
- **FK** : clé étrangère vers la clé primaire de la table indiquée.
- **UQ** : unicité.
- **NN** : valeur obligatoire (non nulle).
- **NULL** : valeur facultative.
- **UQ conditionnelle** : unicité appliquée uniquement aux lignes satisfaisant une condition métier.
- Les identifiants sont logiques ; le choix UUID/entier et les types précis restent à décider au MPD.
- Les références type_acteur + ref_acteur ou type_destinataire + ref_destinataire sont des références polymorphes temporaires : elles ne sont pas des FK relationnelles tant que les acteurs et profils concernés ne sont pas unifiés dans le modèle d'identité.

## 3. Relations et tables logiques

### 3.1 Immobilier et annonces

Les informations d'identification physique sont portées par ENSEMBLE_IMMOBILIER, BATIMENT et LOGEMENT. Les informations commerciales visibles et susceptibles d'être modifiées sont conservées dans chaque VERSION_ANNONCE afin de préserver une photographie immuable de ce qui a été soumis, contrôlé puis publié (DEC-015 et DEC-016).

**ENSEMBLE_IMMOBILIER**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_ensemble | PK, NN | Identifiant de l'ensemble immobilier |
| nom_ou_reference | Texte, NN | Nom ou référence de la résidence/du complexe |

**BATIMENT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_batiment | PK, NN | Identifiant du bâtiment |
| id_ensemble | FK → ENSEMBLE_IMMOBILIER.id_ensemble, NULL | Ensemble auquel le bâtiment appartient, le cas échéant |
| identifiant_batiment | Texte, NN | Nom, numéro ou repère permettant d'identifier le bâtiment |
| adresse_reference | Texte, NN | Adresse de référence et informations communes de localisation du bâtiment |

**LOGEMENT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_logement | PK, NN | Identifiant de l'unité locative |
| id_batiment | FK → BATIMENT.id_batiment, NN | Bâtiment qui contient le logement |
| reference_unite_locative | Texte, NN | Numéro, étage, chambre, porte ou autre repère identifiant l'unité ; peut désigner le bâtiment entier lorsque celui-ci constitue une offre indivisible |

La relation bâtiment–logement distingue l'adresse et les informations communes du bâtiment de l'identification de l'unité locative (DEC-037). Un bâtiment peut contenir plusieurs logements ; un logement appartient à un seul bâtiment.

**ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_annonce | PK, NN | Identifiant stable de l'annonce |
| id_logement | FK → LOGEMENT.id_logement, NN | Unité locative présentée |
| statut_annonce | Code, NN | État courant de l'annonce : brouillon, en vérification, à corriger, publiée, refusée, indisponible, louée ou autre état à normaliser selon le cycle complet |
| date_creation | DateHeure, NN | Date de création de l'annonce |
| id_version_publique_validee | FK composite (id_annonce, id_version_publique_validee) → VERSION_ANNONCE(id_annonce, id_version_annonce), NULL | Dernière version approuvée servant de référence au contenu public |
| id_version_candidate | FK composite (id_annonce, id_version_candidate) → VERSION_ANNONCE(id_annonce, id_version_annonce), NULL | Version candidate actuellement soumise à vérification, si applicable |

Contrainte : unicité de (id_logement, id_annonce), utilisée pour garantir que la demande référence une annonce portant sur le même logement.

Les deux références de version doivent appartenir à la même annonce. La version candidate ne peut pas être la version publique validée. Le refus initial clôt l'annonce ; une nouvelle proposition crée une nouvelle annonce et un nouvel identifiant (DEC-015). Le retrait ou la suspension d'une annonce publiée ne supprime pas l'identifiant ni les versions conservées (DEC-016).

**VERSION_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_version_annonce | PK, NN | Identifiant de la version |
| id_annonce | FK → ANNONCE.id_annonce, NN | Annonce versionnée |
| numero_version | Code, NN | Numéro ou référence de version |
| statut_version | Code, NN | État de traitement de cette version, distinct du statut courant de l'annonce |
| date_creation | DateHeure, NN | Date de création de la version |
| date_soumission | DateHeure, NULL | Date de soumission de cette version à ZEYNA |
| titre_annonce | Texte, NN | Intitulé descriptif de l'unité locative |
| type_logement | Code, NN | Chambre, studio, appartement, maison entière ou autre catégorie retenue |
| est_meuble | Booléen, NN | Indique si le logement est meublé |
| surface_m2 | Décimal logique, NN | Surface annoncée en mètres carrés |
| nombre_pieces | Entier logique, NN | Nombre de pièces annoncé |
| description | Texte, NN | Description textuelle du logement |
| quartier_declare | Texte, NN | Quartier déclaré ; le référentiel géographique et sa hiérarchie restent à préciser |
| adresse_precise | Texte, NN | Adresse ou indication permettant de localiser l'unité |
| distance_ugb_minutes_a_pied | Entier logique, NULL | Distance annoncée en minutes à pied de l'UGB, lorsqu'elle est renseignée |
| loyer_mensuel_demande_bailleur | MontantFCFA, NN | Loyer mensuel demandé par le bailleur, avant marge ZEYNA |
| montant_marge_zeyna | MontantFCFA, NN | Montant de marge fixé par ZEYNA, conservé dans l'espace de gestion interne ; zéro lorsque aucune marge n'est appliquée |
| loyer_mensuel_affiche_etudiant | MontantFCFA, NN | Montant mensuel présenté à l'étudiant |
| montant_caution | MontantFCFA, NN | Montant de caution demandé et contrôlé séparément du loyer |
| date_disponibilite | Date, NN | Date à partir de laquelle le logement est annoncé disponible |
| description_equipements | Texte, NULL | Équipements privatifs ou équipements annoncés |
| description_sanitaires | Texte, NULL | Informations descriptives relatives aux sanitaires |
| description_services_inclus | Texte, NULL | Services annoncés comme inclus |
| description_charges_incluses | Texte, NULL | Charges ou prestations annoncées comme incluses |

Tous les champs descriptifs et commerciaux de cette table constituent l'instantané de la version soumise. Une modification d'une information publique importante crée une nouvelle version ; elle ne modifie pas les valeurs d'une version antérieure (DEC-015 et DEC-016). La structure normalisée des équipements, services et charges pourra être détaillée si le référentiel dédié est arrêté.

Contraintes : unicité de (id_annonce, numero_version) et de (id_annonce, id_version_annonce), cette seconde clé candidate permettant les références composites depuis ANNONCE et EVENEMENT_ANNONCE.

**PHOTO_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_photo | PK, NN | Identifiant de la photo |
| id_version_annonce | FK → VERSION_ANNONCE.id_version_annonce, NN | Version à laquelle la photo a été soumise |
| reference_media_source | Texte, NN | Référence du fichier original stocké |
| format_source | Code, NN | Format réellement détecté du fichier source |
| poids_octets | Entier logique, NN | Taille du fichier original |
| largeur_source_pixels | Entier logique, NN | Largeur du fichier source après lecture de son orientation |
| hauteur_source_pixels | Entier logique, NN | Hauteur du fichier source après lecture de son orientation |
| ordre_affichage | Entier logique, NN | Position dans la galerie ; la position 1 constitue la photo principale |
| date_ajout | DateHeure, NN | Date d'ajout à la version |

Contraintes : unicité de (id_version_annonce, ordre_affichage) et de (id_version_annonce, id_photo) pour permettre les contrôles composites. Une version soumise comporte de 3 à 15 photos ; chaque fichier source est au format JPEG/JPG ou PNG, pèse au maximum 8 Mo et présente au minimum 1 000 pixels sur son grand côté et 700 pixels sur son petit côté. Ces contrôles sont effectués côté serveur conformément à DEC-013. Les captures d'écran, collages, photos floues, trop sombres, trompeuses ou sans rapport avec le logement sont non conformes.

**VARIANTE_PHOTO_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_variante_photo | PK, NN | Identifiant de la variante générée |
| id_photo | FK → PHOTO_ANNONCE.id_photo, NN | Photo source concernée |
| type_variante | Code, NN | Variante ordinateur, tablette, mobile ou miniature |
| reference_media_variante | Texte, NN | Référence du fichier optimisé |
| format_diffusion | Code, NN | Format de diffusion de la variante, par exemple WebP, AVIF ou format de secours |
| largeur_pixels | Entier logique, NN | Largeur de la variante |
| hauteur_pixels | Entier logique, NN | Hauteur de la variante |

Contrainte : unicité de (id_photo, type_variante). La correction d'orientation, la suppression des métadonnées personnelles et la génération de variantes ne doivent pas altérer le contenu représenté du logement (DEC-013).

**PIECE_JUSTIFICATIVE_VERSION_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_piece_justificative | PK, NN | Identifiant de la pièce justificative |
| id_version_annonce | FK → VERSION_ANNONCE.id_version_annonce, NN | Version de l'annonce à laquelle la pièce est rattachée |
| type_piece | Code, NN | Catégorie du justificatif : identité, titre/droit sur le logement, mandat ou autre catégorie à valider |
| reference_document | Texte, NN | Référence du document stocké |
| date_depot | DateHeure, NN | Date de dépôt |
| statut_piece | Code, NN | État du contrôle documentaire, valeurs à normaliser |

Contrainte : unicité de (id_version_annonce, id_piece_justificative) pour permettre les contrôles composites. Les pièces sont rattachées à la version examinée ; la liste exhaustive des pièces recevables, leurs critères de validité et leur conservation restent soumis à OPEN-016 et à la revue juridique.

**CONTROLE_VERSION_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_controle | PK, NN | Identifiant du contrôle |
| id_version_annonce | FK → VERSION_ANNONCE.id_version_annonce, NN | Version contrôlée |
| id_photo | FK composite (id_version_annonce, id_photo) → PHOTO_ANNONCE(id_version_annonce, id_photo), NULL | Photo contrôlée, si le contrôle porte sur une photo précise |
| id_piece_justificative | FK composite (id_version_annonce, id_piece_justificative) → PIECE_JUSTIFICATIVE_VERSION_ANNONCE(id_version_annonce, id_piece_justificative), NULL | Pièce contrôlée, si le contrôle porte sur un justificatif précis |
| type_controle | Code, NN | Nature du contrôle : complétude, droit à proposer, adresse, photo, prix, caution, etc. |
| resultat | Code, NN | Résultat du contrôle |
| date_controle | DateHeure, NN | Date et heure du contrôle |
| type_controleur | Code, NN | Type de l'acteur ayant réalisé le contrôle |
| ref_controleur | ID logique, NN | Référence de l'acteur ; FK à définir avec le modèle d'identité |
| motif | Texte, NULL | Motif ou observation du contrôle |

Un contrôle vise au plus une cible précise : une photo ou un justificatif. Si aucune cible n'est renseignée, le contrôle porte sur la version entière.

**DETAIL_CONTROLE_PRIX_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_controle | PK, FK → CONTROLE_VERSION_ANNONCE.id_controle, NN | Contrôle spécialisé de loyer et/ou de caution |
| mediane_loyers_comparables | MontantFCFA, NULL | Médiane de référence lorsque cinq références comparables au moins sont disponibles |
| nombre_references | Entier logique, NN | Nombre de références retenues pour le contrôle |
| date_plus_ancienne_reference | Date, NULL | Date de la référence la plus ancienne retenue |
| date_plus_recente_reference | Date, NULL | Date de la référence la plus récente retenue |
| criteres_comparabilite | Texte, NN | Synthèse des critères examinés : catégorie, quartier, distance UGB, surface, meublé, équipements, sanitaires, charges, prestations et état |
| ecart_pourcentage_mediane | Décimal logique, NULL | Écart du loyer demandé par rapport à la médiane, si calculable |
| niveau_alerte_loyer | Code, NN | Niveau d'alerte appliqué selon les seuils internes |
| justification_bailleur | Texte, NULL | Justification éventuelle fournie par le bailleur |
| montant_caution_examine | MontantFCFA, NN | Montant de caution examiné |
| loyer_reference_caution | MontantFCFA, NN | Loyer de référence utilisé pour l'examen de la caution |
| regime_caution_examine | Code ou référence, NULL | Régime juridique examiné ; nomenclature et cas applicables à valider |
| alerte_caution | Texte, NULL | Alerte ou réserve constatée lors du contrôle distinct de la caution |
| decision_humaine | Code, NN | Résultat de l'examen humain du loyer et/ou de la caution |

Cette table conserve les éléments de traçabilité demandés par DEC-014. Elle ne fige pas le référentiel des loyers comparables, sa collecte ou son dédoublonnage, qui restent ouverts dans OPEN-019. Une médiane n'est renseignée que lorsque le seuil minimum de références comparables est atteint ; un écart statistique ne provoque jamais un refus automatique.

**EVENEMENT_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_evenement_annonce | PK, NN | Identifiant de l'événement historisé |
| id_annonce | FK → ANNONCE.id_annonce, NN | Annonce concernée |
| id_version_annonce | FK composite (id_annonce, id_version_annonce) → VERSION_ANNONCE(id_annonce, id_version_annonce), NULL | Version concernée, si l'événement porte sur une version précise |
| type_evenement | Code, NN | Soumission, prise en charge, demande de correction, resoumission, décision, publication, retrait, suspension ou autre événement normalisé |
| ancien_statut | Code, NULL | État antérieur, si applicable |
| nouveau_statut | Code, NULL | Nouvel état, si applicable |
| date_evenement | DateHeure, NN | Date et heure de l'événement |
| type_auteur | Code, NN | Type de l'acteur à l'origine de l'événement |
| ref_auteur | ID logique, NN | Référence de l'auteur ; FK à définir avec le modèle d'identité |
| motif | Texte, NULL | Motif de la décision ou de l'événement |
| commentaire_bailleur | Texte, NULL | Commentaire destiné au bailleur, notamment lors d'une demande de correction ou d'un refus |
| commentaire_interne | Texte, NULL | Note interne ZEYNA, séparée du contenu communiqué au bailleur |

Les dates de soumission, prise en charge, complétude, réception des pièces complémentaires, reprise du délai, décision, publication et retrait sont reconstituables à partir des événements correspondants (DEC-012, DEC-015 et DEC-016).

**NOTIFICATION_ANNONCE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_notification_annonce | PK, NN | Identifiant de la tentative de notification |
| id_evenement_annonce | FK → EVENEMENT_ANNONCE.id_evenement_annonce, NN | Événement à l'origine de la notification |
| type_destinataire | Code, NN | Type du destinataire |
| ref_destinataire | ID logique, NN | Référence du destinataire ; FK à définir avec le modèle d'identité |
| canal | Code, NN | Canal utilisé |
| contenu | Texte, NN | Contenu communiqué |
| date_envoi | DateHeure, NN | Horodatage de l'envoi |
| resultat_transmission | Code, NN | Résultat de transmission |
| date_lecture | DateHeure, NULL | Lecture lorsqu'elle est disponible |

Une ligne représente un destinataire et un canal d'envoi. Les relances et tentatives supplémentaires sont conservées séparément.

Les événements d'annonce et les résultats de contrôle sont historisés sans écrasement. Avant publication, la version retenue doit avoir au moins trois photos conformes et tous les contrôles obligatoires validés conformément à SPEC-ANN-001. Les statuts détaillés et la normalisation des catégories de justificatifs restent à finaliser.

### 3.2 Étudiants, demandes et historique

**PROFIL_ETUDIANT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_profil_etudiant | PK, NN | Identifiant du profil étudiant |

Le rattachement du profil au compte authentifié n'est pas matérialisé par une FK dans ce MLD : le modèle commun des comptes, identités et habilitations reste à finaliser dans OPEN-031. La demande conserve les informations de contact utilisées lors de son dépôt pour ne pas dépendre d'une modification ultérieure du profil.

**DEMANDE_LOCATION**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_demande | PK, NN | Identifiant propre à la demande individuelle |
| reference_demande | Code, NN, UQ | Référence unique communiquée pour le suivi |
| id_profil_etudiant | FK → PROFIL_ETUDIANT.id_profil_etudiant, NN | Étudiant auquel la demande est rattachée |
| id_logement | FK → LOGEMENT.id_logement, NN | Unité locative demandée |
| id_annonce | FK composite (id_logement, id_annonce) → ANNONCE(id_logement, id_annonce), NN | Annonce publiée depuis laquelle la demande a été initiée |
| id_version_annonce_reference | FK composite (id_annonce, id_version_annonce_reference) → VERSION_ANNONCE(id_annonce, id_version_annonce), NN | Version exacte de l'offre affichée au moment du dépôt |
| nom_etudiant | Texte, NN | Nom repris du compte et éventuellement corrigé pour cette demande sans modifier le profil |
| prenoms_etudiant | Texte, NN | Prénoms repris du compte et éventuellement corrigés pour cette demande sans modifier le profil |
| email_contact | Texte, NN | Adresse e-mail préremplie depuis le compte étudiant |
| telephone_contact | Texte, NN | Numéro de téléphone renseigné ou confirmé avant la soumission |
| date_entree_souhaitee | Date, NN | Date d'entrée souhaitée |
| duree_location_envisagee | Texte, NULL | Durée envisagée, facultative ; format et unité à normaliser ultérieurement |
| message_complementaire | Texte, NULL | Message ou précision libre facultative |
| date_confirmation_exactitude | DateHeure, NN | Horodatage de la confirmation explicite de l'exactitude des informations |
| date_soumission | DateHeure, NN | Date et heure d'enregistrement de la demande |
| statut_demande | Code, NN | Statut courant parmi les dix statuts définis par DEC-026 |

La demande conserve une photographie des coordonnées et des informations saisies pour cette candidature. Une correction du nom ou des prénoms dans la demande ne modifie pas le profil étudiant. Le loyer et la caution affichés ne sont pas dupliqués : ils sont consultables dans la VERSION_ANNONCE exacte référencée par id_version_annonce_reference. L'annonce et la version référencées doivent correspondre au même logement.

La demande est créée uniquement après authentification, confirmation du récapitulatif, et vérification que l'annonce est publiée et que le logement est disponible. La disponibilité est contrôlée de nouveau lors du premier examen ZEYNA et avant le passage à la préparation de la location (DEC-020 à DEC-022, DEC-025 et DEC-028). Aucune visite préalable n'est exigée ; le lien optionnel avec une demande de visite reste hors du MLD tant que son association précise n'est pas arrêtée dans OPEN-031.

Aucun justificatif n'est exigé au dépôt initial. Les pièces conditionnelles, leur rattachement, leurs critères de validité, leurs habilitations et leur conservation restent à traiter dans OPEN-024 et dans le processus contractuel ; aucune table de justificatifs étudiants n'est créée dans cette version (DEC-023).

**HISTORIQUE_STATUT_DEMANDE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_historique_statut | PK, NN | Identifiant de la transition historisée |
| id_demande | FK → DEMANDE_LOCATION.id_demande, NN | Demande concernée |
| numero_cycle_traitement | Entier logique, NN | Numéro du cycle de traitement ; augmente lors d'une réouverture admise après réexamen |
| type_transition | Code, NN | Nature de la transition : soumission initiale, transition ordinaire ou réouverture après réexamen |
| ancien_statut | Code, NULL | Statut précédent ; nul pour l'enregistrement initial |
| nouveau_statut | Code, NN | Statut obtenu |
| date_changement | DateHeure, NN | Horodatage de la transition |
| type_auteur | Code, NN | Type de l'acteur ayant réalisé ou déclenché la transition |
| ref_auteur | ID logique, NN | Référence de l'acteur ; FK à définir avec le modèle d'identité |
| code_motif | Code, NULL | Motif normalisé lorsqu'il est défini ; référentiel encore ouvert dans OPEN-027 |
| motif_detaille | Texte, NULL | Motif circonstancié de la décision ou de la transition |
| message_etudiant | Texte, NULL | Information destinée à l'étudiant, séparée des notes internes |
| commentaire_interne | Texte, NULL | Commentaire interne éventuel de ZEYNA |

Les dix statuts sont : **Soumise**, **En vérification ZEYNA**, **En attente de complément**, **En examen par le bailleur**, **Acceptée — préparation**, **Non recevable**, **Refusée**, **Retirée**, **Clôturée — logement indisponible** et **Clôturée — location préparée**. Les cinq premiers sont actifs ; les cinq derniers sont terminaux. Une demande rouverte après réexamen conserve son identifiant et sa référence, démarre un nouveau cycle de traitement et conserve la décision initiale dans l'historique (DEC-026).

L'historique est append-only : une transition enregistrée ne peut pas être effacée ni réécrite lors d'une mise à jour du statut courant. Contrainte : unicité de (id_demande, id_historique_statut), clé candidate permettant à une notification de référencer une transition appartenant à la même demande. Les motifs détaillés et les critères de non-recevabilité restent à normaliser dans OPEN-027.

**ECHEANCE_DEMANDE_LOCATION**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_echeance_demande | PK, NN | Identifiant de l'échéance de traitement |
| id_demande | FK → DEMANDE_LOCATION.id_demande, NN | Demande concernée |
| type_echeance | Code, NN | Étape concernée : premier contrôle ZEYNA, transmission au bailleur, réponse du bailleur, complément étudiant, vérification du complément ou communication de décision |
| partie_responsable | Code, NN | Partie responsable du délai : ZEYNA, étudiant ou bailleur |
| date_declenchement | DateHeure, NN | Date et heure à partir desquelles le délai court |
| date_limite_initiale | DateHeure, NN | Échéance calculée selon le délai cible applicable |
| date_limite_actuelle | DateHeure, NN | Échéance actuellement applicable après un éventuel ajustement |
| date_traitement_effectif | DateHeure, NULL | Date et heure de réalisation de l'étape |
| statut_echeance | Code, NN | État de suivi de l'échéance : à suivre, réalisée, dépassée, suspendue ou annulée, à normaliser au MPD |

Une ligne représente une échéance d'une étape précise du parcours. Contrainte : unicité de (id_demande, id_echeance_demande), clé candidate permettant de rattacher les notifications à une échéance de la même demande. Les délais cibles de DEC-027 sont exprimés en jours ouvrables ; les règles exactes du calendrier, des jours fériés et des heures de coupure restent à paramétrer dans OPEN-028. Un dépassement ne provoque jamais une acceptation, un refus ou une clôture automatique.

**AJUSTEMENT_ECHEANCE_DEMANDE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_ajustement_echeance | PK, NN | Identifiant de l'ajustement |
| id_echeance_demande | FK → ECHEANCE_DEMANDE_LOCATION.id_echeance_demande, NN | Échéance concernée |
| date_limite_precedente | DateHeure, NN | Échéance avant ajustement |
| date_limite_nouvelle | DateHeure, NN | Nouvelle échéance applicable |
| date_ajustement | DateHeure, NN | Date et heure de décision de l'ajustement |
| type_auteur | Code, NN | Type de l'acteur ayant autorisé ou appliqué l'ajustement |
| ref_auteur | ID logique, NN | Référence de l'acteur ; FK à définir avec le modèle d'identité |
| motif_ajustement | Texte, NN | Motif de la prolongation ou du recalcul |

Les ajustements sont historisés ; ils permettent notamment de conserver la trace d'une prolongation de deux jours ouvrables accordée par ZEYNA à un étudiant ayant signalé une difficulté avant l'échéance (DEC-027).

**SUSPENSION_ECHEANCE_DEMANDE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_suspension_echeance | PK, NN | Identifiant de la période de suspension |
| id_echeance_demande | FK → ECHEANCE_DEMANDE_LOCATION.id_echeance_demande, NN | Échéance de traitement concernée |
| cause_suspension | Code, NN | Attente d'un complément étudiant ou vérification externe indispensable |
| date_debut_suspension | DateHeure, NN | Début de la suspension |
| date_fin_suspension | DateHeure, NULL | Fin de la suspension ; nulle tant que la suspension est en cours |
| motif | Texte, NULL | Précision sur la cause de la suspension |
| type_auteur | Code, NN | Type de l'acteur ayant déclenché ou enregistré la suspension |
| ref_auteur | ID logique, NN | Référence de l'acteur ; FK à définir avec le modèle d'identité |

Seuls les délais relevant de ZEYNA sont suspendus pendant l'attente d'un complément ou d'une vérification externe indispensable. Les délais de réponse dus par l'étudiant ou le bailleur ne sont pas suspendus par cette règle (DEC-027).

**NOTIFICATION_DEMANDE_LOCATION**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_notification_demande | PK, NN | Identifiant de la tentative de notification |
| id_demande | FK → DEMANDE_LOCATION.id_demande, NN | Demande concernée |
| id_historique_statut | FK composite (id_demande, id_historique_statut) → HISTORIQUE_STATUT_DEMANDE(id_demande, id_historique_statut), NULL | Transition à l'origine de la notification, si applicable |
| id_echeance_demande | FK composite (id_demande, id_echeance_demande) → ECHEANCE_DEMANDE_LOCATION(id_demande, id_echeance_demande), NULL | Échéance ou relance à laquelle la notification se rapporte, si applicable |
| type_destinataire | Code, NN | Type du destinataire : étudiant, bailleur ou équipe ZEYNA |
| ref_destinataire | ID logique, NN | Référence du destinataire ; FK à définir avec le modèle d'identité |
| type_notification | Code, NN | Confirmation, transmission, demande de complément, rappel, décision, retrait, clôture, retard ou autre événement normalisé |
| canal | Code, NN | Canal utilisé : plateforme, e-mail, SMS ou WhatsApp lorsque ce canal est activé et autorisé |
| contenu | Texte, NN | Contenu communiqué |
| date_envoi | DateHeure, NN | Date et heure de la tentative d'envoi |
| resultat_transmission | Code, NN | Résultat de transmission |
| date_lecture | DateHeure, NULL | Date de lecture lorsqu'elle est disponible |

Une ligne représente une tentative pour un destinataire et un canal. Au moins l'une des références id_historique_statut ou id_echeance_demande doit être renseignée ; lorsqu'une référence est présente, sa clé étrangère composite garantit qu'elle appartient à la même demande. Les nouvelles tentatives sont conservées séparément. Les notifications, relances et alertes sont médiatisées par ZEYNA ; elles ne créent aucun canal direct entre l'étudiant et le bailleur (DEC-002 et DEC-027).

### 3.3 Groupes de colocation, participants et compositions proposées

**GROUPE_CANDIDATURE_COLOCATION**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_groupe | PK, NN | Identifiant du groupe |
| id_logement | FK → LOGEMENT.id_logement, NN | Logement unique concerné par le groupe |
| statut_groupe | Code, NN | État du projet collectif : EnConstitution, Actif, ReconfirmationEnCours, ArbitrageRequis, MaintenuEnAttente, Cloture ou DissousVersParcoursIndividuel |
| date_creation | DateHeure, NN | Date de constitution du groupe |
| date_fin | DateHeure, NULL | Date de clôture ou de dissolution du projet collectif |
| motif_fin | Texte, NULL | Motif de clôture ou de dissolution, sans modifier le statut des demandes individuelles |

Aucune unicité n'est placée sur id_logement : le nombre de groupes pouvant coexister pour un même logement n'est pas plafonné par DEC-040. Le traitement de plusieurs groupes concurrents sur le même logement reste à préciser dans OPEN-031. Un groupe n'est créé qu'à partir de demandes individuelles concernant le même logement et après confirmation explicite de la volonté de participer de chaque étudiant concerné.

**PARTICIPANT_GROUPE_CANDIDATURE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_participation | PK, NN | Identifiant de la participation historique |
| id_groupe | FK → GROUPE_CANDIDATURE_COLOCATION.id_groupe, NN | Groupe concerné |
| id_demande | FK → DEMANDE_LOCATION.id_demande, NN, UQ | Demande individuelle du participant ; une demande ne peut appartenir qu'à un seul groupe |
| statut_participation | Code, NN | État de la participation : Active, Refusee, Retiree ou Terminee, selon l'événement effectivement intervenu |
| date_confirmation_volonte | DateHeure, NN | Horodatage de la confirmation explicite par l'étudiant de son souhait de participer au groupe (DEC-040) |
| canal_confirmation | Code, NN | Canal par lequel cette volonté explicite a été recueillie |
| date_entree | DateHeure, NN | Date d'effet de l'entrée dans le groupe |
| date_sortie | DateHeure, NULL | Fin de participation, le cas échéant |
| motif_sortie | Texte, NULL | Motif du refus, du retrait ou de la fin de participation |

Clés candidates : unicité de id_demande et de (id_groupe, id_demande). La seconde permet de garantir l'appartenance d'un membre à la fois au groupe indiqué et à sa demande. Une participation terminée n'est pas supprimée ; un refus ou un retrait met fin à la participation active sans effacer la demande ni son historique (DEC-041). Une participation ne devient active qu'après confirmation explicite de l'étudiant. Les demandes membres doivent concerner le même logement que le groupe et appartenir à des étudiants distincts.

**PROPOSITION_COMPOSITION_GROUPE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_proposition | PK, NN | Identifiant de la proposition de composition |
| id_groupe | FK → GROUPE_CANDIDATURE_COLOCATION.id_groupe, NN | Groupe concerné |
| numero_proposition | Entier logique, NN | Numéro séquentiel de la proposition au sein du groupe |
| date_proposition | DateHeure, NN | Date de création de la photographie de composition |
| motif_modification | Texte, NN | Événement ou motif ayant conduit à proposer cette composition |
| statut_proposition | Code, NN | État : EnAttenteConfirmations, Confirmee, NonConfirmee, AArbitrer, Remplacee ou Cloturee |
| date_confirmation_globale | DateHeure, NULL | Date à laquelle toutes les confirmations explicites requises ont été recueillies |
| type_auteur | Code, NN | Type de l'auteur de la proposition |
| ref_auteur | ID logique, NN | Référence de l'auteur ; FK à définir avec le modèle d'identité |

Contraintes : unicité de (id_groupe, id_proposition), clé candidate utilisée pour vérifier l'appartenance de la proposition au groupe ; unicité de (id_groupe, numero_proposition). Chaque modification crée une nouvelle proposition. Une proposition antérieure est immuable et reste consultable même lorsqu'elle est remplacée, refusée, arbitrée ou clôturée.

**PROPOSITION_COMPOSITION_MEMBRE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_groupe | FK composite (id_groupe, id_proposition) → PROPOSITION_COMPOSITION_GROUPE(id_groupe, id_proposition), NN ; FK composite (id_groupe, id_demande) → PARTICIPANT_GROUPE_CANDIDATURE(id_groupe, id_demande), NN | Garantit que le membre et la proposition appartiennent au même groupe |
| id_proposition | PK composite avec id_demande, NN | Proposition concernée |
| id_demande | PK composite avec id_proposition, FK composite via id_groupe vers PARTICIPANT_GROUPE_CANDIDATURE, NN | Demande individuelle incluse dans cette photographie de composition |

La clé primaire composée (id_proposition, id_demande) empêche de dupliquer une demande dans une même proposition. Une demande peut apparaître dans plusieurs propositions historiques successives. Chaque membre proposé doit déjà être un participant du groupe ; une nouvelle composition ne réécrit ni les anciennes propositions ni les demandes individuelles. Clé candidate supplémentaire : (id_groupe, id_proposition, id_demande), utilisée pour garantir les rattachements composites des participants au dossier contractuel.

**RECONFIRMATION_COMPOSITION_GROUPE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_reconfirmation | PK, NN | Identifiant de l'événement individuel |
| id_groupe | FK composite (id_groupe, id_proposition) → PROPOSITION_COMPOSITION_GROUPE(id_groupe, id_proposition), NN | Groupe auquel appartient la proposition soumise à confirmation |
| id_proposition | FK composite avec id_groupe, NN | Composition précise soumise à confirmation |
| type_destinataire | Code, NN | Type du destinataire : étudiant ou bailleur |
| ref_destinataire | ID logique, NN | Référence du destinataire ; FK à définir avec le modèle d'identité |
| etat_suivi | Code, NN | État de suivi : EnAttentePremierePeriode, RelanceAEffectuer, EnAttenteSecondePeriode, SansReponseApresSecondeEcheance, Confirmee, Refusee, ArbitrageEnCours ou Cloturee |
| date_notification | DateHeure, NN | Horodatage de référence de l'envoi initial qui déclenche le premier délai |
| date_limite_initiale | DateHeure, NN | Échéance de la première période de 48 heures à compter de date_notification |
| date_relance | DateHeure, NULL | Horodatage de l'unique relance après expiration du premier délai |
| date_limite_seconde | DateHeure, NULL | Échéance de la seconde période de 48 heures à compter de date_relance |
| reponse | Code, NULL | Réponse explicite : AccordExplicite ou RefusExplicite ; NULL en l'absence de réponse |
| commentaire_reponse | Texte, NULL | Commentaire facultatif associé à la réponse explicite |
| date_reponse | DateHeure, NULL | Date/heure de réception de la réponse explicite |

Unicité : (id_proposition, type_destinataire, ref_destinataire), soit un événement par destinataire et par proposition. Une proposition modifiée doit être confirmée individuellement par le bailleur et par chacun des étudiants qu'elle inclut. Les références de destinataires restent polymorphes tant que le modèle commun d'identité n'est pas arrêté. Le silence ne vaut ni accord ni refus et n'entraîne aucune modification automatique d'une demande ou d'une participation individuelle. Une absence de réponse après la seconde échéance passe à l'état SansReponseApresSecondeEcheance et rend l'arbitrage explicite nécessaire (DEC-043).

**NOTIFICATION_RECONFIRMATION_COMPOSITION**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_notification_reconfirmation | PK, NN | Identifiant de la tentative de notification |
| id_reconfirmation | FK → RECONFIRMATION_COMPOSITION_GROUPE.id_reconfirmation, NN | Événement individuel concerné |
| type_envoi | Code, NN | Notification initiale ou relance unique |
| canal | Code, NN | Canal utilisé : application, e-mail ou SMS, selon les règles applicables |
| numero_tentative | Entier logique, NN | Numéro de tentative sur ce canal pour ce type d'envoi |
| contenu | Texte, NN | Contenu communiqué au destinataire |
| date_envoi | DateHeure, NN | Horodatage de cet envoi ou de cette nouvelle tentative |
| resultat_transmission | Code, NN | Résultat de transmission |
| date_lecture | DateHeure, NULL | Lecture lorsqu'elle est disponible |

Une ligne représente une tentative d'envoi sur un canal donné. L'unicité de (id_reconfirmation, type_envoi, canal, numero_tentative) permet de conserver les nouveaux essais techniques sans créer une seconde relance métier. Les horodatages de référence de l'événement de reconfirmation déclenchent les délais ; les canaux, contenus, tentatives et résultats restent détaillés ici. Le traitement d'un échec de transmission et son effet éventuel sur le décompte des délais restent soumis à OPEN-032.

### 3.4 Arbitrage, consultations, notifications et réexamen

**ARBITRAGE_GROUPE_COLOCATION**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_arbitrage | PK, NN | Identifiant de l'arbitrage |
| id_groupe | FK → GROUPE_CANDIDATURE_COLOCATION.id_groupe, NN | Groupe arbitré |
| id_proposition | FK composite (id_groupe, id_proposition) → PROPOSITION_COMPOSITION_GROUPE(id_groupe, id_proposition), NN | Proposition exacte sur laquelle porte l'arbitrage |
| date_situation_declenchante | DateHeure, NN | Date/heure du fait déclencheur, notamment l'expiration de la seconde période sans réponse |
| motif_declenchement | Texte, NN | Description des faits qui rendent l'arbitrage nécessaire |
| issue | Code, NN | MaintienEnAttente, NouvelleCompositionProposée ou ClôtureGroupe (DEC-045) |
| motif_decision | Texte, NN | Motivation de la décision prise au regard des critères de DEC-045 et DEC-046 |
| date_decision | DateHeure, NN | Date/heure de validation de la décision par le responsable habilité |
| date_limite_notification | DateHeure, NN | Échéance de notification, au plus tard 24 heures ouvrables après la validation |
| type_gestionnaire | Code, NN | Type de l'acteur ayant instruit le dossier et préparé la recommandation |
| ref_gestionnaire | ID logique, NN | Référence de l'instructeur ; FK à définir avec le modèle d'identité |
| type_responsable_validation | Code, NN | Type du responsable habilité des opérations locatives ayant décidé |
| ref_responsable_validation | ID logique, NN | Référence du décideur habilité ; FK à définir avec le modèle d'identité |
| date_reexamen_prevue | DateHeure, NULL | Date de réexamen prévue si l'issue est MaintienEnAttente, au plus tard cinq jours ouvrables après la décision |
| type_responsable_suivi | Code, NULL | Type de l'acteur responsable du suivi si l'issue est MaintienEnAttente |
| ref_responsable_suivi | ID logique, NULL | Référence du responsable du suivi, à raccorder au modèle d'identité/RBAC |

Les références des acteurs sont raccordées à l'annuaire et à la matrice RBAC lorsqu'ils seront définis. Le gestionnaire instruit et recommande ; le responsable habilité rend et valide la décision. La décision initiale est conservée même si elle est ensuite réexaminée. Le calendrier technique des jours ouvrables reste à préciser dans OPEN-032.

**CONSULTATION_ARBITRAGE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_consultation | PK, NN | Identifiant de la tentative/trace de consultation |
| id_arbitrage | FK → ARBITRAGE_GROUPE_COLOCATION.id_arbitrage, NN | Arbitrage concerné |
| type_destinataire | Code, NN | Type de la personne consultée : étudiant ou bailleur |
| ref_destinataire | ID logique, NN | Référence du destinataire ; FK à finaliser avec le modèle d'identité |
| type_initiateur | Code, NN | Type de l'acteur ZEYNA ayant effectué le contact |
| ref_initiateur | ID logique, NN | Référence de l'initiateur de la consultation |
| date_contact | DateHeure, NN | Date/heure de la tentative ou du contact |
| canal | Code, NN | Canal utilisé par ZEYNA |
| objet_consultation | Texte, NN | Sujet ou question soumis à la personne consultée |
| contenu_transmis | Texte, NULL | Contenu exact communiqué, lorsqu'il est conservé |
| resultat_contact | Code, NN | Résultat de la tentative : réponse recueillie, contact établi sans réponse ou échec de contact, selon nomenclature à finaliser |
| observation | Texte, NULL | Observation ou élément de contexte recueilli |
| reponse | Texte, NULL | Réponse fournie par la personne consultée, le cas échéant |
| date_reponse | DateHeure, NULL | Date/heure de réception de la réponse |

Chaque tentative ou échange est conservé séparément, ce qui permet plusieurs consultations du même destinataire dans un même arbitrage (DEC-044). Les dates et canaux de contact sont tracés ; aucun délai obligatoire de consultation avant décision n'est ajouté à ce stade car il reste ouvert dans OPEN-032.

**DEMANDE_REEXAMEN_ARBITRAGE_GROUPE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_demande_reexamen | PK, NN | Identifiant de la contestation interne |
| id_arbitrage | FK → ARBITRAGE_GROUPE_COLOCATION.id_arbitrage, NN | Arbitrage contesté |
| type_contestataire | Code, NN | Type du contestataire : étudiant, bailleur ou participant directement affecté |
| ref_contestataire | ID logique, NN | Référence du contestataire ; FK à finaliser avec le modèle d'identité |
| id_notification_declencheur_delai | FK composite (id_arbitrage, id_notification_declencheur_delai) → NOTIFICATION_ARBITRAGE_GROUPE(id_arbitrage, id_notification), NN | Notification individuelle de l'arbitrage qui déclenche le délai de contestation |
| date_limite_depot | DateHeure, NN | Date limite de dépôt, dans les trois jours ouvrables suivant la notification individuelle |
| date_reception | DateHeure, NN | Date/heure de réception de la contestation par ZEYNA |
| motifs | Texte, NN | Motifs exposés par le contestataire |
| statut_instruction | Code, NN | État de la demande : Reçue, EnInstruction, DecisionRendue ou Cloturee |
| date_prise_en_charge | DateHeure, NULL | Date de prise en charge de l'instruction |
| date_limite_accuse_reception | DateHeure, NN | Échéance de l'accusé de réception, au plus tard un jour ouvrable après la réception |
| date_accuse_reception | DateHeure, NULL | Date/heure effective de l'accusé de réception |
| date_limite_decision | DateHeure, NN | Échéance de la décision motivée, au plus tard trois jours ouvrables après la réception |
| type_responsable_reexamen | Code, NULL | Type du responsable habilité chargé du nouvel examen, renseigné lors de son attribution |
| ref_responsable_reexamen | ID logique, NULL | Référence du responsable de réexamen ; FK à finaliser avec le modèle d'identité |
| date_attribution_reexamen | DateHeure, NULL | Date d'attribution au responsable habilité |
| date_decision | DateHeure, NULL | Date/heure de la décision de réexamen |
| resultat | Code, NULL | DecisionConfirmée, DecisionModifiée ou DecisionAnnulée (DEC-048) |
| issue_apres_reexamen | Code, NULL | NouvelleCompositionProposée, MaintienEnAttente ou ClôtureGroupe lorsque le résultat est DecisionModifiée |
| motivation_decision | Texte, NULL | Motivation de l'issue rendue |
| perimetre_suspension | Texte, NULL | Décrit l'exécution de l'issue initiale suspendue et/ou les opérations gelées pendant le réexamen, dans la mesure nécessaire |
| date_debut_suspension | DateHeure, NULL | Début effectif de la suspension ciblée, si applicable |
| date_fin_suspension | DateHeure, NULL | Fin de la suspension ciblée, si applicable |
| transfert_contractuel_bloque | Booléen, NN | Indique si le transfert reste bloqué parce que le réexamen peut affecter sa légitimité ou ses conditions |

Clé candidate : unicité de (id_arbitrage, id_demande_reexamen), utilisée par les notifications pour garantir qu'un réexamen notifié appartient au même arbitrage. La demande est propre à un contestataire et à un arbitrage ; plusieurs contestations peuvent être conservées. Elle référence la notification individuelle qui déclenche son délai de dépôt de trois jours ouvrables ; la FK composite impose que cette notification concerne le même arbitrage. Le service vérifie aussi que le destinataire de la notification est bien le contestataire. Le choix du canal ou de l'événement horodaté faisant foi et le calendrier ouvrable restent à préciser dans OPEN-032. Le responsable du réexamen est distinct du décideur initial lorsque cela est possible ; toute exception doit être motivée dans le dossier d'instruction.

**ELEMENT_REEXAMEN_ARBITRAGE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_element_reexamen | PK, NN | Identifiant de l'élément complémentaire |
| id_demande_reexamen | FK → DEMANDE_REEXAMEN_ARBITRAGE_GROUPE.id_demande_reexamen, NN | Demande de réexamen concernée |
| nature_element | Code, NN | Nature : observation, pièce justificative ou information complémentaire |
| description | Texte, NN | Description et contexte de l'élément présenté |
| reference_document | Texte, NULL | Référence du fichier conservé par le service documentaire, si l'élément est une pièce |
| type_contributeur | Code, NN | Type de l'acteur ayant soumis l'élément |
| ref_contributeur | ID logique, NN | Référence du contributeur ; FK à finaliser avec le modèle d'identité |
| date_depot | DateHeure, NN | Date/heure de dépôt ou d'ajout au dossier |

Cette table permet de rattacher plusieurs observations, informations et pièces au même réexamen. Elle conserve la référence documentaire sans préjuger des formats, conditions d'accès et durées de conservation, qui restent à définir.

**NOTIFICATION_ARBITRAGE_GROUPE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_notification | PK, NN | Identifiant de la notification ou tentative d'envoi |
| id_arbitrage | FK → ARBITRAGE_GROUPE_COLOCATION.id_arbitrage, NN | Arbitrage concerné |
| id_demande_reexamen | FK composite (id_arbitrage, id_demande_reexamen) → DEMANDE_REEXAMEN_ARBITRAGE_GROUPE(id_arbitrage, id_demande_reexamen), NULL | Demande de réexamen du même arbitrage, si la notification en découle |
| type_notification | Code, NN | Décision d'arbitrage, accusé de réception du réexamen ou résultat du réexamen |
| type_destinataire | Code, NN | Type du destinataire : étudiant ou bailleur concerné |
| ref_destinataire | ID logique, NN | Référence du destinataire ; FK à finaliser avec le modèle d'identité |
| canal | Code, NN | Canal utilisé : application ZEYNA, e-mail ou SMS |
| numero_tentative | Entier logique, NN | Numéro de tentative pour ce type de notification et ce canal |
| contenu | Texte, NN | Contenu transmis au destinataire |
| date_envoi | DateHeure, NN | Horodatage d'envoi |
| resultat_transmission | Code, NN | Résultat de transmission |
| date_lecture | DateHeure, NULL | Lecture lorsqu'elle est disponible |

Une ligne représente une tentative d'envoi pour un destinataire, un type de notification et un canal donné. Unicité : (id_arbitrage, id_demande_reexamen, type_destinataire, ref_destinataire, type_notification, canal, numero_tentative), avec prise en charge de NULL pour les notifications de l'arbitrage initial. Plusieurs canaux et essais techniques restent distincts. Une notification liée à un réexamen doit référencer le même arbitrage que celui auquel appartient la demande de réexamen. La clé candidate (id_arbitrage, id_notification) est également exposée pour permettre à DEMANDE_REEXAMEN_ARBITRAGE_GROUPE de référencer précisément la notification déclenchant le délai de contestation. Les contraintes d'unicité lorsque id_demande_reexamen est NULL sont réalisées au MPD par des index conditionnels adaptés.

### 3.5 Dossier contractuel, parties, modèle, projet et signatures

**DOSSIER_CONTRACTUEL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_dossier | PK, NN | Identifiant du dossier contractuel |
| reference_dossier | Code, NN, UQ | Référence de suivi communiquée par ZEYNA |
| id_demande | FK → DEMANDE_LOCATION.id_demande, NULL, UQ | Origine individuelle, si location individuelle |
| id_groupe | FK → GROUPE_CANDIDATURE_COLOCATION.id_groupe, NULL, UQ | Origine collective, si colocation |
| id_proposition_composition_retenue | FK composite (id_groupe, id_proposition_composition_retenue) → PROPOSITION_COMPOSITION_GROUPE(id_groupe, id_proposition), NULL | Proposition précise retenue si une composition modifiée a été reconfirmée |
| id_logement | FK → LOGEMENT.id_logement, NN | Logement effectivement visé par le contrat |
| date_transfert | DateHeure, NN | Date/heure du transfert depuis le processus de demande de location |
| date_ouverture | DateHeure, NN | Date/heure d'ouverture du dossier contractuel |
| statut_dossier | Code, NN | État du processus contractuel, nomenclature à finaliser |
| date_cloture | DateHeure, NULL | Date de clôture du dossier, signé ou clos sans contrat |
| motif_cloture | Texte, NULL | Motif de clôture lorsque le dossier n'aboutit pas à un contrat signé |

Contrainte logique obligatoire : une et une seule des deux références d'origine est renseignée (id_demande XOR id_groupe). Les deux champs sont uniques lorsqu'ils sont renseignés : une demande individuelle et un groupe produisent chacun au plus un dossier contractuel dans le périmètre de MOD-MET-001. Clés candidates composites : (id_dossier, id_groupe) et (id_dossier, id_groupe, id_proposition_composition_retenue), activées lorsque les références correspondantes sont renseignées. Le logement doit correspondre au logement de la demande ou du groupe d'origine. Si id_proposition_composition_retenue est renseigné, la proposition doit appartenir au groupe référencé ; le champ reste nul pour une location individuelle et peut rester nul lorsque la composition initiale du groupe est conservée. Le transfert n'ouvre pas un contrat et ne signifie pas que le contrat est signé.

**PARTIE_CONTRACTANTE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_partie_contractante | PK, NN | Identifiant de l'instantané de la partie juridique |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN | Dossier auquel cet instantané contractuel est propre |
| nature_personne | Code, NN | Personne physique ou personne morale |
| identite_partie | Texte, NN | Identité ou dénomination telle qu'elle doit apparaître au contrat |
| qualite_partie | Texte, NULL | Qualité juridique ou qualité déclarée dans le contrat |
| adresse_correspondance | Texte, NULL | Adresse de correspondance si elle est nécessaire au contrat |
| date_creation_instantane | DateHeure, NN | Date de création de l'instantané de l'identité contractuelle |

Cette entité représente la partie au contrat et non le compte utilisateur ou le profil opérationnel. L'instantané d'identité est propre au dossier concerné et ne doit pas être réécrit lorsqu'un profil source est modifié ; un nouveau dossier crée son propre instantané. Les informations de partie qui seront reprises dans le projet puis dans le contrat sont des instantanés contractuels. La personne morale et la personne physique qui la représente doivent être distinguées ; le lien détaillé entre leur identité et les profils de la plateforme reste polymorphe jusqu'à la finalisation du modèle d'identité et des règles de représentation.

**PARTICIPANT_DOSSIER_CONTRACTUEL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_participant_dossier | PK, NN | Identifiant de la relation entre le dossier et une partie |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN | Dossier auquel la partie participe |
| id_partie_contractante | FK composite (id_dossier, id_partie_contractante) → PARTIE_CONTRACTANTE(id_dossier, id_partie_contractante), NN | Instantané de la partie juridique de ce même dossier |
| role_partie | Code, NN | Rôle dans le dossier : Bailleur, Locataire ou autre rôle justifié et autorisé |
| id_demande | FK → DEMANDE_LOCATION.id_demande, NULL ; FK composite (id_groupe, id_demande) → PARTICIPANT_GROUPE_CANDIDATURE(id_groupe, id_demande), NULL | Demande individuelle du locataire ; pour un dossier collectif, garantit son appartenance au groupe d'origine |
| id_groupe | FK → GROUPE_CANDIDATURE_COLOCATION.id_groupe, NULL ; FK composite (id_dossier, id_groupe) → DOSSIER_CONTRACTUEL(id_dossier, id_groupe), NULL | Groupe d'origine du locataire, obligatoirement celui du dossier collectif |
| id_proposition_composition | FK composite (id_groupe, id_proposition_composition) → PROPOSITION_COMPOSITION_GROUPE(id_groupe, id_proposition), NULL ; FK composite (id_dossier, id_groupe, id_proposition_composition) → DOSSIER_CONTRACTUEL(id_dossier, id_groupe, id_proposition_composition_retenue), NULL ; FK composite (id_groupe, id_proposition_composition, id_demande) → PROPOSITION_COMPOSITION_MEMBRE(id_groupe, id_proposition, id_demande), NULL | Composition retenue dans le dossier et demande membre de cette même photographie |
| type_profil_source | Code, NN | Type du profil ou de l'identité opérationnelle à l'origine de la partie |
| ref_profil_source | ID logique, NN | Référence du profil source ; FK à finaliser avec le modèle d'identité |
| est_signataire_requis | Booléen, NN | Indique si cette partie doit signer le contrat |
| date_ajout | DateHeure, NN | Date/heure d'intégration au dossier |

Clés candidates : unicité de (id_dossier, id_participant_dossier) et de id_partie_contractante ; unicité conditionnelle de id_demande lorsqu'il est renseigné. La clé composite vers PARTIE_CONTRACTANTE garantit que l'instantané juridique appartient au même dossier. Pour un locataire d'une colocation, (id_groupe, id_demande) référence une participation du groupe et, si une proposition a été retenue, (id_groupe, id_proposition_composition, id_demande) référence un membre de cette proposition. Les membres d'une proposition exposent cette clé composée comme clé candidate. Pour une location individuelle, (id_dossier, id_demande) doit correspondre à l'origine du dossier. Le service vérifie également que le groupe et la proposition de chaque participant correspondent aux références du dossier. Les références de profils restent polymorphes ; aucun lien direct étudiant–bailleur n'est créé.

**VERSION_CONDITIONS_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_version_conditions | PK, NN | Identifiant de la photographie des conditions |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN | Dossier concerné |
| numero_version_conditions | Entier logique, NN | Numéro séquentiel de cette photographie dans le dossier |
| reference_recapitulatif | Texte, NN | Référence du récapitulatif documentaire ou structuré des conditions communiquées |
| empreinte_contenu | Texte, NN | Empreinte permettant de vérifier que le contenu confirmé n'a pas changé |
| date_creation | DateHeure, NN | Date/heure de création de la photographie |
| date_transmission | DateHeure, NULL | Date/heure à laquelle cette version est soumise aux parties |
| statut_version_conditions | Code, NN | État : EnPréparation, ÀConfirmer, Confirmée ou Remplacée |
| type_auteur | Code, NN | Type de l'acteur ayant préparé la photographie |
| ref_auteur | ID logique, NN | Référence de l'auteur ; FK à finaliser avec le modèle d'identité |

Contraintes : unicité de (id_dossier, numero_version_conditions) et de (id_dossier, id_version_conditions). Cette version conserve une photographie identique pour tous les destinataires. Toute modification des conditions génère une nouvelle version et de nouvelles confirmations ; une confirmation antérieure ne vaut jamais pour une version ultérieure. Le contenu peut contenir les informations financières et contractuelles nécessaires, mais leur ventilation entre colocataires, les modalités de paiement et les engagements solidaires ne sont pas définis par cette table et restent ouverts.

**CONFIRMATION_CONDITIONS_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_confirmation_conditions | PK, NN | Identifiant de la confirmation individuelle |
| id_dossier | NN ; FK composite (id_dossier, id_version_conditions) → VERSION_CONDITIONS_CONTRAT(id_dossier, id_version_conditions), NN ; FK composite (id_dossier, id_participant_dossier) → PARTICIPANT_DOSSIER_CONTRACTUEL(id_dossier, id_participant_dossier), NN | Garantit que la version confirmée et la partie appartiennent au même dossier |
| id_version_conditions | FK composite avec id_dossier, NN | Version exacte des conditions présentée |
| id_participant_dossier | FK composite avec id_dossier, NN | Partie appelée à confirmer |
| date_notification | DateHeure, NN | Horodatage de la transmission individuelle de cette version |
| statut_confirmation | Code, NN | État : EnAttente, AccordExplicite ou DesaccordExplicite |
| date_reponse | DateHeure, NULL | Date/heure de la réponse explicite |
| commentaire | Texte, NULL | Observation ou désaccord communiqué par la partie |

Clés candidates : unicité de (id_dossier, id_confirmation_conditions) et de (id_version_conditions, id_participant_dossier). La confirmation porte sur une version et une partie précises du même dossier. Le silence reste un état EnAttente ; il ne vaut ni accord ni refus. La version de conditions ne peut être considérée comme confirmée tant que chaque participant appelé à confirmer n'a pas donné son accord explicite. Aucun délai de confirmation n'est ajouté : il reste à arbitrer dans OPEN-030.

**MODELE_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_modele | PK, NN | Identifiant du modèle centralisé |
| code_modele | Code, NN, UQ | Référence du modèle |
| nom_modele | Texte, NN | Intitulé du modèle |
| objet_modele | Texte, NULL | Objet ou périmètre d'utilisation du modèle, lorsque précisé |

Le modèle central est distinct de ses versions. Les variantes ne sont créées que si une différence fonctionnelle et juridique est justifiée et validée (DEC-031).

**VERSION_MODELE_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_version_modele | PK, NN | Identifiant de version du modèle |
| id_modele | FK → MODELE_CONTRAT.id_modele, NN | Modèle parent |
| numero_version | Code, NN | Numéro de version |
| date_effet | Date, NN | Date d'effet de la version |
| reference_document_modele | Texte, NN | Référence du fichier ou contenu source de cette version |
| format_document | Code, NN | Format du document source |
| empreinte_contenu | Texte, NN | Empreinte du contenu versionné |
| statut_validation_juridique | Code, NN | État de validation juridique |
| type_autorite_validation | Code, NULL | Type de l'autorité ou du professionnel ayant validé |
| ref_autorite_validation | ID logique, NULL | Référence de l'autorité/personne validatrice ; FK à finaliser |
| qualite_autorite_validation | Texte, NULL | Qualité ou fonction du validateur |
| date_validation | DateHeure, NULL | Date/heure de validation juridique |
| motif_changement | Texte, NULL | Motif des changements par rapport à la version précédente, le cas échéant |

Le numéro de version est unique à l'intérieur d'un modèle. Une version non validée juridiquement ne doit pas être utilisée pour générer un projet. Une version validée conserve son contenu, son empreinte et les informations de validation ; une nouvelle rédaction crée une nouvelle version sans modifier les précédentes (DEC-031).

**VERSION_PROJET_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_version_projet | PK, NN | Identifiant de la version du projet |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN | Dossier concerné |
| id_version_projet_precedente | FK composite (id_dossier, id_version_projet_precedente) → VERSION_PROJET_CONTRAT(id_dossier, id_version_projet), NULL | Version antérieure remplacée ou corrigée, si applicable |
| id_version_modele | FK → VERSION_MODELE_CONTRAT.id_version_modele, NN | Version exacte du modèle utilisée |
| numero_version_projet | Entier logique, NN | Numéro séquentiel de la version dans le dossier |
| date_creation | DateHeure, NN | Date/heure de génération ou de création |
| date_transmission | DateHeure, NULL | Date/heure de transmission aux parties pour examen |
| statut_version_projet | Code, NN | État de la version : Brouillon, EnExamen, CorrectionDemandee, Remplacée, PrêtePourSignature ou Signée |
| reference_document | Texte, NN | Référence du document de projet conservé |
| format_document | Code, NN | Format du projet |
| empreinte_contenu | Texte, NN | Empreinte du contenu transmis et examiné |
| type_auteur | Code, NN | Type de l'acteur ayant généré ou préparé la version |
| ref_auteur | ID logique, NN | Référence de l'auteur ; FK à finaliser avec le modèle d'identité |

Clés candidates : unicité de (id_dossier, numero_version_projet) et de (id_dossier, id_version_projet), cette dernière servant aux références composites du contrat et de la version précédente. Chaque projet conserve exactement la version du modèle qui l'a généré. Toute correction crée une nouvelle version et ne modifie pas le document précédemment transmis. Seule la version retenue et effectivement signée est référencée par CONTRAT_BAIL. Une version destinée à la signature doit reprendre les conditions confirmées par toutes les parties concernées.

**RETOUR_EXAMEN_PROJET_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_retour_projet | PK, NN | Identifiant du retour d'examen |
| id_dossier | NN ; FK composite (id_dossier, id_version_projet) → VERSION_PROJET_CONTRAT(id_dossier, id_version_projet), NN ; FK composite (id_dossier, id_participant_dossier) → PARTICIPANT_DOSSIER_CONTRACTUEL(id_dossier, id_participant_dossier), NN | Garantit que le projet et la partie ayant répondu appartiennent au même dossier |
| id_version_projet | FK composite avec id_dossier, NN | Version exacte examinée |
| id_participant_dossier | FK composite avec id_dossier, NN | Partie ayant transmis le retour |
| type_retour | Code, NN | Type : CorrectionDemandee, DemandePrecision ou Observation |
| contenu_retour | Texte, NN | Description du retour et des éléments à examiner |
| date_retour | DateHeure, NN | Date/heure de transmission du retour |

Clé candidate : unicité de (id_dossier, id_retour_projet). Les retours sont rattachés à la version précise et à la partie qui les a formulés dans le même dossier. Ils ne modifient jamais la version transmise ; une correction retenue produit une nouvelle VERSION_PROJET_CONTRAT. Les modalités d'approbation formelle et les délais d'examen restent à préciser dans OPEN-030.

**CONTRAT_BAIL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_contrat | PK, NN | Identifiant du contrat conclu |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN, UQ | Dossier d'origine ; au plus un contrat signé par dossier dans le modèle de base |
| date_conclusion | DateHeure, NULL | Date/heure de conclusion juridiquement retenue, à renseigner selon la méthode de signature validée |
| reference_contrat | Code, NN, UQ | Référence unique du contrat signé |
| id_version_projet_signee | FK composite (id_dossier, id_version_projet_signee) → VERSION_PROJET_CONTRAT(id_dossier, id_version_projet), NN, UQ | Version exacte du projet ayant donné lieu au contrat signé |
| reference_document_signe | Texte, NN | Référence du fichier contractuel final signé |
| format_document_signe | Code, NN | Format du document signé conservé |
| empreinte_document_signe | Texte, NN | Empreinte du document signé permettant de vérifier l'intégrité du fichier |
| date_archivage | DateHeure, NULL | Date/heure d'archivage du contrat et des éléments probatoires nécessaires |

Le contrat final est distinct du modèle et des projets. Il est lié à une seule version de projet et au même dossier. La méthode de signature, la valeur probante de la preuve et la date juridiquement pertinente de conclusion restent à valider avant activation.

**SIGNATAIRE_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_signataire | PK, NN | Identifiant de la personne attendue pour signer |
| id_dossier | FK composite (id_dossier, id_participant_dossier) → PARTICIPANT_DOSSIER_CONTRACTUEL(id_dossier, id_participant_dossier), NN ; FK composite (id_dossier, id_contrat) → CONTRAT_BAIL(id_dossier, id_contrat), NN | Garantit que la personne signataire est une partie du même dossier que le contrat |
| id_contrat | FK composite avec id_dossier, NN | Contrat concerné |
| id_participant_dossier | FK composite avec id_dossier, NN | Partie contractante représentée par ce signataire |
| type_signataire | Code, NN | Partie elle-même ou représentant autorisé |
| identite_signataire | Texte, NN | Identité de la personne physique qui appose la signature |
| qualite_signataire | Texte, NULL | Qualité ou fonction du signataire, notamment lorsqu'il représente une personne morale |
| type_profil_signataire | Code, NN | Type du profil source du signataire |
| ref_profil_signataire | ID logique, NN | Référence du profil source ; FK à finaliser avec le modèle d'identité |
| statut_suivi_signature | Code, NN | État de préparation et de suivi de la signature, nomenclature à finaliser |
| date_transmission_signature | DateHeure, NULL | Date/heure de transmission du contrat à ce signataire |

Clés candidates : unicité de (id_dossier, id_signataire) et de (id_contrat, id_participant_dossier) dans le modèle de base. Un signataire agit pour une partie contractante identifiée dans le même dossier. Pour un bailleur personne morale ou une situation de représentation, la partie contractante et la personne physique qui signe en son nom sont distinctes. La vérification du pouvoir de représentation relève des contrôles de DEC-032/DEC-033 ; les formes multiples de représentation doivent être validées avant mise en production.

**SIGNATURE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_signature | PK, NN | Identifiant de l'enregistrement de signature |
| id_signataire | FK → SIGNATAIRE_CONTRAT.id_signataire, NN, UQ | Personne attendue ayant effectivement signé |
| date_signature | DateHeure, NN | Date/heure de l'acte de signature enregistré |
| methode_signature | Code, NULL | Méthode utilisée, à définir et valider juridiquement |
| reference_preuve | Texte, NN | Référence de la preuve conservée pour cette signature |
| empreinte_preuve | Texte, NULL | Empreinte du fichier ou élément probatoire, si disponible |

Une ligne représente la signature recueillie pour un signataire précis. Le contrat ne peut être considéré comme entièrement signé que lorsque la signature du bailleur et celle de chacun des étudiants désignés comme locataires signataires sont présentes. Les tentatives et incidents techniques intermédiaires relèvent du journal opérationnel à définir ; une signature enregistrée n'est jamais réutilisée pour une autre version du contrat.



**EXIGENCE_JUSTIFICATIF_CONTRACTUEL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_exigence_justificatif | PK, NN | Identifiant de l'exigence documentaire créée pour le dossier |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN | Dossier contractuel concerné |
| type_cible | Code, NN | Cible de la pièce : ParticipantDossier, Logement, Dossier, Garant ou Representant |
| id_participant_dossier | FK composite (id_dossier, id_participant_dossier) → PARTICIPANT_DOSSIER_CONTRACTUEL(id_dossier, id_participant_dossier), NULL | Partie du dossier concernée lorsque la cible est un participant contractuel |
| ref_cible | ID logique, NULL | Référence polymorphe d'un garant ou d'un représentant non représenté comme participant du dossier ; FK à finaliser avec le modèle d'identité |
| type_justificatif | Code, NN | Catégorie fonctionnelle de la pièce attendue ; nomenclature détaillée extensible et non exhaustive à ce stade |
| description_attendue | Texte, NN | Description concrète du document ou de l'information attendue |
| finalite_collecte | Texte, NN | Finalité précise et proportionnée de la collecte |
| caractere_exigence | Code, NN | Nécessaire ou Conditionnelle selon la situation |
| condition_applicabilite | Texte, NULL | Condition factuelle qui rend la demande applicable |
| est_applicable | Booléen, NN | Indique si une pièce conditionnelle est applicable au dossier |
| motif_non_applicabilite | Texte, NULL | Justification de la non-applicabilité d'une pièce conditionnelle |
| stade_collecte | Code, NN | Étape du parcours à laquelle la pièce est demandée |
| consequence_absence | Texte, NN | Conséquence expliquée en cas d'absence ou de non-transmission |
| categories_destinataires_autorises | Texte, NN | Catégories de destinataires auxquelles la pièce ou son résultat peut être communiqué |
| id_regle_conservation | FK → REGLE_CONSERVATION_DOCUMENTAIRE.id_regle_conservation, NULL | Règle de conservation applicable lorsqu'elle est définie et validée |
| date_creation | DateHeure, NN | Date de création de l'exigence |
| date_demande | DateHeure, NULL | Date à laquelle ZEYNA demande effectivement la pièce |
| type_demandeur | Code, NN | Type de l'acteur ZEYNA ayant défini ou demandé la pièce |
| ref_demandeur | ID logique, NN | Référence de l'acteur demandeur ; FK à finaliser avec le modèle d'identité |

Clés candidates : unicité de (id_dossier, id_exigence_justificatif). Si type_cible = ParticipantDossier, id_participant_dossier est obligatoire, appartient au même dossier et ref_cible est nul. Pour Logement ou Dossier, la cible est déterminée par le dossier et les références de personne sont nulles. Pour Garant ou Representant, ref_cible conserve provisoirement une référence polymorphe ; sa résolution dépend du modèle d'identité, de la représentation et des mandats (OPEN-031). Une pièce conditionnelle non applicable est conservée comme exigence qualifiée mais n'est pas traitée comme une pièce manquante. La création d'une exigence ne déclenche jamais une collecte au dépôt initial de la demande de location (DEC-022, DEC-023 et DEC-032).

**JUSTIFICATIF_CONTRACTUEL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_justificatif | PK, NN | Identifiant logique du justificatif transmis |
| id_dossier | NN ; FK composite (id_dossier, id_exigence_justificatif) → EXIGENCE_JUSTIFICATIF_CONTRACTUEL(id_dossier, id_exigence_justificatif), NN | Dossier et exigence documentaire de rattachement |
| id_exigence_justificatif | FK composite avec id_dossier, NN | Exigence précise à laquelle répond le document |
| numero_version | Entier logique, NN | Numéro séquentiel de la version transmise pour cette exigence |
| id_justificatif_precedent | FK composite (id_dossier, id_exigence_justificatif, id_justificatif_precedent) → JUSTIFICATIF_CONTRACTUEL(id_dossier, id_exigence_justificatif, id_justificatif), NULL | Version antérieure remplacée, si applicable |
| reference_fichier_securise | Texte, NULL | Référence interne du fichier original dans le stockage sécurisé ; devient nulle après purge du contenu |
| nom_fichier_original | Texte, NULL | Nom d'origine conservé uniquement s'il est nécessaire au traitement |
| format_source | Code, NN | Format réellement reçu du fichier original |
| taille_octets | Entier logique, NN | Taille du fichier reçu |
| empreinte_contenu | Texte, NN | Empreinte de contrôle d'intégrité du contenu reçu |
| date_depot | DateHeure, NN | Date et heure de réception |
| type_deposant | Code, NN | Type de la personne ou du service ayant transmis le document |
| ref_deposant | ID logique, NN | Référence du déposant ; FK à finaliser avec le modèle d'identité |
| emetteur_document | Texte, NULL | Émetteur indiqué sur le document, lorsqu'il est utile |
| date_emission_document | Date, NULL | Date d'émission inscrite sur le document |
| date_expiration_document | Date, NULL | Date d'expiration lorsque le document en comporte une |
| statut_verification_courant | Code, NN | Statut courant parmi les sept statuts de DEC-033 |
| etat_contenu | Code, NN | État du fichier stocké : Disponible, Purge ou Anonymisé |
| date_purge_contenu | DateHeure, NULL | Date de purge du fichier original, distincte de la conservation des traces nécessaires |
| motif_purge_contenu | Texte, NULL | Motif ou règle ayant déclenché la purge |

Clés candidates : unicité de (id_dossier, id_exigence_justificatif, numero_version) et de (id_dossier, id_exigence_justificatif, id_justificatif). La version précédente doit relever de la même exigence et du même dossier. Une nouvelle transmission crée une nouvelle version ; elle ne remplace pas physiquement l'ancienne ligne. Les statuts de vérification sont Reçu, En vérification, Complément demandé, Vérification externe, Validé, Non validé et Remplacé (DEC-033). L'état du contenu stocké est distinct du statut de vérification, afin de pouvoir purger un fichier sans effacer l'historique nécessaire. Le fichier original, notamment s'il contient une signature électronique ou un QR code de vérification, est conservé dans son format reçu tant que sa conservation est autorisée (DEC-034).

**CONTROLE_JUSTIFICATIF_CONTRACTUEL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_controle_justificatif | PK, NN | Identifiant du contrôle documentaire |
| id_dossier | NN ; FK composite (id_dossier, id_exigence_justificatif, id_justificatif) → JUSTIFICATIF_CONTRACTUEL(id_dossier, id_exigence_justificatif, id_justificatif), NN | Dossier, exigence et version exacte contrôlée |
| id_exigence_justificatif | FK composite avec dossier et justificatif, NN | Exigence documentaire contrôlée |
| id_justificatif | FK composite avec dossier et exigence, NN | Version exacte du justificatif examinée |
| type_controle | Code, NN | Contrôle commun, contrôle ciblé, vérification externe, second regard ou autre contrôle normalisé |
| resultat_controle | Code, NN | Résultat de cette opération de contrôle, distinct du statut courant du document |
| date_controle | DateHeure, NN | Date et heure de l'opération |
| type_controleur | Code, NN | Type de l'acteur ayant réalisé ou supervisé le contrôle |
| ref_controleur | ID logique, NN | Référence du contrôleur ; FK à finaliser avec le modèle d'identité |
| aide_automatisee_utilisee | Booléen, NN | Indique si un outil automatique a assisté l'examen |
| decision_humaine_confirmee | Booléen, NN | Indique qu'un membre habilité a confirmé la décision lorsque le contrôle modifie le statut de vérification |
| source_externe | Texte, NULL | Organisme ou source externe consulté, si applicable |
| canal_verification_externe | Code, NULL | Canal autorisé de confirmation externe, si applicable |
| reference_verification_externe | Texte, NULL | Référence utile de la vérification auprès de la source, sans identifiants ou données non nécessaires |
| date_reponse_externe | DateHeure, NULL | Date de réponse de la source externe, si applicable |
| motif_ou_observation | Texte, NULL | Motif, anomalie, réserve ou synthèse utile à l'audit |

Clé candidate : (id_dossier, id_exigence_justificatif, id_justificatif, id_controle_justificatif). Un justificatif peut subir plusieurs contrôles. Les contrôles externes sont conservés avec leur source et leur canal autorisé lorsqu'ils sont pertinents. Les outils automatiques ne prennent jamais seuls la décision de validation ou de non-validation ; tout changement vers un statut décisionnel exige la confirmation humaine d'un membre ZEYNA habilité (DEC-033).

**RESULTAT_CRITERE_CONTROLE_JUSTIFICATIF**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_controle_justificatif | FK → CONTROLE_JUSTIFICATIF_CONTRACTUEL.id_controle_justificatif, NN | Contrôle auquel le résultat détaillé se rapporte |
| critere_controle | Code, NN | Critère examiné : lisibilité, complétude, intégrité apparente, cohérence, validité/actualité, origine/authenticité ou critère ciblé |
| resultat_critere | Code, NN | Résultat du critère : conforme, non conforme, non applicable, à confirmer ou autre valeur normalisée |
| observation | Texte, NULL | Observation strictement utile à la compréhension du résultat |

PK : (id_controle_justificatif, critere_controle). Plusieurs critères peuvent être enregistrés pour un contrôle. La liste reste extensible par catégorie de justificatif ; un résultat automatisé constitue une aide et ne se substitue pas à la décision humaine.

**HISTORIQUE_STATUT_JUSTIFICATIF**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_historique_statut_justificatif | PK, NN | Identifiant de l'événement de statut |
| id_dossier | NN ; FK composite (id_dossier, id_exigence_justificatif, id_justificatif) → JUSTIFICATIF_CONTRACTUEL(id_dossier, id_exigence_justificatif, id_justificatif), NN | Dossier et version documentaire concernée |
| id_exigence_justificatif | FK composite avec dossier et justificatif, NN | Exigence documentaire concernée |
| id_justificatif | FK composite avec dossier et exigence, NN | Version du justificatif dont le statut évolue |
| ancien_statut | Code, NULL | Statut précédent, nul lors de la réception initiale |
| nouveau_statut | Code, NN | Nouveau statut parmi les sept statuts de DEC-033 |
| date_evenement | DateHeure, NN | Date et heure du changement |
| type_auteur | Code, NN | Type de l'acteur ou du service à l'origine de l'événement |
| ref_auteur | ID logique, NN | Référence de l'auteur ; FK à finaliser avec le modèle d'identité |
| id_controle_justificatif | FK composite (id_dossier, id_exigence_justificatif, id_justificatif, id_controle_justificatif) → CONTROLE_JUSTIFICATIF_CONTRACTUEL, NULL | Contrôle qui motive le changement, lorsque le statut résulte d'un contrôle |
| motif | Texte, NULL | Motif du changement ou précision utile |

Clé candidate : (id_dossier, id_exigence_justificatif, id_justificatif, id_historique_statut_justificatif). L'historique est append-only ; un remplacement ou une non-validation ne supprime ni le document antérieur ni ses contrôles. La cohérence entre le statut courant et le dernier événement est maintenue par le service métier et les transactions.

**TRACE_ACCES_JUSTIFICATIF_CONTRACTUEL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_trace_acces_justificatif | PK, NN | Identifiant de l'événement d'accès ou d'opération |
| id_dossier | NN ; FK composite (id_dossier, id_exigence_justificatif, id_justificatif) → JUSTIFICATIF_CONTRACTUEL(id_dossier, id_exigence_justificatif, id_justificatif), NN | Dossier et version documentaire faisant l'objet de l'opération |
| id_exigence_justificatif | FK composite avec dossier et justificatif, NN | Exigence correspondante |
| id_justificatif | FK composite avec dossier et exigence, NN | Justificatif concerné |
| type_acteur | Code, NN | Type de l'acteur ayant effectué l'opération |
| ref_acteur | ID logique, NN | Référence de l'acteur ; FK à finaliser avec le modèle d'identité |
| operation | Code, NN | Consultation, téléchargement, transmission, export, purge ou autre opération sensible normalisée |
| finalite_acces | Texte, NN | Motif ou finalité opérationnelle de l'accès |
| date_operation | DateHeure, NN | Date et heure de l'opération |
| resultat_operation | Code, NN | Résultat : autorisée, refusée, échouée ou autre état normalisé |
| type_destinataire | Code, NULL | Type du destinataire lors d'une transmission |
| ref_destinataire | ID logique, NULL | Référence du destinataire lors d'une transmission ; FK à finaliser |
| canal_transmission | Code, NULL | Canal utilisé lors d'une transmission |

Clé candidate : (id_dossier, id_exigence_justificatif, id_justificatif, id_trace_acces_justificatif). Les événements sont append-only et ne recopient pas le contenu du fichier. Une transmission au bailleur ne porte que sur les informations ou pièces strictement nécessaires à sa décision ou à la formalisation du contrat ; elle ne lui ouvre pas le dossier documentaire complet. Les règles d'autorisation détaillées restent alignées sur le RBAC à finaliser dans OPEN-031.

**REGLE_CONSERVATION_DOCUMENTAIRE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_regle_conservation | PK, NN | Identifiant de la règle de conservation |
| portee_donnee | Code, NN | Catégorie de donnée : fichier original, copie d'identité, résultat de contrôle, journal d'accès ou autre catégorie distincte |
| type_justificatif | Code, NULL | Catégorie documentaire concernée lorsque la règle vise une pièce précise |
| finalite | Texte, NN | Finalité justifiant la durée et le traitement de conservation |
| evenement_declencheur | Code, NN | Événement à partir duquel le délai de conservation est calculé |
| duree_proposee | Entier logique, NULL | Durée indicative ou hypothèse de conception, non validée juridiquement |
| unite_duree_proposee | Code, NULL | Unité de la durée proposée |
| duree_validee | Entier logique, NULL | Durée définitivement validée, obligatoire uniquement après validation juridique |
| unite_duree_validee | Code, NULL | Unité de la durée validée |
| mode_fin_conservation | Code, NN | Suppression, anonymisation ou archivage restreint selon la règle retenue |
| statut_validation_juridique | Code, NN | À valider, Validée ou Suspendue |
| date_validation | DateHeure, NULL | Date de validation juridique |
| type_validateur | Code, NULL | Type du validateur juridique |
| ref_validateur | ID logique, NULL | Référence du validateur ; FK à finaliser |
| reference_validation | Texte, NULL | Référence de l'avis ou de l'acte de validation |
| date_effet | Date, NULL | Date d'entrée en vigueur de la règle |

Les durées proposées par DEC-034 peuvent être conservées comme paramètres de travail mais ne sont pas des durées définitives. Les règles applicables aux fichiers originaux, aux résultats de contrôle et aux journaux d'accès sont séparées. Une exigence ne peut être activée pour une collecte en production sans règle de conservation validée correspondant à sa finalité et à sa catégorie de donnée. La suppression du fichier original peut intervenir sans effacer les traces minimales qui doivent légalement ou opérationnellement subsister ; celles-ci disposent de leur propre règle de conservation.


## 4. Contraintes logiques dérivées des décisions

1. **Unicité des demandes actives — DEC-025 et DEC-026 :** unicité conditionnelle du couple (id_profil_etudiant, id_logement) lorsque statut_demande appartient à l'ensemble des statuts actifs : Soumise, En vérification ZEYNA, En attente de complément, En examen par le bailleur, Acceptée — préparation. Une demande rouverte redevient active et doit respecter la même règle.
2. **Publication unique par logement — DEC-036 :** unicité conditionnelle de ANNONCE.id_logement lorsque statut_annonce = Publiée. Les brouillons et versions non publiées peuvent coexister.
3. **Appartenance à un seul groupe — DEC-040 :** PARTICIPANT_GROUPE_CANDIDATURE.id_demande est unique. Une demande ne peut être rattachée à plus d'un groupe.
4. **Groupe lié à un seul logement — DEC-040 :** GROUPE_CANDIDATURE_COLOCATION.id_logement est obligatoire. Chaque demande membre du groupe doit concerner le même logement que le groupe ; cette cohérence entre tables doit être contrôlée à la constitution et à chaque changement de composition.
5. **Minimum de participants — DEC-040 et DEC-041 :** un groupe nouvellement constitué regroupe au moins deux demandes d'étudiants distincts. Une nouvelle composition active doit conserver au moins deux étudiants pour demeurer une colocation ; le cas d'un seul étudiant suit le parcours individuel prévu par DEC-041.
6. **Historique de statut — DEC-026 :** les événements d'historique sont append-only ; la transition et son auteur/motif ne sont pas modifiables par une simple mise à jour du statut courant.
7. **Origine du dossier — MOD-MET-001 et DEC-040 :** un dossier contractuel référence exactement une demande individuelle ou un groupe de colocation, jamais les deux ; chaque demande et chaque groupe produit au plus un dossier dans le périmètre actuel.
8. **Contrat par dossier — MOD-MET-001 :** un dossier produit zéro ou un contrat signé ; chaque contrat appartient à exactement un dossier.
9. **Signature complète — DEC-039 :** la finalisation vérifie la présence d'une signature du bailleur et d'au moins un étudiant locataire ; chaque colocataire désigné doit signer individuellement.
10. **Versionnement — DEC-030 et DEC-031 :** aucune version de projet ou du modèle n'est écrasée ; le projet conserve la référence exacte du modèle utilisé.
11. **Notifications d'arbitrage et de réexamen — DEC-047 et DEC-048 :** chaque destinataire et chaque canal possèdent leur propre trace ; les références d'acteurs restent polymorphes tant que l'entité commune d'identité n'est pas définie.
12. **Notifications de reconfirmation — DEC-042 et DEC-043 :** les envois initiaux, relances, canaux, contenus, horodatages, résultats de transmission et lectures disponibles sont conservés par notification.
13. **Composition retenue — DEC-041 à DEC-043 et SPEC-CON-001 :** lorsqu'une composition proposée a été reconfirmée avant transfert, le dossier conserve la référence de cette proposition ; la proposition doit appartenir au groupe d'origine.
14. **Version signée — DEC-030 et SPEC-CON-001 :** chaque contrat signé référence obligatoirement la version précise du projet qui a été signée ; une version de projet ne peut être rattachée qu'à un seul contrat signé dans le modèle de base.
15. **Versionnement des annonces — DEC-015 et DEC-016 :** les numéros de version sont uniques par annonce ; l'annonce distingue sa dernière version publique validée et sa version candidate en vérification. Les deux références doivent appartenir à l'annonce et être différentes.
16. **Versionnement contractuel — DEC-031 :** les numéros de version du modèle sont uniques par modèle ; les numéros de version du projet sont uniques par dossier.
17. **Historique des annonces — DEC-015 et DEC-016 :** chaque correction, soumission, décision, publication, retrait, suspension et autre changement pertinent est conservé avec sa date, son auteur et son motif lorsqu'il est applicable ; les notifications sont tracées par destinataire et canal.
18. **Contrôles des annonces — SPEC-ANN-001 :** les contrôles de chaque version et les pièces/photos correspondantes sont historisés ; aucune version n'est publiée sans les contrôles obligatoires validés et au moins trois photos conformes.
19. **Reconfirmations — DEC-042 et DEC-043 :** une seule reconfirmation est créée par destinataire et par proposition ; les envois et relances par canal sont conservés dans une table de détail.
20. **Attributs de publication — SPEC-ANN-001 :** une version soumise comporte de 3 à 15 photos, chaque fichier source est au format JPEG/JPG ou PNG, pèse au maximum 8 Mo et respecte les dimensions minimales de 1 000 pixels sur le grand côté et 700 pixels sur le petit côté ; la photo d'ordre 1 est la photo principale.
21. **Variantes de médias — DEC-013 :** chaque variante d'une photo est identifiée par son type d'usage et demeure rattachée à sa photo source.
22. **Contrôle des prix — DEC-014 :** le contrôle conserve les références/statistiques et critères disponibles, le niveau d'alerte et la décision humaine ; les modalités d'alimentation du référentiel restent ouvertes dans OPEN-019.
23. **Contenu versionné — DEC-015 et DEC-016 :** les informations publiques et commerciales de la version sont conservées ensemble ; une correction ou modification soumise ne réécrit pas la version antérieure.
24. **Pointeurs de version d'annonce — DEC-016 :** la dernière version publique validée et la version candidate doivent appartenir à la même annonce et être deux versions distinctes ; l'appartenance à la même annonce est garantie par des clés étrangères composites.
25. **Contrôles de version d'annonce — SPEC-ANN-001 :** un contrôle vise au plus une cible précise, soit une photo, soit une pièce justificative ; cette cible doit appartenir à la version contrôlée, ce qui est assuré par les clés étrangères composites. Si aucune cible n'est renseignée, le contrôle porte sur la version entière.
26. **Historique d'annonce — DEC-015 et DEC-016 :** un événement lié à une version doit concerner une version de la même annonce que celle référencée par l'événement ; cette cohérence est garantie par une clé étrangère composite. Les événements et contrôles sont append-only.
27. **Composition et dossier — DEC-041 à DEC-043 :** lorsqu'une proposition est référencée par un dossier, elle doit appartenir au groupe d'origine de ce dossier ; cette cohérence est garantie par une clé étrangère composite.
28. **Projet signé — DEC-030 et DEC-031 :** la version de projet référencée par un contrat signé doit appartenir au même dossier contractuel que ce contrat ; cette cohérence est garantie par une clé étrangère composite.
29. **Demande individuelle — DEC-020, DEC-022 et DEC-040 :** chaque demande appartient à un seul profil étudiant et conserve son propre identifiant, ses coordonnées de contact, son projet de location et sa décision ; un regroupement de colocation ne fusionne pas les demandes.
30. **Annonce de référence — DEC-021 et DEC-022 :** la demande référence l'annonce et la version précise affichée lors du dépôt ; l'annonce doit correspondre au logement demandé et la version doit appartenir à cette annonce. Le loyer et la caution présentés sont lus depuis cette version immuable.
31. **Éligibilité au dépôt — DEC-020 et DEC-021 :** la demande est créée par un étudiant authentifié et uniquement depuis une annonce publiée pour un logement disponible ; cette condition est vérifiée au dépôt et de nouveau lors du contrôle initial ZEYNA. Aucune visite préalable n'est exigée.
32. **Justificatifs initiaux — DEC-022 et DEC-023 :** aucun justificatif n'est exigé à la soumission initiale ; les pièces complémentaires sont collectées progressivement et ne sont pas modélisées dans ce périmètre tant que leur structure et leurs règles restent ouvertes.
33. **Cycle de statut — DEC-026 :** les statuts actifs et terminaux sont ceux énumérés dans la section 3.2. Une réouverture après réexamen conserve l'identifiant et la référence de la demande, augmente le numéro de cycle et ajoute de nouveaux événements à l'historique append-only.
34. **Échéances — DEC-027 :** les échéances conservent leur déclencheur, leur responsable, leur échéance calculée et leur réalisation ; les ajustements et périodes de suspension sont historisés séparément.
35. **Suspension des délais — DEC-027 :** seules les échéances relevant de ZEYNA peuvent être suspendues pendant l'attente d'un complément étudiant ou d'une vérification externe indispensable. Les délais de réponse de l'étudiant et du bailleur ne sont pas suspendus.
36. **Notifications — DEC-002 et DEC-027 :** les notifications sont tracées par destinataire, canal, contenu, date, résultat et lecture disponible ; les tentatives multiples restent distinctes et aucun canal direct étudiant–bailleur n'est créé.
37. **Cohérence des notifications de demande — DEC-027 :** lorsqu'une notification référence une transition ou une échéance, cette référence doit appartenir à la même demande ; les clés étrangères composites imposent cette cohérence. Toute notification est rattachée à une transition ou à une échéance au moins.

38. **État et terminaison du groupe — DEC-040 et DEC-041 :** le groupe conserve son état courant, sa date de fin et son motif de clôture ou de dissolution. Une clôture ou dissolution du collectif n'efface ni ne modifie automatiquement les demandes individuelles.
39. **Participation confirmée — DEC-040 et DEC-041 :** chaque participation active repose sur une confirmation explicite de l'étudiant et conserve sa date, son canal, son entrée et, le cas échéant, sa sortie et son motif. Une demande appartient à zéro ou un groupe ; les demandes membres concernent le même logement et des étudiants distincts. Les participations terminées restent historisées.
40. **Composition proposée — DEC-041 à DEC-043 :** chaque proposition est numérotée dans son groupe, immuable et composée de demandes appartenant déjà aux participations de ce même groupe. Une proposition de colocation comporte au moins deux étudiants distincts ; les membres doivent concerner le logement du groupe. La proposition n'est retenue qu'après confirmation explicite du bailleur et de chacun des étudiants concernés.
41. **Reconfirmation individuelle — DEC-041 à DEC-043 :** une seule reconfirmation existe par destinataire et par proposition. Les réponses sont explicitement positives ou négatives ; une absence de réponse reste distincte d'un refus et ne modifie pas automatiquement le statut d'une demande ou d'une participation.
42. **Délais de reconfirmation — DEC-042 et DEC-043 :** la première échéance est calculée à 48 heures de l'envoi initial ; une seule relance métier intervient après expiration du premier délai ; la seconde échéance est calculée à 48 heures de l'envoi de cette relance. Après expiration de la seconde période sans réponse, le transfert reste bloqué et un arbitrage explicite est requis. La cohérence des dates et des états doit être assurée par le service métier et les transactions.
43. **Tentatives de notification de reconfirmation — DEC-042 et DEC-043 :** chaque notification et chaque relance sont conservées par destinataire, type d'envoi, canal et numéro de tentative, avec contenu, horodatage, résultat de transmission et lecture disponible. Plusieurs essais techniques ne constituent pas plusieurs relances métier.
44. **Arbitrage ancré sur une composition — DEC-043 à DEC-046 :** chaque arbitrage de groupe référence la proposition exacte concernée et cette proposition doit appartenir au même groupe que l'arbitrage. L'issue arbitrale ne vaut pas confirmation explicite d'un étudiant ou du bailleur et ne lève pas le blocage contractuel lorsque des confirmations restent requises.
45. **Dissolution ou passage individuel — DEC-041 :** si un seul étudiant reste dans le projet, le groupe est dissous et la demande peut poursuivre le parcours individuel uniquement après confirmation explicite de cet étudiant et du bailleur ; si aucun participant ne reste, le groupe est clôturé sans dossier contractuel commun.

46. **Consultations avant arbitrage — DEC-044 :** chaque tentative de consultation du bailleur ou des étudiants concernés est conservée avec son initiateur ZEYNA, son destinataire, sa date, son canal, son objet et son résultat ; les observations et réponses sont historisées. Plusieurs tentatives peuvent concerner un même destinataire. Aucun délai préalable de consultation n'est fixé tant qu'il reste ouvert dans OPEN-032.
47. **Autorité et notification de l'arbitrage — DEC-044 à DEC-047 :** le gestionnaire instructeur est distingué du responsable habilité qui valide l'issue et sa motivation. La date de validation et l'échéance de notification sous 24 heures ouvrables sont conservées ; en cas de MaintienEnAttente, la date de réexamen indiquée ne dépasse pas cinq jours ouvrables après la décision. Le calendrier technique reste à définir.
48. **Délai de contestation et instruction — DEC-048 :** chaque contestation est individuelle, identifie le contestataire et l'arbitrage, conserve le point de départ et la limite de dépôt à trois jours ouvrables, la réception, l'échéance d'accusé de réception à un jour ouvrable et la limite de décision à trois jours ouvrables après réception. Les échéances calculées sont conservées même si le calendrier ouvrable reste paramétrable.
49. **Indépendance, effets et résultat du réexamen — DEC-048 :** le responsable habilité est distinct du décideur initial lorsque cela est possible. La décision initiale n'est jamais écrasée ; le résultat est DecisionConfirmée, DecisionModifiée ou DecisionAnnulée. Une modification conserve l'issue opérationnelle nouvelle. La portée et la période de suspension ciblée ainsi que le blocage du transfert contractuel sont historisés selon l'effet nécessaire au réexamen. Le réexamen ne modifie pas automatiquement les demandes individuelles.
50. **Pièces, observations et notifications du réexamen — DEC-047 et DEC-048 :** plusieurs éléments complémentaires peuvent être liés à une contestation. Les notifications sont tracées par arbitrage, réexamen éventuel, destinataire, type, canal et tentative ; le lien composite empêche d'associer une notification au réexamen d'un autre arbitrage.
51. **Notification individuelle déclenchant le recours — DEC-048 :** chaque demande de réexamen référence une notification de type décision d'arbitrage et appartenant au même arbitrage ; le destinataire de cette notification doit être le contestataire. La FK composite garantit le rattachement au bon arbitrage ; la correspondance des références polymorphes est vérifiée par le service métier jusqu'à la finalisation de l'identité.
52. **Origine du dossier contractuel — DEC-028 et DEC-040 :** exactement une des références id_demande ou id_groupe est renseignée. Le logement du dossier correspond au logement de l'origine et chaque origine ne produit au plus qu'un dossier dans le périmètre de base. Une proposition de composition retenue appartient au groupe du dossier.
53. **Parties du dossier — DEC-028, DEC-030, DEC-032 et DEC-039 :** chaque dossier identifie le bailleur et chaque étudiant appelé à devenir locataire signataire. Une partie juridique est reliée au dossier par PARTICIPANT_DOSSIER_CONTRACTUEL ; la source opérationnelle est conservée. Les demandes des participants d'une colocation doivent être membres de la composition finale confirmée et du même logement. Les demandes retirées ou refusées ne deviennent pas des parties signataires.
54. **Confirmation des conditions — DEC-028 :** les conditions communiquées sont conservées dans une version immuable par dossier. Chaque participant appelé à confirmer dispose d'un enregistrement relatif à cette version ; toutes les réponses requises doivent être AccordExplicite avant la préparation du projet. Toute modification crée une nouvelle version et invalide les confirmations précédentes pour le nouveau contenu. Le silence ne vaut jamais accord.
55. **Gouvernance du modèle — DEC-031 :** un projet utilise une version précise du modèle centralisé. Une version de modèle non validée juridiquement ne peut pas être utilisée. Le numéro de version est unique dans le modèle ; le contenu source, son empreinte et l'autorité/date de validation sont conservés. Une nouvelle rédaction crée une nouvelle version.
56. **Versionnement du projet — DEC-030 et DEC-031 :** les versions de projet sont numérotées dans le dossier et immuables. Chaque version conserve la référence exacte du modèle source et peut désigner sa version précédente dans le même dossier. Une correction crée une nouvelle version ; aucun retour ou examen ne réécrit une version déjà transmise.
57. **Examen de projet — DEC-030 :** les retours sont rattachés à la version exacte et à la partie qui les formule. La version destinée à la signature doit correspondre aux conditions confirmées et être celle examinée puis retenue. La procédure et les délais d'approbation formelle restent ouverts dans OPEN-030.
58. **Signataires attendus — DEC-030 et DEC-039 :** chaque signataire est rattaché à une partie du même dossier et au contrat issu de ce dossier. Le modèle de base prévoit la signature du bailleur et de chacun des étudiants désignés comme locataires. Pour une colocation, les étudiants signent individuellement le même contrat ; aucune signature collective ou unique ne vaut pour plusieurs étudiants.
59. **Contrat et preuve — DEC-030 et DEC-031 :** le contrat conclu référence une seule version de projet du même dossier. Le fichier final signé, son format, son empreinte et la référence des preuves individuelles sont conservés. La méthode et la valeur probante de chaque signature restent à valider juridiquement.
60. **Finalisation du dossier — DEC-030 et DEC-039 :** le dossier ne passe à l'état Signé qu'après réception des signatures requises de toutes les parties signataires prévues. La signature du contrat, la remise d'un exemplaire à chaque partie, l'archivage, la remise des clés et l'entrée dans les lieux restent des événements distincts.
61. **Absence de solidarité implicite — DEC-003 et DEC-039 :** le modèle conserve les parties signataires et les conditions portées au contrat sans définir de ventilation du loyer, des charges ou de la caution entre colocataires ni présumer une solidarité financière. Toute répartition ou clause de solidarité relève d'une décision et d'une validation juridique distinctes (OPEN-032).
62. **Structure documentaire contractuelle — DEC-032 à DEC-034 :** les exigences de collecte, les versions de fichiers, les contrôles et critères, l'historique des sept statuts, les traces d'accès et les règles de conservation sont représentés par des relations distinctes. Les types de pièces exhaustifs, les critères propres à chaque catégorie, les durées définitives, les canaux externes et les formalités CDP restent à valider dans OPEN-030 ; aucun dépôt documentaire ne peut être activé en production avant cette validation.

63. **Collecte progressive et proportionnée — DEC-022, DEC-023 et DEC-032 :** aucune exigence documentaire n'est créée comme pièce à fournir au dépôt initial de la demande de location. Les exigences sont définies dans le dossier contractuel au stade où leur nécessité apparaît ; les pièces conditionnelles non applicables ne constituent pas des pièces manquantes.

64. **Ciblage et périmètre documentaire — DEC-032 :** chaque exigence est rattachée à un seul dossier et identifie une cible, une finalité, son caractère nécessaire ou conditionnel, le stade de collecte, les conséquences de l'absence et les catégories de destinataires autorisés. Une cible participant appartient au même dossier ; les références de garant ou de représentant restent polymorphes jusqu'à la finalisation du modèle d'identité.

65. **Versionnement des justificatifs — DEC-033 :** chaque transmission crée une version documentaire distincte rattachée à une exigence précise. Le remplacement conserve la version antérieure et la référence de la nouvelle version ; les fichiers originaux ne sont pas écrasés. Les sept statuts de vérification sont suivis indépendamment de l'état physique du contenu stocké.

66. **Contrôles et critères — DEC-033 :** chaque contrôle porte sur une version et une exigence du même dossier ; ses critères communs ou ciblés sont enregistrés séparément. Les résultats de l'OCR, de l'extraction ou d'autres outils automatiques restent des aides. Un passage vers Validé ou Non validé exige une décision humaine d'un membre ZEYNA habilité et motivée.

67. **Formats et intégrité des fichiers — DEC-034 :** les formats de base acceptés sont PDF, JPG/JPEG et PNG et la limite initiale est de 10 Mo par fichier ; cette limite est configurable. Le format original est préservé lorsqu'il contient une signature électronique ou un mécanisme de vérification. Ces paramètres ne dispensent pas de valider les formats et contrôles spécifiques de chaque catégorie.

68. **Accès et transmissions — DEC-032 à DEC-034 :** les consultations, téléchargements, transmissions, exports et purges sont journalisés avec acteur, date, finalité, résultat et destinataire/canal lorsqu'applicable. Les traces n'enregistrent pas le contenu documentaire. Le bailleur ne reçoit que les éléments nécessaires et ne dispose pas d'un accès général au dossier de l'étudiant.

69. **Conservation différenciée — DEC-033 et DEC-034 :** les règles de conservation distinguent les fichiers, les copies d'identité, les résultats de contrôle et les journaux d'accès. Les durées proposées restent séparées des durées validées ; la règle applicable dépend de la finalité, de la catégorie et de l'événement déclencheur. Toute purge de contenu conserve uniquement les traces dont la conservation est elle-même justifiée.

70. **Pièce nécessaire ou conditionnelle — DEC-032 et DEC-033 :** une exigence nécessaire non validée bloque la préparation finale du contrat jusqu'à régularisation ou décision humaine motivée. Une exigence conditionnelle non applicable ne bloque pas le dossier. Aucun signal automatique ne provoque un rejet global du dossier ou d'une candidature.

71. **Activation du dépôt documentaire — DEC-034 :** aucune collecte documentaire ne peut être activée en production avant validation des formalités CDP effectivement applicables, des durées de conservation, de l'hébergement et des éventuels transferts, ainsi que des canaux de vérification externe et des contrôles juridiques requis.

Certaines contraintes sont inter-tables ou temporelles (minimum de deux participants actifs, cohérence logement–groupe–demande, présence complète des signatures, unicité conditionnelle). Elles ne se réduisent pas toutes à une FK ou à une contrainte de ligne ; leur implémentation devra être conçue au MPD et dans les transactions métier.

## 5. Éléments non inclus dans MLD-001 v0.9

Les entités et relations suivantes sont volontairement reportées jusqu'à clarification des règles correspondantes :
- gestion des comptes, profil bailleur, co-gestion, mandats et détail des habilitations RBAC ;
- demandes de visite, propositions de créneau, rendez-vous et retour de visite ;
- inventaire exhaustif des types de justificatifs recevables, critères de validité et de fraîcheur par catégorie, canaux précis de vérification externe et règles détaillées de second regard ;
- matrice fine des droits d'accès, délégations de consultation/transmission et articulation avec les permissions RBAC ;
- réservations temporaires et leur lien exact avec demande/logement ;
- Location opérationnelle et participants locataires après signature, notamment les effets d'un départ/remplacement ;
- échéances, paiements, reçus, affectations, reversements, cautions et mouvements de caution ;
- réclamations et leur lien obligatoire ou non avec une visite/location ;
- éventuelle gestion multi-dossiers, réouverture contractuelle, renouvellements et avenants au-delà du périmètre de base.

Les relations documentaires, les versions de justificatifs, les vérifications, les historiques de statuts, les journaux d'accès et les règles configurables de conservation sont désormais représentés. Leur paramétrage opérationnel demeure subordonné aux arbitrages de conformité d'OPEN-030. Les autres omissions sont des reports de périmètre ; elles ne valent pas décision métier.

## 6. Étape suivante

Le MLD-001 v0.9 complète le cycle documentaire contractuel. La prochaine étape consistera à poursuivre les domaines opérationnels encore reportés, puis à préparer le MPD PostgreSQL : types précis, contraintes physiques, index, stratégies d'intégrité transactionnelle, migrations, mécanismes de stockage sécurisé, purge et journalisation. Les points non décidés d'OPEN-030, OPEN-031 et OPEN-032 devront être arbitrés avant les fonctions qu'ils conditionnent ; ils ne sont pas transformés en décisions implicites.

## 7. Références

- [MCD-001 v1.1](./mcd-initial.md)
- [Modèle métier initial](./modele-metier-initial.md)
- [Points à arbitrer](../02-specifications/points-a-arbitrer.md)
- [Journal des décisions](../01-cadrage/decision-log.md)
- [Processus de demande de location](../02-specifications/processus-demande-location.md)
- [Processus contractuel](../02-specifications/processus-contractuel-location.md)
