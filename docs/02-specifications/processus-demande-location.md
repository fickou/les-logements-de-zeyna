# Processus métier — Demande de location

**Référence :** SPEC-LOC-001  
**Version :** 0.5  
**Statut :** Brouillon de spécification — structure générale, responsabilités, formulaire et principes de collecte des justificatifs validés ; règles détaillées à arbitrer  
**Date :** 21 décembre 2026  
**Décisions applicables :** DEC-002, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022 et DEC-023

> Cette version formalise la structure générale du processus, le formulaire de dépôt et les principes de collecte progressive des justificatifs. Elle ne constitue pas encore une validation complète des règles métier : les critères détaillés de validité des pièces, les décisions, les délais, les statuts et les modalités contractuelles restent à préciser.

---

## 1. Objectif et périmètre

Décrire le processus par lequel un étudiant manifeste explicitement son intention de louer un logement, soumet une demande à ZEYNA, puis suit son traitement jusqu'à une décision et, le cas échéant, à la préparation de la location.

La demande de location est distincte de la demande de visite :

- une demande de visite sert à organiser et suivre une visite du logement ;
- une demande de location constitue une démarche distincte, initiée explicitement par l'étudiant ;
- une visite effectuée ou un retour positif après visite ne crée jamais automatiquement une demande de location ;
- une demande de location possède sa propre référence, son propre cycle de vie et ses propres décisions ;
- la demande est liée au logement concerné et peut référencer la demande de visite à l'origine de la démarche.

Une visite préalable n'est pas obligatoire pour déposer une demande de location (DEC-021). L'étudiant peut soumettre sa demande depuis un logement publié et disponible, même s'il ne l'a pas encore visité et même si aucune demande de visite n'existe. Lorsqu'une visite a eu lieu, elle peut être associée à la demande comme contexte facultatif.

Ce document ne définit pas encore le contrat de location, l'encaissement du loyer, la gestion de la caution ou les mouvements financiers. Ces éléments feront l'objet de règles et de processus dédiés, en cohérence avec les décisions déjà prises.

## 2. Principes métier applicables

### 2.1 Démarche explicite et autonome — DEC-018

L'étudiant doit déclencher explicitement la demande de location. Le système ne transforme pas une demande de visite et ne crée pas automatiquement une demande de location à partir d'un avis positif.

La demande de location dispose de son propre identifiant et de son propre suivi. Elle peut conserver une référence vers le logement concerné et, lorsqu'elle existe, vers la demande de visite d'origine.

### 2.2 Accès au dépôt avec un compte étudiant authentifié — DEC-020

La soumission d'une demande de location exige que l'étudiant dispose d'un compte étudiant et soit authentifié sur la plateforme au moment du dépôt. Une personne non connectée ne peut pas soumettre cette demande. Le système doit rattacher la demande au compte étudiant connecté et conserver la traçabilité de son auteur.

Cette exigence est propre à la demande de location et ne change pas la possibilité de soumettre une demande de visite sans compte (DEC-004). L'absence d'obligation de visite préalable est fixée par DEC-021.

### 2.3 Absence d'obligation de visite préalable — DEC-021

Une visite préalable du logement n'est pas une condition de dépôt. Un étudiant qui dispose d'un compte et est authentifié peut demander à louer un logement sans l'avoir visité et sans qu'une demande de visite existe. En revanche, le logement doit être publié dans le catalogue ZEYNA et déclaré disponible au moment de la soumission. Cette disponibilité est de nouveau contrôlée par ZEYNA lors de la vérification initiale. Si une visite ou une demande de visite existe, elle peut être liée à la demande de location comme contexte facultatif.

### 2.4 Médiation obligatoire par ZEYNA — DEC-002

Tous les échanges opérationnels entre l'étudiant et le bailleur passent par ZEYNA, dans les deux sens :

- Étudiant → ZEYNA → Bailleur ;
- Bailleur → ZEYNA → Étudiant.

La décision de confier au bailleur l'examen de la candidature ne crée donc pas de canal direct entre les parties. Les modalités opérationnelles de cette médiation restent à préciser.

### 2.5 Distinction entre accord et location effective

