# Processus métier — Demande et organisation d'une visite

**Référence :** SPEC-VIS-001  
**Version :** 1.0
**Statut :** Brouillon de spécification — soumission sans compte, rattachement par code e-mail et séparation avec la demande de location validés ; autres règles à valider  
**Date :** 22 décembre 2026  
**Décisions applicables :** DEC-001, DEC-002, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-018 et DEC-054

> Ce document transforme le parcours de demande de visite observé dans Figma en un processus métier lisible. Il distingue les règles déjà validées des propositions de fonctionnement qui nécessitent encore un arbitrage. Les propositions ne deviennent pas des décisions métier tant qu'elles n'ont pas été approuvées.

---

## 1. Objectif et périmètre

Décrire le cycle de vie d'une demande de visite d'un logement, depuis sa soumission par un visiteur ou un étudiant jusqu'à la visite, son annulation ou son impossibilité, puis au recueil éventuel d'un retour de l'étudiant.

Le processus couvre :

- la réception et le suivi d'une demande par ZEYNA ;
- le contrôle de la disponibilité du logement ;
- la transmission de la demande au bailleur par ZEYNA ;
- le retour du bailleur à ZEYNA ;
- la proposition et la confirmation d'un créneau ;
- l'information de l'étudiant par ZEYNA ;
- l'annulation, l'indisponibilité et les autres issues ;
- le suivi de la visite et le retour post-visite.

Ce processus ne définit pas les règles détaillées de la demande de location, du contrat, du paiement du loyer ni de la gestion de la caution. Ces processus sont également inclus dans le MVP et sont décrits dans des spécifications séparées. Le retour post-visite et l'avis affichés dans LOC-02 sont détaillés dans [SPEC-AVIS-001](./processus-avis-post-visite.md).

## 2. Acteurs et responsabilités

| Acteur | Responsabilités dans le processus |
|---|---|
| Visiteur | Peut consulter les logements publics et soumettre une demande de visite sans créer préalablement de compte étudiant. Il reçoit une référence de suivi. |
| Étudiant | Soumet une demande, répond aux propositions de créneaux, informe ZEYNA d'un changement ou d'une annulation et peut transmettre un retour après la visite. |
| Équipe ZEYNA | Reçoit et contrôle les demandes, contacte le bailleur, relaie les informations dans les deux sens, confirme le rendez-vous, suit les retards et conserve l'historique. |
| Bailleur | Reçoit de ZEYNA les demandes concernant ses logements, indique ses disponibilités ou son impossibilité, puis confirme ou refuse un créneau auprès de ZEYNA. |
| Système | Enregistre les demandes, changements d'état, échanges, dates et notifications. Il ne remplace pas les décisions opérationnelles de ZEYNA tant que le niveau d'automatisation n'est pas arbitré. |

**Règle obligatoire — DEC-002 :** l'étudiant et le bailleur ne communiquent jamais directement dans le cadre du service. Les flux sont exclusivement :

- Étudiant → ZEYNA → Bailleur ;
- Bailleur → ZEYNA → Étudiant.

Cette règle s'applique aux demandes, réponses, disponibilités, propositions de créneaux, confirmations, annulations et informations de suivi. Les coordonnées personnelles des deux parties ne doivent pas être échangées directement par défaut.

**Précision — finance :** le circuit de communication ne dépend pas du circuit financier. Le fait qu'un loyer soit payé directement au bailleur lorsque ZEYNA n'applique pas de marge ne crée aucun droit à une communication directe. La caution continue de passer par ZEYNA.

## 3. Préconditions et données minimales

### 3.1 Préconditions proposées

Avant qu'une demande puisse être transmise au bailleur, les conditions suivantes devraient être vérifiées :

