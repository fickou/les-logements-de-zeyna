# Processus métier — Préparation et signature du contrat de location

**Référence :** SPEC-CON-001  
**Version :** 0.3  
**Statut :** Brouillon de spécification — organisation générale validée par DEC-030, trame et gouvernance du modèle par DEC-031, catégories de pièces et règles de collecte par DEC-032 ; validation juridique complète, critères de validité, modalités de signature et durées de conservation à préciser avant mise en production.  
**Date :** 21 décembre 2026  
**Décisions applicables :** DEC-002, DEC-003, DEC-023, DEC-028, DEC-029, DEC-030, DEC-031 et DEC-032

> Cette spécification décrit le parcours contractuel qui suit le transfert d'une demande de location préparée. Elle distingue l'ouverture du dossier, les vérifications finales, la confirmation des conditions, la préparation du projet, sa validation, la signature et l'archivage. Elle ne constitue pas un modèle de contrat ni un avis juridique.

---

## 1. Objectif et périmètre

Décrire le processus par lequel ZEYNA coordonne la préparation, la validation et la signature du contrat de location entre l'étudiant et le bailleur.

Le processus commence lorsque le dossier issu de `SPEC-LOC-001` atteint le statut **Clôturée — location préparée** conformément à DEC-028. Il se termine lorsque le contrat a été signé par les deux parties, qu'un exemplaire a été remis à chacune et que la version signée et les preuves nécessaires sont conservées selon les règles qui resteront à définir.

Le processus contractuel est distinct :
- du processus de demande de location et de ses dix statuts (DEC-026) ;
- de la réservation temporaire, encadrée séparément par DEC-029 ;
- des processus financiers de loyer et de caution, encadrés par DEC-003 et les arbitrages financiers associés.

Cette spécification formalise l'organisation générale décidée par DEC-030 et la trame fonctionnelle ainsi que la gouvernance du modèle décidées par DEC-031. Elle ne constitue pas un modèle de bail juridiquement validé et ne fixe pas les clauses finales, les pièces précises, les délais de signature ni la méthode de signature.

## 2. Acteurs et responsabilités

### 2.1 Trame du bail et gouvernance du modèle — DEC-031

Le contrat est organisé autour des huit rubriques fonctionnelles suivantes :

| Rubrique | Contenu à prévoir |
|---|---|
| 1. Identification des parties | Identité du bailleur et du locataire ; qualité et pouvoir du représentant éventuel. |
| 2. Désignation du logement | Adresse, description, chambre ou partie privative concernée, dépendances, équipements et parties communes pertinentes. |
| 3. Durée et prise d'effet | Forme et durée juridiquement applicables, date de prise d'effet, renouvellement et références aux conditions de congé/résiliation applicables. |
| 4. Conditions financières | Loyer, charges récupérables et justificatifs, caution, échéances et modalités de paiement, conformément au régime applicable et à DEC-003. |
| 5. Obligations du bailleur | Délivrance, entretien et réparations relevant de sa responsabilité, garanties et obligations légales. |
| 6. Obligations du locataire | Paiement, destination et usage des lieux, entretien courant, menues réparations et autres obligations applicables. |
| 7. État des lieux et annexes | Inventaire et annexes utiles ; l'état des lieux contradictoire d'entrée et de sortie est lié au bail, mais reste un document distinct établi lors des remises/restitutions de clés conformément aux règles applicables. |
| 8. Formalisation et signatures | Date et lieu de conclusion, signatures des parties, exemplaires remis et références documentaires. |

**Gouvernance du modèle**
- ZEYNA maintient un modèle principal centralisé de bail d'habitation, identifié et versionné.
- Chaque version comporte un identifiant, un numéro de version, une date d'effet, un état de validation juridique, l'identité/qualité de l'autorité ou du professionnel validateur et un historique des modifications.
- Chaque projet généré conserve la référence et la version exacte du modèle source. Une mise à jour n'altère jamais rétroactivement un projet généré ou un contrat signé.
- Des variantes, par exemple meublé/non meublé, ne sont créées que si une différence réelle est confirmée et validée juridiquement. Le seul statut étudiant ne justifie pas un bail de durée dérogatoire.
- Aucun modèle ni clause ne peut être activé pour la génération avant une validation juridique explicite, datée et traçable.

