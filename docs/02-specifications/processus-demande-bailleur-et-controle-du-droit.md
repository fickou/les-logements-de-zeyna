# Processus de demande bailleur et contrôle du droit — PRO-01

**Référence :** SPEC-PRO-001  
**Version :** 1.1 — décision intégrée (DEC-061)  
**Date :** 22 décembre 2026  
**Statut :** Spécification alignée sur DEC-061 ; DATA-OPEN-07 résolu, OPEN-016 reste ouvert  
**Périmètre :** MVP V1.0 — DEC-011, DEC-058, DEC-060 et DEC-061  
**Écrans de référence :** PRO-01 Desktop, Tablette et Mobile

## 1. Objectif et séparation des deux contrôles

Ce document distingue deux opérations qui ne doivent pas être confondues :

1. **La demande pour devenir bailleur (PRO-01)** identifie la personne candidate, ses coordonnées, la qualité dans laquelle elle déclare intervenir et les grandes lignes de son projet. Elle peut être envoyée sans compte. L'équipe ZEYNA étudie cette demande avant d'activer un profil bailleur.
2. **Le contrôle du droit à proposer un logement** intervient ensuite pour chaque annonce et pour la version précise soumise à publication. Il vérifie l'identité du titulaire du droit, la qualité du proposant, le droit invoqué et, le cas échéant, le mandat (DEC-011).

L'acceptation d'une DEMANDE_BAILLEUR ne prouve donc pas que le candidat détient un droit sur tous les logements qu'il proposera. Un contrôle favorable du droit reste obligatoire pour chaque unité/version avant publication.

## 2. État actuel de PRO-01 dans Figma

Les trois variantes Desktop, Tablette et Mobile présentent le même contenu fonctionnel. Les différences portent sur la disposition des blocs et le passage en colonne sur mobile.

| Champ ou action visible | Contenu actuel | Observation |
|---|---|---|
| Prénom | Prénom du candidat | Identité de la personne qui dépose la demande |
| Nom | Nom du candidat | Identité de la personne qui dépose la demande |
| Téléphone / WhatsApp | Numéro du candidat | Moyen de recontact principal |
| E-mail | Facultatif | Coordonnée de contact, pas un identifiant de connexion décidé |
| « Vous êtes » | Propriétaire / Titulaire d'un autre droit / Représentant mandaté | Les trois qualités de DEC-011 et DEC-061 doivent être proposées |
| Nombre de logements à proposer | 1 / 2 à 5 / 6 ou plus | Estimation générale du parc envisagé |
| Quartier principal | Texte libre | Indication générale, pas encore une localisation de logement précise |
| Message | Facultatif | Précisions générales |
| Consentement | Accepter d'être contacté par ZEYNA | À conserver distinctement des autres consentements éventuels |
| Action | Envoyer ma demande | La demande est déposée sans création immédiate de compte |

L'écran de confirmation indique que ZEYNA étudie la demande, recontacte le candidat par téléphone ou WhatsApp et transmet un lien d'activation après validation. Le formulaire ne demande donc pas de mot de passe ni de création de compte au dépôt.

**Écart Figma à corriger :** les variantes actuelles ne proposent que deux qualités (« Propriétaire », « Mandataire »). DEC-061 valide l'ajout de « Titulaire d'un autre droit ». Les écrans PRO-01 doivent conserver la demande générale du candidat ; l'identité du titulaire représenté et les informations du mandat sont recueillies ensuite dans le contrôle propre à chaque logement/version, et non dans un bloc unique applicable à tout le parc.

## 3. Formulaire général PRO-01 — règle validée par DEC-061

### 3.1 Identité et coordonnées du candidat

Conserver les champs présents :

- prénom et nom du candidat ;
- téléphone / WhatsApp ;
- adresse e-mail facultative ;
- nombre approximatif de logements à proposer ;
- quartier principal ;
- message facultatif ;
- consentement à être recontacté par ZEYNA.

Le candidat est une PERSONNE physique dans le parcours standard V1.0 (DEC-060). Lorsqu'il s'agit d'un étudiant déjà titulaire d'un compte, la demande doit être associée au compte existant conformément à DEC-058 ; aucun second compte n'est créé.

