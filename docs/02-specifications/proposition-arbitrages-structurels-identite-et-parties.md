# Proposition d'arbitrages structurels — identité, parties et références métier

**Référence :** PROP-MCD-001  
**Version :** 1.2  
**Date :** 22 décembre 2026  
**Statut :** Note d'analyse historique ; MCD-OPEN-02 et MCD-OPEN-08 sont résolus par DEC-063 et DEC-064  
**Branche de travail :** `docs/visit-request-workflow`  
**MCD de référence :** MCD-MVP-002, version 3.0

## 1. Objet de la note

Cette note prépare les arbitrages qui doivent précéder le gel des clés et des cardinalités du futur MLD. Elle traite ensemble les sujets qui se conditionnent mutuellement :

- MCD-OPEN-01 et DATA-OPEN-06 : rapprochement fiable des fiches PERSONNE ;
- DATA-OPEN-02 : identifiant de connexion ;
- MCD-OPEN-09 (DEC-060), DATA-OPEN-07 (DEC-061) et OPEN-016 : titulaire du droit, proposant, représentant et justificatifs ;
- MCD-OPEN-02 : intégrité des références d'ECHANGE_MEDIATION et d'EVENEMENT_METIER ;
- MCD-OPEN-08 : parties source et destinataire d'un mouvement financier.

Les choix présentés étaient des options argumentées. DEC-060 a depuis fixé le périmètre des titulaires du droit dans le parcours standard V1.0. Le MCD de référence est désormais en version 2.6 ; les autres sujets de cette proposition restent ouverts.

## 2. Identité : PERSONNE, COMPTE et rapprochement des fiches

### 2.1 Invariants déjà acceptés

DEC-055 établit les cardinalités suivantes :

- une PERSONNE peut ne posséder aucun COMPTE ou en posséder un seul au maximum ;
- chaque COMPTE appartient à une seule PERSONNE ;
- le changement d'e-mail ou de téléphone ne justifie pas la création d'un second compte ;
- le passage du profil étudiant au profil bailleur réutilise le même compte (DEC-058).

La PERSONNE reste donc une identité métier ; le COMPTE reste un moyen d'authentification. Ces deux concepts ne doivent pas être fusionnés.

### 2.2 Le problème restant

Une même personne peut déposer plusieurs DEMANDE_BAILLEUR successives sans compte, déposer une demande de visite avant inscription, puis créer ou rattacher un compte. Les coordonnées peuvent changer ou être partagées. Un nom identique, un numéro familial ou une adresse e-mail commune ne prouvent pas à eux seuls qu'il s'agit de la même personne.

### 2.3 Options

| Option | Principe | Avantage | Risque / limite |
|---|---|---|---|
| A — unicité stricte sur les coordonnées | Imposer téléphone ou e-mail unique comme identifiant de PERSONNE | Simple à appliquer | Faux rapprochements en cas de coordonnées partagées ; changements de coordonnées difficiles ; l'e-mail est facultatif dans le parcours PRO-01 actuel |
| B — rapprochement automatique multicritère | Comparer nom, téléphone, e-mail et autres données et fusionner automatiquement au-delà d'un seuil | Réduit les doublons apparents | Une erreur fusionne des dossiers de personnes différentes ; les critères et seuils ne sont pas établis |
| C — rapprochement assisté et contrôlé | Signaler les fiches potentiellement identiques ; un opérateur vérifie avant tout rattachement ou fusion | Réduit les faux rapprochements et permet de conserver l'historique | Nécessite une procédure de vérification et une trace de la décision |

### 2.4 Proposition recommandée

Retenir le principe de l'option C pour le futur processus :

1. conserver les coordonnées comme données de contact, sans leur attribuer automatiquement une unicité d'identité ;
2. utiliser les correspondances de nom et de coordonnées pour signaler un doublon possible, jamais pour fusionner automatiquement ;
3. faire vérifier les cas ambigus par un opérateur autorisé ;
4. tracer la décision de rapprochement, son auteur, sa date et les fiches concernées ;
5. ne supprimer ni écraser les dossiers historiques lors d'un rapprochement.

La manière technique de conserver une fiche fusionnée (identifiant canonique, alias ou table de rapprochement) sera arrêtée au MLD après validation du processus. Il ne faut pas ajouter maintenant un numéro d'identité nationale, une date de naissance ou une copie de pièce sans besoin métier explicite et validation de la nécessité de ces données.

**Point distinct à résoudre : DATA-OPEN-02.** L'identifiant de connexion demandé dans PRO-02 n'est pas défini. Il ne doit pas être déduit automatiquement du téléphone ou de l'e-mail de contact. Il faut déterminer quel identifiant l'utilisateur saisit, comment il est vérifié et comment il est modifié. Cette décision conditionne les contraintes d'unicité de COMPTE, pas la règle d'identité PERSONNE de DEC-055.

