# Processus de sortie de location et restitution de la caution — MVP V1.0

**Référence :** SPEC-LOC-004  
**Version :** 1.0 — formalisation des écrans ADM-13 et ADM-14  
**Date :** 22 décembre 2026  
**Statut :** Spécification de travail ; les règles de sortie, de contestation et de preuve restent à arbitrer.  
**Écrans principaux :** Desktop · ADM-13 · Location — Fin et restitution de la caution ; ADM-14 · Paiements et caution — Liste.  
**Écrans responsive :** ADM-14 Liste sur Desktop, Tablette et Mobile. Le formulaire ADM-14 « Enregistrer un paiement » et ADM-13 sont visibles uniquement sur Desktop dans le fichier Figma examiné.  
**Décisions de référence :** DEC-002, DEC-054, DEC-059.

## 1. Objectif et périmètre

Ce processus formalise la sortie d'une LOCATION et le traitement du montant de caution restituable. Il sépare :
- la constatation de la sortie ;
- la proposition et la décision sur une éventuelle retenue ;
- la remise par le bailleur du montant net à ZEYNA ;
- la restitution par ZEYNA à l'étudiant.

La caution passe toujours par ZEYNA. L'étudiant ne reçoit pas directement du bailleur le montant restituable : le bailleur remet le montant net à ZEYNA, puis ZEYNA le restitue à l'étudiant.

Le processus ne présume pas des règles légales de préavis, d'état des lieux, de retenues autorisées ou de délais de restitution qui ne sont pas définies par les écrans. Ces éléments restent soumis à OPEN-033, OPEN-034 et OPEN-045.

## 2. Écrans Figma et couverture

### 2.1 ADM-13 — Fin et restitution de la caution

L'écran Desktop présente une fiche de sortie avec quatre étapes :
1. sortie constatée ;
2. retenue proposée par le bailleur, à valider par ZEYNA ;
3. remise de la caution par le bailleur à ZEYNA ;
4. restitution à l'étudiant après réception de la remise.

Il comprend également :
- un calcul récapitulatif de la caution payée par l'étudiant, de la marge ZEYNA non restituée, de la caution du bailleur, des retenues proposées et du montant à restituer ;
- une retenue avec montant, motif, justificatifs photo et auteur/proposant ;
- les actions ZEYNA « Valider la retenue », « Modifier le montant » et « Refuser la retenue » ;
- une information indiquant que l'étudiant et le bailleur sont avertis par WhatsApp et e-mail après validation ;
- les actions de remise par le bailleur puis de restitution à l'étudiant, désactivées jusqu'au franchissement des étapes précédentes ;
- une note interne visible uniquement par l'équipe ZEYNA ;
- un historique de la sortie, de la proposition et de la décision.

Aucune variante ADM-13 Tablette ou Mobile n'a été trouvée dans les pages Figma examinées.

### 2.2 ADM-14 — Paiements et caution

La liste ADM-14 est présente sur Desktop, Tablette et Mobile. Elle expose les indicateurs et filtres suivants :
- à encaisser ;
- à reverser ;
- cautions détenues par ZEYNA ;
- à restituer ;
- mouvements terminés.

Les lignes de la liste distinguent notamment :
- encaissement de caution ;
- remise de la caution par le bailleur ;
- restitution de la caution à l'étudiant ;
- encaissement et reversement de loyer.

L'exemple de liste montre une remise par le bailleur à recevoir et une restitution à l'étudiant en attente de cette remise. Cela confirme deux mouvements distincts et séquencés.

Le formulaire « Enregistrer un paiement » est affiché uniquement sur Desktop. Il montre des champs de type, montant reçu, date de réception, mode et référence de transaction mobile money, ainsi qu'une répartition du montant entre part destinée au bailleur et marge ZEYNA pour l'exemple de loyer. Le fichier Figma ne permet pas de confirmer que les mêmes champs ou le même formulaire couvrent tous les types de remise et de restitution de caution.

## 3. Étape 1 — Sortie constatée

