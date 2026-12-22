# Processus du tableau de bord administrateur et de la navigation — MVP V1.0

**Référence :** SPEC-ADM-001  
**Version :** 1.0 — analyse des écrans ADM-00 et ADM-08  
**Date :** 22 décembre 2026  
**Statut :** Spécification proposée ; règles de calcul et destinations de navigation restant à arbitrer  
**Branche :** `docs/visit-request-workflow`

## 1. Objectif et écrans examinés

Cette spécification décrit le tableau de bord de pilotage interne et la navigation administrateur. Le périmètre observé comprend :

- Desktop — ADM-00 « Tableau de bord » ;
- Desktop — ADM-00 « Tableau de bord — Rien à traiter » ;
- Tablette — ADM-00 « Tableau de bord » ;
- Mobile — ADM-00 « Tableau de bord » ;
- Tablette et Mobile — ADM-08 « Menu ».

Sur Desktop, le tableau de bord utilise un menu latéral. Sur Tablette et Mobile, l'en-tête expose un accès au menu ADM-08, doté d'une barre de titre, d'une action de fermeture et d'un composant de navigation commun.

## 2. Structure du tableau de bord ADM-00

### 2.1 En-tête

L'écran présente un titre, un compteur/indicateur de synthèse, la date et une phrase qui contextualise la charge de traitement. L'exemple Desktop indique « Jeudi 10 décembre · voici ce qui demande votre attention » ; la variante vide indique « rien ne demande votre attention ».

La date et les valeurs visibles sont des données illustratives du prototype. La source de date, le fuseau de référence et l'instant de calcul des statistiques restent à définir.

### 2.2 Cartes « À traiter »

Cinq cartes transversales sont affichées :

| Carte | Exemple de données visible | Données métier sources pressenties |
|---|---|---|
| Bailleurs et comptes | 3 ; plus ancienne : 4 jours | DEMANDE_BAILLEUR, REEXAMEN_DEMANDE_BAILLEUR |
| Logements à vérifier | 4 ; dont 2 sans marge définie | ANNONCE, VERSION_ANNONCE, DECISION_MODERATION, CONTROLE_LOYER |
| Demandes de visite | 7 ; dont 2 à traiter et 2 à relancer | DEMANDE_VISITE, CRENEAU_VISITE, ECHANGE_MEDIATION |
| Locations | 2 ; demandes à valider | DEMANDE_LOCATION, DECISION_DEMANDE_LOCATION, LOCATION |
| Réclamations | 2 ; plus ancienne : 1 jour | RECLAMATION |

Les cartes disposent d'un lien « Ouvrir » vers le module concerné. Les données des cartes sont des agrégats de lecture ; elles ne constituent pas des enregistrements autonomes.

La variante « Rien à traiter » est importante : les cartes bailleurs/comptes, logements, locations et réclamations affichent zéro, tandis que la carte visites affiche encore trois demandes, avec zéro à traiter et zéro à relancer. Le volume global d'un module ne peut donc pas être interprété automatiquement comme le nombre d'actions en attente.

Les formules exactes des compteurs, les statuts inclus et la définition des sous-compteurs ne sont pas donnés dans Figma. Ils restent dans OPEN-047.

### 2.3 Priorités du jour

La liste « Priorités du jour » mélange des éléments provenant de plusieurs domaines. Les exemples Desktop observés sont :

| Ancienneté affichée | Élément | Contexte |
|---|---|---|
| 4 jours | Demande de Ndèye Ba · Léona | Compte bailleur en cours d'étude |
| 3 jours | Demande ZY-0409 | Visite sans réponse du bailleur |
| 2 jours | Demande ZY-0418 | Visite sans réponse de l'étudiant |
| 2 jours | Demande d'Awa Diop · Sanar | Compte bailleur reçu |
| 1 jour | Chambre meublée à Sanar | Logement avec marge à définir |
| 1 jour | Demande ZY-0421 | Créneaux à envoyer au bailleur |

