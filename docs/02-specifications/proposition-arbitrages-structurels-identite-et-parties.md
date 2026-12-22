# Proposition d'arbitrages structurels — identité, parties et références métier

**Référence :** PROP-MCD-001  
**Version :** 1.0  
**Date :** 22 décembre 2026  
**Statut :** Proposition de modélisation — aucune décision métier créée  
**Branche de travail :** `docs/visit-request-workflow`  
**MCD de référence :** MCD-MVP-002, version 2.5

## 1. Objet de la note

Cette note prépare les arbitrages qui doivent précéder le gel des clés et des cardinalités du futur MLD. Elle traite ensemble les sujets qui se conditionnent mutuellement :

- MCD-OPEN-01 et DATA-OPEN-06 : rapprochement fiable des fiches PERSONNE ;
- DATA-OPEN-02 : identifiant de connexion ;
- MCD-OPEN-09, DATA-OPEN-07 et OPEN-016 : titulaire du droit, proposant et représentant ;
- MCD-OPEN-02 : intégrité des références d'ECHANGE_MEDIATION et d'EVENEMENT_METIER ;
- MCD-OPEN-08 : parties source et destinataire d'un mouvement financier.

Les choix présentés sont des options argumentées. Ils ne modifient ni les décisions acceptées ni le MCD 2.5. Aucun attribut, type de partie ou nouveau processus ne doit être considéré comme validé à la seule lecture de cette proposition.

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

### 3.1 Règles existantes

DEC-011 distingue trois qualités du proposant :

- propriétaire ;
- titulaire d'un autre droit autorisant effectivement la mise en location ;
- représentant muni d'un mandat écrit et vérifiable.

Le contrôle porte sur le logement exact. La personne qui propose le logement et le titulaire du droit peuvent être différents. Les cas complexes, notamment indivision et succession, nécessitent un examen humain renforcé. Le MCD 2.5 rattache actuellement les deux rôles à PERSONNE ; cette représentation ne suffit pas si le titulaire est une organisation ou une entité collective.

### 3.2 Options

| Option | Périmètre | Conséquence de modélisation |
|---|---|---|
| A — personnes physiques uniquement | Seules les personnes physiques peuvent être enregistrées comme titulaires ; les autres cas sont hors V1.0 ou traités hors système | Le modèle actuel PERSONNE suffit, mais le périmètre est restreint et les cas collectifs ne sont pas structurés |
| B — personne physique et personne morale | Une société ou autre personne morale peut être titulaire ; indivision et succession restent soumises à examen manuel hors représentation collective formalisée | Ajouter une notion de partie juridique et une organisation ; le représentant reste une PERSONNE |
| C — personne physique, personne morale et collectif | Le modèle représente aussi les indivisions ou successions comme parties distinctes, avec membres ou représentants selon le cas | Modèle plus complet, mais nécessite de définir la composition, le représentant autorisé et les informations strictement nécessaires |

### 3.3 Proposition de structure à examiner

Pour ne pas faire porter à PERSONNE des concepts qu'elle ne représente pas, examiner un supertype conceptuel **PARTIE** :

- **PARTIE** : identité d'un acteur pouvant prendre part à une relation juridique ou financière ;
- **PERSONNE** : sous-type de PARTIE représentant exclusivement une personne physique ; COMPTE continue de référencer PERSONNE, jamais une organisation ou un collectif ;
- **ORGANISATION** : sous-type de PARTIE représentant une personne morale, y compris ZEYNA lorsqu'elle intervient comme partie financière ;
- **COLLECTIF** : sous-type éventuel représentant une indivision, une succession ou une autre pluralité de titulaires, uniquement si ce cas entre effectivement dans le périmètre accepté.

Dans CONTROLE_DROIT_PROPOSITION, il faudrait alors distinguer explicitement :
- la PERSONNE qui dépose ou propose l'annonce ;
- la PARTIE titulaire du droit ;
- la PERSONNE représentante, lorsqu'il y en a une ;
- le mandat examiné, avec ses informations de validité et de portée.

Le mandat ne doit pas être confondu avec le justificatif de propriété ou avec l'identité du titulaire. Sa représentation (attributs du contrôle ou entité MANDAT_REPRESENTATION) dépendra du nombre de mandats, de leurs renouvellements et des écrans réellement nécessaires. La règle actuelle de non-stockage des copies de justificatifs reste applicable tant qu'elle n'est pas modifiée explicitement.

### 3.4 Arbitrages métier nécessaires

Avant de modifier le MCD, confirmer :

1. si une personne morale peut être titulaire d'un droit et proposer un logement dans la V1.0 ;
2. si une indivision ou une succession doit être représentée dans le système, ou seulement orientée vers un examen manuel hors parcours standard ;
3. si une demande bailleur peut être déposée par une personne agissant au nom d'une organisation, ou si le compte bailleur reste toujours celui d'une personne physique agissant comme représentant ;
4. quelles informations du mandat doivent être enregistrées pour vérifier sa portée et sa validité, sans stocker inutilement de données sensibles.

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

Si le supertype PARTIE est accepté, MOUVEMENT_FINANCIER pourrait référencer deux PARTIE distinctes :
- `partie_source_id` ;
- `partie_destinataire_id`.

ZEYNA serait enregistrée comme ORGANISATION ; les personnes physiques seraient des PERSONNE ; les organisations externes seraient des ORGANISATION. Cette approche permet des clés étrangères réelles et distingue l'acteur juridique de l'utilisateur COMPTE qui saisit ou enregistre le mouvement.

Si PARTIE n'est pas retenu, il faudra une autre représentation typée des contreparties. Il ne faut pas remplacer le problème par deux champs texte libres ou une association polymorphe non contrôlée.

La forme exacte de PARTIE et de ses sous-types dépend donc de l'arbitrage MCD-OPEN-09. Les mouvements eux-mêmes restent aussi conditionnés par FIN-OPEN-02 et OPEN-045 ; cette proposition ne donne aucune autorisation d'encaisser ou de reverser des fonds.

## 6. Ordre de résolution proposé

1. **Valider le périmètre des parties** : personnes physiques, personnes morales, collectifs ; préciser la place de ZEYNA.
2. **Valider l'identité et la connexion** : procédure de rapprochement PERSONNE, identifiant de connexion et traitement des demandes successives sans compte.
3. **Valider le contrôle du droit** : proposer, titulaire, représentant et données minimales du mandat.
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
| MCD-OPEN-09 — nature du titulaire du droit | Ouvert ; modèle PARTIE proposé à examiner |
| DATA-OPEN-07 / OPEN-016 — proposant, titulaire, mandat et justificatifs | Ouverts ; rôles à distinguer avant le MLD |
| MCD-OPEN-02 — références des échanges et événements | Ouvert ; solution adaptée par type d'objet |
| MCD-OPEN-08 — contreparties financières | Ouvert ; dépend de la représentation des PARTIE |

**Aucun arbitrage n'est réputé accepté par cette note.** Le MCD 2.5 et son diagramme UML ne sont pas modifiés par PROP-MCD-001. Les points ouverts ne peuvent être fermés qu'après validation explicite du porteur du projet et mise à jour du journal des décisions si une règle métier est arrêtée.
