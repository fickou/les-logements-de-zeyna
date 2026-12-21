# Processus métier — Demande de location

**Référence :** SPEC-LOC-001  
**Version :** 1.12  
**Statut :** Brouillon de spécification — structure générale, responsabilités, formulaire, justificatifs, pouvoir de décision, demandes simultanées, cycle de vie, délais, relances, notifications, passage vers le processus contractuel, réservation temporaire, reconfirmation des compositions de colocation, arbitrage ZEYNA, critères, habilitation, notification et réexamen interne (DEC-041 à DEC-048) définis ; calendrier ouvrable détaillé, effet des échecs techniques, motifs normalisés et modalités contractuelles opérationnelles à préciser
**Date :** 21 décembre 2026  
**Décisions applicables :** DEC-002, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045, DEC-046, DEC-047 et DEC-048

> Cette version formalise la structure générale du processus, le formulaire de dépôt, les principes de collecte progressive des justificatifs, la répartition du contrôle initial et du pouvoir de décision, les règles de demandes simultanées, le cycle de vie général, les règles métier de délais, relances et notifications, le passage vers le processus contractuel et les règles de réservation temporaire. Les motifs normalisés, les critères détaillés de non-recevabilité et les modalités opérationnelles du processus contractuel restent à préciser. Le réexamen des arbitrages de colocation est encadré par DEC-048.

---

## 1. Objectif et périmètre

Décrire le processus par lequel un étudiant manifeste explicitement son intention de louer un logement, soumet une demande à ZEYNA, puis suit son traitement jusqu'à une décision et, le cas échéant, à la préparation de la location.

La demande de location est distincte de la demande de visite :

- une demande de visite sert à organiser et suivre une visite du logement ;
- une demande de location constitue une démarche distincte, initiée explicitement par l'étudiant ;
- une visite effectuée ou un retour positif après visite ne crée jamais automatiquement une demande de location ;
- une demande de location possède sa propre référence, son propre cycle de vie et ses propres décisions ;
- la demande est liée au logement concerné et peut référencer la demande de visite à l'origine de la démarche.

Une visite préalable n'est pas obligatoire pour déposer une demande de location (DEC-021). L'étudiant peut soumettre sa demande depuis un logement publié et disponible, même s'il ne l'a pas encore visité et même si aucune demande de visite n'existe. Lorsqu'une visite a eu lieu, elle peut être associée à la demande comme contexte facultatif. Un étudiant peut candidater simultanément à plusieurs logements différents, mais ne peut avoir qu'une seule demande active pour un même logement (DEC-025). Plusieurs étudiants peuvent candidater au même logement tant qu'il reste disponible ; aucune demande ne le réserve ni ne confère de priorité liée à l'ordre de dépôt.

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

### 2.8 Demandes simultanées, doublons et concurrence — DEC-025

**Plusieurs logements pour un même étudiant**
- Un étudiant peut déposer plusieurs demandes actives simultanément si chacune concerne un logement différent.
- Aucun plafond arbitraire du nombre de demandes actives sur des logements différents n'est fixé à ce stade.
- Chaque demande possède sa propre référence, son dossier, son suivi et sa décision.

**Plusieurs étudiants pour un même logement**
- Plusieurs étudiants peuvent déposer une demande pour le même logement tant que celui-ci est publié et disponible.
- Chaque candidature est examinée individuellement par ZEYNA puis transmise au bailleur selon DEC-024.
- Le dépôt d'une candidature ne réserve pas le logement et ne bloque pas les autres candidatures.

**Prévention des doublons**
- Un étudiant ne peut avoir qu'une seule demande active pour un même logement.
- Si une demande pour ce couple étudiant–logement est déjà en cours, la plateforme empêche la création d'un doublon et renvoie l'étudiant vers son dossier existant.
- Une nouvelle demande pour ce même logement devient possible lorsque la précédente est clôturée, retirée ou refusée.
- Une candidature acceptée qui est encore en cours de préparation de la location reste une demande en cours ; elle ne permet pas de déposer une seconde demande pour le même logement.

