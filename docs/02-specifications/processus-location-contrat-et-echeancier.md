# Processus de location, contrat et échéancier — MVP V1.0

**Référence :** SPEC-LOC-003  
**Version :** 1.0 — formalisation des écrans ADM-12 et clarification du modèle locatif  
**Date :** 22 décembre 2026  
**Statut :** Spécification de travail ; les règles contractuelles, calendaires et financières non visibles restent ouvertes.  
**Écrans principaux :** Desktop, Tablette et Mobile · ADM-12 · Location — Fiche.  
**Écrans liés :** Desktop · ADM-09 · Locations — Liste, variantes « Valider la demande » et « Confirmer l'entrée ».  
**Décisions de référence :** DEC-002, DEC-018, DEC-054, DEC-059.

## 1. Objectif et périmètre

Ce document formalise les données et le suivi d'une LOCATION après acceptation d'une DEMANDE_LOCATION : période locative, parties, montants convenus, échéances de loyer, contrat, signatures et historique des événements.

Il s'appuie sur les écrans ADM-12 présents dans les trois formats Figma (Desktop, Tablette et Mobile). Les exemples de noms, montants, dates et statuts qui y figurent servent à comprendre l'interface ; ils ne constituent pas à eux seuls des règles contractuelles ou légales.

Ce processus ne remplace pas les processus distincts de caution, de sortie, de réclamation et de mouvements financiers. Les flux réels restent soumis aux validations juridiques et comptables d'OPEN-045 ainsi qu'à la clarification FIN-OPEN-02.

## 2. Informations visibles dans ADM-12

Les trois formats affichent le même contenu métier principal, avec une disposition adaptée à la largeur disponible.

| Zone | Informations ou actions observées |
|---|---|
| En-tête | Référence, logement, période de location et statut « En cours ». |
| Actions | Enregistrer un paiement, relancer l'étudiant par WhatsApp, préparer la fin de location. |
| Parties | Identité et coordonnées de l'étudiant/locataire et du bailleur ; accès à leurs fiches. |
| Prix et encaissement | Pour le loyer et la caution : montant revenant au bailleur, marge ZEYNA et montant affiché/convenu. Texte explicatif du circuit d'encaissement et de reversement. |
| Loyers | Échéances, montants, mode de paiement, date de réception, montant/date du reversement et statut. Sur Mobile, une présentation en cartes résume les échéances. |
| Contrat | Date de génération, statut « Signé par les deux parties » et action de téléchargement du PDF. |
| Historique | Location validée, caution encaissée, entrée dans les lieux avec reversement de la caution, loyer non reçu et retard. |

ADM-12 ne présente pas le formulaire de signature, le contenu du contrat, la preuve attachée à chaque signature, ni les paramètres permettant de générer un échéancier. Ces absences sont conservées comme points ouverts et ne sont pas remplacées par des hypothèses.

## 3. De la demande acceptée à la relation locative

La DEMANDE_LOCATION conserve la candidature et les décisions. La LOCATION représente la relation locative qui en résulte. Une demande acceptée peut produire au plus une location.

ADM-09 distingue la validation de la demande et la confirmation de l'entrée physique :
- la validation administrative rend le dossier éligible à la préparation de la location ;
- l'état « Prête à démarrer » est présenté avant l'entrée effective ;
- une action séparée « Confirmer l'entrée » demande à l'administrateur de confirmer que l'étudiant est réellement entré dans les lieux ;
- l'écran indique que la caution et le premier loyer sont reçus avant cette confirmation, ainsi que le reversement de la caution au bailleur.

La LOCATION doit donc pouvoir exister avant que l'entrée effective soit confirmée. Le modèle distingue :
- la date de début convenue au contrat ;
- la date de fin prévue ;
- la date effective d'entrée dans les lieux ;
- la date effective de sortie.

La date contractuelle ne doit pas être automatiquement remplacée par la date à laquelle un paiement est reçu. De même, une fin prévue n'est pas une preuve de sortie réelle. Les transitions de statut et les cas d'annulation ou de clôture anticipée restent à détailler dans OPEN-025 et OPEN-028.

## 4. Parties et médiation ZEYNA

La fiche identifie l'étudiant/locataire et le bailleur. Les coordonnées affichées à l'administrateur servent au suivi interne ; elles ne créent pas un canal de communication directe entre les deux parties.