## 3. Titulaire du droit : personne physique, personne morale ou collectif

### 3.1 Règles existantes et arbitrage retenu

**Décision acceptée — DEC-060 (22 décembre 2026) :** pour la V1.0, le titulaire du droit pris en charge dans le parcours standard est une personne physique. Les personnes morales, indivisions et successions sont orientées vers un examen manuel au cas par cas par l'équipe ZEYNA, hors parcours standard automatisé. L'option A ci-dessous est donc retenue pour le périmètre V1.0 ; les options B et C sont écartées pour cette version. La traçabilité d'un éventuel cas exceptionnel approuvé reste à préciser dans OPEN-016.


DEC-011 distingue trois qualités du proposant :

- propriétaire ;
- titulaire d'un autre droit autorisant effectivement la mise en location ;
- représentant muni d'un mandat écrit et vérifiable.

Le contrôle porte sur le logement exact. La personne qui propose le logement et le titulaire du droit peuvent être différents. Dans le parcours standard V1.0, les deux sont des personnes physiques rattachées à PERSONNE. Les cas de personne morale, d'indivision ou de succession sont traités manuellement, sans représentation automatique dans le MCD V1.0. Le MCD 2.8 formalise cette limite conformément à DEC-060 et applique le niveau minimal de contrôle décidé par DEC-062.

### 3.2 Options

| Option | Périmètre | Conséquence de modélisation |
|---|---|---|
| A — personnes physiques uniquement | Seules les personnes physiques peuvent être enregistrées comme titulaires ; les autres cas sont hors V1.0 ou traités hors système | Le modèle actuel PERSONNE suffit, mais le périmètre est restreint et les cas collectifs ne sont pas structurés |
| B — personne physique et personne morale | Une société ou autre personne morale peut être titulaire ; indivision et succession restent soumises à examen manuel hors représentation collective formalisée | Ajouter une notion de partie juridique et une organisation ; le représentant reste une PERSONNE |
| C — personne physique, personne morale et collectif | Le modèle représente aussi les indivisions ou successions comme parties distinctes, avec membres ou représentants selon le cas | Modèle plus complet, mais nécessite de définir la composition, le représentant autorisé et les informations strictement nécessaires |

### 3.3 Modèle retenu pour la V1.0 et options écartées

Le modèle retenu pour le titulaire du droit reste celui déjà présent dans le MCD : PERSONNE représente une personne physique. Le proposant et le titulaire du droit sont deux rôles distincts, chacun relié à une PERSONNE ; ils peuvent désigner la même personne.

Le supertype PARTIE et les sous-types ORGANISATION / COLLECTIF décrits ci-dessous ne sont **pas retenus pour le droit à proposer dans la V1.0**. Ils sont conservés uniquement comme analyse d'une éventuelle évolution ultérieure et ne doivent pas être ajoutés au MCD actif sur la base de cette note.


La structure élargie ci-dessous est une piste historique non retenue pour la V1.0 :

- **PARTIE** : identité d'un acteur pouvant prendre part à une relation juridique ou financière ;
- **PERSONNE** : sous-type de PARTIE représentant exclusivement une personne physique ; COMPTE continue de référencer PERSONNE, jamais une organisation ou un collectif ;
- **ORGANISATION** : sous-type de PARTIE représentant une personne morale, y compris ZEYNA lorsqu'elle intervient comme partie financière ;
- **COLLECTIF** : sous-type éventuel représentant une indivision, une succession ou une autre pluralité de titulaires, uniquement si ce cas entre effectivement dans le périmètre accepté.

Dans cette piste d'évolution, CONTROLE_DROIT_PROPOSITION pourrait référencer une PARTIE titulaire et la PERSONNE représentante. Cette analyse ne constitue pas une décision d'ajout au MVP. La gestion structurée du mandat (validité détaillée, renouvellement, révocation, signataires ou portée réutilisable) est explicitement hors du périmètre V1.0 par DEC-062. Aucune entité MANDAT_REPRESENTATION ni aucun champ dédié à son cycle de vie ne doivent être ajoutés au MCD 2.8.

### 3.4 Points encore ouverts

DEC-060 a résolu le choix de périmètre : personnes morales, indivisions et successions restent hors du parcours standard automatisé. Restent toutefois à définir hors du modèle structurel minimal :

1. les justificatifs recevables, leur vérification, leur conservation et la procédure d'examen manuel des cas exceptionnels (OPEN-016) ;
2. la manière de tracer dans l'application un cas exceptionnel qui aurait reçu une validation humaine favorable, sans inventer de PERSONNE fictive.

DATA-OPEN-07 est résolu pour la V1.0 par DEC-061 et DEC-062.


