# Points à arbitrer — MVP V1.0 de ZEYNA

**Référence :** OPEN-MVP-001  
**Périmètre :** PER-MVP-001 / DEC-054  
**Règle :** ce registre ne conserve que les questions qui peuvent influencer les écrans ou les parcours retenus dans Figma pour la V1.0. Les fonctions reportées ne font pas l'objet de spécifications détaillées dans ce dépôt.

## 1. Questions générales du MVP

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| OPEN-002 | Connexion ZEYNA | Quel écran et quel parcours de connexion sont prévus pour les membres ZEYNA, le prototype ne présentant pas clairement tous les états ? | Accès back-office |
| OPEN-003 | Motifs de modération | Quels libellés et motifs doivent être proposés pour une correction ou un refus d'annonce, en cohérence avec DEC-015 à DEC-017 ? | Bailleur, modération |
| OPEN-004 | Compte bailleur | Les effets principaux du refus et de la suspension sont décidés par DEC-050 à DEC-052. Restent les motifs normalisés, habilitations, notifications, conditions de réactivation et modalités de réexamen encore ouvertes. | Espace bailleur, back-office |
| OPEN-058 | Continuité d'identité des candidatures bailleur sans compte | Définir comment rattacher de manière fiable les candidatures successives d'une même personne lorsqu'elle n'a pas de compte, conformément à DEC-051, sans rapprochement automatique de PERSONNE à partir de coordonnées partagées ou modifiées. Définir également la preuve de qualité du candidat sans compte pour demander le réexamen de son refus. | POST /candidatures-bailleurs et POST /{demandeId}/reexamen |
| OPEN-059 | Activation initiale après acceptation pour un candidat sans compte | Définir comment un candidat sans compte prouve qu'il contrôle le dossier accepté, choisit son identifiant de connexion (DEC-066), crée ses accès et active son compte sans créer de deuxième compte pour une PERSONNE déjà connue. Ne pas utiliser la seule référence de candidature comme secret d'accès. | POST /candidatures-bailleurs/activation |
| OPEN-060 | Champs et validations du formulaire PRO-01 | Confirmer les champs réellement obligatoires, les bornes de nombre de logements et les contraintes de longueur du quartier et du message. Le contrat reprend les champs listés dans SPEC-PRO-001 ; e-mail et message restent facultatifs. | POST /candidatures-bailleurs |
| OPEN-008 | Coordonnées ZEYNA | Quels téléphone, adresse e-mail et horaires officiels afficher dans les pages publiques et les notifications ? | Site public |
| OPEN-009 | Responsive back-office | Quelles actions du back-office doivent être pleinement opérables sur tablette et mobile selon les écrans Figma disponibles ? | Responsive |
| OPEN-010 | Habilitations internes | Résolu par DEC-056/057 : un seul type de rôle ADMINISTRATEUR, attribuable à plusieurs membres avec un compte personnel chacun ; mêmes permissions internes pour tous les titulaires actifs du rôle. Les obligations de double validation restent couvertes par OPEN-045. | Sécurité, back-office |
| OPEN-012 | Formulaire de demande de visite | Quel comportement appliquer si le champ de nom ou une autre donnée requise est vide dans la fiche logement ? | Formulaire public |
| OPEN-013 | Médiation ZEYNA | Quels canaux manuels sont utilisés par ZEYNA pour recevoir et relayer les réponses (e-mail, téléphone ou autre canal réellement disponible), et quelles coordonnées sont visibles ? | Organisation des visites |
| OPEN-015 | Rattachement e-mail | Quelles procédures appliquer à une adresse inaccessible ou modifiée et à plusieurs demandes associées à une même adresse ? Les délais, tentatives et limites d'émission suivent DEC-005 à DEC-008 ; les dispositions CAPTCHA des décisions DEC-008 à DEC-010 sont remplacées pour la V1.0 par DEC-077. | Inscription, sécurité |
| OPEN-016 | Droit à proposer un logement | DEC-011 définit déjà les trois situations et les familles de pièces à examiner : propriétaire (identité + preuve officielle de propriété), titulaire d'un autre droit (identité + preuve que ce droit autorise la mise en location), représentant (identité du représentant + preuve du droit du mandant + mandat écrit vérifiable). Restent à fixer les pièces exactes recevables, les contrôles auprès des émetteurs, la validité/actualité et la conservation légale. L'application V1.0 conserve la trace du contrôle sans stocker les copies sensibles. | Validation bailleur et conformité documentaire |
| OPEN-017 | Délais de modération | Comment appliquer concrètement les objectifs de prise en charge et de décision de DEC-012 (calendrier des jours ouvrables et suivi manuel) ? | Traitement des annonces |
| OPEN-018 | Photos d'annonce | Quels profils techniques définitifs de redimensionnement et de compression utiliser pour les variantes d'affichage prévues par DEC-013 ? | Dépôt et catalogue |
| OPEN-019 | Contrôle du prix et assiette de la caution | Quelles sources et quels critères simples permettent d'appliquer DEC-014 lorsque les références sont limitées ? Confirmer aussi l'assiette de contrôle de la caution (loyer bailleur ou loyer affiché incluant la marge), le régime applicable selon le bail et le traitement des cas au-delà de 500 000 FCFA. | Publication d'annonce, contrôle juridique de la caution |
| OPEN-020 | Conservation et accès | Quelles durées et quels accès appliquer aux photos, versions d'annonces, décisions et journaux minimaux du MVP ? | Données, confidentialité |
| OPEN-021 | Modification d'une annonce publiée | Quels champs publics déclenchent une nouvelle vérification et quels états présenter dans l'interface lors d'une modification ? Les principes sont fixés par DEC-016. | Bailleur, catalogue |

