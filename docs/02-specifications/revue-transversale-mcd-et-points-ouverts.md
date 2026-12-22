# Revue transversale du MCD et des points ouverts — MVP V1.0

**Référence :** REV-MCD-001  
**Version :** 1.7 — intégration de DEC-076 sur le périmètre financier  
**Date :** 22 décembre 2026  
**Branche analysée :** `docs/visit-request-workflow`  
**Documents de référence :** journal des décisions, périmètre MVP, registre des points à arbitrer, MCD 3.9, MLD 0.12, UML 3.9, SPEC-NOT-001 v1.1 et spécifications métier des domaines visités.  
**Statut :** Revue de cohérence non décisionnelle ; aucun arbitrage métier nouveau n'est créé.

## 1. Conclusion générale

Le MCD-MVP-002 v3.9 couvre les domaines identifiés dans les écrans fonctionnels Figma, conformément à DEC-054. Il conserve **52 entités et 106 associations conceptuelles distinctes**, alignées sur les couples d'entités du diagramme UML. Le tableau de bord ADM-00 et le menu ADM-08 sont décrits comme des vues de lecture et de navigation : ils n'ajoutent pas d'entité métier dédiée.

Le référentiel conceptuel courant est le MCD-MVP-002 v3.9, traduit en MLD-MVP-001 v0.12. Les questions encore ouvertes sont suivies dans le registre ; certaines concernent les données ou les cardinalités des domaines non clos, d'autres les processus, l'expérience, la conformité ou la mise en production. FIN-OPEN-02 est résolu par DEC-076 : les parcours financiers restent inclus dans la V1.0, mais les mouvements réels sont bloqués en production avant validation d'OPEN-045. La présence d'un MLD cohérent ne signifie pas que tous les prérequis V1.0 sont clos ni que l'implémentation peut commencer.

**Conclusion : le MCD 3.9 et le MLD 0.12 constituent les référentiels de modélisation courants.** Ils conservent explicitement les points non résolus ; leur cohérence structurelle ne vaut ni clôture de toutes les exigences V1.0 ni autorisation de démarrer l'implémentation ou la mise en production.

## 2. Décisions stabilisées à ne pas rouvrir sans nouveau besoin

Les décisions suivantes constituent les invariants du modèle actif :

| Référence | Règle établie | Portée pour la revue |
|---|---|---|
| DEC-002 | Tous les échanges étudiant–bailleur passent par ZEYNA. | Aucun échange, notification ou mécanisme de contact direct ne doit être introduit. |
| DEC-005 à DEC-010 | L'adresse e-mail est obligatoire pour une demande de visite et son rattachement est protégé par code et limites de sécurité. | DATA-OPEN-01 porte sur l'alignement de PUB-03 avec la règle déjà décidée, pas sur le choix de rendre l'e-mail obligatoire. |
| DEC-011 | Trois qualités permettent de proposer un logement : propriétaire, titulaire d'un autre droit autorisant la mise en location, représentant mandaté. | Le formulaire et le modèle doivent conserver la distinction entre proposant, titulaire du droit et mandataire. |
| DEC-015 / DEC-016 / DEC-036 | Les versions d'annonce sont immuables ; le logement peut avoir des annonces successives, avec au plus une annonce publiée à la fois. | La contrainte temporelle de publication ne doit pas être remplacée par une cardinalité 1–1 simpliste. |
| DEC-018 | La demande de visite, l'avis post-visite et la demande de location sont trois démarches distinctes. | Un avis positif ne crée jamais automatiquement une demande de location. |
| DEC-037 / DEC-038 | La hiérarchie est Ensemble immobilier (facultatif) → Bâtiment → Logement. | Un logement appartient à un bâtiment ; un bâtiment appartient à zéro ou un ensemble immobilier. |
| DEC-049 / DEC-054 | DEC-054 élargit le périmètre initial et remplace les exclusions de DEC-049 relatives à la location, au contrat, aux paiements, à la caution et aux réclamations. | DEC-049 reste une trace historique et ne doit pas servir à exclure ces domaines du MVP actif. |
| DEC-055 / DEC-057 | Une personne possède au maximum un compte ; le type de rôle interne reste ADMINISTRATEUR et peut être attribué à plusieurs membres disposant chacun de leur propre compte. | Ne pas réintroduire une limite globale à un seul administrateur, ni le cumul avec un profil opérationnel actif. |
| DEC-058 | Le passage étudiant vers bailleur réutilise le même compte après acceptation. | Aucun deuxième compte ni cumul de profils actifs. |
| DEC-059 | La marge sur caution est distincte de la marge de loyer et n'est pas incluse dans la restitution à l'étudiant. | FIN-OPEN-01 est résolu ; la qualification légale reste soumise à OPEN-019/045. |
| DEC-060 | Dans le parcours standard V1.0, le titulaire du droit est une personne physique ; les personnes morales, indivisions et successions sont traitées manuellement hors parcours standard automatisé. | MCD-OPEN-09 est résolu pour la V1.0 ; DATA-OPEN-07 et OPEN-016 restent à préciser. |

