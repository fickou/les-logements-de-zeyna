# Processus des visites et médiation — MVP V1.0

**Référence :** SPEC-VIS-001  
**Version :** 1.5 — confirmation de visite et avis post-visite arbitrés par DEC-073  
**Date :** 22 décembre 2026  
**Statut :** Spécification de travail ; les points signalés comme ouverts ne sont pas figés pour le MLD.  
**Écrans couverts :** PUB-03, LOC-00 à LOC-02, BAI-02, BAI-03, ADM-05 et ADM-06.  
**Décisions de référence :** DEC-002, DEC-004 à DEC-010, DEC-016, DEC-018, DEC-053, DEC-057, DEC-069, DEC-070, DEC-071, DEC-072 et DEC-073.

## 1. Objectif et périmètre

Ce processus décrit le dépôt, l'étude et l'organisation d'une demande de visite, les échanges entre ZEYNA, l'étudiant et le bailleur, ainsi que le retour post-visite.

Le parcours de visite est inclus dans le MVP. Il ne réalise pas une location : l'étudiant doit initier séparément une demande de location, conformément à DEC-018. Aucun échange direct étudiant–bailleur n'est autorisé.

## 2. Acteurs

- **Visiteur / étudiant :** consulte une annonce publiée et peut envoyer une demande de visite sans compte préalable. Après création d'un compte étudiant, il peut rattacher la demande en vérifiant l'adresse e-mail.
- **Bailleur :** répond à ZEYNA sur la disponibilité et les créneaux ; il peut accepter un créneau, en proposer d'autres ou décliner la demande.
- **Équipe ZEYNA :** réceptionne, étudie, relaie et suit la demande. Les opérations internes sont réalisées par des comptes disposant de l'affectation ADMINISTRATEUR active (DEC-057).
- **Plateforme :** attribue une référence, conserve l'historique, applique les règles de rattachement e-mail et déclenche les notifications autorisées.

## 3. Dépôt d'une demande — PUB-03 et LOC-00

1. La demande est créée depuis une version publiée et consultée de l'annonce.
2. Le demandeur fournit les coordonnées exigées, notamment son nom, son téléphone et son adresse e-mail, ainsi qu'un message facultatif.
3. L'adresse e-mail est obligatoire pour le mécanisme de rattachement sécurisé décidé par DEC-005. Le formulaire PUB-03 doit donc être aligné avec cette exigence (DATA-OPEN-01).
4. La demande reçoit une référence unique et un accusé de réception. La création d'un compte étudiant n'est pas requise pour déposer la demande.
5. Le rattachement ultérieur à un compte exige que l'adresse du compte corresponde à celle de la demande et que le code e-mail soit correctement vérifié, conformément à DEC-004 à DEC-010. La seule connaissance de la référence n'autorise pas l'accès.

Les données de contact utiles à l'historique sont conservées sur la demande. La demande vise la version publiée de l'annonce qui était consultée au dépôt ; elle ne doit pas être réécrite si l'annonce change ultérieurement.

### Unicité des demandes et demandeur représenté — DEC-072

Une même PERSONNE ne peut avoir qu'une seule demande active pour une même VERSION_ANNONCE publiée. Si elle tente de déposer une nouvelle demande alors que le dossier correspondant est encore actif, aucun deuxième dossier n'est créé. Si le dossier est déjà rattaché au compte du demandeur, celui-ci le retrouve dans « Mes demandes » (LOC-01). Dans le cas contraire, l'accès passe d'abord par le rattachement sécurisé par e-mail prévu par DEC-004 à DEC-010 ; la seule connaissance de la référence ne donne aucun accès au dossier.

Après annulation, refus ou clôture du dossier, une nouvelle demande est possible si la même version d'annonce est toujours publiée et disponible. Le nouveau dépôt crée un nouveau dossier et ne réouvre pas l'ancien. Une visite enregistrée comme effectuée ne clôture pas à elle seule le dossier ; le suivi post-visite continue jusqu'à la clôture applicable.

Le contrôle utilise l'identifiant PERSONNE déjà associé à la demande. Conformément à MCD-OPEN-01, aucun rapprochement ni fusion de fiches PERSONNE distinctes n'est réalisé : la règle ne permet donc pas de détecter automatiquement deux fiches différentes appartenant éventuellement à la même personne.

Une demande représente un seul demandeur principal. La V1.0 ne collecte ni ne gère de liste d'accompagnants, de participants supplémentaires ou de coordonnées pour ceux-ci. Le formulaire PUB-03 conserve les champs de demandeur existants, sans ajout d'un champ ou d'un parcours de groupe.

