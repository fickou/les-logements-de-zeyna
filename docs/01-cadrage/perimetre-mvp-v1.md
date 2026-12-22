# Périmètre produit — ZEYNA V1.0 (MVP)

**Référence :** PER-MVP-001  
**Version :** 2.2 — clarification du périmètre financier et de son activation (DEC-076)  
**Date :** 22 décembre 2026  
**Statut :** Périmètre élargi accepté conformément à DEC-054  
**Décisions de référence :** DEC-049 (cadrage initial, remplacé sur le périmètre) / DEC-054  
**Branche de travail :** `docs/visit-request-workflow`

> La V1.0 prend en compte tous les écrans fonctionnels présents dans les pages Desktop, Tablette et Mobile de Figma. L'inventaire de référence est [FIGMA-INV-001](./inventaire-ecrans-figma-v1.md). Les parcours incomplets restent dans le MVP et deviennent des sujets de spécification ; ils ne sont pas exclus au motif qu'un prototype est absent ou inachevé.

## 1. Objectif

La V1.0 doit fournir la plateforme ZEYNA telle qu'elle est représentée dans la maquette complète, depuis la découverte d'un logement jusqu'à la demande et la gestion d'une location, au suivi des loyers et cautions, au traitement des réclamations et au retour post-visite. ZEYNA reste l'intermédiaire obligatoire entre étudiant et bailleur.

## 2. Règles de cadrage

- **Exhaustivité des écrans :** aucun écran fonctionnel Figma ni aucun état associé ne peut être supprimé du MVP sans une nouvelle décision explicite du porteur du projet.
- **Traçabilité :** chaque écran est relié à un acteur, un cas d'utilisation, un processus, des règles, des données et des tests.
- **Lacunes explicites :** les écrans non reliés, les parcours incomplets et les formulaires manquants sont recensés comme points de conception à résoudre.
- **Aucune invention silencieuse :** une interaction non définie ne devient pas automatiquement une règle métier ; elle est arbitrée avant implémentation.
- **Opérations manuelles possibles :** lorsque Figma prévoit un traitement par ZEYNA (par exemple réception de réclamation par WhatsApp ou téléphone), le MVP peut enregistrer une saisie opérateur sans construire un canal externe non représenté.
- **Responsive :** les écrans disponibles pour chaque appareil sont obligatoires. Les pages absentes d'une déclinaison doivent recevoir une spécification responsive ; elles ne sont pas réputées inexistantes fonctionnellement.
- **Sécurité et conformité :** les flux financiers, le contrat, les données personnelles et les justificatifs doivent respecter les validations juridiques et réglementaires préalables à la production.
- **Simplicité du MVP :** couvrir les écrans Figma ne signifie pas construire un workflow automatisé pour chaque cas particulier. Une vérification ou une opération peut rester manuelle dans le back-office ; ne créer une entité, un écran ou un processus détaillé que si le parcours V1.0 en a réellement besoin. Les cas rares et les capacités d'administration avancées sont reportés.

## 3. Fonctionnalités incluses dans la V1.0

### 3.1 Site public — PUB

- PUB-01 : accueil et accès aux principales rubriques.
- PUB-02 : catalogue, recherche et filtres.
- PUB-03 : fiche détaillée d'un logement, photos, caractéristiques, disponibilité et conditions affichées ; accès à la demande de visite.
- PUB-04 : présentation et informations sur ZEYNA.
- PUB-05 : formulaire général de contact avec états d'erreur et de confirmation.
- PUB-06 : menu mobile.

### 3.2 Authentification — AUTH

- AUTH-01 : connexion et état d'erreur.
- AUTH-02 : inscription étudiant, état d'erreur et rattachement d'une demande de visite antérieure après contrôle de l'adresse e-mail.
- Activation et authentification des bailleurs validés selon PRO-02.
- Accès sécurisé du personnel ZEYNA au back-office ; l'écran de connexion interne absent de Figma est une lacune à spécifier.

### 3.3 Espace étudiant — LOC