Les sujets déjà résolus et conservés comme tels dans le registre sont notamment OPEN-010, OPEN-042, MCD-OPEN-06, MCD-OPEN-07, MCD-OPEN-09 et VIS-OPEN-10. MCD-OPEN-06 limite le contexte d'une réclamation à zéro ou un objet parmi visite, annonce et location ; MCD-OPEN-07 et OPEN-010/042 sont alignés sur DEC-057 ; MCD-OPEN-09 est limité au parcours standard V1.0 par DEC-060.

## 3. Sujets qui peuvent modifier le MLD ou les contraintes structurelles

Ces points doivent être clarifiés, ou faire l'objet d'une décision explicite de modélisation provisoire, avant de figer les clés, contraintes et cardinalités du MLD.

### 3.1 Identité, comptes et droit à proposer

- **MCD-OPEN-01 / DATA-OPEN-06 : rapprochement des personnes.** DEC-055 fixe l'unicité du compte par personne, mais ne définit pas comment éviter les doublons de fiches PERSONNE créées à travers des demandes anonymes, des demandes bailleur successives ou des coordonnées partagées/modifiées. La règle d'un seul compte ne résout pas la fusion ou le rapprochement des fiches sans risque d'erreur.
- **DATA-OPEN-02 : identifiant de connexion bailleur.** PRO-02 demande un identifiant, mais le formulaire ne dit pas s'il s'agit de l'e-mail, du téléphone ou d'un nom d'utilisateur. L'unicité et les champs de COMPTE ne peuvent pas être figés définitivement sans cette précision.
- **MCD-OPEN-09 : résolu pour la V1.0 par DEC-060.** Le titulaire du droit dans le parcours standard est une personne physique, représentée par PERSONNE. Les personnes morales, indivisions et successions sont examinées manuellement au cas par cas par l'équipe ZEYNA, hors parcours standard automatisé ; le modèle n'ajoute ni ORGANISATION ni COLLECTIF et n'utilise pas de PERSONNE fictive. La manière de tracer un cas exceptionnel ayant reçu un avis humain favorable reste à préciser dans OPEN-016.
- **DATA-OPEN-07 / OPEN-016 : distinction du proposant, du titulaire et du représentant.** Le formulaire PRO-01 doit préciser les informations respectives de ces rôles. OPEN-016 conserve les questions relatives aux justificatifs, à leur vérification, à la conservation et à la traçabilité du traitement manuel. Les copies sensibles ne sont pas stockées dans la V1.0 tant que leur nécessité et leur cadre ne sont pas validés.
- **DATA-OPEN-08 / OPEN-046 : changement de profil.** DEC-058 règle déjà la transition sur le même compte. Le parcours d'entrée et les états d'interface restent à concevoir ; ce point affecte surtout l'interface et le rattachement de la demande, pas le principe de cardinalité des profils.

### 3.2 Références et intégrité des relations