1. Le logement existe et appartient au catalogue ZEYNA.
2. Le logement est publié et n'est pas déjà déclaré indisponible ou loué.
3. La demande identifie le logement concerné.
4. ZEYNA dispose d'un moyen de recontacter le demandeur.
5. Le bailleur associé au logement dispose d'un compte ou d'un dossier exploitable par l'équipe ZEYNA.
6. Le demandeur peut être non connecté au moment de la soumission ; la création préalable d'un compte étudiant n'est pas exigée (DEC-004).
7. Si le demandeur crée ensuite un compte étudiant, il doit utiliser la même adresse e-mail que celle fournie dans la demande. La plateforme envoie un code à cette adresse ; le rattachement n'est effectué qu'après validation du code (DEC-005). Cette vérification confirme le contrôle de l'adresse e-mail, pas l'identité civile du demandeur.

Les règles de refus automatique, de doublon et de nombre maximal de demandes actives ne sont pas encore décidées.

### 3.2 Informations proposées pour une demande

| Information | Nécessité | Commentaire |
|---|---|---|
| Référence de demande | Obligatoire | Générée par la plateforme et affichée dans la confirmation. |
| Logement concerné | Obligatoire | Référence vers le logement demandé. |
| Nom du demandeur | À confirmer | Le formulaire public observé demande un nom. |
| Téléphone | Obligatoire en pratique, à confirmer | Moyen de contact opérationnel pour ZEYNA. |
| Adresse e-mail | Obligatoire | Adresse utilisée pour envoyer le code de vérification avant le rattachement ultérieur au compte étudiant (DEC-005). |
| Message / précision | Facultatif selon la maquette | Précisions utiles à l'équipe ZEYNA. |
| Créneaux souhaités | À arbitrer | La maquette montre une proposition de créneau après le retour du bailleur ; la saisie de préférences dès la demande n'est pas établie. |
| Date de création | Obligatoire | Horodatage système. |
| Compte étudiant lié | Non requis à la soumission | Si le visiteur crée ensuite un compte étudiant avec la même adresse e-mail, la demande est rattachée après validation du code envoyé à cette adresse (DEC-004 et DEC-005). |
| Vérification de l'adresse e-mail | Requise avant rattachement | Un code envoyé à l'adresse enregistrée dans la demande doit être validé. Il prouve le contrôle de cette adresse, pas l'identité civile (DEC-005). Il est valable cinq minutes et autorise au maximum cinq tentatives (DEC-006 et DEC-007). Les règles d'émission et de renvoi sont définies par DEC-008. |

## 3.3 Émission, vérification et renvoi des codes e-mail

Les règles suivantes s'appliquent au code utilisé pour rattacher une demande de visite à un compte étudiant (DEC-005 à DEC-008) :

| Règle | Valeur / comportement |
|---|---|
| Validité d'un code | Cinq minutes à compter de son émission (DEC-006). |
| Tentatives de saisie | Cinq tentatives maximum par code ; après cinq saisies incorrectes, le code est invalidé (DEC-007). |
| Délai minimal entre deux émissions | 60 secondes pour une même adresse e-mail. |
| Limite à court terme | Trois codes maximum sur une fenêtre glissante de 15 minutes pour une même adresse ; après atteinte du seuil, les émissions sont bloquées pendant 30 minutes. |
| Limite quotidienne glissante | Dix codes maximum sur une fenêtre glissante de 24 heures pour une même adresse ; les émissions reprennent lorsqu'un code antérieur sort de la fenêtre. |
| Remplacement du code | Toute nouvelle émission autorisée invalide immédiatement le code précédemment actif pour cette adresse et ce parcours. |
| Détection d'abus | Si une même IP soumet plus de cinq demandes de code en dix minutes vers plusieurs adresses e-mail différentes, un CAPTCHA est déclenché pour les demandes suivantes concernées (DEC-009). |
| Échec du CAPTCHA | Les demandes de code sont suspendues pendant quinze minutes pour la session concernée, et non pour toutes les sessions partageant l'IP (DEC-009). |
| Récidive | Après un deuxième échec du CAPTCHA dans une fenêtre glissante de 24 heures, suspension des demandes de code pendant une heure pour la session concernée. En cas de comportement suspect persistant, CAPTCHA systématique sur les demandes suivantes de cette session pendant 24 heures (DEC-010). |
| Journaux de sécurité | Conservation pendant 90 jours ; date/heure, type de tentative, résultat CAPTCHA et identifiants techniques pseudonymisés. Accès réservé aux membres ZEYNA autorisés ; aucun code en clair. Purge automatique à 90 jours sous réserve des obligations légales à vérifier (DEC-010). |
| Réseau partagé | Pas de blocage permanent et systématique d'une IP partagée, notamment sur un réseau universitaire. |
| Confidentialité | Les réponses publiques ne révèlent pas si l'adresse e-mail possède déjà un compte. |
| Journalisation | Les traces nécessaires peuvent être conservées, mais les codes ne sont jamais enregistrés en clair dans les journaux. |

