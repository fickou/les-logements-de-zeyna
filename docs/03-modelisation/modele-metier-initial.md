# Modèle métier initial — Les Logements de ZEYNA

**Référence :** MOD-MET-001  
**Version :** 2.5  
**Date :** 21 décembre 2026  
**Statut :** Inventaire métier et décisions de colocation DEC-041 à DEC-048 intégrés ; noyau contractuel et cycle documentaire des justificatifs précisés ; MCD-001 v1.1 et MLD-001 v0.9 alignés ; les catégories exhaustives, durées définitives, habilitations et prérequis de conformité restent ouverts dans OPEN-030 et OPEN-031
**Périmètre :** Inventaire des concepts métier avant le MCD, le MLD et le MPD

> Ce document organise les concepts métier observés dans Figma et précisés par les décisions et spécifications. Il ne constitue ni un schéma de base de données, ni un MCD définitif. Les termes « entité candidate » et « relation proposée » signalent des éléments encore à confirmer.

## 1. Objectif et méthode

L'objectif est de construire un vocabulaire métier commun avant de décider comment les données seront stockées. Chaque concept est décrit par sa responsabilité métier, sans définir à ce stade les colonnes SQL, les types techniques ou les clés.

La démarche est la suivante :

1. regrouper les concepts par domaine ;
2. décrire la responsabilité de chaque concept et éviter les doublons sémantiques ;
3. définir les relations et leurs cardinalités ;
4. valider les règles d'unicité, les cycles de vie et les cas d'exception ;
5. établir ensuite le MCD, puis le MLD et le MPD.

## 2. Principes structurants déjà validés

- Un compte ne peut pas cumuler les profils opérationnels étudiant et bailleur (DEC-001). Les permissions internes de l'équipe ZEYNA restent à préciser.
- ZEYNA est l'intermédiaire obligatoire dans les échanges opérationnels entre étudiant et bailleur (DEC-002).
- Une demande de visite est distincte d'une demande de location ; la seconde n'est jamais créée automatiquement par une visite positive (DEC-018).
- Une demande de visite peut être déposée sans compte et rattachée ultérieurement après vérification du contrôle de l'adresse e-mail (DEC-004 et DEC-005).
- Une demande de location exige un compte étudiant authentifié (DEC-020) ; aucune visite préalable n'est nécessaire (DEC-021).
- Plusieurs demandes de location peuvent être actives pour un étudiant sur des logements différents, mais une seule demande active est permise par couple étudiant–logement (DEC-025).
- La demande de location, la réservation temporaire et le dossier contractuel possèdent des suivis séparés (DEC-026, DEC-029 et DEC-030).
- Le contrat est signé par l'étudiant et le bailleur ; ZEYNA coordonne le processus sans être automatiquement partie signataire (DEC-028 et DEC-030).
- Les justificatifs, vérifications, contrats, paiements, reversements et mouvements de caution doivent être distingués et tracés (DEC-032 à DEC-034).

## 3. Domaines et entités candidates

### 3.1 Comptes, profils et parties

| Concept candidat | Responsabilité métier | Distinction importante |
|---|---|---|
| CompteUtilisateur | Authentification, coordonnées de compte et accès aux espaces. | N'est pas, à lui seul, la qualité juridique d'une partie au bail. |
| ProfilEtudiant | Informations et préférences propres à l'étudiant. | Un compte étudiant ne peut pas aussi être un compte bailleur. |
| ProfilBailleur | Espace opérationnel du bailleur qui dépose et gère des annonces. | L'annonceur peut être mandataire et ne pas être propriétaire. |
| DemandeActivationBailleur | Candidature à l'ouverture d'un espace bailleur, contrôlée par ZEYNA. | Conserve la décision et l'historique d'activation. |
| PartieContractante | Personne physique ou morale qui intervient juridiquement dans le bail. | À distinguer du compte utilisé pour accéder à la plateforme. |
| TitulaireDroit | Personne ou organisation détenant un droit sur le logement. | Peut être différent du bailleur opérationnel ou du signataire représentant. |
| Mandat | Pouvoir confié à un représentant pour agir sur un logement. | La portée, la durée, les biens concernés et les actes autorisés sont déterminants. |
| Role / Permission | Référentiel de permissions et habilitations. | La granularité du RBAC interne reste à définir. |

### 3.2 Logements et annonces