## 2. Questions restantes sur les visites

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| VIS-OPEN-02 | Préférences et ordre des créneaux | **Résolu par DEC-069 :** ZEYNA prépare trois créneaux initiaux et les transmet au bailleur ; le bailleur en accepte un ou propose d'autres disponibilités ; ZEYNA transmet les créneaux acceptés à l'étudiant, qui en confirme un. Toute demande d'autre moment passe par ZEYNA et relance la coordination. La confirmation exige l'accord du bailleur et celui de l'étudiant sur le même créneau. | Règle métier résolue ; alignement ADM-06, BAI-03 et LOC-02 à réaliser par le responsable frontend sur Desktop, Tablette et Mobile |
| VIS-OPEN-03 | Motifs de refus et retrait d'annonce | **Résolu par DEC-070 :** motif obligatoire parmi « Logement plus disponible », « Aucun créneau ne convient » ou « Autre raison » ; commentaire facultatif. La demande de retrait est seulement transmise à ZEYNA. Celle-ci vérifie la disponibilité et les éventuels risques, puis décide du retrait selon DEC-016. Si le logement reste disponible et qu'aucun risque de retrait n'est établi, le refus de visite ne retire pas l'annonce. ZEYNA décide aussi de la clôture de la demande (`DECLINED`) et de l'information communiquée à l'étudiant. | Règle métier résolue ; les contenus et déclencheurs de notification restent dans OPEN-040 |
| VIS-OPEN-06 | Annulation | **Résolu par DEC-071 :** l'étudiant peut annuler depuis LOC-02 avant confirmation d'un créneau ; après confirmation, il informe ZEYNA, qui coordonne avec le bailleur et peut clôturer la demande après examen. Le bailleur informe ZEYNA s'il ne peut plus honorer le créneau, sans annuler directement la demande. Après visite effectuée, aucune annulation rétroactive n'est possible. L'historique est conservé dans les structures existantes. **Écart Figma à transmettre au responsable frontend :** dans l'état LOC-02 « Annulée », corriger le statut et supprimer l'action « Confirmer ce créneau » dans les trois variantes. | Règle métier résolue ; correction d'interface à réaliser par le responsable frontend ; notifications détaillées dans OPEN-040 |
| VIS-OPEN-09 | Demandes multiples et visiteurs | **Résolu par DEC-072 :** une PERSONNE ne peut avoir qu'une seule demande active par VERSION_ANNONCE publiée ; une nouvelle tentative ne crée pas de dossier supplémentaire ; l'accès au dossier existant exige le rattachement sécurisé par e-mail lorsque celui-ci n'est pas déjà lié au compte. Après annulation, refus ou clôture, une nouvelle demande est possible si la version est toujours publiée et disponible. Une demande représente un demandeur principal unique ; les accompagnants ne sont pas gérés ni enregistrés en V1.0. La contrainte porte sur le même identifiant PERSONNE ; aucun rapprochement de fiches distinctes n'est ajouté (MCD-OPEN-01). | Règle métier et contrainte d'unicité conditionnelle résolues ; aucun nouvel attribut ni écran requis |


**Point résolu :** VIS-OPEN-10 est couvert par DEC-057 : les comptes disposant d'une affectation ADMINISTRATEUR active peuvent accéder au traitement des demandes de visite ; chaque action de traitement ou de note interne doit conserver l'identité du compte auteur. Aucun rôle métier de visite distinct n'est introduit en V1.0.

**Suivi opérationnel V1.0 :** les demandes de visite sont suivies manuellement par ZEYNA. Aucun délai automatique, relance automatique ou escalade avancée n'est requis par défaut. Le silence d'un bailleur ne vaut ni refus ni confirmation.

## 3. Décisions déjà appliquées

- DEC-001 et DEC-002 — profils et intermédiation.
- DEC-004 à DEC-010 — demande sans compte et rattachement sécurisé.
- DEC-011 à DEC-017 — contrôle et publication des annonces.
- DEC-018 — séparation entre la demande de visite et la demande de location ; les deux sont incluses dans la V1.0 mais restent des processus distincts.
- DEC-036 à DEC-038 — unicité de publication et structure de l'offre immobilière.
- DEC-049 à DEC-053 — périmètre MVP, compte bailleur et refus d'une demande de visite ; DEC-057 — rôle Administrateur unique attribuable à plusieurs membres.

## 4. Questions de cohérence Figma–modèle de données

Ces points concernent les champs visibles ou les actions des écrans V1.0. Ils doivent être résolus avant de figer le MCD et le MLD ; ils ne justifient pas l'ajout de fonctions hors MVP.

| Référence | Écrans | Question à résoudre | Impact | État |
|---|---|---|---|---|
| DATA-OPEN-01 | PUB-03 | **Règle métier résolue par DEC-005 :** l'adresse e-mail est obligatoire dès le dépôt d'une demande de visite et doit être conservée dans DEMANDE_VISITE. **Écart Figma à transmettre au responsable frontend :** PUB-03 ne présente actuellement pas le champ e-mail ; les variantes Desktop, Tablette et Mobile doivent être alignées sur DEC-005. | Demande visite et rattachement sécurisé | Règle et modèle résolus ; adaptation de PUB-03 à réaliser exclusivement par le responsable frontend |
| DATA-OPEN-02 | AUTH-01 / AUTH-02 / PRO-02 | **Résolu par DEC-066 :** chaque utilisateur choisit son identifiant lors de la création/activation du compte ; il est obligatoire, unique parmi tous les comptes et indépendant de l'e-mail et du téléphone. AUTH-02 doit être aligné car le formulaire d'inscription étudiant ne présente pas encore ce champ. | COMPTE, inscription, activation et connexion | Règle métier résolue ; alignement de la maquette AUTH-02 à transmettre au responsable frontend |
| DATA-OPEN-03 | PUB-03 / BAI-04 étape 2 | **Résolu par DEC-067 :** `charges` est une description textuelle facultative des charges comprises ; `duree_minimale` est un nombre entier de mois facultatif. Les deux attributs sont conservés dans VERSION_ANNONCE et affichés dans PUB-03. **Écart Figma à transmettre au responsable frontend :** ajouter les deux champs à l'étape 2 de BAI-04 dans les variantes Desktop, Tablette et Mobile. | Version d'annonce, formulaire de dépôt | Règle et modèle résolus ; adaptation de BAI-04 à réaliser exclusivement par le responsable frontend |
| DATA-OPEN-04 | BAI-04 — étapes 1 et 2 | **Résolu par DEC-068 :** à l'étape 2, le déposant sélectionne un BATIMENT existant ou en crée un avec les champs existants « Quartier » et « Adresse précise » ; le rattachement à un ENSEMBLE_IMMOBILIER est facultatif. À l'étape 1, le champ obligatoire « Repère de l'unité » alimente `LOGEMENT.identifiant_local`, unique dans son bâtiment. **Écart Figma à transmettre au responsable frontend :** aligner les variantes Desktop, Tablette et Mobile de BAI-04 aux étapes 1 et 2. | Ensemble immobilier, bâtiment, logement, annonce | Règle et modèle résolus ; adaptation de BAI-04 à réaliser exclusivement par le responsable frontend |
| DATA-OPEN-05 | BAI-03 / LOC-02 / ADM-06 | **Résolu par DEC-069 :** le cycle de proposition, d'acceptation par le bailleur, de relais par ZEYNA et de confirmation par l'étudiant est fixé. Les champs existants de CRENEAU_VISITE suffisent ; aucune table ni aucun attribut supplémentaire n'est requis. Les variantes Desktop, Tablette et Mobile d'ADM-06, BAI-03 et LOC-02 doivent être alignées par le responsable frontend. | CRENEAU_VISITE, DEMANDE_VISITE | Règle métier et modèle résolus ; adaptation des écrans à réaliser par le responsable frontend |
| DATA-OPEN-06 | PRO-01 / ADM-04 | DEC-051 autorise plusieurs demandes successives après un refus. Comment reconnaître qu'elles concernent le même candidat et conserver leur historique, alors qu'aucun compte bailleur n'est nécessaire avant acceptation ? | Identité du candidat, demandes successives, historique | À résoudre avant MLD |
| DATA-OPEN-07 | PRO-01 / DEC-011 / DEC-061 / DEC-062 | **Résolu pour la V1.0 :** PRO-01 conserve trois qualités déclarées ; avant publication, ZEYNA contrôle manuellement chaque logement/version et identifie séparément le proposant et le titulaire si nécessaire. Un seul champ qualite_examinee décrit la qualité contrôlée. Aucun sous-système de gestion de mandat n'est ajouté. | DEMANDE_BAILLEUR, CONTROLE_DROIT_PROPOSITION, JUSTIFICATIF_DROIT_PROPOSITION, PRO-01 | Règle et structure minimale fixées ; détails juridiques de contrôle suivis dans OPEN-016 / OPEN-045 |
| DATA-OPEN-08 | AUTH-01 / LOC-03 / PRO-01 / DEC-058 | Où l'étudiant déclenche-t-il sa demande de passage au profil bailleur et comment le compte existant est-il associé à PRO-01 ? Définir l'entrée, les confirmations et les états visibles sans créer de deuxième compte. | Compte, profil historique, demande bailleur, interface | Parcours d'entrée à concevoir avant implémentation |