Les fenêtres de 15 minutes, 24 heures et dix minutes sont glissantes et les contrôles sont appliqués côté serveur. Les compteurs et l'invalidation d'un ancien code doivent être cohérents en cas de demandes simultanées. Le CAPTCHA est déclenché à partir de la sixième demande en dix minutes depuis une même IP vers plusieurs adresses e-mail ; après le premier échec, la session concernée est suspendue quinze minutes. Après un deuxième échec dans une fenêtre glissante de 24 heures, cette suspension passe à une heure ; un comportement suspect persistant entraîne un CAPTCHA systématique sur les demandes suivantes de la session pendant 24 heures (DEC-009 et DEC-010). Les journaux sont conservés 90 jours avec purge automatique, sous réserve des obligations légales à vérifier. Les critères techniques de récidive, la procédure de changement d'adresse et les rôles autorisés à consulter les journaux restent à spécifier.

## 4. Parcours nominal proposé

Le parcours ci-dessous combine les règles validées et les propositions de fonctionnement cohérentes avec Figma. La soumission sans compte est validée par DEC-004 ; le rattachement ultérieur après validation d'un code envoyé à l'adresse e-mail de la demande est fixé par DEC-005. Les autres points non confirmés sont signalés en section 8.

### Étape 1 — Soumission de la demande

1. Le visiteur consulte une fiche logement, sans être obligé de se connecter.
2. Il déclenche l'action de demande de visite.
3. Il renseigne les informations demandées par le formulaire.
4. La plateforme vérifie les champs obligatoires et crée une demande avec une référence unique.
5. La demande est visible par l'équipe ZEYNA dans le back-office.
6. Une confirmation de réception est affichée au demandeur et contient la référence de suivi.
7. Si le visiteur crée ultérieurement un compte étudiant avec la même adresse e-mail que celle indiquée dans la demande, la plateforme envoie un code de vérification à cette adresse en respectant les limites de renvoi et de protection définies par DEC-008. Ce code est valable cinq minutes à compter de son émission (DEC-006).
8. Le visiteur saisit le code reçu. Il dispose d'au maximum cinq tentatives ; après cinq saisies incorrectes, le code est invalidé et ne peut plus être utilisé (DEC-007).
9. Après validation correcte du code, la plateforme rattache automatiquement la demande concernée à son compte étudiant ; il n'a pas à soumettre une seconde fois la même demande.
10. Si l'adresse e-mail du compte diffère de celle de la demande, si le code expire ou s'il est invalidé après cinq saisies incorrectes, aucun rattachement automatique n'est effectué.

**Résultat attendu :** la demande est enregistrée et adressée à ZEYNA, jamais directement au bailleur. Un compte étudiant n'est pas une précondition à la soumission. Le rattachement ultérieur exige la validation du code envoyé à l'adresse e-mail enregistrée sur la demande (DEC-004 et DEC-005).

### Étape 2 — Contrôle initial par ZEYNA

1. Un membre autorisé de l'équipe ZEYNA ouvre la demande.
2. Il vérifie que le logement est toujours publié et disponible.
3. Il vérifie que les informations du demandeur suffisent pour traiter la demande.
4. Il peut compléter le dossier ou contacter le demandeur si une information manque.
5. Il décide de transmettre la demande au bailleur ou de la clôturer selon un motif à définir.