| Concept candidat | Responsabilité métier | Distinction importante |
|---|---|---|
| EnsembleImmobilier | Regroupement cohérent de deux bâtiments ou plus, par exemple une résidence ou un complexe immobilier. | Regroupe plusieurs bâtiments sans remplacer leurs identités propres ; un bâtiment peut rester autonome hors ensemble. |
| Bâtiment | Construction physique qui accueille une ou plusieurs unités locatives. | Porte les informations physiques et d'adresse propres au bâtiment ; il appartient à zéro ou un ensemble immobilier. |
| Logement | Unité ou partie de bien effectivement proposée à la location comme offre autonome : chambre, studio, appartement, maison entière ou autre unité reconnue. | Chaque logement appartient à un bâtiment ; les caractéristiques et conditions propres à l'offre sont portées par le logement. |
| Annonce | Offre commerciale publiée ou en cours de publication pour un logement. | Une annonce n'est pas le logement lui-même. |
| VersionAnnonce | Version immuable de l'offre soumise, contrôlée et éventuellement publiée. | Conserve un instantané cohérent des informations publiques et commerciales susceptibles de changer ; une correction ne réécrit pas une version antérieure (DEC-015 et DEC-016). |
| PhotoAnnonce | Image source liée à une version d'annonce. | Le rattachement à une version permet de préserver l'historique éditorial ; nombre, format, poids, dimensions, ordre et photo principale sont suivis selon DEC-013. |
| VariantePhotoAnnonce | Fichier optimisé généré à partir d'une photo source pour un usage ordinateur, tablette, mobile ou miniature. | Chaque variante reste rattachée à sa photo d'origine ; le format et les dimensions sont conservés (DEC-013). |
| PieceJustificativeVersionAnnonce | Justificatif déposé pour une annonce. | Le document est rattaché à la version exacte sur laquelle il a été soumis. |
| ControleVersionAnnonce | Contrôle réalisé sur une version, une photo ou un justificatif. | Le résultat, la date, le contrôleur et le motif éventuel doivent rester traçables. |
| DetailControlePrixAnnonce | Détail spécialisé d'un contrôle du loyer et/ou de la caution. | Conserve médiane lorsqu'elle est calculable, nombre et dates des références, critères de comparabilité, écart, niveau d'alerte, justification et décision humaine (DEC-014). |
| EvenementAnnonce | Trace les soumissions, corrections, resoumissions, décisions, publications, retraits, suspensions et autres événements pertinents. | L'événement appartient à une annonce et peut être rattaché à une version précise ; son auteur, sa date et son motif sont conservés lorsqu'ils sont applicables. |
| NotificationAnnonce | Message émis à la suite d'un événement de gestion d'annonce. | Chaque destinataire et chaque canal disposent de leur propre trace d'envoi, de résultat et de lecture lorsqu'elle est disponible. |
| CaracteristiqueLogement | Type d'équipement ou attribut descriptif normalisé. | Plusieurs caractéristiques peuvent être associées à un logement. |
| Quartier | Référentiel géographique permettant le classement et la recherche. | Les zones géographiques exactes et leur hiérarchie restent à préciser. |
| DroitSurLogement (association candidate) | Porte le lien entre un logement et le titulaire du droit, avec la nature et la portée du droit. | Permet de ne pas confondre compte bailleur, représentant et propriétaire. |

### 3.3 Visites et communications

| Concept candidat | Responsabilité métier | Distinction importante |
|---|---|---|
| DemandeVisite | Demande d'organisation d'une visite d'un logement/annonce. | Peut exister sans compte authentifié. |
| PropositionCreneau | Proposition de date et heure relayée par ZEYNA. | Plusieurs propositions peuvent se succéder. |
| RendezVousVisite | Créneau convenu et confirmé. | Les reports et annulations doivent conserver l'historique. |
| HistoriqueStatutVisite | Historique append-only des changements d'état. | Ne pas confondre le statut courant et ses événements. |
| RetourVisite | Retour de l'étudiant après la visite. | Son caractère facultatif, sa visibilité et sa modification restent à arbitrer. |
| Message | Contenu d'un échange adressé à ZEYNA ou relayé par elle. | Ne crée pas de canal de communication directe entre étudiant et bailleur. |
| EvenementRelais | Trace de réception, transmission, échec, relance ou remise d'un message. | Permet de démontrer la médiation et son état. |

### 3.4 Demandes de location et réservations

