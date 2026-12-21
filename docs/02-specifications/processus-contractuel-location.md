# Processus métier — Préparation et signature du contrat de location

**Référence :** SPEC-CON-001  
**Version :** 1.7  
**Statut :** Brouillon de spécification — organisation générale et décisions DEC-030 à DEC-048 intégrées ; MCD-001 v1.1 et MLD-001 v0.9 modélisent le dossier, les parties, les conditions versionnées, le projet, les signatures et le cycle documentaire (exigences, versions, contrôles, statuts, accès et conservation) ; rédaction finale du bail, inventaire exhaustif des pièces, durée de conservation validée, canaux externes, formalités CDP, hébergement, transferts, méthode de signature, délais d'examen, engagements financiers et articulation avec la location restent à préciser avant mise en production.
**Date :** 21 décembre 2026  
**Décisions applicables :** DEC-002, DEC-003, DEC-023, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-033, DEC-034, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047 et DEC-048

> Cette spécification décrit le parcours contractuel qui suit le transfert d'une demande de location préparée. Elle distingue l'ouverture du dossier, les vérifications finales, la confirmation des conditions, la préparation du projet, sa validation, la signature et l'archivage. Elle ne constitue pas un modèle de contrat ni un avis juridique.

---

## 1. Objectif et périmètre

Décrire le processus par lequel ZEYNA coordonne la préparation, la validation et la signature du contrat de location entre un ou plusieurs étudiants locataires et le bailleur.

Le processus commence lorsque le dossier issu de `SPEC-LOC-001` atteint le statut **Clôturée — location préparée** conformément à DEC-028. Pour une colocation, ce dossier commun est constitué à partir du GroupeCandidatureColocation et conserve les références des demandes individuelles qui le composent conformément à DEC-040. Si la composition du groupe a été modifiée, le transfert ne peut intervenir qu'après réception des confirmations explicites du bailleur et de chacun des étudiants restants, selon le délai et la relance de DEC-042. Il se termine lorsque le contrat a été signé par le bailleur et par chacun des étudiants locataires désignés comme signataires, qu'un exemplaire a été remis aux parties concernées et que la version signée et les preuves nécessaires sont conservées selon les règles qui resteront à définir.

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
| 1. Identification des parties | Identité du bailleur et de chaque locataire ; qualité et pouvoir de tout représentant éventuel. En cas de colocation, tous les colocataires signataires sont identifiés dans le même contrat. |
| 2. Désignation du logement | Adresse, description, chambre ou partie privative concernée, dépendances, équipements et parties communes pertinentes. |
| 3. Durée et prise d'effet | Forme et durée juridiquement applicables, date de prise d'effet, renouvellement et références aux conditions de congé/résiliation applicables. |
| 4. Conditions financières | Loyer, charges récupérables et justificatifs, caution, échéances et modalités de paiement, conformément au régime applicable et à DEC-003. |
| 5. Obligations du bailleur | Délivrance, entretien et réparations relevant de sa responsabilité, garanties et obligations légales. |
| 6. Obligations du ou des locataires | Paiement, destination et usage des lieux, entretien courant, menues réparations et autres obligations applicables, dans les limites des engagements qui auront été juridiquement définis pour chaque colocataire. |
| 7. État des lieux et annexes | Inventaire et annexes utiles ; l'état des lieux contradictoire d'entrée et de sortie est lié au bail, mais reste un document distinct établi lors des remises/restitutions de clés conformément aux règles applicables. |
| 8. Formalisation et signatures | Date et lieu de conclusion, identité de toutes les parties, signature du bailleur et signature individuelle de chaque locataire co-signataire, exemplaires remis et références documentaires. |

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
| Étudiant(s) / futur(s) locataire(s) | Chaque futur locataire fournit ses propres informations et pièces nécessaires, confirme les conditions qui le concernent, examine le même projet et le signe individuellement en cas de colocation (DEC-039). |
| Bailleur | Fournit les éléments nécessaires sur le logement et sa qualité à louer, confirme les conditions, examine le projet et signe le contrat. |
| Équipe ZEYNA | Ouvre et coordonne le dossier, effectue les contrôles prévus, prépare le projet à partir d'un modèle validé, relaie les échanges, suit les signatures et assure la traçabilité. |
| Plateforme | Gère les versions documentaires, les accès, les notifications et les preuves d'événements selon les règles à spécifier. |