Tous les échanges opérationnels étudiant–bailleur restent médiatisés par ZEYNA conformément à DEC-002. L'action « Relancer l'étudiant (WhatsApp) » est une action de suivi réalisée dans le cadre de cette médiation. Les réponses du bailleur sont reçues par ZEYNA puis relayées à l'étudiant.

L'historique doit distinguer les événements métier (validation, entrée, échéance en retard) des messages échangés et des mouvements financiers qui les accompagnent.

## 5. Montants convenus et circuits de paiement

### 5.1 Loyer

Les montants sont conservés séparément :
- loyer de base revenant au bailleur ;
- marge ZEYNA sur le loyer ;
- total mensuel convenu à la charge de l'étudiant.

Le prix convenu correspond à la somme du montant bailleur et de la marge applicable. Ces valeurs sont figées pour la location validée et ne sont pas recalculées rétroactivement si l'annonce change.

Le circuit déjà établi reste applicable :
- lorsque la marge de loyer est positive, le paiement passe par ZEYNA, qui enregistre l'encaissement puis le reversement au bailleur ;
- lorsque la marge de loyer est nulle, l'étudiant paie directement le bailleur ; le suivi de l'échéance reste nécessaire, mais le paiement direct ne doit pas être enregistré comme un encaissement ZEYNA.

L'exemple ADM-12 (loyer bailleur de 75 000 FCFA, marge ZEYNA de 10 000 FCFA, total de 85 000 FCFA) illustre le premier cas. Il ne fixe aucun tarif général.

### 5.2 Caution

La caution conserve trois montants distincts :
- caution de base revenant au bailleur ;
- marge ZEYNA propre à la caution ;
- total de caution convenu et demandé à l'étudiant.

La marge sur caution est distincte de la marge mensuelle du loyer et n'est pas restituée à l'étudiant, conformément à DEC-059. La restitution porte sur la caution de base, après les retenues éventuelles qui auront été régulièrement décidées et justifiées.

La caution passe toujours par ZEYNA, quelle que soit l'existence ou le niveau d'une marge. L'exemple ADM-12 affiche une marge de caution égale à zéro ; cet exemple ne supprime pas la règle d'une marge de caution distincte. Le calcul légal, l'assiette autorisée, les modalités d'échelonnement et la restitution restent soumis à OPEN-019, MCD-OPEN-05 et OPEN-045.

## 6. Échéancier des loyers

### 6.1 Échéance et mouvement financier

Une ECHEANCE_LOYER représente un montant dû pour une période de location donnée. Elle porte notamment :
- la période concernée (début et fin) ;
- la date d'échéance ;
- le montant total dû par l'étudiant ;
- le montant revenant au bailleur ;
- la marge ZEYNA ;
- le circuit de paiement ;
- l'état de suivi et, lorsqu'il est connu, la date de règlement constatée.

Une échéance n'est pas un encaissement ni un reversement. Chaque mouvement financier possède son propre montant, sa date, son statut, son mode et sa preuve. Il faut donc distinguer au minimum la date d'échéance, la date de réception par ZEYNA et la date du reversement au bailleur.

Le tableau ADM-12 montre précisément ces distinctions : échéance et montant, mode, date de réception, montant/date reversé et statut. Les statuts visibles « Reçu » et « Reversé » décrivent le suivi financier présenté par l'interface ; leur articulation exacte avec le statut propre de l'échéance reste à préciser.

### 6.2 Génération des périodes

L'écran illustre plusieurs échéances mensuelles, avec des dates d'échéance au premier du mois. Cela ne suffit pas à décider que toutes les locations doivent avoir une périodicité mensuelle ou un jour d'échéance uniforme.

Restent notamment à définir dans OPEN-028 :
- les règles de périodicité et de jour d'échéance ;
- le prorata lorsqu'une location commence ou finit en cours de période ;
- le premier et le dernier loyer ;
- les périodes sans échéance éventuelle ;
- les renouvellements et changements de loyer ;
- la clôture anticipée et le traitement des échéances futures.

La génération de l'échéancier devra se fonder sur les dates et montants convenus dans la location/son contrat et conserver l'historique des ajustements. Les modalités de calcul précises ne sont pas fixées dans cette version.

### 6.3 Règlements, retards et corrections

ADM-12 montre des échéances à venir, reçues/reversées et en retard. Le panneau Actions permet d'enregistrer un paiement et de relancer l'étudiant. Les preuves exigées pour les espèces et le mobile money, les personnes habilitées, les corrections, les annulations, les doublons et les paiements partiels restent ouverts dans OPEN-029 et OPEN-030.

