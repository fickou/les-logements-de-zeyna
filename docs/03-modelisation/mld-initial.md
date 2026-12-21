# MLD initial — Les Logements de ZEYNA

**Référence :** MLD-001  
**Version :** 0.7 — complétion de l'arbitrage et du réexamen des décisions de colocation  
**Date :** 21 décembre 2026  
**Statut :** Brouillon de travail relu — relations, clés, contraintes logiques et traçabilité des annonces, demandes, compositions, arbitrages, consultations, notifications, réexamens et contrats structurées ; attributs métier complémentaires et types physiques à finaliser  
**Référence conceptuelle :** [MCD-001 v0.9](./mcd-initial.md)

## 1. Objectif et périmètre

Ce document traduit le MCD-001 v0.9 en relations logiques. Il identifie les tables, leurs identifiants, les clés étrangères et les contraintes déjà déductibles des décisions validées.

Ce n'est pas encore un MPD ni un script SQL exécutable. Les types ci-dessous sont des types logiques (ID, Code, Texte, DateHeure, Date, Booléen, Montant) ; leur traduction en types PostgreSQL, tailles, précision, index et contraintes physiques sera faite au MPD.

Les attributs fonctionnels du domaine immobilier/annonces, des demandes étudiantes et du suivi des groupes de colocation ont été complétés à partir des décisions et spécifications applicables. Les attributs et structures des autres domaines, notamment les justificatifs étudiants, les visites, les réservations et la location après signature, seront ajoutés progressivement. Les associations et règles encore en attente de décision restent inscrites dans OPEN-024, OPEN-031 et OPEN-032 ; elles ne sont pas ajoutées comme contraintes au présent MLD.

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

La clé primaire composée (id_proposition, id_demande) empêche de dupliquer une demande dans une même proposition. Une demande peut apparaître dans plusieurs propositions historiques successives. Chaque membre proposé doit déjà être un participant du groupe ; une nouvelle composition ne réécrit ni les anciennes propositions ni les demandes individuelles.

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

### 3.5 Dossier contractuel, modèle, projet et signatures

**DOSSIER_CONTRACTUEL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_dossier | PK, NN | Identifiant du dossier contractuel |
| id_demande | FK → DEMANDE_LOCATION.id_demande, NULL, UQ | Origine individuelle, si location individuelle |
| id_groupe | FK → GROUPE_CANDIDATURE_COLOCATION.id_groupe, NULL, UQ | Origine colocation, si location collective |
| id_proposition_composition_retenue | FK composite (id_groupe, id_proposition_composition_retenue) → PROPOSITION_COMPOSITION_GROUPE(id_groupe, id_proposition), NULL | Proposition précise retenue, lorsqu'une composition proposée a été reconfirmée avant le transfert |
| date_ouverture | DateHeure, NN | Ouverture du dossier |
| statut_dossier | Code, NN | État du dossier contractuel, valeurs à normaliser |

Contrainte logique obligatoire : une et une seule des deux références d'origine est renseignée (id_demande XOR id_groupe). Les deux champs sont uniques lorsqu'ils sont renseignés : une demande individuelle et un groupe produisent chacun au plus un dossier contractuel dans le périmètre de MOD-MET-001. Si id_proposition_composition_retenue est renseigné, la proposition doit appartenir au groupe référencé par id_groupe ; ce champ reste nul pour une location individuelle et peut rester nul lorsque le groupe conserve sa composition initiale sans proposition de reconfirmation. Il permet de figer la proposition finale lorsqu'elle existe.

**MODELE_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_modele | PK, NN | Identifiant du modèle centralisé |
| code_modele | Code, NN, UQ | Référence du modèle |
| nom_modele | Texte, NN | Intitulé du modèle |

**VERSION_MODELE_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_version_modele | PK, NN | Identifiant de version du modèle |
| id_modele | FK → MODELE_CONTRAT.id_modele, NN | Modèle parent |
| numero_version | Code, NN | Numéro de version |
| date_effet | Date, NN | Date d'effet de la version |
| statut_validation_juridique | Code, NN | État de validation juridique |
| autorite_validation | Texte ou référence d'acteur, NULL | Autorité/personne ayant validé |
| date_validation | DateHeure, NULL | Date de validation |

Le numéro de version est unique à l'intérieur d'un modèle. Une version non validée juridiquement ne doit pas être utilisée pour générer un contrat (DEC-031).

**VERSION_PROJET_CONTRAT**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_version_projet | PK, NN | Identifiant de la version du projet |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN | Dossier concerné |
| id_version_modele | FK → VERSION_MODELE_CONTRAT.id_version_modele, NN | Version exacte du modèle utilisée |
| numero_version_projet | Code, NN | Référence de version du projet |
| date_creation | DateHeure, NN | Date de génération ou de création |
| statut_version_projet | Code, NN | État de la version du projet |
| reference_document | Texte, NN | Référence du document conservé |