Les lignes incluent une action contextuelle (étudier, relancer, vérifier ou relayer). Les noms de groupes et variantes des composants ne suffisent pas à déterminer les règles de classement. L'exemple est présenté dans l'ordre décroissant de l'ancienneté visible, mais aucune règle de tri ne doit être figée sur la seule base de cet exemple.

Ces lignes restent des références vers les objets de leur domaine source. Le MCD ne crée pas de table générique PRIORITE ou TACHE pour les représenter.

### 2.4 Visites planifiées

Le panneau « Visites planifiées » affiche un créneau, un logement et une référence de demande. Trois exemples de visites sont visibles dans les variantes examinées.

La source conceptuelle est la demande de visite et son créneau associé. Le panneau ne crée pas une seconde planification et ne modifie pas le créneau.

La plage d'affichage (jour courant, prochains jours, nombre maximal de visites), les règles d'annulation, les statuts à inclure et le fuseau horaire ne sont pas indiqués dans la maquette.

### 2.5 Points d'attention

Deux exemples sont présentés :
- une visite est planifiée sur un logement qui est devenu indisponible ; l'étudiant doit être prévenu ;
- des logements en vérification n'ont pas de marge définie ; deux annonces ne peuvent pas être publiées.

Ces alertes sont des constats transversaux calculés à partir des états et relations des domaines concernés. L'écran ne montre pas un cycle autonome de création, assignation, acquittement, clôture ou archivage des alertes.

La variante « Rien à traiter » affiche « Aucune alerte de cohérence ». Le fait de présenter l'alerte sur le tableau de bord ne signifie donc pas qu'une entité ALERTE doit être créée dans le MCD. La nécessité de conserver un accusé de prise en charge ou un historique d'alerte reste ouverte dans OPEN-047.

## 3. Adaptation responsive

Le contenu métier du tableau de bord est conservé entre Desktop, Tablette et Mobile :
- Desktop affiche les cartes sur une rangée et répartit les priorités et le suivi en deux colonnes ;
- Tablette réorganise le contenu dans une liste verticale ;
- Mobile présente les cinq cartes en grille sur deux colonnes, puis les priorités, les visites planifiées et les points d'attention en sections verticales ;
- les lignes de priorité et les alertes adaptent leurs dimensions pour conserver l'action associée.

L'état vide « Rien à traiter » est identifié sur Desktop ; aucun état vide spécifique Tablette ou Mobile n'a été identifié dans les pages consultées.

## 4. Navigation administrateur ADM-08

Le composant commun de navigation expose cinq groupes :

| Groupe | Entrées visibles |
|---|---|
| PILOTAGE | Tableau de bord |
| OPÉRATIONS | Bailleurs et comptes ; Logements ; Demandes de visite ; Locations |
| FINANCE | Prix et marges ; Paiements et caution ; Suivi financier |
| SUPPORT | Réclamations et incidents ; Notifications |
| ADMINISTRATION | Utilisateurs et rôles ; Journal d'audit ; Paramètres |

Le panneau utilisateur affiche le nom, le rôle et le lien « Se déconnecter ». Certains modules possèdent des compteurs ; la maquette ne montre pas un compteur sur chaque entrée.

### 4.1 Destinations reconnues dans le fichier Figma

Les libellés Bailleurs et comptes, Logements, Demandes de visite, Locations, Prix et marges, Paiements et caution, Réclamations et incidents et Notifications renvoient à des modules possédant des écrans fonctionnels repérés dans l'inventaire (notamment ADM-01 à ADM-07 et ADM-09 à ADM-14).

### 4.2 Destinations à clarifier

Aucun écran fonctionnel correspondant n'a été identifié pour :
- Suivi financier ;
- Utilisateurs et rôles ;
- Journal d'audit ;
- Paramètres.