## 4. Étude et médiation par ZEYNA — ADM-05 et ADM-06

ADM-05 donne à l'équipe une vue des demandes, avec recherche, filtres et regroupements opérationnels (à traiter, en attente, planifiées), ainsi que l'accès au détail et aux actions de suivi.

Dans ADM-06, le membre ZEYNA consulte les coordonnées du demandeur, le statut de rattachement au compte, le logement, le bailleur, le message du demandeur et les propositions de créneaux. Ces informations de contact sont des données personnelles : leur consultation est réservée aux comptes internes autorisés et leur utilisation est limitée à la médiation de la demande.

Le membre ZEYNA peut ajouter une **note interne**. Cette note est une donnée de travail, séparée d'un échange médiatisé ; elle n'est pas envoyée au bailleur ni à l'étudiant. Le modèle la conserve avec son auteur et sa date.

Toutes les réponses du bailleur sont adressées à ZEYNA. Toutes les informations transmises à l'étudiant sont relayées par ZEYNA. Les relais et leurs canaux doivent être historisés dans ECHANGE_MEDIATION. Les écrans ADM-06 montrent l'envoi au bailleur par WhatsApp et e-mail ; les notifications correspondantes doivent être journalisées selon les spécifications de notification.

## 5. Propositions de créneaux — BAI-03 et LOC-02

Les écrans montrent les comportements suivants :

- ADM-06 : ZEYNA prépare trois créneaux et les envoie au bailleur ; le texte indique que le bailleur en choisit un.
- BAI-03 : le bailleur consulte plusieurs créneaux et peut accepter le créneau choisi, proposer d'autres créneaux ou décliner la demande.
- LOC-02 : l'étudiant voit plusieurs créneaux et peut en confirmer un, demander un autre moment ou annuler sa demande.

### Séquence métier validée — DEC-069

1. L'étudiant transmet sa demande de visite à ZEYNA.
2. ZEYNA prépare trois créneaux initiaux et les soumet au bailleur depuis ADM-06.
3. Le bailleur accepte l'un des créneaux proposés ou transmet d'autres disponibilités à ZEYNA depuis BAI-03. Il peut aussi décliner la demande selon DEC-053.
4. ZEYNA relaie à l'étudiant les créneaux acceptés par le bailleur.
5. L'étudiant confirme un créneau auprès de ZEYNA depuis LOC-02. S'il souhaite un autre moment, il le demande à ZEYNA ; celle-ci relaie la demande au bailleur et reprend la coordination.
6. Le créneau est définitivement confirmé lorsque le bailleur l'a accepté et que l'étudiant a confirmé ce même créneau auprès de ZEYNA.

Les réponses et demandes de changement du bailleur et de l'étudiant transitent exclusivement par ZEYNA, conformément à DEC-002. Une demande d'autre moment n'est pas une confirmation : elle relance le cycle de coordination.

### Règle de conservation

Chaque proposition de créneau est enregistrée séparément avec son intervalle, son origine, son auteur, son destinataire métier, son état et les dates de décision disponibles. Les propositions remplacées ou devenues caduques ne sont pas écrasées. Les attributs existants de CRENEAU_VISITE suffisent à conserver le cycle décidé ; aucune table ni aucun attribut supplémentaire n'est ajouté par DEC-069.

## 6. Refus du bailleur — BAI-03

Conformément à DEC-053 et DEC-070, le bailleur peut décliner une demande sans proposer de créneau. Il adresse sa réponse à ZEYNA uniquement ; aucun refus ni message relatif à la demande n'est communiqué directement à l'étudiant par le bailleur.

Le bailleur doit obligatoirement sélectionner l'un des trois motifs normalisés déjà présentés dans BAI-03 :
- **Logement plus disponible** ;
- **Aucun créneau ne convient** ;
- **Autre raison**.

Le commentaire complémentaire est facultatif, quel que soit le motif. La réponse, le motif sélectionné et le commentaire éventuel sont conservés dans l'historique du dossier. Le refus du bailleur ne clôt pas directement la demande : un compte disposant du rôle ADMINISTRATEUR actif chez ZEYNA examine la réponse et décide de la clôture. Le statut final `DECLINED` désigne le refus de la demande de visite après cette décision ; il ne signifie pas que le logement est indisponible.

### Demande de retrait de l'annonce

L'option BAI-03 demandant le retrait de l'annonce constitue une demande adressée à ZEYNA, jamais un retrait automatique. ZEYNA vérifie la disponibilité réelle du logement et les éventuels risques relevant de DEC-016 avant de décider :
- si le logement est confirmé comme indisponible ou si un autre motif de retrait immédiat prévu par DEC-016 est établi, ZEYNA applique le retrait et en conserve la cause ;
- si le logement reste disponible et qu'aucun risque de retrait n'est établi, le refus de visite — y compris pour incompatibilité de créneaux ou autre raison — ne retire pas l'annonce du catalogue.