- **MCD-OPEN-02 : références polymorphes.** EVENEMENT_METIER et ECHANGE_MEDIATION ne peuvent pas reposer, dans le MLD, sur un simple couple type d'objet / identifiant non contrôlé. Il faut choisir une solution assurant l'intégrité référentielle : relations typées, dossiers communs ou historiques spécialisés. Ce constat décrit l'état antérieur à DEC-063 ; le choix est désormais arrêté et documenté à la section 15.
- **MCD-OPEN-08 : contreparties des mouvements financiers.** Le modèle doit représenter ZEYNA comme partie interne et les personnes/parties externes source ou destinataire sans multiplier les liens polymorphes non contrôlés. Ce constat décrit l'état antérieur à DEC-064 ; la représentation retenue est documentée à la section 15.

### 3.3 Logements, visites et demande de location

- **DATA-OPEN-04 : bâtiment et unité — résolu par DEC-068.** BAI-04 doit permettre de sélectionner ou créer un bâtiment, avec rattachement facultatif à un ensemble immobilier, et recueillir un repère d'unité obligatoire et unique dans le bâtiment. L'alignement des variantes Desktop, Tablette et Mobile reste à réaliser par le responsable frontend.
- **DATA-OPEN-01 : e-mail de demande de visite.** Le champ est obligatoire par DEC-005, mais absent du formulaire PUB-03 observé. Le modèle et le parcours doivent être alignés ; la règle de sécurité ne doit pas être affaiblie pour refléter une omission de maquette.
- **DATA-OPEN-05 / VIS-OPEN-02 : séquence de créneaux — résolu par DEC-069.** ZEYNA prépare trois créneaux initiaux pour le bailleur ; le bailleur en accepte un ou propose d'autres disponibilités ; ZEYNA relaie les créneaux acceptés à l'étudiant ; celui-ci en confirme un. Toute demande d'autre moment repasse par ZEYNA. La confirmation finale exige l'accord des deux parties sur le même créneau. Les écrans concernés restent à aligner par le responsable frontend.
- **OPEN-022 à OPEN-025 : demande de location.** Le parcours étudiant de dépôt manque dans Figma, alors que ADM-09 représente le traitement interne. Les champs minimaux, le compte requis, la référence, les pièces éventuelles, les demandes concurrentes, les décisions et les transitions doivent être définis avant de figer les contraintes et le cycle de DEMANDE_LOCATION.
- **OPEN-023 / MCD-OPEN-03 : pièces de candidature.** PIECE_DEMANDE_LOCATION reste conditionnelle. Ne pas créer une collecte obligatoire ou un catalogue de justificatifs sans définition explicite des documents, des étapes, des accès et des durées.

### 3.4 Contrat, échéancier et flux financiers

- **OPEN-026 / OPEN-027 : contrat et signature.** Le MCD peut conserver la séparation LOCATION, CONTRAT_LOCATION, VERSION_CONTRAT et SIGNATURE_CONTRAT, mais les champs du document, les versions, les signatures, les preuves, les signataires et les règles de conservation restent à préciser.
- **OPEN-028 / MCD-OPEN-05 : échéanciers.** Les dates, la périodicité, les prorata, les changements de terme et le régime de caution influencent les attributs et les échéances. Pour la caution, la représentation doit rester compatible avec le régime légal qui sera confirmé.
- **OPEN-029 / OPEN-030 : paiements et reversements.** Les preuves, références, corrections, annulations, paiements partiels, rôles d'opérateur et confirmations de reversement restent à préciser. Ils influencent le détail des mouvements et leurs états.
- **OPEN-031 / MCD-OPEN-04 : loyer payé directement au bailleur.** Ce paiement ne doit pas être enregistré comme encaissement ZEYNA. Il faut néanmoins définir l'information, la déclaration ou la preuve qui permet de faire évoluer l'échéance vers un état payé.
- **OPEN-032 à OPEN-034 : caution, retenue, sortie et restitution.** Les montants de base et de marge sont séparés par DEC-059, mais les preuves, dates, échéances, mouvements, décisions, corrections et délais restent à préciser.
- **FIN-OPEN-02 / OPEN-045 : périmètre financier et conformité.** FIN-OPEN-02 est résolu par DEC-076 : les écrans et parcours sont inclus, mais les mouvements réels sont bloqués en production jusqu'aux validations d'OPEN-045.

### 3.5 Réclamations, notifications et historique

