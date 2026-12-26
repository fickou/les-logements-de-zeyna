# Processus du tableau de bord administrateur et de la navigation — MVP V1.0

**Référence :** SPEC-ADM-002  
**Version :** 2.0  
**Date :** 22 décembre 2026  
**Statut :** Validée pour la modélisation.  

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

Les valeurs sont illustratives ; dates et calculs suivent le fuseau Africa/Dakar, à l’affichage.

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

Les formules sont fixées à la section 6.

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

Sont affichés les créneaux confirmés des 7 prochains jours, 5 au plus.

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

## 4. Navigation ADM-08

| Groupe | Entrées |
|---|---|
| Pilotage | Tableau de bord |
| Opérations | Bailleurs et comptes ; Logements ; Demandes de visite ; Locations |
| Finance | Prix et marges ; Paiements et caution |
| Support | Réclamations et incidents ; Notifications |

Suivi financier, Utilisateurs et rôles, Journal d’audit et Paramètres sont retirés de la V1.0 (DEC-091).

## 5. Données
Le tableau de bord est calculé depuis les dossiers sources : aucune entité de tâche, d’alerte ou de synthèse.

## 6. Calculs (DEC-090, DEC-094)

| Carte | Dossiers comptés |
|---|---|
| Bailleurs et comptes | Demandes SOUMISE ou EN_EXAMEN, réexamens à décider |
| Logements à vérifier | Versions en vérification |
| Demandes de visite | NOUVELLE et EN_VERIFICATION ; « à relancer » : en attente d’une partie depuis plus de 48 heures |
| Locations | Demandes de location SOUMISE ou EN_EXAMEN |
| Réclamations | OUVERTE ou EN_COURS |

« Plus ancienne » mesure l’âge depuis la création. Les priorités sont les dix dossiers attendant ZEYNA depuis le plus longtemps. Deux alertes : visite planifiée sur un logement indisponible ; annonce en vérification sans marge définie.
