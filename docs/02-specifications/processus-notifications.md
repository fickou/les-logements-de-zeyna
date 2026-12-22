# Processus des notifications et du journal d'envoi

**Référence :** SPEC-NOT-001  
**Version :** 1.0 — spécification initiale à compléter  
**Date :** 22 décembre 2026  
**Écrans :** ADM-07 — Modèles ; Journal d'envoi ; Modifier le modèle  
**Décision :** DEC-054

## 1. Objectif

Couvrir les écrans de configuration et de suivi des notifications présents dans Figma. Le module gère les modèles associés à un événement, leur destinataire, les canaux indiqués et le journal de transmission.

## 2. Canaux

La maquette montre :
- WhatsApp : actif ;
- e-mail : actif ;
- SMS : « bientôt disponible ».

Le SMS ne doit pas être proposé comme canal effectivement opérationnel tant qu'un fournisseur, une configuration, des modèles et une décision de mise en service n'ont pas été validés. Les fournisseurs WhatsApp et e-mail ne sont pas identifiés dans Figma.

## 3. Liste des modèles

ADM-07 affiche :
- événement déclencheur ;
- destinataire ;
- canaux associés et état de chaque canal ;
- état du modèle ;
- date du dernier envoi ;
- action de modification ou consultation.

La liste peut être filtrée par destinataire et canal.

## 4. Édition d'un modèle

L'écran de modification montre :
- événement ;
- destinataire ;
- déclencheur ;
- canaux actifs ;
- contenu WhatsApp ;
- contenu e-mail ;
- variables de personnalisation, notamment {prénom}, {logement}, {créneaux} et {référence} ;
- historique du modèle ;
- enregistrement, envoi de test et désactivation.

Les modifications s'appliquent aux prochains envois, selon le texte affiché dans Figma. La gestion des versions et l'approbation avant activation restent à préciser.

## 5. Journal d'envoi

Le journal présente :
- date et heure ;
- événement déclencheur ;
- destinataire ;
- référence de la demande ou de la location selon le cas ;
- canal ;
- état de transmission ou de lecture lorsqu'il est fourni par le canal ;
- possibilité d'ouvrir le détail.

Les filtres observés incluent événement, canal et statut.

## 6. Déroulement

1. Un événement métier éligible est produit.
2. Le système identifie le modèle actif et le destinataire attendu.
3. Il prépare le message et résout les variables autorisées.
4. Il déclenche l'envoi par un canal effectivement configuré.
5. Il enregistre le résultat fourni par le service ou une erreur.
6. Le journal est accessible aux membres ZEYNA autorisés.
7. Un membre habilité peut modifier le modèle ; les modifications concernent les envois ultérieurs.

Les notifications ne doivent jamais contourner l'intermédiation obligatoire de ZEYNA ni révéler des notes internes.

## 7. Sécurité et confidentialité

- Les variables sont validées avant envoi.
- Les messages ne contiennent pas de données personnelles ou confidentielles non nécessaires.
- Les journaux ne stockent pas les secrets de fournisseur ni les jetons d'accès.
- L'accès à l'édition est limité aux personnes autorisées.
- Une notification d'échec n'entraîne pas automatiquement une transition métier irréversible.

## 8. Points ouverts

- OPEN-040 : modèles obligatoires, variables et gouvernance.
- OPEN-041 : statuts d'envoi, accusés, erreurs et tentatives.
- OPEN-042 : habilitations.
- OPEN-045 : confidentialité et conservation.
- Choix des fournisseurs WhatsApp/e-mail et disponibilité des statuts de livraison/lecture.

## 9. Critères d'acceptation provisoires

- Un utilisateur interne autorisé peut consulter les modèles.
- Les modèles montrent événement, destinataire, canaux et état.
- Un modèle peut être édité et enregistré pour les prochains envois.
- Le journal affiche date, événement, destinataire, canal et résultat disponible.
- Les canaux inactifs ne sont pas utilisés.
- Les erreurs d'envoi sont traçables sans modifier automatiquement l'état métier source.