- **OPEN-035 à OPEN-037 : réclamations.** Le parcours de création manuelle et les entités RECLAMATION / NOTE_INTERNE_RECLAMATION sont représentés, mais le catalogue complet de types, les transitions, les décisions, le rapprochement des personnes et l'import éventuel de pièces restent à définir. PIECE_RECLAMATION demeure conditionnelle.
- **OPEN-040 / OPEN-041 : notifications.** Les modèles, déclencheurs, destinataires, canaux, variables, habilitations, tests, statuts, reprises et règles d'idempotence sont désormais arbitrés par DEC-074/075 et décrits dans SPEC-NOT-001 v1.1. Aucun SMS n'est activé. Le choix des fournisseurs et les durées de conservation restent des prérequis distincts (OPEN-020).

## 4. Clarification du périmètre financier : DEC-014, DEC-054 et DEC-076

Les décisions suivantes doivent être lues ensemble :

1. **DEC-014** indique explicitement qu'aucun encaissement ni reversement réel n'est réalisé dans le MVP avant validation des prérequis ; DEC-076 précise que cette règle ne retire pas les écrans et parcours du périmètre fonctionnel.
2. **DEC-054** inclut les écrans ADM-09 à ADM-14 au MVP, y compris les paiements et cautions, sous réserve des validations juridiques et réglementaires avant production.
3. **PER-MVP-001** et les spécifications financières décrivent le suivi des paiements, des encaissements, des reversements et des mouvements de caution. OPEN-045 interdit toute mise en production de ces opérations avant les validations requises.

DEC-076 tranche cette articulation :
- les parcours, écrans et fonctions de suivi financiers font partie du MVP V1.0 ;
- les opérations réelles de collecte, détention, transfert, reversement et remboursement restent désactivées en production avant validation d'OPEN-045 ;
- avant cette validation, les essais sont limités à un environnement hors production et à des données fictives ;
- OPEN-019 et OPEN-031 conservent leurs sujets propres et ne sont pas clôturés par DEC-076.

**État : FIN-OPEN-02 est résolu par DEC-076.** Les parcours et écrans financiers restent inclus dans la V1.0 ; toute opération réelle de collecte, détention, transfert, reversement ou remboursement reste désactivée en production avant validation d'OPEN-045. Les essais préalables utilisent uniquement un environnement hors production et des données fictives. OPEN-019 (régime et assiette de la caution), OPEN-031 (preuve du paiement direct) et OPEN-045 (conformité préalable) restent ouverts selon leur portée propre.

## 5. Questions transversales qui n'ajoutent pas nécessairement d'entités au MCD

Les questions suivantes affectent l'interface, le fonctionnement ou la mise en production, mais ne justifient pas automatiquement de nouveaux objets de données :