| Concept candidat | Responsabilité métier | Distinction importante |
|---|---|---|
| DemandeLocation | Candidature explicite, individuelle et authentifiée d'un étudiant depuis une annonce publiée pour un logement disponible. | Une demande conserve sa référence, le profil étudiant, la version d'annonce présentée, les coordonnées utilisées pour le dépôt, la date d'entrée souhaitée, la durée facultative, le message éventuel, le statut et la confirmation du récapitulatif (DEC-020 à DEC-025). Les informations corrigées dans la demande ne modifient pas le profil. |
| GroupeCandidatureColocation | Regroupement ZEYNA de demandes individuelles d'étudiants souhaitant louer ensemble le même logement. | Le groupe conserve son état, sa date de création et, en cas de fin, sa date et son motif. Il ne remplace pas les demandes individuelles ; les groupes concurrents pour un logement ne sont pas limités tant que ce point reste ouvert (DEC-040 et OPEN-031). |
| ParticipantGroupeCandidature (association candidate) | Trace l'appartenance d'une demande individuelle à un groupe de colocation. | Chaque participation conserve la confirmation explicite de l'étudiant (date et canal), le statut, les dates d'entrée/sortie et le motif éventuel de sortie. Une demande appartient à zéro ou un groupe ; les participations terminées restent historisées (DEC-040 et DEC-041). |
| PropositionCompositionGroupe (version candidate) | Conserve une photographie immuable et numérotée des demandes individuelles retenues dans une composition proposée. | Chaque proposition appartient à un groupe ; ses membres sont des demandes déjà participantes de ce groupe, concernant le même logement. Une nouvelle composition crée une nouvelle proposition sans écraser les précédentes (DEC-041 à DEC-043). |
| MembrePropositionComposition (association candidate) | Rattache une demande individuelle à une version précise de composition proposée. | Une demande ne figure qu'une fois dans une proposition, peut apparaître dans plusieurs propositions successives et doit appartenir au même groupe que la proposition. |
| ReconfirmationCompositionGroupe (événement candidat) | Trace la demande de reconfirmation adressée individuellement à un étudiant concerné ou au bailleur, ainsi que sa réponse et ses délais. | Un événement est propre à un destinataire et à une proposition. Il conserve l'état de suivi, l'envoi initial, la première échéance à +48 heures, l'unique relance, la seconde échéance à +48 heures après relance et une réponse explicitement positive ou négative. Le silence demeure distinct d'un refus (DEC-042 et DEC-043). |
| NotificationReconfirmationComposition (événement candidat) | Trace chaque tentative de notification utilisée pour demander ou relancer une reconfirmation. | Chaque tentative conserve son type, son canal, son numéro, son contenu, son horodatage, son résultat de transmission et la lecture disponible. Plusieurs essais techniques ne constituent pas plusieurs relances métier. |
| ArbitrageGroupeColocation (événement candidat) | Trace la décision explicite et motivée prise par ZEYNA sur la suite opérationnelle d'un groupe. | L'arbitrage identifie le groupe et la proposition exacte concernée ; conserve le fait déclencheur, le motif, l'issue, la motivation, l'horodatage de validation, l'échéance de notification, le gestionnaire instructeur, le responsable habilité et, pour un maintien en attente, le responsable du suivi et la date de réexamen (DEC-043 à DEC-047). |
| ConsultationArbitrage (événement candidat) | Trace chaque tentative de consultation menée par ZEYNA auprès du bailleur ou des étudiants avant de rendre l'arbitrage. | Chaque tentative conserve l'initiateur ZEYNA, le destinataire, la date, le canal, l'objet, le contenu communiqué lorsqu'il est conservé, le résultat de contact, les observations et la réponse éventuelle. Plusieurs tentatives par destinataire sont possibles ; aucun délai préalable de consultation n'est ajouté tant qu'il reste ouvert (DEC-044 et OPEN-032). |
| NotificationArbitrageGroupe (événement candidat) | Trace chaque notification individuelle relative à l'arbitrage ou au réexamen. | Distingue la décision initiale, l'accusé de réception d'une contestation et le résultat du réexamen. Chaque tentative est rattachée à l'arbitrage et, si nécessaire, à la demande de réexamen du même arbitrage ; elle conserve le destinataire, le type, le canal, le numéro de tentative, le contenu, l'horodatage, le résultat de transmission et la lecture disponible (DEC-047 et DEC-048). |
| DemandeReexamenArbitrageGroupe (événement candidat) | Trace la contestation interne d'un arbitrage par un bailleur, un étudiant ou un participant directement concerné, ainsi que son instruction, les effets provisoires et son résultat. | Conserve la notification individuelle qui déclenche le délai de trois jours ouvrables, la date limite de dépôt, la réception, les échéances d'accusé de réception (un jour ouvrable) et de décision (trois jours ouvrables après réception), le statut d'instruction, le responsable habilité, les issues DecisionConfirmée, DecisionModifiée ou DecisionAnnulée et l'issue opérationnelle nouvelle si elle est modifiée. La portée et les dates de suspension ciblée ainsi que le blocage éventuel du transfert sont également tracés ; la décision initiale reste historisée (DEC-048). |
| ElementReexamenArbitrage (association/événement candidat) | Regroupe les observations, pièces justificatives et informations complémentaires présentées à l'appui d'une contestation. | Chaque élément est lié à un seul réexamen et conserve sa nature, sa description, sa référence documentaire éventuelle, son contributeur et sa date de dépôt. Les formats, règles d'accès et durées de conservation des pièces restent à définir. |
| HistoriqueStatutDemande | Trace les transitions des dix statuts définis par DEC-026, l'auteur, le motif et les commentaires adaptés au destinataire. | Historique append-only ; une réouverture après réexamen conserve la référence de la demande et ouvre un nouveau cycle de traitement. |
| EcheanceDemandeLocation | Représente un délai cible attaché à une étape précise du traitement d'une demande et à sa partie responsable. | Conserve le type d'étape, le déclencheur, l'échéance prévue, la date de réalisation et l'état de suivi selon DEC-027. |
| AjustementEcheanceDemande | Trace une prolongation ou une modification d'une échéance existante. | Conserve l'ancienne et la nouvelle date limite, la date, l'auteur et le motif de l'ajustement. |
| SuspensionEcheanceDemande | Trace une période durant laquelle une échéance relevant de ZEYNA est suspendue. | La suspension est limitée à l'attente d'un complément étudiant ou d'une vérification externe indispensable ; elle ne suspend pas les délais dus par l'étudiant ou le bailleur (DEC-027). |
| NotificationDemandeLocation | Trace les notifications et relances associées à une demande individuelle. | Conserve le destinataire, le canal, le contenu, l'horodatage, le résultat de transmission et la lecture disponible ; les tentatives restent distinctes (DEC-002 et DEC-027). |
| DecisionBailleur | Décision motivée d'acceptation ou de refus de la candidature. | À distinguer du contrôle de recevabilité réalisé par ZEYNA. |
| DemandeComplement | Demande ciblée d'informations ou de pièces supplémentaires. | Peut exister à plusieurs étapes et être historisée. |
| ReservationTemporaire | Engagement temporaire distinct de la candidature et du contrat. | Accord explicite des deux parties, durée et éventuelle prolongation selon DEC-029. |
| ConfirmationReservation | Accord, prolongation ou annulation de la réservation. | Peut devenir un événement historisé plutôt qu'une entité autonome. |

### 3.5 Contrats et justificatifs