ZEYNA décide de l'information à communiquer à l'étudiant et peut reformuler le motif. Le motif interne, les notes et les données confidentielles ne sont jamais transmis automatiquement. Les contenus et déclencheurs des notifications restent soumis à OPEN-040.

## 7. Attente, relance et annulation

Le silence du bailleur ne vaut ni refus ni confirmation. Le suivi de V1.0 est manuel par ZEYNA ; aucun délai automatique, relance automatique ou escalade avancée n'est requis par défaut.

### Annulation avant confirmation d'un créneau

Conformément à DEC-071, l'étudiant peut utiliser l'action déjà présente dans LOC-02 pour annuler sa demande tant qu'aucun créneau n'a été définitivement confirmé et qu'aucune visite n'a été effectuée. La demande et tous ses historiques sont conservés ; l'annulation ne supprime ni DEMANDE_VISITE ni les CRENEAU_VISITE déjà proposés.

### Demande d'annulation ou changement après confirmation

Après confirmation d'un créneau, l'étudiant ne modifie ni n'annule directement le créneau depuis LOC-02. Il informe ZEYNA de sa demande. Le bailleur qui ne peut plus honorer le créneau confirmé informe également ZEYNA ; il ne clôture pas directement la demande de l'étudiant.

ZEYNA reprend la médiation avec l'autre partie. Elle peut coordonner une autre proposition selon DEC-069 ou, après examen, clôturer la demande lorsque la visite ne peut pas être maintenue. Les échanges et décisions passent exclusivement par ZEYNA, conformément à DEC-002.

Un compte disposant du rôle ADMINISTRATEUR actif peut effectuer la clôture depuis le back-office, conformément à DEC-057. L'auteur, la date, le motif disponible et le résultat sont conservés dans EVENEMENT_METIER ; les échanges et relais sont conservés dans ECHANGE_MEDIATION.

### Après visite effectuée

Une demande ne peut pas être annulée rétroactivement après que la visite a été enregistrée comme effectuée. Le dossier suit alors le processus post-visite et d'avis, sans réécrire l'historique de la visite.

Une demande de nouveau moment ou de nouveaux créneaux avant la visite crée de nouvelles propositions historiques et ne remplace pas silencieusement les précédentes.

## 8. Visite effectuée et avis post-visite — LOC-01 et LOC-02

### 8.1 Confirmation de la réalisation — DEC-073

L'étudiant ou le bailleur informe ZEYNA que la visite a eu lieu par les échanges médiatisés existants. Un compte disposant du rôle ADMINISTRATEUR actif examine l'information puis enregistre explicitement l'état « Visite effectuée » depuis ADM-06.

La confirmation conserve dans EVENEMENT_METIER le dossier DEMANDE_VISITE concerné, le compte auteur, la date de l'événement et les valeurs d'état avant/après. Les déclarations reçues et les échanges avec les parties sont conservés dans ECHANGE_MEDIATION. Aucun échange direct étudiant–bailleur n'est autorisé.

La date ou l'heure prévue du créneau ne déclenche jamais automatiquement le statut « Visite effectuée ». En cas d'information insuffisante ou contradictoire, le statut n'est pas modifié et le formulaire d'avis reste inaccessible. Aucun justificatif à téléverser ni nouvelle entité de preuve n'est imposé en V1.0.

ADM-06 doit donc proposer une action explicite d'enregistrement de la visite effectuée, distincte de « Clôturer la demande ». Cette action d'interface reste à réaliser par le responsable frontend.

### 8.2 Saisie et visibilité de l'avis — DEC-073

Après confirmation de la visite effectuée par ZEYNA, LOC-02 permet à l'étudiant rattaché et autorisé d'envoyer un retour composé de :
- un choix obligatoire : « Oui, ça m'intéresse » ou « Non, pas pour moi » ;
- un commentaire facultatif adressé à ZEYNA ;
- une action explicite d'envoi.

L'avis est rattaché à DEMANDE_VISITE et au compte étudiant auteur. Il n'est ni une évaluation publique ni une demande de location. Il ne crée jamais automatiquement une demande de location (DEC-018).

L'étudiant auteur peut consulter son avis après envoi depuis le suivi de sa demande. Les comptes disposant du rôle ADMINISTRATEUR actif peuvent consulter l'intégralité de l'avis pour le traitement interne. Le bailleur n'a pas d'accès direct à l'avis complet ni au commentaire ; aucun avis n'est publié dans le catalogue ou rendu public.