**Points de conformité à vérifier**
- Les articles 568, 569 et 571 du COCC consulté couvrent les locaux d'habitation concernés, qualifient les dispositions de la section d'ordre public et prévoient pour les baux concernés une durée de trois ans renouvelable par tacite reconduction ou une durée indéterminée. Aucun bail étudiant de neuf ou dix mois ou autre durée dérogatoire ne doit être généré automatiquement sans analyse juridique préalable de l'applicabilité du texte au type de logement et d'occupation considéré.
- Les articles 572 et 573 du COCC encadrent la fixation du loyer par rapport à l'évaluation de la valeur de l'immeuble et l'exigibilité des charges récupérables sur justification.
- Le décret n° 2023-382 du 24 février 2023 prévoit, pour les baux entrant dans son champ, des baisses de loyer de 15 % jusqu'à 300 000 FCFA par mois, de 10 % entre 300 001 et 500 000 FCFA, et de 5 % au-delà de 500 000 FCFA. Pour les baux dont le loyer mensuel est inférieur ou égal à 500 000 FCFA, la caution ne peut excéder deux mois de loyer ; un mois au plus est payable à l'entrée en jouissance et le reliquat est étalé sur douze mois à raison d'un douzième par mois. Le loyer ne peut être payé à l'avance et est payable à la fin du mois de jouissance. L'article 2 prévoit une exception pour les bailleurs qui continuent d'appliquer les baisses antérieures prévues par la loi n° 2014-03 et peuvent en apporter la preuve. Le champ d'application et cette exception doivent être vérifiés pour chaque situation ; le système ne doit pas appliquer mécaniquement un régime financier sans cette vérification.
- Les articles 581 et 582 du COCC prévoient notamment des obligations relatives aux états des lieux contradictoires à la sortie et à la remise des clés au locataire, ainsi que la remise d'une quittance après paiement ou d'un reçu en cas de paiement partiel.
- La qualification juridique d'un bail d'habitation, d'une chambre, d'un logement meublé, d'une colocation, d'une résidence ou d'une autre forme d'hébergement étudiant doit être confirmée avant d'activer les clauses correspondantes.

La trame ci-dessus est fonctionnelle et ne remplace pas la rédaction ni la validation du modèle par un professionnel du droit sénégalais.



| Acteur | Responsabilités dans le processus |
|---|---|
| Étudiant / futur locataire | Fournit les informations et pièces nécessaires, confirme les conditions, examine le projet et signe le contrat. |
| Bailleur | Fournit les éléments nécessaires sur le logement et sa qualité à louer, confirme les conditions, examine le projet et signe le contrat. |
| Équipe ZEYNA | Ouvre et coordonne le dossier, effectue les contrôles prévus, prépare le projet à partir d'un modèle validé, relaie les échanges, suit les signatures et assure la traçabilité. |
| Plateforme | Gère les versions documentaires, les accès, les notifications et les preuves d'événements selon les règles à spécifier. |

Tous les échanges relationnels et opérationnels entre l'étudiant et le bailleur restent médiatisés par ZEYNA conformément à DEC-002. Le rôle d'intermédiaire de ZEYNA ne fait pas automatiquement d'elle une partie signataire du bail.

### 2.2 Pièces justificatives et éléments de vérification — DEC-032

La collecte est progressive et ne commence pas par une exigence documentaire générale au dépôt de la demande. Les catégories ci-dessous précisent ce qui est nécessaire au dossier contractuel et ce qui dépend de la situation réelle. Elles constituent des règles opérationnelles de vérification par ZEYNA, et non une affirmation selon laquelle chaque pièce serait imposée par la loi pour tout bail.