| Concept candidat | Responsabilité métier | Distinction importante |
|---|---|---|
| DossierContractuel | Dossier ouvert par ZEYNA après transfert d'une demande individuelle ou d'un groupe dont les conditions de préparation sont réunies. | Distinct de la demande de location, de la réservation temporaire et du contrat conclu. Il conserve une seule origine et le logement concerné. |
| PartieContractante | Personne physique ou morale désignée dans le contrat. | À distinguer du compte et du profil opérationnel ; l'identité portée au contrat est conservée comme instantané propre au dossier. |
| ParticipantDossierContractuel (association candidate) | Rattache une partie contractante au dossier dans un rôle précis. | Permet d'identifier le bailleur et chaque étudiant locataire, leur demande d'origine et leur qualité de signataire requis. Les profils sources peuvent rester polymorphes jusqu'à la finalisation de l'identité. |
| VersionConditionsContrat | Photographie immuable des conditions finales soumises aux parties avant la génération du projet. | Chaque version est distincte ; une modification des conditions exige une nouvelle version et de nouvelles confirmations. Le contenu exact n'impose pas la ventilation financière des colocataires. |
| ConfirmationConditionsContrat | Trace l'accord ou le désaccord explicite d'une partie sur une version précise des conditions. | Chaque partie confirme individuellement ; le silence n'est ni accord ni refus et aucune confirmation ne vaut pour une version ultérieure. |
| ModeleContrat | Modèle centralisé du bail. | N'est pas le contrat conclu avec les parties. Les variantes sont conditionnées à une justification fonctionnelle et juridique. |
| VersionModeleContrat | Version immuable, identifiée et juridiquement validée du modèle. | Conserve le contenu source, l'empreinte et l'autorité/date de validation. Une version non validée ne sert pas à générer un projet (DEC-031). |
| VersionProjetContrat | Version de travail préparée, transmise et corrigée avant signature. | Chaque version conserve la version exacte du modèle source ; les anciennes versions ne sont jamais écrasées et chaque correction crée une nouvelle version. |
| RetourExamenProjetContrat | Observation, demande de précision ou demande de correction formulée par une partie sur une version précise du projet. | Le retour est lié au dossier, à la version examinée et à son auteur ; il ne réécrit pas le document examiné. |
| ContratBail | Document contractuel conclu entre les parties. | À distinguer du modèle, des conditions confirmées et du projet ; il référence la version précise du projet effectivement signée. |
| SignataireContrat | Personne physique appelée à apposer une signature pour une partie contractante. | Permet de distinguer une personne morale de son représentant signataire ; chaque locataire appelé à signer dispose de son propre enregistrement. |
| Signature | Acte de signature et preuve associée à un signataire précis. | Une signature ne vaut que pour ce signataire et le contrat/version concernés. La méthode et sa valeur probante restent à valider juridiquement. |
| DossierDocumentaire | Regroupement fonctionnel des exigences et pièces associées à une démarche déterminée. | Ce concept ne crée pas une autorisation de réutiliser le même fichier pour une autre finalité. Pour le contrat, le regroupement est porté par les exigences et justificatifs rattachés au dossier contractuel. |
| ExigenceJustificatifContractuel | Demande documentaire ciblée créée dans un dossier contractuel. | Précise la cible, le type de pièce, la finalité, le caractère nécessaire ou conditionnel, le stade de collecte, l'applicabilité, les conséquences de l'absence et les catégories de destinataires autorisés (DEC-032). |
| JustificatifContractuel | Version d'un fichier ou document transmis pour répondre à une exigence précise. | Conserve le fichier source, ses métadonnées utiles, son statut de vérification et le lien vers la version antérieure lorsqu'il est remplacé. Les sept statuts de DEC-033 sont distincts de l'état du contenu stocké. |
| ControleJustificatifContractuel | Opération de contrôle effectuée sur une version documentaire précise. | Conserve le contrôleur, la date, le résultat, le motif et, si nécessaire, la source externe et le canal utilisé. Une décision de validation ou de non-validation doit être confirmée par un membre ZEYNA habilité ; les outils automatiques restent des aides (DEC-033). |
| ResultatCritereControleJustificatif | Résultat détaillé d'un critère examiné pendant un contrôle. | Permet de distinguer lisibilité, complétude, intégrité apparente, cohérence, validité/actualité, origine/authenticité et critères ciblés sans créer un résultat global automatique. |
| HistoriqueStatutJustificatif | Historique append-only des changements de statut d'une version documentaire. | Le statut courant, les transitions et leurs auteurs/motifs restent distincts ; le remplacement ne supprime pas l'ancienne version. |
| TraceAccesJustificatifContractuel | Journal d'une consultation, d'un téléchargement, d'une transmission, d'un export ou d'une purge. | Conserve acteur, date, finalité, résultat et destinataire/canal lorsque nécessaire, sans recopier le contenu du fichier. L'accès est restreint au besoin d'en connaître. |
| RegleConservationDocumentaire | Règle de conservation applicable à une catégorie de fichier ou de trace. | Distingue fichiers originaux, copies d'identité, résultats de contrôle et journaux d'accès ; sépare les durées proposées des durées validées et l'événement déclencheur de la fin de conservation. |

Les concepts documentaires ci-dessus sont rattachés au dossier contractuel et restent isolés des justificatifs d'annonce ou d'autres démarches. Les catégories de pièces, durées, canaux externes et règles d'habilitation qui ne sont pas encore validés demeurent ouverts dans OPEN-030 et OPEN-031. Aucun document conditionnel non applicable n'est traité comme manquant ; aucune collecte ne commence au dépôt initial d'une demande de location.

### 3.6 Locations, finances et exploitation