**Colocation et regroupement des demandes — DEC-039 et DEC-040**
- Chaque étudiant dépose individuellement sa demande depuis son compte authentifié. Une demande porte sur un seul étudiant et un seul logement, et conserve sa propre référence, ses informations, ses justificatifs, ses contrôles, ses décisions et son historique.
- Les étudiants qui souhaitent louer ensemble le même logement ne remplissent pas un formulaire commun : ils déposent des demandes individuelles distinctes pour ce logement.
- ZEYNA examine chaque demande individuellement et la transmet au bailleur selon DEC-024. Le bailleur prend une décision pour chaque candidature ; un regroupement ne fusionne pas ces décisions.
- Après réception des demandes, ZEYNA crée un GroupeCandidatureColocation lorsqu'au moins deux demandes concernent le même logement et que chaque étudiant a confirmé explicitement son souhait de participer au projet commun.
- Le groupe conserve les liens vers chaque demande individuelle. Il ne remplace pas les dossiers individuels, ne vaut pas acceptation automatique, ne donne aucune priorité et ne réserve pas le logement.
- Lorsque les candidatures du groupe retenues pour le projet sont acceptées et que chaque étudiant concerné confirme les conditions finales, ZEYNA peut transférer un dossier contractuel commun issu du groupe.
- Si un étudiant est refusé par le bailleur ou retire sa demande, ZEYNA clôt sa participation active au groupe sans effacer sa demande ni son historique. ZEYNA présente alors la nouvelle composition au bailleur et à chacun des étudiants restants pour confirmation explicite (DEC-041).
- Si tous confirment et qu'au moins deux étudiants restent, le groupe continue avec cette nouvelle composition ; les refus/retraits demeurent visibles dans l'historique et les décisions favorables individuelles des membres restants restent nécessaires.
- Si un seul étudiant reste, le groupe est dissous comme colocation ; sa demande peut être traitée individuellement après confirmation de l'étudiant et du bailleur. Si aucun étudiant ne reste, le groupe est clôturé.
- Le changement de composition ne vaut ni réservation du logement ni accord implicite d'un étudiant.
- Chaque étudiant restant et le bailleur reçoivent individuellement la nouvelle composition et disposent de 48 heures à compter de l'horodatage de leur notification pour la confirmer explicitement (DEC-042).
- Après les premières 48 heures sans réponse, ZEYNA relance le destinataire concerné et lui accorde une seconde période de 48 heures à compter de l'envoi de cette relance (DEC-043).
- Le transfert contractuel reste bloqué pendant ces deux périodes et tant que toutes les confirmations explicites requises n'ont pas été reçues.
- Si la seconde période expire sans réponse, le transfert demeure bloqué et ZEYNA devient responsable de l'arbitrage sur la suite opérationnelle du groupe, après consultation du bailleur et des étudiants concernés (DEC-044).
- ZEYNA consigne les tentatives de contact, les observations et réponses recueillies, puis rend une décision explicite, datée et motivée.
- Le silence ne vaut ni accord ni refus. L'arbitrage ne modifie pas automatiquement les statuts des demandes individuelles, ne vaut pas consentement et ne permet pas de transférer le dossier sans les confirmations explicites requises de la composition finale.
- DEC-046 fixe les critères de choix : maintien si le logement est disponible et la situation encore clarifiable ; nouvelle composition si au moins deux étudiants expriment explicitement leur volonté de poursuivre et que tout retrait/refus est explicite ; clôture si des éléments objectifs rendent le projet collectif non viable. Le silence ne vaut jamais retrait ou refus. Le gestionnaire instruit le dossier, consulte les parties et prépare une recommandation ; le responsable habilité des opérations locatives rend et valide l'arbitrage final. L'habilitation est inscrite dans la matrice RBAC.

### Notifications des décisions d'arbitrage de colocation — DEC-047

Après validation par le responsable habilité, ZEYNA notifie le bailleur et les étudiants concernés dans un délai maximal de 24 heures ouvrables. La notification dans l'espace personnel ZEYNA est le canal principal ; un e-mail est adressé à l'adresse enregistrée et un SMS peut être utilisé en complément ou comme canal de secours.

- **Maintien temporaire en attente (MaintienEnAttente) :** la notification indique le motif, le responsable du suivi et la date de réexamen, fixée au plus tard à cinq jours ouvrables après la décision. Cette date ne déclenche aucune clôture ou reconduction automatique et le transfert contractuel reste bloqué.
- **Nouvelle composition proposée (NouvelleCompositionProposée) :** la composition est transmise au bailleur et à chacun des étudiants concernés dans le délai maximal de 24 heures ouvrables. Chaque destinataire dispose individuellement des délais de DEC-042 et DEC-043 : 48 heures à compter de sa notification, puis une relance et une seconde période de 48 heures à compter de l'envoi de cette relance. La proposition ne devient effective qu'après les confirmations explicites requises.
- **Clôture du projet collectif (ClôtureGroupe) :** les étudiants et le bailleur concernés sont informés dans le même délai, avec le motif et la précision que la clôture du groupe ne refuse ni ne clôt automatiquement les demandes individuelles.

Pour chaque destinataire et canal utilisé, ZEYNA trace le contenu, le canal, l'horodatage d'envoi et le résultat de transmission ; la lecture est enregistrée lorsqu'elle est disponible. Un échec de transmission est signalé au gestionnaire du dossier afin qu'il relance par un canal disponible. Le silence ne vaut jamais consentement ou refus et le transfert demeure bloqué jusqu'aux confirmations explicites de la composition finale. Les conséquences d'un échec technique sur le décompte des délais et le calendrier de référence des heures ouvrables restent à préciser dans OPEN-032.

### Contestation et réexamen d'une décision d'arbitrage — DEC-048

Le bailleur concerné, chacun des étudiants concernés et tout participant directement affecté par la composition proposée ou la clôture du groupe peuvent demander à ZEYNA le réexamen de l'arbitrage. La demande est déposée dans les trois jours ouvrables suivant la notification individuelle ; elle identifie la décision contestée et expose ses motifs. Un désaccord simple peut être présenté dès lors qu'il est expliqué. Les motifs peuvent notamment concerner une erreur factuelle, une réponse ou une pièce pertinente non prise en compte, une irrégularité de consultation ou de procédure, une mauvaise application des critères de DEC-045/046 ou un élément nouveau susceptible de modifier l'issue.

