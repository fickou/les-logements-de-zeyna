# Processus de notifications et historique — MVP V1.0

**Référence :** SPEC-NOTIF-001  
**Version :** 1.0 — processus décrit à partir d'ADM-07  
**Date :** 22 décembre 2026  
**Statut :** Spécification proposée ; règles techniques et de gouvernance restant à arbitrer  
**Branche :** `docs/visit-request-workflow`

## 1. Objectif et périmètre

Cette spécification décrit les modèles de notification, leur contenu versionné, les envois déclenchés par les événements métier et le journal de résultats consultable depuis ADM-07.

Elle ne définit pas un nouveau canal de discussion entre le bailleur et l'étudiant. Les échanges entre ces deux parties passent exclusivement par ZEYNA (DEC-002). Le journal des notifications ne remplace pas l'historique métier présent dans les dossiers : il trace les messages envoyés et les tentatives par canal.

Écrans examinés :
- Desktop — ADM-07 « Notifications — Modèles » ;
- Desktop — ADM-07 « Notifications — Journal d'envoi » ;
- Desktop — ADM-07 « Notifications — Modifier le modèle ».

Aucune variante ADM-07 n'a été identifiée dans les pages Tablette et Mobile consultées. Cette couverture reste à traiter dans OPEN-043.

## 2. Gestion des modèles

### 2.1 Liste des modèles

La liste présente le compteur « 10 modèles », une recherche par événement, un filtre par destinataire et un filtre par canal. Les colonnes identifiées sont l'événement, le destinataire, les canaux, l'état du modèle, le dernier envoi et une action de consultation/modification.

Les dix événements/modèles visibles sont :

| Modèle affiché | Destinataire indiqué dans Figma |
|---|---|
| Compte bailleur validé | Bailleur |
| Précisions demandées sur un compte | Bailleur |
| Compte bailleur refusé | Bailleur |
| Annonce publiée | Bailleur |
| Correction demandée sur une annonce | Bailleur |
| Demande de visite reçue | Étudiant — accusé de réception |
| Créneaux proposés | Bailleur |
| Créneau confirmé | Étudiant et bailleur |
| Relance sans réponse | Bailleur ou étudiant |
| Visite effectuée | Étudiant — demande de retour |

Le modèle « Visite effectuée » apparaît désactivé. La page indique WhatsApp et e-mail comme canaux actifs et marque SMS « bientôt disponible ». Les badges propres à chaque modèle doivent être lus comme sa configuration affichée ; ils ne constituent pas une preuve qu'un canal annoncé ultérieurement peut envoyer.

La liste ne suffit pas à déterminer l'exhaustivité du catalogue obligatoire, le caractère automatique ou manuel d'un déclenchement, ni les délais d'une relance. Ces éléments restent dans OPEN-040.

### 2.2 Modification d'un modèle

L'écran de modification expose :
- l'événement associé ;
- le destinataire visé ;
- le déclencheur de l'envoi ;
- les canaux actifs ;
- le message WhatsApp ;
- l'objet et le corps du message e-mail ;
- les variables autorisées ;
- l'état actif/inactif du modèle.

L'exemple examiné est « Créneaux proposés au bailleur », envoyé lorsque ZEYNA transmet des créneaux de visite. Le message utilise les variables suivantes :

| Variable | Signification affichée |
|---|---|
| `{prénom}` | Prénom du destinataire |
| `{logement}` | Nom de l'annonce |
| `{créneaux}` | Liste des créneaux proposés |
| `{référence}` | Numéro de la demande |

L'écran précise que les modifications enregistrées s'appliquent aux prochains envois. Le contenu déjà envoyé doit donc rester inchangé et être restituable à partir de l'instantané conservé pour la notification.

Les actions visibles sont « Enregistrer le modèle », « Envoyer un test » et « Désactiver ce modèle ». Le destinataire du test, la manière de fournir ce destinataire, les données de démonstration, les canaux réellement sollicités et la manière dont le test apparaît dans le journal ne sont pas explicités. Ne pas assimiler un test à une notification métier réelle avant arbitrage OPEN-040.

### 2.3 Versionnement

Le modèle logique et ses versions sont séparés :
- MODELE_NOTIFICATION identifie l'événement, la règle de ciblage et l'état du modèle ;
- VERSION_MODELE_NOTIFICATION conserve les modifications et leur auteur ;
- CONTENU_MODELE_NOTIFICATION porte le texte et les variables d'un canal pour une version donnée.

Une nouvelle modification ne doit pas remplacer le texte d'une notification déjà envoyée. La version utilisée doit être identifiable et le contenu réellement rendu doit être conservé ou reconstituable sans dépendre du modèle courant.