| Concept candidat | Responsabilité métier | Distinction importante |
|---|---|---|
| Location | Suivi opérationnel de l'occupation après conclusion du bail. | Une location concerne un seul logement et peut réunir un ou plusieurs étudiants locataires, notamment en colocation (DEC-039). À distinguer du dossier de candidature et du contrat signé. |
| ParticipantLocation (association candidate) | Rattache un profil étudiant à une Location en qualité de locataire. | Chaque colocataire conserve son identité et son compte propres ; l'association permet de tracer individuellement sa participation à la location. |
| EcheanceLoyer | Montant attendu pour une période de location. | Une échéance peut être réglée en plusieurs paiements. |
| Paiement | Opération financière déclarée, reçue ou constatée. | Le circuit dépend notamment de la présence d'une marge ZEYNA (DEC-003). |
| RecuPaiement | Preuve ou reçu lié à un paiement. | Le reçu ne doit pas être confondu avec le paiement. |
| AffectationPaiement (association candidate) | Ventilation d'un paiement vers une ou plusieurs échéances. | À étudier pour les paiements partiels ou groupés. |
| ReversementBailleur | Somme reversée au bailleur après encaissement par ZEYNA. | À distinguer du paiement initial de l'étudiant. |
| Caution | Dépôt de garantie géré par ZEYNA selon le circuit décidé. | Objet financier distinct du loyer. |
| MouvementCaution | Encaissement, détention, transfert, retenue ou restitution de la caution. | L'historique financier doit être traçable. |
| Reclamation | Ticket rattaché à une visite ou à une location. | L'objet d'origine doit être identifiable. |
| Notification | Notification adressée à une personne ou à un compte. | Distincte du message métier et du journal de transmission. |
| JournalAudit | Trace des opérations sensibles et des acteurs qui les déclenchent. | Peut relever d'un modèle technique transversal. |

## 4. Règles de séparation du modèle

1. **Compte ≠ partie contractante.** L'authentification appartient au compte ; les obligations du bail appartiennent aux parties désignées dans le contrat.
2. **Bailleur ≠ propriétaire par défaut.** Le profil bailleur peut être un mandataire ; le titulaire du droit et le pouvoir de représentation doivent être identifiables.
3. **Bâtiment ≠ logement ≠ annonce.** Le bâtiment est la construction physique ; le logement est l'unité locative autonome ; l'annonce est l'offre datée, modérable et versionnée qui porte sur un seul logement. Un bâtiment peut contenir plusieurs logements (DEC-037). Un logement peut avoir plusieurs annonces successives, mais une seule au maximum peut être publiée à la fois (DEC-036).
4. **Demande de visite ≠ demande de location.** L'une peut être anonyme/non connectée ; l'autre exige un compte étudiant authentifié.
5. **Demande de location ≠ réservation.** La candidature ne réserve pas le logement ; la réservation temporaire exige un accord explicite.
6. **Demande de location ≠ dossier contractuel.** L'acceptation et les confirmations requises déclenchent un autre processus.
7. **Projet de contrat ≠ contrat signé.** Le modèle, sa version, le projet, ses versions et le contrat conclu doivent rester identifiables.
8. **Contrat signé ≠ location opérationnelle automatiquement commencée.** La prise d'effet, la remise des clés et l'entrée dans les lieux doivent être suivies selon leurs événements propres.
9. **Échéance ≠ paiement ≠ reçu ≠ reversement.** Chaque concept porte un fait financier différent.
10. **Caution ≠ loyer.** La caution et ses mouvements sont suivis séparément du cycle des loyers.

## 5. Relations et cardinalités — propositions à valider

Les cardinalités ci-dessous sont des hypothèses de travail, non des décisions. Elles expriment le minimum et le maximum de liens envisagés ; toute exception métier peut conduire à les revoir.