Leur présence dans le menu ne permet pas de déduire les formulaires, entités ou règles associées. Ces destinations sont enregistrées dans OPEN-048. Il faudra confirmer si elles renvoient à des vues existantes non identifiées, à des écrans absents du fichier de maquette ou à des fonctions reportées.

Le menu n'introduit pas de rôle interne supplémentaire. Le type de rôle reste ADMINISTRATEUR conformément à DEC-056/057 ; l'écran de navigation ne documente pas de permissions distinctes entre plusieurs titulaires de ce rôle.

## 5. Conséquences sur le modèle conceptuel

Le MCD version 2.5 reste à **52 entités**. Aucun objet de persistance spécifique au tableau de bord ou au menu n'est ajouté.

| Élément d'interface | Source MCD |
|---|---|
| Comptes bailleurs à étudier | DEMANDE_BAILLEUR et historique associé |
| Logements/annonces à vérifier | ANNONCE, VERSION_ANNONCE, DECISION_MODERATION, contrôles de prix |
| Visites à traiter ou relancer | DEMANDE_VISITE, CRENEAU_VISITE, ECHANGE_MEDIATION |
| Demandes locatives à valider | DEMANDE_LOCATION, DECISION_DEMANDE_LOCATION |
| Réclamations à traiter | RECLAMATION |
| Visites programmées | DEMANDE_VISITE, CRENEAU_VISITE |
| Historique des actions liées aux dossiers | EVENEMENT_METIER et entités d'historique propres aux domaines |
| Navigation | Aucun objet métier dédié |

Le tableau de bord doit être réalisé par agrégation des dossiers sources. Les valeurs affichées ne doivent pas être dupliquées dans une table de synthèse comme source de vérité. Les liens d'action doivent ouvrir le domaine métier qui porte la donnée ; la modification de l'état est réalisée dans ce domaine.

Une éventuelle tâche générique, une alerte persistée ou une affectation de traitement nécessiterait des règles et un cycle de vie propres, absents des écrans examinés. Aucun de ces objets n'est ajouté dans la V1.0 à ce stade.

## 6. Points restant à arbitrer

### OPEN-047 — Calcul et priorisation

Définir :
- la formule de chaque compteur et les statuts inclus ;
- la signification de « plus ancienne » et l'horloge de référence ;
- les sous-compteurs « à traiter » et « à relancer » ;
- les critères et l'ordre de priorité ;
- les règles, seuils et événements déclenchant les alertes ;
- la période de visites futures affichée et le nombre maximal de lignes ;
- le rafraîchissement des données ;
- l'éventuelle prise en charge, assignation et clôture d'une alerte, si son cycle doit être conservé.

### OPEN-048 — Destinations de navigation

Confirmer la destination de Suivi financier, Utilisateurs et rôles, Journal d'audit et Paramètres. Ne pas créer de nouvelles pages ou entités métier avant cette clarification.

## 7. Références et documents liés

- [MCD MVP complet — version 2.5](../03-modelisation/mcd-mvp-complet-v1.md)
- [Diagramme UML — révision 2.5](../03-modelisation/uml/08-mcd-mvp-complet-v1.puml)
- [Registre des points à arbitrer](./points-a-arbitrer.md)
- [Processus des notifications et historique](./processus-notifications-et-historique.md)
- [Processus des demandes de location et attribution](./processus-demande-location-et-attribution.md)
- [Processus de location, contrat et échéancier](./processus-location-contrat-et-echeancier.md)
- [Processus des réclamations et incidents](./processus-reclamations-et-incidents.md)

## 8. Limites

Cette spécification ne décide pas les algorithmes de priorisation, les seuils d'alerte, les règles de rafraîchissement, les destinations non documentées ou le besoin d'un cycle persistant des alertes et tâches. Elle ne crée aucune table de synthèse ou d'administration absente des maquettes.

Aucun MLD, schéma PostgreSQL, modèle Prisma ou endpoint OpenAPI ne doit être généré sur la seule base de cette proposition.