## 4. Références métier : échanges et historiques

### 4.1 ECHANGE_MEDIATION

Le MCD identifie déjà six contextes possibles : DEMANDE_BAILLEUR, ANNONCE, DEMANDE_VISITE, DEMANDE_LOCATION, LOCATION et RECLAMATION.

**Option recommandée pour ce périmètre connu :** conserver une référence étrangère typée pour chacun de ces contextes, avec une règle d'exclusivité imposant qu'un échange soit rattaché à un seul contexte. Le contrôle peut être réalisé par une contrainte adaptée au SGBD ou par une structure de tables de liaison typées. Une simple paire `type_contexte + id_contexte` en texte ou entier libre ne garantit pas l'existence du dossier référencé.

Avantage : chaque lien pointe vers une vraie clé et reste vérifiable. Limite : l'ajout d'un nouveau contexte demande une évolution explicite du schéma et de ses contraintes. Cela est acceptable tant que la liste des contextes reste maîtrisée.

### 4.2 EVENEMENT_METIER

Le journal transversal est plus large : les écrans présentent des historiques dans plusieurs processus, et le MCD actuel ne donne qu'un type d'objet accompagné d'un identifiant polymorphe.

Trois solutions sont à comparer après inventaire précis des historiques Figma :

- **Références typées dans EVENEMENT_METIER :** plusieurs clés étrangères facultatives, avec exactement une cible par événement. Solution directe si la liste des objets historisés est finie et stable.
- **Dossier métier commun :** un identifiant commun de dossier, lié de manière contrôlée à chaque agrégat métier éligible ; les événements pointent vers ce dossier. Solution plus homogène si de nombreux domaines partagent réellement le même cycle de vie, mais elle ajoute une abstraction et des associations à maintenir.
- **Historiques spécialisés par domaine :** une table d'historique pour chaque agrégat. Solution très explicite, mais répétitive et plus coûteuse à faire évoluer.

