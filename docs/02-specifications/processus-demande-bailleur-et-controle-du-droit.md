# Processus de demande bailleur et contrôle du droit — PRO-01

**Référence :** SPEC-PRO-001  
**Version :** 1.0 — proposition de spécification  
**Date :** 22 décembre 2026  
**Statut :** Proposition à valider ; DATA-OPEN-07 reste ouvert  
**Périmètre :** MVP V1.0 — DEC-011, DEC-058 et DEC-060  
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
| « Vous êtes » | Propriétaire / Mandataire | Il manque la qualité « titulaire d'un autre droit » prévue par DEC-011 |
| Nombre de logements à proposer | 1 / 2 à 5 / 6 ou plus | Estimation générale du parc envisagé |
| Quartier principal | Texte libre | Indication générale, pas encore une localisation de logement précise |
| Message | Facultatif | Précisions générales |
| Consentement | Accepter d'être contacté par ZEYNA | À conserver distinctement des autres consentements éventuels |
| Action | Envoyer ma demande | La demande est déposée sans création immédiate de compte |

L'écran de confirmation indique que ZEYNA étudie la demande, recontacte le candidat par téléphone ou WhatsApp et transmet un lien d'activation après validation. Le formulaire ne demande donc pas de mot de passe ni de création de compte au dépôt.

**Écart fonctionnel identifié :** les écrans actuels ne proposent que deux qualités (« Propriétaire », « Mandataire »), alors que DEC-011 en distingue trois. Les écrans ne recueillent pas non plus l'identité du titulaire représenté ni les informations du mandat. Ces informations ne doivent toutefois pas toutes être ajoutées au formulaire général PRO-01 : elles dépendent de chaque logement et potentiellement de plusieurs titulaires différents.

## 3. Proposition pour le formulaire général PRO-01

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

### 4.2 Qualité du proposant et nature du droit détenu

Le contrôle par logement doit distinguer deux informations aujourd'hui réunies dans l'attribut générique « qualité examinée » :

- **Qualité du proposant :** PROPRIETAIRE, TITULAIRE_AUTRE_DROIT ou REPRESENTANT_MANDATE ;
- **Nature du droit détenu par le titulaire :** PROPRIETE ou AUTRE_DROIT.

Si le titulaire détient un autre droit, le dossier doit préciser la nature du droit et la pièce examinée. ZEYNA vérifie que la portée réelle de ce droit permet de proposer cette unité à la location. La simple sélection « titulaire d'un autre droit » n'entraîne aucune acceptation automatique.

La séparation de ces deux informations est une proposition d'ajustement du MCD à valider avant sa mise à jour. Elle évite, par exemple, de coder « représentant mandaté » comme si cette qualité décrivait le droit détenu par le propriétaire représenté.

### 4.3 Informations du mandat lorsque le candidat est représentant

Pour chaque contrôle concerné, les informations à examiner sont au minimum :

- identité de la personne physique représentante ;
- identité de la personne physique titulaire du droit (mandant) ;
- logement ou unités précisément couverts ;
- référence ou désignation du mandat, si disponible ;
- identité du signataire du mandat ;
- date de signature ;
- période de validité, début et fin lorsqu'elles existent ;
- actes autorisés : publicité du logement, organisation des visites et mise en location ;
- résultat du contrôle, réserves, date et compte Administrateur ayant procédé à la vérification.

Un mandat doit identifier les parties et le logement, préciser sa durée et autoriser explicitement les actes nécessaires à la mise en location, conformément à DEC-011. Un mandat expiré, non signé, non vérifiable ou ne couvrant pas le logement/l'acte en question ne permet pas de valider le contrôle.

**Limite documentaire actuelle :** la règle V1.0 inscrite dans le MCD prévoit de conserver uniquement les métadonnées de contrôle des justificatifs, sans stocker leur copie, scan ou fichier. Il ne faut donc pas ajouter un téléversement de mandat ou de titre dans PRO-01/BAI-04 sans arbitrage explicite d'OPEN-016 et validation juridique/protection des données. Le canal de consultation de l'original ou de la preuve par l'équipe ZEYNA reste à définir.

## 5. Situations hors parcours standard

Conformément à DEC-060, le formulaire standard ne permet pas de représenter une société, une association, une indivision ou une succession comme une PERSONNE.

Si le titulaire du droit déclaré relève de l'une de ces situations :