Les coordonnées du titulaire représenté ne sont pas à confondre avec celles du candidat. PRO-01 décrit la personne qui fait la demande, pas encore tous les titulaires des logements qu'elle pourra ensuite proposer.

### 3.2 Qualité déclarée du candidat

Remplacer le choix actuel à deux options par un choix exclusif à trois options :

1. **Propriétaire** — le candidat déclare être propriétaire du logement qu'il proposera ;
2. **Titulaire d'un autre droit** — le candidat déclare détenir personnellement un droit dont la portée pourrait l'autoriser à proposer le logement à la location ;
3. **Représentant mandaté** — le candidat déclare agir pour le compte d'une autre personne physique titulaire du droit.

Ces options reprennent les trois qualités de DEC-011. La déclaration dans PRO-01 est indicative et ne vaut pas vérification juridique.

**Aide contextuelle recommandée :**

- Pour « Propriétaire » : « ZEYNA vérifiera le droit sur chaque logement avant sa publication. »
- Pour « Titulaire d'un autre droit » : « Le document et la portée du droit seront examinés pour chaque logement. Un droit d'occupation ne vaut pas automatiquement autorisation de louer ou de sous-louer. »
- Pour « Représentant mandaté » : « Pour chaque logement, ZEYNA vous demandera d'identifier le titulaire du droit et de faire vérifier le mandat qui vous autorise à proposer ce logement. »

Pour « Titulaire d'un autre droit », ne pas considérer la sélection comme une preuve que le droit autorise effectivement la mise en location. La nature précise du droit et sa portée seront vérifiées pour le logement concerné.

### 3.3 Pourquoi ne pas demander un seul titulaire représenté dans PRO-01 ?

Un même candidat peut proposer plusieurs logements et intervenir pour plusieurs titulaires de droits différents. Ajouter un unique bloc « Nom du propriétaire représenté » à la demande générale créerait une relation artificielle entre une DEMANDE_BAILLEUR et un seul titulaire, alors que les contrôles sont propres à chaque logement.

En conséquence :

- PRO-01 recueille la qualité générale déclarée par le candidat ;
- l'identité du titulaire du droit est demandée dans le dossier de chaque annonce lorsque le candidat n'est pas lui-même le titulaire ;
- les informations du mandat sont recueillies et vérifiées pour chaque logement/version concerné ;
- si le même titulaire ou mandat couvre plusieurs unités, la portée exacte doit être vérifiée et les unités couvertes doivent être identifiables. Le système ne doit pas supposer qu'un mandat général couvre automatiquement tout le parc du candidat.

## 4. Contrôle par logement lors de la création de l'annonce

### 4.1 Personne qui propose et titulaire du droit

Pour chaque VERSION_ANNONCE soumise à publication, le dossier de contrôle identifie séparément :

| Rôle | Données à identifier | Référence conceptuelle |
|---|---|---|
| Personne proposante | La personne physique candidate ou représentante qui soumet l'annonce | PERSONNE — personne proposante de CONTROLE_DROIT_PROPOSITION |
| Titulaire du droit | La personne physique qui détient le droit sur l'unité locative précise | PERSONNE — titulaire du droit / mandant de CONTROLE_DROIT_PROPOSITION |
| Vérificateur | Le compte Administrateur ZEYNA qui effectue le contrôle | COMPTE — vérificateur |

Lorsque le candidat est propriétaire ou titulaire lui-même de l'autre droit, les rôles « proposant » et « titulaire du droit » renvoient à la même PERSONNE. Lorsque le candidat est représentant, les deux références PERSONNE sont distinctes.

Pour le titulaire personne physique, la proposition minimale est de recueillir le prénom et le nom. Un moyen de contact supplémentaire (téléphone ou e-mail) ne devrait être demandé que s'il est nécessaire à la vérification et selon des modalités de confidentialité à confirmer. Il ne faut pas exiger automatiquement les coordonnées du titulaire sans besoin établi.

### 4.2 Deux informations distinctes dans le contrôle par logement