Une réponse favorable à la demande ne signifie pas à elle seule que le contrat est conclu, signé ou que les paiements ont été réalisés. Les conditions de passage de la demande acceptée à la préparation du contrat et à la location effective devront être décrites dans les spécifications correspondantes.

### 2.6 Structure du formulaire de demande — DEC-022

Le formulaire de dépôt est organisé en trois parties :

**A. Informations de l'étudiant**
- Nom et prénoms préremplis à partir du compte étudiant ; l'étudiant peut les corriger dans les informations de sa demande si nécessaire.
- Adresse e-mail préremplie à partir du compte étudiant.
- Numéro de téléphone obligatoire, à renseigner ou confirmer par l'étudiant avant l'envoi.

**B. Projet de location**
- Le logement concerné est repris automatiquement depuis l'annonce.
- Le loyer et la caution sont affichés à titre informatif et restent non modifiables dans le formulaire.
- La date d'entrée souhaitée est obligatoire.
- La durée de location envisagée est facultative.
- Un message ou une précision libre peut être ajouté de manière facultative.

**C. Récapitulatif et confirmation**
- Un récapitulatif est présenté avant la soumission.
- L'étudiant confirme l'exactitude des informations transmises.
- Le formulaire indique clairement que ZEYNA relaie au bailleur les informations nécessaires à l'examen de la demande.
- Le formulaire précise que la soumission ne constitue pas un contrat de location et ne conclut pas, à elle seule, la location.

Aucun document d'identité, carte d'étudiant, justificatif de revenus ou document relatif à un garant n'est exigé à ce stade initial. Les justificatifs éventuels, leur moment de collecte et leurs règles de vérification restent à arbitrer dans OPEN-024.

Le mécanisme technique de confirmation du numéro de téléphone, ses contrôles de format et les règles détaillées de conservation des données ne sont pas fixés par cette décision ; ils seront précisés lors de la conception détaillée.

### 2.7 Collecte progressive des justificatifs — DEC-023

Les justificatifs ne sont pas exigés au dépôt initial. Ils sont demandés progressivement, uniquement lorsqu'ils sont nécessaires à l'examen de la candidature ou à la préparation de la location.

**Après le premier examen par ZEYNA**, les pièces éventuellement demandées dépendent de la situation :
- certificat de scolarité ou carte étudiante, uniquement si le statut étudiant doit être vérifié ou constitue un critère d'accès au logement ;
- justificatif de ressources ou de prise en charge, uniquement si une vérification de capacité de paiement est nécessaire ;
- documents relatifs à un garant uniquement lorsqu'un garant est prévu ou demandé, après information et accord de la personne concernée.

**Avant la préparation du contrat**, une pièce d'identité et les autres pièces strictement nécessaires à l'identification des parties et à la formalisation de la location peuvent être demandées.

Les documents sont transmis dans un espace sécurisé. Leur accès est réservé aux membres ZEYNA habilités et les opérations d'accès et de traitement sont tracées. Le bailleur ne reçoit, par ZEYNA, que les informations ou pièces nécessaires à l'examen de la candidature ; aucun accès général au dossier documentaire n'est accordé par défaut.

Avant chaque collecte, l'étudiant est informé de la finalité, du caractère obligatoire ou facultatif, des destinataires et de la durée de conservation applicable. Les documents excessifs au regard de la finalité, tels que des relevés bancaires complets ou des documents de membres de la famille sans nécessité établie, ne sont pas demandés.

Les durées précises de conservation, les pièces acceptables et leurs critères de validité, les habilitations détaillées, les modalités de suppression et les exigences de sécurité doivent être documentés avant la mise en production. Aucune conservation indéfinie n'est prévue.

## 3. Acteurs et responsabilités — structure validée

| Acteur | Responsabilités retenues dans la structure |
|---|---|
| Étudiant | Décide de poursuivre, déclenche explicitement la demande, renseigne les informations requises, suit le dossier et fournit les compléments demandés. |
| Équipe ZEYNA | Reçoit la demande, réalise les vérifications prévues, transmet les éléments au bailleur, relaie les réponses et assure le suivi du dossier. |
| Bailleur | Examine la demande qui lui est transmise par ZEYNA et communique sa réponse à ZEYNA. |
| Plateforme | Crée une référence, enregistre les informations, conserve l'historique du traitement et envoie les notifications prévues. |

