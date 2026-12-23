# MCD complet — Référentiel conceptuel MVP V1.0 de ZEYNA

**Référence :** MCD-MVP-002  
**Version :** 3.9 — gouvernance, déclenchement et suivi des notifications (DEC-074/075)  
**Date :** 22 décembre 2026  
**Statut :** Référentiel conceptuel V1.0 validé comme base du MLD. DEC-063 à DEC-076 précisent les références métier, les contreparties financières, l'identifiant de connexion, les champs d'annonce, les règles de visite et la gouvernance des notifications. Les autres points explicitement reportés restent ouverts. Aucune extension du périmètre n'est autorisée.
**Diagramme :** [08-mcd-mvp-complet-v1.puml](./uml/08-mcd-mvp-complet-v1.puml)  
**Périmètre :** PER-MVP-001 v2.1 / DEC-054 et DEC-062  
**Source de traçabilité :** FIGMA-INV-001 — 210 plans de travail Desktop, Tablette et Mobile  
**Branche :** `docs/visit-request-workflow`

> Ce document remplace, pour la conception active, le MCD v0.1 historique centré sur les annonces et les visites. Il prend en compte tous les domaines Figma : identité et accès, bailleurs, biens, annonces, visites, avis, candidatures à la location, contrats, gestion locative, loyers, cautions, mouvements financiers, réclamations et notifications. Il reste une proposition : les points ouverts sont signalés et les attributs incertains ne doivent pas être figés silencieusement.

## 1. Objectif et principes de modélisation

Le MCD doit représenter les données nécessaires à tous les écrans fonctionnels recensés dans FIGMA-INV-001, tout en préservant les décisions métier et les historiques. Il ne reproduit pas un écran sous forme de tables : plusieurs écrans peuvent lire les mêmes données, et un état d'interface ne crée pas nécessairement une nouvelle entité.

Les principes utilisés sont les suivants :

1. **Séparer l'identité du compte.** Une personne peut être connue de ZEYNA sans posséder de compte (visiteur, candidat bailleur, personne concernée par une réclamation). Une personne possède au maximum un compte ZEYNA ; chaque compte appartient à une seule personne (DEC-055). Le compte authentifie cette personne ; le profil décrit son rôle opérationnel.
2. **Conserver les dossiers successifs.** Une demande de bailleur refusée, une nouvelle demande et un réexamen sont trois objets/événements distincts conformément à DEC-051 et DEC-052.
3. **Conserver les versions.** Les annonces et les contrats générés ont des versions historiques ; une décision porte sur une version précise.
4. **Séparer les processus.** Demande de visite, avis post-visite, demande de location, location, contrat, échéances, caution, mouvements financiers et réclamation ont chacun leur propre cycle de vie.
5. **Tracer les échanges médiatisés.** Les échanges étudiant–bailleur passent par ZEYNA (DEC-002). Les messages relayés, les décisions, les opérations financières et les notifications doivent pouvoir être reconstitués.
6. **Ne pas assimiler un flux direct à un encaissement ZEYNA.** Un loyer payé directement au bailleur lorsque la marge est nulle ne devient pas un mouvement reçu par ZEYNA ; la caution passe toujours par ZEYNA.
7. **Garder les règles incertaines ouvertes.** Une entité ou une relation indiquée comme provisoire doit être confirmée par l'arbitrage associé avant la conception physique.
8. **Limiter la profondeur au MVP.** Les validations humaines peuvent être consignées par un résultat, une date et un motif sans créer un sous-système pour chaque cas particulier (DEC-062).

### 1.1 Échelle de lecture des cardinalités

- `1` : obligatoire, exactement un.
- `0..1` : facultatif, au plus un.
- `0..N` : facultatif, plusieurs possibles.
- `1..N` : au moins un, plusieurs possibles.

Les cardinalités ci-dessous sont conceptuelles. Elles ne définissent pas encore les contraintes SQL ni le traitement des suppressions.

## 2. Vue d'ensemble par domaines

| Domaine | Écrans Figma | Objets principaux |
|---|---|---|
| Identité et accès | AUTH-01, AUTH-02, LOC-03, BAI-05 | Personne, compte, profil, rôle interne, vérification e-mail |
| Candidature bailleur | PRO-01, PRO-02, ADM-03, ADM-04 | Demande bailleur, réexamen, contrôle du droit, justificatif |
| Offre immobilière | PUB-02, PUB-03, BAI-01, BAI-04, ADM-01, ADM-02 | Ensemble immobilier, bâtiment, logement, annonce, version, photo, modération |
| Tarification de l'annonce | ADM-02, PUB-03 | Contrôle du loyer, références comparables, contrôle de caution |
| Visite | PUB-03, LOC-00 à LOC-02, BAI-02, BAI-03, ADM-05, ADM-06 | Demande, créneaux, médiation, notes internes, avis post-visite |
| Retour post-visite | LOC-02 | Avis post-visite |
| Contact public | PUB-05 | Message de contact |
| Demande de location | ADM-09 et parcours étudiant à compléter | Demande de location, pièces éventuelles, décisions |
| Location et contrat | ADM-09, ADM-12 | Location, contrat, version de contrat, signature |
| Loyers et échéances | ADM-12, ADM-14 | Échéance de loyer, déclaration de paiement direct |
| Caution et sortie | ADM-12, ADM-13, ADM-14 | Caution, échéance de caution, retenue, justificatif, sortie |
| Mouvements financiers | ADM-12, ADM-14 | Mouvement financier |
| Réclamations | ADM-10, ADM-11 | Réclamation, pièce, note interne |
| Notifications | ADM-07 et notifications des autres parcours | Modèle, version, notification, tentative d'envoi |
| Pilotage et navigation administrateur | ADM-00, ADM-08 | Vue de synthèse sur les dossiers existants ; navigation vers les modules, sans entité propre |
| Historique et sécurité | Historiques répartis dans les écrans | Événement métier, événement de sécurité |

## 3. Entités proposées

Le modèle comporte **52 entités proposées**, regroupées ci-dessous. Ce nombre est une base de discussion, pas une décision d'implémenter automatiquement 52 tables sans examen. Certaines entités sont nécessaires à la traçabilité ou à la séparation des processus ; d'autres restent conditionnées par les arbitrages expressément indiqués.

### 3.1 Identité, compte et autorisations

#### 1. PERSONNE

Représente une personne physique connue du système, qu'elle possède ou non un compte.

Attributs proposés :
- identifiant de personne ;
- prénom et nom ;
- téléphone principal ;
- adresse e-mail de contact ;
- dates de création et de mise à jour.

Une même personne peut être à l'origine d'une demande de visite, d'une demande bailleur, d'une demande de location ou être concernée par une réclamation. Pour la V1.0, aucun mécanisme de détection, de rapprochement ou de fusion de fiches PERSONNE n'est prévu. Les éventuels doublons sont tolérés et ne déclenchent ni procédure manuelle ni fonctionnalité dédiée. MCD-OPEN-01 est donc clôturé par exclusion du périmètre MVP.

#### 2. COMPTE

Représente les moyens d'authentification d'une personne. Chaque compte est rattaché à une seule PERSONNE et une PERSONNE ne peut posséder qu'un seul COMPTE au maximum (DEC-055). Cette règle reste vraie même si la personne change d'adresse e-mail ou de téléphone ; ces changements ne justifient pas la création d'un deuxième compte.

Attributs proposés :
- identifiant de compte ;
- personne associée ;
- identifiant de connexion ;
- empreinte sécurisée du secret d'authentification ;
- état du compte ;
- dates de création, d'activation et de suspension ;
- date de dernière authentification si elle est conservée.

L'identifiant de connexion est choisi par l'utilisateur lors de la création ou de l'activation du compte ; il est obligatoire et unique parmi les comptes COMPTE (DEC-066), indépendamment de l'e-mail et du téléphone de contact. Le compte bailleur n'est créé/activé qu'après validation. Un visiteur peut exister sans compte.

#### 3. PROFIL_COMPTE

Représente une période pendant laquelle un compte possède un type de profil opérationnel. Les changements de profil sont historisés ; les anciennes périodes ne sont pas écrasées.

Attributs proposés :
- identifiant de profil ;
- compte associé ;
- type de profil : étudiant ou bailleur ;
- état du profil : ACTIF ou TERMINE ;
- date de début d'activation ;
- date de fin (facultative tant que le profil est actif).

Aucun champ générique « informations propres au profil » n'est retenu. Les attributs spécifiques à l'étudiant ou au bailleur ne seront ajoutés que s'ils sont nécessaires à un écran ou à une règle métier identifiée, et seront alors nommés explicitement.

Un compte peut posséder plusieurs enregistrements PROFIL_COMPTE au cours de son existence, mais **un seul profil peut être actif à un instant donné**. Le type étudiant et le type bailleur ne sont jamais actifs simultanément (DEC-001). Un étudiant peut demander le passage au profil bailleur ; le changement n'intervient qu'après acceptation de la DEMANDE_BAILLEUR et se fait sur le même compte (DEC-058). Le terme « locataire » désigne le contexte d'une personne associée à une LOCATION ; il ne constitue pas un troisième profil opérationnel.

#### 4. ROLE_INTERNE

Référentiel des rôles de l'équipe ZEYNA.

Attributs proposés :
- identifiant ;
- code du rôle ;
- libellé ;
- description ;
- état actif/inactif.

Le seul type de rôle interne de la V1.0 est ADMINISTRATEUR. Il peut être attribué à plusieurs membres de l'équipe ZEYNA, chacun avec son propre COMPTE rattaché à sa propre PERSONNE (DEC-057). Aucun rôle distinct d'opérateur, modérateur, gestionnaire ou responsable financier n'est prévu. Un compte ayant une affectation ADMINISTRATEUR active ne peut pas avoir simultanément un profil opérationnel étudiant ou bailleur actif.

#### 5. AFFECTATION_ROLE_INTERNE

Historise l'attribution des rôles internes à un compte.

Attributs proposés :
- identifiant ;
- compte auquel le rôle est attribué ;
- rôle attribué ;
- compte ayant effectué l'attribution ;
- dates de début et de fin de validité.

Cette entité historise les affectations du rôle ADMINISTRATEUR aux membres de l'équipe ZEYNA. Plusieurs comptes peuvent recevoir ce rôle ; chaque membre utilise son propre compte personnel et une PERSONNE conserve au maximum un compte (DEC-055 et DEC-057). Pour un même compte, une seule affectation ADMINISTRATEUR peut être active à un instant donné. Un compte ne peut pas avoir simultanément une affectation ADMINISTRATEUR active et un profil opérationnel étudiant ou bailleur actif.

#### 6. CODE_VERIFICATION_EMAIL

Représente un code à usage limité servant notamment au rattachement sécurisé d'une demande de visite au compte étudiant.

Attributs proposés :
- identifiant ;
- compte destinataire ;
- adresse e-mail ciblée ;
- finalité du code (parcours de vérification concerné, notamment le rattachement d'une demande de visite) ;
- empreinte/hash du code (jamais le code en clair) ;
- date d'émission ;
- date d'expiration ;
- compteur de tentatives ;
- état : actif, utilisé, expiré, invalidé ;
- date de validation ou d'invalidation.

Les durées, tentatives et limites d'émission suivent DEC-005 à DEC-008 ; les dispositions CAPTCHA de DEC-008 à DEC-010 sont remplacées pour la V1.0 par DEC-077.

#### 7. EVENEMENT_SECURITE

Conserve les événements nécessaires à la sécurité du parcours de vérification.

Attributs proposés :
- identifiant ;
- compte associé, facultatif ;
- identifiant de session pseudonymisé, facultatif ;
- type d'événement (demande de code, échec de vérification, limite d'émission, suspension temporaire éventuelle, validation) ;
- horodatage ;
- empreinte pseudonymisée de l'origine technique ;
- résultat ;
- date de purge prévue.

Un événement peut être rattaché à un compte, à une session pseudonymisée ou aux deux ; il ne doit pas être rendu impossible par l'absence de compte, notamment avant la connexion ou après un échec de vérification. Les événements de session restent pseudonymisés. Les journaux de sécurité sont conservés 90 jours selon DEC-010 et DEC-077. Aucun événement CAPTCHA n'est produit en V1.0. Les codes et secrets ne sont jamais consignés en clair.

### 3.2 Candidature et validation du bailleur

#### 8. DEMANDE_BAILLEUR

Représente chaque demande pour devenir bailleur. Elle peut être déposée par une personne sans compte ou par un étudiant connecté qui demande le changement de son profil vers BAILLEUR.

Attributs proposés :
- identifiant et référence de demande ;
- personne candidate ;
- compte existant concerné, facultatif au dépôt (compte étudiant à convertir, le cas échéant) ;
- nature de la demande : activation initiale d'un accès bailleur ou changement du profil étudiant vers bailleur ;
- qualité générale déclarée du candidat : PROPRIETAIRE, TITULAIRE_AUTRE_DROIT ou REPRESENTANT_MANDATE (DEC-011 et DEC-061) ;
- nombre de logements envisagés ;
- quartier principal ;
- message facultatif ;
- consentement à être recontacté ;
- statut ;
- dates de dépôt, de prise en charge et de décision ;
- compte de l'administrateur ZEYNA ayant pris la décision initiale ;
- motif interne et motif communicable, conservés distinctement.

La qualité déclarée décrit le candidat au niveau de la demande générale ; elle ne désigne pas un titulaire unique pour tous les logements qu'il pourra proposer. Le contrôle du droit reste propre à chaque version d'annonce (DEC-061). Une personne peut déposer plusieurs demandes successives ; chaque dossier possède son propre identifiant et son historique (DEC-051). Si la personne possède déjà un compte étudiant, la demande lui est liée et, en cas d'acceptation, le profil étudiant est clôturé puis un profil bailleur est activé sur ce même compte. Tant que la demande est en cours ou refusée, le profil étudiant reste actif. Si la personne ne possède aucun compte, un seul compte lui est créé après acceptation. Dans les deux cas, aucun second compte n'est créé pour contourner DEC-055 (DEC-058).

#### 9. REEXAMEN_DEMANDE_BAILLEUR

Représente l'unique démarche de réexamen motivé possible pour une décision de refus donnée.

Attributs proposés :
- identifiant ;
- demande bailleur refusée concernée ;
- personne à l'origine du réexamen ;
- motivation ;
- statut et dates ;
- compte de l'administrateur ZEYNA chargé du réexamen ;
- compte de l'administrateur ayant pris la décision initiale, via la demande concernée ;
- décision et motif du réexamen.

Une demande refusée peut être liée à au plus un réexamen conformément à DEC-052. Le réexamen ne crée pas une nouvelle candidature et ne réécrit pas la décision initiale. Lorsqu'un autre administrateur ZEYNA est disponible, le réexamen est attribué à un compte différent de celui ayant pris la décision initiale (DEC-052 et DEC-057).

#### 10. CONTROLE_DROIT_PROPOSITION

