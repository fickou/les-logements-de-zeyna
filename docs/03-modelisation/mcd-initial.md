# MCD initial — Les Logements de ZEYNA

**Référence :** MCD-001  
**Version :** 1.1 — modélisation du cycle documentaire contractuel  
**Date :** 21 décembre 2026  
**Statut :** Base conceptuelle relue ; cette version complète le cycle des justificatifs contractuels, des exigences de collecte aux contrôles, historiques, accès et règles de conservation, sans ajouter de décision métier.  
**Source :** MOD-MET-001, DEC-001 à DEC-048 et spécifications métier associées

## 1. Objectif et limites

Ce modèle conceptuel représente les entités et relations métier dont le sens et les cardinalités sont établis par les décisions validées. Il constitue la base conceptuelle du MLD-001 v0.8.

Cette révision ne crée pas de nouvelle règle métier. Elle explicite les liens de traçabilité nécessaires à l'application des décisions et spécifications existantes, notamment DEC-032 à DEC-034. Elle maintient notamment :
- l'historique append-only des statuts de demande (DEC-026) ;
- le lien entre un groupe et son logement, ainsi que le lien entre un participant et sa demande individuelle ; chaque demande appartient à zéro ou un groupe (DEC-040) ;
- le passage d'une demande individuelle ou d'un groupe vers un dossier contractuel, et du dossier vers le contrat signé (DEC-030, DEC-040 et MOD-MET-001) ;
- les propositions de composition et leurs reconfirmations individuelles (DEC-041 à DEC-043) ;
- le versionnement du modèle de bail et des projets contractuels (DEC-030 et DEC-031) ;
- l'historisation des événements de modération, contrôles par version, justificatifs et notifications d'annonce (DEC-015, DEC-016 et SPEC-ANN-001) ;
- la génération de variantes de diffusion à partir des photos sources (DEC-013) ;
- le détail de traçabilité des contrôles de loyer et de caution (DEC-014) ;
- le rattachement d'une demande à une version précise de l'annonce consultée et la conservation de ses données de formulaire (DEC-020 à DEC-025) ;
- l'historisation des statuts et la réouverture éventuelle d'une demande sur le même identifiant (DEC-026) ;
- le suivi des échéances, ajustements, suspensions et notifications du parcours (DEC-027).

Les points non tranchés restent suivis dans OPEN-031 et OPEN-032. Les attributs détaillés, types SQL, index physiques et choix d'implémentation ne sont pas fixés à cette étape.

## 2. Diagramme conceptuel

