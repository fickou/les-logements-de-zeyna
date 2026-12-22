# Points à arbitrer — MVP V1.0 de ZEYNA

**Référence :** OPEN-MVP-001  
**Périmètre :** PER-MVP-001 / DEC-049  
**Règle :** ce registre ne conserve que les questions qui peuvent influencer les écrans ou les parcours retenus dans Figma pour la V1.0. Les fonctions reportées ne font pas l'objet de spécifications détaillées dans ce dépôt.

## 1. Questions générales du MVP

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| OPEN-002 | Connexion ZEYNA | Quel écran et quel parcours de connexion sont prévus pour les membres ZEYNA, le prototype ne présentant pas clairement tous les états ? | Accès back-office |
| OPEN-003 | Motifs de modération | Quels libellés et motifs doivent être proposés pour une correction ou un refus d'annonce, en cohérence avec DEC-015 à DEC-017 ? | Bailleur, modération |
| OPEN-004 | Compte bailleur | Les effets principaux du refus et de la suspension sont décidés par DEC-050 à DEC-052. Restent les motifs normalisés, habilitations, notifications, conditions de réactivation et modalités de réexamen encore ouvertes. | Espace bailleur, back-office |
| OPEN-008 | Coordonnées ZEYNA | Quels téléphone, adresse e-mail et horaires officiels afficher dans les pages publiques et les notifications ? | Site public |
| OPEN-009 | Responsive back-office | Quelles actions du back-office doivent être pleinement opérables sur tablette et mobile selon les écrans Figma disponibles ? | Responsive |
| OPEN-010 | Habilitations internes | Quelles permissions minimales distinguent les membres ZEYNA qui traitent les bailleurs, annonces et visites ? La V1.0 privilégie un modèle simple plutôt qu'une matrice de rôles avancée. | Sécurité, back-office |
| OPEN-012 | Formulaire de demande de visite | Quel comportement appliquer si le champ de nom ou une autre donnée requise est vide dans la fiche logement ? | Formulaire public |
| OPEN-013 | Médiation ZEYNA | Quels canaux manuels sont utilisés par ZEYNA pour recevoir et relayer les réponses (e-mail, téléphone ou autre canal réellement disponible), et quelles coordonnées sont visibles ? | Organisation des visites |
| OPEN-015 | Rattachement e-mail | Quelles procédures appliquer à une adresse inaccessible ou modifiée et à plusieurs demandes associées à une même adresse ? Les contrôles de code et de sécurité de base suivent DEC-005 à DEC-010. | Inscription, sécurité |
| OPEN-016 | Droit à proposer un logement | Quelles preuves et quel contrôle manuel appliquer aux situations de propriétaire, de titulaire d'un droit ou de représentant ? En V1.0, l'application conserve le résultat du contrôle, sans dépôt de pièces sensibles. | Validation bailleur |
| OPEN-017 | Délais de modération | Comment appliquer concrètement les objectifs de prise en charge et de décision de DEC-012 (calendrier des jours ouvrables et suivi manuel) ? | Traitement des annonces |
| OPEN-018 | Photos d'annonce | Quels profils techniques définitifs de redimensionnement et de compression utiliser pour les variantes d'affichage prévues par DEC-013 ? | Dépôt et catalogue |
| OPEN-019 | Contrôle du prix | Quelles sources et quels critères simples permettent à ZEYNA d'appliquer manuellement la méthode de contrôle prévue par DEC-014 lorsque les références sont limitées ? | Publication d'annonce |
| OPEN-020 | Conservation et accès | Quelles durées et quels accès appliquer aux photos, versions d'annonces, décisions et journaux minimaux du MVP ? | Données, confidentialité |
| OPEN-021 | Modification d'une annonce publiée | Quels champs publics déclenchent une nouvelle vérification et quels états présenter dans l'interface lors d'une modification ? Les principes sont fixés par DEC-016. | Bailleur, catalogue |

## 2. Questions restantes sur les visites

