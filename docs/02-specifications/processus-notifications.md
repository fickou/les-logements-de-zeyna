# Processus des notifications et du journal d'envoi

**Référence :** SPEC-NOT-001  
**Version :** 2.0 — modèles, déclencheurs, résultats et reprises arbitrés par DEC-074/075  
**Date :** 22 décembre 2026  
**Écrans :** ADM-07 — Modèles ; Journal d'envoi ; Modifier le modèle  
**Décisions :** DEC-002, DEC-054, DEC-057, DEC-069, DEC-073, DEC-074 et DEC-075

## 1. Objectif et limites

Cette spécification fixe le fonctionnement V1.0 des modèles de notification, des déclencheurs, des destinataires, des canaux et du journal de transmission ADM-07. Elle distingue :
- l'événement métier, qui décrit une opération ou transition d'un dossier ;
- la notification logique, qui conserve le modèle, sa version, le destinataire et le contenu final ;
- les tentatives techniques, qui enregistrent séparément chaque transmission par canal.

Elle ne choisit pas de fournisseur, ne crée pas de canal supplémentaire et ne fixe pas de durée de conservation (DEC-091).

## 2. Canaux autorisés

- **WhatsApp :** actif dans le périmètre V1.0.
- **E-mail :** actif dans le périmètre V1.0.
- **SMS :** désactivé ; la mention « bientôt disponible » de Figma ne vaut pas autorisation de l'utiliser.

L'activation est gérée au niveau du contenu de chaque modèle et du canal disponible pour le destinataire. Aucun canal désactivé n'est utilisé. Les fournisseurs WhatsApp et e-mail ne sont pas encore sélectionnés ; les accusés réellement disponibles dépendront de leur capacité technique.

## 3. Catalogue des modèles et déclencheurs

Quinze modèles sont actifs ; « Visite effectuée » reste désactivé (DEC-094). Le code de vérification et le lien d’activation sont des messages de sécurité envoyés par e-mail, hors de ce catalogue.

| Modèle | Destinataire | Déclencheur |
|---|---|---|
| Compte bailleur validé | Bailleur | Acceptation et activation du compte |
| Précisions demandées sur un compte | Bailleur | Enregistrement par ZEYNA d'une demande de complément |
| Compte bailleur refusé | Bailleur | Décision de refus |
| Annonce publiée | Bailleur | Publication effective de l'annonce |
| Correction demandée sur une annonce | Bailleur | Enregistrement de la demande de correction |
| Demande de visite reçue | Personne demandeuse | Création réussie de la demande |
| Créneaux proposés | Bailleur | Transmission des créneaux par ZEYNA |
| Créneau confirmé | Étudiant et bailleur | Confirmation définitive du même créneau par les deux parties, selon DEC-069 |
| Relance sans réponse | Partie dont la réponse est attendue | Action manuelle d'un compte ADMINISTRATEUR actif ; aucune relance automatique |
| Annonce refusée | Bailleur | Décision de refus d’une annonce |
| Demande de location reçue | Étudiant | Dépôt de la demande |
| Demande de location acceptée | Étudiant et bailleur | Acceptation, avec instructions de paiement pour l’étudiant |
| Demande de location refusée | Étudiant | Refus, y compris par attribution à un autre dossier |
| Entrée confirmée | Étudiant et bailleur | Confirmation de l’entrée |
| Retenue décidée | Étudiant et bailleur | Décision sur une retenue de caution |

Le modèle « Visite effectuée » reste désactivé. La confirmation explicite par ZEYNA déclenche l'accès au retour post-visite LOC-02 conformément à DEC-073, mais ne déclenche pas ce modèle.

La règle de ciblage vise la PERSONNE concernée par le dossier. Le COMPTE associé est conservé lorsqu'il existe. Une notification n'est adressée qu'à son destinataire prévu ; les notifications ne doivent jamais créer de communication directe entre étudiant et bailleur. Toute transmission entre eux demeure médiatisée par ZEYNA (DEC-002).

## 4. Variables et contenu