Tous les échanges relationnels et opérationnels entre l'étudiant et le bailleur restent médiatisés par ZEYNA conformément à DEC-002. Le rôle d'intermédiaire de ZEYNA ne fait pas automatiquement d'elle une partie signataire du bail.

### 2.2 Pièces justificatives et éléments de vérification — DEC-032

La collecte est progressive et ne commence pas par une exigence documentaire générale au dépôt de la demande. Les catégories ci-dessous précisent ce qui est nécessaire au dossier contractuel et ce qui dépend de la situation réelle. Elles constituent des règles opérationnelles de vérification par ZEYNA, et non une affirmation selon laquelle chaque pièce serait imposée par la loi pour tout bail.

**Étudiant(s) / futur(s) locataire(s)**
- **Nécessaire avant la préparation finale du contrat :** pour chaque personne appelée à signer comme locataire, pièce permettant de vérifier son identité (carte nationale d'identité, passeport ou autre document légalement reconnu et accepté), ainsi que ses coordonnées et informations utiles à son identification contractuelle. L'adresse de correspondance est recueillie lorsqu'elle est nécessaire ; un justificatif de domicile n'est pas exigé par défaut.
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

### 2.3 Critères et procédure de vérification des justificatifs — DEC-033

Les contrôles sont appliqués à chaque document selon sa nature et la finalité de sa collecte. Ils ne remplacent pas la validation juridique du modèle contractuel et ne constituent pas une certification d'authenticité par ZEYNA.

**Contrôles communs**
- Vérifier la lisibilité, la complétude et la présence des pages/faces utiles.
- Examiner l'intégrité apparente du document, les références, signatures et cachets visibles. Une anomalie est un signal à examiner, pas une preuve automatique de fraude.
- Comparer les informations utiles avec le dossier et les autres pièces : identité, qualité, références, dates, adresse et désignation du logement.
- Vérifier l'expiration lorsqu'une date de validité est prévue. Pour les documents sans échéance formelle mais dont le contenu peut évoluer, apprécier l'actualité en fonction de la finalité ; aucune durée uniforme de fraîcheur n'est fixée.
- Identifier l'émetteur et, lorsque cela est pertinent, possible et autorisé, confirmer les informations par une source officielle ou un canal fiable. En cas de doute, demander un original, une copie certifiée lorsque cela est pertinent, une pièce plus récente ou une confirmation externe.
- Les outils d'extraction, l'OCR et la détection automatique d'anomalies ne fournissent qu'une aide. La décision de valider ou de ne pas valider revient à un membre ZEYNA habilité après examen humain.

**Contrôles ciblés**
- **Identité :** type de pièce admis, lisibilité et complétude des informations utiles, expiration le cas échéant, concordance avec le rôle et le dossier. Toute différence de nom doit être expliquée et documentée si nécessaire.
- **Statut étudiant :** lorsque le contrôle est nécessaire, vérifier l'établissement et l'année ou la période couverte ; une confirmation auprès de l'établissement doit emprunter un canal approprié et juridiquement fondé.
- **Ressources et garant :** contrôler uniquement les éléments nécessaires à la finalité annoncée, leur période de référence et leur cohérence. Les pièces du garant ne sont contrôlées que si son intervention est effective ; pas de relevé bancaire intégral par défaut.
- **Droit du bailleur :** vérifier le titulaire, la désignation du bien, la nature et l'étendue du droit et les restrictions pertinentes. Pour un bien relevant d'un titre foncier, un état des droits réels délivré par le Conservateur compétent peut permettre de vérifier les informations enregistrées ; il n'est pas imposé automatiquement dans tous les dossiers.
- **Personne morale et mandat :** vérifier l'existence de la personne morale, le pouvoir du signataire et les parties, l'objet, le bien, la durée et l'étendue des pouvoirs conférés par le mandat.
- **Sous-location d'un logement d'habitation :** contrôler l'accord exprès et écrit du bailleur principal et les informations prévues par l'article 577 du COCC, dont le nom du sous-locataire et le montant du sous-loyer. L'article 557 porte la règle générale ; l'article 577 est la disposition spécifique aux baux à usage d'habitation.
- **Logement :** faire correspondre adresse, chambre ou partie privative, équipements et parties communes avec l'annonce et le titre présenté. L'inventaire est contrôlé pour un logement meublé. Les photographies documentent l'apparence, pas la propriété ou le droit de louer.
- **Copropriété, indivision, succession ou situation de représentation complexe :** imposer un examen humain renforcé et, lorsque nécessaire, demander des éléments complémentaires ciblés ou un avis juridique avant validation.

**Statuts de vérification d'une pièce**

| Statut | Signification et règle de gestion |
|---|---|
| Reçu | Document transmis ; le contrôle de fond n'est pas conclu. |
| En vérification | Examen en cours par un membre habilité. |
| Complément demandé | Une information ou pièce ciblée manque ; le motif et l'attendu sont communiqués. |
| Vérification externe | Confirmation auprès d'une source ou d'un organisme compétent en cours, si possible et autorisée. |
| Validé | Les contrôles requis pour la finalité déclarée sont satisfaits. |
| Non validé | Le document n'établit pas le fait attendu ou une anomalie non résolue subsiste ; motif obligatoire et régularisation proposée lorsqu'elle est possible. |
| Remplacé | Une nouvelle version ou une autre pièce remplace le document ; l'historique est conservé. |

Ces statuts s'appliquent à chaque justificatif et ne remplacent pas les statuts du dossier de location ou du dossier contractuel. Une pièce conditionnelle non applicable ne constitue pas une pièce manquante. Une pièce nécessaire non validée bloque la préparation finale jusqu'à régularisation ou décision humaine motivée. Aucun refus global automatique ne résulte d'un signal algorithmique.

**Traçabilité et protection**
- Pour chaque contrôle, conserver les éléments strictement nécessaires : type/version de pièce, date, contrôleur habilité, critères examinés, résultat et motif, éventuelle source externe et date de décision.
- Journaliser les consultations, transmissions, remplacements et changements de statut. Restreindre les accès au besoin d'en connaître.
- Toute vérification externe doit reposer sur une base juridique et respecter les obligations d'information, de confidentialité et de minimisation.
- Définir séparément les durées de conservation des pièces, des résultats de contrôle et des journaux. Ne pas recopier dans les traces les données qui ne sont pas utiles à l'audit.

**Portée et limites.** Les principes ci-dessus sont décidés, mais les formats exacts, les critères spécifiques de validité/fraîcheur par catégorie, les canaux externes autorisés, les délais de contrôle, les règles de second regard et les durées de conservation restent à préciser et à valider avant mise en production.

### 2.4 Formats, fraîcheur, vérifications externes et conservation — DEC-034

**Formats et limites de transmission**
- Formats acceptés : PDF, JPG/JPEG et PNG. Un document multipage est transmis en un seul PDF, dans l'ordre des pages.
- Limite initiale : 10 Mo par fichier. Il s'agit d'un paramètre opérationnel configurable et non d'une exigence légale.
- Les formats Word, Excel, ZIP/RAR, exécutables et autres formats non prévus ne sont pas acceptés dans le dépôt documentaire.
- Un document signé électroniquement ou comportant un QR code de vérification doit être transmis et conservé dans son format original lorsque cela permet de préserver les éléments de preuve.
- Le fichier doit être lisible, complet et non tronqué. Une copie ou photographie suffit au premier examen lorsque la nature du justificatif le permet ; ZEYNA peut demander l'original, le fichier source ou une confirmation externe lorsque cela est nécessaire.

**Règles d'actualité par catégorie**
| Catégorie | Règle de contrôle |
|---|---|
| Carte nationale d'identité biométrique CEDEAO sénégalaise | Valide à la date du contrôle ; la loi n° 2016-09 du 14 mars 2016 prévoit dix ans pour cette carte. Cette durée ne s'étend pas automatiquement aux autres pièces. |
| Passeport et autre pièce officielle | Contrôle selon la date d'expiration et les règles de l'autorité émettrice. |
| Carte étudiante | Doit correspondre à l'année universitaire en cours. |
| Certificat de scolarité | Moins de trois mois à titre de seuil interne indicatif. |
| Ressources ou prise en charge | Moins de trois mois à titre de seuil interne indicatif, uniquement si la pièce est nécessaire. |
| Titre de propriété ou autre titre de droit | Pas de péremption automatique liée à son ancienneté ; vérifier la situation actuelle et la portée du droit. |
| État des droits réels | Moins de trois mois au contrôle final à titre de seuil interne indicatif, sans en faire une durée légale de validité du titre. |
| Mandat | En vigueur au moment de la vérification et couvrant les actes concernés. |
| Photographies du logement | Reflètent l'état réel au moment de la publication ou de la préparation contractuelle. |

Les seuils de trois mois sont des recommandations internes initiales. Ils peuvent être adaptés selon la finalité, le document et les circonstances. Ils ne constituent pas des durées légales universelles de validité.

**Vérifications externes**
- Privilégier les sources et registres officiels accessibles légalement, les mécanismes de vérification de l'émetteur (référence, QR code, signature numérique), puis une confirmation directe auprès de l'organisme par un canal officiel.
- Toute confirmation externe doit être nécessaire, juridiquement fondée, proportionnée, annoncée à la personne lorsque requis et réalisée par un canal autorisé.
- Ne jamais demander ou utiliser les identifiants personnels de connexion d'un étudiant ou d'un bailleur ; ne pas consulter une base privée ou administrative sans habilitation.
- L'absence de réponse d'un organisme n'établit pas une fraude et ne déclenche pas de rejet automatique. Le dossier reste en vérification complémentaire ou fait l'objet d'un examen humain ; une autre preuve adaptée peut être demandée.
- Les outils automatiques restent des aides et ne prennent aucune décision autonome de validation ou de rejet.

**Conservation et suppression — règles de référence provisoires**
| Catégorie | Règle de référence proposée |
|---|---|
| Dossier clôturé sans contrat signé | Jusqu'à douze mois après clôture uniquement pour les pièces encore nécessaires à la traçabilité ou à la gestion d'une contestation, puis suppression ou anonymisation sauf justification documentée. |
| Pièces complémentaires non utilisées dans le contrat | Suppression dès qu'elles ne sont plus nécessaires ; objectif maximal de trois mois après clôture en l'absence de motif documenté. |
| Copie d'une pièce d'identité | Suppression dès la fin du contrôle lorsqu'elle n'est plus nécessaire ; conserver séparément, si nécessaire, le résultat minimal et la preuve du contrôle. |
| Contrat signé et preuves indispensables | Horizon pouvant aller jusqu'à dix ans après la fin du contrat proposé pour examen juridique ; ne s'applique pas automatiquement à chaque justificatif ou copie d'identité. |
| Pièces justificatives comptables couvertes par l'AUDCIF | Dix ans pour les livres et pièces justificatives comptables visés par l'article 24 ; cela ne qualifie pas toutes les pièces personnelles de pièces comptables. |
| Journaux de contrôle et d'accès | Durée distincte à définir selon la finalité probatoire et les obligations applicables ; contenu limité aux données nécessaires. |

Ces durées sont des propositions de conception, et non une règle générale découlant de la prescription civile. La loi n° 2008-12 exige que les données soient conservées pendant une durée n'excédant pas celle nécessaire aux finalités. Les obligations comptables et les délais de prescription ne doivent pas être étendus indistinctement à toutes les pièces personnelles.

**Prérequis de conformité**
- Avant l'activation du dépôt de justificatifs, qualifier les traitements et accomplir les formalités réellement applicables auprès de la CDP.
- Ne pas présumer que le formulaire CDP de collecte sur un site internet couvre à lui seul l'ensemble des traitements documentaires, contrôles externes ou transferts.
- Examiner séparément les transferts vers un pays tiers et les traitements biométriques, sensibles, interconnectés ou autrement soumis à autorisation.
- La validation des formalités CDP, des durées de conservation, de l'hébergement et des éventuels transferts est bloquante avant la mise en production du dépôt documentaire.

## 3. Déroulement du processus

### Étape 1 — Ouverture du dossier contractuel

À la réception du dossier transféré depuis `SPEC-LOC-001`, ZEYNA ouvre un dossier contractuel distinct.

- **Location individuelle :** le dossier est relié à la demande individuelle d'origine, à l'étudiant, au logement, au bailleur et aux conditions finales confirmées.
- **Colocation :** le dossier est relié au GroupeCandidatureColocation, à la composition finale active et confirmée, aux demandes individuelles des étudiants retenus comme locataires signataires, au logement, au bailleur et aux conditions finales confirmées. Les demandes des membres refusés ou retirés ne sont pas effacées : elles restent liées à l'historique du groupe mais ne sont pas incluses parmi les locataires signataires.

Pour une colocation dont la composition a changé, ZEYNA vérifie avant l'ouverture du dossier que chaque étudiant restant et le bailleur ont explicitement confirmé la composition. Le délai individuel initial est de 48 heures à compter de la notification. Après cette échéance sans réponse, ZEYNA relance le destinataire, qui dispose d'une seconde période de 48 heures à compter de l'envoi de la relance. Si cette seconde période expire sans réponse, ZEYNA arbitre la suite opérationnelle après consultation du bailleur et des étudiants concernés. Selon DEC-045, l'issue peut être un maintien temporaire en attente avec date de réexamen, une proposition de nouvelle composition soumise aux confirmations explicites du bailleur et des étudiants qui y figurent, ou la clôture du projet collectif sans clôture/refus automatique des demandes individuelles. DEC-046 précise les critères : le maintien suppose que le logement soit disponible et la situation encore clarifiable ; une nouvelle composition suppose au moins deux étudiants explicitement volontaires et des retraits/refus établis explicitement ; la clôture suppose des éléments objectifs de non-viabilité, tels qu'un refus explicite du bailleur ou l'indisponibilité confirmée du logement. Le silence ne vaut jamais retrait ou refus. Le gestionnaire instruit et recommande ; le responsable habilité des opérations locatives rend et valide la décision finale. L'arbitrage est motivé, daté et tracé ; le transfert reste impossible sans les confirmations explicites requises de la composition finale (DEC-042 à DEC-046).

Le regroupement des demandes est déjà effectué par ZEYNA dans le processus SPEC-LOC-001 conformément à DEC-040 ; le dossier contractuel conserve les liens sans fusionner ni écraser les demandes individuelles.

Les notifications des issues d'arbitrage suivent DEC-047 : après validation par le responsable habilité, ZEYNA informe le bailleur et les étudiants concernés dans les 24 heures ouvrables, par notification dans l'espace personnel ZEYNA et par e-mail, avec SMS complémentaire ou de secours si nécessaire. Si une nouvelle composition est proposée, chaque destinataire reçoit individuellement la proposition et bénéficie des périodes de 48 heures, de la relance et de la seconde période de 48 heures prévues par DEC-042 et DEC-043. L'ouverture du dossier contractuel reste conditionnée à toutes les confirmations explicites requises ; la notification ou la lecture d'un message ne les remplace pas.

Une décision d'arbitrage peut faire l'objet d'une demande de réexamen dans les conditions de DEC-048. Lorsqu'un réexamen en cours est susceptible d'affecter le transfert, l'ouverture du dossier contractuel est différée jusqu'à la décision de réexamen. La contestation ne modifie pas automatiquement les demandes individuelles et ne remplace jamais les confirmations explicites requises. Une décision confirmée, modifiée ou annulée est conservée et notifiée ; en cas d'annulation, le dossier revient à l'étape opérationnelle appropriée avant tout nouveau transfert.

La référence du dossier contractuel et son lien avec la demande d'origine doivent permettre de retracer le parcours complet sans confondre les deux cycles.

### Étape 2 — Vérification finale des parties et des pièces

ZEYNA vérifie les informations utiles sur le bailleur, sur chacun des étudiants appelés à signer comme locataires et sur le logement. La collecte demeure progressive et proportionnée conformément à DEC-023 et DEC-032 : aucun justificatif n'est demandé au dépôt initial de la demande de location.

Pour chaque pièce envisagée, ZEYNA crée une exigence documentaire rattachée au dossier contractuel. Cette exigence précise la cible, la catégorie de pièce, la finalité, son caractère nécessaire ou conditionnel, la condition d'applicabilité, le stade de collecte, les conséquences d'une absence et les catégories de destinataires autorisés. Les catégories exactes de pièces demeurent extensibles ; les pièces d'un garant ou d'un représentant ne sont demandées que si la situation réelle le justifie.

Chaque transmission crée une version distincte du justificatif. Le fichier original et ses métadonnées utiles sont conservés dans un stockage sécurisé ; un remplacement crée une nouvelle version et ne supprime pas l'ancienne version logique. Les formats de base et la limite initiale sont ceux de DEC-034, sous réserve des paramètres et validations nécessaires. Un document signé électroniquement ou portant un mécanisme de vérification est conservé dans son format original tant que sa conservation est autorisée.

Le contrôle porte sur la version précise reçue. Il consigne les critères communs (lisibilité, complétude, intégrité apparente, cohérence, validité/actualité, origine/authenticité) et les critères ciblés pertinents pour la catégorie. Les résultats des contrôles successifs, les sources externes autorisées et les motifs sont historisés. Les outils automatiques peuvent assister l'examen ; ils ne décident jamais seuls de la validation ou du rejet. La modification du statut vers **Validé** ou **Non validé** exige la décision d'un membre ZEYNA habilité et un motif traçable (DEC-033).

Les sept statuts d'un justificatif sont : **Reçu**, **En vérification**, **Complément demandé**, **Vérification externe**, **Validé**, **Non validé** et **Remplacé**. Une pièce conditionnelle non applicable n'est pas une pièce manquante. Une pièce nécessaire qui n'est pas validée bloque la préparation finale du contrat jusqu'à régularisation ou décision humaine motivée ; aucun signal automatisé ne rejette globalement le dossier.

Les consultations, téléchargements, transmissions, exports et purges sont journalisés avec l'acteur, la date, la finalité, le résultat et le destinataire/canal lorsqu'il y a transmission. Le bailleur ne reçoit que les éléments strictement nécessaires à sa décision ou à la formalisation du bail ; il ne dispose pas d'un accès général au dossier documentaire de l'étudiant.

Les règles de conservation des fichiers originaux, copies d'identité, résultats de contrôle et journaux d'accès sont distinctes. Les horizons provisoires de DEC-034 ne sont pas des durées définitivement validées. Les exigences documentaires et le dépôt restent inactifs en production tant que les règles de conservation, formalités CDP, hébergement, transferts éventuels et canaux de vérification externe n'ont pas fait l'objet des validations requises.

### Étape 3 — Confirmation des conditions de location

ZEYNA rassemble et fait confirmer par le bailleur et par chacun des étudiants appelés à signer comme locataires les éléments qui doivent figurer dans le contrat, notamment :
- l'identité du bailleur et de chacun des locataires signataires ;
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

Le projet est transmis à chacun des étudiants locataires appelés à signer et au bailleur par l'intermédiaire de ZEYNA.

Chaque partie signataire examine le même projet et peut signaler une correction ou une demande de précision à ZEYNA. Toute modification substantielle entraîne la création d'une nouvelle version identifiable ; une ancienne version ne doit pas être écrasée ni présentée comme la version finale.

La version destinée à la signature doit correspondre aux conditions approuvées par le bailleur et chacun des locataires signataires. Les modalités précises de validation, de gestion des désaccords et des délais restent à définir.

### Étape 6 — Signature du contrat

Le contrat est signé par le bailleur et par chacun des étudiants désignés comme locataires signataires. En cas de colocation, chaque colocataire signe individuellement le même contrat conformément à DEC-039 ; la collecte d'une seule signature étudiante ne vaut pas signature pour les autres.

ZEYNA coordonne la collecte et le suivi des signatures et conserve les preuves nécessaires. Elle n'est pas automatiquement signataire du contrat du seul fait de son rôle d'intermédiaire.

Le choix entre signature manuscrite, signature électronique ou combinaison des deux n'est pas décidé par DEC-030. La méthode retenue, son niveau de preuve et sa validité au regard du droit applicable au Sénégal devront être vérifiés juridiquement avant activation.

### Étape 7 — Finalisation, remise et archivage

Lorsque la signature du bailleur et celles de tous les locataires désignés comme signataires sont recueillies :
- le dossier contractuel est marqué comme **Signé** dans son propre cycle de suivi ;
- un exemplaire du même contrat signé est remis au bailleur et à chacun des locataires par l'intermédiaire de ZEYNA ;
- ZEYNA conserve la version signée et les preuves nécessaires dans un espace à accès restreint ;
- le dossier contractuel est relié au suivi ultérieur de la location.

Les règles de conservation, de restitution, d'export et d'effacement des documents doivent être définies conformément aux obligations applicables. La conclusion du contrat ne signifie pas, à elle seule, que la remise des clés ou l'entrée dans les lieux a été effectuée.

## 4. Principes transversaux

### 4.1 Séparation des étapes

L'acceptation d'une candidature, la réservation temporaire, le transfert vers le processus contractuel, la validation du projet et la signature du contrat sont des événements distincts. Aucun ne doit être assimilé automatiquement à un autre.

### 4.2 Communication et traçabilité

Les transmissions entre l'étudiant et le bailleur passent par ZEYNA (DEC-002). Le dossier doit conserver les échanges utiles, les versions du projet, les confirmations, les signatures, les dates et les acteurs à l'origine des événements. Les notes internes ZEYNA doivent rester séparées des communications destinées aux parties.

### 4.3 Confidentialité et accès

Les pièces et le contrat ne sont accessibles qu'aux personnes ZEYNA habilitées selon leur rôle et le besoin d'en connaître. Chaque consultation, téléchargement, transmission, export ou purge d'un justificatif est journalisé avec l'acteur, la date, la finalité, le résultat et le destinataire/canal lorsqu'il y a transmission. Le bailleur ne reçoit que les éléments strictement nécessaires à sa décision ou à la formalisation du contrat, et non l'intégralité du dossier du locataire. Les finalités, le caractère obligatoire ou facultatif, les destinataires et la règle de conservation sont communiqués au moment de la collecte. La matrice détaillée d'accès, les durées définitives et le détail du RBAC restent à arbitrer.

### 4.4 Articulation avec les paiements

La signature et le traitement des paiements sont suivis séparément. Les paiements respectent DEC-003 : la caution passe toujours par ZEYNA ; le loyer passe par ZEYNA lorsqu'une marge est appliquée et directement au bailleur en l'absence de marge. Pour une colocation, la répartition entre colocataires, le partage des échéances et la portée des obligations financières de chacun ne sont pas présumés par DEC-039 et restent à définir dans OPEN-032, avec validation juridique. Les échéances, justificatifs, conditions d'encaissement et de reversement restent dans les processus financiers dédiés. Cette spécification ne déclenche aucun paiement par elle-même.

### 4.5 Articulation avec la réservation temporaire

La réservation temporaire reste régie par DEC-029 et est suivie séparément. Son existence ne remplace pas la préparation ni la signature du contrat. La réservation prend fin à la signature du contrat ou selon les conditions d'expiration ou d'annulation déjà définies.

## 5. Points à préciser avant mise en production

Les sujets suivants restent ouverts dans `OPEN-030` et les arbitrages transversaux concernés :

- rédaction complète du modèle central, analyse de son applicabilité aux différentes formes de logement/occupation et validation juridique de chaque clause au regard du droit sénégalais ;
- inventaire définitif des types de pièces recevables par partie et par situation, critères de validité/fraîcheur propres à chaque catégorie et exceptions aux seuils internes proposés ;
- disponibilité, base juridique, autorisation et modalités concrètes des canaux de vérification externe auprès des registres, autorités, établissements et émetteurs ;
- durées définitives distinctes pour les fichiers originaux, copies d'identité, résultats de contrôle et journaux d'accès ; gestion des litiges/suspensions, archivage, effacement et preuve des suppressions ;
- matrice d'accès et de transmission détaillée, rôles autorisés, délégations et second regard, en cohérence avec le RBAC ;
- qualification des traitements et formalités CDP applicables, notamment pour le portail de dépôt, l'hébergement, les transferts éventuels et les traitements soumis à autorisation ;
- procédure de vérification de l'identité et du pouvoir du signataire bailleur ;
- modalités détaillées de confirmation des conditions et de gestion des désaccords ;
- délais de production, d'examen, de correction et de signature, ainsi que les règles de second contrôle ;
- méthode de signature retenue et validation juridique/technique de la preuve ;
- articulation opérationnelle entre signature, paiements, remise des clés, état des lieux et prise d'effet du bail ;
- délais détaillés de consultation et d'instruction avant validation de l'arbitrage, calendrier de référence des heures et jours ouvrables et traitement d'un échec technique de notification (OPEN-032 ; les délais et modalités de notification sont définis par DEC-047 et le réexamen interne par DEC-048) ;
- conditions d'ajout ou de retrait d'un colocataire avant la signature (OPEN-032) ;
- conséquences d'un départ ou remplacement pendant le bail et éventuels avenants (OPEN-032) ;
- répartition du loyer, des charges et de la caution ainsi que les responsabilités de chaque colocataire, après validation juridique (OPEN-032).

Les formats PDF/JPG/JPEG/PNG, la limite initiale de 10 Mo, les seuils indicatifs de fraîcheur et les horizons de conservation provisoires sont décrits à la section 2.4 selon DEC-034. Ils ne doivent pas être considérés comme définitivement validés juridiquement. Aucun dépôt documentaire ne doit être activé en production avant résolution des prérequis de conformité.

## 6. Critères de validation complète

La spécification pourra être proposée à validation complète lorsque :
- le modèle et les clauses contractuelles auront été validés juridiquement ;
- les types de pièces, leurs exigences nécessaires/conditionnelles et leurs critères de validité auront été définis ;
- les contrôles par critère, la validation humaine, les remplacements et l'historique des sept statuts auront été vérifiés ;
- les responsabilités et contrôles de chaque acteur seront précisés ;
- les accès, transmissions et purges seront journalisés et les habilitations détaillées seront validées ;
- les durées de conservation distinctes, les formalités CDP, l'hébergement et les transferts éventuels seront validés avant activation du dépôt ;
- le fonctionnement des versions et validations sera défini ;
- la méthode de signature et ses preuves seront validées ;
- les règles de remise, d'accès et de conservation du contrat seront définies ;
- en cas de colocation, l'identité et la signature de chaque locataire seront intégrées au même contrat et un exemplaire sera remis à chacun ;
- l'articulation avec les processus de paiement et de suivi de location sera cohérente.

## 7. Documents liés

- [Journal des décisions](../01-cadrage/decision-log.md) — DEC-002, DEC-003, DEC-023, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032, DEC-033, DEC-034, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047 et DEC-048.
- [MCD initial](../03-modelisation/mcd-initial.md) — MCD-001 v1.1, relations du dossier, des parties et du cycle documentaire des justificatifs.
- [MLD initial](../03-modelisation/mld-initial.md) — MLD-001 v0.9, 49 tables logiques et 71 contraintes, dont les exigences, versions, contrôles, historiques, journaux d'accès et règles de conservation des justificatifs.
- [Points à arbitrer](./points-a-arbitrer.md) — notamment OPEN-005, OPEN-006, OPEN-014, OPEN-030 et OPEN-032.
- [Processus de demande de location](./processus-demande-location.md) — SPEC-LOC-001, qui transmet un dossier préparé au processus contractuel.
- [Méthode de travail](../CONTRIBUTING.md).