| Références | Domaine | Nature de la question |
|---|---|---|
| OPEN-002 / OPEN-003 / OPEN-004 | Accès et comptes bailleurs | Écrans de connexion, motifs, effets de suspension/réactivation et notifications. |
| OPEN-008 / OPEN-013 / OPEN-015 | Coordonnées et médiation | Coordonnées officielles ZEYNA, canaux utilisés par l'équipe et gestion d'une adresse e-mail inaccessible ou modifiée. |
| OPEN-009 / OPEN-043 | Responsive | Actions et écrans réservés à Desktop ou à adapter ; respecter les variantes déjà présentes. |
| OPEN-012 / OPEN-017 / OPEN-018 / OPEN-021 | Formulaires, délais, photos, modification | Validation des champs, calendrier opérationnel, paramètres de traitement d'image et champs déclenchant une nouvelle vérification. |
| VIS-OPEN-03 | Refus et retrait d'annonce | **Résolu par DEC-070 :** motifs obligatoires, commentaire facultatif, décision de clôture par ZEYNA et contrôle de la disponibilité avant retrait selon DEC-016. |
| VIS-OPEN-06 | Annulation d'une demande de visite | **Résolu par DEC-071 :** annulation par l'étudiant avant confirmation ; après confirmation, coordination par ZEYNA à la demande de l'étudiant ou du bailleur ; clôture éventuelle par ZEYNA après examen ; aucune annulation rétroactive après visite effectuée. L'historique est conservé. L'état LOC-02 « Annulée » doit être corrigé par le responsable frontend. |
| VIS-OPEN-09 | Demandes multiples et visiteurs | **Résolu par DEC-072 :** une seule demande active par couple PERSONNE/VERSION_ANNONCE publiée ; nouvelle tentative dirigée vers le dossier existant ; nouveau dossier possible après annulation, refus ou clôture si l'offre reste publiée et disponible. Une demande représente un demandeur principal ; aucun accompagnant n'est enregistré. La règle ne rapproche pas les fiches PERSONNE distinctes. |
| OPEN-038 | Avis post-visite | **Résolu par DEC-073 :** l'étudiant auteur peut consulter son avis ; les comptes ADMINISTRATEUR actifs peuvent consulter l'avis complet ; aucun accès direct pour le bailleur et aucune publication publique. L'avis envoyé est définitif et non modifiable ; sa conservation reste soumise à OPEN-020. |
| OPEN-039 | Confirmation de visite effectuée | **Résolu par DEC-073 :** l'étudiant ou le bailleur informe ZEYNA ; un compte ADMINISTRATEUR actif vérifie l'information et enregistre explicitement la visite dans ADM-06. L'auteur, la date et le changement d'état sont tracés dans EVENEMENT_METIER ; aucune confirmation automatique liée à l'heure prévue et aucune preuve téléversée ne sont imposées. L'action d'interface reste à créer par le responsable frontend. |
| OPEN-040 | Modèles et gouvernance des notifications | **Résolu par DEC-074 :** neuf modèles actifs, déclencheurs et destinataires définis ; « Visite effectuée » désactivé ; WhatsApp/e-mail actifs, SMS inactif ; variables autorisées et habilitations fixées ; les tests vont uniquement à l'administrateur déclencheur et sont exclus du journal normal. | ADM-07 ; SPEC-NOT-001 v1.1 |
| OPEN-041 | Résultat, reprises et conservation des notifications | **Résolu par DEC-075 :** statuts par canal et agrégation globale définis ; LU exige un accusé explicite ; aucune reprise automatique ; reprise manuelle après échec définitif ; vérification si résultat incertain ; idempotence événement/modèle/personne ; tentatives uniques par notification/canal/numéro ; export réduit aux données utiles. Conservation soumise à OPEN-020. | ADM-07 ; SPEC-NOT-001 v1.1 |
| OPEN-044 | Liens du prototype | Enchaînements de navigation à valider entre les écrans ADM-09 et ADM-10/ADM-11. |
| OPEN-046 | Changement de profil | Point d'entrée et suivi de la demande, alors que la règle métier de DEC-058 est déjà fixée. |
| OPEN-047 / OPEN-048 | Tableau de bord et menu | Calcul des compteurs/priorités/alertes et destinations de menu sans écran identifié. |
| OPEN-019 / OPEN-020 / OPEN-045 | Juridique, conservation et conformité | Régime de caution, durées d'accès/conservation, protection des données, obligations juridiques et comptables. Ces sujets peuvent également modifier certains attributs et doivent être traités avant production. |

## 6. Doublons et croisements à maintenir lisibles

- **DATA-OPEN-05 et VIS-OPEN-02** désignaient le même arbitrage et sont résolus ensemble par DEC-069 ; aucune question métier distincte ne subsiste sur l'ordre des créneaux.
- **DATA-OPEN-07, OPEN-016 et MCD-OPEN-09** concernent le droit à proposer : les catégories sont décidées par DEC-011 ; la représentation du titulaire de droit et la collecte des données dans PRO-01 restent à clarifier.
- **MCD-OPEN-01 et DATA-OPEN-06** portent tous deux sur le rapprochement des personnes. DEC-055 fixe l'unicité du compte, pas la fusion des fiches PERSONNE.
- **OPEN-040 / OPEN-041 sont résolus par DEC-074/075** et détaillés dans SPEC-NOT-001 v1.1. Le journal métier EVENEMENT_METIER, la notification logique et les tentatives techniques restent distincts ; les durées de conservation relèvent d'OPEN-020.
- **OPEN-045** reste le prérequis de conformité à lever avant activation en production ; **FIN-OPEN-02 est résolu par DEC-076** et ne constitue plus une contradiction ouverte.

