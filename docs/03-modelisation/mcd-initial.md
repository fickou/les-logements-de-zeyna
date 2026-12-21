# MCD initial — Les Logements de ZEYNA

**Référence :** MCD-001  
**Version :** 0.2 — revue de cohérence et retrait des cardinalités non établies  
**Date :** 21 décembre 2026  
**Statut :** Brouillon revu — seules les cardinalités considérées comme établies sont tracées ; plusieurs relations conceptuelles restent hors diagramme dans l'attente de leur arbitrage  
**Source :** MOD-MET-001, DEC-001 à DEC-048 et spécifications métier associées

## 1. Objectif et limites

Ce premier modèle conceptuel de données (MCD) matérialise uniquement les relations dont les règles métier sont suffisamment établies pour être représentées sans nouvelle décision.

Les relations encore incertaines sont volontairement exclues du diagramme et restent suivies dans OPEN-031 ou OPEN-032. Le présent document ne constitue donc ni un MCD exhaustif ni un schéma physique de base de données. Il ne fixe pas les attributs, types SQL, clés techniques, index ou contraintes d'implémentation.

## 2. Diagramme conceptuel partiel

```mermaid
erDiagram
    ENSEMBLE_IMMOBILIER o|--|{ BATIMENT : regroupe
    BATIMENT ||--|{ LOGEMENT : contient

    LOGEMENT ||--o{ ANNONCE : concerne
    ANNONCE ||--|{ VERSION_ANNONCE : versionne
    VERSION_ANNONCE ||--o{ PHOTO_ANNONCE : illustre

    PROFIL_ETUDIANT ||--o{ DEMANDE_LOCATION : depose
    LOGEMENT ||--o{ DEMANDE_LOCATION : cible

    GROUPE_CANDIDATURE_COLOCATION ||--o{ PARTICIPANT_GROUPE_CANDIDATURE : conserve

    GROUPE_CANDIDATURE_COLOCATION ||--o{ RECONFIRMATION_COMPOSITION_GROUPE : declenche
    GROUPE_CANDIDATURE_COLOCATION ||--o{ ARBITRAGE_GROUPE_COLOCATION : fait_arbitrer
    ARBITRAGE_GROUPE_COLOCATION ||--o{ NOTIFICATION_ARBITRAGE_GROUPE : notifie
    ARBITRAGE_GROUPE_COLOCATION ||--o{ DEMANDE_REEXAMEN_ARBITRAGE_GROUPE : peut_etre_conteste

    CONTRAT_BAIL ||--|{ SIGNATURE : recoit
    PARTIE_CONTRACTANTE ||--o{ SIGNATURE : signe
```

## 3. Règles de lecture et contraintes métier

### 3.1 Logements et annonces

- Un bâtiment appartient à zéro ou un ensemble immobilier. Un ensemble immobilier regroupe au moins deux bâtiments ; cette cardinalité minimale de deux est une contrainte métier complémentaire à la notation graphique.
- Chaque logement est rattaché à un seul bâtiment ; un bâtiment regroupe une ou plusieurs unités locatives.
- Chaque annonce concerne un seul logement. Un logement peut avoir plusieurs annonces successives, mais une seule annonce au maximum peut être publiée à un instant donné (DEC-036).
- Une annonce possède au moins une version ; une version peut être illustrée par zéro à plusieurs photos. Les versions successives ne s'écrasent pas.

### 3.2 Demandes et colocation

- Chaque demande de location appartient à un seul étudiant et cible un seul logement.
- Un étudiant peut déposer plusieurs demandes pour des logements différents, mais ne peut avoir qu'une demande active par logement (DEC-025).
- Un groupe de colocation rassemble des demandes individuelles portant sur le même logement (DEC-040). Le fait qu'un groupe se rapporte à un seul logement est établi ; le nombre de groupes pouvant être rattachés à un même logement et leur éventuel chevauchement restent à clarifier, ils ne sont donc pas représentés par une cardinalité dans le diagramme.
- Une demande individuelle peut être associée à une participation de groupe sans être fusionnée avec les autres demandes. Le nombre de participations historiques qu'une demande peut avoir, notamment en cas de changements successifs de groupe, n'est pas encore arbitré ; cette association est volontairement absente du diagramme.
- Un groupe actif comprend au moins deux étudiants participants. Les participations terminées restent conservées pour l'historique ; le groupe peut donc conserver des participants inactifs après un retrait, un refus ou une clôture (DEC-041).

### 3.3 Reconfirmation, arbitrage et réexamen

