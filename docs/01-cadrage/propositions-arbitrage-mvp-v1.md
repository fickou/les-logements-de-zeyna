# Propositions d'arbitrage métier — ZEYNA V1.0

**Référence :** PROP-ARB-MVP-001  
**Version :** 1.0  
**Date :** 21 décembre 2026  
**Statut :** Document de travail — OPEN-004 partiellement arbitré par DEC-050 et DEC-051 ; les autres propositions restent non approuvées  
**Périmètre :** PER-MVP-001 / DEC-049

> Ce document prépare les arbitrages nécessaires à la stabilisation des cycles de vie des comptes bailleurs et des demandes de visite. Il formule des recommandations à partir de la maquette Figma, de l'analyse fonctionnelle et des spécifications existantes. Une recommandation ne devient une règle applicable qu'après validation explicite et inscription dans `decision-log.md`.

## 1. Principes déjà décidés à préserver

Les propositions ci-dessous ne remettent pas en cause les décisions existantes :

- Les échanges entre étudiant et bailleur passent exclusivement par ZEYNA (DEC-002).
- Un candidat bailleur doit être contrôlé par ZEYNA avant la publication d'une annonce ; le droit à proposer le logement doit être vérifié (DEC-011).
- Le refus initial d'une annonce clôt cette annonce ; une nouvelle proposition crée une nouvelle annonce. Une correction crée une nouvelle version sous le même identifiant (DEC-015).
- Une modification d'annonce publiée crée une version candidate ; la version publiée reste visible uniquement si elle demeure exacte, disponible et sans risque sérieux. Une annonce inexacte, indisponible ou présentant un risque sérieux est retirée immédiatement (DEC-016).
- Le MVP s'arrête à l'organisation et à la confirmation des visites ; il ne réalise pas la location et ne comprend pas le retour post-visite (DEC-049).

## 2. Refus et suspension d'un bailleur — OPEN-004

### 2.1 Séparer la demande de validation du compte actif

**Recommandation :** représenter deux objets logiques distincts :
1. la demande pour devenir bailleur, déposée avant l'existence d'un espace bailleur actif ;
2. le compte bailleur, créé/activé après acceptation par ZEYNA.

Cette distinction évite de confondre le refus d'une candidature avec la suspension d'un compte qui a déjà été activé.

### 2.2 Cycle proposé pour la demande

| État proposé | Signification | Sortie proposée |
|---|---|---|
| `RECEIVED` — Reçue | Formulaire de demande enregistré ; accusé de réception affiché. | Prise en charge par ZEYNA. |
| `UNDER_REVIEW` — En examen | ZEYNA examine le profil et les informations déclarées. | Acceptation, refus motivé ou demande de précision. |
| `AWAITING_INFORMATION` — En attente d'information | Des précisions sont nécessaires avant décision. | Retour en examen après réception des éléments. |
| `ACCEPTED` — Acceptée | ZEYNA autorise l'ouverture de l'espace bailleur. | Passage à l'activation du compte. |
| `REFUSED` — Refusée | La demande est rejetée avec un motif enregistré. | État terminal de cette demande. |

**À arbitrer :**
- Le statut « En attente d'information » doit-il être un véritable état ou un indicateur de dossier incomplet pendant l'examen ?
- **Décidé — DEC-051 :** le candidat peut déposer une nouvelle demande après un refus lorsqu'il apporte des informations complémentaires ou que sa situation a évolué. La nouvelle demande reçoit un nouvel identifiant ; la demande initiale et son refus restent conservés. La nouvelle instruction ne constitue ni un réexamen de l'ancienne décision ni une acceptation automatique.
- **Décidé — DEC-052 :** le candidat peut demander une seule fois le réexamen motivé de la décision de refus concernée. Il s'agit d'une démarche distincte d'une nouvelle demande (DEC-051) ; un autre membre ZEYNA habilité examine le dossier lorsque cela est possible. Le délai, le canal, le contenu minimal, les issues, les notifications et le cas où aucun autre membre habilité n'est disponible restent à préciser.

**Règles recommandées pour un refus :**
- décision prise par un membre ZEYNA habilité ;
- motif obligatoire, date et auteur historisés ;
- notification au candidat par un canal qu'il a fourni et que ZEYNA peut utiliser ;
- absence d'activation du compte ;
- aucun rejet automatique fondé uniquement sur le dépassement d'un délai.

### 2.3 Cycle proposé pour un compte bailleur actif