ZEYNA accuse réception dans un délai maximal d'un jour ouvrable. Le gestionnaire du dossier recueille les éléments et trace l'instruction. Un responsable ZEYNA habilité rend une décision motivée dans les trois jours ouvrables suivant la réception ; il est distinct du décideur initial lorsque cela est possible.

Pendant le réexamen, l'exécution de l'issue contestée est suspendue dans la mesure nécessaire pour préserver l'utilité du réexamen. Aucun transfert contractuel n'intervient tant que le réexamen susceptible de l'affecter n'est pas terminé et que les confirmations explicites requises ne sont pas réunies. La contestation ne suspend ni ne clôt automatiquement les demandes individuelles et ne vaut ni accord, ni refus, ni retrait, ni confirmation.

Le réexamen aboutit à l'une des issues suivantes : **DecisionConfirmée** (arbitrage initial maintenu), **DecisionModifiée** (nouvelle issue formellement décidée) ou **DecisionAnnulée** (arbitrage annulé et dossier renvoyé à l'étape opérationnelle appropriée, sans conséquence automatique sur les demandes individuelles). La nouvelle décision est notifiée conformément à DEC-047. La décision initiale, la demande, ses motifs, les pièces/observations, l'accusé de réception, le responsable, la nouvelle décision et les notifications sont conservés dans l'historique. Les éventuelles voies de recours prévues par la loi restent préservées.

**Absence de priorité automatique et contrôle de disponibilité**
- L'ordre de dépôt ne crée aucune priorité automatique entre les candidats.
- La disponibilité du logement est contrôlée lors du dépôt, lors de la vérification initiale par ZEYNA et avant le passage à la préparation de la location.
- Si le logement devient indisponible, le traitement des demandes déjà déposées relève des règles de cycle de vie à préciser dans OPEN-027.
- La demande, à elle seule, ne réserve pas le logement et ne confère aucun droit à sa location.

## 3. Acteurs, responsabilités et pouvoir de décision — DEC-024

| Acteur | Responsabilités |
|---|---|
| Étudiant | Déclenche explicitement la demande, fournit les informations requises, suit le dossier et transmet les compléments demandés à ZEYNA. |
| Équipe ZEYNA | Réalise le contrôle initial de complétude, de cohérence apparente, de conformité aux règles de la plateforme et de disponibilité du logement ; décide si le dossier peut être transmis ; demande les compléments nécessaires ; relaie la candidature et la réponse du bailleur ; communique la décision à l'étudiant et assure le suivi. |
| Gestionnaire du dossier de colocation | Instruit l'arbitrage : recueille les faits, consulte le bailleur et les étudiants concernés, trace les réponses et observations, puis prépare une recommandation motivée. Il ne valide pas seul la décision finale au titre de cette fonction. |
| Responsable habilité des opérations locatives | Examine le dossier instruit et rend/valide la décision finale d'arbitrage au nom de ZEYNA. Cette habilitation doit être attribuée explicitement dans la matrice RBAC. |
| Bailleur | Examine la candidature transmise par ZEYNA selon les critères de location applicables et prend la décision finale d'acceptation ou de refus ; transmet sa réponse et, le cas échéant, son motif à ZEYNA. Toute demande de complément passe par ZEYNA. |
| Plateforme | Crée une référence, enregistre les informations, conserve l'historique et la traçabilité des contrôles et décisions, et envoie les notifications prévues. |

**Séparation des décisions :** ZEYNA décide de la recevabilité du dossier pour la poursuite du traitement et peut demander des compléments ou refuser sa transmission dans les cas prévus par DEC-024. Le bailleur reste seul décisionnaire de l'acceptation ou du refus de la candidature à son logement. Les décisions de ZEYNA et du bailleur sont motivées lorsque nécessaire et enregistrées avec leur auteur et leur date. Les motifs appliqués doivent respecter les règles légales et le principe de non-discrimination. L'accord du bailleur ne vaut pas contrat de location.

## 4. Grandes étapes du processus — structure validée

### Étape 1 — Manifestation de l'intérêt

L'étudiant se connecte à son compte étudiant puis choisit explicitement l'action permettant d'initier une demande de location depuis un logement publié et disponible. Il peut le faire même s'il n'a pas encore visité le logement. Il peut déposer simultanément des demandes pour des logements différents, sans plafond arbitraire fixé à ce stade. Pour un logement donné, il ne peut toutefois avoir qu'une seule demande active. Lorsqu'une visite ou une demande de visite existe, il peut l'associer à sa démarche comme contexte facultatif.

La demande doit être soumise depuis une session authentifiée conformément à DEC-020. Aucune visite préalable n'est exigée conformément à DEC-021.

### Étape 2 — Soumission de la demande