| Référence | Sujet | Question restante | Impact |
|---|---|---|---|
| VIS-OPEN-02 | Préférences de créneaux | Le demandeur indique-t-il ses disponibilités dès l'envoi, ou répond-il seulement aux créneaux proposés par ZEYNA après la réponse du bailleur ? | Formulaire, médiation |
| VIS-OPEN-03 | Motifs de refus | La possibilité de refus sans créneau, le motif obligatoire et le contrôle/relai par ZEYNA sont décidés par DEC-053. Restent la liste simple des motifs et les formulations communicables à l'étudiant. | Refus, notifications |
| VIS-OPEN-06 | Annulation | Quels comportements minimum appliquer lorsqu'un étudiant ou un bailleur annule, notamment après confirmation d'un créneau ? | États et notifications |
| VIS-OPEN-09 | Demandes multiples | Quelle règle simple appliquer aux demandes simultanées d'un même étudiant pour un même logement, et une demande concerne-t-elle un seul visiteur ? | Doublons, données |
| VIS-OPEN-10 | Traitement par ZEYNA | Quelles permissions minimales permettent à un membre ZEYNA de consulter, traiter ou clôturer une demande ? À coordonner avec OPEN-010. | Back-office |

**Suivi opérationnel V1.0 :** les demandes de visite sont suivies manuellement par ZEYNA. Aucun délai automatique, relance automatique ou escalade avancée n'est requis par défaut. Le silence d'un bailleur ne vaut ni refus ni confirmation.

## 3. Décisions déjà appliquées

- DEC-001 et DEC-002 — profils et intermédiation.
- DEC-004 à DEC-010 — demande sans compte et rattachement sécurisé.
- DEC-011 à DEC-017 — contrôle et publication des annonces.
- DEC-018 — séparation entre la demande de visite et toute démarche ultérieure ; la V1.0 s'arrête à la confirmation du rendez-vous.
- DEC-036 à DEC-038 — unicité de publication et structure de l'offre immobilière.
- DEC-049 à DEC-053 — périmètre MVP, compte bailleur et refus d'une demande de visite.

## 4. Questions de cohérence Figma–modèle de données

Ces points concernent les champs visibles ou les actions des écrans V1.0. Ils doivent être résolus avant de figer le MCD et le MLD ; ils ne justifient pas l'ajout de fonctions hors MVP.

| Référence | Écrans | Question à résoudre | Impact | État |
|---|---|---|---|---|
| DATA-OPEN-01 | PUB-03 / AUTH-02 | DEC-005 exige l'e-mail pour rattacher une demande de visite, mais PUB-03 affiche nom, téléphone et message sans champ e-mail. Faut-il ajouter le champ à Figma ? | Demande visite, rattachement | À résoudre avant MLD |
| DATA-OPEN-02 | PRO-01 / PRO-02 | L'e-mail du candidat bailleur est facultatif, tandis que PRO-02 demande un « identifiant » sans préciser s'il s'agit de l'e-mail, du téléphone ou d'un nom d'utilisateur. | Compte bailleur, activation, unicité | À résoudre avant MLD |
| DATA-OPEN-03 | PUB-03 / BAI-04 | La fiche publique affiche les charges et la durée minimale, mais les quatre étapes de dépôt BAI-04 ne montrent pas de champs correspondants. | Version d'annonce, formulaire de dépôt | À résoudre avant de modéliser ces champs |
| DATA-OPEN-04 | BAI-04 | DEC-037 distingue le bâtiment de l'unité locative, mais BAI-04 ne montre pas de référence explicite d'unité. | Logement, bâtiment, unicité | À confirmer avant MLD |
| DATA-OPEN-05 | BAI-03 / LOC-02 / ADM-06 | Les écrans présentent plusieurs créneaux et des actions successives côté bailleur, ZEYNA et étudiant. Quel est l'ordre exact de proposition, sélection et confirmation ? | Créneaux et statuts de visite | À confirmer avant MLD |
| DATA-OPEN-06 | PRO-01 / ADM-04 | DEC-051 autorise plusieurs demandes successives après un refus. Comment reconnaître qu'elles concernent le même candidat et conserver leur historique, alors qu'aucun compte bailleur n'est nécessaire avant acceptation ? | Identité du candidat, demandes successives, historique | À résoudre avant MLD |

## 5. Règle de gestion

Un point ne bloque que le parcours du MVP auquel il s'applique. Si la maquette ne prévoit pas un écran ou une action et que cette fonction n'est pas nécessaire au parcours, elle n'est pas ajoutée pour combler le vide. Les décisions validées sont conservées dans le journal des décisions ; les éléments non nécessaires au MVP sont retirés du registre actif.