- Les événements de reconfirmation sont rattachés à un seul groupe et sont individualisés par destinataire. Le destinataire peut être un étudiant concerné ou le bailleur ; la modélisation détaillée de ce lien polymorphe reste à préciser.
- Un groupe peut faire l'objet de plusieurs arbitrages historisés ; chaque arbitrage porte sur un seul groupe.
- Chaque notification d'arbitrage est rattachée à un arbitrage et conserve le destinataire, le canal, le contenu et les résultats d'envoi/lecture selon DEC-047.
- Chaque demande de réexamen porte sur un seul arbitrage. Un arbitrage peut ne faire l'objet d'aucune contestation ou en recevoir plusieurs ; les demandes et décisions de réexamen restent historisées (DEC-048).
- Le silence ne constitue jamais un accord, un refus ou un retrait. Les arbitrages et réexamens ne modifient pas automatiquement les demandes individuelles.

### 3.4 Dossier contractuel et contrat

- Le processus métier prévoit le passage vers un dossier contractuel à partir d'une demande individuelle ou d'un groupe de colocation confirmé.
- Le dossier est issu de l'un ou de l'autre parcours, jamais des deux à la fois, mais les cardinalités, les possibilités de reprise après interruption et le lien dossier–contrat restent à confirmer. Ces relations ne figurent donc pas encore dans le diagramme.
- Un contrat reçoit les signatures de ses parties contractantes. Le contrat doit comprendre la signature du bailleur et d'au moins un étudiant locataire ; en colocation, chaque étudiant désigné comme locataire signataire signe individuellement (DEC-039).

## 4. Éléments volontairement laissés hors de ce MCD

Les éléments suivants ne sont pas tranchés et ne sont donc pas représentés comme des relations validées :

- co-gestion d'une annonce par plusieurs bailleurs ou mandataires ;
- cardinalités, chevauchements de périodes et portée des mandats ;
- nombre de visiteurs par demande de visite, multiplicité des rendez-vous et preuve de visite réalisée ;
- relation exacte entre une demande de visite et une demande de location ;
- cardinalité des groupes de colocation par logement et éventuel chevauchement de groupes ;
- nombre de participations historiques d'une même demande de location dans des groupes successifs ;
- cardinalité et reprise éventuelle des dossiers contractuels après interruption, caractère exclusif des liens d'origine et relation dossier–contrat ;
- modélisation des renouvellements, avenants et contrats successifs ;
- liens détaillés entre paiements, échéances, paiements partiels ou groupés, reversements et cautions ;
- répartition des obligations financières entre colocataires et effets d'un départ/remplacement ;
- lien exclusif ou non d'une réclamation à une visite ou une location ;
- rattachement des destinataires polymorphes des notifications et événements de reconfirmation ;
- règles détaillées de RBAC, de journalisation et d'audit.

Ces sujets restent ouverts dans OPEN-031 et OPEN-032. Leur absence du diagramme ne vaut ni rejet ni décision. Les liens dossier–demande/groupe et dossier–contrat sont décrits fonctionnellement, mais leurs cardinalités ne sont pas encore représentées comme acquises.

## 5. Résultat de la première revue de cohérence

La revue confirme que les relations EnsembleImmobilier–Bâtiment, Bâtiment–Logement, Logement–Annonce, Annonce–VersionAnnonce, VersionAnnonce–PhotoAnnonce, ProfilEtudiant–DemandeLocation, Logement–DemandeLocation, Groupe–Participant, Groupe–Reconfirmation, Groupe–Arbitrage, Arbitrage–Notification, Arbitrage–DemandeReexamen et Contrat–Signature peuvent rester représentées dans ce périmètre de travail, sous réserve des contraintes complémentaires précisées dans les sections précédentes.

Les cardinalités non établies ont été retirées du diagramme et reportées dans OPEN-031 : groupe–logement (nombre de groupes par logement), demande–participation de groupe (historique des appartenances) et les liens vers le dossier contractuel. Cette correction évite de présenter des hypothèses de cardinalité comme des décisions métier.

Le MCD-001 v0.2 reste un brouillon partiel à relire et valider. Après validation de son périmètre et des relations représentées, un MLD limité aux éléments confirmés pourra être préparé sans attendre la résolution de tous les autres points.

## 6. Références

- [Modèle métier initial](./modele-metier-initial.md)
- [Points à arbitrer](../02-specifications/points-a-arbitrer.md)
- [Journal des décisions](../01-cadrage/decision-log.md)
- [Processus de demande de location](../02-specifications/processus-demande-location.md)
- [Processus contractuel](../02-specifications/processus-contractuel-location.md)