| État proposé | Signification |
|---|---|
| `PENDING_ACTIVATION` — Activation en attente | Demande acceptée ; l'accès doit encore être activé par le bailleur. |
| `ACTIVE` — Actif | Le bailleur peut accéder à son espace selon ses habilitations. |
| `SUSPENDED` — Suspendu | L'accès et les opérations du compte sont temporairement bloqués par une décision ZEYNA. |

**Règles validées par DEC-050 :**
- l'accès à l'espace bailleur et les nouvelles opérations depuis le compte sont bloqués tant que la suspension est active ;
- la suspension ne provoque pas le retrait automatique de toutes les annonces ;
- ZEYNA examine individuellement les annonces selon DEC-016 ;
- toute annonce inexacte, indisponible ou présentant un risque sérieux est retirée immédiatement ;
- une annonce n'est pas retirée du seul fait de la suspension du compte ; son maintien reste soumis aux contrôles et à la décision de ZEYNA selon DEC-016.

**Précisions toujours à arbitrer :**
- motifs normalisés, rôle habilité et procédure de décision ;
- notification du bailleur et informations communicables ;
- conditions et habilitations de réactivation ;
- modalités pratiques des demandes successives ; délai, canal, contenu, issues, notifications et solution en l'absence d'un autre membre habilité pour le réexamen décidé par DEC-052.

### 2.4 Validations nécessaires pour OPEN-004

1. Confirmer la séparation entre demande de validation et compte bailleur.
2. **Décidé — DEC-051 :** une nouvelle demande est permise après refus si la situation a évolué ou si des informations complémentaires sont apportées ; elle reçoit un nouvel identifiant et l'ancien dossier est conservé.
3. **Décidé — DEC-052 :** une demande unique de réexamen motivé peut être déposée contre une décision de refus ; elle est examinée par un autre membre ZEYNA habilité lorsque cela est possible. Définir les modalités de dépôt, les issues et le traitement de l'indisponibilité d'un autre examinateur.
4. **Décidé — DEC-050 :** la suspension bloque l'accès et les nouvelles opérations du compte.
5. **Décidé — DEC-050 :** les annonces sont examinées individuellement ; aucun retrait automatique global n'est appliqué, et les critères de retrait immédiat de DEC-016 restent obligatoires.
6. Déterminer les motifs normalisés, les habilitations et notifications de suspension, les conditions de réactivation, ainsi que les modalités encore ouvertes du réexamen prévu par DEC-052.

## 3. Refus d'une demande de visite — VIS-OPEN-03

**Règle validée — DEC-053 :** le bailleur peut refuser une demande sans proposer de créneau, mais transmet obligatoirement sa réponse à ZEYNA avec un motif. Le bailleur ne communique jamais directement ce refus à l'étudiant.

ZEYNA examine le motif, décide de l'information utile à communiquer à l'étudiant et peut le reformuler. Le motif interne n'est pas transmis automatiquement mot pour mot. Aucune note interne, donnée personnelle ou confidentielle, ni appréciation discriminatoire ne doit être communiquée. L'auteur, la date, le motif interne, le motif communiqué, la décision de clôture et la notification sont conservés dans l'historique.

Le code de statut proposé `DECLINED` ne s'applique qu'après décision de ZEYNA de clôturer la demande. Il reste à confirmer comme valeur définitive de l'énumération des statuts.

**Séparer le refus de l'indisponibilité :**
- `DECLINED` : le refus porte sur la demande de visite considérée ; le logement peut rester disponible.
- `PROPERTY_UNAVAILABLE` : le logement lui-même n'est plus disponible pour une visite ou une mise en location.

**Motifs à envisager — liste non validée :**
- impossibilité d'organiser une visite sur la période demandée ;
- indisponibilité temporaire du bailleur ;
- demande incomplète ou ne pouvant pas être traitée ;
- autre motif, avec commentaire obligatoire.

Un motif ne doit pas exposer à l'étudiant des informations personnelles, une appréciation discriminatoire ou une note interne du bailleur ou de ZEYNA. La liste définitive des motifs, les formulations types et les précisions d'habilitation de clôture restent à spécifier dans VIS-OPEN-03.

## 4. Annulation et replanification — VIS-OPEN-06

**Recommandation centrale : distinguer l'annulation d'un créneau de l'annulation de la demande entière.**

### 4.1 Annulation par l'étudiant

