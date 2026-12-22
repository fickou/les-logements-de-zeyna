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
| OPEN-008 | Coordonnées ZEYNA | Quels téléphone, adresse e-mail et horaires officiels afficher dans les pages publiques et les notifications ? | Site public |
| OPEN-009 | Responsive back-office | Quelles actions du back-office doivent être pleinement opérables sur tablette et mobile selon les écrans Figma disponibles ? | Responsive |
| OPEN-010 | Habilitations internes | Résolu par DEC-056/057 : un seul type de rôle ADMINISTRATEUR, attribuable à plusieurs membres avec un compte personnel chacun ; mêmes permissions internes pour tous les titulaires actifs du rôle. Les obligations de double validation restent couvertes par OPEN-045. | Sécurité, back-office |
| OPEN-012 | Formulaire de demande de visite | Quel comportement appliquer si le champ de nom ou une autre donnée requise est vide dans la fiche logement ? | Formulaire public |
| OPEN-013 | Médiation ZEYNA | Quels canaux manuels sont utilisés par ZEYNA pour recevoir et relayer les réponses (e-mail, téléphone ou autre canal réellement disponible), et quelles coordonnées sont visibles ? | Organisation des visites |
| OPEN-015 | Rattachement e-mail | Quelles procédures appliquer à une adresse inaccessible ou modifiée et à plusieurs demandes associées à une même adresse ? Les contrôles de code et de sécurité de base suivent DEC-005 à DEC-010. | Inscription, sécurité |
| OPEN-016 | Droit à proposer un logement | DEC-011 définit déjà les trois situations et les familles de pièces à examiner : propriétaire (identité + preuve officielle de propriété), titulaire d'un autre droit (identité + preuve que ce droit autorise la mise en location), représentant (identité du représentant + preuve du droit du mandant + mandat écrit vérifiable). Restent à fixer les pièces exactes recevables, les contrôles auprès des émetteurs, la validité/actualité et la conservation légale. L'application V1.0 conserve la trace du contrôle sans stocker les copies sensibles. | Validation bailleur et conformité documentaire |
| OPEN-017 | Délais de modération | Comment appliquer concrètement les objectifs de prise en charge et de décision de DEC-012 (calendrier des jours ouvrables et suivi manuel) ? | Traitement des annonces |
| OPEN-018 | Photos d'annonce | Quels profils techniques définitifs de redimensionnement et de compression utiliser pour les variantes d'affichage prévues par DEC-013 ? | Dépôt et catalogue |
| OPEN-019 | Contrôle du prix et assiette de la caution | Quelles sources et quels critères simples permettent d'appliquer DEC-014 lorsque les références sont limitées ? Confirmer aussi l'assiette de contrôle de la caution (loyer bailleur ou loyer affiché incluant la marge), le régime applicable selon le bail et le traitement des cas au-delà de 500 000 FCFA. | Publication d'annonce, contrôle juridique de la caution |
| OPEN-020 | Conservation et accès | Quelles durées et quels accès appliquer aux photos, versions d'annonces, décisions et journaux minimaux du MVP ? | Données, confidentialité |
| OPEN-021 | Modification d'une annonce publiée | Quels champs publics déclenchent une nouvelle vérification et quels états présenter dans l'interface lors d'une modification ? Les principes sont fixés par DEC-016. | Bailleur, catalogue |