Après envoi, l'avis est définitif et ne peut pas être modifié depuis l'application. Il reste rattaché à la demande avec son auteur et sa date d'envoi. Sa durée de conservation, son archivage et sa suppression restent soumis à OPEN-020 ; aucune durée distincte n'est fixée par DEC-073.

## 9. Principales données associées

- **DEMANDE_VISITE :** référence, version publiée visée, personne demandeuse, compte étudiant facultativement rattaché après vérification, instantanés de contact, message, statut et dates.
- **CRENEAU_VISITE :** demande, dates de début/fin, origine, auteur, destinataire, état et dates des décisions disponibles.
- **ECHANGE_MEDIATION :** contexte de la demande, auteur externe éventuel, opérateur ZEYNA, sens, destinataire, canal, contenu ou résumé, visibilité et date du relais.
- **NOTE_INTERNE_VISITE :** demande, compte Administrateur auteur, contenu et date ; accès strictement interne.
- **AVIS_POST_VISITE :** demande, compte étudiant auteur, réponse d'intérêt, commentaire facultatif, date et état.

Les cardinalités, contraintes d'unicité et transitions finales sont à confirmer avant le modèle physique sur les points réellement ouverts ci-dessous. L'e-mail obligatoire dans DEMANDE_VISITE est déjà fixé par DEC-005 ; seul son affichage dans PUB-03 reste à aligner par le responsable frontend.

## 10. Points restant ouverts

**DATA-OPEN-01 est résolu par DEC-005 :** l'adresse e-mail est obligatoire au dépôt de la demande et conservée dans DEMANDE_VISITE. Le champ manquant dans PUB-03 est un ajustement de maquette relevant exclusivement du responsable frontend ; aucune règle métier supplémentaire n'est à arbitrer.

- **DATA-OPEN-05 / VIS-OPEN-02 :** résolus par DEC-069. Seul l'alignement des écrans ADM-06, BAI-03 et LOC-02 sur Desktop, Tablette et Mobile reste à réaliser par le responsable frontend.
- **VIS-OPEN-03 :** résolu par DEC-070. Les règles de motif, de décision de clôture et de retrait sont fixées ; les contenus et déclencheurs de notification restent suivis dans OPEN-040.
- **VIS-OPEN-06 :** résolu par DEC-071. Seul l'alignement de l'état LOC-02 « Annulée » reste à réaliser par le responsable frontend : afficher le statut d'annulation et retirer l'action de confirmation.
- **VIS-OPEN-09 :** résolu par DEC-072. L'unicité d'une demande active par couple PERSONNE/VERSION_ANNONCE et l'absence de gestion des accompagnants sont fixées ; aucun nouvel attribut ni écran n'est requis.
- **OPEN-038 :** résolu par DEC-073 ; visibilité, accès et caractère définitif de l'avis fixés. Sa durée de conservation reste soumise à OPEN-020.
- **OPEN-039 :** résolu par DEC-073 ; confirmation explicite par un compte ADMINISTRATEUR actif après information reçue et vérifiée. L'action ADM-06 reste à réaliser par le responsable frontend.

VIS-OPEN-10 est résolu par DEC-057 : le rôle ADMINISTRATEUR unique couvre le traitement des demandes et l'auteur de chaque opération est tracé.

## 11. Conditions de cohérence avant développement

- Aucun échange direct étudiant–bailleur.
- Une demande porte sur une version publiée déterminée de l'annonce ; une même PERSONNE ne dispose que d'une demande active par version publiée (DEC-072).
- Une demande créée sans compte n'est rattachée qu'après vérification e-mail.
- Les créneaux et les relais sont historisés, sans écrasement silencieux ; un créneau n'est confirmé qu'après acceptation du bailleur et confirmation de l'étudiant (DEC-069).
- Les notes internes restent séparées des messages communicables.
- Un refus de demande de visite ne rend pas automatiquement le logement indisponible et une demande de retrait du bailleur ne retire jamais automatiquement l'annonce ; ZEYNA vérifie les faits et décide selon DEC-016 (DEC-070).\n- L'annulation avant confirmation, la médiation après confirmation et l'absence d'annulation rétroactive après visite effectuée suivent DEC-071 ; l'historique est conservé.
- L'avis post-visite n'est possible qu'après l'enregistrement explicite de la visite effectuée par ZEYNA (DEC-073) ; il est privé, non modifiable après envoi et ne crée pas de demande de location.
- La séquence des créneaux suit DEC-069 ; les contenus et déclencheurs détaillés des notifications restent soumis aux règles de notification encore ouvertes.