La répartition précise des pouvoirs de décision entre ZEYNA et le bailleur n'est pas encore arrêtée. La vérification de conformité par ZEYNA et la décision du bailleur devront être articulées sans ambiguïté.

## 4. Grandes étapes du processus — structure validée

### Étape 1 — Manifestation de l'intérêt

L'étudiant se connecte à son compte étudiant puis choisit explicitement l'action permettant d'initier une demande de location depuis un logement publié et disponible. Il peut le faire même s'il n'a pas encore visité le logement. Lorsqu'une visite ou une demande de visite existe, il peut l'associer à sa démarche comme contexte facultatif.

La demande doit être soumise depuis une session authentifiée conformément à DEC-020. Aucune visite préalable n'est exigée conformément à DEC-021.

### Étape 2 — Soumission de la demande

L'étudiant connecté renseigne le formulaire et transmet les informations demandées. Au moment de la soumission, la plateforme vérifie l'authentification ainsi que le statut publié et disponible du logement. Elle rattache ensuite la demande au compte étudiant connecté, crée une référence unique et confirme la réception. Une demande de visite antérieure n'est pas requise.

L'obligation d'un compte étudiant connecté est décidée par DEC-020. L'absence d'obligation de visite préalable et la condition de disponibilité du logement sont décidées par DEC-021. La structure du formulaire est définie par DEC-022. Les principes de collecte des justificatifs sont définis par DEC-023 : aucun document n'est exigé au dépôt initial et toute pièce complémentaire est demandée progressivement, selon les besoins du dossier.

### Étape 3 — Vérification initiale par ZEYNA

L'équipe ZEYNA examine la complétude du dossier, la cohérence des informations et les conditions nécessaires à la poursuite du traitement. La disponibilité du logement doit également être prise en compte.

La liste des contrôles, leurs critères et leurs effets sur le dossier restent à définir.

### Étape 4 — Transmission au bailleur

Lorsque les vérifications nécessaires le permettent, ZEYNA transmet au bailleur les éléments utiles à l'examen de la demande. La transmission est enregistrée et demeure médiatisée par ZEYNA.

Les informations communicables, les canaux employés et les traces à conserver restent à spécifier.

### Étape 5 — Examen par le bailleur

Le bailleur examine la demande et transmet sa réponse à ZEYNA. Les issues envisagées à ce stade sont :

- accord ;
- refus ;
- demande de complément ou de précision.

La portée de la décision du bailleur, les contrôles ou validations complémentaires de ZEYNA et les motifs communicables restent à arbitrer (OPEN-025).

### Étape 6 — Communication de la décision

ZEYNA communique la réponse à l'étudiant et lui indique la suite à donner. Si le dossier doit être complété, l'étudiant fournit les éléments demandés à ZEYNA, qui les relaie au bailleur lorsque nécessaire.

Les statuts, transitions, motifs, retraits et règles de clôture restent à définir (OPEN-027). Les délais, relances et notifications restent à définir (OPEN-028).

### Étape 7 — Préparation de la location

En cas d'issue favorable, le dossier peut passer vers une étape distincte de préparation de la location : vérification des conditions finales, préparation du contrat et formalisation de l'accord entre les parties.

L'accord de principe ne doit pas être confondu avec la signature du contrat, l'entrée dans les lieux ou l'exécution des paiements. Les conditions de passage entre ces étapes devront être définies dans la spécification contractuelle et les processus financiers (OPEN-029, OPEN-005, OPEN-006 et OPEN-014).

## 5. Issues à prendre en compte — propositions non encore validées comme statuts

Le traitement doit au minimum pouvoir distinguer les situations métier suivantes :

- demande acceptée ou favorable à la poursuite ;
- demande refusée ;
- dossier à compléter ;
- demande retirée par l'étudiant ;
- logement devenu indisponible ;
- demande clôturée après traitement.

Cette liste décrit des issues à étudier. Elle ne fixe pas encore les codes de statut, les transitions autorisées, les motifs, ni le caractère définitif de chaque issue. Ces éléments restent à arbitrer (OPEN-027).

