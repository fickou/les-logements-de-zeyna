# Points métier et fonctionnels à arbitrer

**Date de mise à jour :** 21 décembre 2026
**Statut :** registre initial — les points ci-dessous doivent être clarifiés ou explicitement reportés.

Les sujets sont repris de la documentation Figma et de l'analyse fonctionnelle. Leur présence dans ce registre ne signifie pas qu'une option est déjà retenue.

| ID | Sujet | Question / décision attendue | Impact principal | État |
|---|---|---|---|---|
| `OPEN-001` | Périmètre d'une demande | La plateforme gère-t-elle seulement des demandes de visite, ou aussi une demande de location distincte ? | Parcours, statuts, données, API | À arbitrer |
| `OPEN-002` | Connexion par profil | Quel est le parcours de connexion des étudiants, bailleurs et membres de l'équipe ZEYNA ? La maquette ne montre pas d'écran de connexion administrateur. | Authentification, RBAC, UX | À spécifier |
| `OPEN-003` | Refus et correction d'annonce | Quels motifs sont définitifs et quelles transitions suivent une demande de correction ou un refus ? | Workflow des annonces, notifications | À valider |
| `OPEN-004` | Refus / suspension bailleur | Quels états, notifications, possibilités de recours et effets sur les annonces suivent un refus ou une suspension ? | Comptes, annonces, sécurité | À spécifier |
| `OPEN-005` | Marge et encaissement | Préciser les règles de calcul et de ventilation de la marge, les justificatifs, les modalités d'encaissement/reversement et le cadre juridique applicable. Le circuit conditionnel des loyers est fixé par `DEC-003`. | Finance, contrats, conformité | Partiellement décidé — bloquant avant activation réelle des flux financiers |
| `OPEN-006` | Caution | Définir la remise, la détention, les éventuelles retenues, la restitution et les justificatifs requis. Le passage systématique par ZEYNA est fixé par `DEC-003`. | Locations, finance, audit | Partiellement décidé — détails à spécifier |
| `OPEN-007` | Avis après visite | Quelle variante de l'écran « Visite effectuée » est retenue et quelles conséquences a l'avis étudiant ? | Visites, UX, données | À arbitrer |
| `OPEN-008` | Contacts et disponibilité | Quels téléphone, e-mail, horaires et délais de réponse officiels doivent être affichés ? | Site public, notifications | À fournir |
| `OPEN-009` | Responsive back-office | Quels modules administratifs doivent être opérables sur tablette et mobile, et quelles actions peuvent rester desktop-only ? | UX, périmètre responsive | À arbitrer |
| `OPEN-010` | Rôles internes ZEYNA | Quels sous-rôles sont nécessaires (administrateur, gestionnaire, opérateur financier, etc.) et quelles permissions leur associer ? | RBAC, audit, sécurité | À modéliser |
| `OPEN-011` | Démarche étudiant | Quelle action le bouton « Poursuivre ma démarche » doit-il déclencher ? | Parcours étudiant, état de demande | À définir |
| `OPEN-012` | Contacts d'une demande | Quel comportement exact est attendu pour le champ Nom vide dans la fiche logement desktop ? | Formulaire public | À corriger dans Figma / spécification |
| `OPEN-013` | Modalités de médiation ZEYNA | La médiation obligatoire entre étudiant et bailleur sera-t-elle réalisée manuellement, automatiquement par la plateforme, ou de manière mixte ? Quels canaux seront utilisés et quelles coordonnées seront visibles par chaque partie ? | Processus opérationnel, messagerie, notifications, confidentialité, modèle de données | À spécifier |
| `OPEN-014` | Circuit financier du loyer et de la caution | Préciser les modalités opérationnelles et justificatifs du circuit décidé : loyer via ZEYNA si une marge est appliquée, loyer directement au bailleur sans marge, caution toujours via ZEYNA. | Paiements, reversements, cautions, contrats, conformité juridique et comptable | Principe décidé — détails à spécifier (`DEC-003`) |
| `OPEN-015` | Sécurité du rattachement par code e-mail | Définir les critères techniques du comportement suspect persistant, les rôles ZEYNA autorisés à consulter les journaux et vérifier les obligations légales/réglementaires de conservation. Les seuils de CAPTCHA, suspensions après récidive et conservation standard de 90 jours sont décidés par `DEC-009` et `DEC-010`. Les procédures d'adresse inaccessible/modifiée et les demandes multiples restent à définir. | Authentification, sécurité, rattachement des demandes, journaux et conformité | Partiellement décidé (`DEC-005` à `DEC-010`) — précisions restantes avant production |
| `OPEN-016` | Justificatifs du bailleur | Quelles pièces précises, règles de validité et vérifications juridiques appliquer à chaque situation prévue par `DEC-011` (propriétaire, titulaire d'un droit permettant la location, représentant mandaté) ? | Conformité, gestion des bailleurs, lutte contre les annonces frauduleuses, protection des données | Principe décidé — détails juridiques à confirmer |
| `OPEN-017` | Délais de modération des annonces | Préciser le calendrier de référence des jours ouvrables, les canaux de notification des retards et le niveau de détail du suivi bailleur. Les objectifs de prise en charge, de décision, de relance et d'escalade sont fixés par `DEC-012`. | Exploitation, expérience bailleur, notifications | Délais cibles décidés — précisions opérationnelles restantes |
| `OPEN-018` | Règles techniques des photos | Préciser les profils techniques de redimensionnement, les formats et niveaux de compression finaux ainsi que les modalités d'échantillonnage/modération. Les limites de nombre, poids, dimensions, formats acceptés et principes de fidélité sont fixés par `DEC-013`. | Stockage, performance, modération des médias, qualité catalogue | Règles fonctionnelles décidées — détails techniques restants |
| `OPEN-019` | Méthode de contrôle des prix | Préciser la collecte, le dédoublonnage, la gouvernance et la mise à jour du référentiel, les critères pondérés de comparabilité, le traitement des loyers anormalement bas et la validation juridique détaillée des régimes de caution. La méthode statistique, les seuils d'alerte et le principe d'un contrôle juridique distinct de la caution sont fixés par `DEC-014`. | Modération, prix, marge, transparence, conformité | Méthode de principe décidée — précisions opérationnelles et juridiques restantes |
| `OPEN-020` | Correction, refus et conservation de l'historique | Préciser la durée de conservation des versions, justificatifs, photos, décisions et journaux, les rôles habilités et les modalités d'archivage/effacement. Les règles métier de correction, de refus, de nouvel identifiant et de versionnement sont fixées par `DEC-015`. | Cycle de vie des annonces, versionnement, expérience bailleur, protection des données | Règles métier décidées — gouvernance de conservation restante |
| `OPEN-021` | Modification d'une annonce publiée | Lorsqu'un prix change et que l'annonce repasse en vérification, reste-t-elle visible ? Quelles autres modifications déclenchent une nouvelle vérification ? | Publication, catalogue public, modération, historique des prix | À arbitrer |

## Décisions liées

- `DEC-001` — un même compte ne peut pas cumuler les profils opérationnels étudiant et bailleur. Voir [`../01-cadrage/decision-log.md`](../01-cadrage/decision-log.md).
- `DEC-002` — tous les échanges entre étudiant et bailleur passent obligatoirement par ZEYNA dans les deux sens. Voir [`../01-cadrage/decision-log.md`](../01-cadrage/decision-log.md).
- `DEC-003` — le paiement du loyer passe par ZEYNA si une marge est appliquée ; sans marge, il est payé directement au bailleur ; la caution passe toujours par ZEYNA. Voir [`../01-cadrage/decision-log.md`](../01-cadrage/decision-log.md).
- `DEC-004` — un visiteur non connecté peut soumettre une demande de visite ; sa demande peut ensuite être rattachée à son compte étudiant après vérification. Voir [`../01-cadrage/decision-log.md`](../01-cadrage/decision-log.md).
- `DEC-005` — le rattachement est déclenché après validation d'un code envoyé à l'adresse e-mail enregistrée sur la demande ; ce contrôle prouve la possession de cette adresse, pas l'identité civile.
- `DEC-006` — le code de vérification par e-mail est valable cinq minutes à compter de son émission.
- `DEC-007` — chaque code autorise au maximum cinq tentatives de saisie ; après cinq saisies incorrectes, il est invalidé.
- `DEC-008` — le délai minimal entre deux émissions est de 60 secondes ; trois codes maximum peuvent être envoyés en 15 minutes (blocage de 30 minutes après atteinte du seuil) et dix en 24 heures glissantes. Les contrôles anti-automatisation et la confidentialité des réponses sont également définis.
- `DEC-009` — un CAPTCHA est déclenché à partir de la sixième demande de code en dix minutes depuis une même IP vers plusieurs adresses e-mail ; un échec suspend les demandes pendant quinze minutes pour la session concernée. Voir [`../01-cadrage/decision-log.md`](../01-cadrage/decision-log.md).
- `DEC-010` — un deuxième échec CAPTCHA en 24 heures suspend les demandes de code de la session pendant une heure ; les demandes suivantes exigent un CAPTCHA pendant 24 heures en cas de comportement suspect persistant. Les journaux de sécurité sont conservés 90 jours sous réserve des obligations applicables.
- `DEC-011` — avant publication, ZEYNA vérifie que le bailleur est propriétaire, titulaire d'un droit permettant la mise en location ou représentant disposant d'un mandat écrit et vérifiable. Les justificatifs et la portée des droits doivent être examinés selon chaque situation ; les détails juridiques restent à confirmer.
- `DEC-012` — confirmation automatique immédiate du dépôt, prise en charge sous un jour ouvrable, décision sous deux jours ouvrables après réception d'un dossier complet, et nouvelle vérification sous deux jours ouvrables après resoumission. Des relances internes et une escalade sont prévues ; les délais sont suspendus pendant l'attente de pièces ou d'une vérification externe. Aucun retard ne provoque une publication automatique.
- `DEC-013` — trois à quinze photos par annonce, formats JPEG/JPG ou PNG, 8 Mo maximum par photo et dimensions minimales de 1 000 × 700 pixels (grand côté × petit côté). Les photos doivent être fidèles au logement ; leur orientation peut être corrigée et leurs métadonnées personnelles supprimées. La plateforme génère des variantes optimisées sans modifier artificiellement le contenu représenté.
- `DEC-014` — contrôle du loyer par comparaison de logements similaires et médiane lorsque cinq références au moins existent, avec priorité aux données des 90 derniers jours ; seuils d'alerte à +25 % et +40 % au-dessus de la médiane, sans refus automatique. Le prix analysé est celui demandé par le bailleur avant marge ZEYNA. La caution est examinée séparément au regard du régime juridique du bail ; les situations non clarifiées, notamment au-delà de 500 000 FCFA, nécessitent une validation juridique.
- `DEC-015` — une correction conserve l'identifiant de l'annonce et chaque resoumission crée une version immuable. Un refus clôt l'annonce ; toute nouvelle proposition crée une nouvelle annonce avec un nouvel identifiant et repasse par tous les contrôles. Les versions, décisions, motifs, notifications, photos et justificatifs soumis doivent être historisés, avec séparation des notes internes. Les durées de conservation et droits d'accès restent à définir.


## Questions spécifiques au processus de visite

Le détail du processus figure dans [Processus métier — Demande et organisation d'une visite](./processus-demande-visite.md). Les lignes indiquées comme décidées renvoient au journal des décisions ; les autres restent ouvertes.

| Référence | Question | Impact principal | État |
|---|---|---|---|
| `VIS-OPEN-01` | Un visiteur non connecté peut soumettre une demande de visite ; sa demande peut ensuite être rattachée à son compte étudiant après vérification. | Création de demande sans compte, rattachement ultérieur | Décidé — `DEC-004` |
| `VIS-OPEN-02` | Les préférences de créneaux sont-elles saisies dès la demande ou proposées seulement après la réponse du bailleur ? | Données et séquence de médiation | À arbitrer |
| `VIS-OPEN-03` | Le bailleur peut-il refuser une demande sans proposer de créneau, et quels motifs peuvent être communiqués ? | Issues, motifs, notifications | À arbitrer |
| `VIS-OPEN-04` | Qui confirme qu'une visite a réellement eu lieu ? | Statut, preuve, réclamations | À arbitrer |
| `VIS-OPEN-05` | Quels délais de réponse et de relance ZEYNA applique-t-elle au bailleur ? | Exploitation, notifications, SLA | À arbitrer |
| `VIS-OPEN-06` | Quelles règles s'appliquent aux annulations par l'étudiant ou le bailleur, notamment après confirmation ? | Transitions et notifications | À arbitrer |
| `VIS-OPEN-07` | Le retour post-visite est-il facultatif ou obligatoire, visible par le bailleur et modifiable ? | Confidentialité, clôture, expérience étudiant | À arbitrer |
| `VIS-OPEN-08` | Après une visite positive, l'étudiant soumet-il une demande de location distincte ? | Parcours location, entités et contrats | À arbitrer — lié à OPEN-001 |
| `VIS-OPEN-09` | Combien de demandes actives un étudiant peut-il avoir pour un même logement, et une demande peut-elle couvrir plusieurs visiteurs ? | Doublons, cardinalités et capacité | À arbitrer |
| `VIS-OPEN-10` | Quels membres ZEYNA peuvent consulter, traiter, réaffecter ou clôturer une demande ? | RBAC, confidentialité, audit | À arbitrer — lié à OPEN-010 |
| `VIS-OPEN-11` | Quels critères techniques définissent un comportement suspect persistant, quels rôles ZEYNA peuvent consulter les journaux et quelles obligations légales ou réglementaires de conservation doivent être vérifiées ? Les suspensions et la conservation standard de 90 jours sont décidées par DEC-009 et DEC-010. Les procédures d'adresse inaccessible/modifiée et de demandes multiples restent à définir. | Sécurité du rattachement, gouvernance des journaux, conformité et accès aux demandes | Partiellement décidé (`DEC-005` à `DEC-010`) — précisions restantes avant production (`OPEN-015`) |

## Questions spécifiques au processus de publication d'une annonce

Le détail du processus figure dans [Processus métier — Dépôt, vérification et publication d'une annonce](./processus-publication-annonce.md). Les sujets déjà représentés dans Figma sont documentés ; les questions ci-dessous restent à arbitrer.

| Référence | Question | Impact principal | État |
|---|---|---|---|
| `OPEN-016` | Quelles pièces précises et vérifications juridiques appliquer pour établir la qualité de propriétaire, la portée d'un autre droit ou la validité d'un mandat, conformément à `DEC-011` ? | Éligibilité du bailleur, confiance, conformité | Principe décidé — détails juridiques à confirmer |
| `OPEN-017` | Quel calendrier de jours ouvrables, quels canaux de notification des retards et quel niveau de suivi afficher au bailleur pour appliquer `DEC-012` ? | Exploitation, relances, notifications | Délais cibles décidés — précisions opérationnelles restantes |
| `OPEN-018` | Quels profils de redimensionnement, formats et niveaux de compression finaux et modalités d'échantillonnage/modération appliquer pour mettre en œuvre `DEC-013` ? | Upload, stockage, modération, performance | Règles fonctionnelles décidées — détails techniques restants |
| `OPEN-019` | Comment organiser la collecte, le dédoublonnage et l'actualisation des références, les critères de comparaison pondérés et la validation juridique détaillée des cautions conformément à `DEC-014` ? | Contrôle des prix, marge, transparence | Méthode de principe décidée — précisions restantes |
| `OPEN-020` | Quelle durée de conservation appliquer aux versions, photos, justificatifs, décisions et journaux ; quels rôles peuvent consulter chaque élément et selon quelles règles d'archivage ou d'effacement ? Les règles fonctionnelles sont fixées par `DEC-015`. | Historique, gouvernance des données, confidentialité | Règles métier décidées — gouvernance de conservation restante |
| `OPEN-021` | Quelle est la visibilité d'une annonce publiée lorsqu'un changement de prix la renvoie en vérification ? Quelles autres modifications déclenchent ce retour ? | Catalogue public, modération, historique | À arbitrer |

## Règle de gestion du registre

Chaque arbitrage doit être reporté dans `decision-log.md` avec une référence `DEC-NNN`, sa date, son contexte, la décision et ses conséquences. Une question ne doit pas être supprimée silencieusement : son état doit être mis à jour (`Décidée`, `Reportée`, `Hors périmètre` ou `À arbitrer`).