**Résultat attendu :** la demande est prête à être relayée ou elle est arrêtée avec un motif traçable.

### Étape 3 — Transmission au bailleur

1. ZEYNA transmet au bailleur la demande relative à son logement.
2. Le message transmis contient les informations nécessaires à l'organisation de la visite, sans divulgation non nécessaire des coordonnées personnelles de l'étudiant.
3. La plateforme enregistre la date, le canal et l'auteur du relais.
4. La demande passe en attente de réponse du bailleur.

**Résultat attendu :** le bailleur reçoit la demande de ZEYNA et répond à ZEYNA uniquement.

### Étape 4 — Réponse du bailleur

Le bailleur retourne sa réponse à ZEYNA uniquement. Les cas à prendre en charge sont :

- **Disponibilités fournies :** le bailleur propose un ou plusieurs créneaux.
- **Autres informations nécessaires :** le bailleur demande une précision ; ZEYNA la demande à l'étudiant puis relaie sa réponse.
- **Refus de la demande :** le bailleur peut refuser sans proposer de créneau, mais il transmet obligatoirement un motif à ZEYNA.
- **Indisponibilité du logement :** le bailleur signale que le logement lui-même n'est plus disponible ; ZEYNA vérifie la mise à jour du catalogue.

**Règles validées par DEC-053 pour le refus :**
- Le motif fourni par le bailleur est conservé dans le dossier interne avec l'auteur et la date de la réponse.
- ZEYNA examine ce motif et décide de l'information utile à transmettre à l'étudiant. Elle peut le reformuler ; le motif interne n'est pas envoyé automatiquement mot pour mot.
- Les notes internes, données personnelles ou confidentielles et appréciations discriminatoires ne sont pas communiquées à l'étudiant.
- La demande n'est clôturée comme refusée qu'après décision explicite de ZEYNA. L'auteur de cette décision, le motif communiqué et la notification sont historisés.
- Le refus d'une demande ne signifie pas que le logement lui-même est indisponible.

Les réponses reçues par téléphone ou par un canal externe peuvent être consignées par un membre autorisé de ZEYNA selon le mode de médiation retenu.

### Étape 5 — Proposition de créneau à l'étudiant

1. ZEYNA vérifie les disponibilités reçues.
2. ZEYNA communique à l'étudiant un ou plusieurs créneaux proposés.
3. L'étudiant accepte un créneau, demande un autre moment ou indique qu'il ne souhaite plus visiter.
4. Sa réponse est enregistrée auprès de ZEYNA.

**Résultat attendu :** aucune réponse de l'étudiant n'est envoyée directement au bailleur.

### Étape 6 — Confirmation du créneau

1. En cas d'acceptation d'un créneau, ZEYNA transmet ce choix au bailleur.
2. Le bailleur confirme ou signale que le créneau n'est plus possible.
3. Si le créneau est confirmé, ZEYNA informe séparément l'étudiant et le bailleur.
4. Si le créneau n'est plus possible, ZEYNA reprend la proposition d'un autre créneau.

**Résultat attendu :** un rendez-vous est considéré confirmé seulement après validation par ZEYNA du retour du bailleur et communication de la confirmation aux deux parties.

### Étape 7 — Réalisation de la visite

1. La visite a lieu au créneau confirmé.
2. L'équipe ZEYNA met à jour le dossier lorsque la réalisation de la visite est établie.
3. La date effective et l'issue sont conservées dans l'historique.

**Point à arbitrer :** la maquette présente l'état « Visite effectuée », mais ne précise pas qui est autorisé à confirmer cet événement ni quelle preuve ou double confirmation est requise.

### Étape 8 — Retour après visite

1. ZEYNA invite l'étudiant à transmettre son retour.
2. L'étudiant indique s'il est intéressé ou non et peut ajouter un commentaire, conformément à la maquette.
3. Le retour est enregistré dans le dossier et reste accessible aux membres ZEYNA autorisés.
4. Toute information destinée au bailleur est relayée par ZEYNA.

