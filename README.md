# Les Logements de ZEYNA

Plateforme de mise en relation et de suivi opérationnel autour de la recherche et de la gestion de logements à Saint-Louis et dans les environs de l'Université Gaston Berger (UGB).

## État du projet

Le projet est en phase de cadrage et de conception. Aucun code applicatif n'est initialisé. Les besoins, règles métier, modèles de données, architecture et contrats API seront documentés et validés avant l'implémentation.

Le périmètre du MVP V1.0 est approuvé et décrit dans [PER-MVP-001 — Périmètre du MVP V1.0](docs/01-cadrage/perimetre-mvp-v1.md). La première version couvre le catalogue, les annonces, les espaces étudiant et bailleur nécessaires à l'organisation des visites, ainsi que les opérations essentielles de ZEYNA. Elle ne réalise pas encore une location. Les modèles métier et de données existants conservent une vision plus large et ne doivent pas être implémentés intégralement pour la V1.0.

## Stack cible

- **Frontend :** React / Next.js / TypeScript
- **Backend :** Node.js / NestJS / TypeScript
- **Base de données :** PostgreSQL
- **ORM :** Prisma
- **Conteneurisation :** Docker / Docker Compose
- **Contrats API :** OpenAPI 3.1

Les versions précises seront verrouillées dans des Architecture Decision Records (ADR) et dans les fichiers de configuration au moment de l'initialisation technique, après vérification de compatibilité.

## Décisions déjà validées