Le contrôle de chaque VERSION_ANNONCE conserve deux attributs distincts :

- **Qualité du proposant** (`qualite_proposant`) :
  - PROPRIETAIRE ;
  - TITULAIRE_AUTRE_DROIT ;
  - REPRESENTANT_MANDATE.
- **Nature du droit détenu par le titulaire** (`nature_droit_titulaire`) :
  - PROPRIETE ;
  - AUTRE_DROIT.

La qualité du proposant décrit la personne qui soumet l'annonce. La nature du droit décrit le droit détenu par le titulaire identifié dans le même contrôle. Ces informations ne sont pas interchangeables.

Exemples de lecture :
- le candidat est propriétaire : proposant et titulaire désignent la même PERSONNE ; qualité PROPRIETAIRE et nature du droit PROPRIETE ;
- le candidat détient un autre droit permettant effectivement la mise en location : proposant et titulaire désignent la même PERSONNE ; qualité TITULAIRE_AUTRE_DROIT et nature du droit AUTRE_DROIT ;
- le candidat est mandataire : le proposant et le titulaire sont deux PERSONNE distinctes ; qualité REPRESENTANT_MANDATE ; la nature du droit du mandant est PROPRIETE ou AUTRE_DROIT.

Le choix déclaré dans PRO-01 peut guider le parcours, mais le contrôle par annonce reste obligatoire et peut révéler une situation différente. ZEYNA vérifie la portée du droit pour l'unité concernée ; aucune sélection ne déclenche une acceptation automatique.

### 4.3 Informations du mandat lorsque le candidat est représentant

Pour chaque contrôle concerné, les informations du mandat sont rattachées au dossier du logement/version précis. Le contrôle doit permettre d'établir :

- l'identité du représentant (personne proposante) ;
- l'identité du titulaire du droit (mandant) ;
- le logement ou les unités effectivement couverts, sans présumer qu'un mandat général couvre tout le parc ;
- la référence ou la désignation du mandat, lorsqu'elle existe ;
- la date de signature ;
- la période de validité, avec date de début et date de fin lorsqu'elles existent ;
- les actes autorisés, notamment la publicité du logement, l'organisation des visites et la mise en location ;
- les éléments permettant à ZEYNA d'identifier et de vérifier le ou les signataires, selon les exigences documentaires qui seront précisées dans OPEN-016.

Le MCD rattache les métadonnées du document à JUSTIFICATIF_DROIT_PROPOSITION, lui-même rattaché au CONTROLE_DROIT_PROPOSITION de la version d'annonce concernée. Les champs documentaires de mandat sont facultatifs pour les autres catégories de justificatifs.

**Pas de téléversement en V1.0 à ce stade :** l'application conserve uniquement les métadonnées du contrôle et du justificatif. Elle ne reçoit ni ne stocke la copie, le scan ou le fichier du mandat ou du titre. La consultation de l'original, les pièces recevables, la vérification de l'émetteur, l'identification des signataires et les règles de conservation restent dans OPEN-016.

## 5. Situations hors parcours standard

Conformément à DEC-060, le formulaire standard ne permet pas de représenter une société, une association, une indivision ou une succession comme une PERSONNE.

Si le titulaire du droit déclaré relève de l'une de ces situations :

- le dossier sort du parcours standard automatisé ;
- l'équipe ZEYNA procède à un examen manuel au cas par cas ;
- aucune validation ni publication automatique n'est possible ;
- aucune PERSONNE fictive ne doit être créée pour contourner le modèle ;
- la manière de tracer une éventuelle décision humaine favorable dans l'application reste ouverte dans OPEN-016.

## 6. Correspondance avec le MCD 2.7

Les entités existantes couvrent déjà une partie importante du besoin :