- LOC-00 : confirmation d'une demande de visite sans compte.
- LOC-01 : liste des demandes et état vide.
- LOC-02 : détail et suivi des demandes, créneaux proposés/confirmés, autre moment, annulation, indisponibilité, attente, visite effectuée et avis post-visite.
- LOC-03 : profil étudiant.
- LOC-04 : menu mobile étudiant.
- Démarche explicite de demande de location après une visite lorsque l'étudiant souhaite poursuivre. Cette démarche ne découle jamais automatiquement de la visite ou d'un avis (DEC-018). L'écran d'entrée correspondant reste à concevoir, car il n'est pas identifié dans les artboards recensés.

### 3.4 Demande bailleur et espace bailleur — PRO / BAI

- PRO-01 : demande pour devenir bailleur et états envoyée/erreur.
- PRO-02 : activation de l'espace.
- BAI-01 : liste des logements, états et liste vide.
- BAI-02 : demandes de visite reçues par l'intermédiaire de ZEYNA.
- BAI-03 : détail d'une demande reçue, disponibilités, autres créneaux, réponse, refus et relance.
- BAI-04 : création d'annonce en quatre étapes, brouillon, photos, récapitulatif, soumission.
- BAI-05 : profil bailleur.
- BAI-06 : menu mobile.
- Consultation et gestion des informations de location et réponses transmises à ZEYNA lorsqu'un parcours le prévoit ; aucune communication directe avec l'étudiant n'est créée.

### 3.5 Back-office ZEYNA — ADM

- ADM-00 : tableau de bord et état « rien à traiter ».
- ADM-01 : liste des logements.
- ADM-02 : contrôle, tarification/marge, publication, demande de correction, refus et motifs.
- ADM-03 : liste des comptes bailleurs.
- ADM-04 : dossier, validation, refus, fiche active et suspension du bailleur.
- ADM-05 : liste et états de chargement, vide, erreur, recherche/filtre et relance de demandes de visite.
- ADM-06 : traitement d'une demande de visite, proposition et confirmation d'envoi des créneaux.
- ADM-07 : modèles de notification, modification et journal d'envoi. WhatsApp et e-mail sont les canaux actifs présentés ; le SMS indiqué « bientôt disponible » n'est pas un canal actif tant qu'il n'est pas décidé et configuré.
- ADM-08 : menu du back-office.
- ADM-09 : liste des demandes de location, validation de la demande et confirmation de l'entrée dans les lieux.
- ADM-10 : liste de réclamations/incidents, recherche, filtres, états vide/chargement/erreur, saisie manuelle d'une réclamation et validation des champs.
- ADM-11 : traitement d'une réclamation, prise en charge, échanges avec les personnes concernées, décision, notes internes et clôture.
- ADM-12 : fiche de location, parties, montant du loyer et de la caution, marge, échéancier, encaissements/reversements visibles, contrat généré et historique.
- ADM-13 : fin de location et restitution de caution, retenues proposées par le bailleur, justificatifs et validation/refus par ZEYNA.
- ADM-14 : suivi des paiements et cautions, enregistrement d'un paiement, filtres, états et mouvements financiers.

### 3.6 Règles financières présentes dans Figma

Les règles ci-dessous doivent être spécifiées sans les remplacer par un circuit générique :

1. **Loyer et marge :** le prix affiché correspond au montant du bailleur augmenté d'une marge ZEYNA définie comme un montant fixe par ZEYNA.
2. **Marge de loyer positive :** l'étudiant paie ZEYNA ; ZEYNA enregistre l'encaissement puis reverse au bailleur la part lui revenant sans délai selon le principe indiqué dans la maquette.
3. **Marge de loyer nulle :** l'étudiant paie directement le bailleur. Ce paiement ne passe pas dans le registre des encaissements ZEYNA et n'est pas suivi comme un mouvement reçu par ZEYNA.
4. **Caution :** la caution passe toujours par ZEYNA, quelle que soit la marge. ZEYNA encaisse la caution puis reverse au bailleur sa part à l'entrée dans les lieux.
5. **Fin de location :** le bailleur peut proposer des retenues motivées et justifiées. ZEYNA les examine et les valide ou les refuse. Le montant hors marge et après retenues acceptées est remis par le bailleur à ZEYNA, puis restitué par ZEYNA à l'étudiant.
6. **Moyens de paiement :** mobile money et espèces sont présentés dans Figma. Le paiement mobile money peut porter une référence de transaction.
7. **Traçabilité :** chaque mouvement enregistré indique la location liée, le type, le montant, la date, le mode, le statut et, lorsqu'applicable, la marge et les montants à reverser.

