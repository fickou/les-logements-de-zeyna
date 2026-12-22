# Processus métier — Dépôt, vérification et publication d'une annonce

**Référence :** SPEC-ANN-001  
**Version :** 1.5  
**Statut :** Spécification métier validée — regroupement EnsembleImmobilier–Bâtiment ajouté par DEC-038, distinction Bâtiment–Logement par DEC-037 et unicité de publication par logement par DEC-036 ; les précisions opérationnelles, techniques, de gouvernance et juridiques listées en section 10 restent à traiter avant la mise en production  
**Date :** 21 décembre 2026  
**Décisions applicables :** DEC-001, DEC-002, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-036, DEC-037, DEC-038, DEC-060 et DEC-061

> Ce document décrit le processus métier validé de dépôt, de vérification, de modération, de publication et d'évolution d'une annonce. Les règles métier constituent la référence fonctionnelle ; les précisions opérationnelles, techniques, de gouvernance et juridiques encore ouvertes sont recensées en section 10.

---

## 1. Objectif et périmètre

Décrire le cycle de vie d'une annonce de logement depuis sa création dans l'espace bailleur jusqu'à sa publication, sa correction, son refus ou son changement ultérieur de disponibilité.

Le processus couvre :

- la création et l'enregistrement d'un brouillon ;
- la saisie des informations du logement et de sa localisation ;
- l'ajout des photos et le récapitulatif avant soumission ;
- la transmission de l'annonce à ZEYNA pour vérification ;
- le contrôle des informations, des photos, de l'adresse et des prix ;
- la définition de la marge ZEYNA ;
- la publication, la demande de correction ou le refus ;
- l'information du bailleur et la conservation de l'historique ;
- le retour en vérification lorsque les prix changent après publication.

Ce processus couvre la tarification et les contrôles de l'annonce, mais ne décrit pas l'exécution des encaissements et reversements pendant la location. Ces opérations sont décrites dans SPEC-FIN-001 et font partie des parcours financiers prévus par PER-MVP-001. La phrase de DEC-014 excluant les encaissements/reversements du MVP doit toutefois être réconciliée avec ce périmètre dans FIN-OPEN-02. Aucune collecte réelle de fonds ne peut être activée avant les validations juridiques et comptables prévues par OPEN-045.

## 2. Acteurs et responsabilités

| Acteur | Responsabilités |
|---|---|
| Bailleur | Créer une annonce, enregistrer un brouillon, renseigner les informations, ajouter les photos, confirmer l'exactitude du dossier et soumettre l'annonce à ZEYNA. Il corrige le dossier lorsqu'une correction est demandée. |
| Équipe ZEYNA | Prendre en charge l'annonce, vérifier les informations et les photos, contrôler l'adresse et le prix demandé, définir la marge, puis publier, demander une correction ou refuser l'annonce. |
| Système | Enregistrer le brouillon et la soumission, contrôler les champs et les contraintes connues, gérer les états, afficher les annonces publiées dans le catalogue et notifier les parties selon les canaux prévus. |
| Étudiant / visiteur du catalogue | Consulter uniquement les annonces publiées. Une annonce en brouillon, en vérification, à corriger ou refusée ne doit pas être présentée comme une offre disponible dans le catalogue public. |

**Règle transversale — DEC-002 :** la publication d'une annonce ne crée pas de canal de communication directe entre l'étudiant et le bailleur. Les échanges opérationnels entre les deux parties restent médiatisés par ZEYNA.

## 3. Préconditions

Avant de créer une annonce :

1. Le bailleur doit disposer d'un compte bailleur activé dans l'espace ZEYNA. La demande initiale et la validation du compte bailleur constituent un processus distinct.
2. L'annonce doit être créée dans l'espace associé au compte bailleur concerné.
3. Le bailleur doit pouvoir enregistrer son travail sans être obligé de soumettre immédiatement l'annonce.
4. La publication publique reste impossible tant que les contrôles ZEYNA ne sont pas terminés et validés.
5. Pour un même logement, une seule annonce au maximum peut être publiée à un instant donné conformément à DEC-036.

Le principe de vérification est fixé par **DEC-011** et précisé pour le périmètre V1.0 par **DEC-060** et **DEC-061** : avant toute publication, ZEYNA doit établir que le proposant est propriétaire, titulaire d'un autre droit dont la portée permet la mise en location ou représentant mandaté. Dans le parcours standard, le titulaire du droit et le représentant sont des personnes physiques représentées par PERSONNE. PRO-01 recueille la qualité générale déclarée du candidat ; le contrôle du droit identifie séparément le proposant et le titulaire pour chaque logement/version. Les pièces exactes et les modalités de contrôle restent soumises à OPEN-016.

### 3.1 Vérification du droit à proposer le logement

Le dossier doit permettre de classer la personne proposante dans l'une des situations suivantes. Conformément à DEC-037 et DEC-061, le contrôle porte sur le droit de proposer l'unité locative précisément décrite dans la version d'annonce ; une pièce portant sur le bâtiment peut être utilisée lorsque sa portée établit également le droit de louer cette unité :