## 6. Limites avec les processus voisins

| Processus voisin | Limite à respecter |
|---|---|
| Demande de visite | Objet et identifiant distincts ; aucun passage automatique d'une visite positive à une demande de location (DEC-018). |
| Publication et disponibilité du logement | La demande de location ne peut pas rendre disponible un logement qui ne l'est plus ; les contrôles de catalogue et de disponibilité doivent être cohérents avec l'annonce publiée. |
| Contrat de location | L'acceptation de la demande ne vaut pas automatiquement contrat signé. Le parcours contractuel devra être spécifié séparément. |
| Loyer et marge ZEYNA | Le circuit du loyer dépend de l'application d'une marge, selon DEC-003. Les modalités opérationnelles et juridiques restent à préciser dans OPEN-005 et OPEN-014. |
| Caution | La caution passe toujours par ZEYNA selon DEC-003 ; sa remise, sa détention, sa restitution et ses éventuelles retenues restent à détailler dans OPEN-006. |
| Communication | Tous les échanges étudiant–bailleur demeurent médiatisés par ZEYNA conformément à DEC-002. |

## 7. Arbitrages nécessaires avant validation complète

Les points suivants restent ouverts dans le registre transversal :

| Référence | Sujet restant à préciser |
|---|---|
| OPEN-023 | La structure du formulaire est définie par DEC-022 ; les précisions techniques restantes sont suivies dans le registre transversal. |
| OPEN-024 | Le principe de collecte progressive et les catégories conditionnelles de justificatifs sont définis par DEC-023 ; les pièces acceptables, critères de validité, habilitations et durées de conservation restent à préciser. |
| OPEN-025 | Qui prend la décision finale d'acceptation : le bailleur, ZEYNA ou une combinaison de décision du bailleur et de contrôles ZEYNA ? |
| OPEN-026 | Une demande peut-elle être déposée pour plusieurs logements ou auprès de plusieurs bailleurs simultanément ? Quelles limites s'appliquent au même logement ? |
| OPEN-027 | Quels statuts, transitions, motifs de refus, règles de complément, de retrait, de clôture et de réexamen sont autorisés ? |
| OPEN-028 | Quels délais de traitement, relances et notifications faut-il appliquer à chaque étape ? |
| OPEN-029 | Quelles vérifications et validations marquent la fin de la demande et le début de la préparation, de la validation et de la signature du contrat ? |

Les règles relatives aux paiements et à la caution restent également liées à OPEN-005, OPEN-006 et OPEN-014. Les règles de conservation des données et des justificatifs devront être articulées avec les exigences transversales de protection des données.

## 8. Critères de validation complète

La spécification pourra être proposée à validation complète lorsque :

- les conditions d'éligibilité et de dépôt seront définies ;
- la structure du formulaire et les informations demandées au dépôt seront définies ; les justificatifs éventuels et leur moment de collecte seront arbitrés ;
- les responsabilités de ZEYNA et du bailleur dans l'examen et la décision seront explicites ;
- les issues, statuts et transitions seront normalisés ;
- les délais, notifications, compléments et possibilités de retrait seront décidés ;
- le passage de la demande acceptée au contrat sera décrit sans ambiguïté ;
- les liens avec le processus de visite et les processus financiers seront cohérents ;
- les points ouverts seront arbitrés ou explicitement reportés.

## 9. Documents liés

- [Journal des décisions](../01-cadrage/decision-log.md) — notamment DEC-002, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022 et DEC-023.
- [Points à arbitrer](./points-a-arbitrer.md) — sujets OPEN-023 à OPEN-029 et points financiers transversaux.
- [Processus de demande et d'organisation d'une visite](./processus-demande-visite.md).
- [Processus de dépôt, vérification et publication d'une annonce](./processus-publication-annonce.md).

## 10. Suite proposée

Après stabilisation des règles de demande de location, décrire le processus de préparation et de conclusion du contrat, puis les processus financiers associés. Le MCD ne devra être validé qu'après stabilisation des processus qui déterminent les entités, leurs relations, leurs identifiants et leurs cycles de vie.