| Relation proposée | Cardinalité de travail | Justification / point d'attention |
|---|---|---|
| Compte utilisateur — profil étudiant | Un compte possède 0..1 profil étudiant ; un profil étudiant appartient à 1 compte. | L'exclusivité avec le profil bailleur est imposée par DEC-001. |
| Compte utilisateur — profil bailleur | Un compte possède 0..1 profil bailleur ; un profil bailleur appartient à 1 compte. | L'exclusivité avec le profil étudiant est imposée par DEC-001. |
| Compte — demande d'activation bailleur | Un compte peut déposer 0..N demandes historiques ; une demande appartient à 1 compte. | Les règles de nouvelle demande après refus restent à préciser. |
| Profil bailleur — annonce | Un profil bailleur gère 0..N annonces ; chaque annonce a 1 profil bailleur responsable. | Un éventuel partage de gestion entre plusieurs comptes reste à examiner. |
| Ensemble immobilier — bâtiment | Un ensemble immobilier regroupe 2..N bâtiments ; un bâtiment appartient à 0..1 ensemble immobilier. | Relation décidée par DEC-038. Un bâtiment autonome peut ne relever d'aucun ensemble. |
| Bâtiment — logement | Un bâtiment regroupe 1..N logements enregistrés ; chaque logement appartient à exactement 1 bâtiment. | Relation décidée par DEC-037. Un bâtiment indépendant loué en entier peut être représenté par un seul logement. |
| Logement — annonce | Un logement peut avoir 0..N annonces successives ; chaque annonce concerne 1 logement. | DEC-036 impose au plus une annonce à l'état « Publiée » par logement à un instant donné. Les brouillons, annonces en vérification ou à corriger ne sont pas interdits par cette règle. Une correction reste une nouvelle version sous le même identifiant (DEC-016) ; une nouvelle offre distincte utilise un nouvel identifiant (DEC-015). |
| Annonce — version annonce | Une annonce possède 1..N versions ; chaque version appartient à 1 annonce. | Les versions sont historisées, sans écrasement. |
| Version annonce — photo annonce | Une version possède 0..N photos ; chaque photo est rattachée à 1 version. | Le minimum de trois photos conformes à la publication est déjà défini par DEC-013. |
| Quartier — bâtiment | Un quartier regroupe 0..N bâtiments ; un bâtiment est associé à 0..1 quartier référencé. | L'adresse ou la zone peut être plus précise que le quartier ; géographie à normaliser. |
| Logement — titulaire de droit | Relation 0..N de chaque côté via DroitSurLogement. | Permet plusieurs titulaires (indivision/copropriété) et plusieurs biens par titulaire ; la preuve requise avant publication doit être respectée. |
| Mandat — logement | Un mandat peut couvrir 1..N logements et un logement peut être couvert par 0..N mandats successifs via une association dédiée. | Les chevauchements, périodes de validité et pouvoirs concurrents doivent être contrôlés. |
| Annonce — demande de visite | Une annonce reçoit 0..N demandes ; une demande concerne 1 annonce ou offre identifiée. | Conserver une référence à l'offre consultée au moment du dépôt. |
| Compte étudiant — demande de visite | Un compte peut être lié à 0..N demandes ; une demande est liée à 0..1 compte étudiant. | La demande est initialement possible sans compte ; conserver l'adresse et les coordonnées déclarées au dépôt. |
| Demande de visite — proposition de créneau | Une demande possède 0..N propositions ; chaque proposition concerne 1 demande. | Les propositions et contre-propositions sont relayées par ZEYNA. |
| Demande de visite — rendez-vous | Une demande peut produire 0..N rendez-vous historisés ; un rendez-vous appartient à 1 demande. | Au plus un rendez-vous actif à la fois est proposé ; les reports ne doivent pas effacer l'historique. |
| Demande de visite — retour de visite | Une demande possède 0..1 retour courant ; un retour appartient à 1 demande. | Caractère facultatif, modification et historique du retour restent à arbitrer. |
| Demande de location — profil étudiant | Un étudiant dépose 0..N demandes ; chaque demande appartient à 1 étudiant. | Plusieurs candidatures simultanées autorisées selon DEC-025. |
| Annonce/logement — demande de location | Une offre reçoit 0..N demandes ; chaque demande cible 1 offre/logement identifié. | Plusieurs candidatures possibles tant que le logement est disponible ; conserver loyer et caution affichés à la soumission. |
| Demande de location — demande de visite | Une demande de location peut référencer 0..1 demande de visite d'origine ; une visite peut être liée à 0..N demandes de location. | Lien facultatif uniquement ; aucune visite préalable n'est requise. La cardinalité exacte reste à arbitrer. |
| Demande de location — historique de statut | Une demande possède 1..N événements de statut ; chaque événement appartient à 1 demande. | Historique append-only et réexamen tracé. |
| Demande de location — réservation temporaire | Une demande peut donner lieu à 0..N réservations successives ; chaque réservation est déclenchée dans le contexte d'une demande/location. | À préciser si la réservation est rattachée plutôt au logement, à la candidature ou aux deux. |
| GroupeCandidatureColocation — logement | Chaque groupe concerne exactement 1 Logement ; un logement peut être concerné par 0..N groupes. | Toutes les demandes rattachées au groupe concernent ce même logement (DEC-040). La coexistence de plusieurs groupes actifs concurrents pour un même logement reste à cadrer dans OPEN-031. |
| GroupeCandidatureColocation — participants | Un groupe comprend initialement 2..N ParticipantGroupeCandidature ; chaque participation appartient à exactement 1 groupe. | Seuls les membres actifs confirmés composent la composition courante ; un retrait/refus termine la participation active sans effacer l'historique. Si un seul membre reste, le groupe est dissous et sa demande peut suivre le parcours individuel après confirmation (DEC-040 et DEC-041). |
| ParticipantGroupeCandidature — demande individuelle | Chaque participation de groupe référence exactement 1 DemandeLocation ; une demande appartient à 0..1 groupe de colocation. | Cardinalité fixée par DEC-040. Une demande conserve son identité et son historique propres ; le refus/retrait met fin à la participation active sans supprimer la demande (DEC-041). |
| GroupeCandidatureColocation — propositions de composition | Un groupe peut donner lieu à 0..N PropositionCompositionGroupe ; chaque proposition appartient à exactement 1 groupe. | Chaque proposition conserve une photographie immuable d'une composition candidate. |
| PropositionCompositionGroupe — membres proposés | Une proposition contient 2..N MembrePropositionComposition ; chaque membre proposé appartient à exactement 1 proposition. | Chaque membre référence une demande individuelle ; la même demande peut figurer dans plusieurs propositions historiques successives. |
| MembrePropositionComposition — demande individuelle | Chaque membre proposé référence exactement 1 DemandeLocation ; une demande peut figurer dans 0..N propositions successives. | La composition proposée est historisée et n'écrase pas une proposition antérieure. |
| PropositionCompositionGroupe — reconfirmations | Une proposition peut donner lieu à 0..N événements ReconfirmationCompositionGroupe ; chaque événement concerne exactement 1 proposition. | Chaque événement est individualisé par un destinataire unique (étudiant concerné ou bailleur) ; les deux périodes de 48 heures et la relance sont historisées (DEC-042 et DEC-043). |
| ReconfirmationCompositionGroupe — destinataire | Chaque événement concerne exactement 1 destinataire ; un destinataire peut recevoir 0..N événements au fil des changements de composition. | La réponse est individuelle. Après le premier délai de 48 heures, ZEYNA relance le destinataire et lui accorde 48 heures supplémentaires. Le silence ne vaut ni accord ni refus (DEC-042 à DEC-044). |
| GroupeCandidatureColocation — arbitrages | Un groupe peut donner lieu à 0..N événements ArbitrageGroupeColocation ; chaque événement concerne exactement 1 groupe. | L'événement conserve l'issue (MaintienEnAttente, NouvelleCompositionProposée ou ClôtureGroupe), le motif, la date, le gestionnaire instructeur, le responsable habilité et les éléments examinés (DEC-044 à DEC-046). |
| ArbitrageGroupeColocation — consultations | Un arbitrage peut donner lieu à 0..N ConsultationArbitrage ; chaque consultation appartient à exactement 1 arbitrage. | Chaque tentative, canal, observation et réponse est historisé séparément (DEC-044). |
| ArbitrageGroupeColocation — notifications | Un arbitrage peut donner lieu à 0..N NotificationArbitrageGroupe ; chaque notification appartient à exactement 1 arbitrage. | Une notification concerne un destinataire et un canal ; elle peut aussi référencer une demande de réexamen lorsqu'elle en communique le résultat (DEC-047 et DEC-048). |
| ArbitrageGroupeColocation — demandes de réexamen | Un arbitrage peut donner lieu à 0..N DemandeReexamenArbitrageGroupe ; chaque demande de réexamen porte sur exactement 1 arbitrage. | La demande conserve l'identité d'un contestataire directement concerné, sa date de réception, ses motifs, les éléments examinés, l'accusé de réception, le responsable habilité et le résultat (DEC-048). |
| DemandeReexamenArbitrageGroupe — notification du résultat | Une demande de réexamen peut donner lieu à 0..N notifications de résultat ; chaque notification de résultat concerne exactement 1 réexamen. | Les notifications sont tracées par destinataire et canal conformément à DEC-047/048. |
| Demande individuelle — dossier contractuel | Une demande individuelle peut produire 0..1 dossier contractuel lorsqu'il s'agit d'une location sans colocation ; chaque dossier individuel découle d'une demande. | Pour une colocation, le dossier contractuel commun est créé à partir du GroupeCandidatureColocation et non en fusionnant les demandes individuelles (DEC-040). |
| GroupeCandidatureColocation — dossier contractuel | Un groupe actif et reconfirmé produit 0..1 DossierContractuel commun ; chaque dossier contractuel issu d'une colocation est rattaché à exactement 1 groupe. | Le dossier porte sur la composition finale confirmée et les demandes des membres retenus ; les refus/retraits antérieurs restent dans l'historique du groupe (DEC-041). |
| Dossier contractuel — versions du projet | Un dossier possède 0..N versions de projet ; chaque version appartient à 1 dossier. | Les corrections créent une nouvelle version. |
| Version projet — version du modèle | Une version de projet utilise exactement 1 version du modèle ; une version de modèle peut générer 0..N projets. | Référence précise obligatoire pour l'audit (DEC-031). |
| Dossier contractuel — contrat signé | Un dossier produit 0..1 contrat signé ; un contrat appartient à 1 dossier. | Les avenants, renouvellements et contrats successifs restent à définir. |
| Contrat signé — signatures | Un contrat comporte la signature du bailleur et celle d'au moins un locataire ; il peut comporter les signatures de plusieurs locataires co-signataires. Chaque signature se rapporte à 1 contrat et à 1 signataire identifié. | DEC-039 autorise plusieurs étudiants locataires à signer le même contrat. Les pouvoirs de représentation et le nombre éventuel de co-bailleurs restent à traiter séparément. |
| Dossier contractuel — exigences documentaires | Un dossier contractuel comporte 0..N exigences ; chaque exigence appartient à exactement 1 dossier. | Une exigence cible une partie, le logement, le dossier ou, de manière provisoire et polymorphe, un garant ou un représentant. Elle précise la finalité et le caractère nécessaire ou conditionnel. |
| Exigence documentaire — versions de justificatif | Une exigence reçoit 0..N versions de justificatif ; chaque version répond à exactement 1 exigence. | Le remplacement crée une nouvelle version et préserve la précédente ; les pièces conditionnelles non applicables ne sont pas des pièces manquantes. |
| Justificatif — contrôles et critères | Un justificatif possède 0..N contrôles ; chaque contrôle porte sur 1 version précise et comporte 0..N résultats de critères. | Les contrôles communs, ciblés et externes sont historisés. Les résultats assistés par logiciel ne remplacent jamais une décision humaine habilitée. |
| Justificatif — historique de statut | Un justificatif possède 1..N événements de statut ; chaque événement concerne 1 version précise. | Historique append-only des sept statuts de DEC-033 ; un remplacement ne supprime pas les statuts et contrôles antérieurs. |
| Justificatif — traces d'accès | Un justificatif peut être concerné par 0..N traces d'accès/opérations ; chaque trace porte sur 1 version. | Consultation, téléchargement, transmission, export et purge sont tracés avec acteur, date, finalité, résultat et destinataire/canal si applicable. |
| Règle de conservation — exigence documentaire | Une règle peut s'appliquer à 0..N exigences ; une exigence référence 0..1 règle validée. | La durée est différenciée selon le type de donnée, la finalité et l'événement déclencheur. Les durées proposées ne deviennent pas des règles actives sans validation juridique et conformité CDP (DEC-034). |
| Demande individuelle ou groupe de colocation — location | Une location sans colocation peut provenir d'une demande individuelle ; une location en colocation provient d'un GroupeCandidatureColocation. | Dans les deux cas, la Location concerne un seul Logement. Le groupe conserve les demandes individuelles sans les fusionner (DEC-040). |
| Logement — location | Un logement peut être concerné par 0..N locations successives ; chaque Location concerne exactement 1 logement. | Une même Location peut réunir plusieurs étudiants locataires en colocation (DEC-039) ; la gestion de deux locations actives simultanées sur une même unité reste à examiner si nécessaire. |
| Location — participants locataires | Une Location possède 1..N ParticipantLocation ; chaque ParticipantLocation est rattaché à exactement 1 Location. | Un participant représente un locataire individuel ; une location individuelle comporte un participant et une colocation plusieurs. |
| Profil étudiant — participation à une location | Un profil étudiant peut participer à 0..N locations au fil du temps ; chaque ParticipantLocation est lié à exactement 1 profil étudiant. | Relation portée par l'association ParticipantLocation pour conserver l'identité individuelle de chaque colocataire. |
| Location — contrats | Une location peut référencer 1..N contrats ou avenants ; chaque contrat se rapporte à 1 location. | Proposition à préciser selon la gestion des renouvellements et avenants. |
| Location — échéances de loyer | Une location produit 0..N échéances ; chaque échéance appartient à 1 location. | Le calendrier dépend du contrat et de la prise d'effet. |
| Échéance — paiement | Relation N..N via AffectationPaiement. | Permet paiement partiel d'une échéance ou paiement groupé de plusieurs échéances. |
| Paiement — reçu | Un paiement possède 0..N reçus/preuves ; chaque reçu concerne 1 paiement. | Distinguer reçu plateforme et preuve du prestataire. |
| Paiement — reversement | Un paiement encaissé par ZEYNA peut générer 0..N reversements ; chaque reversement identifie son bénéficiaire. | Aucun reversement par ZEYNA quand le loyer est payé directement au bailleur sans marge. |
| Location — caution | Une location possède 0..N cautions selon le régime et les parties ; chaque caution appartient à 1 location. | Nombre de locataires, co-bailleurs et versements fractionnés à préciser. |
| Caution — mouvements | Une caution possède 0..N mouvements ; chaque mouvement concerne 1 caution. | Encaissement, transfert, retenue et restitution sont des mouvements distincts. |
| Réclamation — visite ou location | Une réclamation est rattachée à 1 visite ou à 1 location ; chaque visite/location peut recevoir 0..N réclamations. | Le caractère exclusif de l'objet d'origine est à confirmer. |
| Notification — destinataire | Une notification vise 1 destinataire ; un compte/contact peut en recevoir 0..N. | Les demandes de visite sans compte exigent une destination de contact. |
| Journal d'audit — acteur/objet | Un événement peut être déclenché par 0..1 acteur humain ou système et porte sur 1 objet métier/technique. | Le lien polymorphe et les règles d'accès sont à définir techniquement. |