## 3. Déclenchement et création d'une notification

Le fonctionnement logique proposé est le suivant :

1. Un événement métier est enregistré dans EVENEMENT_METIER par le processus concerné (validation d'un compte bailleur, publication d'une annonce, création d'une demande de visite, transmission de créneaux, confirmation d'un créneau, etc.).
2. Le système recherche le modèle correspondant au code d'événement et vérifie qu'il est actif.
3. La règle de ciblage désigne le ou les destinataires. La notification conserve une personne destinataire précise ; un événement visant plusieurs personnes peut donc produire plusieurs notifications logiques, sans mélanger leurs coordonnées ou leurs résultats.
4. La version active et le contenu du canal activé sont sélectionnés.
5. Les variables sont résolues à partir des données métier autorisées, puis le contenu final est figé dans la notification.
6. Une tentative est créée pour chaque envoi par canal. La tentative conserve le canal, la date, le fournisseur/référence disponibles et le résultat qui sera ensuite connu.
7. Les événements ultérieurs du fournisseur, lorsqu'ils sont disponibles, mettent à jour le résultat de la tentative sans supprimer l'historique précédent.

Ce séquencement est une proposition de conception destinée à relier le modèle aux dossiers. Les conditions exhaustives de déclenchement, les règles d'idempotence et les événements réellement automatiques restent à spécifier (OPEN-040 et OPEN-041).

## 4. Journal d'envoi

### 4.1 Liste et filtres

L'onglet « Journal d'envoi » affiche « 8 envois récents · 1 en échec » dans l'exemple. Il offre :
- une recherche par destinataire ou référence ;
- un filtre par événement ;
- un filtre par canal ;
- un filtre par statut ;
- une réinitialisation des filtres ;
- une action d'export ;
- une pagination ;
- une action « Voir » sur les enregistrements.

Les colonnes visibles sont la date, l'événement, la référence métier, le destinataire, le canal et le statut/résultat.

Le journal représente les tentatives par canal, pas uniquement un état agrégé de l'événement métier. Cela permet d'identifier, par exemple, un message WhatsApp remis et lu alors que l'envoi e-mail correspondant a échoué.

### 4.2 Résultats observés

Les exemples visibles dans les lignes ADM-07 comprennent :

| Canal | Résultat affiché | Précision affichée |
|---|---|---|
| WhatsApp | Lu | Accusé de lecture présenté dans l'interface |
| WhatsApp | Remis · non lu | Remise signalée, lecture non signalée |
| E-mail | Remis | Remise signalée |
| E-mail | Échec | « Adresse refusée » |

Ces libellés décrivent seulement les exemples de la maquette. Ils ne définissent pas les garanties de livraison de chaque fournisseur, ni une taxonomie universelle. OPEN-041 doit fixer les états conservés, la source des accusés et la correspondance entre résultat technique et statut affichable.

### 4.3 Action sur un envoi échoué

Sur l'exemple d'échec e-mail, le conteneur de l'action est nommé « Renvoyer », alors que le composant d'action inclus est nommé « Vérifier ». La maquette n'établit donc pas sans ambiguïté si l'action doit :
- relancer immédiatement l'envoi ;
- interroger le fournisseur pour vérifier l'état ;
- ou ouvrir un écran de diagnostic avant toute nouvelle tentative.

Aucune relance automatique ou manuelle ne doit être implémentée sur la seule base de ce libellé ambigu. La règle, le nombre maximum de tentatives, les délais et la protection contre les doublons sont dans OPEN-041.

## 5. Modèle de données associé

Le MCD version 2.4 conserve six entités dans ce domaine et ne crée pas d'entité supplémentaire :

| Entité | Responsabilité |
|---|---|
| MODELE_NOTIFICATION | Événement, libellé, règle de ciblage, état actif/inactif |
| VERSION_MODELE_NOTIFICATION | Historique des versions et compte auteur |
| CONTENU_MODELE_NOTIFICATION | Contenu par canal, objet e-mail, variables autorisées, activation du canal |
| NOTIFICATION | Message logique, événement, modèle/version, personne/compte destinataire, destination et contenu instantanés |
| TENTATIVE_ENVOI_NOTIFICATION | Une tentative par canal, date, fournisseur, référence, résultat et erreur éventuels |
| EVENEMENT_METIER | Journal transversal des opérations et transitions métier |

Une notification logique et une tentative d'envoi sont distinctes. Une notification peut connaître plusieurs tentatives ; chaque tentative garde son canal et son résultat. Le contenu réellement utilisé ne dépend pas de la dernière version du modèle.

EVENEMENT_METIER n'est pas le journal des tentatives. Il retrace les opérations métier affichées dans les différents dossiers ; TENTATIVE_ENVOI_NOTIFICATION retrace ce qui est arrivé aux communications.