- L'étudiant informe ZEYNA, jamais le bailleur directement.
- Avant la confirmation d'un créneau, ZEYNA enregistre l'annulation et clôture la demande si l'étudiant ne souhaite plus visiter.
- Après confirmation, ZEYNA informe le bailleur et enregistre l'annulation du rendez-vous.
- La demande ne passe à l'état terminal `CANCELLED` que si l'étudiant abandonne effectivement la demande, et non simplement parce qu'un créneau précis doit être remplacé.

### 4.2 Annulation ou indisponibilité signalée par le bailleur

- Le bailleur informe ZEYNA.
- Si un autre créneau peut être proposé et que le demandeur souhaite poursuivre, la demande revient à la négociation des créneaux.
- Si aucune alternative n'est possible ou si la demande ne peut plus être poursuivie, ZEYNA clôture la demande avec le motif approprié.
- Si le logement lui-même n'est plus disponible, utiliser `PROPERTY_UNAVAILABLE`, et non une simple annulation de créneau.

### 4.3 Règles communes recommandées

- Toute annulation est horodatée et attribuée à son initiateur.
- ZEYNA relaie l'information à l'autre partie et conserve le résultat de la notification.
- Les motifs et les notes internes sont séparés des informations visibles par le demandeur.
- Une demande clôturée n'est pas rouverte silencieusement ; une nouvelle organisation de visite doit être explicitement enregistrée et historisée selon une règle à définir.
- Les délais, frais éventuels et conséquences d'une annulation tardive ne sont pas définis par les documents actuels ; aucune pénalité ne doit être inventée pour la V1.0.

## 5. Délais de réponse et relances — VIS-OPEN-05

Aucun délai de réponse du bailleur, du demandeur ou de traitement des visites n'est actuellement approuvé. Les délais de modération des annonces de DEC-012 ne doivent pas être appliqués automatiquement aux visites.

### Proposition opérationnelle à tester pour le MVP

| Événement | Cible proposée | Relance proposée | En cas de dépassement |
|---|---:|---|---|
| Première prise en charge par ZEYNA | 1 jour ouvrable | Alerte interne avant échéance | Escalade interne ; aucune clôture automatique. |
| Première réponse du bailleur après relais | 2 jours ouvrables | Une relance après 1 jour ouvrable | Escalade à ZEYNA ; la demande reste en attente jusqu'à une décision humaine. |
| Réponse de l'étudiant à un créneau proposé | 2 jours ouvrables | Une relance après 1 jour ouvrable | ZEYNA tente de recontacter le demandeur ; aucune annulation automatique. |
| Confirmation finale d'un créneau par le bailleur | 1 jour ouvrable | Une relance avant échéance si le créneau approche | ZEYNA recherche un autre créneau ; aucune confirmation implicite. |

Ces valeurs sont des cibles de service proposées, et non des délais déjà décidés. Elles nécessitent notamment de préciser :
- le calendrier des jours ouvrables et les heures de coupure ;
- les horaires de fonctionnement et les périodes sans traitement ;
- les canaux de notification réellement disponibles ;
- le sort d'une demande restée sans réponse après les relances ;
- les modalités de contact d'un visiteur qui n'a pas créé de compte étudiant.

**Recommandation de principe :** un silence ne vaut ni acceptation, ni refus, ni confirmation de rendez-vous. Toute clôture pour absence de réponse doit être une décision explicite de ZEYNA, historisée et communiquée.

## 6. Effets sur les diagrammes d'état

Après validation des propositions :
- le diagramme du compte bailleur sera corrigé pour distinguer les états de la demande et ceux du compte activé ;
- le diagramme de visite précisera les transitions de refus, d'annulation et de retour à la négociation lorsqu'un créneau est remplacé ;
- les délais deviendront des règles de gestion et d'échéance, sans créer artificiellement un état métier pour chaque relance ;
- les décisions validées seront ajoutées au journal des décisions avec leurs références `DEC-NNN`.

Les règles acceptées sont reflétées dans les diagrammes et reliées à leur DEC. Les autres propositions ne deviennent pas normatives tant que leur arbitrage correspondant n'a pas été approuvé.

## 7. Références

- [Périmètre MVP V1.0 — PER-MVP-001](./perimetre-mvp-v1.md)
- [Journal des décisions](./decision-log.md)
- [Points à arbitrer](../02-specifications/points-a-arbitrer.md)
- [Processus métier — Demande et organisation d'une visite](../02-specifications/processus-demande-visite.md)
- [Processus métier — Dépôt, vérification et publication d'une annonce](../02-specifications/processus-publication-annonce.md)
- [Diagrammes UML](../03-modelisation/uml/README.md)
