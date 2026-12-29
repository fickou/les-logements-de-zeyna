# Processus des visites et médiation — MVP V1.0

**Référence :** SPEC-VIS-001  
**Version :** 2.0 — statuts et champs arbitrés  
**Date :** 25 décembre 2026  
**Statut :** Spécification validée pour la modélisation.  
**Écrans couverts :** PUB-03, LOC-00 à LOC-02, BAI-02, BAI-03, ADM-05 et ADM-06.  
**Décisions de référence :** DEC-002, DEC-004 à DEC-010, DEC-016, DEC-018, DEC-053, DEC-057, DEC-069, DEC-070, DEC-071, DEC-072, DEC-073, DEC-077, DEC-079, DEC-085, DEC-087 et DEC-092.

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
2. Le demandeur saisit obligatoirement son nom et son téléphone ; l’e-mail et le message sont facultatifs (DEC-099).
3. Lorsqu’elle est fournie, l’adresse e-mail sert au rattachement sécurisé décidé par DEC-005.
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

Le commentaire complémentaire est facultatif, quel que soit le motif. La réponse, le motif sélectionné et le commentaire éventuel sont conservés dans l'historique du dossier. Le refus du bailleur ne clôt pas directement la demande : un compte disposant du rôle ADMINISTRATEUR actif chez ZEYNA examine la réponse et décide de la clôture. Le statut final `REFUSEE` désigne le refus de la demande de visite après cette décision ; il ne signifie pas que le logement est indisponible.

### Demande de retrait de l'annonce

L'option BAI-03 demandant le retrait de l'annonce constitue une demande adressée à ZEYNA, jamais un retrait automatique. ZEYNA vérifie la disponibilité réelle du logement et les éventuels risques relevant de DEC-016 avant de décider :
- si le logement est confirmé comme indisponible ou si un autre motif de retrait immédiat prévu par DEC-016 est établi, ZEYNA applique le retrait et en conserve la cause ;
- si le logement reste disponible et qu'aucun risque de retrait n'est établi, le refus de visite — y compris pour incompatibilité de créneaux ou autre raison — ne retire pas l'annonce du catalogue.

ZEYNA décide de l'information à communiquer à l'étudiant et peut reformuler le motif. Le motif interne, les notes et les données confidentielles ne sont jamais transmis automatiquement. Les notifications suivent DEC-074.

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

ADM-06 propose une action explicite d'enregistrement de la visite effectuée, distincte de « Clôturer la demande ».

### 8.2 Saisie et visibilité de l'avis — DEC-073

Après confirmation de la visite effectuée par ZEYNA, LOC-02 permet à l'étudiant rattaché et autorisé d'envoyer un retour composé de :
- un choix obligatoire : « Oui, ça m'intéresse » ou « Non, pas pour moi » ;
- un commentaire facultatif adressé à ZEYNA ;
- une action explicite d'envoi.

L'avis est rattaché à DEMANDE_VISITE et au compte étudiant auteur. Il n'est ni une évaluation publique ni une demande de location. Il ne crée jamais automatiquement une demande de location (DEC-018).

L'étudiant auteur peut consulter son avis après envoi depuis le suivi de sa demande. Les comptes disposant du rôle ADMINISTRATEUR actif peuvent consulter l'intégralité de l'avis pour le traitement interne. Le bailleur n'a pas d'accès direct à l'avis complet ni au commentaire ; aucun avis n'est publié dans le catalogue ou rendu public.

Après envoi, l'avis est définitif et ne peut pas être modifié depuis l'application. Il reste rattaché à la demande avec son auteur et sa date d'envoi. Aucune purge automatique en V1.0 (DEC-091).

## 9. États (DEC-079, DEC-087, DEC-092)

**Demande de visite :** les statuts, leurs transitions et leur regroupement dans ADM-05 sont ceux de DEC-079. Le diagramme `uml/06-etats-demande-visite-v1.puml` les représente.

**Créneau de visite :**

| Statut | Signification |
|---|---|
| PROPOSE | Soumis, sans réponse du bailleur |
| ACCEPTE_BAILLEUR | Accepté par le bailleur, à confirmer par l'étudiant |
| CONFIRME | Accord des deux parties |
| REFUSE | Écarté par une partie |
| ANNULE | Confirmé puis annulé après médiation |
| CADUC | Remplacé par une nouvelle proposition ou dossier terminé |

« Autre moment » est un texte libre de 500 caractères au plus.

## 10. Données associées

- **DEMANDE_VISITE :** référence, version publiée visée, personne demandeuse, compte étudiant rattaché après vérification, instantanés de contact, message, statut et dates.
- **CRENEAU_VISITE :** demande, début et fin, origine, auteur, destinataire, statut et dates de décision.
- **ECHANGE_MEDIATION :** demande, auteur externe, opérateur ZEYNA, sens, destinataire, canal, résumé, visibilité et date.
- **NOTE_INTERNE_VISITE :** demande, administrateur auteur, contenu et date ; accès interne.
- **AVIS_POST_VISITE :** demande, étudiant auteur, intérêt, commentaire facultatif et date.

## 11. Règles à vérifier

- Aucun échange direct entre étudiant et bailleur ; relais par téléphone et WhatsApp, consignés ; seules les coordonnées de ZEYNA sont visibles (DEC-087).
- Une seule demande active par personne et par version publiée (DEC-072).
- Une demande créée sans compte n'est rattachée qu'après vérification de l'e-mail.
- Un créneau n'est confirmé qu'avec l'accord des deux parties (DEC-069) ; aucun historique n'est écrasé.
- Un refus de visite ne retire jamais automatiquement l'annonce (DEC-070).
- L'avis n'est possible qu'après enregistrement de la visite effectuée ; il est privé et non modifiable (DEC-073).

## 12. Écarts de maquette à traiter

- LOC-02, état « Annulée » : retirer l'action de confirmation.
- LOC-02 : traiter la variante « Visite effectuée » selon DEC-073.
- ADM-06, BAI-03 et LOC-02 : vérifier la séquence des créneaux sur les trois formats.
