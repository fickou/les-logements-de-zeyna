# Processus des paiements, loyers et cautions

**Référence :** SPEC-FIN-001  
**Version :** 1.3 — périmètre et activation financière clarifiés selon DEC-076  
**Date :** 22 décembre 2026  
**Écrans :** ADM-12, ADM-13 et ADM-14  
**Décisions :** DEC-014, DEC-054, DEC-059, DEC-076

## 1. Objectif

Décrire les flux financiers visibles dans Figma : prix et marge du loyer, encaissement et reversement du loyer, caution encaissée par ZEYNA, mouvements associés à la fin de location et restitution de la caution. Ce processus est inclus dans le MVP.

Conformément à DEC-076, les parcours et écrans restent inclus dans la V1.0, mais toute opération réelle de collecte, détention, transfert, reversement ou remboursement de fonds est désactivée en production jusqu'à la validation juridique, comptable, fiscale et réglementaire d'OPEN-045. Avant cette validation, les essais sont limités à un environnement hors production et à des données fictives, sans mouvement réel de fonds.

## 2. Règles fondamentales

### 2.1 Loyer et marge

Le loyer mensuel présenté à l'étudiant est constitué du loyer mensuel revenant au bailleur et d'un montant fixe mensuel de marge ZEYNA en FCFA. Le prix affiché correspond à la somme de ces deux montants. Le pourcentage parfois affiché dans ADM-02 est seulement indicatif ; la valeur de marge utilisée est un montant fixe.

- **Marge positive sur le loyer — cible fonctionnelle :** l'étudiant paie ZEYNA. Le parcours cible distingue la marge et le montant dû au bailleur, puis prévoit le reversement de sa part. Aucun encaissement ni reversement réel n'est activable en production avant OPEN-045 (DEC-076).
- **Marge nulle sur le loyer :** l'étudiant paie directement le bailleur. Ce flux n'est pas un encaissement ZEYNA et ne figure pas dans le registre ADM-14. Le suivi locatif doit cependant conserver l'information de paiement nécessaire pour représenter l'échéance et son état.

La marge est distincte du loyer de base demandé par le bailleur. Les règles de contrôle du prix de publication suivent DEC-014.

### 2.2 Caution

- La caution passe toujours par ZEYNA dans le parcours cible, quelle que soit la marge appliquée au loyer ; cette règle ne permet aucune collecte réelle avant OPEN-045 (DEC-076).
- La tarification distingue le montant de caution demandé par le bailleur, la marge ZEYNA sur caution et le montant total payé par l'étudiant : **caution affichée = caution de base + marge sur caution** (DEC-059).
- La marge sur caution est un montant distinct, appliqué une seule fois à la caution. Un pourcentage éventuel dans ADM-02 est indicatif ; le montant en FCFA est la valeur conservée.
- ZEYNA encaisse les sommes exigibles selon le régime et l'échéancier applicables, en distinguant la caution de base et sa marge. Le total affiché ne signifie pas que la totalité doit être payée à l'entrée. Les reversements au bailleur portent sur la part de caution de base qui lui revient selon l'échéancier applicable ; la marge de caution reste à ZEYNA.
- À la sortie, le bailleur peut proposer des retenues motivées et justifiées. ZEYNA les examine et décide de les valider ou de les refuser.
- La marge de caution conservée par ZEYNA n'est pas restituée à l'étudiant. Le bailleur remet à ZEYNA la caution de base nette des retenues acceptées ; ZEYNA la remet ensuite à l'étudiant.
- La qualification juridique de la marge, son assiette réglementaire et son articulation avec les plafonds et l'échéancier légaux doivent être validées avant toute collecte réelle (OPEN-019 / OPEN-045).

### 2.3 Moyens de paiement

Les écrans montrent :
- mobile money ;
- espèces ;
- référence de transaction mobile money lorsque disponible.

Aucune API de paiement, aucun fournisseur mobile money, aucun compte de cantonnement ou mécanisme de rapprochement automatique n'est réputé sélectionné.

## 3. ADM-14 — Registre des mouvements

Le registre distingue :
- encaissement d'un loyer ;
- reversement d'un loyer au bailleur ;
- encaissement d'une caution ;
- remise de caution du bailleur à ZEYNA ;
- restitution de caution à l'étudiant.

Les colonnes et indicateurs visibles comprennent :
- référence du mouvement ;
- location concernée ;
- montant ;
- part de marge, lorsqu'applicable ;
- mode de paiement ;
- date ou échéance ;
- statut ;
- compteurs/indicateurs « à encaisser », « à reverser », « cautions détenues », « à restituer » et « terminés ».

Les filtres portent notamment sur le type, le mode, le bailleur et la période.

## 4. ADM-14 — Enregistrer un paiement

Le formulaire montre :
- location concernée ;
- type de paiement (loyer ou caution) ;
- période du loyer lorsque le type est un loyer ;
- montant reçu ;
- date de réception ;
- mode de paiement : mobile money ou espèces ;
- référence de transaction mobile money lorsque disponible ;
- pour le loyer, répartition entre le montant à reverser au bailleur et la marge de loyer ZEYNA ;
- pour la caution, répartition entre la caution de base destinée au bailleur et la marge ZEYNA sur caution, appliquée selon DEC-059.