ADM-13 affiche un événement « Sortie constatée » accompagné d'une date et d'une heure dans l'historique, et présente la fiche avec le statut « À valider ».

Le modèle conserve une SORTIE_LOCATION distincte de la LOCATION, avec au minimum la date de sortie constatée, l'acteur de la constatation, le statut et la date de validation éventuelle.

L'écran ne décrit pas :
- qui confirme la sortie effective (étudiant, bailleur, membre ZEYNA ou autre) ;
- le processus de préavis ;
- la visite contradictoire ou l'état des lieux ;
- la remise des clés ;
- les formulaires ou preuves de l'état initial et final du logement.

Ces éléments ne sont pas ajoutés comme obligations fonctionnelles certaines. Ils restent à arbitrer dans OPEN-034 et OPEN-045.

## 4. Étape 2 — Proposition et décision sur une retenue

### 4.1 Proposition du bailleur

Le bailleur peut proposer une retenue sur la caution. ADM-13 montre :
- le montant proposé ;
- le motif ;
- un ou plusieurs justificatifs, illustrés par deux photos ;
- l'identité du proposant et la date de proposition.

L'exemple de la maquette affiche une retenue proposée de 3 000 FCFA pour une dégradation décrite comme un trou dans le mur d'une chambre. Cet exemple ne constitue ni une liste de motifs exhaustifs ni une règle juridique d'imputabilité.

Le modèle conserve séparément le montant initial proposé, son motif, les justificatifs, le profil bailleur qui propose et la date.

### 4.2 Décision par ZEYNA

La retenue n'est pas appliquée automatiquement. ADM-13 permet à ZEYNA :
- de valider le montant proposé ;
- de modifier son montant avant validation ;
- de refuser la retenue.

Le montant proposé initialement et le montant finalement retenu doivent être conservés distinctement afin de préserver la traçabilité de la décision. La décision, son auteur Administrateur, son motif et sa date sont historisés.

Après validation, ADM-13 indique que l'étudiant et le bailleur sont informés par WhatsApp et e-mail. Tous les échanges restent relayés par ZEYNA conformément à DEC-002.

L'écran propose également un lien « Ouvrir une réclamation ». Il ne définit toutefois pas si l'étudiant peut contester une retenue, dans quel délai, avec quelles pièces, ni si une réclamation suspend le processus de restitution. Ces règles restent ouvertes dans OPEN-033 et OPEN-035. Le modèle n'invente donc pas un état « contestée » ni un droit de contestation précis.

## 5. Calcul du montant à restituer

Le calcul ADM-13 distingue :
- la caution payée par l'étudiant ;
- la marge ZEYNA, explicitement indiquée comme non restituée ;
- la caution du bailleur ;
- les retenues proposées/validées ;
- le montant net à restituer à l'étudiant.

Le principe de calcul à représenter est :

**Montant net à restituer = caution de base revenant au bailleur − retenues validées par ZEYNA.**

La marge ZEYNA sur caution n'entre pas dans la base restituable et n'est pas remboursée à l'étudiant, conformément à DEC-059. Une retenue proposée mais refusée ou non validée ne réduit pas le montant restituable.

Exemple de la maquette :
- caution payée par l'étudiant : 25 000 FCFA ;
- marge ZEYNA non restituée : 0 FCFA ;
- caution de base du bailleur : 25 000 FCFA ;
- retenue validée : 3 000 FCFA ;
- montant net à restituer : 22 000 FCFA.

Si une marge de caution est appliquée, elle demeure distincte de la caution de base ; elle ne devient pas restituable du seul fait de la sortie. La qualification juridique et l'assiette réglementaire de cette marge demeurent soumises à OPEN-019 et OPEN-045.

## 6. Étapes 3 et 4 — Remise du bailleur puis restitution à l'étudiant

### 6.1 Remise par le bailleur à ZEYNA

Après validation de la retenue, le bailleur remet à ZEYNA le montant net à restituer. ADM-13 affiche une étape « Remise de la caution par le bailleur à Zeyna », un montant à recevoir et une action dédiée.