**Point à arbitrer :** il faut confirmer si l'avis est obligatoire, facultatif, limité dans le temps, modifiable et visible par le bailleur. Conformément à DEC-018, ce retour reste propre au processus de visite : même positif, il ne constitue pas une demande de location et n'en crée pas une automatiquement. L'étudiant doit engager explicitement une demande de location distincte s'il souhaite poursuivre.

## 5. Scénarios alternatifs et exceptions

| Situation | Traitement proposé | État / résultat à prévoir |
|---|---|---|
| Logement déjà indisponible lors du contrôle | ZEYNA ne transmet pas la demande et informe l'étudiant. | Indisponible |
| Informations du demandeur insuffisantes | ZEYNA demande un complément à l'étudiant ; le dossier reste en attente. | À compléter (état à confirmer) |
| Code e-mail incorrect ou expiré | Le rattachement est refusé. Après cinq saisies incorrectes, le code est invalidé (DEC-007). Le demandeur doit obtenir un nouveau code selon les règles de renvoi qui restent à définir. | Demande non rattachée |
| Adresse e-mail du compte différente de celle de la demande | Aucun rattachement automatique n'est effectué. Une procédure de correction ou de vérification alternative reste à définir. | Demande non rattachée |
| Bailleur ne répond pas | ZEYNA relance le bailleur ; le délai et le nombre de relances restent à définir. | En attente du bailleur |
| Bailleur refuse la visite | Le bailleur transmet un motif à ZEYNA ; ZEYNA le contrôle, décide de la clôture et communique à l'étudiant une information validée (DEC-053). | Refusée après décision de ZEYNA (`DECLINED`, code encore à confirmer) |
| Bailleur déclare le logement indisponible | ZEYNA informe l'étudiant et vérifie la mise à jour du catalogue. | Logement indisponible |
| Étudiant demande un autre moment | ZEYNA relaie la demande au bailleur ; le processus revient à la négociation du créneau. | Autre moment demandé |
| Bailleur ne confirme plus le créneau choisi | ZEYNA en informe l'étudiant et sollicite d'autres disponibilités. | En attente d'un nouveau créneau |
| Étudiant annule | Il informe ZEYNA ; ZEYNA relaie l'annulation au bailleur et clôture ou annule le rendez-vous. | Annulée |
| Bailleur doit annuler | Il informe ZEYNA ; ZEYNA informe l'étudiant et propose, si possible, un nouveau créneau. | Annulée ou à replanifier (à arbitrer) |
| Une partie ne se présente pas | ZEYNA consigne l'incident après recueil des informations. | Issue « absence » à définir |
| Aucun retour post-visite | La demande reste sans avis ou est clôturée selon une règle à définir. | Avis absent / traitée (à arbitrer) |

Aucun délai de réponse, de relance, d'annulation ou de conservation n'est fixé dans ce document. Il faudra les valider avant de les implémenter.

## 6. Proposition de cycle de vie et normalisation des statuts

La maquette mélange des statuts de demande, des actions de traitement, des réponses et des résultats de visite. Pour éviter un état métier ambigu, la proposition ci-dessous regroupe les états principaux et sépare le retour post-visite.

| Code proposé | Libellé métier | Signification |
|---|---|---|
| `RECEIVED` | Nouvelle | Demande créée et reçue par ZEYNA. |
| `UNDER_REVIEW` | En vérification | Contrôle initial effectué par l'équipe ZEYNA. |
| `AWAITING_LANDLORD` | En attente du bailleur | Demande transmise ; réponse du bailleur attendue. |
| `AWAITING_STUDENT` | En attente de l'étudiant | Une proposition ou une question a été envoyée à l'étudiant. |
| `SLOT_NEGOTIATION` | Créneau à convenir | Les parties transmettent leurs disponibilités par l'intermédiaire de ZEYNA. |
| `SCHEDULED` | Confirmée / planifiée | Créneau confirmé et communiqué par ZEYNA aux deux parties. |
| `COMPLETED` | Visite effectuée | Réalisation de la visite enregistrée selon une preuve / règle à définir. |
| `CANCELLED` | Annulée | La demande ou le rendez-vous a été annulé. |
| `PROPERTY_UNAVAILABLE` | Logement indisponible | La visite ne peut pas avoir lieu car le logement n'est plus disponible. |
| `DECLINED` | Refusée | La demande est clôturée après décision de ZEYNA ; le motif interne du bailleur et l'information communicable sont historisés conformément à DEC-053. Code encore à confirmer dans l'énumération définitive. |