~~~mermaid
erDiagram
    ENSEMBLE_IMMOBILIER o|--|{ BATIMENT : regroupe
    BATIMENT ||--|{ LOGEMENT : contient

    LOGEMENT ||--o{ ANNONCE : concerne
    ANNONCE ||--|{ VERSION_ANNONCE : versionne
    ANNONCE o|--o| VERSION_ANNONCE : derniere_version_publique_validee
    ANNONCE o|--o| VERSION_ANNONCE : version_candidate
    VERSION_ANNONCE ||--o{ PHOTO_ANNONCE : illustre
    PHOTO_ANNONCE ||--o{ VARIANTE_PHOTO_ANNONCE : genere_variantes
    VERSION_ANNONCE ||--o{ PIECE_JUSTIFICATIVE_VERSION_ANNONCE : porte_justificatifs
    VERSION_ANNONCE ||--o{ CONTROLE_VERSION_ANNONCE : subit_controles
    CONTROLE_VERSION_ANNONCE ||--o| DETAIL_CONTROLE_PRIX_ANNONCE : detaille_prix_et_caution
    PHOTO_ANNONCE o|--o{ CONTROLE_VERSION_ANNONCE : controle_photo
    PIECE_JUSTIFICATIVE_VERSION_ANNONCE o|--o{ CONTROLE_VERSION_ANNONCE : controle_piece
    ANNONCE ||--o{ EVENEMENT_ANNONCE : historise
    VERSION_ANNONCE o|--o{ EVENEMENT_ANNONCE : concerne_version
    EVENEMENT_ANNONCE ||--o{ NOTIFICATION_ANNONCE : notifie

    PROFIL_ETUDIANT ||--o{ DEMANDE_LOCATION : depose
    LOGEMENT ||--o{ DEMANDE_LOCATION : cible
    ANNONCE ||--o{ DEMANDE_LOCATION : source_annonce
    VERSION_ANNONCE ||--o{ DEMANDE_LOCATION : version_offre_reference
    DEMANDE_LOCATION ||--|{ HISTORIQUE_STATUT_DEMANDE : historise
    DEMANDE_LOCATION ||--o{ ECHEANCE_DEMANDE_LOCATION : planifie
    ECHEANCE_DEMANDE_LOCATION ||--o{ AJUSTEMENT_ECHEANCE_DEMANDE : ajuste
    ECHEANCE_DEMANDE_LOCATION ||--o{ SUSPENSION_ECHEANCE_DEMANDE : suspendue
    DEMANDE_LOCATION ||--o{ NOTIFICATION_DEMANDE_LOCATION : notifie
    HISTORIQUE_STATUT_DEMANDE o|--o{ NOTIFICATION_DEMANDE_LOCATION : declenche
    ECHEANCE_DEMANDE_LOCATION o|--o{ NOTIFICATION_DEMANDE_LOCATION : declenche_relance

    LOGEMENT ||--o{ GROUPE_CANDIDATURE_COLOCATION : concerne
    GROUPE_CANDIDATURE_COLOCATION ||--|{ PARTICIPANT_GROUPE_CANDIDATURE : rassemble
    DEMANDE_LOCATION ||--o| PARTICIPANT_GROUPE_CANDIDATURE : appartient_a

    GROUPE_CANDIDATURE_COLOCATION ||--o{ PROPOSITION_COMPOSITION_GROUPE : propose
    PROPOSITION_COMPOSITION_GROUPE ||--|{ PROPOSITION_COMPOSITION_MEMBRE : contient
    DEMANDE_LOCATION ||--o{ PROPOSITION_COMPOSITION_MEMBRE : est_candidat
    PROPOSITION_COMPOSITION_GROUPE ||--o{ RECONFIRMATION_COMPOSITION_GROUPE : declenche
    RECONFIRMATION_COMPOSITION_GROUPE ||--o{ NOTIFICATION_RECONFIRMATION_COMPOSITION : notifie_par

    GROUPE_CANDIDATURE_COLOCATION ||--o{ ARBITRAGE_GROUPE_COLOCATION : fait_arbitrer
    PROPOSITION_COMPOSITION_GROUPE ||--o{ ARBITRAGE_GROUPE_COLOCATION : fait_objet_arbitrage
    ARBITRAGE_GROUPE_COLOCATION ||--o{ CONSULTATION_ARBITRAGE : trace
    ARBITRAGE_GROUPE_COLOCATION ||--o{ NOTIFICATION_ARBITRAGE_GROUPE : notifie
    ARBITRAGE_GROUPE_COLOCATION ||--o{ DEMANDE_REEXAMEN_ARBITRAGE_GROUPE : peut_etre_conteste
    DEMANDE_REEXAMEN_ARBITRAGE_GROUPE ||--o{ NOTIFICATION_ARBITRAGE_GROUPE : notifie_le_resultat
    NOTIFICATION_ARBITRAGE_GROUPE ||--o{ DEMANDE_REEXAMEN_ARBITRAGE_GROUPE : declenche_delai_contestation
    DEMANDE_REEXAMEN_ARBITRAGE_GROUPE ||--o{ ELEMENT_REEXAMEN_ARBITRAGE : documente

    DEMANDE_LOCATION o|--o| DOSSIER_CONTRACTUEL : origine_individuelle
    GROUPE_CANDIDATURE_COLOCATION o|--o| DOSSIER_CONTRACTUEL : origine_colocation
    PROPOSITION_COMPOSITION_GROUPE o|--o| DOSSIER_CONTRACTUEL : composition_retenue_si_applicable
    DOSSIER_CONTRACTUEL ||--|{ PARTIE_CONTRACTANTE : conserve_instantanes
    PARTIE_CONTRACTANTE ||--|| PARTICIPANT_DOSSIER_CONTRACTUEL : qualifiee_dans_dossier
    DEMANDE_LOCATION o|--o| PARTICIPANT_DOSSIER_CONTRACTUEL : identifie_locataire
    GROUPE_CANDIDATURE_COLOCATION o|--o{ PARTICIPANT_DOSSIER_CONTRACTUEL : regroupe_locataires
    PROPOSITION_COMPOSITION_GROUPE o|--o{ PARTICIPANT_DOSSIER_CONTRACTUEL : fixe_composition
    DOSSIER_CONTRACTUEL ||--o{ VERSION_CONDITIONS_CONTRAT : versionne_conditions
    VERSION_CONDITIONS_CONTRAT ||--|{ CONFIRMATION_CONDITIONS_CONTRAT : soumise_a_confirmation
    PARTICIPANT_DOSSIER_CONTRACTUEL ||--o{ CONFIRMATION_CONDITIONS_CONTRAT : confirme
    MODELE_CONTRAT ||--|{ VERSION_MODELE_CONTRAT : versionne
    VERSION_MODELE_CONTRAT ||--o{ VERSION_PROJET_CONTRAT : sert_de_base
    DOSSIER_CONTRACTUEL ||--o{ VERSION_PROJET_CONTRAT : conserve
    VERSION_PROJET_CONTRAT ||--o{ RETOUR_EXAMEN_PROJET_CONTRAT : recueille
    PARTICIPANT_DOSSIER_CONTRACTUEL ||--o{ RETOUR_EXAMEN_PROJET_CONTRAT : formule
    DOSSIER_CONTRACTUEL ||--o| CONTRAT_BAIL : aboutit
    VERSION_PROJET_CONTRAT ||--o| CONTRAT_BAIL : version_signee
    CONTRAT_BAIL ||--|{ SIGNATAIRE_CONTRAT : designe
    PARTICIPANT_DOSSIER_CONTRACTUEL ||--o{ SIGNATAIRE_CONTRAT : represente
    SIGNATAIRE_CONTRAT ||--o| SIGNATURE : signe

    DOSSIER_CONTRACTUEL ||--o{ EXIGENCE_JUSTIFICATIF_CONTRACTUEL : definit_besoins
    PARTICIPANT_DOSSIER_CONTRACTUEL o|--o{ EXIGENCE_JUSTIFICATIF_CONTRACTUEL : cible_partie
    REGLE_CONSERVATION_DOCUMENTAIRE o|--o{ EXIGENCE_JUSTIFICATIF_CONTRACTUEL : encadre_conservation
    EXIGENCE_JUSTIFICATIF_CONTRACTUEL ||--o{ JUSTIFICATIF_CONTRACTUEL : reçoit_versions
    JUSTIFICATIF_CONTRACTUEL ||--o{ HISTORIQUE_STATUT_JUSTIFICATIF : historise_statuts
    JUSTIFICATIF_CONTRACTUEL ||--o{ CONTROLE_JUSTIFICATIF_CONTRACTUEL : subit_controles
    CONTROLE_JUSTIFICATIF_CONTRACTUEL ||--o{ RESULTAT_CRITERE_CONTROLE_JUSTIFICATIF : detaille_criteres
    JUSTIFICATIF_CONTRACTUEL ||--o{ TRACE_ACCES_JUSTIFICATIF_CONTRACTUEL : journalise_acces
~~~

## 3. Règles de lecture et contraintes métier

### 3.1 Immobilier, annonces et versions

- Un bâtiment appartient à zéro ou un ensemble immobilier ; un ensemble immobilier regroupe au moins deux bâtiments.
- Chaque logement est rattaché à un seul bâtiment ; un bâtiment regroupe une ou plusieurs unités locatives.
- Chaque annonce concerne un seul logement. Un logement peut avoir plusieurs annonces successives, mais une seule annonce au maximum peut être publiée à un instant donné (DEC-036).
- Une annonce possède au moins une version ; chaque version appartient à une annonce. Les informations publiques et commerciales sont conservées comme photographie immuable à chaque version ; le numéro de version est unique à l'intérieur d'une annonce. Une version peut être illustrée par zéro à plusieurs photos.
- Chaque photo source peut générer plusieurs variantes optimisées (ordinateur, tablette, mobile et miniature). Chaque variante appartient à une seule photo source ; son format et ses dimensions sont conservés.
- Un contrôle générique de version peut, lorsqu'il porte sur le loyer ou la caution, posséder un détail spécialisé unique. Ce détail conserve les références/statistiques disponibles, les critères comparés, le niveau d'alerte et la décision humaine conformément à DEC-014. La collecte détaillée des références reste ouverte dans OPEN-019.
- Une annonce distingue sa dernière version publique validée de sa version candidate en cours de vérification. Ces références pointent vers deux versions distinctes de la même annonce ; la candidate ne devient publique qu'après décision favorable explicite de ZEYNA (DEC-016). Le statut de l'annonce détermine si la dernière version validée demeure effectivement visible, notamment en cas de retrait ou de suspension.
- Chaque photo et chaque justificatif restent rattachés à la version exacte sur laquelle ils ont été soumis. Les contrôles sont enregistrés au niveau de la version et peuvent viser une photo ou un justificatif précis.
- Avant publication, la version retenue comporte au moins trois photos conformes et tous les contrôles obligatoires sont validés (SPEC-ANN-001). Les catégories de justificatifs, les règles détaillées de contrôle et les durées de conservation restent à préciser.
- Les événements de soumission, correction, resoumission, contrôle, décision, publication, retrait et suspension sont historisés avec leur date, leur auteur et leur motif lorsqu'il est applicable. Les notifications sont conservées par destinataire et canal, avec le contenu, la date, le résultat de transmission et la lecture lorsqu'elle est disponible (DEC-015 et DEC-016).
- Les versions d'annonce ne s'écrasent pas. La contrainte d'unicité de publication est temporelle et doit aussi être protégée contre les validations concurrentes.

### 3.2 Demandes et groupes de colocation

- Chaque demande de location appartient à un seul étudiant et concerne un seul logement. Elle référence l'annonce et la version exacte de l'offre présentée au dépôt ; l'annonce et la version doivent correspondre au logement demandé.
- Les informations d'identité et de contact affichées dans la demande sont reprises du compte étudiant ; le nom et les prénoms peuvent être corrigés dans cette demande sans modifier le profil. Le téléphone est requis, tandis que la durée envisagée et le message libre sont facultatifs (DEC-022).
- La demande conserve la date d'entrée souhaitée et l'horodatage de la confirmation explicite du récapitulatif. Le loyer et la caution sont lus depuis la version de l'annonce référencée, sans copie indépendante dans la demande.
- La demande est déposée depuis un compte étudiant authentifié et vise une annonce publiée pour un logement disponible. Une visite préalable n'est pas requise ; l'association avec une demande de visite éventuelle reste facultative et son lien exact demeure ouvert (DEC-020 et DEC-021).
- Aucun justificatif n'est demandé lors du dépôt initial ; la collecte progressive et proportionnée intervient ultérieurement si nécessaire (DEC-023).
- Un étudiant peut avoir plusieurs demandes sur des logements différents, mais au plus une demande active pour un même logement (DEC-025 et DEC-026).
- Chaque groupe de colocation concerne exactement un logement. Il regroupe au moins deux demandes individuelles portant sur ce même logement et déposées par des étudiants distincts (DEC-040).
- La constitution du groupe intervient après confirmation explicite de la volonté de participer de chaque étudiant. Chaque participation conserve son statut, la date et le canal de confirmation, sa date d'entrée ainsi que, le cas échéant, sa date et son motif de sortie.
- Chaque demande appartient à zéro ou un groupe. Le refus ou le retrait d'un participant met fin à sa participation active sans effacer la demande ni son historique (DEC-040 et DEC-041).
- Un groupe actif comprend au moins deux étudiants participants. Les participations terminées restent historisées. Si un seul étudiant reste, le projet collectif est dissous et sa demande peut poursuivre un parcours individuel seulement après confirmation explicite de l'étudiant et du bailleur ; si aucun étudiant ne reste, le groupe est clôturé (DEC-041).
- Les états du groupe et les dates de fin permettent de distinguer un groupe actif, une reconfirmation en cours, un arbitrage requis, un groupe maintenu en attente, une clôture et une dissolution vers le parcours individuel.

### 3.3 Suivi individuel, statuts, échéances et notifications

- Chaque demande utilise les dix statuts de DEC-026 : Soumise, En vérification ZEYNA, En attente de complément, En examen par le bailleur, Acceptée — préparation, Non recevable, Refusée, Retirée, Clôturée — logement indisponible et Clôturée — location préparée. Les cinq premiers sont actifs ; les cinq derniers sont terminaux.
- Les transitions de statut conservent l'ancien et le nouveau statut, l'horodatage, l'auteur, le motif lorsqu'il est applicable et les commentaires internes séparés du message destiné à l'étudiant. L'historique est append-only.
- Une demande rouverte après réexamen conserve son identifiant et sa référence. Le nouveau cycle de traitement et la décision initiale restent retraçables dans l'historique (DEC-026).
- Les étapes du processus disposent d'échéances distinctes, identifiées par étape et partie responsable. Les échéances conservent leur déclencheur, leur date limite, leur réalisation et leur état de suivi (DEC-027).
- Les ajustements et les suspensions d'échéance sont historisés. Seuls les délais relevant de ZEYNA sont suspendus pendant l'attente d'un complément étudiant ou d'une vérification externe indispensable ; les délais dus par l'étudiant ou le bailleur ne sont pas suspendus (DEC-027).
- Les notifications sont conservées par demande, destinataire et canal. Elles peuvent être reliées à une transition ou à une échéance ; chaque tentative conserve son contenu, son horodatage, son résultat de transmission et la lecture disponible. Aucun échange direct étudiant–bailleur n'est créé (DEC-002 et DEC-027).

### 3.4 Statuts, propositions et reconfirmations

- Chaque demande possède un ou plusieurs événements d'historique de statut. Les transitions conservent l'ancien et le nouveau statut, la date/heure, l'auteur et, si applicable, le motif. Cet historique est append-only (DEC-026).
- Un groupe peut porter plusieurs propositions de composition historisées, numérotées dans le groupe. Chaque proposition conserve une photographie immuable des demandes individuelles incluses ; une nouvelle composition crée une nouvelle proposition sans écraser les précédentes.
- Les demandes incluses dans une proposition doivent déjà être des participations actives du même groupe. La proposition comporte au moins deux étudiants distincts qui concernent le logement du groupe.
- Une proposition modifiée doit être explicitement confirmée par le bailleur et par chacun des étudiants qu'elle inclut. Une proposition peut donner lieu à plusieurs événements de reconfirmation, un par destinataire et par proposition. Le destinataire est un étudiant concerné ou le bailleur ; le lien vers son profil métier précis reste polymorphe jusqu'à la finalisation du modèle d'identité/RBAC.
- Chaque reconfirmation conserve l'état de suivi, la notification initiale, la première échéance de 48 heures, l'unique relance, la seconde échéance de 48 heures après relance et la réponse explicite éventuelle (DEC-042 et DEC-043). Les valeurs « accord explicite » et « refus explicite » sont distinctes de l'absence de réponse.
- Le silence ne vaut ni accord ni refus, ne retire aucun participant et ne modifie pas le statut d'une demande. Après expiration de la seconde période sans réponse, le groupe passe à un état signalant qu'un arbitrage explicite est requis ; le transfert contractuel reste bloqué.
- Les envois effectifs par canal, leur contenu, leur horodatage, leur résultat de transmission, le numéro de tentative et la lecture disponible sont enregistrés dans des notifications distinctes. Les essais techniques supplémentaires ne créent pas une nouvelle relance métier.

### 3.5 Arbitrage, notification et réexamen

- Un groupe peut faire l'objet de plusieurs arbitrages historisés ; chaque arbitrage porte sur un seul groupe et référence la proposition de composition précise qui est soumise à arbitrage. La proposition doit appartenir au groupe arbitré. L'arbitrage conserve le fait déclencheur, son motif, l'issue, la motivation, la date de validation, l'échéance de notification et les responsables de l'instruction, de la décision et, si nécessaire, du suivi (DEC-043 à DEC-047).
- Le gestionnaire instruit le dossier, mène les consultations et prépare une recommandation ; le responsable habilité des opérations locatives valide l'arbitrage. Ces responsabilités sont distinctes et les habilitations seront définies dans le RBAC (DEC-046).
- Les consultations effectuées avant l'arbitrage sont historisées individuellement avec leur destinataire, leur initiateur ZEYNA, leur date, leur canal, leur objet, le résultat du contact, les observations et la réponse éventuelle. Plusieurs tentatives peuvent être conservées pour une même personne.
- Chaque notification d'arbitrage ou de réexamen est individualisée par destinataire, type, canal et tentative, avec son contenu, son horodatage, son résultat de transmission et sa lecture disponible (DEC-047 et DEC-048).
- Chaque demande de réexamen porte sur un seul arbitrage. Elle référence la notification individuelle précise qui déclenche le délai de contestation, et cette notification doit appartenir au même arbitrage. Le destinataire de cette notification doit correspondre au contestataire ; cette correspondance est contrôlée par le service métier tant que l'identité n'est pas unifiée.
- Les délais décidés sont conservés : dépôt dans les trois jours ouvrables suivant la notification individuelle, accusé de réception sous un jour ouvrable après réception et décision motivée sous trois jours ouvrables après réception de la contestation (DEC-048).
- Un réexamen conserve ses observations, pièces et informations complémentaires dans des éléments rattachés à la contestation. La décision initiale demeure historisée ; le résultat du réexamen est DecisionConfirmée, DecisionModifiée ou DecisionAnnulée. Une modification conserve la nouvelle issue opérationnelle, sans écraser l'arbitrage initial.
- L'exécution de l'issue contestée peut être suspendue dans la mesure nécessaire. La portée et les dates de suspension sont tracées ; le transfert contractuel est bloqué lorsque le réexamen peut l'affecter. Le réexamen ne modifie pas automatiquement les demandes individuelles (DEC-048).
- Le calendrier technique de référence des jours ouvrables, les délais de consultation avant l'arbitrage initial, et la définition de l'événement qui fait foi parmi les canaux de notification restent à préciser dans OPEN-032.

### 3.6 Dossier contractuel et contrat

- Une demande individuelle peut produire zéro ou un dossier contractuel. Un groupe de colocation peut également produire zéro ou un dossier contractuel commun. Un dossier est issu d'une seule origine : demande individuelle ou groupe ; les deux références sont mutuellement exclusives (DEC-028 et DEC-040).
- Le dossier conserve le logement concerné, la date du transfert et son état de traitement contractuel, sans confondre transfert, préparation du projet, signature, remise des exemplaires et remise des clés.
- Chaque dossier identifie ses parties contractantes : le bailleur et chaque étudiant appelé à devenir locataire signataire. Chaque partie contractante est un instantané propre à un seul dossier ; le participant précise son rôle, sa demande source éventuelle et si sa signature est requise. Une partie juridique est distinguée de son compte/profil source.
- Pour un dossier individuel, le locataire est relié à la demande qui constitue l'origine du dossier. Pour une colocation, chaque locataire est relié à une demande individuelle appartenant au groupe et, si elle est renseignée, à la composition finale proposée retenue. Les membres refusés ou retirés ne sont pas inclus parmi les locataires signataires.
- Les conditions finales sont conservées sous forme de versions immuables. Chaque version est soumise individuellement au bailleur et à chacun des étudiants appelés à signer ; chaque accord est explicite et porte sur une version précise. Toute modification crée une nouvelle version et exige de nouvelles confirmations (DEC-028).
- Un modèle de bail possède une ou plusieurs versions identifiées. Chaque version conserve son contenu source et les informations de validation juridique ; seule une version validée peut être utilisée pour générer un projet (DEC-031).
- Un dossier contractuel conserve zéro à plusieurs versions de projet. Chaque projet utilise exactement une version du modèle et possède un numéro unique dans le dossier. Les corrections produisent une nouvelle version ; les retours d'examen sont liés à la version précise et à la partie qui les a formulés (DEC-030 et DEC-031).
- Un dossier contractuel produit zéro ou un contrat conclu dans le périmètre de base. Le contrat signé référence la version précise du projet retenue. Les renouvellements et avenants restent à préciser.
- Le contrat désigne chacun des signataires attendus. Un signataire agit pour une partie contractante du même dossier ; lorsque le bailleur est une personne morale ou agit par représentant, la partie contractante est distinguée de la personne physique qui signe en son nom.
- Un contrat reçoit la signature du bailleur et d'au moins un étudiant locataire. En colocation, chaque étudiant désigné comme locataire signe individuellement le même contrat (DEC-039). Le contrat n'est considéré comme signé qu'après réception de toutes les signatures requises.
- ZEYNA coordonne les échanges mais n'est pas automatiquement une partie ou une signataire du bail (DEC-030). La méthode de signature, sa preuve, les règles définitives de représentation et les délais d'examen restent à valider dans OPEN-030.
- Le MCD ne fixe ni la répartition du loyer, des charges ou de la caution entre colocataires, ni une solidarité financière implicite. Ces points restent ouverts dans OPEN-032.

- Chaque dossier contractuel définit zéro à plusieurs exigences documentaires. Une exigence précise la cible (partie du dossier, logement, dossier, garant ou représentant), la finalité, le caractère nécessaire ou conditionnel, le stade de collecte, l'applicabilité, les conséquences de l'absence et les destinataires autorisés. Les références de garant ou de représentant qui ne sont pas encore représentées dans les parties restent polymorphes jusqu'à finalisation du modèle d'identité (DEC-032).
- Une exigence peut recevoir zéro à plusieurs versions successives de justificatif. Chaque version conserve le fichier original et ses métadonnées utiles, son numéro, son statut de vérification et, en cas de remplacement, le lien vers la version antérieure. Les sept statuts sont suivis séparément de l'état du contenu stocké (DEC-033).
- Un justificatif peut faire l'objet de plusieurs contrôles. Chaque contrôle conserve son auteur, sa date, son résultat, l'éventuelle source externe et les critères examinés ; les résultats par critère sont liés au contrôle précis. Les outils automatiques peuvent assister l'examen mais une décision de validation ou non-validation exige un contrôle humain habilité (DEC-033).
- Les transitions de statut d'un justificatif sont historisées de façon append-only. Les consultations, téléchargements, transmissions, exports et purges sont également journalisés avec leur acteur, leur finalité, leur date, leur résultat et, en cas de transmission, le destinataire et le canal.
- Les règles de conservation distinguent les fichiers originaux, les copies d'identité, les résultats de contrôle et les journaux d'accès. Les durées proposées restent distinctes des durées validées ; une exigence documentaire ne peut être activée en production sans règle de conservation validée et prérequis de conformité satisfaits (DEC-034).

## 4. Points qui restent hors du périmètre

Les questions suivantes ne sont pas résolues par ce MCD :
- co-gestion d'une annonce par plusieurs bailleurs ou mandataires ;
- portée des mandats, nombre de logements et de représentants concernés et chevauchement de périodes ;
- nombre de visiteurs par demande de visite, multiplicité des rendez-vous et preuve de visite réalisée ;
- lien exact entre une demande de visite et une demande de location ;
- relation entre le compte utilisateur et les profils métier, ainsi que le détail du RBAC ;
- inventaire exhaustif des types de justificatifs recevables, critères propres à chaque catégorie, canaux externes autorisés, matrice d'habilitation, durées définitives, formalités CDP, hébergement et transferts éventuels ; les relations d'exigence, de versions documentaires, de contrôles, d'historique, d'accès et de conservation sont désormais représentées ;
- modalités exactes de représentation des personnes morales, mandats, pouvoirs de signature et vérification de l'identité du représentant ;
- méthode de signature, niveau de preuve, incidents de signature, calendrier de transmission et modalités détaillées d'approbation/correction du projet ;
- répartition du loyer, des charges, de la caution et des obligations financières entre colocataires ;
- paiements partiels ou groupés, échéances, reversements et mouvements de caution ;
- départ/remplacement d'un colocataire pendant le bail, effets et avenants ;
- règles détaillées d'accès, de conservation, de journalisation et d'audit ;
- lien entre la réclamation et son objet d'origine.

Les points ci-dessus restent suivis dans OPEN-031, OPEN-032 et les points contractuels/financiers correspondants. Leur absence ne constitue pas une décision de rejet.

## 5. Validation de périmètre et prochaine étape

Le MCD-001 a été accepté comme base de travail pour le MLD. La version 1.1 complète le cycle documentaire contractuel conformément à DEC-032 à DEC-034 : exigences ciblées, versions de justificatifs, contrôles par critères, historique des statuts, journalisation des accès et règles configurables de conservation, sans ajouter de règle métier.

Le MLD-001 v0.9 traduit les entités et relations de ce MCD en tables logiques, clés primaires, clés étrangères et contraintes déductibles. Les types physiques, index concrets et mécanismes de mise en œuvre seront réservés au MPD.

## 6. Références

- [Modèle métier initial](./modele-metier-initial.md)
- [MLD initial v0.9](./mld-initial.md)
- [Points à arbitrer](../02-specifications/points-a-arbitrer.md)
- [Journal des décisions](../01-cadrage/decision-log.md)
- [Processus de publication d'une annonce](../02-specifications/processus-publication-annonce.md)
- [Processus de demande de location](../02-specifications/processus-demande-location.md)
- [Processus contractuel](../02-specifications/processus-contractuel-location.md)