| Besoin | Élément MCD existant | Évaluation |
|---|---|---|
| Identité du candidat sans compte obligatoire | PERSONNE | Convient |
| Demande générale pour devenir bailleur | DEMANDE_BAILLEUR | Porte déjà la qualité déclarée, le nombre de logements, le quartier et le message |
| Qualité générale déclarée du candidat | DEMANDE_BAILLEUR.qualite_declaree | Trois valeurs de DEC-011 ; ne désigne pas le titulaire de tous les logements |
| Contrôle par annonce/version | CONTROLE_DROIT_PROPOSITION | Convient comme dossier de vérification par logement/version |
| Séparation du proposant et du titulaire | Deux relations PERSONNE distinctes dans CONTROLE_DROIT_PROPOSITION | Convient ; les deux rôles peuvent désigner la même PERSONNE |
| Trace des justificatifs et métadonnées de mandat | JUSTIFICATIF_DROIT_PROPOSITION | Métadonnées du document ; référence, dates de signature/validité et actes autorisés pour un mandat ; aucun fichier en V1.0 |

**Aucune nouvelle entité n'est ajoutée par DEC-061.** Le MCD 2.7 remplace l'attribut ambigu « qualité examinée » par `qualite_proposant` et `nature_droit_titulaire`. Les métadonnées du mandat sont portées par JUSTIFICATIF_DROIT_PROPOSITION, rattaché au contrôle du logement/version. Aucune entité MANDAT_REPRESENTATION autonome n'est créée dans le périmètre actuel ; un besoin futur de gérer des versions, renouvellements, révocations ou une portée indépendante devra faire l'objet d'un nouvel arbitrage.

Les ajustements conceptuels de DEC-061 sont intégrés au MCD/UML 2.7. Les autres précisions documentaires et opérationnelles restent suivies dans OPEN-016.

## 7. Résultat de l'arbitrage DATA-OPEN-07

Les critères structurels sont validés par DEC-061 :

1. PRO-01 recueille la qualité générale déclarée du candidat parmi les trois situations de DEC-011 ;
2. la demande générale identifie le candidat sans rattacher un titulaire unique à tous ses futurs logements ;
3. chaque contrôle de droit identifie séparément le proposant et le titulaire personne physique, qui peuvent être la même personne ;
4. la qualité du proposant et la nature du droit du titulaire sont deux informations distinctes ;
5. si le candidat est représentant, le titulaire et les métadonnées du mandat sont contrôlés pour le logement/version précis ;
6. l'acceptation de DEMANDE_BAILLEUR reste distincte de l'autorisation de publier une annonce ;
7. les situations visées par DEC-060 suivent l'examen manuel, hors parcours standard automatisé ;
8. aucune copie de pièce sensible n'est ajoutée au stockage applicatif dans le cadre de cette décision.

**Statut : DATA-OPEN-07 est résolu pour la V1.0 par DEC-061.** Le MCD et l'UML 2.7 intègrent les distinctions conceptuelles. La correction visuelle de PRO-01 dans Figma et les règles documentaires détaillées restent à exécuter ou arbitrer dans leur périmètre propre.

## 8. Questions restantes — OPEN-016

L'organisation métier et la structure conceptuelle sont désormais fixées. Les sujets suivants restent ouverts dans OPEN-016 :

- déterminer les pièces exactes recevables pour chaque catégorie de droit ;
- préciser les contrôles auprès des émetteurs et les éléments de vérification de l'authenticité ;
- préciser les critères de validité, d'actualité et de portée du mandat ;
- décider quelles coordonnées complémentaires du titulaire sont nécessaires, dans quelles situations et avec quelles règles de confidentialité ;
- préciser comment identifier et vérifier le ou les signataires et comment tracer ce contrôle ;
- définir les règles légales de consultation, de conservation et de suppression des justificatifs et métadonnées ;
- définir le traitement opérationnel et la traçabilité des dossiers exceptionnels examinés manuellement selon DEC-060.

Ces points ne remettent pas en cause la séparation validée par DEC-061. Aucun téléversement de document n'est ajouté sans arbitrage explicite et validation des règles de protection des données.

## 9. Écrans Figma de référence

- [PRO-01 — Demande bailleur Desktop](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-1671)
- [PRO-01 — Demande bailleur Tablette](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-1899)
- [PRO-01 — Demande bailleur Mobile](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-2127)

Les variantes présentent le même contenu fonctionnel ; seule la disposition responsive change.