## 6. Points restant à arbitrer et volontairement reportés

Les relations ci-dessous restent explicitement hors du périmètre de base du MCD-001 v1.1 ; leur absence ne bloque pas la modélisation des relations déjà établies. Elles restent ouvertes dans OPEN-031 ou OPEN-032 :

1. La co-gestion éventuelle d'une annonce par plusieurs bailleurs ou mandataires.
2. La portée d'un mandat, le nombre de logements et de représentants concernés et les chevauchements de périodes.
3. Le nombre de visiteurs pouvant figurer dans une demande de visite.
4. La possibilité de plusieurs rendez-vous confirmés successifs et l'événement prouvant la visite réalisée.
5. Le lien exact entre demande de visite et demande de location.
6. Le nombre de dossiers contractuels susceptibles de découler d'une demande après interruption et reprise.
7. La représentation des renouvellements, avenants et contrats successifs.
8. L'autorisation des paiements partiels et groupés et leurs relations avec échéances, reçus et reversements.
9. Le rattachement des réclamations à une visite/location ou à un ticket général.
10. La répartition des obligations financières et les effets d'un départ ou remplacement de colocataire.

Les délais et modalités de contestation/réexamen des arbitrages sont désormais définis par DEC-047 et DEC-048. Le calendrier technique, les recours externes et les autres points financiers et contractuels restent ouverts dans OPEN-032.