Lorsque le loyer est payé directement au bailleur parce que la marge est nulle, la plateforme doit pouvoir suivre le règlement déclaré sans créer de mouvement d'encaissement ZEYNA. Les preuves minimales et la procédure de vérification restent ouvertes dans OPEN-031 et MCD-OPEN-04.

Aucun encaissement, reversement ou remboursement réel ne doit être activé avant la résolution des contrôles juridiques et comptables d'OPEN-045 et la clarification du périmètre FIN-OPEN-02.

## 7. Contrat et versions

ADM-12 montre un panneau de contrat contenant une date de génération, un statut et une action de téléchargement du PDF. Le modèle conserve provisoirement :
- un CONTRAT_LOCATION logique associé à la LOCATION ;
- une ou plusieurs VERSION_CONTRAT immuables ;
- des SIGNATURE_CONTRAT rattachées à une version précise et à chaque personne signataire.

Une version finalisée ne doit jamais être modifiée silencieusement. Une correction ou un changement contractuel doit produire une version distincte ou un avenant selon les règles qui seront arrêtées.

L'écran affiche « Signé par les deux parties », mais il ne montre pas comment la signature est recueillie. Cette mention de statut n'autorise pas à supposer une signature électronique, un prestataire de certification, une signature à distance ou une preuve particulière. Le modèle n'impose donc aucune méthode tant que OPEN-027 et OPEN-045 ne sont pas résolus.

Le modèle contractuel, les clauses, les mentions obligatoires, la langue, les annexes, le nombre de contrats, les avenants, le renouvellement et les règles de génération restent ouverts dans OPEN-026 et OPEN-028.

## 8. Historique et actions de suivi

L'historique de la fiche doit permettre de reconstituer les événements structurants : validation de la location, encaissement et reversement de la caution, confirmation de l'entrée, échéances, retards, paiements, reversements et étapes de sortie.

L'action « Préparer la fin de location » est visible sur les trois formats. Elle ouvre le parcours documenté dans [SPEC-LOC-004 — Processus de sortie de location et restitution de la caution](./processus-sortie-location-et-restitution-caution.md). ADM-12 ne décrit pas à lui seul toutes les étapes de préavis, état des lieux, retenues, restitution de caution, remise des clés et clôture ; ces éléments restent à arbitrer.

## 9. Correspondance avec le MCD

| Écran / besoin | Entités principales |
|---|---|
| Relation locative et période | LOCATION |
| Document contractuel et versions | CONTRAT_LOCATION, VERSION_CONTRAT |
| Signatures des parties | SIGNATURE_CONTRAT, PERSONNE |
| Échéancier mensuel | ECHEANCE_LOYER |
| Encaissements et reversements | MOUVEMENT_FINANCIER |
| Paiement direct lorsque la marge de loyer est nulle | DECLARATION_PAIEMENT_DIRECT, sous réserve de MCD-OPEN-04 |
| Traçabilité des opérations | événements métier et mouvements financiers liés |

Les relations de base sont conservées : une DEMANDE_LOCATION acceptée donne lieu au plus à une LOCATION ; une LOCATION porte zéro ou un contrat logique dans le modèle provisoire ; un contrat possède des versions ; chaque version peut porter les signatures de ses parties ; une location porte zéro ou plusieurs échéances de loyer.

## 10. Points à arbitrer et conditions de validation

- **OPEN-025 :** transitions de décision, création et annulation de la location, critères et responsabilités.
- **OPEN-026 :** modèle et contenu du contrat, avenants, renouvellement et génération.
- **OPEN-027 :** méthode de signature, identité, preuve, horodatage et valeur juridique.
- **OPEN-028 :** calendrier, périodicité, prorata, premier/dernier loyer, renouvellement et clôture anticipée.
- **OPEN-029 / OPEN-030 :** preuves, habilitations, correction, annulation, paiement partiel et reversement.
- **OPEN-031 / MCD-OPEN-04 :** déclaration et vérification d'un paiement direct au bailleur.
- **OPEN-045 / FIN-OPEN-02 :** validation juridique, comptable et périmètre réel des flux financiers.

Aucune nouvelle décision métier n'est créée dans cette spécification : les éléments absents de Figma restent explicitement ouverts.