- le dossier sort du parcours standard automatisé ;
- l'équipe ZEYNA procède à un examen manuel au cas par cas ;
- aucune validation ni publication automatique n'est possible ;
- aucune PERSONNE fictive ne doit être créée pour contourner le modèle ;
- la manière de tracer une éventuelle décision humaine favorable dans l'application reste ouverte dans OPEN-016.

## 6. Correspondance avec le MCD 2.6

Les entités existantes couvrent déjà une partie importante du besoin :

| Besoin | Élément MCD existant | Évaluation |
|---|---|---|
| Identité du candidat sans compte obligatoire | PERSONNE | Convient |
| Demande générale pour devenir bailleur | DEMANDE_BAILLEUR | Porte déjà la qualité déclarée, le nombre de logements, le quartier et le message |
| Qualité générale déclarée | DEMANDE_BAILLEUR.qualite_declaree | Doit contenir les trois valeurs de DEC-011 |
| Contrôle par annonce/version | CONTROLE_DROIT_PROPOSITION | Convient comme dossier de vérification par logement/version |
| Séparation du proposant et du titulaire | Deux relations PERSONNE distinctes dans CONTROLE_DROIT_PROPOSITION | Convient |
| Trace des justificatifs examinés | JUSTIFICATIF_DROIT_PROPOSITION | Métadonnées seulement, sans copie de fichier en V1.0 |

**Aucune nouvelle entité n'est recommandée à ce stade.** Avant le MLD, il est toutefois recommandé de remplacer l'attribut ambigu « qualité examinée » de CONTROLE_DROIT_PROPOSITION par deux concepts explicites : qualité du proposant et nature du droit du titulaire. Les informations de mandat pourraient être portées par le justificatif de type mandat si leur cycle reste simple ; une entité MANDAT_REPRESENTATION distincte ne sera à envisager que si la gestion de plusieurs versions, renouvellements, révocations ou portées indépendantes le nécessite réellement.

Cette proposition n'applique pas encore ces ajustements au MCD/UML 2.6 : elle doit d'abord être validée.

## 7. Critères d'acceptation proposés pour DATA-OPEN-07

DATA-OPEN-07 pourra être considéré comme résolu lorsque les éléments suivants seront validés :

1. PRO-01 présente les trois qualités de DEC-011 et conserve les autres champs généraux existants ;
2. la demande générale identifie le candidat et sa qualité déclarée sans imposer un titulaire unique pour l'ensemble de son futur parc ;
3. chaque annonce identifie la personne proposante et la personne titulaire du droit séparément lorsque nécessaire ;
4. pour le candidat représentant, l'identité du mandant et les informations du mandat sont recueillies dans le contrôle de chaque logement/version concerné ;
5. la nature d'un autre droit et sa portée sont vérifiées sans automatisme d'acceptation ;
6. l'acceptation de DEMANDE_BAILLEUR reste distincte de l'autorisation de publier une annonce ;
7. les personnes morales et situations collectives suivent le traitement manuel de DEC-060 ;
8. les variantes Desktop, Tablette et Mobile conservent le même contenu fonctionnel ;
9. aucune copie de pièce sensible n'est collectée tant que OPEN-016 ne le permet pas explicitement.

## 8. Questions restantes

Cette proposition permet de préciser la structure générale, mais les arbitrages suivants restent nécessaires :

- confirmer les champs exacts et les libellés de PRO-01, notamment l'ajout de la troisième qualité et les messages d'aide conditionnels ;
- décider si les coordonnées du titulaire représenté doivent être collectées, et dans quelles situations ;
- confirmer les métadonnées minimales du mandat (référence, signataire, dates, portée, actes autorisés) ;
- préciser comment l'équipe ZEYNA consulte et vérifie le mandat sans téléversement dans l'application ;
- valider la séparation des attributs de qualité dans CONTROLE_DROIT_PROPOSITION avant révision du MCD/UML.

**Statut de sortie :** DATA-OPEN-07 reste ouvert à ce stade. Cette spécification formalise une solution recommandée, mais ne crée pas de nouvelle décision métier et ne modifie pas le MCD/UML 2.6.

## 9. Écrans Figma de référence

- [PRO-01 — Demande bailleur Desktop](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-1671)
- [PRO-01 — Demande bailleur Tablette](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-1899)
- [PRO-01 — Demande bailleur Mobile](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-2127)

Les variantes présentent le même contenu fonctionnel ; seule la disposition responsive change.