## 7. Ordre recommandé pour poursuivre la modélisation

1. **Respecter le verrou financier** : FIN-OPEN-02 est résolu par DEC-076 ; obtenir les validations OPEN-045 avant toute activation en production de mouvements réels.
2. **Figer l'identité et le droit à proposer** : résoudre MCD-OPEN-01, DATA-OPEN-02, DATA-OPEN-06 et DATA-OPEN-07 ; MCD-OPEN-09 est résolu pour la V1.0 par DEC-060. Préciser encore les coordonnées, les justificatifs et le traitement manuel des exceptions.
3. **Définir les références et contreparties** : étape réalisée par DEC-063 et DEC-064 ; ne bloque plus la traduction du MLD.
4. **Aligner les écrans après arbitrage** : transmettre au responsable frontend les corrections Figma de PUB-03, AUTH-02, BAI-04, ADM-06, BAI-03 et LOC-02 liées à DEC-005 et DEC-066 à DEC-073 ; les règles métier correspondantes sont désormais fixées.
5. **Compléter le parcours de location** : préciser OPEN-022 à OPEN-028 sans inventer les champs manquants.
6. **Sécuriser les flux et la sortie** : préciser MCD-OPEN-04 / MCD-OPEN-05 et OPEN-029 à OPEN-034.
7. **Compléter les réclamations** : traiter OPEN-035 à OPEN-037, en maintenant les pièces conditionnelles tant que leur nécessité n'est pas décidée. Les notifications OPEN-040/041 sont résolues par DEC-074/075 ; seuls le choix des fournisseurs et les durées de conservation restent à vérifier hors de ces arbitrages.
8. **Fermer les sujets d'expérience et de production** : traiter OPEN-043 / OPEN-044 / OPEN-046 à OPEN-048 et les points juridiques, de confidentialité, de conservation et d'exploitation.

Cet ordre est une recommandation de dépendances et non un nouveau plan validé par le porteur du projet.

## 8. Vérifications de structure au moment de la revue

Au dernier contrôle du dépôt sur la branche analysée :

- MCD : 52 entités proposées ;
- UML : 52 alias, sans doublon ;
- déclarations d'associations UML : 109 ;
- couples d'entités distincts représentés : 106 ; les trois couples répétés correspondent à des rôles distincts (compte candidat/décisionnaire, personne proposant/titulaire du droit, personne source/destinataire d'un mouvement financier) ;
- correspondance MCD–UML : 106 associations distinctes de chaque côté, aucune association manquante ou supplémentaire ;
- balises `@startuml` et `@enduml` : une paire ;
- blocs de notes PlantUML : équilibrés ;
- MLD 0.12 : 52 relations, 52 clés primaires et 118 références de clés étrangères ;
- contraintes DEC-075 : une notification par événement/modèle/personne et une tentative unique par notification/canal/numéro.

Ces contrôles vérifient la cohérence structurelle et les règles d'unicité documentées ; ils ne prouvent pas que tous les points métier, juridiques ou fournisseurs soient définitivement clos.

## 9. Conclusion et règle de sortie

Le MCD-MVP-002 v3.9 et le MLD-MVP-001 v0.12 constituent les référentiels conceptuel et logique courants de la V1.0. Les décisions DEC-063 à DEC-075 sont intégrées dans les livrables concernés. Les points restant ouverts sont limités aux sujets conservés dans le registre, notamment les réclamations, la conservation générale OPEN-020, les fournisseurs et les validations de conformité. Les arbitrages de notifications ne justifient aucune entité ni aucun attribut supplémentaire.

Cette revue reste non décisionnelle : elle constate les arbitrages déjà acceptés et leurs contrôles de cohérence ; elle ne crée aucune décision métier nouvelle et n'autorise pas à elle seule le démarrage de l'implémentation.

## 10. Proposition d'arbitrages structurels