## 7. État et prochaine étape

- **Décidé :** six domaines métier et inventaire initial des concepts candidats (DEC-035) ; annonces successives avec au plus une annonce publiée par logement à un instant donné (DEC-036) ; distinction Bâtiment–Logement (DEC-037), regroupement optionnel de plusieurs Bâtiments en EnsembleImmobilier (DEC-038), colocation avec plusieurs locataires signataires d'un même contrat (DEC-039), regroupement des demandes individuelles (DEC-040) et règles de refus/retrait, reconfirmation, arbitrage, notification et réexamen (DEC-041 à DEC-048).
- **MCD de travail :** MCD-001 v1.1, relations des demandes individuelles, groupes, arbitrages, réexamens, dossier contractuel et cycle documentaire des justificatifs.
- **MLD de travail :** MLD-001 v0.9 ; 49 tables logiques et 71 contraintes numérotées couvrant les annonces, demandes, colocation, arbitrage, contrat et justificatifs contractuels. Les types de pièces exhaustifs, durées définitives, formalités CDP, canaux externes et habilitations détaillées restent ouverts dans OPEN-030/031 ; les points financiers restent ouverts dans OPEN-032.
- **Reporté :** les associations non résolues restent dans OPEN-031 et OPEN-032 ; elles ne sont pas transformées en décisions implicites.
- **Prochaine étape :** compléter les domaines opérationnels restants, puis préparer le MPD PostgreSQL et les choix de stockage, d'accès, de purge et de journalisation sans figer les points métier encore ouverts.

## 8. Références internes

- Analyse fonctionnelle
- Journal des décisions
- Points à arbitrer
- [MCD initial de travail](./mcd-initial.md)
- [MLD initial](./mld-initial.md)
- Processus de demande de visite
- Processus de publication d'une annonce
- Processus de demande de location
- Processus de préparation et de signature du contrat