ADM-14 affiche ce flux comme un mouvement distinct, avec son propre statut et son propre mode (l'exemple de la liste montre un paiement en espèces à recevoir). Le montant à remettre est le montant net après retenues validées, et non la marge ZEYNA.

La réception réelle par ZEYNA doit être enregistrée comme un mouvement financier distinct, avec sa date effective, son mode, son montant, l'acteur ayant enregistré l'opération et la preuve adaptée au mode utilisé.

### 6.2 Restitution par ZEYNA à l'étudiant

Après réception effective de la remise du bailleur, ZEYNA restitue le même montant net à l'étudiant. ADM-13 indique que cette action n'est disponible qu'après validation de la retenue puis réception de la remise.

La restitution à l'étudiant est un second mouvement distinct, avec sa propre date, son mode, sa preuve et son statut. Il est lié au mouvement de remise correspondant, mais ne doit jamais être fusionné avec lui.

Le montant à restituer à l'étudiant ne peut être considéré comme payé avant la confirmation de la sortie effective des fonds. Les règles de paiement partiel, d'échec, de remise incomplète, de correction, d'écart de montant et de non-présentation du bailleur restent ouvertes dans OPEN-032 et OPEN-034.

## 7. Notes internes et historique

ADM-13 contient un panneau « Note interne » explicitement réservé à l'équipe ZEYNA. Ces notes sont modélisées séparément des échanges de médiation et des messages envoyés aux parties. Elles conservent la sortie concernée, le compte Administrateur auteur, le contenu et la date de création.

L'historique doit permettre de reconstituer les étapes :
- sortie constatée ;
- retenue proposée ;
- décision ZEYNA (validation, modification ou refus) ;
- remise du montant net par le bailleur à ZEYNA ;
- restitution effective par ZEYNA à l'étudiant.

Les notes internes ne sont pas visibles par l'étudiant ou le bailleur et ne doivent pas être insérées dans les messages de notification.

## 8. Correspondance avec le MCD

| Besoin | Entités principales |
|---|---|
| Sortie effective et date de constatation | SORTIE_LOCATION |
| Caution de base, marge et montant restituable | CAUTION_LOCATION |
| Proposition et décision sur une retenue | RETENUE_CAUTION |
| Photos et pièces d'appui | JUSTIFICATIF_RETENUE |
| Remise du bailleur puis restitution à l'étudiant | MOUVEMENT_FINANCIER |
| Notes internes d'ADM-13 | NOTE_INTERNE_SORTIE |
| Historique des transitions | EVENEMENT_METIER |

Une sortie peut comporter plusieurs propositions de retenue et plusieurs justificatifs. Les retenues validées sont les seules à réduire le montant de base restituable. Les mouvements de remise et de restitution sont distincts et liés entre eux par la référence du mouvement d'origine.

## 9. Points à arbitrer et conditions de validation

- **OPEN-032 :** pièces de preuve, acteurs autorisés, dates, statuts, mouvements, corrections et rapprochement de la caution.
- **OPEN-033 :** motifs recevables, preuve, modification/refus, contestation, délais et articulation avec les réclamations.
- **OPEN-034 :** acteur et preuve de sortie, étapes matérielles, remise et restitution, délais, montants manquants et litiges.
- **OPEN-035 :** cycle de traitement et réouverture d'une réclamation.
- **OPEN-043 :** variantes responsive d'ADM-13 et formulaire ADM-14.
- **OPEN-045 :** conformité juridique, comptable, fiscale et protection des données avant opérations réelles.

Aucune méthode de retenue, aucun délai de préavis, aucune procédure d'état des lieux, ni aucun délai légal de restitution n'est inventé dans cette version. Les éléments absents de Figma restent explicitement ouverts.

Les éventuels signalements liés à la sortie et à la caution sont enregistrés selon [SPEC-ADM-001 — Processus de réclamations et incidents](./processus-reclamations-et-incidents.md) ; ils restent des dossiers distincts du processus de restitution.