**Étudiant / futur locataire**
- **Nécessaire avant la préparation finale du contrat :** pièce permettant de vérifier l'identité (carte nationale d'identité, passeport ou autre document légalement reconnu et accepté), ainsi que les coordonnées et informations utiles à l'identification contractuelle. L'adresse de correspondance est recueillie lorsqu'elle est nécessaire ; un justificatif de domicile n'est pas exigé par défaut.
- **Conditionnel :** carte étudiante ou certificat de scolarité si le statut doit être vérifié ou constitue un critère d'accès ; preuve ciblée de ressources ou de prise en charge si la capacité financière doit être examinée ; pièces du garant s'il intervient effectivement, après information de la personne concernée ; documents du représentant légal lorsque la situation juridique le nécessite.
- Aucun relevé bancaire intégral ou dossier familial général n'est demandé par défaut.

**Bailleur**
- **Nécessaire :** vérification de l'identité du bailleur personne physique et document établissant son droit à louer le logement ainsi que l'étendue de ce droit.
- Pour une personne morale, le dossier doit permettre de vérifier son existence et le pouvoir de la personne qui l'engage.
- En cas de représentation, vérifier l'identité du représentant, le droit du mandant sur le logement et un mandat écrit, signé et vérifiable précisant les parties, le logement, la durée et les pouvoirs (proposition du logement, organisation des visites et conclusion de la location).
- **Conditionnel :** pièces spécifiques à une copropriété, une indivision, une succession ou toute autre situation particulière, uniquement pour vérifier le droit de louer et le pouvoir du signataire.
- En cas de sous-location, exiger la vérification de l'accord exprès et écrit du bailleur principal. L'article 577 du COCC prévoit également la notification du nom du sous-locataire et du montant du sous-loyer selon ses conditions. Un simple droit d'occupation ne prouve pas automatiquement le droit de sous-louer.

**Logement**
- **Éléments nécessaires au dossier :** adresse et désignation précise du logement loué (immeuble, chambre ou partie privative, dépendances, équipements inclus et parties communes pertinentes selon le cas), cohérentes avec le droit présenté par le bailleur.
- **Conditionnel :** inventaire des meubles et équipements pour un logement meublé ; photos actualisées seulement si les images de l'annonce ne décrivent plus suffisamment ou fidèlement le logement.
- Les états des lieux d'entrée et de sortie sont des documents distincts liés au bail et établis au moment de la remise ou de la restitution des clés ; ils ne sont pas exigés comme pièces initiales de constitution du dossier contractuel.
- Les factures d'eau/électricité, avis d'imposition ou certificats techniques ne sont pas demandés systématiquement sans obligation vérifiée ou nécessité précise et proportionnée.

**Collecte, accès et confidentialité**
- Aucune pièce n'est demandée au dépôt initial de la demande de location (DEC-022 et DEC-023).
- Avant chaque collecte, ZEYNA précise la finalité, le caractère obligatoire ou facultatif, les conséquences d'une absence de réponse, les destinataires et la durée de conservation.
- Le dépôt s'effectue par un canal sécurisé. L'accès est limité aux membres ZEYNA habilités et tracé ; le bailleur ne reçoit que les éléments strictement nécessaires, jamais l'intégralité du dossier par défaut.
- Les durées de conservation, les critères d'actualité, les moyens de contrôle d'authenticité et la liste des formats recevables restent à définir et à valider avant mise en production.

**Précaution juridique.** Les articles 545 et 546 du COCC n'établissent pas une liste générale de justificatifs obligatoires pour chaque bail. L'article 577 encadre spécifiquement la sous-location et son autorisation écrite. La loi n° 2008-12 impose notamment la limitation des finalités, la minimisation, l'information des personnes, la confidentialité et la sécurité des accès. Les exigences opérationnelles de ZEYNA doivent donc rester justifiées, proportionnées et soumises à validation juridique.

## 3. Déroulement du processus

### Étape 1 — Ouverture du dossier contractuel