**À séparer du statut principal :**

- le retour post-visite : `NOT_REQUESTED`, `PENDING`, `SUBMITTED` (proposition) ;
- les événements de relais : à transmettre, transmis, échec de transmission, relance, reçu ;
- les motifs d'annulation/refus/indisponibilité ;
- l'historique des changements d'état.

Ces codes sont des propositions de travail, pas des enums validés. La liste devra être simplifiée ou enrichie après les arbitrages.

## 7. Exigences de traçabilité

Pour respecter DEC-002 et permettre à ZEYNA de suivre les dossiers, la spécification doit prévoir au minimum :

1. Une référence unique de demande.
2. Un historique horodaté des changements d'état, avec l'acteur responsable.
3. Une trace des messages ou informations reçus de l'étudiant et du bailleur.
4. Une trace distincte de chaque relais réalisé par ZEYNA : auteur, destinataire métier, date, canal et résultat.
5. Le motif de refus, d'annulation ou d'indisponibilité, lorsqu'il existe.
6. Les créneaux proposés, acceptés, refusés ou remplacés avec leurs dates/heures.
7. La preuve opérationnelle retenue pour déclarer la visite effectuée.
8. Le retour post-visite de l'étudiant, avec date de soumission.

L'historique des échanges ne doit pas être confondu avec le seul statut courant de la demande : une demande peut changer plusieurs fois d'état et comporter plusieurs relais.

## 8. Arbitrages nécessaires avant validation

### 8.1 Règle déjà arbitrée

- **VIS-OPEN-01 — Décidée par DEC-004 :** un visiteur non connecté peut soumettre une demande de visite et reçoit une référence de suivi ; sa demande peut ensuite être rattachée à son compte étudiant.
- **VIS-OPEN-11 — Principe décidé par DEC-005 à DEC-010 :** le rattachement automatique exige la validation d'un code envoyé à l'adresse e-mail enregistrée sur la demande. Ce code est valable cinq minutes, autorise au maximum cinq tentatives et est soumis aux limites de renvoi de DEC-008. Le CAPTCHA est déclenché à partir de la sixième demande en dix minutes depuis une même IP vers plusieurs adresses e-mail ; après un premier échec, la session est suspendue quinze minutes et après un deuxième échec dans les 24 heures, une heure. Un comportement suspect persistant entraîne un CAPTCHA systématique sur les demandes suivantes pendant 24 heures. Les journaux de sécurité sont conservés 90 jours avec accès réservé aux membres ZEYNA autorisés et sans code en clair (DEC-009 et DEC-010). Les critères techniques de récidive, les rôles exacts et les cas d'adresse inaccessible ou modifiée restent à spécifier.

### 8.2 Questions restant ouvertes