La note [PROP-MCD-001 — Identité, parties et références métier](./proposition-arbitrages-structurels-identite-et-parties.md) conserve la trace des options examinées. MCD-OPEN-02 et MCD-OPEN-08 sont désormais résolus par DEC-063 et DEC-064 ; les décisions correspondantes et leur impact sur le MLD sont consignés à la section 15. L'option d'élargissement du titulaire à une personne morale ou à un collectif reste écartée pour la V1.0 par DEC-060.

## 11. Proposition de spécification de PRO-01 — SPEC-PRO-001

La première version de SPEC-PRO-001 avait proposé une séparation plus détaillée des qualités et des métadonnées de mandat. Cette proposition a ensuite été arbitrée : DEC-061 a fixé la séparation entre PRO-01 et le contrôle par logement, puis DEC-062 a limité le modèle au seul champ qualite_examinee et à une vérification humaine. **DATA-OPEN-07 est désormais résolu** ; la version de référence est SPEC-PRO-001 v1.2. Le MCD a depuis été mis à jour en version 3.0 par DEC-063 à DEC-065.

 
## 12. Mise à jour après DEC-061 — 22 décembre 2026

La présente revue a initialement été réalisée sur le MCD 2.5. Depuis, les arbitrages suivants ont été acceptés et intégrés au référentiel courant :

- **DEC-060** limite le titulaire du droit dans le parcours standard V1.0 aux personnes physiques ; personnes morales, indivisions et successions relèvent d'un examen manuel au cas par cas.
- **DEC-061** sépare la demande générale bailleur du contrôle du droit par logement/version : PRO-01 recueille la qualité déclarée du candidat, tandis que l'identité du titulaire et les informations du mandat sont recueillies dans le contrôle propre à chaque logement.
- **DATA-OPEN-07 est résolu pour la V1.0.** Le MCD et l'UML sont passés en version 2.7 ; le contrôle distingue désormais `qualite_proposant` et `nature_droit_titulaire`, et les métadonnées du mandat sont portées par JUSTIFICATIF_DROIT_PROPOSITION.
- **OPEN-016 reste ouvert** pour les pièces recevables, l'identification et la vérification des signataires, les modalités de consultation, les coordonnées supplémentaires éventuellement nécessaires, la conservation et la traçabilité des cas exceptionnels.

Cette mise à jour ne ferme pas les autres points structurels mentionnés dans REV-MCD-001 et ne vaut pas validation du MCD complet. Aucun MLD, SQL, schéma Prisma ni contrat OpenAPI n'est autorisé par DEC-061.


## 13. Mise à jour de cadrage après DEC-062 — 22 décembre 2026

Le retour du porteur de projet a demandé de limiter l'élargissement du MVP. DEC-062 applique ce principe au contrôle du droit :

- les trois qualités déclarées dans PRO-01 et le contrôle humain de chaque annonce sont conservés ;
- le contrôle identifie le proposant et le titulaire, avec un seul champ qualite_examinee ;
- les deux attributs détaillés et les métadonnées spécialisées du mandat sont retirés du MCD ;
- aucune entité ni aucun workflow autonome de gestion des mandats n'est ajouté ;
- les pièces restent vérifiées manuellement, sans téléversement ou stockage de copie ;
- le MCD et l'UML passent en version 2.8.

Cette simplification ne retire aucun écran fonctionnel Figma du périmètre décidé par DEC-054. Elle limite la profondeur des données et des automatismes aux besoins de la V1.0. OPEN-016 / OPEN-045 restent les références des questions juridiques et opérationnelles avant production.


## 14. Clôture du MCD — 22 décembre 2026

À cette date, le MCD-MVP-002 version 2.9 était retenu comme référentiel conceptuel de départ pour le MLD ; il est remplacé par la version 3.0 dans l'addendum de la section 15. **MCD-OPEN-01 est clôturé pour la V1.0 par exclusion du périmètre** : aucun mécanisme de détection, de rapprochement, de fusion ou de traitement manuel des doublons PERSONNE n'est prévu ; les éventuels doublons sont tolérés. Cette clôture n'ajoute aucune entité, aucun écran et aucune fonctionnalité.