L'étudiant connecté renseigne le formulaire et transmet les informations demandées. Au moment de la soumission, la plateforme vérifie l'authentification, le statut publié et disponible du logement, ainsi que l'absence d'une autre demande active du même étudiant pour ce logement. En cas de doublon, elle n'en crée pas une nouvelle et oriente l'étudiant vers le dossier existant. Si les contrôles sont satisfaits, elle rattache la demande au compte étudiant connecté, crée une référence unique et confirme la réception. Une demande de visite antérieure n'est pas requise. Plusieurs étudiants peuvent déposer leur propre demande pour ce logement tant qu'il reste disponible ; le dépôt ne réserve pas le logement et n'accorde aucune priorité automatique selon l'ordre d'arrivée (DEC-025).

L'obligation d'un compte étudiant connecté est décidée par DEC-020. L'absence d'obligation de visite préalable et la condition de disponibilité du logement sont décidées par DEC-021. La structure du formulaire est définie par DEC-022. Les principes de collecte des justificatifs sont définis par DEC-023 : aucun document n'est exigé au dépôt initial et toute pièce complémentaire est demandée progressivement, selon les besoins du dossier.

### Étape 3 — Vérification initiale et recevabilité par ZEYNA

L'équipe ZEYNA contrôle la complétude du dossier, la cohérence apparente des informations et justificatifs requis à l'étape concernée, le respect des règles de la plateforme et la disponibilité du logement.

ZEYNA peut demander des compléments. Elle peut suspendre ou refuser la transmission lorsque le dossier est incomplet, présente des éléments frauduleux ou ne respecte pas les règles de la plateforme. Toute décision de non-transmission ou de refus de traitement est motivée et enregistrée. Ce contrôle détermine si le dossier peut poursuivre le processus ; il ne remplace pas l'évaluation de la candidature par le bailleur (DEC-024).

### Étape 4 — Transmission au bailleur

Lorsque les vérifications nécessaires le permettent, ZEYNA transmet au bailleur les éléments utiles à l'examen de la demande. La transmission est enregistrée et demeure médiatisée par ZEYNA.

Les informations communicables, les canaux employés et les traces à conserver restent à spécifier.

### Étape 5 — Examen et décision du bailleur

Après transmission par ZEYNA, le bailleur examine la candidature selon les critères de location applicables et prend la décision finale d'accepter ou de refuser la candidature à son logement. Il peut également demander des informations complémentaires.

Le bailleur adresse sa réponse et, le cas échéant, son motif à ZEYNA. Toute demande de complément est transmise à l'étudiant par ZEYNA ; aucun échange direct entre le bailleur et l'étudiant n'est autorisé dans le cadre du service. La décision du bailleur doit respecter les règles applicables et le principe de non-discrimination (DEC-024).

### Étape 6 — Communication et suivi par ZEYNA

ZEYNA communique à l'étudiant la décision prise par le bailleur et lui indique la suite à donner. Elle communique également toute décision de non-transmission ou de refus de traitement prise par ZEYNA, avec son motif. Si un complément est nécessaire, l'étudiant le transmet à ZEYNA, qui le relaie au bailleur lorsque cela est utile.

Les statuts, transitions de principe, règles de retrait, de clôture et de réexamen sont définis par DEC-026. Les délais cibles, relances, suspensions de décompte, événements et destinataires des notifications sont fixés par DEC-027 ; les précisions techniques restantes sont suivies dans OPEN-028. Les motifs normalisés et les critères détaillés du réexamen restent à préciser dans OPEN-027.

### Étape 7 — Préparation de la location et transfert au processus contractuel — DEC-028

Après acceptation d'une candidature par le bailleur, ZEYNA communique la décision à l'étudiant concerné. L'acceptation ne vaut ni réservation automatique ni contrat de location. En colocation, chaque candidature conserve sa décision individuelle.

Le passage vers la préparation contractuelle suit les règles suivantes :

1. **Confirmation individuelle.** Chaque étudiant dont la candidature a été acceptée confirme explicitement à ZEYNA s'il souhaite poursuivre. Pour une colocation, chaque participant confirme aussi son souhait de figurer dans le même groupe et le même contrat que les autres étudiants concernés. Aucun étudiant ne peut être ajouté au groupe sans sa confirmation.
2. **Vérifications et préparation par ZEYNA.** ZEYNA vérifie une nouvelle fois que le logement est disponible, contrôle les informations et justificatifs nécessaires pour chacun des futurs locataires selon DEC-023, puis clarifie les conditions finales : loyer, caution, charges éventuelles, durée et date d'entrée.
3. **Accord sur la composition et les conditions finales.** Le bailleur et chacun des étudiants retenus confirment la composition du groupe de colocation et les conditions finales avant le transfert vers le processus contractuel. Le bailleur doit avoir accepté individuellement les candidatures concernées conformément à DEC-024. Si la composition a été modifiée, les confirmations sont recueillies selon le premier délai de 48 heures, la relance, la seconde période de 48 heures et le blocage prévus par DEC-042 et DEC-043. Si la seconde période expire sans réponse, ZEYNA arbitre la suite opérationnelle après consultation des parties conformément à DEC-044 ; le transfert reste interdit tant que les confirmations explicites requises ne sont pas réunies.
4. **Clôture et transfert.** Pour une location individuelle, la demande de l'étudiant passe au statut **Clôturée — location préparée** lorsque les conditions de DEC-028 sont réunies. Pour une colocation, chacune des demandes individuelles retenues est clôturée individuellement lorsque les conditions communes sont confirmées ; ZEYNA crée un seul dossier contractuel relié au GroupeCandidatureColocation et à toutes les demandes concernées. La clôture des demandes ne signifie pas que le contrat est déjà établi ou signé.
5. **Processus contractuel distinct.** Après le transfert, la préparation du projet, son examen, la signature par le bailleur et par chacun des locataires, puis la remise et l'archivage sont régis par le processus autonome `SPEC-CON-001` conformément à DEC-030 et DEC-039. Ces opérations ne font pas partie du cycle de vie individuel des demandes `SPEC-LOC-001`.