Chaque correction crée une nouvelle version ; les versions antérieures ne sont pas écrasées. Chaque version de projet conserve exactement la version du modèle qui l'a générée (DEC-030 et DEC-031). Les numéros (id_dossier, numero_version_projet) sont uniques à l'intérieur d'un dossier ; la paire (id_dossier, id_version_projet) est également unique afin de permettre le lien composite depuis CONTRAT_BAIL.

**CONTRAT_BAIL**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_contrat | PK, NN | Identifiant du contrat conclu |
| id_dossier | FK → DOSSIER_CONTRACTUEL.id_dossier, NN, UQ | Dossier d'origine ; au plus un contrat signé par dossier dans le modèle de base |
| date_conclusion | DateHeure, NULL | Date de conclusion effective |
| reference_contrat | Code, NN, UQ | Référence du contrat signé |
| id_version_projet_signee | FK composite (id_dossier, id_version_projet_signee) → VERSION_PROJET_CONTRAT(id_dossier, id_version_projet), NN, UQ | Version exacte du projet ayant donné lieu au contrat signé |
| reference_document_signe | Texte, NN | Référence du fichier contractuel signé |

La méthode de signature et les exigences de preuve restent à valider juridiquement avant activation.

**PARTIE_CONTRACTANTE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_partie_contractante | PK, NN | Identifiant de la partie au contrat |
| nature_partie | Code, NN | Nature juridique de la partie ; valeurs à préciser |
| identite_partie | Texte, NN | Identité de la partie selon les justificatifs validés |

Cette entité juridique est distincte du compte utilisateur et du profil opérationnel (MOD-MET-001).

**SIGNATURE**

| Attribut | Clé / nullabilité | Rôle |
|---|---|---|
| id_signature | PK, NN | Identifiant de la signature |
| id_contrat | FK → CONTRAT_BAIL.id_contrat, NN | Contrat signé |
| id_partie_contractante | FK → PARTIE_CONTRACTANTE.id_partie_contractante, NN | Signataire |
| date_signature | DateHeure, NN | Horodatage de signature |
| methode_signature | Code, NULL | Méthode, à valider juridiquement |
| reference_preuve | Texte, NULL | Référence de la preuve de signature |

Le contrat doit comporter la signature du bailleur et celle d'au moins un étudiant locataire. Pour une colocation, chaque locataire désigné signe individuellement le même contrat (DEC-039). Le contrôle de complétude des signatures s'effectue avant de marquer le dossier comme signé.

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

Certaines contraintes sont inter-tables ou temporelles (minimum de deux participants actifs, cohérence logement–groupe–demande, présence complète des signatures, unicité conditionnelle). Elles ne se réduisent pas toutes à une FK ou à une contrainte de ligne ; leur implémentation devra être conçue au MPD et dans les transactions métier.

## 5. Éléments non inclus dans MLD-001 v0.7

Les entités et relations suivantes sont volontairement reportées jusqu'à clarification des règles correspondantes :
- gestion des comptes, profil bailleur, co-gestion, mandats et détail des habilitations RBAC ;
- demandes de visite, propositions de créneau, rendez-vous et retour de visite ;
- gestion détaillée des pièces justificatives autres que celles rattachées aux versions d'annonce, et contrôles documentaires propres aux dossiers contractuels ;
- réservations temporaires et leur lien exact avec demande/logement ;
- Location opérationnelle et participants locataires après signature, notamment les effets d'un départ/remplacement ;
- échéances, paiements, reçus, affectations, reversements, cautions et mouvements de caution ;
- réclamations et leur lien obligatoire ou non avec une visite/location ;
- éventuelle gestion multi-dossiers, réouverture contractuelle, renouvellements et avenants au-delà du périmètre de base.

Les omissions sont des reports de périmètre ; elles ne valent pas décision métier.

## 6. Étape suivante

Après revue du MLD-001 v0.7 et validation des attributs du domaine arbitrage/réexamen, la prochaine étape sera de compléter les attributs fonctionnels des domaines contractuel et opérationnel qui restent dans le périmètre, puis d'établir le MPD PostgreSQL : types précis, contraintes physiques, index, stratégies d'intégrité transactionnelle, migrations et règles de conservation. Les points non décidés pourront être intégrés progressivement sans bloquer le modèle de base.

## 7. Références

- [MCD-001 v0.9](./mcd-initial.md)
- [Modèle métier initial](./modele-metier-initial.md)
- [Points à arbitrer](../02-specifications/points-a-arbitrer.md)
- [Journal des décisions](../01-cadrage/decision-log.md)
- [Processus de demande de location](../02-specifications/processus-demande-location.md)
- [Processus contractuel](../02-specifications/processus-contractuel-location.md)