Ces règles constituent le comportement fonctionnel cible dessiné et restent incluses dans la V1.0. **Conformément à DEC-076, aucun mouvement réel de fonds (collecte, détention, transfert, reversement ou remboursement de loyer/caution) ne peut être activé en production avant validation juridique, comptable, fiscale et réglementaire d'OPEN-045.** Avant cette validation, les essais sont limités à un environnement hors production et à des données fictives, sans mouvement réel. Le régime juridique de la caution et l'assiette de sa marge restent suivis dans OPEN-019 ; la preuve du paiement direct du loyer à marge nulle reste suivie dans OPEN-031.

### 3.7 Contrat de location

- La fiche ADM-12 présente un contrat généré par la plateforme, une date de génération, un statut de signature des deux parties et un téléchargement PDF.
- Le MVP doit spécifier la génération, la version du document, les parties, la conservation, l'accès, le circuit de signature et la preuve de signature.
- Aucun prestataire de signature électronique, mécanisme juridiquement probant ou format contractuel ne doit être supposé choisi sans arbitrage et validation juridique.

### 3.8 Notifications et médiation

- Les notifications représentées dans ADM-07 doivent être gérées par événements, destinataires, modèles, canaux et journaux.
- WhatsApp et e-mail sont présentés comme actifs ; SMS reste inactif/bientôt disponible dans le prototype.
- Les communications entre étudiant et bailleur sont toujours médiatisées par ZEYNA (DEC-002), y compris pendant la demande de location, la location, les paiements, les cautions et les réclamations.
- Les relais manuels doivent être enregistrés afin de reconstituer les échanges, la date, l'auteur, le canal et le résultat.

## 4. Parcours métier à livrer

La V1.0 couvre au minimum les parcours liés aux écrans suivants :

1. Découvrir, rechercher et consulter un logement.
2. Contacter ZEYNA.
3. Demander une visite sans compte, rattacher la demande, organiser le rendez-vous, enregistrer la visite effectuée et recueillir l'avis post-visite.
4. Demander à devenir bailleur, être validé, activer son compte, gérer son profil et ses logements.
5. Créer, modifier, corriger, soumettre, contrôler, tarifer, publier et retirer une annonce.
6. Recevoir et répondre aux demandes de visite par ZEYNA.
7. Initier explicitement une demande de location après visite ; faire examiner la demande par ZEYNA et gérer les issues représentées.
8. Confirmer l'entrée dans les lieux et ouvrir la fiche de location.
9. Générer, faire signer, conserver et permettre le téléchargement du contrat selon un processus juridiquement validé.
10. Spécifier et suivre les loyers et échéances, ainsi que le parcours cible d'encaissement et de reversement ; les mouvements réels restent désactivés en production avant OPEN-045.
11. Spécifier le parcours cible de caution, de sortie, de retenues, de remise et de restitution ; tout mouvement réel reste désactivé en production avant OPEN-045.
12. Recevoir/saisir, instruire, suivre et clôturer les réclamations/incidents reliés à une visite, une annonce ou une location.
13. Gérer les modèles et le journal d'envoi des notifications représentées.
14. Gérer les erreurs, listes vides, chargements, confirmations et états de chaque écran.
15. Rendre utilisables les écrans fonctionnels sur les appareils où ils sont dessinés et spécifier les comportements responsive manquants.

## 5. Lacunes de Figma à résoudre avant l'implémentation

La couverture du MVP n'autorise pas à inventer les flux non définis. Le registre OPEN-MVP-001 doit préciser notamment :