Les seules variables de personnalisation autorisées sont :
- `{prénom}` : prénom de la PERSONNE destinataire ;
- `{logement}` : logement de l'offre liée à l'événement ;
- `{créneaux}` : créneaux de visite déjà enregistrés sur le dossier ;
- `{référence}` : référence affichable du dossier métier concerné.

Les valeurs proviennent des données existantes liées à l'événement et au destinataire. Un modèle ne peut utiliser que les variables disponibles dans son contexte. Si une valeur requise ne peut pas être résolue, la préparation est bloquée et aucun message incomplet ou contenant une valeur inventée n'est envoyé.

Le message final doit être rendu sous forme d'instantané dans NOTIFICATION. Les notes internes, les motifs exclusivement internes et les secrets techniques ne sont jamais injectés dans le contenu. Les contenus doivent rester limités aux informations nécessaires au destinataire.

## 5. Édition, versions et habilitations

Tout compte disposant d'une affectation ADMINISTRATEUR active peut consulter, modifier, enregistrer ou désactiver les modèles. Les comptes ADMINISTRATEUR ont les mêmes permissions internes conformément à DEC-057 ; aucun niveau de permission supplémentaire n'est créé ici.

Chaque enregistrement crée une nouvelle VERSION_MODELE_NOTIFICATION avec un numéro de version, une date et l'identifiant du compte auteur. Les contenus par canal sont rattachés à cette version. Une modification ou désactivation n'altère jamais les notifications et tentatives déjà enregistrées ; les nouvelles versions ne s'appliquent qu'aux notifications futures lorsque le modèle et le canal sont actifs.

## 6. Envoi de test

L'action de test adresse le message uniquement au compte ADMINISTRATEUR actif qui l'a déclenchée, sur son propre contact disponible pour le canal testé. Le résultat du test est affiché au membre qui l'a lancé.

Un test ne crée pas d'événement métier, ne crée pas de NOTIFICATION métier et n'apparaît pas dans le journal normal ADM-07. Aucun historique durable séparé ni aucune entité de test ne sont ajoutés au MCD V1.0. Un test ne peut jamais être adressé à un étudiant ou à un bailleur.

## 7. Déroulement d'une notification métier

1. Un événement métier éligible est enregistré dans le dossier.
2. Le système identifie le modèle actif associé à cet événement et détermine la PERSONNE destinataire conformément au catalogue de la section 3.
3. Il vérifie que le modèle et le contenu du canal sont actifs et que toutes les variables requises sont disponibles.
4. Il prépare une notification logique avec la version et le contenu exacts qui seront utilisés.
5. Il crée une tentative distincte pour chaque canal actif et utilisable.
6. Il enregistre les retours du fournisseur, les erreurs et les éventuelles confirmations de remise ou de lecture.
7. Le journal ADM-07 présente la notification et ses tentatives par canal.

Un canal inactif ou sans destination utilisable ne doit jamais être présenté comme un envoi réussi. La notification logique et ses différentes tentatives restent distinguées.

## 8. Statuts de transmission

Chaque tentative dispose d'un résultat brut fournisseur et d'un statut normalisé lorsque la correspondance est fiable.

| Statut normalisé | Signification |
|---|---|
| EN_ATTENTE | Tentative créée mais transmission non engagée |
| EN_COURS | Transmission engagée ; résultat final non confirmé |
| REMIS | Remise confirmée par le fournisseur |
| LU | Lecture confirmée explicitement par le fournisseur |
| ECHEC | Échec définitif confirmé |

Le statut LU n'est utilisé que si un accusé de lecture explicite est fourni. Pour l'e-mail, REMIS ne signifie jamais LU. Si le fournisseur ne confirme pas l'issue, la tentative reste à vérifier : aucun succès ou échec n'est supposé.

Le statut global de NOTIFICATION agrège les canaux effectivement engagés :
- **EN_ATTENTE** : aucune transmission n'a commencé ;
- **EN_COURS** : au moins un résultat reste indéterminé ;
- **REMIS** : tous les canaux engagés sont remis ou lus ;
- **PARTIEL** : au moins un canal est remis ou lu et un autre est en échec définitif ;
- **ECHEC** : tous les canaux engagés sont en échec définitif.