- `DEC-001` : un même compte ne peut pas cumuler les profils opérationnels **étudiant** et **bailleur**.
- `DEC-002` : tous les échanges entre étudiant et bailleur passent obligatoirement par ZEYNA.
- `DEC-003` : les loyers passent par ZEYNA lorsqu'une marge est appliquée ; sans marge, ils sont payés directement au bailleur ; les cautions passent toujours par ZEYNA.
- `DEC-004` : un visiteur non connecté peut soumettre une demande de visite ; sa demande peut ensuite être rattachée à son compte étudiant après vérification.
- `DEC-005` : le rattachement est effectué après validation d'un code envoyé à l'adresse e-mail fournie dans la demande ; ce contrôle prouve la possession de cette adresse, pas l'identité civile.
- `DEC-006` : le code de vérification par e-mail est valable cinq minutes à compter de son émission.
- `DEC-007` : chaque code autorise au maximum cinq tentatives ; après cinq saisies incorrectes, il est invalidé.
- `DEC-008` : renvoi limité à un code toutes les 60 secondes, trois codes par 15 minutes (blocage de 30 minutes après seuil) et dix codes par 24 heures glissantes par adresse.
- `DEC-009` : CAPTCHA à partir de la sixième demande en dix minutes depuis une même IP vers plusieurs adresses ; après échec, suspension de quinze minutes pour la session concernée, avec renforcement progressif en cas de récidive.
- `DEC-010` : après un deuxième échec CAPTCHA dans les 24 heures, suspension d'une heure ; en cas de comportement suspect persistant, CAPTCHA systématique pendant 24 heures. Journaux de sécurité conservés 90 jours, protégés et purgés automatiquement sous réserve des obligations légales.
- `DEC-018` : la demande de visite et la demande de location sont distinctes ; après une visite positive, l'étudiant doit créer explicitement une demande de location, qui possède son propre identifiant et son propre cycle de vie.
- `DEC-019` : la structure générale du processus de demande de location et la répartition initiale des responsabilités sont validées ; les règles détaillées restent à arbitrer.
- `DEC-020` : le dépôt d'une demande de location exige un compte étudiant connecté.
- `DEC-021` : aucune visite préalable n'est exigée pour déposer une demande de location ; le logement doit être publié et disponible au moment du dépôt.
- `DEC-022` : le formulaire de demande de location comporte trois parties (informations de l'étudiant, projet de location, récapitulatif/confirmation). Le téléphone et la date d'entrée souhaitée sont obligatoires ; la durée et le message sont facultatifs ; les informations du logement et les montants sont repris de l'annonce et non modifiables. Aucun justificatif n'est exigé dans le formulaire initial. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-023` : les justificatifs sont collectés progressivement et uniquement lorsqu'ils sont nécessaires. Aucune pièce au dépôt initial ; pièces ciblées après examen par ZEYNA et pièces nécessaires avant contrat. Accès limité et tracé, transmission au bailleur restreinte aux éléments utiles, durées précises de conservation à définir. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-024` : ZEYNA contrôle la recevabilité et la conformité du dossier pour la poursuite du traitement ; le bailleur prend la décision finale d'accepter ou de refuser la candidature. ZEYNA relaie la réponse à l'étudiant et assure la traçabilité des contrôles et décisions. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-025` : un étudiant peut candidater simultanément à plusieurs logements différents, mais ne peut avoir qu'une demande active par logement ; plusieurs étudiants peuvent candidater au même logement disponible. Le dépôt ne réserve pas le logement et ne crée aucune priorité automatique. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-026` : le cycle de vie d'une demande de location utilise dix statuts, des transitions définies, des règles de complément, de retrait et de clôture, un historique inaltérable et un principe de réexamen sans effacer la décision initiale. Les motifs normalisés et modalités détaillées du réexamen restent à préciser. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-027` : les délais cibles de traitement, les relances étudiant/bailleur, les suspensions des décomptes ZEYNA, les événements de notification, leurs destinataires et les canaux autorisés sont définis ; aucun retard ne produit d'acceptation ou de refus automatique. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-028` : après acceptation du bailleur, l'étudiant confirme explicitement sa volonté de poursuivre ; ZEYNA vérifie les éléments nécessaires, la disponibilité et les conditions finales ; après accord des deux parties, le dossier est transféré au processus contractuel. Le contrat est signé par l'étudiant et le bailleur ; l'acceptation ne vaut pas réservation automatique. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-029` : une réservation temporaire exige l'accord explicite de l'étudiant et du bailleur ; elle dure trois jours ouvrables et peut être prolongée une seule fois de deux jours ouvrables avec l'accord des deux parties avant l'échéance. Les nouvelles candidatures sont suspendues, les dossiers existants sont mis en attente, aucun frais de réservation n'est exigé et la remise en disponibilité suppose la confirmation du bailleur. Voir [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-030` : le processus contractuel suit sept étapes, de l'ouverture du dossier à la remise et l'archivage du contrat signé par l'étudiant et le bailleur. ZEYNA coordonne les échanges sans être automatiquement signataire. Voir [`SPEC-CON-001`](docs/02-specifications/processus-contractuel-location.md) et [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-031` : le bail suit une trame fonctionnelle en huit rubriques et repose sur un modèle centralisé, identifié, versionné et validé juridiquement avant activation. Les variantes sont conditionnelles ; les règles du COCC et du décret n° 2023-382 doivent être vérifiées selon leur champ d'application. Voir [`SPEC-CON-001`](docs/02-specifications/processus-contractuel-location.md) et [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-032` : les justificatifs sont collectés progressivement et de manière proportionnée ; les pièces nécessaires à l'identification des parties et à la vérification du droit de louer sont distinguées des pièces conditionnelles liées au statut étudiant, au garant, à la représentation ou au type de logement. Aucune pièce n'est exigée au dépôt initial ; les preuves acceptées, leur validité et leur conservation restent à préciser et à valider juridiquement. Voir [`SPEC-CON-001`](docs/02-specifications/processus-contractuel-location.md) et [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-033` : les justificatifs sont vérifiés selon des critères communs et des contrôles propres à leur catégorie. Leur statut est suivi individuellement ; les anomalies et signaux automatisés appellent un examen humain, sans rejet automatique. Les formats exacts, critères de fraîcheur, canaux externes et durées de conservation restent à préciser. Voir [`SPEC-CON-001`](docs/02-specifications/processus-contractuel-location.md) et [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-034` : formats acceptés PDF/JPG/JPEG/PNG, limite initiale de 10 Mo par fichier, seuils de fraîcheur internes indicatifs, vérifications externes uniquement par des voies autorisées et conservation différenciée des pièces. Les durées, formalités CDP, hébergement et transferts éventuels restent à confirmer juridiquement ; le dépôt documentaire est bloqué en production tant que ces prérequis ne sont pas validés. Voir [`SPEC-CON-001`](docs/02-specifications/processus-contractuel-location.md) et [`decision-log.md`](docs/01-cadrage/decision-log.md).
- `DEC-035` : le modèle métier initial est regroupé en six domaines et son inventaire conceptuel est validé comme base de travail. Les relations et cardinalités établies sont désormais représentées dans le MCD, puis traduites dans le MLD ; les attributs fonctionnels complémentaires et les points encore ouverts restent à préciser. Voir [`modèle métier initial`](docs/03-modelisation/modele-metier-initial.md), [`MCD`](docs/03-modelisation/mcd-initial.md) et [`MLD`](docs/03-modelisation/mld-initial.md).
- `DEC-036` : un logement peut avoir plusieurs annonces successives, mais une seule annonce au maximum peut être publiée à un instant donné. Une modification reste une version sous le même identifiant ; une nouvelle offre distincte crée une nouvelle annonce. Voir [`SPEC-ANN-001`](docs/02-specifications/processus-publication-annonce.md) et [`modèle métier initial`](docs/03-modelisation/modele-metier-initial.md).
- `DEC-037` : le modèle distingue le bâtiment physique de l'unité locative. Un bâtiment peut contenir plusieurs logements indépendants ; chaque logement est rattaché à un seul bâtiment. Les annonces portent sur l'unité effectivement proposée. Voir [`SPEC-ANN-001`](docs/02-specifications/processus-publication-annonce.md) et [`modèle métier initial`](docs/03-modelisation/modele-metier-initial.md).
- `DEC-038` : plusieurs bâtiments peuvent être regroupés dans un ensemble immobilier ; un bâtiment appartient à zéro ou un ensemble, ce qui permet aussi les bâtiments autonomes. La hiérarchie facultative devient Ensemble immobilier → Bâtiment → Logement, sans modifier le fait qu'une annonce porte sur un seul logement. Voir [`SPEC-ANN-001`](docs/02-specifications/processus-publication-annonce.md) et [`modèle métier initial`](docs/03-modelisation/modele-metier-initial.md).
- `DEC-039` : un même logement peut être loué par plusieurs étudiants en colocation ; plusieurs colocataires peuvent être identifiés comme locataires et signer individuellement le même contrat. Voir [`SPEC-CON-001`](docs/02-specifications/processus-contractuel-location.md), [`SPEC-LOC-001`](docs/02-specifications/processus-demande-location.md) et [`modèle métier initial`](docs/03-modelisation/modele-metier-initial.md).
- `DEC-040` : chaque colocataire dépose sa propre demande depuis son compte ; ZEYNA regroupe les demandes confirmées concernant le même logement dans un GroupeCandidatureColocation puis dans un dossier contractuel commun, sans fusionner les demandes ni effacer les décisions individuelles.
- `DEC-041` : le refus ou le retrait d'un membre ne bloque pas automatiquement les autres. Le bailleur et tous les étudiants restants doivent confirmer la nouvelle composition ; avec au moins deux étudiants le groupe poursuit, avec un seul le parcours redevient individuel.
- `DEC-042` : après une modification de composition, chaque étudiant restant et le bailleur disposent de 48 heures à compter de leur notification pour confirmer. En l'absence de réponse, ZEYNA relance la personne concernée et bloque le transfert contractuel.
- `DEC-043` : après la relance, le destinataire dispose d'une seconde période de 48 heures. Si elle expire sans réponse, le transfert reste bloqué et un arbitrage explicite est nécessaire.
- `DEC-044` : ZEYNA est responsable de cet arbitrage après consultation du bailleur et des étudiants concernés. Sa décision doit être motivée et tracée ; elle ne vaut pas consentement et ne permet pas de transférer un dossier sans les confirmations explicites requises.
- `DEC-045` : après cet arbitrage, ZEYNA peut maintenir temporairement le dossier en attente, proposer une nouvelle composition soumise à confirmations explicites sans retirer automatiquement un participant, ou clôturer le projet collectif sans modifier automatiquement les demandes individuelles.
- `DEC-046` : le choix entre ces issues repose sur la disponibilité du logement, la possibilité réelle de clarifier la situation, la volonté explicite d'au moins deux étudiants pour une nouvelle composition et des motifs objectifs de non-viabilité pour une clôture. Le gestionnaire instruit et recommande ; le responsable habilité des opérations locatives rend la décision finale.
- `DEC-047` : après validation, ZEYNA notifie l'arbitrage sous 24 heures ouvrables par notification dans l'espace personnel et e-mail, avec SMS complémentaire si nécessaire. Le maintien indique un responsable et une date de réexamen sous cinq jours ouvrables au plus tard ; une nouvelle composition suit les périodes de 48 heures de DEC-042/043 ; la clôture collective ne ferme pas les demandes individuelles. Les envois et résultats de transmission sont tracés ; le silence ne vaut pas consentement et le transfert reste soumis aux confirmations explicites.
- `DEC-048` : le bailleur, les étudiants et les participants directement concernés peuvent contester un arbitrage dans les trois jours ouvrables suivant sa notification. ZEYNA accuse réception sous un jour ouvrable et rend une décision motivée sous trois jours ouvrables après réception. Un responsable habilité, distinct du décideur initial lorsque possible, confirme, modifie ou annule l'arbitrage ; l'issue contestée est suspendue dans la mesure nécessaire et le transfert est bloqué si le réexamen peut l'affecter. Les demandes individuelles ne sont pas automatiquement suspendues ou clôturées et les recours légaux restent préservés.

- `DEC-049` : le périmètre fonctionnel du MVP V1.0 est approuvé. La V1.0 s'arrête à l'organisation des visites ; les demandes de location, contrats, gestion locative, finances, cautions opérationnelles, colocation et réclamations sont reportés. Voir [PER-MVP-001](docs/01-cadrage/perimetre-mvp-v1.md) et `decision-log.md`.

## Documentation

- [`Matrice des cas d'utilisation V1.0`](docs/01-cadrage/matrice-cas-utilisation-v1.md) — CU-MVP-001, services attendus par acteur et scénarios du MVP.
- [`Diagrammes UML V1.0`](docs/03-modelisation/uml/README.md) — vue globale, publication d'annonce et organisation des visites.
- [`Périmètre du MVP V1.0`](docs/01-cadrage/perimetre-mvp-v1.md) — PER-MVP-001, référence normative des fonctionnalités incluses et reportées.
- [`Analyse fonctionnelle`](docs/01-cadrage/analyse-fonctionnelle.md) — inventaire initial des domaines, acteurs, fonctionnalités, parcours, règles et points ouverts issus de Figma.
- [`Modèle métier initial`](docs/03-modelisation/modele-metier-initial.md) — MOD-MET-001 v2.5, inventaire conceptuel des domaines, entités candidates, responsabilités et règles métier.
- [`MCD initial de travail`](docs/03-modelisation/mcd-initial.md) — MCD-001 v1.1, relations du domaine immobilier/annonces, des demandes, de la colocation, de l'arbitrage, du noyau contractuel et du cycle documentaire des justificatifs.
- [`MLD initial`](docs/03-modelisation/mld-initial.md) — MLD-001 v0.9, 49 tables logiques et 71 contraintes couvrant les annonces, demandes, colocation, arbitrage, contrat et justificatifs (exigences, versions, contrôles, historiques, accès et conservation) ; les types physiques/index PostgreSQL seront traités au MPD.
- [`Journal des décisions`](docs/01-cadrage/decision-log.md) — décisions métier et architecturales traçables.
- [`Points à arbitrer`](docs/02-specifications/points-a-arbitrer.md) — sujets restant à clarifier avant la modélisation et les contrats.
- [`Processus de demande de visite`](docs/02-specifications/processus-demande-visite.md) — cycle de vie d'une demande de visite et médiation entre étudiant, ZEYNA et bailleur.
- [`Processus de demande de location`](docs/02-specifications/processus-demande-location.md) — traitement de la candidature jusqu'au transfert du dossier préparé vers le processus contractuel.
- [`Processus de préparation et de signature du contrat`](docs/02-specifications/processus-contractuel-location.md) — SPEC-CON-001, de l'ouverture du dossier contractuel à la remise et l'archivage du contrat signé.
- [`Processus de publication d'une annonce`](docs/02-specifications/processus-publication-annonce.md) — dépôt du logement par le bailleur, contrôles ZEYNA, correction, refus et publication.
- [`Méthode de travail`](docs/CONTRIBUTING.md) — conventions de documentation, commits et validation.

## Référence de conception

La maquette et son Design System sont conservés dans Figma : [Les Logements de ZEYNA](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-Zeyna).

## Méthode

Conception d'abord, analyse métier, modélisation UML et des données, architecture documentée, contrats OpenAPI, puis implémentation par modules avec tests et revues. Aucun saut d'étape n'est prévu pour les livrables structurants.