**Réservation temporaire — DEC-029**
- L'acceptation du bailleur ne bloque jamais automatiquement le logement. Une réservation temporaire ne commence qu'après confirmation explicite de l'étudiant et du bailleur, enregistrée par ZEYNA.
- La réservation initiale dure **trois jours ouvrables** à compter de la dernière des deux confirmations enregistrées par ZEYNA.
- Une seule prolongation de **deux jours ouvrables** est autorisée, à condition que les deux parties l'acceptent explicitement avant l'échéance initiale.
- Pendant la réservation, le logement est signalé comme « Réservé temporairement » et les nouvelles candidatures sont suspendues. Les candidatures déjà déposées sont conservées et mises en attente, sans suppression ni refus automatique.
- À l'expiration, sans contrat signé ni prolongation convenue, la réservation prend automatiquement fin. Le logement ne redevient disponible pour de nouvelles candidatures et les dossiers en attente ne reprennent leur traitement qu'après confirmation du bailleur que le logement est toujours disponible.
- L'étudiant ou le bailleur peut demander l'annulation avant l'échéance par l'intermédiaire de ZEYNA. L'événement est tracé et les personnes concernées sont informées.
- Aucun frais ni acompte de réservation n'est exigé dans le mécanisme initial. La réservation ne déclenche pas automatiquement le paiement du loyer ou de la caution ; le circuit financier demeure celui de DEC-003.
- La réservation est gérée séparément du cycle de vie de la demande et ne crée pas un nouveau statut parmi les dix statuts de DEC-026.
- Les confirmations, dates et heures, échéances, prolongations, annulations, expiration, confirmation de disponibilité et notifications sont historisées.
- La matérialisation juridique de l'accord et le calcul technique exact des échéances restent à préciser avant implémentation.

**Articulation financière**
Les paiements sont traités dans les processus financiers distincts et respectent DEC-003 : la caution passe toujours par ZEYNA ; le loyer passe par ZEYNA si une marge est appliquée et directement au bailleur en l'absence de marge. La présente spécification ne fixe pas les échéances ou modalités détaillées de paiement.

## 5. Cycle de vie de la demande — DEC-026

### 5.1 Statuts

Chaque demande de location utilise les dix statuts métier suivants :

| Statut | Signification | Responsable principal |
|---|---|---|
| **Soumise** | La demande est enregistrée et possède une référence unique. | Plateforme |
| **En vérification ZEYNA** | ZEYNA contrôle le dossier et la disponibilité du logement. | ZEYNA |
| **En attente de complément** | L'étudiant doit fournir des informations ou justificatifs complémentaires. | Étudiant |
| **En examen par le bailleur** | ZEYNA a transmis un dossier recevable ; le bailleur doit examiner la candidature. | Bailleur |
| **Acceptée — préparation** | Le bailleur a accepté la candidature ; les opérations de préparation de la location sont en cours. | ZEYNA et bailleur |
| **Non recevable** | ZEYNA a décidé de ne pas transmettre le dossier en raison d'une non-conformité ou d'un problème de recevabilité. | ZEYNA |
| **Refusée** | Le bailleur a refusé la candidature après examen. | Bailleur |
| **Retirée** | L'étudiant a demandé le retrait de sa candidature avant la conclusion du contrat. | Étudiant |
| **Clôturée — logement indisponible** | Le logement est devenu indisponible et la demande ne peut plus aboutir. | ZEYNA |
| **Clôturée — location préparée** | Le traitement de la demande est terminé et le dossier est transféré au processus contractuel distinct. Ce statut ne signifie pas que le contrat est signé. | ZEYNA |

Les statuts **Soumise**, **En vérification ZEYNA**, **En attente de complément**, **En examen par le bailleur** et **Acceptée — préparation** sont actifs. Les statuts **Non recevable**, **Refusée**, **Retirée**, **Clôturée — logement indisponible** et **Clôturée — location préparée** sont terminaux. Une demande rouverte à la suite d'un réexamen redevient active. Cette définition complète la règle d'unicité d'une demande active par couple étudiant–logement de DEC-025.