Le lien polymorphe de EVENEMENT_METIER vers l'objet métier reste conceptuel et doit recevoir une solution d'intégrité référentielle au MLD (MCD-OPEN-02). Aucun mécanisme de clé étrangère n'est fixé dans cette spécification.

## 6. Règles transversales et sécurité

- Les communications adressées à l'étudiant ou au bailleur sont émises par ZEYNA ; aucun canal direct étudiant–bailleur n'est créé.
- Les informations de destinataire et la destination utilisées lors de l'envoi sont historisées, afin qu'un changement ultérieur de coordonnées n'altère pas le journal.
- Les contenus envoyés sont conservés sous forme d'instantané ou de manière équivalente permettant une restitution fidèle.
- Les variables sont limitées à une liste autorisée pour chaque modèle ; leur échappement, les valeurs manquantes et la protection contre l'injection restent à préciser dans OPEN-040.
- Les notes internes des dossiers (visite, réclamation, sortie) sont réservées à l'équipe ZEYNA. Elles ne sont ni un modèle de notification ni le contenu d'un message externe.
- Les journaux d'envoi ne doivent pas exposer de secrets, jetons ou données techniques sensibles dans les exports.
- Les habilitations de consultation, modification, désactivation, test et export doivent être précisées ; le rôle interne actuellement modélisé est ADMINISTRATEUR, mais l'écran ne détaille pas une séparation des permissions entre membres.

## 7. Canaux

| Canal | État constaté dans ADM-07 | Règle de conception retenue |
|---|---|---|
| WhatsApp | Actif | Canal utilisable dans les modèles activés ; résultats conservés selon les informations réellement fournies. |
| E-mail | Actif | Canal utilisable dans les modèles activés ; objet et corps e-mail sont distincts. |
| SMS | « Bientôt disponible » | Inactif pour le périmètre observé ; aucun envoi SMS à implémenter à partir de cette maquette. |

L'absence d'un badge ou d'un contenu pour un canal dans un modèle précis ne doit pas être compensée par une activation automatique.

## 8. Points restant à arbitrer

### OPEN-040 — Modèles et gouvernance

À définir :
- le catalogue exhaustif et les modèles obligatoires ;
- les événements et conditions de déclenchement, notamment les relances sans réponse ;
- la règle exacte de ciblage pour les modèles visant l'étudiant, le bailleur ou les deux ;
- les variables autorisées, leur source, les champs obligatoires et le comportement en cas de valeur manquante ;
- les habilitations et validations nécessaires pour modifier, activer ou désactiver un modèle ;
- le destinataire, le contenu et la traçabilité d'un envoi de test.

### OPEN-041 — Résultat, reprises et conservation

À définir :
- les statuts et accusés effectivement fournis par chaque fournisseur WhatsApp/e-mail ;
- la correspondance entre états bruts et libellés affichés ;
- les états d'attente, les erreurs définitives et les erreurs temporaires ;
- le fonctionnement de l'action « Renvoyer »/« Vérifier » ;
- les reprises automatiques ou manuelles, leur délai, leur nombre maximal et l'idempotence ;
- le fournisseur et la référence externe à conserver ;
- la durée de conservation du journal, les champs d'export et les habilitations d'accès.

### OPEN-043 — Couverture responsive

ADM-07 n'a pas de variante Tablette ou Mobile identifiée dans les pages consultées. Définir si les écrans Modèles, Modification et Journal d'envoi doivent être adaptés ou réservés à Desktop.

## 9. Documents liés

- [MCD MVP complet — version 2.4](../03-modelisation/mcd-mvp-complet-v1.md)
- [Diagramme UML — révision 2.4](../03-modelisation/uml/08-mcd-mvp-complet-v1.puml)
- [Registre des points à arbitrer](./points-a-arbitrer.md)
- [Processus des demandes de location et attribution](./processus-demande-location-et-attribution.md)
- [Processus de location, contrat et échéancier](./processus-location-contrat-et-echeancier.md)
- [Processus de sortie et restitution de caution](./processus-sortie-location-et-restitution-caution.md)
- [Processus des réclamations et incidents](./processus-reclamations-et-incidents.md)

## 10. Limites de cette spécification

Cette spécification ne constitue pas une décision sur les fournisseurs, les accusés, les délais de reprise, les permissions détaillées, les durées de conservation ou les règles de test. Ces éléments doivent être arbitrés avant de figer le MLD et les contrats techniques.

Aucun MLD, schéma PostgreSQL, modèle Prisma, endpoint OpenAPI ni mécanisme de livraison réelle ne découle automatiquement de cette version.
