# Processus des paiements, loyers et cautions

**Référence :** SPEC-FIN-001  
**Version :** 1.0 — spécification initiale à compléter  
**Date :** 22 décembre 2026  
**Écrans :** ADM-12, ADM-13 et ADM-14  
**Décisions :** DEC-014, DEC-054

## 1. Objectif

Décrire les flux financiers visibles dans Figma : prix et marge du loyer, encaissement et reversement du loyer, caution encaissée par ZEYNA, mouvements associés à la fin de location et restitution de la caution. Ce processus est inclus dans le MVP.

Les opérations de production restent conditionnées à une validation juridique, comptable, fiscale et réglementaire préalable (OPEN-045).

## 2. Règles fondamentales

### 2.1 Loyer et marge

Le prix présenté à l'étudiant est constitué du montant revenant au bailleur et de la marge ZEYNA.

- **Marge positive sur le loyer :** l'étudiant paie ZEYNA. ZEYNA enregistre l'encaissement, distingue la marge et le montant dû au bailleur, puis reverse au bailleur sa part sans délai selon le principe illustré dans Figma.
- **Marge nulle sur le loyer :** l'étudiant paie directement le bailleur. Ce flux n'est pas un encaissement ZEYNA et ne figure pas dans le registre ADM-14. Le suivi locatif doit cependant conserver l'information de paiement nécessaire pour représenter l'échéance et son état.

La marge est distincte du loyer de base demandé par le bailleur. Les règles de contrôle du prix de publication suivent DEC-014.

### 2.2 Caution

- La caution passe toujours par ZEYNA, quelle que soit la marge appliquée au loyer.
- ZEYNA encaisse la caution puis la reverse au bailleur à l'entrée dans les lieux.
- À la sortie, le bailleur peut proposer des retenues motivées et justifiées.
- ZEYNA examine chaque retenue et décide de la valider ou de la refuser.
- Le bailleur remet à ZEYNA le montant destiné à être restitué à l'étudiant.
- ZEYNA restitue ensuite à l'étudiant le montant net dû, hors marge non restituable et après retenues validées, selon la règle et le calcul confirmés dans Figma.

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
- répartition entre montant à reverser au bailleur et marge ZEYNA.

La maquette indique qu'une tâche de reversement au bailleur est créée à l'enregistrement du paiement. Le mécanisme réel d'exécution et de confirmation du reversement reste à préciser.

## 5. Suivi des loyers dans ADM-12

La fiche de location présente les échéances et, pour chacune, le montant, le mode, la date de réception, le montant/date de reversement et l'état. Les retards sont signalés.

Un loyer payé directement au bailleur lorsque la marge est nulle n'est pas inscrit comme encaissement de ZEYNA. Les règles de preuve permettant de marquer cette échéance payée et les contrôles éventuels sont à fixer.

## 6. Caution dans ADM-12, ADM-13 et ADM-14

### Entrée dans les lieux
1. La caution due est reçue par ZEYNA.
2. Le paiement est enregistré et son statut évolue.
3. Au moment de la confirmation de l'entrée, la caution est reversée au bailleur selon la règle montrée.
4. Les montants et dates sont conservés dans la fiche et le registre.

### Sortie et retenue
1. La sortie du locataire est constatée.
2. Le bailleur peut proposer une retenue avec montant, motif et justificatifs (par exemple photos).
3. ZEYNA examine la retenue.
4. ZEYNA valide ou refuse la retenue ; la décision et son auteur sont historisés.
5. Le montant à restituer est calculé à partir de la caution, des éléments de marge applicables et des retenues acceptées.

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
- Les cautions ne peuvent jamais être traitées comme un loyer ou une marge de loyer.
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

## 9. Critères d'acceptation provisoires

- La règle de routage du loyer dépend de la marge.
- Un loyer à marge nulle n'est pas inscrit comme encaissement ZEYNA.
- La caution passe toujours par ZEYNA.
- Le formulaire enregistre le type, le montant, la date, le mode et la référence lorsqu'elle existe.
- Le registre distingue encaissements, reversements, cautions détenues et restitutions.
- Les retenues sont proposées par le bailleur et décidées par ZEYNA.
- La restitution suit la séquence bailleur → ZEYNA → étudiant.
- Toute opération peut être auditée par les rôles autorisés.
- Aucun flux réel de collecte de fonds n'est activé avant validation juridique/comptable.