## 5. Règle de gestion

Un point ne bloque que le parcours du MVP auquel il s'applique. Si la maquette ne prévoit pas un écran ou une action et que cette fonction n'est pas nécessaire au parcours, elle n'est pas ajoutée pour combler le vide. Les décisions validées sont conservées dans le journal des décisions ; les éléments non nécessaires au MVP sont retirés du registre actif.


## 6. Questions ajoutées après revue exhaustive de Figma — DEC-054

Ces sujets appartiennent au MVP puisqu'ils permettent de rendre opérationnels les écrans de location, de contrat, de paiement, de caution, de réclamation et d'avis post-visite. Ils restent ouverts parce que la maquette n'en décrit pas tous les champs, règles ou enchaînements.

| Référence | Sujet | Question à résoudre | Écrans / processus concernés | Impact |
|---|---|---|---|---|
| OPEN-022 | Création d'une demande de location | DEC-018 exige une démarche explicite, mais aucune page de dépôt étudiant n'est visible dans LOC-00 à LOC-03 sur Desktop, Tablette ou Mobile. ADM-09 montre seulement le traitement interne. Définir le point d'entrée, le formulaire, les champs, la référence, l'accusé de réception et le caractère obligatoire d'un compte ; ne pas inventer ces champs avant arbitrage. | DEC-018, LOC-00 à LOC-03, ADM-09 | Parcours d'entrée absent ; bloque le contrat fonctionnel étudiant |
| OPEN-023 | Dossier de candidature locative | Aucun écran Figma ne spécifie de pièces justificatives ni de champs détaillés du dossier. Décider si des pièces sont vraiment nécessaires, lesquelles, à quelle étape, qui les vérifie, ce que le bailleur peut consulter et la durée de conservation. Garder PIECE_DEMANDE_LOCATION provisoire tant que cette décision et OPEN-045 ne sont pas validés. | ADM-09, données du candidat | Données personnelles et décision |
| OPEN-024 | Plusieurs demandes pour un même logement | ADM-09 affiche deux demandes sur un même logement. La fenêtre de validation montre la déclinaison d'une autre demande (étudiante prévenue) et le retrait du logement de la recherche lorsque l'une est validée. Confirmer si ces conséquences s'appliquent à toutes les demandes encore en attente, comment ZEYNA choisit le dossier retenu (aucun critère de priorité n'est montré), et comment rouvrir l'offre si la validation échoue ou est annulée. | ADM-09 | Concurrence, disponibilité et retour arrière |
| OPEN-025 | Décisions sur la demande de location | ADM-09 montre une confirmation de validation par ZEYNA, mais pas les formulaires de refus, de demande de complément, de recours ni les critères de choix. Définir les états et transitions, les motifs internes et communicables, le rôle exact du bailleur, les délais, les droits de recours et la répartition entre DEMANDE_LOCATION et LOCATION. Tous les échanges bailleur–étudiant doivent être relayés par ZEYNA. | ADM-09, DEMANDE_LOCATION, DECISION_DEMANDE_LOCATION | Cycle de vie, responsabilités et intermédiation |
| OPEN-026 | Contrat généré par la plateforme | ADM-12 (Desktop, Tablette et Mobile) montre un seul panneau « Contrat généré par la plateforme », une date de génération, un statut « Signé par les deux parties » et le téléchargement du PDF. Le modèle, les clauses, les champs obligatoires, les parties, la langue, les annexes, les conditions de génération, la révision, les renouvellements et les avenants ne sont pas visibles. Définir ces éléments avant de figer le contrat logique et ses versions. | ADM-12 | Document contractuel, version et conservation |
| OPEN-027 | Signature du contrat | ADM-12 affiche le résultat « Signé par les deux parties », sans montrer le parcours ni la méthode de signature. Définir comment chaque partie signe, l'identification du signataire, l'horodatage, la preuve, la conservation, la gestion d'un refus ou d'une signature incomplète et la portée juridique. Ne pas déduire une signature électronique de la seule présence d'un PDF téléchargeable. | ADM-12 | Validité juridique, preuve et intégrité |
| OPEN-028 | Calendrier de location | ADM-12 affiche une période de location (exemple : du 1 septembre au 30 juin) et une liste d'échéances mensuelles illustratives (1 septembre, 1 octobre, etc.), avec montant et statut. Il ne définit pas la périodicité obligatoire, le jour d'échéance général, la convention entre début contractuel et entrée effective, le prorata, le premier/dernier loyer, les renouvellements, ni la clôture anticipée. Définir aussi la génération, la modification et l'arrêt de l'échéancier. | ADM-09, ADM-12 | Dates contractuelles, échéancier et états |
| OPEN-029 | Encaissement des loyers | ADM-12 montre le mode de paiement, la date de réception et des statuts de suivi ; les écrans ne précisent pas les preuves requises pour le mobile money et les espèces, les personnes habilitées à saisir, les corrections/annulations, les doublons ni les paiements partiels. Définir ces contrôles et le rapprochement avec les mouvements financiers. | ADM-12, ADM-14 | Fiabilité financière et audit |
| OPEN-030 | Reversement au bailleur | ADM-12 distingue le montant reversé, la date du reversement et les statuts « Reçu » / « Reversé » dans le suivi. Préciser l'opérateur responsable, la preuve, les délais, les reversements partiels/échoués, les reprises et la clôture du mouvement. | ADM-12, ADM-14 | Traçabilité des fonds |
| OPEN-031 | Loyers à marge nulle | La règle métier prévoit un paiement direct au bailleur lorsque la marge de loyer est nulle ; ADM-12 affiche un texte indiquant que ces loyers ne passent pas par ZEYNA et n'apparaissent pas parmi ses encaissements. Définir comment déclarer et vérifier ce paiement, quelles informations la plateforme conserve et comment l'échéance passe à l'état réglé sans créer un encaissement ZEYNA. | ADM-12, ADM-14 | Séparation des flux et suivi locatif |
| OPEN-032 | Encaissement, transfert et mouvements de caution | ADM-12 et ADM-14 montrent les mouvements de caution et les états « À encaisser », « Cautions détenues », « À restituer » et « Terminés ». ADM-14 présente un formulaire Desktop avec type, montant, date, mode et référence de transaction mobile money. ADM-13 précise qu'à la sortie le bailleur remet à ZEYNA le montant net après retenue validée. Définir les pièces de preuve requises pour chaque type, les statuts, les dates prévues/effectives, les habilitations, les corrections et les rapprochements. La caution passe toujours par ZEYNA. | ADM-12, ADM-13, ADM-14 | Fonds détenus, traçabilité et contrôle |
| OPEN-033 | Retenues sur caution | ADM-13 montre une proposition du bailleur comportant un montant, un motif et des justificatifs (exemple : deux photos). ZEYNA peut valider, modifier le montant ou refuser la retenue ; après validation, l'étudiant et le bailleur sont informés par WhatsApp et e-mail. Définir les motifs recevables, la qualité/fiabilité des preuves, les règles d'évaluation et de modification, les délais de contestation, la façon dont l'étudiant peut répondre, le lien éventuel avec une réclamation et les règles de conservation. Le lien « Ouvrir une réclamation » ne définit pas à lui seul le parcours de contestation. | ADM-13 | Droits des parties, montant restitué et conformité |
| OPEN-034 | Sortie et restitution de la caution | ADM-13 montre une sortie déjà constatée, puis la décision sur les retenues, la remise par le bailleur à ZEYNA du montant net (exemple 22 000 FCFA) et enfin la restitution à l'étudiant. Les actions de remise et de restitution restent désactivées avant la validation de la retenue puis la réception de la remise. Définir qui constate la sortie, la date probante, les étapes matérielles (préavis, état des lieux, clés) absentes de l'écran, les preuves de remise/restitution, les délais, les écarts et les litiges. Le montant restituable exclut la marge ZEYNA et tient compte uniquement des retenues validées. | ADM-13, ADM-14 | Clôture locative et financière |
| OPEN-035 | Cycle des réclamations et incidents | ADM-10 expose les statuts « Ouverte », « En cours » et « Résolue ». ADM-11 présente les jalons réception, prise en charge, échanges, décision et clôture, avec les actions « Prendre en charge », « Contacter le bailleur » et « Clôturer sans suite ». Définir les types exhaustifs, les transitions et conditions d'accès à chaque action, les responsables/délais, les décisions et motifs, la clôture avec ou sans suite, la résolution, la réouverture et les notifications. Aucun formulaire de décision ou de réouverture complet n'est visible. | ADM-10, ADM-11 | Cycle de traitement et responsabilités |
| OPEN-036 | Canaux d'entrée et saisie d'une réclamation | ADM-10 est une saisie manuelle par ZEYNA d'un signalement reçu par WhatsApp, téléphone ou formulaire ; ce n'est pas un formulaire public étudiant/bailleur. La fenêtre impose Type, Personne concernée et Description, et propose un contexte facultatif unique (visite, location ou annonce) ainsi qu'un canal d'entrée. Définir les modalités réelles de réception, le rattachement/création d'une fiche personne absente, les valeurs du catalogue de types et la valeur par défaut du canal. | ADM-10 | Saisie, identité et provenance du signalement |
| OPEN-037 | Pièces et preuves d'une réclamation | Aucun champ de téléversement de pièce n'a été identifié dans la fenêtre de création ADM-10 ni dans le traitement ADM-11. Les signalements peuvent toutefois provenir de canaux externes ; décider si les pièces reçues hors application sont importées/référencées, quels formats et limites accepter, qui peut les consulter, combien de temps les conserver et comment les purger. Garder PIECE_RECLAMATION conditionnelle tant que ce point n'est pas arbitré. | ADM-10, ADM-11 | Protection, preuve et stockage |
| OPEN-038 | Avis post-visite | **Résolu par DEC-073 :** l'étudiant auteur peut consulter son avis envoyé ; les comptes ADMINISTRATEUR actifs peuvent consulter l'intégralité du retour pour le traitement interne ; le bailleur n'y a pas d'accès direct et aucun avis n'est public. L'avis envoyé est définitif et non modifiable. Sa durée de conservation reste soumise à OPEN-020. | LOC-02 | Visibilité et confidentialité fixées ; durée de conservation dans OPEN-020 |
| OPEN-039 | Confirmation de visite effectuée | **Résolu par DEC-073 :** l'étudiant ou le bailleur informe ZEYNA par les échanges médiatisés ; un compte ADMINISTRATEUR actif vérifie l'information et enregistre explicitement la visite effectuée dans ADM-06. L'auteur, la date et le changement d'état sont tracés dans EVENEMENT_METIER. Le passage du temps ne déclenche aucune confirmation automatique ; en cas d'information insuffisante ou contradictoire, l'avis reste inaccessible. Aucune pièce ou entité de preuve n'est ajoutée. | LOC-02, ADM-06 | Règle de confirmation fixée ; action d'interface à réaliser par le responsable frontend |
| OPEN-040 | Modèles et gouvernance des notifications | **Résolu par DEC-074 :** les neuf modèles actifs et leurs destinataires/déclencheurs sont fixés ; « Visite effectuée » reste désactivé. WhatsApp et e-mail sont les seuls canaux actifs, SMS reste inactif. Les quatre variables autorisées et leurs sources existantes sont définies. Tous les comptes ADMINISTRATEUR actifs peuvent éditer/désactiver les modèles ; chaque sauvegarde crée une version immuable. Un test cible uniquement l'administrateur déclencheur et n'entre pas dans le journal métier. | ADM-07 | Gouvernance et ciblage fixés ; choix du fournisseur et conservation selon OPEN-020 |
| OPEN-041 | Résultat, reprises et conservation des notifications | **Résolu par DEC-075 :** statuts normalisés par canal EN_ATTENTE, EN_COURS, REMIS, LU (uniquement sur accusé explicite) et ECHEC ; état global agrégé, dont PARTIEL si un canal réussit et l'autre échoue. Aucune reprise automatique ; reprise manuelle après échec définitif, vérification fournisseur si résultat incertain. Idempotence par événement/modèle/personne ; tentatives uniques par notification/canal/numéro. Export limité aux données utiles, sans contacts complets, contenu intégral, notes internes ni secrets. Conservation selon OPEN-020. | ADM-07 | Fiabilité et audit fixés ; fournisseurs et durées non sélectionnés ici |
| OPEN-042 | Accès aux outils financiers et locatifs | Résolu par DEC-056/057 : accès réservé aux comptes ayant une affectation ADMINISTRATEUR active. Le rôle unique peut être attribué à plusieurs membres ; aucun profil opérationnel actif n'est cumulable. Les contrôles légaux/comptables restent dans OPEN-045. | ADM-00 à ADM-14 | Accès interne unique en type de rôle ; plusieurs titulaires individuels |
| OPEN-043 | Couverture responsive et destinations non spécifiées | ADM-00 (tableau de bord) est présent sur Desktop, Tablette et Mobile ; ADM-08 présente le menu Tablette/Mobile, tandis que Desktop utilise un menu latéral. Les listes ADM-10 et ADM-14 ainsi que le traitement ADM-11 sont présents sur les trois formats ; la fenêtre « Nouvelle réclamation » d'ADM-10 et le formulaire « Enregistrer un paiement » d'ADM-14 ne sont visibles que sur Desktop ; ADM-13 est seulement Desktop. ADM-07 et ADM-09 n'ont pas de variantes Tablette/Mobile identifiées. Définir les adaptations manquantes ou confirmer le périmètre d'usage sur grand écran. | ADM-07, ADM-00, ADM-08, ADM-09, ADM-10, ADM-13, ADM-14 | Couverture responsive |
| OPEN-044 | Liens du prototype manquants | Créer et valider les enchaînements ADM-09 (locations) et ADM-10/ADM-11 (réclamations), et les relier aux étapes d'entrée et de clôture correspondantes. | ADM-09 à ADM-11 | Continuité du parcours |
| OPEN-045 | Contrôles juridiques et comptables | Valider le cadre des contrats, signatures, encaissements, reversements, cautions, retenues, remboursements, obligations comptables/fiscales et protection des données avant mise en production. | ADM-09 à ADM-14 | Condition de production |
| OPEN-046 | Parcours de changement de profil étudiant vers bailleur | Définir le point d'entrée depuis l'espace étudiant, les champs et confirmations, le suivi du dossier et les états visibles ; le changement ne doit intervenir qu'après acceptation et sur le même compte (DEC-058). | LOC-03, PRO-01, AUTH-01 | Interface et continuité du parcours |
| OPEN-047 | Calcul et priorisation du tableau de bord | ADM-00 présente cinq files, des compteurs, des sous-indicateurs, une liste « Priorités du jour », des visites planifiées et des points d'attention. Les exemples ne définissent pas la formule des nombres, les états inclus, la date de référence, les seuils de vieillissement, l'ordre de priorité, les règles de relance, le rafraîchissement, ni la prise en charge/acquittement d'une alerte. La variante « Rien à traiter » montre que le volume total d'une file (ex. 3 demandes de visite) n'est pas nécessairement le nombre d'actions en attente (0 à traiter, 0 à relancer). Définir les règles avant de figer des indicateurs ou un éventuel objet de tâche/alerte persistant. | ADM-00 | Indicateurs, priorités et alertes |
| OPEN-048 | Destinations du menu sans écran Figma identifié | ADM-08 liste « Suivi financier », « Utilisateurs et rôles », « Journal d'audit » et « Paramètres », mais aucun écran fonctionnel correspondant n'a été identifié dans l'inventaire consulté. Confirmer si ces liens sont des raccourcis vers des écrans déjà existants, des écrans omis du fichier Figma, ou des éléments reportés. Ne pas concevoir leurs formulaires, entités ou permissions à partir du seul libellé. | ADM-08 | Cohérence navigation / écrans MVP |