- le formulaire d'entrée d'une demande de location : les écrans ADM-09 existent, mais aucun parcours étudiant complet de demande n'a été recensé ;
- les critères d'éligibilité, les pièces requises, les états, les décisions et la médiation de la demande de location ;
- les données contractuelles, les clauses, le document généré, les signataires, le consentement, la signature et la valeur probante ;
- le processus de création et de gestion des échéances de loyer ;
- le détail des mouvements et des statuts d'encaissement, de reversement, de caution détenue et de restitution ;
- les justificatifs de paiement, références, rapprochement et gestion des erreurs de paiement ;
- la durée, les modalités et les autorisations de conservation des fonds/cautions ;
- le circuit complet de réclamation, les délais, les preuves, les échanges et les critères de clôture ;
- la relation entre la visite effectuée, l'avis post-visite et la demande de location ;
- les permissions internes ZEYNA, la connexion administrateur et les responsables de décision ;
- les comportements Tablette/Mobile pour les écrans ADM-07, ADM-09, ADM-13 et le formulaire ADM-14 non dessinés sur ces pages ;
- les canaux réellement disponibles et la fiabilité des notifications WhatsApp/e-mail.

Un point ouvert bloque le processus auquel il se rapporte, pas l'ensemble du MVP.

## 6. Fonctions non représentées dans Figma

Ne sont pas automatiquement incluses dans le MVP simplement parce qu'elles pourraient être utiles : colocation, moteur de recommandation, scoring avancé, portefeuille financier analytique, rapprochement bancaire automatisé, intégrations de calendrier, application native, campagnes marketing, gestion avancée des accès, paramétrage générique, page de mot de passe oublié, pages légales non dessinées et automatisations d'escalade. Une fonction transversale nécessaire à la sécurité, à la conformité ou au fonctionnement des écrans doit toutefois être spécifiée.

## 7. Exigences transversales

- Authentification et autorisations vérifiées côté serveur.
- Séparation des profils et des responsabilités (DEC-001).
- Médiation ZEYNA obligatoire pour les échanges étudiant/bailleur (DEC-002).
- Protection des données personnelles, des documents contractuels et des pièces justificatives.
- Gestion sécurisée des photos et fichiers téléversés.
- Historique des décisions, changements d'état, messages relayés et mouvements financiers.
- Gestion des erreurs, chargements, états vides et confirmations.
- Responsive cohérent avec le Design System et les artboards disponibles.
- Sauvegardes, restauration testée, journalisation et tests de sécurité.
- Validation juridique/comptable/réglementaire des locations, contrats, paiements, cautions et données personnelles avant production.

## 8. Conditions de sortie

Le MVP peut être livré lorsque :
- tous les écrans et états listés dans FIGMA-INV-001 sont couverts ;
- chaque parcours présent dans Figma est spécifié et testable ;
- chaque lacune de conception a été résolue dans les spécifications ou fait l'objet d'une tâche de conception clairement assignée avant l'implémentation du parcours ;
- les parcours financiers sont spécifiés conformément aux règles approuvées ; toute activation de mouvements réels en production est bloquée tant que les validations juridiques, comptables, fiscales et réglementaires d'OPEN-045 ne sont pas obtenues (DEC-076) ;
- les documents et preuves contractuelles sont gérés de façon validée ;
- les réclamations et avis post-visite suivent des règles claires ;
- les tests couvrent les rôles, statuts, variantes d'erreur, responsive et transitions ;
- les prérequis de conformité et de sécurité sont validés.

## 9. Documents de référence

- [Inventaire exhaustif des écrans Figma](./inventaire-ecrans-figma-v1.md)
- [Analyse fonctionnelle](./analyse-fonctionnelle.md)
- [Matrice des cas d'utilisation](./matrice-cas-utilisation-v1.md)
- [Journal des décisions](./decision-log.md)
- [Points à arbitrer](../02-specifications/points-a-arbitrer.md)
- [Processus de demande et d'organisation d'une visite](../02-specifications/processus-demande-visite.md)
- [Avis post-visite](../02-specifications/processus-avis-post-visite.md)
- [Demande de location](../02-specifications/processus-demande-location.md)
- [Gestion de location et contrat](../02-specifications/processus-gestion-location-et-contrat.md)
- [Paiements et caution](../02-specifications/processus-paiements-et-caution.md)
- [Réclamations et incidents](../02-specifications/processus-reclamations-incidents.md)
- [Notifications](../02-specifications/processus-notifications.md)
- [MCD complet proposé V1.0](../03-modelisation/mcd-mvp-complet-v1.md) — 50 entités proposées, à valider avant le MLD
- [MCD v0.1 partiel et supersédé](../03-modelisation/mcd-mvp-v1.md) — conservé comme historique
- [Diagrammes UML](../03-modelisation/uml/README.md)