La maquette indique qu'une tâche de reversement au bailleur est créée à l'enregistrement du paiement. Le mécanisme réel d'exécution et de confirmation du reversement reste à préciser.

## 5. Suivi des loyers dans ADM-12

La fiche de location présente les échéances et, pour chacune, le montant, le mode, la date de réception, le montant/date de reversement et l'état. Les retards sont signalés.

Un loyer payé directement au bailleur lorsque la marge est nulle n'est pas inscrit comme encaissement de ZEYNA. Les règles de preuve permettant de marquer cette échéance payée et les contrôles éventuels sont à fixer.

## 6. Caution dans ADM-12, ADM-13 et ADM-14

### Entrée dans les lieux
1. ZEYNA reçoit les montants de caution exigibles selon le régime et l'échéancier applicables, en distinguant caution de base et marge ZEYNA.
2. Chaque règlement est enregistré et son statut évolue.
3. À l'entrée dans les lieux et aux échéances applicables, ZEYNA reverse au bailleur la part de caution de base qui lui revient.
4. Les montants, composantes et dates sont conservés dans la fiche et le registre.

### Sortie et retenue
1. La sortie du locataire est constatée.
2. Le bailleur peut proposer une retenue avec montant, motif et justificatifs (par exemple photos).
3. ZEYNA examine la retenue.
4. ZEYNA valide ou refuse la retenue ; la décision et son auteur sont historisés.
5. Le montant à restituer est calculé à partir de la caution de base revenant à l'étudiant, diminuée des retenues acceptées. La marge ZEYNA sur caution est exclue de la restitution conformément à DEC-059. Le calcul final doit aussi respecter le régime juridique applicable.

### Remise et restitution
1. Le bailleur remet à ZEYNA le montant net dû à l'étudiant.
2. ZEYNA constate la réception et l'enregistre.
3. ZEYNA restitue le montant à l'étudiant.
4. Les mouvements, dates, modes, preuves et états sont consignés dans ADM-14 et ADM-13.

## 7. Contrôles et règles de cohérence

- Un paiement enregistré doit être lié à une location et à un type de mouvement.
- Le montant reçu, le montant reversé et la marge doivent être distincts ; ils ne doivent pas être additionnés deux fois.
- Une même réception ne doit pas pouvoir être enregistrée deux fois par erreur ; les règles d'idempotence et de correction doivent être définies.
- Une opération de reversement ne peut être considérée comme terminée sans une preuve ou une confirmation conforme à la procédure retenue.
- Les cautions ne peuvent jamais être traitées comme un loyer ou comme une marge de loyer.
- La marge de caution est distincte de la marge de loyer ; les deux montants doivent être enregistrés et suivis séparément.
- La marge sur caution est conservée par ZEYNA et n'est pas incluse dans la restitution à l'étudiant, selon DEC-059.
- Selon DEC-076, les parcours financiers restent inclus dans la V1.0 ; aucune collecte, détention, transfert, reversement ou restitution réelle de fonds n'est activable en production avant les validations d'OPEN-045. Les essais préalables sont limités à un environnement hors production et à des données fictives.
- La restitution ne peut être finalisée avant la décision sur les retenues et la réception de la remise du bailleur.
- Les mouvements corrigés ou annulés restent traçables ; aucune écriture historique n'est écrasée sans piste d'audit.
- Les accès à la saisie, à la validation et à la consultation doivent être limités selon les responsabilités internes.

## 8. Points ouverts

- OPEN-028 : échéances, prorata, calendrier et retards.
- OPEN-029 : preuve, saisie, correction et annulation des paiements.
- OPEN-030 : preuve et délais de reversement.
- OPEN-031 : suivi des loyers à marge nulle.
- OPEN-032 : encaissement et reversement de caution.
- OPEN-033 : retenues et justificatifs.
- OPEN-034 : remise et restitution finale.
- OPEN-042 : habilitations et séparation des tâches.
- OPEN-045 : validations juridiques et comptables préalables.
- OPEN-019 : régime juridique de la caution et assiette de sa marge.
- FIN-OPEN-02 : résolu par DEC-076 ; les parcours restent inclus, les mouvements réels sont bloqués en production avant OPEN-045.

## 9. Critères d'acceptation provisoires

- La règle de routage du loyer dépend de la marge.
- Un loyer à marge nulle n'est pas inscrit comme encaissement ZEYNA.
- La caution passe toujours par ZEYNA.
- La marge appliquée à la caution est distincte de la marge mensuelle du loyer et n'est pas restituée à l'étudiant (DEC-059).
- Le formulaire enregistre le type, le montant, la date, le mode et la référence lorsqu'elle existe.
- Le registre distingue encaissements, reversements, cautions détenues et restitutions.
- Les retenues sont proposées par le bailleur et décidées par ZEYNA.
- La restitution suit la séquence bailleur → ZEYNA → étudiant.
- Toute opération peut être auditée par les rôles autorisés.
- Les parcours financiers restent dans le périmètre V1.0, mais aucun mouvement réel de fonds n'est activé en production avant validation juridique, comptable, fiscale et réglementaire (OPEN-045 / DEC-076).
- Les essais antérieurs à cette validation utilisent un environnement hors production et des données fictives uniquement.