### 6.1 Points confirmés par les écrans Figma

Les constats suivants ne sont pas des questions ouvertes :

- L'avis post-visite comporte un choix binaire d'intérêt (« Oui, ça m'intéresse » / « Non, pas pour moi ») et un commentaire facultatif.
- ADM-06 comprend une zone « Note interne » réservée à l'équipe ZEYNA ; cette donnée doit rester distincte des messages relayés aux parties.
- ADM-09 comporte les états « À valider », « En attente de paiement », « Prête à démarrer », « En cours », « Terminée » et « Annulée » dans les exemples de liste.
- ADM-09 prévoit une validation de demande et une confirmation distincte de l'entrée dans les lieux.
- ADM-12 expose les parties, les montants bailleur/marge/prix affiché, les échéances, les paiements, le contrat et l'historique.
- ADM-13 prévoit la proposition de retenue par le bailleur avec motif et pièces, puis une décision ZEYNA.
- ADM-14 distingue les encaissements, reversements et mouvements de caution ; le formulaire demande un type, un montant, une date, un mode et, pour mobile money, une référence de transaction si elle existe.
- Les moyens de paiement montrés sont mobile money et espèces.
- WhatsApp et e-mail sont montrés comme actifs, tandis que SMS est marqué « bientôt disponible ».
- ADM-07 présente dix modèles de notification, un modèle désactivé dans l'exemple, la modification des contenus WhatsApp/e-mail, des variables, l'envoi de test et la désactivation d'un modèle ; les changements de modèle s'appliquent aux prochains envois.
- Le journal ADM-07 permet de rechercher par destinataire ou référence, de filtrer par événement/canal/statut et d'exporter ; il présente les résultats « Lu », « Remis · non lu », « Remis » et « Échec » (exemple : adresse refusée). L'action affichée sur l'échec est incohérente entre le conteneur « Renvoyer » et le composant « Vérifier ».
- Les écrans ADM-10/11 décrivent une saisie interne par ZEYNA des réclamations reçues par WhatsApp, téléphone ou formulaire.
- ADM-00 présente cinq cartes de suivi (bailleurs/comptes, logements à vérifier, demandes de visite, locations, réclamations), une liste de priorités, les visites planifiées et des points d'attention. Une variante « Rien à traiter » conserve trois demandes de visite au total tout en affichant zéro élément à traiter et zéro relance ; les deux mesures ne doivent pas être confondues.
- ADM-00 existe sur Desktop, Tablette et Mobile avec une mise en page adaptée. Le panneau de suivi regroupe notamment les visites programmées et des alertes de cohérence (visite sur logement devenu indisponible ; annonce sans marge définie).
- ADM-08 organise la navigation sous PILOTAGE, OPÉRATIONS, FINANCE, SUPPORT et ADMINISTRATION. Le menu présente le nom, le rôle et la déconnexion, ainsi que des compteurs sur certains modules. Les destinations « Suivi financier », « Utilisateurs et rôles », « Journal d'audit » et « Paramètres » n'ont pas d'écrans fonctionnels correspondants identifiés dans les pages examinées.


## 7. Questions de cohérence propres au MCD complet

Ces points ne retirent aucun écran du MVP. Ils concernent la manière de garantir l'intégrité et de ne pas sur-spécifier les données avant le MLD.

| Référence | Sujet | Question à résoudre | Entités concernées | Impact |
|---|---|---|---|---|
| MCD-OPEN-01 | Rapprochement fiable des fiches PERSONNE | **Clôturé pour la V1.0 par décision de périmètre :** aucun mécanisme de détection, rapprochement, fusion ou traitement manuel des doublons n'est prévu. Les éventuels doublons sont tolérés dans le MVP. | PERSONNE, COMPTE | Hors périmètre fonctionnel V1.0 ; ne bloque pas le MLD |
| MCD-OPEN-02 | Références aux dossiers métier | **Résolu pour la V1.0 par DEC-063 :** ECHANGE_MEDIATION et EVENEMENT_METIER possèdent chacun six références étrangères typées vers les dossiers racines DEMANDE_BAILLEUR, ANNONCE, DEMANDE_VISITE, DEMANDE_LOCATION, LOCATION et RECLAMATION ; exactement une référence est renseignée. Les événements d'objets enfants sont rattachés au dossier racine. Aucun dossier commun ni historique spécialisé n'est ajouté. | ECHANGE_MEDIATION, EVENEMENT_METIER | Intégrité référentielle fixée pour le MLD |
| MCD-OPEN-03 | Dossier documentaire de candidature locative | Les pièces de dossier sont-elles réellement exigées dans la V1.0 ? Lesquelles, à quelles étapes et selon quelles durées de conservation ? | DEMANDE_LOCATION, PIECE_DEMANDE_LOCATION | Entité et attributs conditionnels |
| MCD-OPEN-04 | Paiement direct au bailleur | Quelle information et quelle preuve suffisent pour marquer une échéance payée lorsque la marge sur le loyer est nulle sans créer de mouvement d'encaissement ZEYNA ? | ECHEANCE_LOYER, DECLARATION_PAIEMENT_DIRECT | Statut de l'échéance et preuve |
| MCD-OPEN-05 | Échéancier légal de caution | Comment représenter l'échéancier effectivement applicable au contrat et les éventuelles dérogations ou régimes différents, une fois la validation juridique effectuée ? | CAUTION_LOCATION, ECHEANCE_CAUTION, MOUVEMENT_FINANCIER | Cardinalités et calculs de caution |
| MCD-OPEN-06 | Contexte principal d'une réclamation | **Résolu par Figma ADM-10 :** le champ « Lié à » est un sélecteur unique et facultatif qui propose visite, location ou annonce. Une réclamation peut donc être sans lien ou viser un seul contexte principal ; la relation MCD reste limitée à 0..1 contexte parmi ces trois objets. | RECLAMATION, DEMANDE_VISITE, ANNONCE, LOCATION | Cardinalité de rattachement |
| MCD-OPEN-07 | Profil opérationnel et rôles internes | **Résolu par DEC-057 :** un seul type de rôle ADMINISTRATEUR peut être affecté à plusieurs membres, chacun avec son propre compte ; pas de cumul avec un profil opérationnel actif. | COMPTE, PROFIL_COMPTE, ROLE_INTERNE, AFFECTATION_ROLE_INTERNE | Affectations historisées et exclusivité des classifications |
| MCD-OPEN-08 | Contreparties des mouvements financiers | **Résolu pour la V1.0 par DEC-064 :** chaque source et destinataire est de nature ZEYNA ou PERSONNE. Une référence FK vers PERSONNE est renseignée uniquement lorsque la nature choisie est PERSONNE. ZEYNA est représentée par une valeur contrôlée, sans PERSONNE fictive ni entité ORGANISATION/PARTIE. | MOUVEMENT_FINANCIER, PERSONNE, COMPTE | Contreparties et intégrité fixées pour le MLD |
| MCD-OPEN-09 | Nature du titulaire du droit sur le logement | **Résolu pour la V1.0 par DEC-060 :** le titulaire du droit dans le parcours standard est une personne physique (PERSONNE). Les personnes morales, indivisions et successions sont traitées au cas par cas par examen manuel ZEYNA, hors parcours standard automatisé ; aucune entité ORGANISATION/COLLECTIF/PARTIE ni PERSONNE fictive n'est ajoutée au MCD V1.0. | PERSONNE, CONTROLE_DROIT_PROPOSITION | Périmètre du modèle du titulaire du droit fixé pour la V1.0 ; traçabilité des exceptions à préciser dans OPEN-016 |


MCD-OPEN-01 est clôturé par exclusion du périmètre V1.0. MCD-OPEN-02 est résolu par DEC-063, MCD-OPEN-07 par DEC-057, MCD-OPEN-08 par DEC-064 et MCD-OPEN-09 par DEC-060. DEC-065 harmonise également le déclarant de paiement direct sur PERSONNE. Les autres points structurels restent des réserves distinctes ; ils ne permettent pas d'ajouter des entités ou fonctionnalités au MVP.


## 8. Arbitrages complémentaires sur la tarification et les flux financiers

Ces points ne remettent pas en cause les règles déjà établies : la marge de loyer est un montant fixe mensuel défini par ZEYNA ; la marge sur caution est également appliquée en montant distinct selon DEC-059 ; la caution passe toujours par ZEYNA. Ils isolent les ambiguïtés restant à résoudre dans le périmètre financier.

| Référence | Sujet | Question à résoudre | Impact | État |
|---|---|---|---|---|
| FIN-OPEN-02 | Périmètre des encaissements et reversements de la V1.0 | **Résolu par DEC-076 :** les parcours et écrans financiers restent inclus dans la V1.0 ; les mouvements réels de loyers et de cautions restent désactivés en production jusqu'aux validations juridiques, comptables, fiscales et réglementaires d'OPEN-045. Les essais préalables utilisent uniquement un environnement hors production et des données fictives. OPEN-019 (régime et assiette de la caution) et OPEN-031 (preuve du paiement direct) restent distincts et ouverts. | PER-MVP-001, DEC-014/054/059/076, SPEC-FIN-001, ADM-12 à ADM-14 | **Clos comme contradiction de périmètre ; OPEN-045 reste un prérequis de production.** |

**Mise à jour :** FIN-OPEN-01 est résolu par DEC-059. La marge ZEYNA est bien appliquée à la caution ; elle est séparée de la caution de base et n'est pas restituée. La qualification juridique et l'assiette réglementaire de la caution restent suivies dans OPEN-019 et OPEN-045.

## 9. Synthèse de la revue transversale MCD

La revue transversale du MCD complet confirme que les domaines Figma sont représentés au niveau conceptuel. Les arbitrages structurels MCD-OPEN-02 et MCD-OPEN-08 sont désormais intégrés par DEC-063 et DEC-064 ; les autres questions distinctes sont conservées dans le registre selon leur portée (MLD, parcours, conformité ou production).

**Sujets prioritaires avant le gel du MLD :**
- identité et titulaire du droit : DATA-OPEN-06 est clos hors périmètre V1.0, DATA-OPEN-07 est résolu par DEC-061/062, et OPEN-016 reste ouvert pour les justificatifs et vérifications ; DATA-OPEN-02 est résolu par DEC-066 ; MCD-OPEN-09 est résolu par DEC-060 ;
- intégrité des références et des contreparties : traitée et résolue par DEC-063 et DEC-064 ; elle ne bloque plus le MLD.
- logement et visites : DATA-OPEN-01 est résolu par DEC-005, DATA-OPEN-03 par DEC-067, DATA-OPEN-04 par DEC-068, DATA-OPEN-05 / VIS-OPEN-02 par DEC-069, VIS-OPEN-03 par DEC-070, VIS-OPEN-06 par DEC-071 et VIS-OPEN-09 par DEC-072 ; les corrections d'interface déjà identifiées restent à transmettre au responsable frontend ;
- demande de location et contrat : OPEN-022 à OPEN-028 ;
- mouvements financiers, paiements directs et caution : MCD-OPEN-04, MCD-OPEN-05, OPEN-029 à OPEN-034, OPEN-019, OPEN-031 et OPEN-045 ; FIN-OPEN-02 est résolu par DEC-076 ;
- réclamations et notifications : OPEN-035 à OPEN-041.

**Conditions distinctes avant mise en production :** OPEN-019, OPEN-020 et OPEN-045 restent à traiter ; FIN-OPEN-02 est résolu par DEC-076. OPEN-020 reste notamment applicable à la durée de conservation de l'avis post-visite (DEC-073). Les points responsive, navigation, liens de prototype et tableau de bord (OPEN-043, OPEN-044, OPEN-047, OPEN-048) ne justifient pas automatiquement de nouvelles entités MCD.

**Points résolus ou clôturés à ne pas rouvrir sans nouveau besoin :** OPEN-010 et OPEN-042 par DEC-056/057 ; MCD-OPEN-01 par exclusion du périmètre V1.0 ; MCD-OPEN-02 par DEC-063 ; MCD-OPEN-06 et MCD-OPEN-07 ; MCD-OPEN-08 par DEC-064 ; VIS-OPEN-03 par DEC-070 ; VIS-OPEN-06 par DEC-071 ; VIS-OPEN-09 par DEC-072 ; VIS-OPEN-10 par DEC-057 ; FIN-OPEN-01 par DEC-059 ; l'ambiguïté du déclarant par DEC-065, DATA-OPEN-02 par DEC-066 et DATA-OPEN-01 par DEC-005. DEC-054 remplace les exclusions initiales de DEC-049.

DATA-OPEN-05 et VIS-OPEN-02 sont deux références au même problème de séquence des créneaux. MCD-OPEN-09 est résolu pour la V1.0 par DEC-060. DATA-OPEN-07 et OPEN-016 restent liés pour distinguer dans PRO-01 le proposant, le titulaire personne physique et le représentant, ainsi que pour définir les justificatifs et le traitement manuel des cas exceptionnels.

**Périmètre financier clarifié par DEC-076 :** les écrans et parcours restent inclus dans la V1.0, mais les mouvements réels sont désactivés en production avant validation d'OPEN-045. Cette décision ne clôt ni OPEN-045, ni OPEN-019, ni OPEN-031.

La revue détaillée, les dépendances et l'ordre recommandé de résolution sont documentés dans [REV-MCD-001 — Revue transversale du MCD et des points ouverts](./revue-transversale-mcd-et-points-ouverts.md). Aucun point n'est résolu automatiquement par cette synthèse et aucun nouveau DEC n'est créé.


## 10. Proposition d'arbitrages structurels — PROP-MCD-001

La note [PROP-MCD-001](./proposition-arbitrages-structurels-identite-et-parties.md) détaille les options et impacts MLD pour :
- DATA-OPEN-06 : demandes successives d'une même personne ; le rapprochement ou la fusion des fiches PERSONNE reste hors périmètre V1.0 (MCD-OPEN-01 clôturé) ;
- DATA-OPEN-02 : résolu par DEC-066 ; identifiant de connexion obligatoire et unique, indépendant des coordonnées de contact ;
- DATA-OPEN-07 (résolu par DEC-061) et OPEN-016 (toujours ouvert) : distinction entre proposant et titulaire, informations du mandat, justificatifs et traitement manuel des cas exceptionnels ;
- MCD-OPEN-09 : résolu pour la V1.0 par DEC-060 ;
- MCD-OPEN-02 : résolu par DEC-063 ; références typées et exclusives pour ECHANGE_MEDIATION et EVENEMENT_METIER ;
- MCD-OPEN-08 : résolu par DEC-064 ; parties source et destinataire de MOUVEMENT_FINANCIER représentées par ZEYNA ou PERSONNE.

Cette note reste une proposition technique pour les sujets qu'elle n'a pas résolus. **MCD-OPEN-02 est résolu par DEC-063, MCD-OPEN-08 par DEC-064, MCD-OPEN-09 par DEC-060, DATA-OPEN-07 par DEC-061/062 et DATA-OPEN-02 par DEC-066** ; DATA-OPEN-06 est clos hors périmètre V1.0 et OPEN-016 reste ouvert selon sa portée. MCD-OPEN-01 est clôturé hors périmètre V1.0. Les options non retenues ne sont pas réputées acceptées.

## 11. Arbitrage de DATA-OPEN-07 — SPEC-PRO-001 / DEC-061

La spécification [SPEC-PRO-001 — Demande bailleur et contrôle du droit](./processus-demande-bailleur-et-controle-du-droit.md) est désormais alignée sur la décision acceptée :

- PRO-01 recueille la qualité générale du candidat parmi les trois qualités de DEC-011 ;
- la demande générale ne rattache aucun titulaire unique à tout le parc annoncé ;
- l'identité du titulaire et les informations du mandat sont recueillies et contrôlées pour chaque logement/version concerné ;
- le contrôle utilise un seul champ `qualite_examinee`, avec les deux personnes (proposante et titulaire) identifiées lorsque nécessaire ;
- JUSTIFICATIF_DROIT_PROPOSITION conserve uniquement une trace générique des justificatifs examinés ;
- aucune copie ou pièce jointe sensible n'est stockée dans le cadre de cette décision.

**DATA-OPEN-07 est résolu pour la V1.0 par DEC-061 et DEC-062.** Les pièces exactes, la vérification humaine et les règles de conservation restent suivies dans OPEN-016 / OPEN-045 ; elles ne créent pas de nouveaux objets MCD pour la V1.0.


## 12. Compléments restant à arbitrer pour le contrat Authentication

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| OPEN-049 | Compléments du contrat Authentication | Confirmer la liste exacte et le caractère obligatoire des champs personnels et de contact du formulaire AUTH-02 ; décider si une session est ouverte automatiquement après inscription ; fixer le format (longueur et alphabet) du code e-mail ; définir les limites de tentatives et de protection contre les échecs répétés de connexion. Ne pas inventer ces règles dans le contrat tant qu'elles ne sont pas arbitrées. | Inscription, connexion, rattachement e-mail et sécurité |

Les règles déjà validées d'identifiant, de mot de passe, de cookie, d'expiration, de révocation, de CSRF et d'absence de CAPTCHA sont fixées par DEC-077 et ne font plus partie des points ouverts.


## 13. Complément restant à arbitrer pour le domaine Public

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| OPEN-050 | Champs du formulaire public de contact | Confirmer les champs exacts de PUB-05 et leur caractère obligatoire (prénom, nom, e-mail, téléphone), le vocabulaire du profil déclaré et les limites de longueur. La création d'une nouvelle PERSONNE par soumission, sans rapprochement ni fusion, est décidée par DEC-078. | PUB-05, MESSAGE_CONTACT, contrat Public |
| OPEN-051 | Structure des caractéristiques et équipements publics | Définir la structure typée de `VERSION_ANNONCE.equipements_caracteristiques` (clés, types et représentation) afin que le détail public soit stable et génère un client TypeScript fiable. Ne pas déduire de structure depuis le simple type JSONB. | PUB-03, VERSION_ANNONCE, contrat Public |

Le contrat Public conserve les quatre routes déjà validées. OPEN-050 ne bloque pas la stabilisation des routes de lecture du catalogue, du détail et des photos ; il bloque uniquement la finalisation du corps et du traitement de POST /public/messages.



## 14. Compléments restant à arbitrer pour le domaine Student

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| OPEN-052 | Champs modifiables du profil étudiant | Confirmer si le prénom, le nom et le téléphone principal peuvent être modifiés depuis LOC-03 et quelles validations s'appliquent. L'adresse e-mail reste non modifiable par ce contrat tant que la procédure de changement et de vérification suivie dans OPEN-015 n'est pas définie. Aucun champ spécifique étudiant supplémentaire n'est prévu dans le MLD. | GET/PATCH /etudiant/profil |
| OPEN-053 | Vocabulaire des statuts de demande de visite exposés à l'étudiant | Stabiliser les codes et libellés des états de DEMANDE_VISITE et CRENEAU_VISITE, notamment les états terminaux, l'état après demande d'annulation et les états de confirmation. Les statuts de DEMANDE_VISITE sont fixés par DEC-079 ; restent les statuts de CRENEAU_VISITE et les libellés. | Liste et détail des demandes, actions de créneau, annulation |
| OPEN-054 | Informations saisies lors d'une demande d'autre moment | Confirmer si l'étudiant indique ses nouvelles disponibilités dans un texte libre ou selon un format structuré. Le contrat propose provisoirement un message libre transmis à ZEYNA et historisé dans ECHANGE_MEDIATION ; aucune nouvelle entité ou colonne n'est ajoutée. | POST /etudiant/demandes-visite/{demandeVisiteId}/autre-moment |


## 15. Compléments restant à arbitrer pour le domaine Landlord

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| OPEN-055 | Champs modifiables du profil bailleur | Confirmer si le prénom, le nom et le téléphone principal peuvent être modifiés depuis l'espace bailleur et les validations applicables. L'e-mail et l'identifiant de connexion restent en lecture seule dans le contrat ; le changement d'e-mail dépend d'OPEN-015. | GET/PATCH /bailleur/profil |
| OPEN-056 | Consultation des bâtiments réutilisables | DEC-068 permet de sélectionner un BATIMENT existant ou d'en créer un, mais le contrat de routes validées ne prévoit pas de lecture des bâtiments. Décider si une route GET dédiée est nécessaire, son périmètre de visibilité (bâtiments liés aux logements du bailleur) et ses filtres/pagination. Aucune route non validée n'est ajoutée au contrat à ce stade. | Création d'annonce et réutilisation de BATIMENT |
| OPEN-057 | Format des autres disponibilités proposées par le bailleur | Confirmer si BAI-03 demande une liste d'intervalles précis (date/heure de début et de fin) ou une autre saisie. Le contrat propose provisoirement un tableau d'intervalles ISO 8601 relayés à ZEYNA et historisés dans CRENEAU_VISITE ; aucun échange direct avec l'étudiant n'est créé. | POST /bailleur/demandes-visite/{demandeVisiteId}/autres-disponibilites |


## 16. Compléments restant à arbitrer pour le domaine Notifications

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| OPEN-061 | Données contextuelles pour l'envoi de test | Le test d'un modèle est adressé uniquement à l'administrateur déclencheur (DEC-074), alors que les variables `{logement}`, `{créneaux}` et `{référence}` dépendent d'un événement métier. Définir si le test utilise un dossier réel sélectionné, des valeurs d'aperçu explicitement saisies ou une autre méthode sans créer de notification métier, sans adresser le test à un tiers et sans inventer de valeur. | POST /admin/notifications/modeles/{modeleId}/tests |
| OPEN-062 | Transport de l'export du journal de notifications | DEC-075 et SPEC-NOT-001 définissent les données exclues de l'export et ADM-07 présente une action d'export, mais la liste des routes du plan ne prévoit pas de route dédiée. Décider si l'export est produit côté client à partir de la liste paginée ou par une opération API dédiée ; fixer le format et le traitement des filtres sans exposer les contacts complets, le contenu intégral, les notes internes ou les secrets fournisseurs. | Journal ADM-07, GET /admin/notifications/envois |

Le contrat Notifications conserve les dix opérations déjà inscrites au plan. Aucune route d'export ni aucune donnée de test synthétique n'est ajoutée avant résolution d'OPEN-061 et OPEN-062.