### 5.2 Transitions autorisées

Les transitions ordinaires sont les suivantes :

```mermaid
flowchart TD
    A[Soumise] --> B[En vérification ZEYNA]
    B -->|Complément nécessaire| C[En attente de complément]
    C -->|Compléments reçus| B
    B -->|Dossier recevable| D[En examen par le bailleur]
    B -->|Non-conformité| E[Non recevable]
    D -->|Complément demandé| C
    D -->|Acceptation| F[Acceptée - préparation]
    D -->|Refus| G[Refusée]
    F -->|Préparation terminée| H[Clôturée - location préparée]
    A --> I[Retirée]
    B --> I
    C --> I
    D --> I
    F --> I
    A --> J[Clôturée - logement indisponible]
    B --> J
    C --> J
    D --> J
    F --> J
    E -. Réexamen admis .-> B
    G -. Réexamen admis .-> B
    J -. Réexamen admis .-> B
```

Les statuts terminaux ne disposent pas de transition ordinaire. Une réouverture exceptionnelle après réexamen admis déclenche un nouveau cycle de vérification ZEYNA sur le même dossier et la même référence ; la décision antérieure reste conservée dans l'historique.

### 5.3 Règles de traitement

**Demandes de complément**
- Toute demande de complément indique les informations ou pièces attendues ainsi que le motif de la demande.
- L'étudiant transmet les éléments à ZEYNA. ZEYNA les vérifie puis les relaie au bailleur lorsque cela est nécessaire.
- La demande conserve sa référence initiale ; un complément ne crée pas une nouvelle demande.

**Non-recevabilité et refus**
- La non-recevabilité relève de ZEYNA, avant ou au stade du contrôle de transmission, et doit être distinguée du refus du bailleur.
- Le refus relève du bailleur après examen de la candidature.
- Dans les deux cas, la décision et son motif lorsqu'il est applicable sont enregistrés et communiqués à l'étudiant par ZEYNA.

**Retrait par l'étudiant**
- L'étudiant peut demander le retrait de sa candidature tant que le contrat n'est pas conclu.
- Le retrait est enregistré et confirmé à l'étudiant.
- Le retrait est possible depuis les statuts Soumise, En vérification ZEYNA, En attente de complément, En examen par le bailleur et Acceptée — préparation.

**Logement devenu indisponible**
- Si le logement devient indisponible avant la conclusion du contrat et que la demande ne peut plus aboutir, ZEYNA clôture la demande avec le statut Clôturée — logement indisponible.
- L'étudiant concerné est informé de cette clôture.
- Les modalités détaillées de traitement simultané des autres demandes liées au même logement restent à préciser dans les règles opérationnelles et le calendrier de notifications.

**Fin du processus de demande**
- Le statut Clôturée — location préparée met fin au cycle de la demande dans SPEC-LOC-001 et marque le transfert vers le processus contractuel distinct.
- Ce statut ne signifie ni que le contrat est signé, ni que l'étudiant est entré dans les lieux, ni que les paiements ont été réalisés.

### 5.4 Historique et traçabilité

Chaque transition conserve au minimum :
- l'ancien statut et le nouveau statut ;
- la date et l'heure du changement ;
- l'auteur de l'action ;
- le motif, lorsqu'il est applicable ;
- les commentaires internes éventuels de ZEYNA, séparés des messages destinés à l'étudiant.

L'historique des décisions et des transitions est append-only : il ne peut pas être effacé ou réécrit à l'occasion d'une mise à jour de statut. L'accès à cet historique est réservé aux rôles habilités.

### 5.5 Réexamen d'une décision

- L'étudiant peut solliciter un réexamen lorsqu'il identifie une erreur manifeste ou dispose d'une information nouvelle.
- ZEYNA examine la demande de réexamen avant toute nouvelle transmission au bailleur.
- Si le réexamen est admis, le même dossier et la même référence peuvent être rouverts dans un nouveau cycle de vérification ZEYNA ; la décision initiale et son historique sont conservés.
- Si le réexamen n'est pas admis, le statut terminal et la décision initiale sont conservés.
- Un réexamen ne crée pas automatiquement une nouvelle demande de location.

Les critères détaillés de non-recevabilité, les motifs normalisés, les conditions et délais du réexamen, ainsi que les règles précises de clôture en présence de candidatures concurrentes restent à détailler dans OPEN-027.

### 5.6 Délais cibles de traitement — DEC-027

Tous les délais ci-dessous sont exprimés en jours ouvrables selon le calendrier de référence applicable au Sénégal. Leur définition technique exacte (jours non ouvrés, jours fériés et heures de coupure) reste à paramétrer avant l'implémentation.

| Étape | Délai cible |
|---|---:|
| Confirmation de réception après soumission | Immédiate |
| Premier contrôle par ZEYNA après soumission | 1 jour ouvrable |
| Transmission au bailleur après le contrôle initial | 1 jour ouvrable |
| Examen du dossier par le bailleur | 3 jours ouvrables |
| Transmission d'un complément par l'étudiant après demande | 5 jours ouvrables |
| Vérification par ZEYNA après réception d'un complément | 1 jour ouvrable |
| Communication d'une décision à l'étudiant par ZEYNA | Au plus 1 jour ouvrable après réception et qualification de la décision |