## 2. Questions restantes sur les visites

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| VIS-OPEN-02 | Préférences et ordre des créneaux | LOC-00 annonce que ZEYNA prépare des créneaux ; ADM-06 montre l'envoi de trois créneaux au bailleur ; BAI-03 permet au bailleur d'accepter un créneau choisi ou d'en proposer d'autres ; LOC-02 montre l'étudiant qui choisit un créneau. Déterminer l'ordre des propositions, les acteurs qui sélectionnent et les confirmations nécessaires. | Formulaire, médiation, états |
| VIS-OPEN-03 | Motifs de refus et retrait d'annonce | DEC-053 autorise le refus sans créneau. BAI-03 montre trois motifs (logement plus disponible, aucun créneau ne convient, autre raison), un message facultatif et une option demandant aussi le retrait de l'annonce. Confirmer les motifs définitifs, les formulations relayées et l'effet de la demande de retrait sur la publication. | Refus, publication, notifications |
| VIS-OPEN-06 | Annulation | LOC-02 expose l'annulation par l'étudiant. Définir aussi les droits du bailleur et de ZEYNA, notamment après la confirmation d'un créneau ou lorsqu'une visite est déjà planifiée ; préciser motifs, conservation de l'historique et notifications. | États et notifications |
| VIS-OPEN-09 | Demandes multiples et visiteurs | Définir si un même demandeur peut avoir plusieurs demandes actives pour la même version d'annonce, la règle de doublon et si une demande représente une seule personne ou peut couvrir plusieurs visiteurs accompagnants. | Doublons, données, visite |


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
| DATA-OPEN-01 | PUB-03 / AUTH-02 | DEC-005 exige l'e-mail pour rattacher une demande de visite, mais PUB-03 affiche nom, téléphone et message sans champ e-mail. Faut-il ajouter le champ à Figma ? | Demande visite, rattachement | À résoudre avant MLD |
| DATA-OPEN-02 | PRO-01 / PRO-02 | L'e-mail du candidat bailleur est facultatif, tandis que PRO-02 demande un « identifiant » sans préciser s'il s'agit de l'e-mail, du téléphone ou d'un nom d'utilisateur. | Compte bailleur, activation, unicité | À résoudre avant MLD |
| DATA-OPEN-03 | PUB-03 / BAI-04 | La fiche publique affiche les charges et la durée minimale, mais les quatre étapes de dépôt BAI-04 ne montrent pas de champs correspondants. | Version d'annonce, formulaire de dépôt | À résoudre avant de modéliser ces champs |
| DATA-OPEN-04 | BAI-04 — étapes 1 et 2 | Les écrans actuels ne montrent ni sélection/création et réutilisation d'un bâtiment, ni rattachement facultatif à un ensemble immobilier, ni identifiant local de l'unité. Définir les champs et interactions permettant de réutiliser un même bâtiment pour plusieurs logements et de distinguer sans ambiguïté chaque unité (numéro, étage, porte, chambre ou « maison entière »). | Ensemble immobilier, bâtiment, logement, annonce | À résoudre avant MLD et adaptation du formulaire |
| DATA-OPEN-05 | BAI-03 / LOC-02 / ADM-06 | Les écrans ne décrivent pas une séquence cohérente : ADM-06 envoie trois créneaux au bailleur qui en choisit un ; BAI-03 montre l'acceptation d'un créneau déjà choisi ou une contre-proposition ; LOC-02 montre l'étudiant sélectionnant parmi plusieurs créneaux. Déterminer l'origine des créneaux, l'ordre des choix, les confirmations nécessaires et les statuts. | CRENEAU_VISITE, DEMANDE_VISITE | À arbitrer avant MLD |
| DATA-OPEN-06 | PRO-01 / ADM-04 | DEC-051 autorise plusieurs demandes successives après un refus. Comment reconnaître qu'elles concernent le même candidat et conserver leur historique, alors qu'aucun compte bailleur n'est nécessaire avant acceptation ? | Identité du candidat, demandes successives, historique | À résoudre avant MLD |
| DATA-OPEN-07 | PRO-01 / DEC-011 | PRO-01 doit proposer les trois qualités prévues par DEC-011 : propriétaire, titulaire d'un autre droit autorisant la mise en location, représentant mandaté. Si le candidat est représentant, comment recueillir séparément l'identité du propriétaire/titulaire du droit et les informations du mandat ? | Demande bailleur, contrôle du droit, interface PRO-01 | À aligner avant MLD et réalisation du formulaire |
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
| OPEN-035 | Réclamations et incidents | Définir les types exhaustifs, les états, les responsables, les délais, les décisions, la clôture et les conditions de réouverture. | ADM-10, ADM-11 | Cycle de traitement |
| OPEN-036 | Canaux d'entrée d'une réclamation | Confirmer comment ZEYNA reçoit un signalement par WhatsApp, téléphone ou formulaire, et ce qui est enregistré manuellement dans ADM-10. Aucun formulaire étudiant/bailleur absent de Figma n'est supposé exister. | ADM-10 | Saisie et preuve d'origine |
| OPEN-037 | Preuves d'une réclamation | Définir les formats, limites, conservation, droits d'accès et liens possibles entre preuves, visite, annonce ou location. | ADM-10, ADM-11 | Protection et preuve |
| OPEN-038 | Avis post-visite | Figma présente deux choix (« Oui, ça m'intéresse » / « Non, pas pour moi ») et un commentaire facultatif, envoyés à ZEYNA. Aucun affichage d'avis public n'est montré. Confirmer la visibilité exacte (étudiant auteur / équipe ZEYNA / bailleur), les possibilités de correction et la durée de conservation. | LOC-02 | Données et confidentialité |
| OPEN-039 | Confirmation de visite effectuée | Figma affiche l'état « Visite effectuée » et autorise ensuite l'avis, mais ne précise pas quel acteur confirme la réalisation ni par quelle action ou preuve. Définir l'acteur habilité, la date enregistrée et le déclenchement du formulaire d'avis. | LOC-02, ADM-06 | Transition de statut |
| OPEN-040 | Modèles de notification | Définir les modèles obligatoires, variables, conditions d'envoi et habilitations de modification. Les canaux montrés comme actifs sont WhatsApp et e-mail ; SMS reste inactif. | ADM-07 | Contenu et gouvernance |
| OPEN-041 | Résultat d'envoi par canal | Définir les états et accusés de réception propres à WhatsApp et à l'e-mail, les reprises, échecs définitifs et la conservation du journal. | ADM-07 | Fiabilité des communications |
| OPEN-042 | Accès aux outils financiers et locatifs | Résolu par DEC-056/057 : accès réservé aux comptes ayant une affectation ADMINISTRATEUR active. Le rôle unique peut être attribué à plusieurs membres ; aucun profil opérationnel actif n'est cumulable. Les contrôles légaux/comptables restent dans OPEN-045. | ADM-00 à ADM-14 | Accès interne unique en type de rôle ; plusieurs titulaires individuels |
| OPEN-043 | Responsive des écrans Desktop uniquement | ADM-13 (fin de location et restitution de caution) n'a été trouvé que sur Desktop. La liste ADM-14 est présente sur Desktop, Tablette et Mobile, mais le formulaire « Enregistrer un paiement » n'est visible que sur Desktop. ADM-07 et ADM-09 ne disposent pas non plus de variantes Tablette/Mobile identifiées dans le fichier Figma. Définir les adaptations nécessaires ou confirmer le périmètre d'usage sur grand écran avant implémentation. | ADM-07, ADM-09, ADM-13, ADM-14 | Couverture responsive |
| OPEN-044 | Liens du prototype manquants | Créer et valider les enchaînements ADM-09 (locations) et ADM-10/ADM-11 (réclamations), et les relier aux étapes d'entrée et de clôture correspondantes. | ADM-09 à ADM-11 | Continuité du parcours |
| OPEN-045 | Contrôles juridiques et comptables | Valider le cadre des contrats, signatures, encaissements, reversements, cautions, retenues, remboursements, obligations comptables/fiscales et protection des données avant mise en production. | ADM-09 à ADM-14 | Condition de production |
| OPEN-046 | Parcours de changement de profil étudiant vers bailleur | Définir le point d'entrée depuis l'espace étudiant, les champs et confirmations, le suivi du dossier et les états visibles ; le changement ne doit intervenir qu'après acceptation et sur le même compte (DEC-058). | LOC-03, PRO-01, AUTH-01 | Interface et continuité du parcours |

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
- Les écrans ADM-10/11 décrivent une saisie interne par ZEYNA des réclamations reçues par WhatsApp, téléphone ou formulaire.


## 7. Questions de cohérence propres au MCD complet

Ces points ne retirent aucun écran du MVP. Ils concernent la manière de garantir l'intégrité et de ne pas sur-spécifier les données avant le MLD.

| Référence | Sujet | Question à résoudre | Entités concernées | Impact |
|---|---|---|---|---|
| MCD-OPEN-01 | Rapprochement fiable des fiches PERSONNE | DEC-055 fixe déjà un seul COMPTE au maximum par PERSONNE. Quels critères permettent de rapprocher deux fiches PERSONNE sans fusionner à tort des personnes partageant un téléphone, une adresse e-mail ou un nom ? Comment traiter les changements de coordonnées ? | PERSONNE, COMPTE, DEMANDE_BAILLEUR, DEMANDE_VISITE, DEMANDE_LOCATION, RECLAMATION | Unicité et historique d'identité |
| MCD-OPEN-02 | Références aux dossiers métier | Pour les échanges médiatisés et le journal transversal, faut-il des clés étrangères typées, un dossier commun ou des historiques spécialisés par domaine ? Éviter une référence polymorphe impossible à contrôler par FK. | ECHANGE_MEDIATION, EVENEMENT_METIER | Intégrité référentielle du MLD |
| MCD-OPEN-03 | Dossier documentaire de candidature locative | Les pièces de dossier sont-elles réellement exigées dans la V1.0 ? Lesquelles, à quelles étapes et selon quelles durées de conservation ? | DEMANDE_LOCATION, PIECE_DEMANDE_LOCATION | Entité et attributs conditionnels |
| MCD-OPEN-04 | Paiement direct au bailleur | Quelle information et quelle preuve suffisent pour marquer une échéance payée lorsque la marge sur le loyer est nulle sans créer de mouvement d'encaissement ZEYNA ? | ECHEANCE_LOYER, DECLARATION_PAIEMENT_DIRECT | Statut de l'échéance et preuve |
| MCD-OPEN-05 | Échéancier légal de caution | Comment représenter l'échéancier effectivement applicable au contrat et les éventuelles dérogations ou régimes différents, une fois la validation juridique effectuée ? | CAUTION_LOCATION, ECHEANCE_CAUTION, MOUVEMENT_FINANCIER | Cardinalités et calculs de caution |
| MCD-OPEN-06 | Contexte principal d'une réclamation | Une réclamation peut-elle être reliée à plusieurs objets (par exemple visite et location) ou à un seul objet principal ? La maquette suggère un seul lien à la fois. | RECLAMATION, DEMANDE_VISITE, ANNONCE, LOCATION | Cardinalité de rattachement |
| MCD-OPEN-07 | Profil opérationnel et rôles internes | **Résolu par DEC-057 :** un seul type de rôle ADMINISTRATEUR peut être affecté à plusieurs membres, chacun avec son propre compte ; pas de cumul avec un profil opérationnel actif. | COMPTE, PROFIL_COMPTE, ROLE_INTERNE, AFFECTATION_ROLE_INTERNE | Affectations historisées et exclusivité des classifications |
| MCD-OPEN-08 | Contreparties des mouvements financiers | Comment représenter proprement ZEYNA comme partie interne d'un mouvement ainsi que la personne externe source/destinataire, sans référence polymorphe non contrôlée ? | MOUVEMENT_FINANCIER, PERSONNE, COMPTE | Intégrité et audit des mouvements |
| MCD-OPEN-09 | Nature du titulaire du droit sur le logement | Le titulaire du droit doit-il toujours être une personne physique, ou faut-il représenter aussi une personne morale (société, association) ou une situation collective (indivision, succession) ? Définir la représentation de son identité et du mandataire sans réduire ces cas à une PERSONNE physique. | PERSONNE, CONTROLE_DROIT_PROPOSITION, JUSTIFICATIF_DROIT_PROPOSITION | Modèle du titulaire du droit et mandat |


Les MCD-OPEN-01 à MCD-OPEN-06, MCD-OPEN-08 et MCD-OPEN-09 doivent être résolus avant de figer les clés, contraintes et associations correspondantes dans le MLD. MCD-OPEN-07 est résolu par DEC-057.


## 8. Arbitrages complémentaires sur la tarification et les flux financiers

Ces points ne remettent pas en cause les règles déjà établies : la marge de loyer est un montant fixe mensuel défini par ZEYNA ; la marge sur caution est également appliquée en montant distinct selon DEC-059 ; la caution passe toujours par ZEYNA. Ils isolent les ambiguïtés restant à résoudre dans le périmètre financier.

| Référence | Sujet | Question à résoudre | Impact | État |
|---|---|---|---|---|
| FIN-OPEN-02 | Périmètre des encaissements et reversements de la V1.0 | PER-MVP-001 et SPEC-FIN-001 incluent les encaissements, reversements et mouvements de caution dans les parcours du MVP, tandis que DEC-014 contient la phrase « aucun encaissement ni reversement n'est réalisé dans le MVP ». Confirmer si cette phrase vise uniquement l'étape de publication ou si elle exclut réellement les opérations financières du MVP ; mettre ensuite les documents en cohérence. Dans tous les cas, aucune collecte réelle de fonds n'est activée avant les validations OPEN-045. | PER-MVP-001, DEC-014, SPEC-FIN-001, MCD, ADM-12 à ADM-14 | À résoudre avant l'implémentation des flux financiers |

**Mise à jour :** FIN-OPEN-01 est résolu par DEC-059. La marge ZEYNA est bien appliquée à la caution ; elle est séparée de la caution de base et n'est pas restituée. La qualification juridique et l'assiette réglementaire de la caution restent suivies dans OPEN-019 et OPEN-045.