**Proposition :** ne pas choisir la solution physique à ce stade. Inventorier les objets exacts visés par les timelines (et distinguer un événement de dossier, un événement de notification, une note interne et une tentative d'envoi). Si les objets peuvent être ramenés à une liste fermée de dossiers, privilégier les références typées ; si l'inventaire montre une vraie racine commune, étudier DOSSIER_METIER. Le journal ne doit jamais devenir un moyen de notifier automatiquement un message interne.

### 4.3 Règle commune

ECHANGE_MEDIATION et EVENEMENT_METIER ont des finalités différentes. Le premier documente un échange ou un relais entre ZEYNA et une partie externe ; le second retrace les opérations et transitions d'un dossier. Ils peuvent partager un mécanisme de rattachement au même dossier si celui-ci est validé, mais ne doivent pas être fusionnés en une seule entité.

## 5. Contreparties financières et MCD-OPEN-08

Un mouvement financier possède une source et un destinataire. Ces rôles ne peuvent pas être limités à PERSONNE : ZEYNA peut être l'une des parties, et une organisation peut être la contrepartie. Il faut également conserver le fait qu'un loyer payé directement au bailleur à marge nulle n'est pas un encaissement ZEYNA.

La question MCD-OPEN-08 reste indépendante de DEC-060 : ZEYNA comme contrepartie interne ne se confond pas avec le titulaire du droit sur un logement. La représentation des mouvements financiers doit être arbitrée séparément. Le supertype PARTIE n'est donc pas adopté par la seule décision DEC-060.
- `partie_source_id` ;
- `partie_destinataire_id`.

ZEYNA serait enregistrée comme ORGANISATION ; les personnes physiques seraient des PERSONNE ; les organisations externes seraient des ORGANISATION. Cette approche permet des clés étrangères réelles et distingue l'acteur juridique de l'utilisateur COMPTE qui saisit ou enregistre le mouvement.

Une solution de clés étrangères contrôlées ou de relations typées restera nécessaire ; il ne faut pas remplacer le problème par deux champs texte libres ou une association polymorphe non contrôlée.

La forme exacte de PARTIE et de ses sous-types dépend donc de l'arbitrage MCD-OPEN-09. Les mouvements eux-mêmes restent aussi conditionnés par FIN-OPEN-02 et OPEN-045 ; cette proposition ne donne aucune autorisation d'encaisser ou de reverser des fonds.

## 6. Ordre de résolution proposé

1. **Valider le périmètre des parties** : personnes physiques, personnes morales, collectifs ; préciser la place de ZEYNA.
2. **Valider l'identité et la connexion** : procédure de rapprochement PERSONNE, identifiant de connexion et traitement des demandes successives sans compte.
3. **Ne pas élargir le contrôle du droit** au-delà du contrôle humain minimal fixé par DEC-061/062 ; les pièces juridiques restent dans OPEN-016.
4. **Inventorier les cibles du journal** : déterminer les objets réellement concernés par les historiques avant de choisir entre références typées et dossier commun.
5. **Mettre à jour MCD et UML ensemble** : seulement après les arbitrages, réviser les entités, relations, cardinalités et contraintes conceptuelles.
6. **Préparer le MLD** : clés étrangères, unicités, contraintes d'exclusivité, nullabilité et stratégie de rapprochement ; ne pas générer SQL ou Prisma avant validation du MCD.

## 7. État après cette proposition

| Point | État |
|---|---|
| DEC-055 — un compte au maximum par personne | Accepté et conservé |
| MCD-OPEN-01 — rapprochement des PERSONNE | Ouvert ; proposition de rapprochement contrôlé |
| DATA-OPEN-02 — identifiant de connexion | Ouvert ; décision distincte à prendre |
| DATA-OPEN-06 — demandes successives d'un même candidat | Ouvert ; dépend du processus de rapprochement |
| MCD-OPEN-09 — nature du titulaire du droit | Résolu pour la V1.0 par DEC-060 ; personne physique dans le parcours standard, cas particuliers examinés manuellement |
| DATA-OPEN-07 — contrôle du droit par logement | Résolu par DEC-061/062 ; qualité examinée unique, contrôle manuel dans le MCD 2.8 |
| OPEN-016 — justificatifs, signataires et conservation | Ouvert ; pièces recevables, vérification et traçabilité à préciser |
| MCD-OPEN-02 — références des échanges et événements | Ouvert ; solution adaptée par type d'objet |
| MCD-OPEN-08 — contreparties financières | Ouvert ; dépend de la représentation des PARTIE |

**Le périmètre du titulaire du droit est fixé par DEC-060, la séparation demande/contrôle par DEC-061 et le niveau minimal de modélisation par DEC-062.** Le MCD 2.8 et son diagramme UML conservent uniquement les informations nécessaires au contrôle manuel. MCD-OPEN-01/02/08 et DATA-OPEN-02/06 restent ouverts ; OPEN-016/045 portent les précisions juridiques et opérationnelles.


## 8. Arbitrages validés après revue du MLD — DEC-063 à DEC-065

Les options décrites aux sections 4 et 5 sont désormais arbitrées pour le MVP V1.0. Les décisions suivantes remplacent les propositions encore ouvertes de cette note :

- **MCD-OPEN-02 — DEC-063 :** ECHANGE_MEDIATION et EVENEMENT_METIER utilisent chacun six références étrangères typées vers DEMANDE_BAILLEUR, ANNONCE, DEMANDE_VISITE, DEMANDE_LOCATION, LOCATION et RECLAMATION. Une seule référence est renseignée par enregistrement. Les événements d'objets enfants sont rattachés au dossier racine. Aucun DOSSIER_METIER commun et aucune table d'historique spécialisée ne sont ajoutés.
- **MCD-OPEN-08 — DEC-064 :** la source et le destinataire de MOUVEMENT_FINANCIER sont chacun de nature ZEYNA ou PERSONNE. Une FK vers PERSONNE est renseignée uniquement pour la nature PERSONNE. ZEYNA est représentée par une valeur contrôlée ; aucun supertype PARTIE, aucune PERSONNE fictive et aucune entité ORGANISATION/COLLECTIF ne sont ajoutés.
- **Déclarant du paiement direct — DEC-065 :** la déclaration est rattachée à une PERSONNE. Aucun rattachement direct à COMPTE n'est ajouté.

Ces arbitrages ne créent aucune entité, aucun écran et aucun parcours supplémentaire. FIN-OPEN-02 et OPEN-045 restent distincts et continuent de conditionner toute collecte réelle de fonds.


## 9. Mise à jour après DEC-066 — 22 décembre 2026

DATA-OPEN-02 est résolu par la décision acceptée DEC-066. Chaque compte, quel que soit son profil, possède un identifiant de connexion choisi par l'utilisateur lors de sa création ou de son activation. Cet identifiant est obligatoire, unique parmi les comptes et indépendant de l'adresse e-mail et du numéro de téléphone, qui restent des coordonnées de contact.

La contrainte est représentée dans COMPTE par l'attribut obligatoire et unique `identifiant_connexion`. AUTH-01 et PRO-02 utilisent cette donnée ; le formulaire AUTH-02 d'inscription étudiant devra être aligné pour la recueillir également. Le format exact, les règles de casse/normalisation et les modalités de modification ne sont pas fixés par DEC-066.

La présente note conserve ses analyses historiques, mais ses tableaux de statut sont à lire avec les décisions plus récentes : DATA-OPEN-02 n'est plus ouvert. Aucun nouvel objet métier ni aucune extension du périmètre n'est introduit.