Ces délais constituent des objectifs de traitement. Un dépassement n'entraîne jamais automatiquement l'acceptation, le refus ou la clôture de la demande.

### 5.7 Relances et traitement des retards — DEC-027

**Étudiant — complément attendu**
- Notification immédiate lors de la demande de complément.
- Première relance après trois jours ouvrables sans réception du complément.
- Relance finale à l'échéance des cinq jours ouvrables.
- Si l'étudiant signale une difficulté avant l'échéance, ZEYNA peut accorder une prolongation de deux jours ouvrables.
- À l'expiration du délai, ZEYNA examine le dossier et décide de la suite à donner ; aucune non-recevabilité ou aucun refus n'est automatique.

**Bailleur — décision attendue**
- Notification immédiate lors de la transmission du dossier.
- Première relance après deux jours ouvrables sans réponse.
- Alerte interne ZEYNA à trois jours ouvrables sans réponse.
- Au-delà de cinq jours ouvrables sans réponse, ZEYNA intervient auprès du bailleur et informe l'étudiant du retard.
- Le silence du bailleur ne vaut ni acceptation ni refus.

Les délais de traitement de ZEYNA sont suspendus pendant l'attente d'un complément de l'étudiant ou d'une vérification externe indispensable. Les délais de réponse dus par l'étudiant ou le bailleur ne sont pas suspendus par cette règle.

### 5.8 Notifications — événements, destinataires et canaux — DEC-027

| Événement | Destinataires |
|---|---|
| Soumission de la demande | Étudiant et équipe ZEYNA |
| Transmission du dossier complet au bailleur | Étudiant, bailleur et équipe ZEYNA |
| Demande de complément | Étudiant et équipe ZEYNA ; bailleur lorsque la demande provient de lui ou affecte son examen |
| Réception d'un complément | Étudiant et équipe ZEYNA ; bailleur lorsque les éléments lui sont transmis ou utiles à son examen |
| Décision du bailleur | Étudiant, bailleur et équipe ZEYNA ; ZEYNA relaie la décision à l'étudiant |
| Retrait ou clôture | Étudiant et équipe ZEYNA ; bailleur selon son implication |
| Retard de traitement | Étudiant et équipe ZEYNA ; bailleur lorsque le retard relève de son intervention |

- La notification dans la plateforme est le canal principal de suivi.
- L'e-mail est utilisé pour les confirmations de réception, les demandes de complément et les décisions importantes.
- Le SMS ou WhatsApp peut être utilisé pour les rappels importants uniquement lorsque le canal est activé et autorisé par l'utilisateur.
- Toute notification et toute relance significative sont tracées avec leur date, leur canal, leur destinataire et le résultat d'envoi disponible.
- Tous les échanges opérationnels étudiant–bailleur restent relayés par ZEYNA ; les notifications ne créent aucun canal direct entre les parties, conformément à DEC-002.
- Un dépassement d'échéance provoque une alerte ou une intervention humaine adaptée, jamais une décision automatique.

## 6. Limites avec les processus voisins

| Processus voisin | Limite à respecter |
|---|---|
| Demande de visite | Objet et identifiant distincts ; aucun passage automatique d'une visite positive à une demande de location (DEC-018). |
| Publication et disponibilité du logement | La demande de location ne peut pas rendre disponible un logement qui ne l'est plus ; les contrôles de catalogue et de disponibilité doivent être cohérents avec l'annonce publiée. |
| Contrat de location | L'acceptation de la demande ne vaut pas contrat signé. Le transfert vers le dossier contractuel est effectué à la clôture « Clôturée — location préparée » ; la préparation, la validation, la signature et l'archivage sont décrits dans `SPEC-CON-001` (DEC-030). |
| Loyer et marge ZEYNA | Le circuit du loyer dépend de l'application d'une marge, selon DEC-003. Les modalités opérationnelles et juridiques restent à préciser dans OPEN-005 et OPEN-014. |
| Caution | La caution passe toujours par ZEYNA selon DEC-003 ; sa remise, sa détention, sa restitution et ses éventuelles retenues restent à détailler dans OPEN-006. |
| Communication | Tous les échanges étudiant–bailleur demeurent médiatisés par ZEYNA conformément à DEC-002. |

## 7. Arbitrages nécessaires avant validation complète

Les points suivants restent ouverts dans le registre transversal :