Les autres points ouverts sont conservés dans le registre. Ils ne doivent être approfondis que s'ils sont indispensables à la traduction logique des entités et relations déjà présentes ou à une validation préalable à la production. Aucune hypothèse ne doit être transformée en nouvelle fonctionnalité. Le passage au MLD est autorisé sur cette base, avec signalement explicite des seules contraintes qui ne peuvent être déterminées sans arbitrage.


## 15. Arbitrages relationnels après revue du MLD — 22 décembre 2026

Les points structurels MCD-OPEN-02 et MCD-OPEN-08 ont été résolus par les décisions acceptées DEC-063 et DEC-064. L'ambiguïté de relation pour le déclarant d'un paiement direct est harmonisée par DEC-065.

- **MCD-OPEN-02 — DEC-063 :** ECHANGE_MEDIATION et EVENEMENT_METIER disposent chacun de six références étrangères typées vers les dossiers racines DEMANDE_BAILLEUR, ANNONCE, DEMANDE_VISITE, DEMANDE_LOCATION, LOCATION et RECLAMATION. Une seule référence est renseignée par enregistrement. Les événements portant sur des éléments enfants sont associés au dossier racine correspondant. Aucune abstraction DOSSIER_METIER ni table d'historique spécialisée n'est ajoutée.
- **MCD-OPEN-08 — DEC-064 :** chaque source et destinataire d'un MOUVEMENT_FINANCIER est identifié comme ZEYNA ou PERSONNE. La FK vers PERSONNE est renseignée si et seulement si la partie est de nature PERSONNE. Le compte enregistreur reste un acteur distinct. Aucun supertype PARTIE ni entité ORGANISATION n'est ajouté.
- **DEC-065 :** DECLARATION_PAIEMENT_DIRECT identifie une PERSONNE déclarante et ne porte pas de FK directe vers COMPTE.

Le MCD et le diagramme UML sont mis à jour en version 3.0 ; le MLD-MVP-001 passe en version 0.3. Ces changements ferment les réserves de structure correspondantes sans élargir le périmètre. Les autres sujets listés dans le registre restent ouverts selon leur portée propre, notamment DATA-OPEN-02/03/04/05/06/08, OPEN-022 à OPEN-045, notamment OPEN-019, OPEN-031 et OPEN-045 ; FIN-OPEN-02 est résolu par DEC-076.

## 16. Mise à jour après DEC-074/075 — 22 décembre 2026

Les décisions DEC-074 et DEC-075 clôturent OPEN-040 et OPEN-041. Le processus de référence est SPEC-NOT-001 v1.1. Les neuf modèles actifs et leurs destinataires/déclencheurs sont fixés ; le modèle « Visite effectuée » et le canal SMS restent désactivés. Les envois de test sont réservés à l'administrateur qui les déclenche et ne créent pas de notification métier.

Les statuts par canal, leur agrégation, l'idempotence et les reprises manuelles sont définis. Le MCD reste à 52 entités et 106 associations conceptuelles distinctes, alignées sur l'UML ; le MLD conserve 52 relations, 52 clés primaires et 118 références de clés étrangères. DEC-075 précise seulement les contraintes d'unicité sur les colonnes existantes. Les fournisseurs ne sont pas sélectionnés et les durées de conservation restent soumises à OPEN-020.


## 17. Mise à jour après DEC-076 — 22 décembre 2026

FIN-OPEN-02 est résolu : le périmètre fonctionnel V1.0 conserve les écrans et parcours financiers ADM-12 à ADM-14. La phrase de DEC-014 n'exclut pas ces parcours ; elle interdit l'exécution de mouvements réels avant conformité. DEC-076 impose donc un verrou de production : aucune collecte, détention, transfert, reversement ou restitution réelle de fonds avant validation juridique, comptable, fiscale et réglementaire d'OPEN-045. Les essais antérieurs sont limités à un environnement hors production et à des données fictives.

Cette clarification ne modifie pas le modèle conceptuel et n'ajoute aucune entité, association ou attribut. OPEN-019 (régime et assiette de la caution), OPEN-031 (déclaration et preuve d'un loyer payé directement au bailleur) et OPEN-045 (validations préalables) restent ouverts.