Représente le contrôle par ZEYNA du droit du proposant à proposer un logement précis, pour une version d'annonce déterminée.

Attributs proposés :
- identifiant ;
- version d'annonce concernée ;
- personne proposant le logement (candidat bailleur ou représentant) ;
- personne physique titulaire du droit sur le logement (propriétaire ou titulaire d'un autre droit autorisant effectivement la mise en location) ;
- qualité examinée (`qualite_examinee`) : PROPRIETAIRE, TITULAIRE_AUTRE_DROIT ou REPRESENTANT_MANDATE ;
- résultat du contrôle ;
- motif et réserve ;
- compte de l'administrateur ZEYNA vérificateur ;
- date de vérification.

Les deux rôles PERSONNE sont obligatoirement identifiés dans le contrôle, mais peuvent désigner la même personne. Lorsque le proposant agit comme représentant, les deux personnes sont distinctes dans le parcours standard V1.0 : le représentant est la personne proposante et le mandant est le titulaire du droit (DEC-060 et DEC-061).

La qualité examinée décrit la manière dont la personne proposante justifie son droit pour ce logement précis. L'information générale de DEMANDE_BAILLEUR ne remplace jamais ce contrôle. Les deux personnes sont distinguées, mais une même PERSONNE peut occuper les deux rôles. Pour un représentant, ZEYNA contrôle manuellement le mandat et le droit du titulaire ; le MCD ne modélise pas le cycle de vie du mandat ni ses clauses détaillées (DEC-062).

Les personnes morales, indivisions et successions relèvent d'un examen manuel au cas par cas ; elles ne sont pas représentées par une PERSONNE fictive et ne sont pas validées automatiquement dans le parcours standard (DEC-060). La manière de tracer une éventuelle décision humaine favorable reste à préciser dans OPEN-016.

**Distinction obligatoire :** l'acceptation de la DEMANDE_BAILLEUR autorise l'accès au profil bailleur ; elle ne confère aucun droit général sur tous les logements. Chaque version d'annonce doit disposer d'un contrôle de droit favorable portant sur le logement précis avant sa publication.

#### 11. JUSTIFICATIF_DROIT_PROPOSITION

Référence chaque justificatif examiné dans le cadre d'un contrôle de droit.

Attributs proposés :
- identifiant ;
- contrôle concerné ;
- catégorie et type du justificatif examiné ;
- émetteur ou autorité d'origine, si pertinent ;
- dates utiles, lorsqu'elles sont disponibles ;
- résultat de vérification et commentaire interne.

L'entité conserve uniquement la trace générique du justificatif examiné. Elle ne gère pas les versions, renouvellements ou révocations d'un mandat. **Règle V1.0 :** l'application ne reçoit ni ne stocke la copie, le scan ou le fichier du justificatif ; aucune pièce sensible n'est téléversée (DEC-062).

### 3.3 Bâtiments, logements et annonces

#### 12. ENSEMBLE_IMMOBILIER

Regroupe plusieurs bâtiments appartenant à une même résidence, un même complexe ou un ensemble cohérent.

Attributs proposés :
- identifiant ;
- nom ou désignation ;
- informations communes éventuelles à préciser.

Un ENSEMBLE_IMMOBILIER n'est constitué que lorsqu'il regroupe au moins deux BATIMENTS. Il est facultatif : un bâtiment isolé n'a pas besoin d'être rattaché à un ensemble (DEC-038).

#### 13. BATIMENT

Représente une construction physique, distincte des unités locatives qu'elle contient.

Attributs proposés :
- identifiant ;
- ensemble immobilier associé, facultatif ;
- désignation du bâtiment ;
- adresse de référence ;
- quartier/zone ;
- coordonnées ou repère géographique si retenus.

Un BATIMENT peut être isolé ou appartenir à un seul ENSEMBLE_IMMOBILIER. Il peut contenir plusieurs LOGEMENTS. Le même enregistrement BATIMENT doit pouvoir être réutilisé lorsque plusieurs unités distinctes de cette construction sont proposées ; saisir une nouvelle annonce pour une autre unité ne doit pas créer automatiquement un deuxième bâtiment à la même adresse. Dans BAI-04, le déposant peut sélectionner un bâtiment déjà enregistré ou en créer un. Lorsqu'il en crée un, les champs existants « Quartier » et « Adresse précise » de l'étape 2 renseignent sa zone et son adresse de référence. Le rattachement à un ensemble immobilier existant reste facultatif et ne s'applique que si le bâtiment fait partie d'un regroupement d'au moins deux bâtiments (DEC-038/068).

#### 14. LOGEMENT

Représente l'unité locative autonome et précisément identifiable qui constitue l'objet d'une annonce.

Attributs proposés :
- identifiant ;
- bâtiment de rattachement ;
- désignation précise de l'unité (numéro, étage, porte, chambre, repère ou « maison entière ») ;
- identifiant local obligatoire, unique au sein du bâtiment ; le champ « Repère de l'unité » de BAI-04 alimente cet attribut (DEC-068) ;
- type/catégorie d'unité ;
- surface ;
- nombre de pièces ;
- caractère meublé ;
- équipements privatifs, si nécessaire.

Chaque LOGEMENT appartient à un seul BATIMENT. Un bâtiment peut regrouper plusieurs logements indépendants. `identifiant_local` est obligatoire et doit distinguer les unités d'un même bâtiment ; il est unique pour le couple `(id_batiment, identifiant_local)` (DEC-037/068). Le champ visible « Repère de l'unité » de BAI-04 porte cette valeur. Une chambre, un studio et un appartement situés à la même adresse ne sont pas le même LOGEMENT. Si le bâtiment entier constitue une seule offre indivisible, un seul LOGEMENT représente l'ensemble proposé (DEC-037).

Les caractéristiques physiques propres à l'unité (type, surface, nombre de pièces, caractère meublé et équipements privatifs) sont portées par LOGEMENT. Chaque VERSION_ANNONCE conserve toutefois un instantané immuable des caractéristiques publiques utilisées pour cette offre, ainsi que de la localisation et des conditions affichées. Cette copie historique permet de reconstituer ce que l'étudiant a vu au moment de la publication ; une modification publique crée une nouvelle version (DEC-015/016).

#### 15. ANNONCE

Représente une offre de location associée à un LOGEMENT précis.

Attributs proposés :
- identifiant d'annonce ;
- logement concerné ;
- profil bailleur déposant ;
- statut courant ;
- date de création ;
- référence de la version publiée, le cas échéant ;
- référence de la version candidate, le cas échéant.

Un même PROFIL_COMPTE de type BAILLEUR peut déposer plusieurs annonces pour plusieurs LOGEMENTS, situés dans un ou plusieurs BATIMENTS. Chaque annonce concerne un seul LOGEMENT et conserve le profil qui l'a déposée. Cette relation décrit l'auteur et la gestion de l'annonce ; elle ne signifie pas que ce profil détient automatiquement un droit général sur tous les biens. Le droit de proposer est vérifié pour le logement exact et pour chaque version concernée, selon DEC-011.

Un logement peut avoir plusieurs annonces successives, mais une seule au maximum peut être publiée à un instant donné (DEC-036). Une annonce refusée est clôturée ; une nouvelle offre distincte crée un nouvel identifiant (DEC-015).

#### 16. VERSION_ANNONCE

Conserve une version immuable des informations soumises et publiées pour une annonce.

Attributs proposés :
- identifiant de version et numéro ;
- annonce concernée ;
- titre ;
- instantané du type de logement, du caractère meublé, de la surface et du nombre de pièces ;
- description ;
- instantané des équipements et caractéristiques affichés ;
- quartier et adresse/repère de localisation présentés au public ;
- référence du LOGEMENT et du BATIMENT concernés ;
- distance à l'UGB ;
- disponibilité à partir du ;
- loyer mensuel demandé par le bailleur, en FCFA ;
- montant fixe de marge de loyer ZEYNA par mois, en FCFA ;
- loyer mensuel affiché à l'étudiant, en FCFA (loyer bailleur + marge de loyer) ;
- montant de caution demandé par le bailleur, en FCFA ;
- montant fixe de marge ZEYNA sur la caution, en FCFA ;
- montant total de caution affiché à l'étudiant, en FCFA (caution bailleur + marge ZEYNA sur caution) ;
- `charges` : description textuelle facultative des charges comprises ;
- `duree_minimale` : nombre entier de mois, facultatif (DEC-067) ;
- état de traitement ;
- dates de création, soumission et décision.

Les caractéristiques physiques courantes sont portées par LOGEMENT, mais leurs valeurs utilisées dans l'annonce sont figées dans chaque VERSION_ANNONCE. L'adresse de référence est portée par BATIMENT ; la localisation présentée dans une version est également conservée comme instantané afin qu'une correction ultérieure de l'adresse ne réécrive pas l'historique. Selon DEC-067, les charges comprises sont décrites facultativement dans `charges` et la durée minimale est renseignée facultativement dans `duree_minimale`, en nombre entier de mois. Ces deux valeurs sont historisées dans la version et alimentent l'affichage PUB-03. Leur saisie à l'étape 2 de BAI-04 reste un ajustement Figma à réaliser par le responsable frontend.

**Règle de tarification — DEC-014 et DEC-059 :** le loyer affiché correspond au loyer mensuel demandé par le bailleur augmenté d'une marge ZEYNA définie comme un montant fixe mensuel en FCFA. Le pourcentage éventuellement affiché dans ADM-02 est indicatif ; il n'est pas une seconde valeur de marge à stocker. Les valeurs de base, de marge et de loyer affiché sont conservées dans la VERSION_ANNONCE publiée.

**Caution — DEC-059 :** la marge ZEYNA sur caution est distincte de la marge mensuelle du loyer. Le montant total affiché correspond à la caution demandée par le bailleur augmenté de la marge ZEYNA sur caution. La marge est encaissée par ZEYNA, n'est pas reversée au bailleur et n'est pas incluse dans la restitution à l'étudiant ; la restitution porte sur la caution de base après retenues acceptées. Le contrôle juridique reste à confirmer selon OPEN-019 et OPEN-045, notamment pour déterminer l'assiette réglementaire applicable.

#### 17. PHOTO_ANNONCE

Représente une photo jointe à une version précise d'annonce.

Attributs proposés :
- identifiant de photo ;
- version d'annonce ;
- référence de stockage ;
- format réel ;
- poids et dimensions ;
- ordre de présentation ;
- indicateur de photo principale ;
- état de conformité.

Une version possède de 3 à 15 photos conformes avant publication, selon DEC-013. La première photo ordonnée est la photo principale. Les métadonnées personnelles sont supprimées des versions diffusées.

#### 18. DECISION_MODERATION

Conserve chaque décision de modération portant sur une version d'annonce.

Attributs proposés :
- identifiant ;
- version examinée ;
- compte de l'administrateur ZEYNA ;
- résultat : publication, correction demandée ou refus ;
- motif interne ;
- motif/commentaire communiqué au bailleur ;
- date de décision ;
- date de prise en charge et éléments utiles au calcul des délais.

Les notes internes ne sont pas confondues avec les messages communiqués au bailleur. Le dépassement des délais n'entraîne jamais une publication automatique (DEC-012, DEC-015 et DEC-016).

#### 19. CONTROLE_LOYER

Conserve le contrôle du loyer demandé avant ajout de la marge ZEYNA.

Attributs proposés :
- identifiant ;
- version d'annonce ;
- loyer demandé par le bailleur ;
- médiane de référence, si calculable ;
- nombre de références comparables ;
- période/date des références ;
- écart calculé ;
- justification du bailleur ;
- résultat et motif du contrôle humain ;
- compte de l'administrateur ZEYNA et date.

Le contrôle suit DEC-014 ; une médiane n'est considérée que si au moins cinq logements suffisamment comparables sont disponibles.

#### 20. REFERENCE_COMPARAISON_LOYER

Représente chacune des références utilisées pour contrôler le prix.

Attributs proposés :
- identifiant ;
- contrôle de loyer associé ;
- provenance/source ;
- date de collecte ;
- type de logement ;
- quartier, distance à l'UGB et surface ;
- caractère meublé et caractéristiques comparables ;
- loyer de référence ;
- état de validité ou motif d'exclusion.

Les références récentes (90 jours de priorité) et les critères de comparabilité suivent DEC-014. L'observation est conservée pour expliquer la médiane et le contrôle.

#### 21. CONTROLE_CAUTION

Conserve séparément le contrôle juridique et opérationnel de la caution demandée dans une version d'annonce.

Attributs proposés :
- identifiant ;
- version d'annonce ;
- loyer de référence ;
- montant de caution demandé par le bailleur ;
- marge ZEYNA sur caution ;
- montant total de caution affiché ;
- régime juridique examiné ;
- plafond ou règle appliquée lorsque celle-ci est confirmée ;
- alerte, résultat et motif ;
- compte vérificateur et date.

Le contrôle de la caution est distinct du contrôle statistique du loyer (DEC-014). Le régime et l'assiette juridique à appliquer doivent être confirmés, notamment selon le montant mensuel du loyer et la portée de la marge de loyer ; les règles applicables selon les catégories de bail doivent être validées juridiquement avant automatisation (OPEN-019 / OPEN-045).

### 3.4 Demandes de visite, créneaux, médiation et avis

#### 22. DEMANDE_VISITE

Représente une demande de visite déposée depuis PUB-03, sans compte préalable.

Attributs proposés :
- identifiant interne et référence unique ;
- version publiée de l'annonce concernée ;
- personne demandeuse ;
- compte étudiant associé, facultatif au dépôt puis renseigné après rattachement sécurisé ;
- nom, téléphone et e-mail de contact (instantané utile à l'historique) ;
- message facultatif ;
- statut courant ;
- dates de soumission et de mise à jour.

L'e-mail est obligatoire selon DEC-005 et doit être renseigné dès le dépôt. Une demande créée sans compte ne peut être rattachée au compte qu'après vérification. La règle métier et sa représentation dans DEMANDE_VISITE sont résolues ; l'absence du champ dans PUB-03 reste un ajustement d'interface à transmettre au responsable frontend.

Conformément à DEC-072, une même PERSONNE ne peut avoir qu'une seule demande active pour une même VERSION_ANNONCE publiée. Une nouvelle tentative pendant que le dossier correspondant est actif ne crée pas de dossier supplémentaire. Si la demande est déjà rattachée au compte du demandeur, elle est visible dans LOC-01 ; sinon, l'accès passe par le rattachement sécurisé par e-mail de DEC-004 à DEC-008 et DEC-077. La seule connaissance de la référence n'autorise aucun accès. Après annulation, refus ou clôture, un nouveau dossier peut être créé si la version est toujours publiée et disponible ; une visite effectuée ne clôture pas automatiquement le dossier. Cette règle porte sur le même identifiant PERSONNE déjà associé : aucun rapprochement ou fusion de fiches distinctes n'est ajouté (MCD-OPEN-01). Une demande représente un seul demandeur principal ; les accompagnants ne sont ni modélisés ni enregistrés en V1.0. Aucune entité ni aucun attribut supplémentaire n'est ajouté.

#### 23. CRENEAU_VISITE

Représente chaque créneau candidat proposé pour organiser une visite. Plusieurs propositions successives peuvent être conservées pour une même demande.

Attributs proposés :
- identifiant ;
- demande de visite concernée ;
- date/heure de début et de fin ;
- origine de la proposition (ZEYNA ou bailleur) ;
- compte auteur de la proposition ou du relais ;
- destinataire métier de la proposition (équipe ZEYNA, bailleur ou étudiant) ;
- état du créneau et décision associée ;
- dates de proposition, de sélection par l'étudiant, de validation par le bailleur et de confirmation finale, lorsqu'elles s'appliquent.

Conformément à DEC-069, ZEYNA prépare trois créneaux initiaux et les transmet au bailleur. Le bailleur en accepte un ou propose d'autres disponibilités à ZEYNA ; celle-ci relaie les créneaux acceptés à l'étudiant. L'étudiant en confirme un auprès de ZEYNA ou demande un autre moment, que ZEYNA relaie au bailleur pour reprendre la coordination. Un créneau n'est définitivement confirmé que si le bailleur l'a accepté et si l'étudiant confirme le même créneau. Toutes les propositions et décisions sont historisées ; les créneaux remplacés ou devenus caducs ne sont pas écrasés. Aucun échange direct étudiant-bailleur n'est autorisé (DEC-002).

#### 24. AVIS_POST_VISITE

Conserve le retour envoyé par l'étudiant après une visite effectivement réalisée.

Attributs proposés :
- identifiant ;
- demande de visite concernée ;
- compte étudiant auteur ;
- réponse d'intérêt : « Oui, ça m'intéresse » ou « Non, pas pour moi » ;
- commentaire facultatif ;
- date de soumission ;
- état du retour.

La visite doit d'abord être enregistrée explicitement comme effectuée par un compte ADMINISTRATEUR actif de ZEYNA, après examen d'une information reçue de l'étudiant ou du bailleur par les échanges médiatisés. L'auteur, la date et le changement d'état sont tracés dans EVENEMENT_METIER ; les échanges reçus sont conservés dans ECHANGE_MEDIATION. La date prévue du créneau ne déclenche aucune confirmation automatique et aucune pièce justificative supplémentaire n'est imposée (DEC-073).

L'avis est visible par l'étudiant auteur et par les comptes ADMINISTRATEUR actifs de ZEYNA. Le bailleur ne dispose d'aucun accès direct à l'avis complet ou au commentaire ; l'avis n'est pas publié. Après envoi, il est définitif et non modifiable. Sa durée de conservation reste soumise à OPEN-020. Le MCD conserve un seul avis au maximum par demande. L'avis ne constitue pas une demande de location et n'en déclenche jamais une automatiquement (DEC-018/073).

#### 25. MESSAGE_CONTACT

Représente une soumission du formulaire public PUB-05.

Attributs proposés :
- identifiant ;
- personne expéditrice ;
- profil déclaré (étudiant, bailleur ou autre) ;
- contenu du message ;
- date de soumission ;
- état/résultat de transmission ;
- informations de contact conservées au moment de l'envoi si nécessaire.

Le message de contact général est distinct d'une réclamation liée à une location, une visite ou une annonce.

#### 26. ECHANGE_MEDIATION

Conserve un échange ou un relais effectué par ZEYNA dans un dossier métier.

Attributs proposés :
- identifiant ;
- référence facultative vers DEMANDE_BAILLEUR ;
- référence facultative vers ANNONCE ;
- référence facultative vers DEMANDE_VISITE ;
- référence facultative vers DEMANDE_LOCATION ;
- référence facultative vers LOCATION ;
- référence facultative vers RECLAMATION ;
- exactement une des six références de dossier est renseignée (DEC-063) ;
- compte ZEYNA auteur du relais, le cas échéant ;
- personne externe qui a émis l'information, le cas échéant ;
- rôle au moment de l'échange ;
- destinataire métier ;
- sens entrant/sortant ;
- canal (téléphone, WhatsApp, e-mail ou autre canal validé) ;
- contenu ou résumé de l'information ;
- visibilité interne/communicable ;
- date et résultat du relais.

Cette entité sert à reconstituer le circuit imposé par DEC-002. Un échange doit être rattaché à un seul contexte métier. Les notes internes ne sont jamais traitées comme des messages communicables. Les coordonnées et contenus sensibles doivent être protégés.

#### 27. NOTE_INTERNE_VISITE

Conserve une note de travail rédigée par un membre de l'équipe ZEYNA sur une demande de visite, comme le champ « Note interne » d'ADM-06.

Attributs proposés :
- identifiant ;
- demande de visite concernée ;
- compte Administrateur auteur ;
- contenu de la note ;
- date de création.

Cette entité est distincte d'ECHANGE_MEDIATION : une note interne n'est ni une réponse au bailleur ni un message destiné à l'étudiant. Elle est réservée aux comptes Administrateur autorisés et n'est jamais transmise aux parties externes.

### 3.5 Demande de location et décision

#### 28. DEMANDE_LOCATION

Représente la démarche explicite par laquelle un étudiant sollicite la location d'un logement. Elle existe indépendamment de la LOCATION qui peut en résulter après acceptation.

Attributs proposés :
- identifiant interne et référence de dossier ;
- personne étudiante demandeuse ;
- logement concerné ;
- version d'annonce consultée ou offre d'origine ;
- demande de visite d'origine, facultative ;
- date d'entrée souhaitée ;
- instantané du loyer et de la caution affichés au demandeur lors de la démarche ;
- statut courant de la demande ;
- dates de dépôt et de mise à jour.

Les montants de référence conservent les conditions connues lors de la demande ; les valeurs détaillées de base et de marge restent reconstituables depuis la version d'annonce retenue et les décisions applicables. Le canal d'entrée, l'obligation éventuelle d'un compte étudiant et les autres champs du formulaire ne sont pas visibles dans Figma (OPEN-022 / OPEN-023).

La demande est distincte d'une demande de visite et d'un avis post-visite (DEC-018). Une visite ou un avis positif ne la crée jamais automatiquement. ADM-09 montre le traitement de demandes de location, mais pas le formulaire par lequel l'étudiant les dépose.

#### 29. PIECE_DEMANDE_LOCATION

Entité conditionnelle pour les éventuels documents et justificatifs du dossier locatif.

Attributs proposés :
- identifiant ;
- demande de location concernée ;
- catégorie de pièce ;
- référence sécurisée du fichier ;
- date de dépôt ;
- état de vérification ;
- résultat/commentaire du contrôle.

Cette entité est **provisoire** : les pièces demandées et leur nécessité ne sont pas définies par Figma. Elle ne doit pas devenir un formulaire de dépôt de documents sans décision sur OPEN-023 et OPEN-045.

#### 30. DECISION_DEMANDE_LOCATION

Conserve chaque examen et chaque décision prise sur une demande de location.

Attributs proposés :
- identifiant ;
- demande de location concernée ;
- compte Administrateur ZEYNA ayant traité le dossier ;
- type d'action et issue (à préciser) ;
- motif interne ;
- message destiné à être communiqué à l'étudiant ;
- réponse ou position du bailleur reçue et relayée par ZEYNA, si applicable ;
- date de décision.

Plusieurs examens/décisions peuvent être historisés ; la décision finale ne doit pas écraser les étapes antérieures. La communication au bailleur et le retour du bailleur passent exclusivement par ZEYNA (DEC-002). ADM-09 montre la confirmation d'une validation et ses conséquences, mais ne détaille pas les parcours de correction, de refus et de recours (OPEN-025).

### 3.6 Location, contrat et échéances

#### 31. LOCATION

Représente la relation locative formalisée à la suite de la validation d'une DEMANDE_LOCATION. Elle existe avant l'entrée physique de l'étudiant dans les lieux : la validation du dossier et la confirmation de l'entrée sont deux événements distincts (ADM-09).

Attributs proposés :
- identifiant et référence de location ;
- demande de location acceptée à l'origine ;
- logement concerné ;
- personne/compte étudiant locataire ;
- profil bailleur ;
- date de début convenue au contrat ;
- date de fin prévue ;
- date effective d'entrée dans les lieux ;
- date effective de sortie, si connue ;
- loyer de base revenant au bailleur ;
- marge ZEYNA distincte sur le loyer ;
- prix mensuel convenu à la charge de l'étudiant ;
- caution de base revenant au bailleur ;
- marge ZEYNA distincte sur la caution ;
- montant total de caution convenu ;
- statut de la location.

Les montants convenus sont conservés comme instantanés contractuels : une modification ultérieure de la tarification d'une annonce ne réécrit pas une location déjà validée. Pour chaque mois, l'échéance conserve aussi son propre instantané des montants applicables.

La date de début convenue, la date de fin prévue, la date effective d'entrée et la date effective de sortie ne sont pas interchangeables. Le statut « Prête à démarrer » montré dans ADM-09 précède la confirmation de l'entrée ; la date effective d'entrée n'est renseignée qu'après confirmation. Le détail complet des transitions reste à préciser dans OPEN-025 et OPEN-028.

Une demande acceptée peut produire au plus une LOCATION. La location est distincte de la demande, de la visite, du contrat et des mouvements financiers. Les états visibles dans ADM-09 (à valider, en attente de paiement, prête à démarrer, en cours, terminée, annulée) ne constituent pas encore une machine à états validée.

#### 32. CONTRAT_LOCATION

Représente le contrat logique associé à une location.

Attributs proposés :
- identifiant ;
- location concernée ;
- référence du contrat ;
- statut ;
- date de génération ;
- date de validation finale, si applicable ;
- référence de la version finale.

ADM-12 affiche une section « Contrat généré par la plateforme », une date de génération, un statut et une action de téléchargement du PDF. L'écran ne détaille ni le modèle, ni les clauses, ni le nombre de contrats successifs ou d'avenants. Le modèle conserve provisoirement un contrat logique par location ; cette cardinalité devra être revue si le renouvellement ou les avenants nécessitent plusieurs contrats distincts (OPEN-026 et OPEN-028).

#### 33. VERSION_CONTRAT

Conserve chaque version immuable du document contractuel généré.

Attributs proposés :
- identifiant et numéro de version ;
- contrat concerné ;
- référence du fichier PDF ;
- date de génération ;
- empreinte d'intégrité du document ;
- état : brouillon, prêt à signer, final ;
- date de finalisation.

Une version finalisée ou signée ne doit pas être écrasée. Toute modification qui affecte le document produit une nouvelle version ou un avenant selon une règle qui reste à définir. Les signatures sont rattachées à la version précise qu'elles concernent. Le fait que l'écran affiche un PDF téléchargeable ne permet pas de conclure si ce PDF est la version initiale ou la version portant les signatures.

#### 34. SIGNATURE_CONTRAT

Conserve séparément la signature de chaque partie pour une version précise du contrat.

Attributs proposés :
- identifiant ;
- version de contrat ;
- personne signataire ;
- qualité (étudiant/locataire ou bailleur) ;
- méthode de signature ;
- état de signature ;
- date/heure de signature ;
- référence de la preuve ou du document signé.

ADM-12 affiche uniquement le statut « Signé par les deux parties ». Il ne montre pas le geste de signature, la méthode, le prestataire éventuel, le contrôle d'identité, l'horodatage probant ni la preuve conservée. Aucune signature électronique particulière n'est donc présumée choisie. Ces éléments restent ouverts dans OPEN-027 et soumis à OPEN-045.

#### 35. ECHEANCE_LOYER

Représente une échéance de loyer due au titre d'une période d'une LOCATION.

Attributs proposés :
- identifiant ;
- location concernée ;
- début et fin de la période concernée ;
- date d'échéance ;
- montant total dû par l'étudiant ;
- montant revenant au bailleur ;
- marge ZEYNA sur cette échéance ;
- circuit de paiement (via ZEYNA ou directement au bailleur) ;
- statut de suivi de l'échéance ;
- date de règlement constatée, si connue ;
- mode et référence de preuve lorsque le paiement direct au bailleur est déclaré.

La date d'échéance, la date à laquelle un paiement est reçu par ZEYNA et la date à laquelle un reversement est effectué au bailleur sont trois dates distinctes. Les encaissements et reversements sont portés par MOUVEMENT_FINANCIER ; l'échéance n'est pas elle-même un mouvement.

Lorsque la marge de loyer est positive, le circuit prévu fait intervenir ZEYNA pour le paiement de l'étudiant et le reversement au bailleur. Lorsque cette marge est nulle, le paiement peut être direct au bailleur : le suivi de l'échéance demeure, mais il ne faut pas créer artificiellement un encaissement ZEYNA. La caution reste traitée via ZEYNA selon les règles déjà définies. L'activation de flux réels reste conditionnée à OPEN-045 ; le périmètre fonctionnel est clarifié par DEC-076.

Plusieurs mouvements financiers peuvent être liés à une échéance. La possibilité et le traitement métier des paiements partiels, des corrections et des annulations restent ouverts dans OPEN-029 et OPEN-030.

#### 36. DECLARATION_PAIEMENT_DIRECT

Entité provisoire destinée à tracer le paiement d'une échéance réglée directement au bailleur lorsque la marge sur le loyer est nulle.

Attributs proposés :
- identifiant ;
- échéance de loyer ;
- PERSONNE déclarante ;
- date de paiement déclarée ;
- montant déclaré ;
- mode déclaré ;
- référence ou preuve éventuelle ;
- date de vérification par ZEYNA ;
- état de la déclaration.

Cette déclaration ne constitue pas un mouvement encaissé par ZEYNA et n'apparaît pas comme tel dans ADM-14. Son besoin exact et la preuve à exiger restent à préciser (OPEN-031).

### 3.7 Caution et mouvements financiers

#### 37. CAUTION_LOCATION

Représente l'obligation de caution liée à une location.

Attributs proposés :
- identifiant ;
- location concernée ;
- montant de caution de base convenu avec le bailleur ;
- marge ZEYNA sur caution ;
- montant total à régler par l'étudiant (base + marge) ;
- montant exigible à l'entrée selon le régime applicable ;
- montant restant échelonné, si applicable ;
- montant cumulé effectivement perçu par ZEYNA ;
- montant de caution de base transféré au bailleur ;
- montant de marge de caution conservé par ZEYNA ;
- montant de caution de base restant à restituer ;
- régime juridique appliqué ;
- statut courant.

La caution passe toujours par ZEYNA, depuis son encaissement initial jusqu'à sa remise éventuelle par le bailleur et à sa restitution à l'étudiant. Le total payé par l'étudiant comprend la caution de base et la marge ZEYNA sur caution (DEC-059). La marge est distincte, conservée par ZEYNA et exclue du montant restituable à l'étudiant.

Le montant net à restituer est calculé sur la caution de base transférée au bailleur, après déduction des seules retenues validées par ZEYNA. La marge ZEYNA n'entre jamais dans la base de calcul de la restitution. Exemple illustratif ADM-13 : 25 000 FCFA de caution payée, 0 FCFA de marge, 3 000 FCFA de retenue validée, soit 22 000 FCFA à remettre par le bailleur à ZEYNA puis à restituer par ZEYNA à l'étudiant. Cet exemple ne fixe pas un montant réglementaire.

La qualification et l'assiette juridiques de la marge doivent être validées avant toute collecte réelle (OPEN-019 / OPEN-045).

#### 38. ECHEANCE_CAUTION

Représente une échéance de paiement d'une caution, notamment lorsqu'un paiement échelonné est applicable.

Attributs proposés :
- identifiant ;
- caution concernée ;
- rang/numéro d'échéance ;
- date prévue ;
- montant prévu ;
- statut ;
- date de règlement.

L'entité permet de ne pas supposer que la caution entière est toujours exigible en un seul paiement. L'application du régime dépend du type de bail et des validations juridiques de DEC-014.

#### 39. MOUVEMENT_FINANCIER

Représente un mouvement financier effectivement suivi par ZEYNA.

Attributs proposés :
- identifiant et référence du mouvement ;
- location concernée ;
- objet financier unique : échéance de loyer, échéance de caution, cycle global de caution ou processus de sortie de location ;
- type : encaissement de loyer, reversement de loyer, encaissement de caution, reversement de caution, remise de caution par le bailleur, restitution à l'étudiant ;
- nature de la partie source : ZEYNA ou PERSONNE ;
- PERSONNE source, obligatoire lorsque la nature de la partie source est PERSONNE, nulle lorsque la nature est ZEYNA ;
- nature de la partie destinataire : ZEYNA ou PERSONNE ;
- PERSONNE destinataire, obligatoire lorsque la nature de la partie destinataire est PERSONNE, nulle lorsque la nature est ZEYNA ;
- compte ayant enregistré le mouvement ;
- montant brut ;
- montant de marge de loyer, lorsqu'applicable ;
- montant de marge sur caution, lorsqu'applicable ;
- montant net destiné à l'autre partie ;
- mode (mobile money, espèces ou autre mode validé) ;
- date prévue et date effective ;
- référence de transaction ;
- statut ;
- mouvement d'origine associé, lorsqu'un mouvement en déclenche un autre ;
- justificatif/référence de preuve.

Un mouvement est une opération distincte. Un encaissement et le reversement correspondant ne sont pas un seul mouvement. Pour la sortie, la remise de la caution par le bailleur à ZEYNA et la restitution à l'étudiant par ZEYNA sont deux mouvements distincts, liés par la relation de mouvement d'origine. Le mouvement de restitution ne peut être enregistré comme réalisé avant la réception effective de la remise du bailleur. Les loyers à marge nulle payés directement au bailleur ne sont pas créés comme encaissements ZEYNA. Les règles de preuve, correction et annulation restent à préciser (OPEN-029 à OPEN-034).

#### 40. RETENUE_CAUTION

Représente une retenue proposée par le bailleur sur la caution à restituer.

Attributs proposés :
- identifiant ;
- sortie de location concernée ;
- profil bailleur proposant ;
- montant initial proposé ;
- motif de la retenue ;
- date de proposition ;
- état : proposée, validée ou refusée ;
- compte Administrateur ZEYNA ayant décidé ;
- décision et motif de décision ;
- date de décision ;
- montant finalement retenu après éventuelle modification par ZEYNA.

Le montant initial proposé et le montant finalement retenu sont conservés séparément afin de garder la trace d'une modification. Une retenue proposée n'est jamais déduite automatiquement : ZEYNA peut valider le montant, le modifier avant validation ou refuser la retenue. Une éventuelle contestation par une partie et ses délais restent à arbitrer dans OPEN-033 ; le lien visible « Ouvrir une réclamation » ne suffit pas à définir un statut de contestation propre à la retenue.

#### 41. JUSTIFICATIF_RETENUE

Représente les pièces à l'appui d'une retenue proposée.

Attributs proposés :
- identifiant ;
- retenue concernée ;
- référence du fichier ;
- type de preuve ;
- description ;
- date de dépôt.

Les règles de format, conservation et accès restent à définir dans OPEN-033 et OPEN-045.

#### 42. SORTIE_LOCATION

Représente l'opération de sortie du locataire et le démarrage du processus de restitution.

Attributs proposés :
- identifiant ;
- location concernée ;
- date de sortie constatée ;
- auteur/acteur de la constatation ;
- état de la sortie ;
- remarques et date de validation.

Une location possède au plus une sortie finale dans le périmètre de la première version, sauf décision future sur une réouverture/rectification. La maquette montre une sortie déjà constatée, sans décrire le préavis, l'état des lieux, la remise des clés ni l'identité de l'acteur qui constate la sortie. Ces éléments ne sont pas inventés et restent dans OPEN-034 / OPEN-045.

### 3.8 Réclamations et incidents

#### 43. RECLAMATION

Représente un dossier créé manuellement par un membre ZEYNA à la suite d'un signalement reçu par WhatsApp, téléphone ou formulaire. Le formulaire « Nouvelle réclamation » d'ADM-10 est un outil interne de saisie ; il ne constitue pas un formulaire étudiant ou bailleur.

Attributs proposés :
- identifiant et référence ;
- personne concernée (obligatoire dans ADM-10) ;
- type de réclamation ;
- description d'origine ;
- message ou verbatim initial, lorsqu'il est conservé ;
- canal d'entrée : WhatsApp, téléphone ou formulaire ;
- contexte métier lié, facultatif : une visite, une annonce ou une location ;
- statut ;
- date et heure de réception ;
- compte Administrateur ayant créé/saisi le dossier ;
- compte Administrateur responsable de son traitement ;
- date de prise en charge ;
- décision / issue de traitement ;
- motif de décision ou de clôture ;
- date de résolution, si applicable ;
- date de clôture.

La liste ADM-10 expose les libellés de statut « Ouverte », « En cours » et « Résolue ». ADM-11 présente cinq jalons : réception, prise en charge, échanges, décision et clôture. Ces libellés et étapes décrivent l'interface ; les transitions complètes, les délais, les motifs normalisés et la réouverture restent à arbitrer dans OPEN-035.

La création est une saisie manuelle par ZEYNA. Les champs Type, Personne concernée et Description sont obligatoires dans la fenêtre ADM-10 ; le champ « Lié à » est facultatif et propose un contexte unique (visite, location ou annonce). Le canal d'entrée est indiqué séparément. Le mécanisme de création d'une nouvelle fiche PERSONNE si la personne concernée n'existe pas encore n'est pas décrit par Figma.

Une réclamation peut concerner un étudiant ou un bailleur et être traitée même si la personne concernée ne possède pas de compte ZEYNA. Une réclamation peut être non liée à un objet métier précis.

#### 44. PIECE_RECLAMATION

Entité provisoire destinée à représenter une photo, un document ou une autre preuve associée à une réclamation, uniquement si le parcours de collecte et de conservation est confirmé.

Attributs proposés :
- identifiant ;
- réclamation concernée ;
- référence de fichier ;
- type de pièce ;
- description ;
- auteur / source de dépôt, si applicable ;
- date de dépôt.

Aucun champ d'ajout de fichier ou de pièce jointe n'a été identifié dans la fenêtre de création ADM-10 ou dans la fiche de traitement ADM-11. L'existence de cette entité ne signifie donc pas que l'interface V1.0 permet déjà de téléverser des pièces. Les formats, tailles, sources d'import, contrôle d'accès, conservation et purge restent ouverts (OPEN-037 / OPEN-045).

#### 45. NOTE_INTERNE_RECLAMATION

Conserve une note rédigée dans le panneau « Note interne » d'ADM-11, explicitement visible uniquement par l'équipe ZEYNA.

Attributs proposés :
- identifiant ;
- réclamation concernée ;
- auteur (compte Administrateur) ;
- contenu ;
- date de création ;
- visibilité interne.

Une réclamation peut recevoir plusieurs notes internes successives. Une note interne n'est pas un échange de médiation, ne doit jamais être envoyée telle quelle à un étudiant ou un bailleur et ne doit pas être intégrée au message d'origine.

### 3.9 Notifications et historique

#### 46. MODELE_NOTIFICATION

Définit le message métier à adresser à une ou plusieurs catégories de destinataires lorsqu'un événement se produit. Le modèle porte la règle de ciblage ; les contenus et canaux sont versionnés séparément.

Attributs proposés :
- identifiant ;
- code de l'événement métier déclencheur ;
- libellé du modèle ;
- règle de ciblage du ou des destinataires (par exemple bailleur, étudiant, les deux, ou l'un selon le contexte) ;
- état actif/inactif ;
- dates de création et de dernière modification.

ADM-07 conserve ces dix modèles : les neuf modèles « Compte bailleur validé », « Précisions demandées sur un compte », « Compte bailleur refusé », « Annonce publiée », « Correction demandée sur une annonce », « Demande de visite reçue », « Créneaux proposés », « Créneau confirmé » et « Relance sans réponse » sont actifs en V1.0 ; « Visite effectuée » reste désactivé (DEC-074). Les destinataires et événements déclencheurs sont définis dans SPEC-NOT-001 v1.1. La relance est manuelle et ne crée aucune relance automatique.

#### 47. VERSION_MODELE_NOTIFICATION

Conserve les modifications successives d'un modèle afin qu'un envoi passé reste explicable avec le contenu qui était en vigueur au moment de son exécution.

Attributs proposés :
- identifiant ;
- modèle concerné ;
- numéro de version ;
- compte auteur de la modification ;
- date de création ;
- état de la version (notamment active ou inactive).

Chaque sauvegarde crée une nouvelle version avec numéro, date et compte ADMINISTRATEUR auteur. Les comptes ADMINISTRATEUR actifs disposent des mêmes droits d'édition. Les modifications s'appliquent uniquement aux prochaines notifications ; les versions et contenus déjà utilisés ne sont jamais réécrits (DEC-057/074).

#### 48. CONTENU_MODELE_NOTIFICATION

Conserve le contenu d'une version de modèle pour un canal donné.

Attributs proposés :
- identifiant ;
- version de modèle ;
- canal ;
- objet du message e-mail, si applicable ;
- corps du message ;
- liste des variables autorisées ;
- état d'activation du contenu pour ce canal.

WhatsApp et e-mail sont les seuls canaux actifs de la V1.0 ; SMS reste désactivé. Les seules variables autorisées sont `{prénom}`, `{logement}`, `{créneaux}` et `{référence}`. Elles proviennent respectivement de la PERSONNE destinataire, du logement de l'offre liée, des CRENEAU_VISITE du dossier et de la référence du dossier métier. Si une valeur requise ne peut pas être résolue à partir des données existantes, la préparation est bloquée et aucun message incomplet ou inventé n'est envoyé (DEC-074).

#### 49. NOTIFICATION

Représente une notification logique adressée à un destinataire à la suite d'un événement métier.

Attributs proposés :
- identifiant ;
- événement métier déclencheur ;
- modèle et version utilisés ;
- destinataire (personne et, si disponible, compte associé) ;
- catégorie/profil du destinataire au moment de l'envoi ;
- adresse ou destination utilisée au moment de l'envoi ;
- référence métier affichable ;
- objet et contenu final utilisés, conservés sous forme d'instantané ;
- date de création ;
- état global de la notification.

L'instantané permet de reconstituer précisément le contenu envoyé, indépendamment des prochaines modifications du modèle. Une notification logique vise une PERSONNE pour un événement et un modèle déterminés ; une seule notification est autorisée pour le triplet EVENEMENT_METIER / MODELE_NOTIFICATION / PERSONNE destinataire (DEC-075). Le compte de cette personne est associé lorsqu'il existe. Les envois de test ne créent pas de notification métier : ils sont adressés uniquement au compte ADMINISTRATEUR actif qui les déclenche et leur résultat est affiché sans entrer dans le journal normal (DEC-074).

#### 50. TENTATIVE_ENVOI_NOTIFICATION

Représente une tentative d'envoi sur un canal donné. Chaque tentative est conservée séparément afin de distinguer le premier envoi d'une éventuelle nouvelle tentative et de garder le résultat propre à chaque canal.

Attributs proposés :
- identifiant ;
- notification concernée ;
- canal ;
- numéro/ordre de tentative ;
- fournisseur utilisé et référence externe, s'ils sont disponibles ;
- date/heure de tentative ;
- résultat ou statut transmis par le fournisseur/canal ;
- statut normalisé de présentation, uniquement si une correspondance fiable est définie ;
- code et message d'erreur ;
- date de remise et date de lecture, lorsqu'elles sont effectivement fournies ;
- date/heure de la dernière mise à jour du résultat.

Chaque tentative conserve le résultat brut du fournisseur et, si la correspondance est fiable, un statut normalisé : `EN_ATTENTE`, `EN_COURS`, `REMIS`, `LU` ou `ECHEC`. `LU` exige un accusé explicite ; une remise e-mail n'est jamais assimilée à une lecture. Le statut global de NOTIFICATION est agrégé : `EN_ATTENTE`, `EN_COURS`, `REMIS`, `PARTIEL` ou `ECHEC`. Une issue fournisseur incertaine reste à vérifier et ne doit pas être transformée en succès ou échec supposé (DEC-075). Aucune reprise automatique n'est réalisée ; une reprise manuelle par ADMINISTRATEUR actif est permise après échec définitif confirmé. Les tentatives sont historisées séparément par notification et canal.

#### 51. EVENEMENT_METIER

Conserve les opérations et transitions nécessaires aux historiques affichés dans les différents dossiers. Il est distinct du journal technique des tentatives de notification.

Attributs proposés :
- identifiant ;
- référence facultative vers DEMANDE_BAILLEUR ;
- référence facultative vers ANNONCE ;
- référence facultative vers DEMANDE_VISITE ;
- référence facultative vers DEMANDE_LOCATION ;
- référence facultative vers LOCATION ;
- référence facultative vers RECLAMATION ;
- exactement une des six références de dossier est renseignée (DEC-063) ;
- type d'événement ;
- compte/personne auteur ;
- état avant et état après lorsque pertinent ;
- motif interne et message communicable séparés ;
- date/heure ;
- métadonnées d'audit non sensibles.

Cette entité est un journal transversal rattaché à l'un des six dossiers métier racines listés ci-dessus (DEC-063). Lorsqu'un événement concerne un objet enfant du dossier (créneau, version, contrat, échéance, mouvement ou autre élément), il est rattaché au dossier racine correspondant. Les six références typées garantissent l'intégrité par clés étrangères. Aucun dossier métier commun ni historique spécialisé n'est ajouté.

**Séparation obligatoire :** une entrée d'historique, une note interne et une notification envoyée sont trois données différentes. Les notes internes des dossiers (visite, réclamation, sortie) ne sont jamais transformées en messages destinés à l'étudiant ou au bailleur. Tout échange entre ces deux parties continue de passer par ZEYNA (DEC-002).

**Spécification du processus :** [processus-notifications-et-historique.md](../02-specifications/processus-notifications-et-historique.md).

### 3.10 Notes internes liées à la sortie

#### 52. NOTE_INTERNE_SORTIE

Conserve les notes visibles uniquement par l'équipe ZEYNA dans le panneau « Note interne » d'ADM-13.

Attributs proposés :
- identifiant ;
- sortie de location concernée ;
- compte Administrateur auteur ;
- contenu de la note ;
- date de création.

Une sortie peut recevoir plusieurs notes successives. Elles sont réservées à l'équipe ZEYNA, ne constituent pas un échange médiatisé et ne sont jamais transmises automatiquement à l'étudiant ou au bailleur.

## 4. Relations et cardinalités proposées

### 4.1 Identité et accès

| Relation | Cardinalité | Règle |
|---|---|---|
| PERSONNE — COMPTE | Personne 0..1 compte ; compte 1 personne | Une personne peut être connue sans compte et ne peut posséder qu'un seul compte au maximum (DEC-055). |
| COMPTE — PROFIL_COMPTE | Compte 0..N profils historiques ; profil 1 compte | Un seul profil peut être actif à la fois ; le passage ETUDIANT vers BAILLEUR est historisé (DEC-058). |
| COMPTE — AFFECTATION_ROLE_INTERNE | Compte 0..N affectations historiques ; affectation 1 compte | Plusieurs membres peuvent être Administrateurs ; un seul rôle actif par compte (DEC-057). |
| ROLE_INTERNE — AFFECTATION_ROLE_INTERNE | Rôle 0..N affectations ; affectation 1 rôle | Le catalogue ne contient que ADMINISTRATEUR, attribuable à plusieurs comptes distincts. |
| COMPTE — CODE_VERIFICATION_EMAIL | Compte 0..N codes | Un compte peut recevoir plusieurs codes successifs. |
| COMPTE — EVENEMENT_SECURITE | Compte 0..N événements ; événement 0..1 compte | L'association au compte est facultative. |
| SESSION pseudonymisée — EVENEMENT_SECURITE | Session 0..N événements ; événement 0..1 session | L'identifiant de session est pseudonymisé ; un événement peut être sans compte. |

### 4.2 Candidature et droit à proposer

| Relation | Cardinalité | Règle |
| DEMANDE_BAILLEUR — COMPTE candidat | Demande 0..1 compte concerné ; compte 0..N demandes successives | Le compte étudiant existant est réutilisé lors d'un changement de profil ; si aucun compte n'existe, un compte unique est créé après acceptation (DEC-055 et DEC-058). |
| COMPTE — DEMANDE_BAILLEUR décisionnaire | Administrateur 0..N décisions ; demande 0..1 compte décisionnaire | Le compte individuel de l'administrateur ayant traité la demande est conservé. |
| PERSONNE — DEMANDE_BAILLEUR | Personne 0..N demandes ; demande 1 personne | Permet les demandes successives (DEC-051). |
| DEMANDE_BAILLEUR — REEXAMEN_DEMANDE_BAILLEUR | Demande 0..1 réexamen ; réexamen 1 demande refusée | Au plus un réexamen pour un refus donné (DEC-052). |
| COMPTE — REEXAMEN_DEMANDE_BAILLEUR | Administrateur 0..N réexamens ; réexamen 1 compte réviseur | Le réviseur est un autre compte Administrateur que l'auteur du refus lorsque cela est possible. |
| VERSION_ANNONCE — CONTROLE_DROIT_PROPOSITION | Version 0..N contrôles ; contrôle 1 version | Le contrôle est rattaché à la version ; par le lien VERSION_ANNONCE → ANNONCE → LOGEMENT → BATIMENT, il vise l'unité exacte. Un contrôle favorable applicable est obligatoire avant publication (DEC-011). |
| PERSONNE — CONTROLE_DROIT_PROPOSITION (personne proposant) | Personne 0..N contrôles ; contrôle 1 personne proposant | Identifie le candidat bailleur ou le représentant qui propose le logement. |
| PERSONNE — CONTROLE_DROIT_PROPOSITION (titulaire du droit / mandant) | Personne physique 0..N contrôles ; contrôle 1 titulaire du droit | Identifie le propriétaire ou le titulaire d'un autre droit autorisant la mise en location ; peut être la même personne que la personne proposant. Dans le parcours standard, le mandant représenté est une personne physique (DEC-011 et DEC-060). Les personnes morales et situations collectives sont traitées manuellement, hors de ce modèle standard. |
| COMPTE — CONTROLE_DROIT_PROPOSITION | Compte Administrateur 0..N contrôles ; contrôle 1 compte vérificateur | Le compte Administrateur qui vérifie le droit de proposer pour le logement/version est conservé. |
| CONTROLE_DROIT_PROPOSITION — JUSTIFICATIF_DROIT_PROPOSITION | Contrôle 0..N justificatifs | Plusieurs preuves peuvent être nécessaires. |

### 4.3 Offre immobilière et publication

| Relation | Cardinalité | Règle |
|---|---|---|
| ENSEMBLE_IMMOBILIER — BATIMENT | Ensemble 2..N bâtiments ; bâtiment 0..1 ensemble | Un ensemble existe pour au moins deux bâtiments ; un bâtiment isolé reste autorisé (DEC-038). |
| BATIMENT — LOGEMENT | Bâtiment 1..N logements ; logement 1 bâtiment | Un même bâtiment peut être réutilisé pour plusieurs unités ; chaque logement porte un identifiant local obligatoire, distinct dans son bâtiment (DEC-037/068). |
| LOGEMENT — ANNONCE | Logement 0..N annonces successives ; annonce 1 logement | Les offres successives sont historisées (DEC-036). |
| PROFIL_COMPTE bailleur — ANNONCE | Profil bailleur 0..N annonces ; annonce 1 déposant | Un profil bailleur actif peut déposer plusieurs annonces, dans plusieurs bâtiments ; ce lien ne remplace pas le contrôle du droit pour chaque logement et chaque version (DEC-011). |
| ANNONCE — VERSION_ANNONCE | Annonce 1..N versions ; version 1 annonce | Les versions soumises ne sont pas écrasées (DEC-015/016). |
| VERSION_ANNONCE — PHOTO_ANNONCE | Version 3..15 photos conformes avant publication ; photo 1 version | Photos attachées à une version précise (DEC-013). |
| VERSION_ANNONCE — DECISION_MODERATION | Version 0..N décisions ; décision 1 version | Les décisions successives sont conservées. |
| COMPTE — DECISION_MODERATION | Compte Administrateur ZEYNA 0..N décisions | L'administrateur ZEYNA prend les décisions de modération. |
| COMPTE — CONTROLE_LOYER / CONTROLE_CAUTION | Compte Administrateur ZEYNA 0..N contrôles | L'administrateur ZEYNA réalise et signe le contrôle. |
| VERSION_ANNONCE — CONTROLE_LOYER | Version 0..N contrôles ; contrôle 1 version | Contrôle du loyer avant marge (DEC-014). |
| CONTROLE_LOYER — REFERENCE_COMPARAISON_LOYER | Contrôle 0..N références ; référence 1 contrôle | La médiane et l'écart restent explicables. |
| VERSION_ANNONCE — CONTROLE_CAUTION | Version 0..N contrôles ; contrôle 1 version | Contrôle juridique distinct du loyer. |

### 4.4 Visites, avis et contact

| Relation | Cardinalité | Règle |
|---|---|---|
| VERSION_ANNONCE publiée — DEMANDE_VISITE | Version 0..N demandes ; demande 1 version | Plusieurs dossiers historiques sont conservés ; une PERSONNE ne peut avoir qu'un seul dossier actif sur cette version (DEC-072). |
| PERSONNE — DEMANDE_VISITE | Personne 0..N demandes ; demande 1 personne | Plusieurs dossiers successifs restent possibles ; une seule demande active par couple PERSONNE/VERSION_ANNONCE publiée (DEC-072). La contrainte ne rapproche pas deux identifiants PERSONNE distincts. |
| COMPTE étudiant — DEMANDE_VISITE | Compte 0..N demandes rattachées ; demande 0..1 compte | Rattachement uniquement après vérification (DEC-004/005). |
| DEMANDE_VISITE — CRENEAU_VISITE | Demande 0..N créneaux ; créneau 1 demande | Conserve les propositions successives, leurs destinataires et les décisions selon DEC-069 ; un créneau confirmé porte l'acceptation du bailleur et la confirmation de l'étudiant sur la même proposition. |
| COMPTE — CRENEAU_VISITE | Compte 0..N propositions/relais | L'auteur opérateur de la proposition est traçable. |
| DEMANDE_VISITE — AVIS_POST_VISITE | Demande 0..1 avis ; avis 1 demande | Un retour après visite effective, facultatif tant que non envoyé ; un seul avis est proposé par demande. |
| COMPTE — AVIS_POST_VISITE | Compte étudiant 0..N avis ; avis 1 compte auteur | Seul le compte étudiant rattaché et autorisé peut envoyer le retour. |
| DEMANDE_VISITE — NOTE_INTERNE_VISITE | Demande 0..N notes ; note 1 demande | Les notes ADM-06 sont conservées séparément des messages relayés. |
| COMPTE Administrateur — NOTE_INTERNE_VISITE | Compte 0..N notes ; note 1 auteur | L'auteur et la date de chaque note sont tracés ; le contenu reste interne. |
| PERSONNE — MESSAGE_CONTACT | Personne 0..N messages ; message 1 expéditeur | Le contact général est distinct d'une réclamation. |
| DEMANDE_BAILLEUR — ECHANGE_MEDIATION | Demande bailleur 0..N échanges ; échange 0..1 demande bailleur | Référence typée facultative ; exactement une cible de dossier est renseignée parmi les six contextes (DEC-063). |
| ANNONCE — ECHANGE_MEDIATION | Annonce 0..N échanges ; échange 0..1 annonce | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| DEMANDE_VISITE — ECHANGE_MEDIATION | Demande de visite 0..N échanges ; échange 0..1 demande de visite | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| DEMANDE_LOCATION — ECHANGE_MEDIATION | Demande de location 0..N échanges ; échange 0..1 demande de location | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| LOCATION — ECHANGE_MEDIATION | Location 0..N échanges ; échange 0..1 location | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| RECLAMATION — ECHANGE_MEDIATION | Réclamation 0..N échanges ; échange 0..1 réclamation | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| PERSONNE — ECHANGE_MEDIATION | Personne externe 0..N échanges ; échange 0..1 personne externe | Identifie la personne extérieure qui participe à l'échange médiatisé ; les étudiants et bailleurs communiquent avec ZEYNA, jamais directement entre eux (DEC-002). |
| COMPTE — ECHANGE_MEDIATION | Compte Administrateur 0..N échanges ; échange 0..1 compte opérateur | Identifie le membre ZEYNA qui enregistre ou relaie l'échange ; les actions restent attribuées à un compte personnel (DEC-057).

### 4.5 Demande de location, location et contrat

| Relation | Cardinalité | Règle |
|---|---|---|
| PERSONNE — DEMANDE_LOCATION | Personne 0..N demandes ; demande 1 personne | Une personne étudiante peut déposer plusieurs demandes successives ou concurrentes ; les règles d'authentification et de dédoublonnage sont à préciser (OPEN-022 / OPEN-024). |
| LOGEMENT — DEMANDE_LOCATION | Logement 0..N demandes ; demande 1 logement | ADM-09 montre au moins deux demandes concurrentes sur un même logement ; aucun ordre automatique de priorité n'est défini. |
| DEMANDE_VISITE — DEMANDE_LOCATION | Visite 0..N demandes liées ; demande 0..1 visite d'origine | Le lien d'origine est facultatif et ne crée pas la demande automatiquement (DEC-018). |
| DEMANDE_LOCATION — PIECE_DEMANDE_LOCATION | Demande 0..N pièces ; pièce 1 demande | Entité conditionnelle à OPEN-023. |
| DEMANDE_LOCATION — DECISION_DEMANDE_LOCATION | Demande 0..N décisions ; décision 1 demande | Chaque examen, retour relayé et issue est historisé avec son auteur Administrateur. |
| COMPTE — DECISION_DEMANDE_LOCATION | Compte Administrateur 0..N décisions ; décision 1 compte auteur | L'identité du compte ZEYNA qui prend et enregistre chaque décision de location est conservée.
| DEMANDE_LOCATION — LOCATION | Demande 0..1 location ; location 1 demande acceptée | La validation de la demande conduit à une location distincte ; la location peut être « prête à démarrer » avant la confirmation de l'entrée physique. |
| VERSION_ANNONCE — DEMANDE_LOCATION | Version 0..N demandes ; demande 1 version d'offre consultée, si applicable | Conserve les conditions de l'offre connues au dépôt. |
| LOCATION — PERSONNE locataire | Location 1 personne ; personne 0..N locations dans le temps | Une personne peut avoir plusieurs locations successives. |
| LOCATION — PROFIL_COMPTE bailleur | Location 1 profil bailleur ; profil 0..N locations | Le bailleur de la location est identifié. |
| LOCATION — LOGEMENT | Location 1 logement ; logement 0..N locations successives | Les périodes ne doivent pas se chevaucher pour une offre louée. |
| LOCATION — CONTRAT_LOCATION | Location 0..1 contrat logique ; contrat 1 location | Un contrat logique par location est la proposition de départ, cohérente avec l'unique panneau Contrat d'ADM-12 ; renouvellements et avenants restent à arbitrer (OPEN-026/028). |
| CONTRAT_LOCATION — VERSION_CONTRAT | Contrat 1..N versions ; version 1 contrat | Le document généré et final sont historisés. |
| VERSION_CONTRAT — SIGNATURE_CONTRAT | Version 0..N signatures ; signature 1 version | Une signature distincte par signataire. |
| PERSONNE — SIGNATURE_CONTRAT | Personne 0..N signatures | Les signataires sont identifiés. |
| LOCATION — ECHEANCE_LOYER | Location 0..N échéances ; échéance 1 location | Une échéance porte une période de loyer, une date limite et un instantané des montants et du circuit de paiement applicables. |

### 4.6 Loyers, caution et finances

| Relation | Cardinalité | Règle |
|---|---|---|
| ECHEANCE_LOYER — DECLARATION_PAIEMENT_DIRECT | Échéance 0..N déclarations ; déclaration 1 échéance | Seulement pour les paiements directs au bailleur si ce suivi est confirmé. |
| PERSONNE — DECLARATION_PAIEMENT_DIRECT | Personne 0..N déclarations ; déclaration 1 personne | Le déclarant est une PERSONNE ; aucun rattachement direct à COMPTE n'est ajouté (DEC-065). |
| LOCATION — CAUTION_LOCATION | Location 0..1 caution ; caution 1 location | Un dossier de caution par location dans le modèle initial. |
| CAUTION_LOCATION — ECHEANCE_CAUTION | Caution 1..N échéances selon le régime ; échéance 1 caution | Permet le paiement échelonné lorsqu'il s'applique. |
| LOCATION — MOUVEMENT_FINANCIER | Location 0..N mouvements ; mouvement 1 location | Tous les mouvements suivis par ZEYNA sont rattachés à la location. |
| COMPTE — MOUVEMENT_FINANCIER | Compte 0..N mouvements enregistrés | L'opérateur qui a saisi le mouvement est historisé. |
| PERSONNE — MOUVEMENT_FINANCIER (source) | Personne 0..N mouvements comme source ; mouvement 0..1 personne source | Si la nature de la source est PERSONNE, la FK vers PERSONNE est renseignée ; si la nature est ZEYNA, elle est nulle (DEC-064). |
| PERSONNE — MOUVEMENT_FINANCIER (destinataire) | Personne 0..N mouvements comme destinataire ; mouvement 0..1 personne destinataire | Si la nature du destinataire est PERSONNE, la FK vers PERSONNE est renseignée ; si la nature est ZEYNA, elle est nulle (DEC-064). |
| ECHEANCE_LOYER — MOUVEMENT_FINANCIER | Échéance 0..N mouvements | L'échéance planifie le dû ; les encaissements et reversements sont des mouvements distincts avec leurs propres dates, statuts et preuves. Les paiements partiels et corrections restent à arbitrer (OPEN-029/030). |
| ECHEANCE_CAUTION — MOUVEMENT_FINANCIER | Échéance 0..N mouvements | Paiement d'une échéance de caution. |
| CAUTION_LOCATION — MOUVEMENT_FINANCIER | Caution 0..N mouvements | Mouvement de reversement/remise/restitution. |
| MOUVEMENT_FINANCIER — MOUVEMENT_FINANCIER | Mouvement source 0..N mouvements dérivés | Relie un encaissement au reversement ou à la restitution correspondante. |
| SORTIE_LOCATION — RETENUE_CAUTION | Sortie 0..N retenues proposées ; retenue 1 sortie | La retenue est proposée au moment de la sortie et porte sur la caution de cette location. Elle n'est déduite qu'après validation par ZEYNA. |
| PROFIL_COMPTE — RETENUE_CAUTION | Profil bailleur 0..N retenues proposées ; retenue 1 profil proposant | Le bailleur titulaire du profil propose la retenue ; cette proposition reste distincte de la décision ZEYNA. |
| COMPTE — RETENUE_CAUTION | Compte Administrateur 0..N retenues décidées ; retenue 0..1 compte décisionnaire | Le compte Administrateur qui valide ou refuse la retenue est conservé lorsque la décision est prise ; il reste facultatif tant que la retenue est en attente.
| RETENUE_CAUTION — JUSTIFICATIF_RETENUE | Retenue 0..N justificatifs ; justificatif 1 retenue | Preuves à l'appui de la retenue. |
| LOCATION — SORTIE_LOCATION | Location 0..1 sortie ; sortie 1 location | Déclenche le processus de fin et restitution. |
| COMPTE — SORTIE_LOCATION | Compte 0..N sorties constatées/validées | L'acteur de la constatation est conservé. |
| SORTIE_LOCATION — MOUVEMENT_FINANCIER | Sortie 0..N mouvements de remise/restitution ; mouvement 0..1 sortie | La remise du montant net par le bailleur à ZEYNA et la restitution par ZEYNA à l'étudiant sont deux mouvements distincts rattachés à la sortie. |
| SORTIE_LOCATION — NOTE_INTERNE_SORTIE | Sortie 0..N notes ; note 1 sortie | Les notes d'ADM-13 restent internes à ZEYNA. |
| COMPTE — NOTE_INTERNE_SORTIE | Compte Administrateur 0..N notes ; note 1 auteur | L'auteur et la date de chaque note sont tracés. |

**Règle de rattachement :** chaque MOUVEMENT_FINANCIER porte sur un seul objet financier (échéance de loyer, échéance de caution, cycle global de caution ou processus de sortie de location). Les relations vers ces objets sont mutuellement exclusives selon le type de mouvement. Pour la sortie, le mouvement de remise par le bailleur et le mouvement de restitution par ZEYNA sont liés par la relation de mouvement d'origine, sans être fusionnés. Chaque mouvement possède une source et un destinataire, chacun étant soit ZEYNA, soit une PERSONNE (DEC-064). L'opérateur qui enregistre le mouvement est distinct de ses contreparties.

### 4.7 Réclamations, notifications et historique

| Relation | Cardinalité | Règle |
|---|---|---|
| PERSONNE — RECLAMATION | Personne 0..N réclamations ; réclamation 1 personne concernée | ADM-10 rend la personne concernée obligatoire ; elle peut être étudiante ou bailleresse et ne nécessite pas un compte ZEYNA. |
| COMPTE — RECLAMATION | Compte 0..N saisies/traitements ; réclamation 1 compte créateur et 0..1 compte responsable | Les comptes Administrateur créateur/saisissant et responsable du traitement sont distingués ; la prise en charge et les étapes suivantes sont historisées. |
| DEMANDE_VISITE / ANNONCE / LOCATION — RECLAMATION | Chaque objet 0..N réclamations ; réclamation 0..1 objet lié parmi ces types | Le champ unique « Lié à » d'ADM-10 est un sélecteur facultatif : une réclamation peut ne viser aucun objet, ou un seul contexte parmi visite, location et annonce. |
| RECLAMATION — PIECE_RECLAMATION | Réclamation 0..N pièces éventuelles | Entité conditionnelle : aucun téléversement de pièce n'est visible dans ADM-10/ADM-11 ; ne pas activer sans arbitrage OPEN-037. |
| RECLAMATION — NOTE_INTERNE_RECLAMATION | Réclamation 0..N notes | Notes réservées à l'équipe. |
| RECLAMATION — ECHANGE_MEDIATION | Réclamation 0..N échanges | Les contacts avec l'étudiant et le bailleur sont tracés comme échanges médiatisés, distincts du message initial et des notes internes (DEC-002). |
| COMPTE interne — NOTE_INTERNE_RECLAMATION | Compte 0..N notes rédigées | L'auteur est historisé. |
| COMPTE — VERSION_MODELE_NOTIFICATION | Compte 0..N versions éditées | L'auteur de chaque modification du modèle est conservé. |
| PERSONNE — NOTIFICATION | Personne 0..N notifications reçues | Chaque notification logique cible une personne ; l'identité et la destination utilisées sont historisées. |
| COMPTE — NOTIFICATION | Compte 0..N notifications reçues | Le compte est associé lorsque le destinataire possède un compte ZEYNA. |
| COMPTE/PERSONNE — EVENEMENT_METIER | Compte/personne 0..N événements créés | L'auteur de l'événement métier est conservé lorsqu'il est identifié. |
| MODELE_NOTIFICATION — VERSION_MODELE_NOTIFICATION | Modèle 1..N versions | Les versions conservent les modifications successives ; l'historique des envois n'est pas réécrit. |
| VERSION_MODELE_NOTIFICATION — CONTENU_MODELE_NOTIFICATION | Version 1..N contenus par canal | Chaque contenu correspond à un canal ; l'objet e-mail est facultatif. |
| MODELE_NOTIFICATION — NOTIFICATION | Modèle 0..N notifications | La notification conserve le modèle d'origine. |
| VERSION_MODELE_NOTIFICATION — NOTIFICATION | Version 0..N notifications | La version exacte utilisée reste identifiable. |
| EVENEMENT_METIER — NOTIFICATION | Événement 0..N notifications | Un événement peut déclencher plusieurs notifications, notamment pour plusieurs destinataires. |
| NOTIFICATION — TENTATIVE_ENVOI_NOTIFICATION | Notification 0..N tentatives ; tentative 1 notification | Chaque tentative correspond à un canal ; les numéros de tentatives sont séquencés indépendamment pour chaque canal et les tentatives précédentes sont conservées (DEC-075). |
| DEMANDE_BAILLEUR — EVENEMENT_METIER | Demande bailleur 0..N événements ; événement 0..1 demande bailleur | Référence typée facultative ; exactement une cible de dossier est renseignée parmi les six contextes (DEC-063). |
| ANNONCE — EVENEMENT_METIER | Annonce 0..N événements ; événement 0..1 annonce | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| DEMANDE_VISITE — EVENEMENT_METIER | Demande de visite 0..N événements ; événement 0..1 demande de visite | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| DEMANDE_LOCATION — EVENEMENT_METIER | Demande de location 0..N événements ; événement 0..1 demande de location | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| LOCATION — EVENEMENT_METIER | Location 0..N événements ; événement 0..1 location | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |
| RECLAMATION — EVENEMENT_METIER | Réclamation 0..N événements ; événement 0..1 réclamation | Référence typée facultative ; exclusivité commune aux six contextes (DEC-063). |

**Règles d'unicité et d'idempotence des notifications (DEC-075) :** une seule NOTIFICATION logique peut être créée pour un même triplet EVENEMENT_METIER / MODELE_NOTIFICATION / PERSONNE destinataire. Les tentatives d'une même notification sont numérotées séparément par canal ; une paire (notification, canal, numéro de tentative) est unique. Ces règles n'ajoutent aucune entité ni aucun attribut.

### 4.8 Tableau de bord et navigation administrateur

ADM-00 et ADM-08 ne créent pas de nouveaux objets métier. Le tableau de bord est une vue de lecture agrégée sur les entités déjà décrites ; les compteurs, listes de priorités, visites à venir et alertes sont calculés à partir de l'état des dossiers et des règles de cohérence de chaque domaine.

| Vue ADM-00 | Sources conceptuelles principales | Règle de lecture |
|---|---|---|
| Bailleurs et comptes | DEMANDE_BAILLEUR, REEXAMEN_DEMANDE_BAILLEUR, PROFIL_COMPTE | File des demandes de bailleur à étudier ; le compteur et l'ancienneté affichés ne définissent pas encore les états inclus. |
| Logements à vérifier | ANNONCE, VERSION_ANNONCE, DECISION_MODERATION, CONTROLE_LOYER, CONTROLE_CAUTION | File des offres à contrôler ; le cas « sans marge définie » est signalé comme bloquant pour la publication dans l'exemple. |
| Demandes de visite | DEMANDE_VISITE, CRENEAU_VISITE, ECHANGE_MEDIATION | Le compteur de la carte et les sous-compteurs « à traiter » / « à relancer » sont distincts ; leur formule reste à définir. |
| Locations | DEMANDE_LOCATION, DECISION_DEMANDE_LOCATION, LOCATION | La carte fait notamment ressortir les demandes à valider ; les états exacts inclus dans le nombre restent à définir. |
| Réclamations | RECLAMATION | La carte affiche un volume et, dans l'exemple, l'ancienneté du dossier le plus ancien. |
| Priorités du jour | Objets des cinq files ci-dessus | Liste transversale d'éléments provenant de plusieurs domaines : candidature bailleur, visite sans réponse, logement à vérifier et créneaux à relayer. Ce n'est pas une nouvelle entité « tâche ». |
| Visites planifiées | DEMANDE_VISITE, CRENEAU_VISITE, VERSION_ANNONCE | Affiche le créneau, le logement et la référence de demande. |
| Points d'attention | État courant de DEMANDE_VISITE, LOGEMENT, ANNONCE et objets associés | Alertes de cohérence dérivées, notamment une visite planifiée sur un logement devenu indisponible et une annonce bloquée faute de marge définie. |

Le tableau de bord n'est pas une source de vérité parallèle : les actions réalisées depuis ses cartes ou lignes doivent ouvrir le dossier métier approprié, et les changements d'état sont enregistrés par le processus concerné. Une alerte n'est pas persistée séparément tant qu'un besoin d'accusé de prise en charge, d'assignation ou d'historique propre n'est pas décidé (OPEN-047).

ADM-08 expose un menu de navigation structuré en groupes PILOTAGE, OPÉRATIONS, FINANCE, SUPPORT et ADMINISTRATION, avec des liens vers les modules et un panneau utilisateur (nom, rôle, déconnexion). Il ne crée ni rôle, ni permission, ni entité métier supplémentaire. Les compteurs de navigation sont des agrégats dérivés. Les destinations « Suivi financier », « Utilisateurs et rôles », « Journal d'audit » et « Paramètres » n'ont pas d'écran fonctionnel correspondant identifié dans l'inventaire Figma consulté ; ne pas inventer leur contenu dans le MCD (OPEN-048).

La navigation mobile/tablette est présentée comme un menu ouvrant/fermant depuis l'en-tête ; la navigation Desktop apparaît sous forme de menu latéral. Les écrans de tableau de bord Desktop, Tablette et Mobile portent le même contenu métier, adapté à la disposition de chaque format.


## 5. Invariants métier à préserver

### 5.1 Identité, comptes et droits

- Une personne peut exister sans compte.
- Un compte appartient à une personne.
- Une personne possède au maximum un compte (DEC-055).
- Un compte conserve l'historique de ses profils ; un seul profil opérationnel est actif à la fois et étudiant/bailleur ne sont jamais cumulés (DEC-001 et DEC-058).
- Une personne étudiante peut demander le passage au profil bailleur ; le profil ne change qu'après acceptation et la transition utilise le même compte (DEC-058).
- Une affectation ADMINISTRATEUR active et un profil étudiant/bailleur actif sont mutuellement exclusifs (DEC-056/057).
- Une demande de bailleur refusée reste conservée ; une nouvelle demande a un nouvel identifiant (DEC-051).
- Un réexamen motivé est distinct d'une nouvelle demande et limité à un par décision de refus (DEC-052).

### 5.2 Logements et annonces

- La hiérarchie est Ensemble immobilier → Bâtiment → Logement selon DEC-037/038.
- Une annonce concerne un seul logement.
- Un logement peut avoir plusieurs annonces successives, mais au plus une annonce publiée simultanément (DEC-036).
- Les versions d'une annonce sont immuables et les décisions de modération portent sur une version déterminée (DEC-015/016).
- Une publication exige un contrôle du droit du bailleur, au moins trois photos conformes et le contrôle des prix/caution selon DEC-011 à DEC-014.
- Le loyer affiché est égal au loyer mensuel demandé par le bailleur augmenté du montant fixe mensuel de marge ZEYNA ; le contrôle marché porte sur le loyer de base avant marge (DEC-014). Le pourcentage visible éventuellement dans ADM-02 est indicatif et dérivé, non une seconde marge à enregistrer. La caution affichée est égale à la caution de base augmentée de la marge distincte ZEYNA sur caution ; cette marge n'est pas incluse dans la restitution (DEC-059).

### 5.3 Visites et demandes de location

- Une demande de visite peut être créée sans compte étudiant ; le rattachement au compte exige la vérification par code e-mail (DEC-004 à DEC-008 et DEC-077).
- Une demande vise une version publiée déterminée de l'annonce ; son contact et son message sont conservés au dépôt.
- Pour un même couple PERSONNE/VERSION_ANNONCE, une seule DEMANDE_VISITE peut être active. Une nouvelle tentative pendant que ce dossier reste actif renvoie à celui-ci ; après annulation, refus ou clôture, un nouveau dossier est possible si la version reste publiée et disponible (DEC-072). La règle s'appuie sur le même identifiant PERSONNE et n'ajoute aucun rapprochement de fiches distinctes.
- Chaque DEMANDE_VISITE représente un demandeur principal unique ; les accompagnants éventuels ne sont ni collectés ni représentés dans le modèle V1.0 (DEC-072).
- Les propositions de créneaux, réponses et changements sont historisés selon la séquence DEC-069 : trois créneaux initiaux préparés par ZEYNA, acceptation ou contre-proposition du bailleur, relais par ZEYNA, puis confirmation de l'étudiant. Une autre demande de moment est relayée au bailleur par ZEYNA et relance la coordination.
- Le bailleur peut décliner une demande sans proposer de créneau (DEC-053/070) en sélectionnant obligatoirement l'un des trois motifs : logement plus disponible, aucun créneau ne convient ou autre raison ; son commentaire est facultatif. La demande éventuelle de retrait de l'annonce est transmise à ZEYNA, qui vérifie la disponibilité et les éventuels risques avant toute décision selon DEC-016. Si le logement reste disponible et qu'aucun risque n'est établi, le refus de visite ne retire pas l'annonce. ZEYNA seule décide de la clôture de la demande (`DECLINED`) et de l'information communiquée à l'étudiant. Le motif, la décision et la demande de retrait sont historisés dans les événements du dossier ; les échanges reçus et les informations relayées sont conservés par ECHANGE_MEDIATION. Aucun nouvel objet ni attribut n'est ajouté.
- L'étudiant peut annuler depuis LOC-02 tant qu'aucun créneau n'est définitivement confirmé et qu'aucune visite n'a été effectuée. Après confirmation, il informe ZEYNA ; le bailleur informe également ZEYNA s'il ne peut plus honorer le créneau. ZEYNA assure la médiation, peut coordonner un autre créneau selon DEC-069 ou clôturer la demande après examen. Le bailleur ne clôture jamais directement la demande de l'étudiant. Après visite effectuée, aucune annulation rétroactive n'est possible. La demande et son historique sont conservés ; auteurs, dates, motifs disponibles et décisions sont tracés dans EVENEMENT_METIER, les échanges/relais dans ECHANGE_MEDIATION (DEC-002/071). L'état LOC-02 « Annulée » doit être aligné par le responsable frontend : afficher l'annulation et retirer l'action « Confirmer ce créneau ».
- Les notes internes d'ADM-06 sont conservées dans NOTE_INTERNE_VISITE ; elles sont distinctes d'ECHANGE_MEDIATION et invisibles aux parties externes.
- Le retour post-visite n'est possible qu'après l'enregistrement explicite de la visite comme effectuée par un compte ADMINISTRATEUR actif de ZEYNA après vérification d'une information relayée par l'étudiant ou le bailleur. L'avis comporte un intérêt binaire et un commentaire facultatif ; il est consultable par l'auteur et ZEYNA, non accessible directement au bailleur et non public. Il est définitif après envoi ; sa conservation reste soumise à OPEN-020 (DEC-073).
- L'avis ne crée pas automatiquement une demande de location (DEC-018). Une demande de location est initiée explicitement et possède sa référence et son cycle de vie propres.
- Le formulaire étudiant qui ouvre DEMANDE_LOCATION n'est pas présent dans les écrans Figma consultés ; ses champs, son point d'entrée et le caractère obligatoire d'un compte étudiant restent à définir (OPEN-022).
- Plusieurs DEMANDE_LOCATION peuvent viser le même LOGEMENT. ADM-09 montre au moins deux dossiers sur une même unité ; aucun classement automatique ni critère de priorité n'est représenté (OPEN-024).
- La fenêtre de validation ADM-09 affiche comme conséquences la déclinaison d'une autre demande, l'information de l'étudiante concernée, le retrait du logement de la recherche et l'envoi des instructions de paiement. La portée systématique de ces conséquences sur toutes les demandes concurrentes reste à confirmer (OPEN-024).
- Une DEMANDE_LOCATION validée et une LOCATION sont deux objets distincts. La validation du dossier ne confirme pas l'entrée physique dans les lieux ; ADM-09 prévoit une action ultérieure dédiée après réception des paiements.
- Les états affichés dans ADM-09 (À valider, En attente de paiement, Prête à démarrer, En cours, Terminée, Annulée) sont des états d'interface observés ; leur répartition exacte entre DEMANDE_LOCATION et LOCATION et les transitions complètes restent à préciser (OPEN-025).
- Le bailleur ne communique jamais directement avec l'étudiant ; chaque échange passe par ZEYNA (DEC-002).

### 5.4 Location, contrat et finances

- Une demande acceptée peut conduire à une location ; la validation de la demande et la confirmation d'entrée sont deux opérations distinctes.
- Une location fixe un instantané des parties, du logement, du loyer, de la marge et de la caution convenus.
- Les échéances de loyer sont distinctes des mouvements financiers effectivement reçus ou transférés.
- Si la marge sur le loyer est positive, l'étudiant paie ZEYNA, qui enregistre l'encaissement puis le reversement du montant dû au bailleur.
- Si la marge sur le loyer est nulle, l'étudiant paie directement le bailleur ; aucun encaissement de loyer ne figure dans le registre ZEYNA. Le moyen de constater cette échéance payée reste à confirmer.
- La caution passe toujours par ZEYNA, quelle que soit la marge appliquée au loyer.
- Le bailleur peut proposer une retenue sur caution avec motif et justificatifs ; ZEYNA décide de la valider ou de la refuser.
- Le montant net à restituer est remis par le bailleur à ZEYNA, puis ZEYNA le restitue à l'étudiant.
- Les mouvements d'encaissement, de reversement, de remise et de restitution sont distincts et auditables.
- Aucune collecte réelle de fonds ou automatisation financière n'est activée sans validation juridique, comptable et opérationnelle.

### 5.5 Réclamations, messages, notifications et historique

- Une réclamation est un dossier distinct pouvant être relié à une visite, une annonce ou une location.
- La personne concernée, le canal d'entrée, la description, les pièces, les notes internes et les décisions sont traçables.
- Les notes internes sont invisibles aux utilisateurs externes et restent distinctes des échanges médiatisés et des notifications.
- Les échanges étudiant–bailleur sont médiatisés par ZEYNA, y compris en cas de réclamation (DEC-002) ; aucune notification ne doit créer un canal direct entre les deux parties.
- Une notification logique conserve son événement déclencheur, son modèle/version, son destinataire, sa destination, sa référence métier et le contenu réellement utilisé.
- Les tentatives d'envoi sont enregistrées par canal, séparément de la notification logique ; chaque résultat et chaque erreur disponible restent historisés.
- Les modifications d'un modèle s'appliquent aux prochains envois et ne modifient jamais les contenus déjà envoyés.
- WhatsApp et e-mail sont montrés actifs dans ADM-07 ; SMS est marqué « bientôt disponible » et reste inactif dans le périmètre observé.
- Les statuts de tentative sont normalisés par canal lorsque le résultat fournisseur le permet ; `LU` exige un accusé explicite. Le statut global distingue notamment un résultat partiel lorsqu'un canal réussit et qu'un autre échoue (DEC-075).
- Aucune reprise automatique n'est exécutée. Une reprise manuelle exige un échec définitif confirmé ; une issue incertaine appelle une vérification fournisseur, pas un nouvel envoi (DEC-075).
- Le retraitement d'un événement ne crée pas de notification en double ; l'unicité logique repose sur événement/modèle/personne, et les tentatives sont uniques par notification/canal/numéro (DEC-075).
- L'envoi de test est réservé à l'administrateur qui le déclenche ; il ne crée pas de notification métier ni de ligne dans le journal normal. L'historique des modèles conserve l'auteur de chaque version (DEC-074).

### 5.6 Tableau de bord et navigation

- ADM-00 est une vue de lecture agrégée ; il ne crée pas de copie des dossiers ni d'entité métier de tableau de bord.
- Les cinq cartes « À traiter » et leurs sous-indicateurs doivent être calculés depuis les entités sources. Le nombre affiché peut différer du nombre d'éléments demandant effectivement une action : la variante « Rien à traiter » conserve trois demandes de visite dans la carte, mais affiche zéro élément à traiter et zéro relance.
- Les « Priorités du jour » regroupent des objets de domaines différents. Le MCD ne les transforme pas en tâches génériques tant que les règles de création, d'assignation, de clôture et d'historisation d'une telle tâche ne sont pas décidées.
- Les visites planifiées sont lues depuis les demandes et créneaux de visite ; elles ne sont pas créées par le tableau de bord.
- Les points d'attention sont dérivés des incohérences entre l'état de plusieurs objets métier. Leur prise en charge, leur acquittement et leur conservation restent ouverts (OPEN-047).
- ADM-08 sert à naviguer vers les modules déjà représentés. Les libellés de menu dont la destination n'est pas documentée restent ouverts (OPEN-048) ; ils ne justifient pas à eux seuls la création d'entités ou d'écrans supplémentaires.
- L'accès au menu administrateur suit le rôle interne ADMINISTRATEUR actif défini par DEC-056/057 ; le menu ne crée pas de niveaux de permission supplémentaires.

## 6. Correspondance des écrans avec les entités

| Écrans | Entités principales mobilisées |
|---|---|
| PUB-01 à PUB-04 | ANNONCE, VERSION_ANNONCE, PHOTO_ANNONCE, LOGEMENT, BATIMENT, ENSEMBLE_IMMOBILIER |
| PUB-05 | PERSONNE, MESSAGE_CONTACT |
| AUTH-01 / AUTH-02 / LOC-03 / BAI-05 | PERSONNE, COMPTE, PROFIL_COMPTE, CODE_VERIFICATION_EMAIL |
| PRO-01 / PRO-02 / ADM-03 / ADM-04 | PERSONNE, DEMANDE_BAILLEUR, REEXAMEN_DEMANDE_BAILLEUR, PROFIL_COMPTE, CONTROLE_DROIT_PROPOSITION, JUSTIFICATIF_DROIT_PROPOSITION |
| BAI-01 / BAI-04 / ADM-01 / ADM-02 | LOGEMENT, ANNONCE, VERSION_ANNONCE, PHOTO_ANNONCE, DECISION_MODERATION, CONTROLE_LOYER, REFERENCE_COMPARAISON_LOYER, CONTROLE_CAUTION |
| LOC-00 / LOC-01 / LOC-02 / BAI-02 / BAI-03 / ADM-05 / ADM-06 | DEMANDE_VISITE, CRENEAU_VISITE, ECHANGE_MEDIATION, NOTE_INTERNE_VISITE, AVIS_POST_VISITE |
| LOC-02 — avis envoyé | AVIS_POST_VISITE, EVENEMENT_METIER |
| ADM-09 | DEMANDE_LOCATION, PIECE_DEMANDE_LOCATION (si confirmée), DECISION_DEMANDE_LOCATION, LOCATION |
| ADM-12 | LOCATION, CONTRAT_LOCATION, VERSION_CONTRAT, SIGNATURE_CONTRAT, ECHEANCE_LOYER, CAUTION_LOCATION, MOUVEMENT_FINANCIER, EVENEMENT_METIER |
| ADM-13 | SORTIE_LOCATION, CAUTION_LOCATION, RETENUE_CAUTION, JUSTIFICATIF_RETENUE, MOUVEMENT_FINANCIER |
| ADM-14 | MOUVEMENT_FINANCIER, ECHEANCE_LOYER, ECHEANCE_CAUTION, CAUTION_LOCATION |
| ADM-10 / ADM-11 | RECLAMATION, PIECE_RECLAMATION, NOTE_INTERNE_RECLAMATION, ECHANGE_MEDIATION, EVENEMENT_METIER |
| ADM-07 | MODELE_NOTIFICATION, VERSION_MODELE_NOTIFICATION, CONTENU_MODELE_NOTIFICATION, NOTIFICATION, TENTATIVE_ENVOI_NOTIFICATION |
| ADM-00 — Tableau de bord | DEMANDE_BAILLEUR, VERSION_ANNONCE, DEMANDE_VISITE, CRENEAU_VISITE, DEMANDE_LOCATION, LOCATION, RECLAMATION et états associés ; aucune entité de tableau de bord |
| ADM-08 — Menu administrateur | Navigation vers les modules existants ; aucune entité de navigation propre |
| Historiques des dossiers | EVENEMENT_METIER, avec les objets métier concernés |

## 7. Points à arbitrer avant validation définitive du MCD

Le MCD couvre tous les domaines. Les sujets ci-dessous restent ouverts lorsqu'ils conditionnent encore certaines cardinalités, certains attributs ou les règles de parcours :

**Déjà résolus :** MCD-OPEN-02 par DEC-063 (références typées pour ECHANGE_MEDIATION et EVENEMENT_METIER) ; MCD-OPEN-08 par DEC-064 (contreparties ZEYNA/PERSONNE) ; DATA-OPEN-01 par DEC-005 (e-mail obligatoire de demande de visite), DATA-OPEN-02 par DEC-066 (identifiant de connexion obligatoire et unique), DATA-OPEN-03 par DEC-067 (charges et durée minimale facultatives), DATA-OPEN-04 par DEC-068 (bâtiment réutilisable et repère local obligatoire et unique dans le bâtiment) et DATA-OPEN-05 / VIS-OPEN-02 par DEC-069 (séquence des créneaux arbitrée), ainsi que VIS-OPEN-03 par DEC-070 (motifs de refus, clôture par ZEYNA et contrôle d'un retrait d'annonce) et VIS-OPEN-06 par DEC-071 (annulation avant/après confirmation, médiation et historique) et VIS-OPEN-09 par DEC-072 (une demande active par couple PERSONNE/VERSION_ANNONCE, demandeur unique sans accompagnants gérés), OPEN-038 et OPEN-039 par DEC-073 (avis privé, définitif et confirmation de visite enregistrée par ZEYNA). L'ambiguïté de déclaration du paiement direct est harmonisée par DEC-065.

| Référence | Sujet | Impact sur le MCD |
|---|---|---|
| DATA-OPEN-01 | E-mail obligatoire dans la demande de visite | **Règle métier résolue par DEC-005 :** l'e-mail est obligatoire au dépôt et conservé dans DEMANDE_VISITE. L'absence du champ dans PUB-03 est un écart d'interface à corriger par le responsable frontend dans les variantes Desktop, Tablette et Mobile. |
| DATA-OPEN-02 | Identifiant de connexion du compte | **Résolu par DEC-066 :** l'identifiant est choisi par l'utilisateur, obligatoire et unique parmi tous les comptes ; il est indépendant de l'e-mail et du téléphone de contact. Le champ doit être ajouté au formulaire AUTH-02, qui ne l'affiche pas encore. |
| DATA-OPEN-03 | Charges et durée minimale affichées sur PUB-03 mais absentes de BAI-04 | **Résolu par DEC-067 :** `charges` est une description textuelle facultative ; `duree_minimale` est un nombre entier de mois facultatif. Les deux attributs sont conservés dans VERSION_ANNONCE. Les champs doivent être ajoutés à BAI-04 étape 2 dans les variantes Desktop, Tablette et Mobile par le responsable frontend. |
| DATA-OPEN-04 | Identification du bâtiment et de l'unité dans BAI-04 | **Résolu par DEC-068 :** BAI-04 permet de sélectionner ou créer un BATIMENT à partir des champs de localisation existants, avec rattachement facultatif à un ENSEMBLE_IMMOBILIER. Le repère obligatoire de l'unité alimente `LOGEMENT.identifiant_local`, unique dans le bâtiment. Les variantes Desktop, Tablette et Mobile doivent être alignées aux étapes 1 et 2 par le responsable frontend. |
| DATA-OPEN-05 | Ordre de proposition, sélection et confirmation des créneaux | **Résolu par DEC-069 :** ZEYNA prépare trois créneaux initiaux pour le bailleur ; le bailleur en accepte un ou propose d'autres disponibilités ; ZEYNA relaie les créneaux acceptés à l'étudiant ; celui-ci en confirme un. Toute demande d'autre moment passe par ZEYNA et relance la coordination. La confirmation finale exige l'accord du bailleur et celui de l'étudiant sur le même créneau. Les écrans concernés restent à aligner par le responsable frontend. |
| DATA-OPEN-06 | Rapprochement d'un même candidat bailleur lors de demandes successives | **Clos par MCD-OPEN-01 :** aucun mécanisme de détection, rapprochement ou fusion de fiches PERSONNE n'est prévu en V1.0 ; les doublons sont tolérés et ne déclenchent aucune procédure manuelle ou fonctionnalité dédiée. |
| DATA-OPEN-07 | Qualité déclarée du candidat dans PRO-01 | **Règle métier résolue par DEC-061/062 :** trois choix exclusifs sont requis — PROPRIETAIRE, TITULAIRE_AUTRE_DROIT et REPRESENTANT_MANDATE. Le contrôle par logement/version reste manuel et conserve `qualite_examinee`. **Écart Figma restant :** PRO-01 affiche actuellement seulement « Propriétaire » et « Mandataire » ; les trois choix doivent être représentés dans les variantes Desktop, Tablette et Mobile. |
| DATA-OPEN-08 | AUTH-01 / LOC-03 / PRO-01 / DEC-058 : où l'étudiant déclenche-t-il sa demande de passage au profil bailleur et comment associe-t-on le compte existant à PRO-01 ? Définir l'entrée, les confirmations et les états visibles sans créer de deuxième compte. | Compte, profil historique, demande bailleur et interface ; parcours à préciser avant implémentation. |
| OPEN-022 | Entrée d'une demande de location | Formulaire étudiant, point d'entrée, compte requis ou non, champs et référence du dossier absents des écrans consultés. |
| OPEN-023 | Pièces et critères de candidature | La nécessité et la nature des pièces ne sont pas représentées dans ADM-09 ; PIECE_DEMANDE_LOCATION reste provisoire. |
| OPEN-024 | Demandes concurrentes sur un logement | ADM-09 prévoit une autre demande déclinée et un logement retiré de la recherche lors de la validation ; les priorités et cas de réouverture restent à décider. |
| OPEN-025 | Décision et recours | Les règles de correction, refus, critères, délais, recours et rôle précis du bailleur restent à spécifier. |
| OPEN-026 / OPEN-027 | Contenu du contrat et méthode de signature | Structure exacte de CONTRAT_LOCATION, VERSION_CONTRAT et SIGNATURE_CONTRAT. |
| OPEN-028 | Calendrier et périodicité de location | Attributs et génération des ECHEANCE_LOYER. |
| OPEN-029 à OPEN-031 | Preuves des paiements et loyers à marge nulle | Nature des DECLARATION_PAIEMENT_DIRECT et des MOUVEMENT_FINANCIER. |
| OPEN-032 à OPEN-034 | Caution, retenues, remise et restitution | Structure finale des échéances, mouvements et preuves de CAUTION_LOCATION. |
| OPEN-035 à OPEN-037 | Types, cycles, preuves et conservation des réclamations | Attributs et cardinalités de RECLAMATION, PIECE_RECLAMATION et NOTE_INTERNE_RECLAMATION. |
| VIS-OPEN-02 / DATA-OPEN-05 | Préférences, ordre et destinataires des créneaux | **Résolu par DEC-069 :** séquence entre préparation ZEYNA, acceptation du bailleur, relais à l'étudiant et confirmation finale de celui-ci. Les écrans restent à aligner. |
| VIS-OPEN-03 | Motifs de refus et retrait d'annonce | **Résolu par DEC-070 :** trois motifs normalisés, commentaire facultatif, décision de clôture par ZEYNA et contrôle de la disponibilité avant tout retrait selon DEC-016. Aucune nouvelle entité ni aucun attribut n'est ajouté. |
| VIS-OPEN-06 | Annulation d'une demande de visite | **Résolu par DEC-071 :** annulation par l'étudiant avant confirmation ; après confirmation, coordination par ZEYNA à la demande de l'étudiant ou du bailleur ; clôture éventuelle par ZEYNA après examen ; aucune annulation rétroactive après visite effectuée. L'historique est conservé. L'état LOC-02 « Annulée » reste à corriger par le responsable frontend. |
| VIS-OPEN-09 | Demandes simultanées et visiteurs | **Résolu par DEC-072 :** une seule demande active par couple PERSONNE/VERSION_ANNONCE publiée ; nouvelle tentative dirigée vers le dossier existant ; nouvelle demande possible après annulation, refus ou clôture si l'offre reste publiée et disponible. Une demande représente un seul demandeur principal ; aucun accompagnant n'est enregistré. La règle ne rapproche pas des fiches PERSONNE distinctes. Aucun nouvel attribut ni entité. |
| OPEN-038 | Visibilité et modification de l'avis post-visite | **Résolu par DEC-073 :** avis consultable par l'étudiant auteur et les comptes ADMINISTRATEUR actifs ; aucun accès direct bailleur ni publication publique ; avis définitif après envoi. Conservation soumise à OPEN-020. |
| OPEN-039 | Confirmation de la visite effectuée | **Résolu par DEC-073 :** information reçue de l'étudiant ou du bailleur, vérification et enregistrement explicite par un compte ADMINISTRATEUR actif dans ADM-06 ; auteur/date/état avant-après tracés dans EVENEMENT_METIER ; aucune confirmation automatique à l'heure prévue. |
| OPEN-040 / OPEN-041 | Modèles, canaux et retours de livraison | **Résolus par DEC-074/075 :** modèles actifs, destinataires, déclencheurs, variables, habilitations, tests, statuts par canal, agrégation, reprises manuelles, idempotence et export sont définis. Le choix des fournisseurs et les durées de conservation restent à traiter (OPEN-020). |
| OPEN-047 / OPEN-048 | Tableau de bord et navigation | Le tableau de bord est une vue agrégée et le menu ne crée pas d'entités ; les règles de calcul/priorisation et les destinations absentes des écrans restent à clarifier. |
| OPEN-042 | Permissions internes et séparation des tâches | Résolu par DEC-056/057 : un seul type de rôle interne ADMINISTRATEUR, attribuable à plusieurs membres disposant chacun de leur propre compte ; aucun cumul avec un profil opérationnel actif. Les vérifications de conformité financière restent dans OPEN-045. |
| MCD-OPEN-09 | Nature du titulaire du droit sur le logement | **Résolu pour la V1.0 par DEC-060 :** personne physique (PERSONNE) dans le parcours standard ; les personnes morales, indivisions et successions sont orientées vers un examen manuel au cas par cas, hors parcours standard automatisé. Aucun supertype PARTIE ni entité ORGANISATION/COLLECTIF n'est ajouté au MCD V1.0. | PERSONNE, CONTROLE_DROIT_PROPOSITION | Périmètre du titulaire fixé ; traitement et traçabilité des cas exceptionnels suivis dans OPEN-016 |
| OPEN-045 | Validations juridiques, comptables et conformité | Conditionne les données de contrat, caution, preuves et mouvements financiers. |
| FIN-OPEN-02 | Périmètre des mouvements réels dans la V1.0 | **Résolu par DEC-076 :** les écrans et parcours financiers restent inclus dans la V1.0 ; les mouvements réels sont désactivés en production jusqu'aux validations OPEN-045. Aucun changement du modèle conceptuel. |

### 7.1 Entités provisoires à ne pas figer sans arbitrage

- PIECE_DEMANDE_LOCATION : dépend de la liste des justificatifs réellement nécessaires (OPEN-023) ; ne pas activer de collecte de pièces avant décision.
- DECLARATION_PAIEMENT_DIRECT : dépend du suivi choisi pour les échéances payées directement au bailleur (OPEN-031).
- PERSONNE : les attributs conservés restent ceux explicitement listés dans l'entité ; aucun attribut ou mécanisme supplémentaire de rapprochement/dédoublonnage n'est introduit en V1.0 (MCD-OPEN-01).
- Les variantes Desktop, Tablette et Mobile de PRO-01 doivent présenter les trois qualités déclarées prévues par DEC-061/062 : PROPRIETAIRE, TITULAIRE_AUTRE_DROIT et REPRESENTANT_MANDATE. Le référentiel métier est fixé ; seul l'alignement des écrans Figma reste à effectuer.
- Le parcours de connexion des comptes Administrateur ZEYNA reste à spécifier (CU-OPEN-05) ; le catalogue des rôles internes est fixé par DEC-056/057.
- L'écran et le parcours d'entrée d'une demande de changement de profil étudiant vers bailleur restent à concevoir (OPEN-046 / DATA-OPEN-08).

## 8. Contrôles de cohérence du modèle

Avant validation, vérifier que :

- chaque écran fonctionnel du référentiel FIGMA-INV-001 est relié à au moins une entité ou à un comportement sans persistance ;
- chaque relation a une justification dans une décision DEC-001 à DEC-075, une règle métier ou un écran Figma ;
- les justificatifs du droit à proposer sont tracés sans dépôt de copie ou fichier sensible dans la V1.0 (OPEN-016) ;
- chaque contrôle identifie la personne qui propose le logement et le titulaire du droit / mandant, même lorsque ces deux rôles sont occupés par la même personne ;
- l'acceptation d'une candidature bailleur ne remplace jamais le contrôle favorable du droit sur chaque logement annoncé (DEC-011) ;
- les profils successifs et les affectations administrateur sont historisés ; aucun compte ne cumule un profil opérationnel actif et le rôle Administrateur actif ;
- une demande de location, une location, un contrat, une échéance et un mouvement financier ne sont jamais confondus ;
- un encaissement et un reversement restent deux mouvements distincts ;
- un paiement direct au bailleur lorsque la marge est nulle n'est jamais enregistré comme un encaissement ZEYNA ;
- une caution suit un circuit indépendant du loyer ;
- chaque retenue proposée est liée à une décision ZEYNA et à ses justificatifs ;
- les notes internes de visite sont séparées des échanges médiatisés, rattachées à une demande et à un auteur Administrateur ; elles ne sont jamais transmises aux parties externes ;
- les échanges médiatisés restent soumis à DEC-002 et ne créent aucun canal direct étudiant–bailleur ;
- ECHANGE_MEDIATION et EVENEMENT_METIER sont rattachés par six FK typées mutuellement exclusives, selon DEC-063 ;
- les contreparties de MOUVEMENT_FINANCIER sont chacune représentées par ZEYNA ou une PERSONNE, selon DEC-064 ;
- une PERSONNE ne possède pas plus d'un COMPTE et un COMPTE appartient à une seule PERSONNE (DEC-055) ;
- les événements de sécurité restent enregistrables sans compte grâce à l'identifiant de session pseudonymisé ;
- les cardinalités concurrentes (plusieurs demandes de location, versions et annonces successives) respectent les règles de DEC-015/016/036 ;
- les notifications sont idempotentes par événement/modèle/personne et les tentatives sont uniques par notification/canal/numéro (DEC-075) ;
- les statuts de lecture ne sont enregistrés qu'après accusé explicite ; les reprises restent manuelles après échec définitif (DEC-075).

## 9. Ce qui n'est pas encore décidé

Ce document ne constitue pas une validation :
- des attributs métier marqués comme facultatifs/provisoires ;
- des règles de signature et de valeur juridique du contrat ;
- des justificatifs à collecter dans une demande de location ;
- des preuves requises pour un paiement direct au bailleur ;
- de la granularité exacte des mouvements partiels et des échéances de caution ;
- le choix des fournisseurs WhatsApp et e-mail et la vérification de leurs capacités réelles de remise, de lecture et de consultation de statut ;
- les durées et règles générales de conservation des notifications et tentatives, soumises à OPEN-020 ;
- des permissions internes définitives au-delà du rôle unique ADMINISTRATEUR de DEC-057 ;
- l'alignement Figma des écrans de proposition, réponse et confirmation des créneaux sur la séquence DEC-069, à réaliser par le responsable frontend ;
- l'alignement Figma des états LOC-02 et l'action ADM-06 de confirmation de visite selon DEC-071/073 ; le modèle « Visite effectuée » demeure désactivé selon DEC-074 ;
- des types et états définitifs de réclamation.

- les validations juridiques, comptables, fiscales et réglementaires préalables à l'activation des mouvements financiers réels (OPEN-045) ; le périmètre fonctionnel est clarifié par DEC-076. OPEN-019 et OPEN-031 restent ouverts selon leur portée.

Aucune table PostgreSQL, aucun schéma Prisma et aucun endpoint OpenAPI ne doivent être dérivés de ce document avant sa validation et la résolution des points bloquants associés.

## 10. Clôture du MCD et passage au MLD

Le MCD-MVP-002 version 3.9 constitue le référentiel conceptuel courant pour le MLD. DEC-076 clarifie le verrou de mise en production des opérations financières sans modifier les entités, associations, attributs ou cardinalités du modèle. Les décisions déjà validées, dont DEC-066, sont figées pour cette étape. Les points restant ouverts dans le registre ne justifient pas l'ajout de nouvelles entités ou fonctionnalités : lorsqu'un point est indispensable à une contrainte relationnelle, il sera signalé explicitement dans le MLD plutôt que résolu par supposition. Les questions non indispensables au fonctionnement du MVP restent reportées.

La modélisation logique pourra préciser les clés primaires, clés étrangères, contraintes d'unicité et règles d'intégrité correspondant strictement aux entités et relations de ce MCD. Aucun ajout de périmètre n'est autorisé.