À la réception du dossier transféré depuis `SPEC-LOC-001`, ZEYNA ouvre un dossier contractuel distinct et le relie au minimum :
- à la demande de location d'origine ;
- au logement concerné ;
- à l'étudiant ;
- au bailleur ;
- aux conditions finales confirmées lors de la préparation de la location.

La référence du dossier contractuel et son lien avec la demande d'origine doivent permettre de retracer le parcours complet sans confondre les deux cycles.

### Étape 2 — Vérification finale des parties et des pièces

ZEYNA vérifie les informations utiles sur les parties, les justificatifs nécessaires et leur cohérence apparente, ainsi que les éléments relatifs au logement.

La collecte demeure progressive et proportionnée conformément à DEC-023 et DEC-032. Les catégories nécessaires et conditionnelles sont décrites à la section 2.2. ZEYNA vérifie la cohérence apparente des pièces et leur adéquation avec la situation déclarée. Les formats acceptés, critères d'actualité, moyens de vérification d'authenticité, accès détaillés et durées de conservation restent à définir et à valider avant implémentation.

### Étape 3 — Confirmation des conditions de location

ZEYNA rassemble et fait confirmer par les deux parties les éléments qui doivent figurer dans le contrat, notamment :
- l'identité des parties ;
- la désignation et l'adresse du logement ;
- le loyer et les charges éventuelles ;
- le montant de la caution ;
- la durée du bail et sa date de prise d'effet ;
- les modalités de paiement et les obligations respectives des parties.

Toute divergence doit être résolue par l'intermédiaire de ZEYNA avant la préparation de la version à examiner. Les exigences légales applicables et les clauses obligatoires ne sont pas déterminées par cette liste et doivent faire l'objet d'une validation juridique adaptée au Sénégal.

### Étape 4 — Préparation du projet de contrat

ZEYNA prépare un projet à partir d'un modèle contractuel qui devra avoir été examiné et validé juridiquement avant utilisation.

Le projet doit reprendre les conditions confirmées par les parties. La plateforme ou le processus documentaire doit permettre d'identifier la version en cours et de retrouver les versions antérieures.

### Étape 5 — Examen et validation du projet

Le projet est transmis à l'étudiant et au bailleur par l'intermédiaire de ZEYNA.

Chaque partie examine le contenu et peut signaler une correction ou une demande de précision à ZEYNA. Toute modification substantielle entraîne la création d'une nouvelle version identifiable ; une ancienne version ne doit pas être écrasée ni présentée comme la version finale.

La version destinée à la signature doit correspondre aux conditions approuvées par les deux parties. Les modalités précises de validation, de gestion des désaccords et des délais restent à définir.

### Étape 6 — Signature du contrat

Le contrat est signé par l'étudiant et le bailleur, qui sont les parties signataires conformément à DEC-028.

ZEYNA coordonne la collecte et le suivi des signatures et conserve les preuves nécessaires. Elle n'est pas automatiquement signataire du contrat du seul fait de son rôle d'intermédiaire.

Le choix entre signature manuscrite, signature électronique ou combinaison des deux n'est pas décidé par DEC-030. La méthode retenue, son niveau de preuve et sa validité au regard du droit applicable au Sénégal devront être vérifiés juridiquement avant activation.

### Étape 7 — Finalisation, remise et archivage

Lorsque les signatures requises des deux parties sont recueillies :
- le dossier contractuel est marqué comme **Signé** dans son propre cycle de suivi ;
- un exemplaire du contrat signé est remis à chacune des parties par l'intermédiaire de ZEYNA ;
- ZEYNA conserve la version signée et les preuves nécessaires dans un espace à accès restreint ;
- le dossier contractuel est relié au suivi ultérieur de la location.

Les règles de conservation, de restitution, d'export et d'effacement des documents doivent être définies conformément aux obligations applicables. La conclusion du contrat ne signifie pas, à elle seule, que la remise des clés ou l'entrée dans les lieux a été effectuée.

## 4. Principes transversaux

### 4.1 Séparation des étapes