| Référence | Sujet restant à préciser |
|---|---|
| OPEN-023 | La structure du formulaire est définie par DEC-022 ; les précisions techniques restantes sont suivies dans le registre transversal. |
| OPEN-024 | Le principe de collecte progressive et les catégories conditionnelles de justificatifs sont définis par DEC-023 ; les pièces acceptables, critères de validité, habilitations et durées de conservation restent à préciser. |
| OPEN-025 | Le principe est décidé par `DEC-024` : ZEYNA contrôle la recevabilité et la conformité du dossier pour la poursuite du traitement ; le bailleur prend la décision finale d'accepter ou de refuser la candidature ; ZEYNA relaie la réponse. Les critères détaillés, motifs normalisés et habilitations restent à préciser. |
| OPEN-026 | Les règles sont définies par DEC-025 : plusieurs demandes d'un étudiant pour des logements différents, une seule demande active par étudiant et logement, candidatures concurrentes possibles pour un logement disponible, sans réservation ni priorité automatique. |
| OPEN-027 | Les statuts, transitions générales, règles de complément, de retrait, de clôture, d'historisation et le principe de réexamen sont définis par DEC-026. Les motifs normalisés, les critères détaillés de non-recevabilité et les modalités précises du réexamen restent à préciser. |
| OPEN-028 | Les délais cibles, relances, règles de suspension des décomptes, événements, destinataires et canaux de notification sont définis par DEC-027 ; les paramètres techniques du calendrier et des prestataires restent à préciser. |
| OPEN-029 | DEC-028 définit le passage de la candidature acceptée à la préparation contractuelle ; DEC-029 encadre la réservation temporaire par un accord explicite des deux parties, une durée limitée, une prolongation unique et la mise en attente des candidatures concurrentes. Restent à préciser la matérialisation juridique de la réservation, le délai de confirmation de l'étudiant et l'articulation opérationnelle avec le processus contractuel et les paiements. |
| OPEN-030 | L'organisation générale du processus contractuel est définie par DEC-030 et SPEC-CON-001 : ouverture du dossier, vérifications, confirmation des conditions, projet, examen/versionnement, signature des parties, remise et archivage. Les clauses, pièces, délais, méthode et preuve de signature, conservation et prise d'effet restent à préciser. |
| OPEN-032 | La colocation, les demandes individuelles, les deux périodes de 48 heures, la relance, les trois issues de l'arbitrage, les critères de choix et l'habilitation du décideur sont définis par DEC-039 à DEC-046. Restent à définir les délais et modalités détaillés de consultation/décision, les canaux et contenus de notification, les voies de contestation/réexamen, les pièces et contrôles de chaque signataire, les engagements et la répartition financière, ainsi que les changements de colocataires avant ou après signature. |

Les règles relatives aux paiements et à la caution restent également liées à OPEN-005, OPEN-006 et OPEN-014. Le processus général de préparation, de validation, de signature et d'archivage du contrat est défini dans `SPEC-CON-001` (DEC-030) ; ses détails juridiques et opérationnels restent suivis dans OPEN-030. La réservation temporaire est définie par DEC-029, sous réserve de sa matérialisation juridique. Les règles de conservation des données et des justificatifs devront être articulées avec les exigences transversales de protection des données. Les statuts actifs et terminaux sont définis par DEC-026. Les critères précis de réexamen et le traitement opérationnel des demandes concurrentes lorsque le logement devient indisponible restent à détailler dans OPEN-027 et OPEN-028 ; une éventuelle réservation après acceptation reste liée à OPEN-029.

## 8. Critères de validation complète

La spécification pourra être proposée à validation complète lorsque :

- les conditions d'éligibilité et de dépôt seront définies ;
- la structure du formulaire et les informations demandées au dépôt seront définies ; les justificatifs éventuels et leur moment de collecte seront arbitrés ;
- les responsabilités de ZEYNA dans le contrôle de recevabilité et du bailleur dans la décision finale seront appliquées conformément à `DEC-024` ;
- les statuts, transitions et principes d'historisation définis par DEC-026 seront implémentés ;
- les délais, relances et notifications seront appliqués conformément à DEC-027 ; les modalités techniques de calendrier et d'envoi seront précisées avant implémentation ;
- le passage de la demande acceptée au processus contractuel sera appliqué conformément à DEC-028 ; les modalités détaillées de rédaction et de signature seront spécifiées ; la réservation temporaire sera appliquée conformément à DEC-029 ;
- les liens avec le processus de visite et les processus financiers seront cohérents ;
- les points ouverts seront arbitrés ou explicitement reportés.

## 9. Documents liés

- [Journal des décisions](../01-cadrage/decision-log.md) — notamment DEC-002, DEC-018, DEC-019, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-039, DEC-040, DEC-041, DEC-042, DEC-043, DEC-044, DEC-045 et DEC-046.
- [Points à arbitrer](./points-a-arbitrer.md) — sujets OPEN-023 à OPEN-032 et points financiers transversaux.
- [Processus de demande et d'organisation d'une visite](./processus-demande-visite.md).
- [Processus de préparation et de signature du contrat](./processus-contractuel-location.md) — SPEC-CON-001, déclenché après le transfert depuis SPEC-LOC-001.
- [Processus de dépôt, vérification et publication d'une annonce](./processus-publication-annonce.md).

## 10. Suite proposée

Après stabilisation des règles de demande de location, poursuivre la spécification des détails contractuels de SPEC-CON-001 et des processus financiers associés. Le MCD ne devra être validé qu'après stabilisation des processus qui déterminent les entités, leurs relations, leurs identifiants et leurs cycles de vie.