## 9. Vérification, reprises et prévention des doublons

Aucune reprise automatique n'est réalisée en V1.0.

- **Vérifier :** lorsque le résultat est incertain, l'action interroge le statut auprès du fournisseur. Elle ne déclenche aucun nouvel envoi.
- **Renvoyer :** une nouvelle tentative manuelle n'est permise qu'après confirmation d'un échec définitif du canal concerné par un compte ADMINISTRATEUR actif.
- Chaque reprise crée une nouvelle tentative et incrémente le numéro propre à cette notification et à ce canal. Les tentatives précédentes ne sont jamais écrasées.
- Aucun nombre maximal ni délai automatique de reprise n'est fixé en V1.0.
- Pour un même événement, un même modèle et une même PERSONNE destinataire, une seule notification logique est autorisée. Le retraitement technique de l'événement ne doit pas générer un doublon.
- L'unicité des tentatives est appliquée par notification, canal et numéro de tentative.

L'action « Vérifier » doit être proposée lorsque le résultat est indéterminé ; « Renvoyer » ne doit apparaître qu'après un échec définitif confirmé. L'écart de libellé observé dans la ligne d'échec ADM-07 doit être aligné par le responsable frontend sur cette distinction.

## 10. Journal, recherche et export

Le journal ADM-07 permet la consultation, la recherche et les filtres par événement, canal et statut. Il expose les informations utiles : date/heure, événement, référence métier, destinataire affiché, canal, résultat normalisé et erreur utile.

L'export n'inclut pas :
- les adresses de contact complètes ;
- le contenu intégral des messages ;
- les notes internes ;
- les secrets, jetons ou identifiants d'accès des fournisseurs ;
- les données personnelles non nécessaires au suivi.

Le journal technique des tentatives n'est pas le journal métier EVENEMENT_METIER. Les deux conservent des objets et des finalités distincts.

## 11. Sécurité, confidentialité et conservation

- Les messages n'exposent que les informations nécessaires au destinataire prévu.
- Les notes internes ne sont jamais communiquées par notification.
- Les échanges étudiant–bailleur restent médiatisés par ZEYNA (DEC-002).
- Les valeurs brutes et normalisées ne doivent pas contenir de secrets d'accès fournisseur.
- Aucune purge automatique en V1.0 ; les durées seront fixées avant la production (DEC-091).
- Les capacités réelles de remise, de lecture et de consultation de statut doivent être vérifiées auprès du fournisseur sélectionné avant leur activation.

## 12. Critères d'acceptation

- Les quinze modèles définis à la section 3 sont actifs ; « Visite effectuée » et SMS restent inactifs.
- Chaque modèle expose son destinataire, son déclencheur, ses canaux et ses variables autorisées.
- Un compte ADMINISTRATEUR actif peut modifier/désactiver un modèle ; chaque sauvegarde crée une version dont l'auteur est traçable.
- Les envois de test vont uniquement au compte administrateur déclencheur et ne polluent pas le journal métier.
- Les notifications normales conservent leur modèle/version, leur destinataire, leur destination et leur contenu final exact.
- Les résultats sont normalisés sans inventer un accusé de remise ou de lecture.
- Aucune reprise automatique n'est exécutée ; une reprise manuelle exige un échec définitif.
- Les doublons sont empêchés par la clé événement/modèle/personne ; les tentatives sont uniques par notification/canal/numéro.
- L'export n'expose ni adresses complètes, ni contenu intégral, ni notes internes, ni secrets fournisseurs.
- Aucune entité, colonne ou table de test n'est ajoutée.

## 13. Points explicitement hors de cette spécification

- Le choix des fournisseurs WhatsApp et e-mail, leur configuration et leurs capacités effectives.
- Les durées de conservation, à fixer avec un juriste (OPEN-045).
- Les autres points de conformité et d'exploitation applicables avant production, notamment OPEN-045.