| ID proposé | Question | Pourquoi c'est nécessaire |
|---|---|---|
| VIS-OPEN-11 | Quels critères techniques définissent un comportement suspect persistant, quels rôles ZEYNA peuvent consulter les journaux et quelles obligations légales ou réglementaires de conservation doivent être vérifiées ? Les suspensions et la conservation standard de 90 jours sont décidées par DEC-009 et DEC-010. Les procédures d'adresse inaccessible/modifiée et de demandes multiples restent à définir. | Sécurité du rattachement, gouvernance des journaux, conformité et accès aux demandes | Partiellement décidé (`DEC-005` à `DEC-010`) — précisions restantes avant production |
| VIS-OPEN-02 | La demande doit-elle inclure une ou plusieurs préférences de créneaux dès le départ, ou les créneaux sont-ils proposés uniquement après la réponse du bailleur ? | Détermine les informations de départ et les étapes de médiation. |
| VIS-OPEN-03 | Quels motifs normalisés, formulations types et précisions d'habilitation appliquer au refus d'une demande de visite ? La possibilité de refus sans créneau, le motif obligatoire, le contrôle et la communication par ZEYNA, ainsi que la distinction avec l'indisponibilité du logement sont décidés par DEC-053. | Liste des motifs, communications types et habilitations de clôture à spécifier. |
| VIS-OPEN-04 | Qui confirme qu'une visite a réellement eu lieu : l'étudiant, le bailleur, ZEYNA, ou une combinaison ? | Conditionne l'état « Visite effectuée » et les réclamations possibles. |
| VIS-OPEN-05 | Quelle est la règle de délai de réponse et de relance du bailleur par ZEYNA ? | Évite les demandes bloquées sans règle opérationnelle. |
| VIS-OPEN-06 | Quelles règles s'appliquent à une annulation par l'étudiant ou le bailleur, notamment après confirmation ? | Détermine les transitions et les notifications. |
| VIS-OPEN-07 | Le retour post-visite est-il facultatif ou obligatoire ? Est-il visible par le bailleur ? Peut-il être modifié ? | Détermine la clôture de la demande et la confidentialité des avis. |
| VIS-OPEN-08 | Après une visite positive, l'étudiant fait-il une demande de location distincte, ou la visite est-elle transformée en démarche de location ? | Décidé par DEC-018 : le processus de location est distinct et doit être spécifié séparément. |
| VIS-OPEN-09 | Combien de demandes de visite actives un étudiant peut-il avoir pour un même logement ? Une demande peut-elle concerner plusieurs visiteurs ? | Évite les doublons et clarifie la portée d'une demande. |
| VIS-OPEN-10 | Qui, dans l'équipe ZEYNA, peut consulter, traiter, réaffecter ou clôturer une demande ? | Dépend de la matrice des rôles internes (OPEN-010). |

## 9. Critères d'acceptation du processus

Le processus de visite sera prêt pour validation lorsque :

- chaque demande peut être soumise sans compte étudiant préalable, est adressée à ZEYNA et possède une référence ;
- après création d'un compte étudiant utilisant la même adresse e-mail que la demande et validation du code envoyé à cette adresse, la demande préexistante est automatiquement rattachée conformément à DEC-004 et DEC-005 ;
- aucun message ou échange direct entre étudiant et bailleur n'est possible ;
- chaque relais de ZEYNA est traçable ;
- la réponse du bailleur passe par ZEYNA avant d'être montrée à l'étudiant ;
- un créneau n'est déclaré confirmé qu'après confirmation du bailleur et notification des deux parties par ZEYNA ;
- les scénarios d'annulation, de refus et d'indisponibilité ont des règles validées ;
- la réalisation de la visite et le retour post-visite ont des règles explicites ;
- les transitions et les acteurs autorisés sont validés ;
- les questions VIS-OPEN non résolues sont arbitrées ou explicitement reportées.

## 10. Liens avec les autres spécifications

- Décisions : [Journal des décisions](../01-cadrage/decision-log.md).
- Analyse fonctionnelle : [Analyse fonctionnelle initiale](../01-cadrage/analyse-fonctionnelle.md).
- Registre des sujets transversaux : [Points à arbitrer](./points-a-arbitrer.md).

## 11. Suite proposée

La séparation entre visite et demande de location est décidée par `DEC-018`. Les processus suivants complètent désormais ce parcours : [avis post-visite](./processus-avis-post-visite.md), [demande de location](./processus-demande-location.md), [gestion de location et contrat](./processus-gestion-location-et-contrat.md), [paiements et caution](./processus-paiements-et-caution.md), [réclamations et incidents](./processus-reclamations-incidents.md) et [notifications](./processus-notifications.md). Plusieurs points restent à arbitrer avant de figer le MCD. Le MCD ne sera engagé qu'après stabilisation des processus qui déterminent les entités, leurs relations et leurs cycles de vie.