| Situation déclarée | Éléments à demander et à vérifier |
|---|---|
| Propriétaire | Pièce d'identité et document officiel établissant le droit de propriété sur le logement. Lorsque cela est pertinent et disponible, un état des droits réels récent peut compléter le contrôle en renseignant sur le titulaire inscrit, le bien et les charges éventuelles. |
| Titulaire d'un autre droit | Pièce d'identité et document établissant le droit invoqué (par exemple, selon le cas, bail, droit de superficie ou autorisation d'occuper). ZEYNA doit vérifier la portée exacte de ce droit et établir qu'il permet effectivement de proposer le logement à la location. |
| Représentant mandaté | Pièce d'identité du représentant personne physique, justificatif du droit détenu par la personne physique représentée et mandat écrit, signé et vérifiable. Le mandat identifie les parties et le logement, précise sa durée et autorise explicitement la publicité du logement, l'organisation des visites et sa mise en location. Si le titulaire représenté est une personne morale ou une situation collective, le dossier sort du parcours standard et relève d'un examen manuel (DEC-060). |

**Distinction validée par DEC-061 — qualité du proposant / nature du droit du titulaire :**

- La qualité du proposant (`qualite_proposant`) est PROPRIETAIRE, TITULAIRE_AUTRE_DROIT ou REPRESENTANT_MANDATE.
- La nature du droit du titulaire (`nature_droit_titulaire`) est PROPRIETE ou AUTRE_DROIT.
- Si le proposant est lui-même titulaire, les deux rôles sont rattachés à la même PERSONNE ; s'il est mandataire, les deux PERSONNE sont identifiées séparément.
- Pour un mandataire, les métadonnées du mandat (référence, date de signature, validité, actes autorisés) sont examinées dans le contrôle de chaque version d'annonce. Le lien du contrôle vers VERSION_ANNONCE identifie l'unité concernée.
- La déclaration générale de PRO-01 ne remplace jamais ce contrôle spécifique et ne donne aucun droit global sur le parc du candidat.

Les métadonnées sont conservées dans JUSTIFICATIF_DROIT_PROPOSITION ; aucun fichier ou scan de pièce n'est stocké par cette décision. L'identification détaillée du ou des signataires, les pièces recevables et les modalités de conservation restent dans OPEN-016.

Un même profil bailleur peut proposer plusieurs logements situés dans un ou plusieurs bâtiments. Cette capacité de dépôt multiple ne vaut pas reconnaissance automatique d'un droit global sur l'ensemble de son parc : le contrôle du droit porte sur chaque unité précisément proposée et sur la version soumise à publication (DEC-011). Si le bailleur agit pour le compte d'un tiers, le titulaire du droit et le mandataire restent identifiés séparément ; dans le parcours standard, ils sont tous deux des personnes physiques (DEC-060).

**Limite du parcours standard — DEC-060 :** les dossiers dans lesquels le titulaire du droit est une société, une association, une indivision ou une succession ne sont pas instruits par le parcours standard automatisé. Ils sont orientés vers un examen manuel au cas par cas par l'équipe ZEYNA avant toute décision de publication. Aucun automatisme ne peut valider ou publier ces annonces sans examen humain favorable. Le MCD V1.0 ne crée pas de PERSONNE fictive pour représenter ces titulaires. La manière de tracer dans l'application un cas exceptionnel validé manuellement reste à définir dans OPEN-016.

**Issues du contrôle :**

- **Dossier recevable :** la qualité déclarée et le pouvoir de proposer le logement sont suffisamment établis ; le contrôle peut être marqué comme validé.
- **Dossier incomplet :** ZEYNA demande des pièces ou précisions complémentaires ; l'annonce ne peut pas être publiée tant que le contrôle n'est pas validé.
- **Droit ou mandat non vérifiable / insuffisant :** la publication est bloquée.
- **Titulaire personne morale ou situation collective :** le dossier est sorti du parcours standard automatisé et orienté vers un examen manuel par l'équipe ZEYNA, au cas par cas (DEC-060). Aucune validation ni publication automatique n'est possible ; la traçabilité d'une éventuelle décision humaine favorable reste à préciser dans OPEN-016.
- **Situation complexe ou contradictoire :** le dossier est orienté vers un examen humain renforcé, notamment en présence de droits concurrents ou d'une portée incertaine du droit invoqué.

Un bail, un droit de superficie ou une autorisation d'occuper ne doit pas être considéré automatiquement comme un titre de propriété ni comme une autorisation générale de louer ou de sous-louer. La portée du document doit être examinée au cas par cas. La liste exhaustive des pièces recevables, les vérifications à effectuer auprès des autorités ou émetteurs et les durées de conservation doivent faire l'objet d'une revue juridique et de protection des données avant la mise en production.

## 4. Données à renseigner dans l'annonce

### 4.1 Étape 1 — Le logement

Le formulaire actuel de BAI-04 présente dans Figma les champs suivants. La colonne « Présence dans Figma » distingue les champs effectivement visibles des données structurelles exigées par les décisions métier mais absentes de l'interface actuelle.

| Information | Présence dans BAI-04 actuel | Règle métier et destination dans le modèle |
|---|---|---|
| Titre de l'annonce | Oui | Texte de présentation conservé dans VERSION_ANNONCE. |
| Ensemble immobilier | Non | Rattachement facultatif lorsqu'un regroupement cohérent comprend au moins deux bâtiments (DEC-038). |
| Bâtiment | Non | Construction physique, adresse de référence et quartier ; un bâtiment doit pouvoir être réutilisé pour plusieurs logements (DEC-037). |
| Unité locative / repère local | Non | Identification précise de l'unité proposée ; repère distinct au sein du bâtiment (DEC-037). |
| Type de logement | Oui | Type de l'unité locative : chambre, studio, appartement, maison entière ou autre forme retenue. |
| Meublé | Oui | Caractéristique propre à l'unité, reprise dans l'instantané de la version d'annonce. |
| Surface | Oui | Surface de l'unité en m², reprise dans l'instantané de la version d'annonce. |
| Nombre de pièces | Oui | Nombre de pièces de l'unité, repris dans l'instantané de la version d'annonce. |
| Description | Oui | Description de l'unité locative, historisée dans VERSION_ANNONCE. |

**Écart à résoudre — DATA-OPEN-04 :** les écrans Figma actuels ne comportent pas de champs explicites pour choisir ou créer le bâtiment, rattacher éventuellement ce bâtiment à un ensemble immobilier, ni identifier l'unité précise. La spécification métier ne doit donc pas présenter ces informations comme déjà collectées.

Pour rester dans le parcours BAI-04 en quatre étapes, les champs ou interactions nécessaires peuvent être intégrés aux étapes existantes :

1. Le bailleur choisit un BATIMENT déjà enregistré ou crée un nouveau BATIMENT avec sa désignation et son adresse de référence.
2. Il rattache ce bâtiment à un ENSEMBLE_IMMOBILIER seulement si le regroupement existe et comprend au moins deux bâtiments ; le rattachement reste facultatif pour un bâtiment isolé.
3. Il identifie le LOGEMENT précis dans le bâtiment par un repère local distinct (numéro, étage, porte, chambre ou « maison entière »).

**Règle de réutilisation :** lorsqu'un bailleur propose plusieurs unités d'un même bâtiment, chaque unité crée ou réutilise son propre LOGEMENT et reçoit sa propre ANNONCE ; le même BATIMENT est réutilisé. Une nouvelle annonce ne doit pas entraîner la création automatique d'un doublon de bâtiment simplement parce que l'adresse est ressaisie.

**Règle EnsembleImmobilier–Bâtiment — DEC-038 :** un ensemble immobilier regroupe au moins deux bâtiments d'une même résidence, d'un même complexe ou d'un regroupement cohérent. Un bâtiment appartient à zéro ou un ensemble. Un bâtiment autonome peut être enregistré sans ensemble ; le regroupement ne remplace jamais l'identification propre du bâtiment.

**Règle Bâtiment–Logement — DEC-037 :** un bâtiment peut contenir plusieurs unités locatives indépendantes. Chaque logement appartient à un seul bâtiment et chaque annonce porte sur une seule unité locative, non indistinctement sur tout le bâtiment lorsque celui-ci contient plusieurs unités. Si le bâtiment entier constitue une offre indivisible, un seul logement représente l'ensemble proposé.

Les caractéristiques physiques propres à l'unité (type, surface, nombre de pièces, caractère meublé et équipements privatifs) décrivent LOGEMENT. VERSION_ANNONCE conserve un instantané de ces valeurs avec les informations publiques et les conditions de l'offre ; toute modification publique importante crée une nouvelle version selon DEC-015/016.

### 4.2 Étape 2 — Localisation et loyer

| Information | Contenu représenté dans Figma |
|---|---|
| Quartier | Quartier du logement |
| Adresse précise | Adresse ou indication permettant de localiser le logement |
| Distance à l'UGB | Distance annoncée, par exemple en minutes à pied |
| Loyer mensuel | Montant en FCFA |
| Caution | Montant en FCFA |
| Disponible à partir du | Date de disponibilité du logement |

Le bailleur peut revenir à l'étape précédente, enregistrer un brouillon ou continuer.

### 4.3 Étape 3 — Photos — DEC-013

Le bailleur doit ajouter au minimum **3 photos conformes** et peut en ajouter jusqu'à **15**. La première photo de la galerie constitue la photo principale ; le bailleur peut réorganiser, supprimer ou remplacer les photos avant la soumission.

| Paramètre | Règle |
|---|---|
| Formats acceptés à l'envoi | JPEG/JPG et PNG |
| Taille maximale | 8 Mo par photo |
| Dimensions minimales | 1 000 pixels sur le grand côté et 700 pixels sur le petit côté |
| Nombre de photos | 3 minimum, 15 maximum |
| Formats refusés | SVG, GIF animé et tout fichier qui n'est pas une image valide dans un format autorisé |

**Qualité attendue :**
- Les photos doivent être nettes, suffisamment lumineuses et ne pas être excessivement compressées ou pixélisées.
- Les photos floues, trop sombres, trompeuses ou sans rapport avec le logement ne sont pas conformes.
- Les captures d'écran et les collages ne sont pas acceptés.
- Les images doivent représenter fidèlement le logement réel. Il est interdit d'ajouter ou de supprimer artificiellement des éléments, d'ajouter du mobilier fictif, de masquer des défauts ou de modifier des caractéristiques du logement de façon trompeuse.

**Traitement automatique par ZEYNA :**
- Le système vérifie le format réel du fichier, sa validité, son poids et ses dimensions côté serveur ; il ne se fie pas uniquement à l'extension ou au type MIME déclaré par le navigateur.
- L'orientation est corrigée à partir des métadonnées nécessaires au traitement, puis les métadonnées personnelles, notamment les coordonnées GPS, sont supprimées des versions stockées et diffusées.
- Des versions optimisées pour ordinateur, tablette et mobile ainsi que des miniatures pour les listes d'annonces sont générées.
- WebP ou AVIF peuvent être utilisés pour la diffusion, avec un format de secours adapté lorsque nécessaire.
- Le traitement peut redimensionner, réencoder, compresser raisonnablement et corriger l'orientation ; il ne doit pas modifier le contenu représenté du logement.

ZEYNA vérifie la conformité des photos avant publication. Elle peut les accepter, demander leur remplacement ou refuser les images trompeuses, hors sujet ou portant atteinte à la vie privée. Une annonce ne peut pas être publiée tant qu'elle ne comporte pas au moins trois photos conformes.

Le bailleur peut enregistrer un brouillon ou continuer vers l'étape suivante. Les profils exacts de redimensionnement, les paramètres de compression et les modalités d'échantillonnage de la modération restent à préciser lors de la conception technique.

### 4.4 Étape 4 — Récapitulatif et soumission

Avant l'envoi, le bailleur voit un récapitulatif des données saisies, notamment le titre, le type, le quartier, le loyer, la disponibilité et le nombre de photos.

Le parcours prévoit :

1. La possibilité de revenir modifier les informations affichées.
2. Une case de confirmation par laquelle le bailleur confirme que les informations sont exactes.
3. Un rappel indiquant que ZEYNA vérifie chaque annonce avant sa publication.
4. La possibilité d'enregistrer un brouillon.
5. L'action « Envoyer pour vérification ».

La soumission fait passer l'annonce dans le circuit de vérification ZEYNA. Elle ne provoque pas sa publication immédiate.

## 5. Parcours nominal — de la soumission à la publication

### Étape 1 — Création et enregistrement du brouillon

1. Le bailleur ouvre « Mes logements ».
2. Il choisit « Ajouter un logement ».
3. Dans les quatre étapes du formulaire, il sélectionne ou crée le bâtiment, identifie l'unité locative précise et renseigne les caractéristiques et conditions de l'annonce. Pour une autre unité du même bâtiment, il réutilise le bâtiment et crée un LOGEMENT distinct.
4. Il peut enregistrer un brouillon pendant le parcours.
5. Le brouillon reste accessible depuis « Mes logements » et peut être repris ultérieurement.

**Résultat attendu :** les informations saisies sont conservées sans rendre l'annonce publique.

### Étape 2 — Soumission à ZEYNA

1. Le bailleur consulte le récapitulatif.
2. Il confirme l'exactitude des informations.
3. Il choisit « Envoyer pour vérification ».
4. Le système enregistre la date de soumission et rend le dossier disponible dans le back-office ZEYNA.
5. Le bailleur reçoit une confirmation de dépôt et voit les prochaines étapes.

**Résultat attendu :** l'annonce passe à l'état « En vérification » dans l'espace bailleur et « À vérifier » dans la vue de traitement ZEYNA. Elle reste hors du catalogue public.

### Étape 3 — Prise en charge et contrôles ZEYNA

Un membre autorisé de l'équipe ZEYNA ouvre le dossier. La maquette montre un historique comportant au minimum la soumission par le bailleur, la prise en charge par ZEYNA et la définition de la marge.

Les contrôles visibles dans l'interface sont :

| Contrôle | Résultat attendu |
|---|---|
| Droit du bailleur à proposer le logement | Les justificatifs établissent la qualité de propriétaire, un droit permettant la mise en location ou un mandat écrit et vérifiable ; les situations incertaines sont soumises à un examen humain. (DEC-011) |
| Nombre de photos | Le dossier comporte entre 3 et 15 photos. |
| Qualité et conformité des photos | Les images respectent les dimensions minimales, représentent fidèlement le logement et ne présentent pas de contenu trompeur ou hors sujet. (DEC-013) |
| Informations complètes | Les champs requis pour présenter le logement sont renseignés. |
| Adresse vérifiée | ZEYNA a pu vérifier ou confirmer l'emplacement déclaré. |
| Prix du bailleur contrôlé | Le montant demandé par le bailleur a été contrôlé par ZEYNA. |
| Marge définie | La marge applicable a été définie et enregistrée par ZEYNA. |

Le bouton de publication reste désactivé tant que les contrôles nécessaires ne sont pas tous validés. La maquette montre explicitement un cas où la publication est impossible parce que le contrôle du prix du bailleur et la définition de la marge restent à effectuer.

### Étape 4 — Définition de la marge et vérification des prix

La maquette prévoit un panneau de composition du prix présentant séparément :

- le montant demandé par le bailleur ;
- la marge ZEYNA ;
- le prix affiché à l'étudiant.

Le contrôle de cohérence du loyer porte sur le montant demandé par le bailleur avant marge. La médiane et les seuils d'alerte sont calculés selon DEC-014 ; la caution fait l'objet d'un examen distinct.

La marge de loyer est définie par ZEYNA comme un **montant fixe mensuel en FCFA**. Le loyer mensuel affiché est égal au loyer demandé par le bailleur augmenté de cette marge. L'interface précise que seule ZEYNA peut la voir et la modifier dans cet écran. Un pourcentage peut être présenté à titre indicatif, mais il est dérivé du montant saisi et ne constitue pas une seconde marge à enregistrer. Le prix et la marge sont figés dans la version publiée ; toute modification ultérieure soumise à contrôle crée une nouvelle version (DEC-016).

**Règle financière — DEC-014 :**

- Lorsque ZEYNA applique une marge sur le loyer, le paiement du loyer passe par ZEYNA, qui reverse au bailleur la somme qui lui revient.
- Lorsque ZEYNA n'applique aucune marge sur le loyer, l'étudiant paie directement le bailleur.
- La caution passe toujours par ZEYNA, indépendamment de la marge appliquée au loyer.

La tarification de publication ne réalise pas elle-même les mouvements financiers. La ventilation d'un loyer encaissé et son reversement relèvent de SPEC-FIN-001 et restent conditionnés aux validations OPEN-045. Selon DEC-059, une marge distincte est également appliquée à la caution : elle augmente le montant demandé à l'étudiant, est conservée par ZEYNA et n'est pas comprise dans la restitution à l'étudiant. Cette marge de caution ne doit pas être confondue avec la marge mensuelle du loyer.

#### Contrôle du loyer et de la caution — DEC-014

**Référentiel de comparaison des loyers**

ZEYNA compare le loyer demandé par le bailleur, avant ajout de la marge ZEYNA, à des logements réellement comparables. Les sources sont utilisées selon l'ordre de confiance suivant :

1. Loyers effectivement pratiqués et annonces vérifiées par ZEYNA.
2. Annonces publiques d'autres plateformes, à titre indicatif et après vérification.
3. Informations de courtiers et d'acteurs locaux, comme sources complémentaires à vérifier.

Les comparaisons prennent en compte la catégorie du logement (chambre, studio, appartement), le quartier, la distance à l'UGB, la superficie, le caractère meublé, les équipements, les sanitaires, les charges et prestations incluses ainsi que l'état général du logement. Les doublons, annonces expirées et logements dont la disponibilité n'est plus confirmée sont écartés.

La priorité est donnée aux références datant des **90 derniers jours**. Une médiane ne peut être produite que si au moins **cinq logements suffisamment comparables** sont disponibles ; l'équipe vise un échantillon de **huit à dix références** lorsque cela est possible. En dessous de cinq références, le dossier est examiné manuellement et l'incertitude est documentée.

**Seuils d'alerte**

| Écart positif par rapport à la médiane | Traitement |
|---|---|
| Jusqu'à +25 % | Contrôle ordinaire |
| Au-delà de +25 % et jusqu'à +40 % | Alerte au modérateur ; justification éventuelle du bailleur |
| Au-delà de +40 % | Vérification renforcée et validation humaine |

Ces seuils sont des indicateurs internes, non des plafonds légaux. Ils n'entraînent jamais un refus automatique. Le modérateur examine les caractéristiques propres au logement et les justifications éventuelles (surface, emplacement, équipements, état et prestations).

La marge ZEYNA est contrôlée séparément. Elle ne doit pas être incluse dans le loyer comparé au marché.

**Contrôle distinct de la caution**

La caution n'est pas estimée à partir de la médiane des loyers comparables. Elle est contrôlée séparément en fonction du loyer et du régime juridique applicable au bail. Selon DEC-059, trois montants sont conservés : la caution de base demandée par le bailleur, la marge ZEYNA sur caution et le total affiché à l'étudiant (caution de base + marge). Les dates et montants effectivement exigibles suivent le régime et l'échéancier applicables ; le total affiché n'implique pas que tout soit payable à l'entrée. À la sortie, la marge ZEYNA n'est pas comprise dans la somme restituée ; seules la caution de base et les retenues acceptées entrent dans le calcul de la restitution. La qualification juridique de la marge et l'assiette réglementaire à contrôler restent soumises à OPEN-019 et OPEN-045.

Pour les baux d'habitation dont le loyer mensuel est inférieur ou égal à **500 000 FCFA**, le décret n° 2023-382 du 24 février 2023 prévoit :
- une caution qui ne peut dépasser l'équivalent de **deux mois de loyer** ;
- seul l'équivalent d'un mois payable à l'entrée en jouissance ;
- le reliquat étalé sur les douze mois suivants, à raison d'un douzième par mois.

Pour les autres situations, notamment lorsque le loyer dépasse 500 000 FCFA, l'équipe ne doit pas présumer que le même régime s'applique ni que la caution est libre. Le décret n° 77-527 du 23 juin 1977, notamment son article 7 sur le cautionnement et les loyers versés d'avance à titre de garantie, doit être examiné conjointement avec le décret n° 2023-382 et ses textes modificatifs. Une validation juridique est nécessaire avant toute automatisation du contrôle ou activation du flux de caution.

**Traçabilité**

Pour chaque contrôle, ZEYNA conserve au minimum :
- le loyer demandé par le bailleur avant marge ;
- la médiane de référence, lorsqu'elle est calculable ;
- le nombre, la date et les critères de comparabilité des références ;
- l'écart calculé et le niveau d'alerte ;
- les justifications fournies ;
- l'auteur, la date et le résultat de la décision de modération ;
- pour la caution, le montant demandé, le loyer de référence, le régime appliqué et les éventuelles alertes.

Le référentiel doit être daté, actualisable et suffisamment documenté pour expliquer le contrôle réalisé.

### Étape 5 — Décision de ZEYNA

Lorsque tous les contrôles sont validés, ZEYNA dispose des issues représentées dans la maquette :

1. Publier l'annonce.
2. Demander une correction au bailleur.
3. Refuser l'annonce avec un motif.

La décision, son auteur, sa date et les informations communiquées au bailleur doivent être conservés dans l'historique du dossier.

### Règle d'unicité de publication par logement — DEC-036

Un même logement peut faire l'objet de plusieurs annonces successives, chacune avec son propre identifiant et son propre historique. Toutefois, une seule annonce au maximum pour ce logement peut être à l'état « Publiée » et visible dans le catalogue public à un instant donné.

Avant la publication d'une nouvelle annonce pour ce logement, toute annonce précédemment publiée doit avoir cessé d'être publiée et être retirée du catalogue public. Le système doit garantir cette règle même si plusieurs validations sont déclenchées en parallèle.

Cette règle n'interdit pas l'existence de brouillons, d'annonces en vérification ou d'annonces à corriger pour le même logement. Elle ne transforme pas non plus une modification en nouvelle annonce : conformément à DEC-016, une modification d'une annonce publiée crée une version candidate sous le même identifiant. Une nouvelle offre distincte après clôture suit DEC-015 et utilise un nouvel identifiant avec une validation complète.

### Étape 6 — Confirmation et publication

Avant la publication, un écran de confirmation présente les prix destinés aux étudiants ainsi que le principe d'encaissement du loyer et de la caution. L'agent ZEYNA confirme que les prix sont corrects avant de déclencher la publication.

La maquette précise que :

- les prix sont figés au moment de la publication ;
- toute modification ultérieure du prix par le bailleur ou par ZEYNA fait repasser l'annonce en vérification ;
- le bailleur est prévenu par WhatsApp et par e-mail.

Après confirmation :

1. L'annonce passe à l'état « Publiée ».
2. Elle apparaît dans le catalogue public.
3. Le bailleur est informé de sa publication.
4. L'historique conserve la décision et la date de publication.

**Résultat attendu :** une annonce n'est visible dans le catalogue public qu'après confirmation de publication par ZEYNA, et l'invariant d'une seule annonce publiée au maximum par logement est respecté (DEC-036).

### Engagements de délai et escalade — DEC-012

Les délais ci-dessous sont des objectifs maximaux de traitement exprimés en jours ouvrables :

| Événement | Délai cible | Point de départ |
|---|---:|---|
| Confirmation automatique du dépôt | Immédiate | Soumission de l'annonce |
| Première prise en charge par ZEYNA | 1 jour ouvrable maximum | Dépôt de l'annonce |
| Décision de modération sur un dossier complet | 2 jours ouvrables maximum | Réception d'un dossier complet |
| Nouvelle vérification après correction | 2 jours ouvrables maximum | Réception de l'annonce corrigée et resoumise |

**Relances et escalade :**

1. Si l'annonce n'a pas été prise en charge dans le délai d'un jour ouvrable, le système adresse une relance interne à l'équipe ZEYNA.
2. Si aucune décision n'a été prise après deux jours ouvrables alors que le dossier est complet et que le délai de traitement court, le dossier est signalé au responsable de la modération.
3. Si des justificatifs ou informations manquent, ou si une vérification externe est nécessaire, le bailleur est informé de l'attente et de sa cause. Le délai de décision est suspendu pendant cette attente et reprend à réception des éléments manquants ou du résultat externe.
4. Le bailleur doit être informé en cas de retard ; son dossier ne doit jamais rester silencieusement bloqué.

**Règle impérative :** le dépassement d'un délai ne vaut jamais acceptation et ne déclenche jamais une publication automatique. La publication nécessite toujours la validation des contrôles obligatoires et une décision explicite de ZEYNA.

Le calendrier exact utilisé pour déterminer les jours ouvrables (jours fériés, jours non travaillés et règles d'horodatage) ainsi que les canaux de notification des retards restent à préciser avant la mise en production.

## 6. Issues alternatives

### 6.1 Demande de correction

Lorsque l'annonce peut être corrigée plutôt que refusée :

1. ZEYNA choisit « Demander une correction ».
2. ZEYNA indique les éléments que le bailleur doit corriger dans un champ de commentaire.
3. Le bailleur est prévenu par WhatsApp et par e-mail.
4. L'annonce passe à l'état « À corriger ».
5. Elle reste hors ligne jusqu'à sa nouvelle soumission.
6. Le bailleur retrouve l'annonce dans « Mes logements » et choisit « Corriger mon annonce ».

La maquette montre notamment un commentaire demandant d'ajouter une photo du séjour ou de préciser l'adresse.

**Règle acceptée — DEC-015 :** après correction, le bailleur resoumet l'annonce existante. L'annonce conserve son identifiant métier et la plateforme crée une nouvelle version immuable du dossier. Les versions antérieures ne sont jamais écrasées. La nouvelle version retourne dans la file « En vérification » et reste hors du catalogue public jusqu'à une nouvelle décision favorable de ZEYNA. Le nombre maximal de cycles de correction n'est pas fixé ; les situations qui n'aboutissent pas sont examinées au cas par cas.

### 6.2 Refus de l'annonce

Le refus est distinct d'une demande de correction. La maquette indique que l'annonce ne sera pas publiée, que le bailleur sera informé du motif et qu'il pourra déposer une nouvelle annonce.

Les motifs présentés sont :

| Motif | Description affichée dans Figma |
|---|---|
| Informations insuffisantes | Description, surface ou disponibilité manquantes |
| Photos non conformes | Moins de 3 photos, photos floues ou hors sujet |
| Prix incohérent | Loyer ou caution présentant une incohérence établie après examen humain |
| Adresse non vérifiable | ZEYNA n'a pas pu confirmer l'emplacement |
| Logement indisponible | Logement déjà loué ou retiré par le bailleur |
| Annonce en double | Le logement est déjà publié |
| Hors zone de service | Logement situé en dehors de Saint-Louis et de ses environs |
| Autre motif | Motif à préciser dans un message obligatoire |

Le formulaire prévoit également un message complémentaire facultatif pour expliciter le refus, sauf pour le motif « Autre », qui doit être précisé.

Le motif « Prix incohérent » ne peut pas être retenu sur la seule base d'un écart statistique. Conformément à DEC-014, un écart de loyer déclenche un examen humain des caractéristiques du logement et des justifications éventuelles ; la caution est contrôlée séparément au regard du régime juridique applicable. Une alerte, même renforcée, ne suffit pas à motiver automatiquement un refus.

**Règle acceptée — DEC-015 :** l'annonce refusée reçoit l'état final « Refusée », n'est pas publiée et ne peut pas être réactivée directement sous son identifiant initial. Le bailleur reçoit le motif et les explications éventuelles. S'il souhaite proposer à nouveau le logement, il crée une nouvelle annonce avec un nouvel identifiant, soumise à l'intégralité du processus de vérification.

Une fonction facultative de duplication peut reprendre certaines informations non sensibles de l'annonce refusée pour préremplir un nouveau brouillon. Elle doit créer un nouvel identifiant et ne reprend ni les décisions de modération, ni les validations, ni les justificatifs personnels comme éléments réputés encore valides. Toutes les vérifications sont recommencées.

### 6.3 Modification d'une annonce déjà publiée — DEC-016

Toute modification d'une information publique susceptible d'influencer la décision de l'étudiant déclenche une nouvelle vérification par ZEYNA. Sont notamment concernés :

- le loyer et la caution ;
- l'adresse et la localisation ;
- le type de logement, la superficie et le nombre de pièces ;
- le caractère meublé ;
- les équipements, services et charges inclus ;
- la date de disponibilité ;
- la description ;
- les photos et la photo principale ;
- les justificatifs établissant le droit du bailleur à proposer le logement.

Les notes et commentaires purement internes à ZEYNA ne déclenchent pas, à eux seuls, une nouvelle vérification de publication. Ils restent historisés. Si une note révèle un risque sérieux (fraude, sécurité, indisponibilité ou absence de droit à proposer le logement), le retrait immédiat décrit ci-dessous s'applique.

**Séparation entre version publiée et version candidate**

1. Le bailleur modifie l'annonce existante ; chaque soumission crée une nouvelle version immuable rattachée au même identifiant d'annonce, conformément à DEC-015.
2. La plateforme conserve séparément la dernière version publiée et validée et la nouvelle version candidate en cours de vérification.
3. Le catalogue public continue de servir exclusivement la dernière version validée, tant qu'elle demeure exacte, disponible et sans risque sérieux connu.
4. La version candidate n'est jamais visible publiquement avant une décision favorable explicite de ZEYNA. Le statut « Modification en vérification » concerne la version candidate et ne remplace pas l'état « Publiée » de la version actuellement visible.
5. Lorsque ZEYNA approuve la candidate, celle-ci remplace la version publiée. Le basculement doit être cohérent : la page publique ne doit jamais mélanger des champs issus de deux versions.
6. Si la candidate est renvoyée pour correction ou refusée, elle n'est pas publiée. La version précédemment publiée reste visible si elle demeure exacte, disponible et sans risque sérieux. La candidate, la décision et son motif restent dans l'historique. Cette règle concerne le refus d'une modification candidate et ne modifie pas la règle de refus initial d'une annonce définie par DEC-015.

**Retrait immédiat et suspension volontaire**

La dernière version publiée est retirée immédiatement du catalogue lorsque :
- les informations encore visibles sont devenues inexactes ;
- le logement n'est plus disponible ;
- ZEYNA constate un risque sérieux lié à la sécurité, à une fraude ou au droit de proposer le logement.

Le bailleur peut également suspendre volontairement son annonce. Celle-ci est alors retirée du catalogue jusqu'à une nouvelle demande de remise en ligne et aux contrôles requis. Tout retrait ou toute suspension est horodaté et historisé avec son motif ; le bailleur en est informé, sauf restriction nécessaire à une investigation ou à la sécurité.

**Délai de vérification**

La nouvelle version suit le délai cible de deux jours ouvrables après réception d'un dossier complet, conformément à DEC-012. Une demande de pièces complémentaires ou une vérification externe suspend le délai selon les règles de DEC-012. Un dépassement du délai ne publie jamais automatiquement la version candidate.

## 7. États observés et états à normaliser

Les filtres de l'espace bailleur montrent les états suivants :

| Libellé espace bailleur | Signification |
|---|---|
| Brouillon | Annonce enregistrée mais non soumise. |
| En vérification | Annonce soumise à ZEYNA et en cours de contrôle. |
| À corriger | ZEYNA attend une correction du bailleur ; annonce hors ligne. |
| Publiée | Annonce validée et visible dans le catalogue public. |

L'analyse fonctionnelle initiale reprend également les états « Indisponible » et « Louée » observés dans Figma. Leur cycle de vie doit être spécifié avec le processus de location.

Le refus est un état final « Refusée » pour l'annonce concernée (DEC-015). Même si aucun filtre « Refusée » n'est visible dans la liste bailleur examinée, l'annonce et son historique doivent rester consultables par les personnes habilitées. La possibilité de présenter cet état dans un filtre spécifique de l'espace bailleur sera vérifiée lors de la conception UX.

Dans le back-office, le statut « À vérifier » correspond à l'annonce soumise qui doit être contrôlée par ZEYNA. Il s'agit du libellé opérationnel correspondant à « En vérification » dans l'espace bailleur.

Pour une annonce déjà publiée, la version actuellement diffusée peut conserver l'état « Publiée » tandis qu'une autre version porte séparément l'état « Modification en vérification ». Ces deux informations ne doivent pas être confondues : seul le contenu de la version publiée est accessible dans le catalogue.

## 8. Notifications, historique et traçabilité

### 8.1 Notifications représentées

| Événement | Destinataire | Canal montré dans Figma |
|---|---|---|
| Demande de correction | Bailleur | WhatsApp et e-mail |
| Publication de l'annonce | Bailleur | WhatsApp et e-mail |
| Refus de l'annonce | Bailleur | Notification avec le motif ; canal exact à confirmer |

La confirmation de dépôt informe également le bailleur que ZEYNA vérifie les informations et les photos, puis le prévient lorsque l'annonce est publiée ou lorsqu'une précision est nécessaire.

### 8.2 Notifications de suivi des délais — DEC-012

| Événement | Destinataire | Comportement attendu |
|---|---|---|
| Soumission de l'annonce | Bailleur | Confirmation automatique immédiate du dépôt. |
| Délai dépassé ou retard de traitement | Bailleur | Information sur le retard et sur l'état courant du dossier. |
| Justificatif ou information manquante | Bailleur | Information sur les éléments attendus ; le délai de décision est suspendu jusqu'à leur réception. |
| Vérification externe en attente | Bailleur | Information sur la vérification nécessaire et le fait que le dossier reste en cours de traitement. |

Les relances après un jour ouvrable sans prise en charge et l'escalade après deux jours ouvrables sans décision sont internes à ZEYNA et doivent être visibles dans le suivi opérationnel du back-office.

### 8.3 Historique et versionnement — DEC-015

L'historique doit permettre de reconstituer chaque état du dossier et chaque décision de modération. Il comprend au minimum :

1. L'identifiant stable de l'annonce et les identifiants de ses versions successives, en distinguant la version actuellement publiée, la version candidate et les périodes de visibilité publique.
2. Les données de chaque version soumise, sans écrasement des versions antérieures.
3. Les photos et justificatifs associés à la version à laquelle ils ont été soumis.
4. Les demandes de correction, leurs commentaires, les dates et les auteurs.
5. Les nouvelles soumissions et les contrôles effectués sur chacune d'elles.
6. Les décisions de refus, leurs motifs et les explications communiquées au bailleur.
7. Les décisions de publication, leur auteur et leur date.
8. Les modifications de prix, les retours en vérification et les événements de disponibilité.
9. Les notifications et leurs traces d'envoi (canal, date, résultat lorsque disponible).

Les notes internes de ZEYNA doivent être stockées et présentées séparément des commentaires et motifs visibles par le bailleur. Les pièces et photos doivent rester rattachées à leur version d'origine.

L'accès aux versions, aux justificatifs et aux notes doit être limité aux rôles autorisés, selon le principe du besoin d'en connaître. Les versions précédentes ne doivent pas être modifiables depuis les opérations ordinaires du bailleur ou des agents.

**Conservation :** les versions et les événements sont historisés selon la politique de conservation applicable. La durée de conservation, les règles d'archivage et d'effacement, ainsi que les habilitations détaillées doivent être définies dans la politique transversale de conservation et de protection des données avant production.

## 9. Points de vigilance et règles de sécurité

- Une annonce non publiée ne doit pas être exposée dans le catalogue public.
- Un agent ne doit pas pouvoir publier une annonce tant qu'un contrôle obligatoire est incomplet, y compris la vérification du droit du bailleur à proposer le logement (DEC-011).
- La marge ZEYNA doit rester modifiable uniquement par les personnes ZEYNA autorisées.
- La confirmation de publication doit présenter clairement les montants et le circuit financier appliqué, conformément à DEC-014.
- Toute modification d'une information publique importante ou d'un justificatif de droit crée une version candidate à vérifier (DEC-016). La dernière version approuvée reste visible si elle demeure exacte, disponible et sans risque sérieux ; la candidate n'est jamais publique avant validation explicite de ZEYNA.
- Le refus doit être accompagné d'un motif communicable au bailleur et clôturer l'annonce concernée ; toute nouvelle proposition crée une annonce distincte (DEC-015).
- Les versions soumises, photos, justificatifs, corrections, décisions et notifications doivent être historisés sans écrasement (DEC-015).
- Les notes internes de ZEYNA doivent être séparées des informations communiquées au bailleur.
- Les changements d'état, les décisions de modération et les modifications de prix doivent être traçables.
- Les dates de soumission, de prise en charge, de complétude du dossier, de réception des pièces complémentaires, de reprise du délai et de décision doivent être conservées pour calculer et auditer les délais (DEC-012).
- Un dépassement des délais de modération ne doit jamais entraîner une publication automatique.
- Une annonce publiée dont la version candidate est en vérification doit exposer uniquement la version précédemment validée, sauf retrait immédiat ou suspension volontaire selon DEC-016.

## 10. Précisions restant à définir avant la mise en production

Les points suivants sont enregistrés dans le registre global :

- **OPEN-016 — Justificatifs du bailleur :** quelles pièces exactes sont recevables dans chaque situation, quelles conditions de validité appliquer et comment vérifier juridiquement la portée d'un bail, d'un droit de superficie, d'une autorisation d'occuper ou d'un mandat ? Le principe de contrôle est fixé par DEC-011, mais les détails doivent être confirmés avant production.
- **OPEN-017 — Délais de modération :** préciser le calendrier de référence des jours ouvrables, les canaux de notification des retards et le niveau de détail du suivi bailleur. Les objectifs de prise en charge, de décision, de relance et d'escalade sont fixés par DEC-012.
- **OPEN-018 — Règles techniques des photos :** préciser les profils de redimensionnement, les formats et niveaux de compression finaux ainsi que les modalités d'échantillonnage/modération. Les exigences fonctionnelles sont fixées par DEC-013.
- **OPEN-019 — Contrôle des prix et assiette de la caution :** préciser la collecte, le dédoublonnage, la gouvernance et la mise à jour du référentiel, les critères de comparabilité pondérés, le traitement des loyers anormalement bas, l'assiette de contrôle de la caution et les régimes applicables selon le bail, notamment au-delà de 500 000 FCFA. La méthode statistique et les seuils d'alerte sont fixés par DEC-014.
- **FIN-OPEN-02 — Périmètre des encaissements/reversements :** réconcilier la phrase de DEC-014 avec le périmètre financier V1.0 de PER-MVP-001 et SPEC-FIN-001. Les flux réels restent bloqués jusqu'à validation OPEN-045.
- **OPEN-020 — Historique et conservation :** préciser les durées de conservation des versions, justificatifs, photos, décisions et journaux, les rôles habilités à consulter chaque élément ainsi que les règles d'archivage et d'effacement. Les règles métier de correction, de refus et de versionnement sont fixées par DEC-015.
- **OPEN-021 — Modification d'une annonce publiée :** préciser la classification exhaustive des attributs purement internes/techniques et les transitions détaillées de retrait, suspension et remise en ligne. Les règles de déclenchement, de maintien de la version publiée et de validation de la candidate sont fixées par DEC-016.

## 11. Critères d'acceptation du processus

La mise en œuvre du processus métier validé devra respecter les critères d'acceptation suivants :

- le bailleur peut créer, enregistrer et reprendre un brouillon ;
- le formulaire permet de renseigner les informations des quatre étapes ;
- chaque annonce est rattachée à un seul LOGEMENT, lui-même rattaché à un seul BATIMENT ;
- un même BATIMENT peut être réutilisé pour plusieurs LOGEMENTS distincts, chacun identifié par un repère local unique dans ce bâtiment ;
- un même profil bailleur actif peut déposer plusieurs annonces dans plusieurs bâtiments, sans que cela dispense du contrôle du droit sur chaque unité précise ;
- un ENSEMBLE_IMMOBILIER n'est renseigné que pour un regroupement d'au moins deux bâtiments ;
- les limites de 3 à 15 photos, les formats JPEG/JPG et PNG, le poids maximal de 8 Mo et les dimensions minimales — grand côté d'au moins 1 000 pixels et petit côté d'au moins 700 pixels — sont contrôlées côté serveur ;
- les photos sont optimisées et leurs métadonnées personnelles supprimées sans altérer artificiellement le logement ;
- au moins trois photos jugées conformes sont obligatoires avant publication ;
- la soumission envoie l'annonce dans la file de vérification ZEYNA sans la publier ;
- les contrôles obligatoires de publication, y compris le droit du bailleur à proposer le logement, le nombre minimal et la qualité des photos, sont vérifiables et bloquent effectivement la publication tant qu'ils ne sont pas validés ;
- la marge est définie par ZEYNA et les prix présentés respectent DEC-014 ;
- ZEYNA peut publier, demander une correction ou refuser avec un motif ;
- une annonce à corriger reste hors ligne jusqu'à sa nouvelle soumission ;
- le bailleur est informé des décisions selon les canaux retenus ;
- toute modification d'une information publique importante ou d'un justificatif de droit crée une version candidate sous le même identifiant et déclenche une nouvelle vérification ;
- le catalogue public ne diffuse que la dernière version approuvée ; elle reste visible pendant l'examen de la candidate si elle est exacte, disponible et sans risque sérieux ;
- une candidate n'est publiée qu'après approbation explicite de ZEYNA ; si elle est refusée ou renvoyée en correction, l'ancienne version reste active lorsqu'elle demeure valide ;
- une annonce devenue inexacte, indisponible ou présentant un risque sérieux peut être retirée immédiatement, et le bailleur peut la suspendre volontairement ;
- l'historique permet de retrouver les soumissions, contrôles, modifications de prix et décisions ;
- OPEN-016 à OPEN-021 sont arbitrés ou explicitement reportés ; OPEN-017 conserve ses précisions opérationnelles, OPEN-018 ses précisions techniques, OPEN-019 ses précisions de collecte et de validation juridique, OPEN-020 ses précisions de conservation et d'habilitation et OPEN-021 ses détails de classification et de transitions, conformément à DEC-012 à DEC-016.

## 12. Références et suite

- Maquette Figma : [Les Logements de ZEYNA](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-Zeyna) — pages Desktop, Tablette et Mobile ; sections Espace bailleur et Back-office ZEYNA.
- Références administratives et réglementaires sénégalaises consultées :
  - [DGID — Régularisation d'un titre foncier](https://www.dgid.sn/fiches/regularisation-tf) : décrit le titre foncier et les informations pouvant figurer dans un état des droits réels.
  - [DGID — État de droits réels](https://www.dgid.sn/fiches/etat-droits-reels) : présente ce document administratif et les pièces nécessaires à sa demande.
  - [Ministère des Finances — Transformation d'un bail en titre foncier](https://finances.gouv.sn/services-demarches/transformation-dun-bail-en-titre-foncier-SXYgqIuY_L1kggG6fLZQi) : distingue le bail, le droit de superficie et l'autorisation d'occuper dans le cadre des droits d'occupation.

  Ces références apportent un contexte sur les documents fonciers ; elles ne suffisent pas, à elles seules, à établir qu'un document d'occupation autorise la mise en location. La portée de chaque droit et les pièces exigibles doivent être validées juridiquement avant la mise en production.
  - [Journal officiel du Sénégal n° 7605 du 28 février 2023 — décret n° 2023-382](https://www.vie-publique.sn/docs/88565ead-78c6-439f-8a43-0077f140871c/JO-7605-du-28-fevrier-2023.pdf) : fixe notamment la règle de caution et son échéancier pour les loyers mensuels inférieurs ou égaux à 500 000 FCFA.
  - [Décret n° 77-527 du 23 juin 1977 — article 7](https://www.lexenegal.sn/code/decret-77-527-montant-loyer-locaux-usage-habitation/art-7) : prévoit une règle relative au cautionnement et aux loyers versés d'avance à titre de garantie. Son articulation avec le régime de 2023 pour les différentes catégories de baux doit être confirmée par une revue juridique avant automatisation.
- Formulaire initial de candidature bailleur PRO-01 et articulation avec le contrôle par logement : [SPEC-PRO-001 — Demande bailleur et contrôle du droit](./processus-demande-bailleur-et-controle-du-droit.md).
- Décisions applicables : [Journal des décisions](../01-cadrage/decision-log.md).
- Sujets ouverts : [Points à arbitrer](./points-a-arbitrer.md).
- Contexte global : [Analyse fonctionnelle](../01-cadrage/analyse-fonctionnelle.md).

Après consolidation des précisions restantes de ce processus, spécifier le processus de demande de location et les processus liés aux paiements et à la caution. Le MCD sera engagé lorsque les processus métier structurants auront été suffisamment stabilisés.