L'acceptation d'une candidature, la réservation temporaire, le transfert vers le processus contractuel, la validation du projet et la signature du contrat sont des événements distincts. Aucun ne doit être assimilé automatiquement à un autre.

### 4.2 Communication et traçabilité

Les transmissions entre l'étudiant et le bailleur passent par ZEYNA (DEC-002). Le dossier doit conserver les échanges utiles, les versions du projet, les confirmations, les signatures, les dates et les acteurs à l'origine des événements. Les notes internes ZEYNA doivent rester séparées des communications destinées aux parties.

### 4.3 Confidentialité et accès

Les pièces et le contrat ne sont accessibles qu'aux personnes ZEYNA habilitées selon leur rôle et le besoin d'en connaître. Les consultations, transmissions et opérations importantes sont tracées. Le bailleur ne reçoit que les éléments strictement nécessaires à la décision ou à la formalisation du contrat, et non l'intégralité du dossier du locataire. Les finalités, le caractère obligatoire ou facultatif, les destinataires et la durée de conservation sont communiqués au moment de la collecte. La matrice détaillée d'accès et les durées précises restent à arbitrer.

### 4.4 Articulation avec les paiements

La signature et le traitement des paiements sont suivis séparément. Les paiements respectent DEC-003 : la caution passe toujours par ZEYNA ; le loyer passe par ZEYNA lorsqu'une marge est appliquée et directement au bailleur en l'absence de marge. Les échéances, justificatifs, conditions d'encaissement et de reversement restent dans les processus financiers dédiés. Cette spécification ne déclenche aucun paiement par elle-même.

### 4.5 Articulation avec la réservation temporaire

La réservation temporaire reste régie par DEC-029 et est suivie séparément. Son existence ne remplace pas la préparation ni la signature du contrat. La réservation prend fin à la signature du contrat ou selon les conditions d'expiration ou d'annulation déjà définies.

## 5. Points à préciser avant mise en production

Les sujets suivants restent ouverts dans `OPEN-030` et les arbitrages transversaux concernés :

- rédaction complète du modèle central, analyse de son applicabilité aux différentes formes de logement/occupation et validation juridique de chaque clause au regard du droit sénégalais ;
- liste exhaustive des documents et formats recevables, critères de validité/actualité, contrôles d'authenticité et règles applicables aux situations particulières ;
- procédure de vérification de l'identité et du pouvoir du signataire bailleur ;
- modalités détaillées de confirmation des conditions et de gestion des désaccords ;
- délais de production, d'examen, de correction et de signature ;
- méthode de signature retenue et validation juridique/technique de la preuve ;
- règles de versionnement définitif, d'accès, de remise des exemplaires, de conservation et d'effacement ;
- articulation opérationnelle entre signature, paiements, remise des clés, état des lieux et prise d'effet du bail.

Ces points ne doivent pas être présumés résolus par la seule validation de l'organisation générale du processus.

## 6. Critères de validation complète

La spécification pourra être proposée à validation complète lorsque :
- le modèle et les clauses contractuelles auront été validés juridiquement ;
- les pièces requises et leurs critères de validité seront définis ;
- les responsabilités et contrôles de chaque acteur seront précisés ;
- le fonctionnement des versions et validations sera défini ;
- la méthode de signature et ses preuves seront validées ;
- les règles de remise, d'accès et de conservation du contrat seront définies ;
- l'articulation avec les processus de paiement et de suivi de location sera cohérente.

## 7. Documents liés

- [Journal des décisions](../01-cadrage/decision-log.md) — DEC-002, DEC-003, DEC-023, DEC-028, DEC-029, DEC-030, DEC-031 et DEC-032.
- [Points à arbitrer](./points-a-arbitrer.md) — notamment OPEN-005, OPEN-006, OPEN-014 et OPEN-030.
- [Processus de demande de location](./processus-demande-location.md) — SPEC-LOC-001, qui transmet un dossier préparé au processus contractuel.
- [Méthode de travail](../CONTRIBUTING.md).
