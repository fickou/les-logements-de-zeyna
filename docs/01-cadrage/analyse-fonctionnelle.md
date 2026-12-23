# Analyse fonctionnelle — MVP V1.0 de ZEYNA

**Version :** 5.1 — administrateurs multiples et changement de profil  
**Date :** 22 décembre 2026  
**Références :** PER-MVP-001 / DEC-054 / FIGMA-INV-001  
**Source principale :** fichier Figma « Les Logements de ZEYNA », pages Documentation & Références, Desktop, Tablette, Mobile, Design System et Charte graphique.  
**Statut :** analyse fonctionnelle complète des domaines visibles ; certains parcours et règles restent à spécifier avant implémentation.

## 1. Objectif

La V1.0 couvre tous les domaines fonctionnels représentés dans Figma : découverte du logement, demande et organisation de visite, avis post-visite, candidature explicite à la location, contrat, gestion de la location, loyers, paiements, cautions, fin de location et réclamations/incidents. Elle inclut aussi l'activation et la gestion des bailleurs, la publication des annonces et l'administration des notifications.

ZEYNA reste l'intermédiaire obligatoire entre étudiant et bailleur (DEC-002). Les opérations financières affichées dans la maquette doivent suivre les règles de marge, d'encaissement, de reversement et de caution décrites dans la documentation Figma et reprises dans PER-MVP-001. Ces flux restent soumis à validation juridique et comptable avant production.

## 2. Référence Figma et méthode

Pages examinées :
- `00 — Documentation & Références`
- `01 — Desktop`
- `02 — Tablette`
- `03 — Mobile`
- `04 — Design System`
- `06 — Charte graphique`

L'inventaire des plans de travail est consigné dans [FIGMA-INV-001](./inventaire-ecrans-figma-v1.md) : 83 plans de travail Desktop, 62 Tablette et 65 Mobile, soit 210 au total. Les artboards de différentes tailles sont des déclinaisons d'interface ; les états vides, erreurs, chargements, confirmations et refus représentent des états fonctionnels à implémenter et tester.

Figma guide la structure, les composants, les formulaires, les actions et les états. Un écran présent mais non relié dans le prototype reste dans le MVP. Une lacune d'interaction, un formulaire d'entrée absent ou une déclinaison responsive manquante devient un point à arbitrer, pas une exclusion.

## 3. Domaines et écrans retenus

| Domaine | Écrans Figma | Couverture fonctionnelle |
|---|---|---|
| Site public | PUB-01 à PUB-06 | Accueil, catalogue, recherche, détail logement, présentation, contact, états du contact et menu mobile. |
| Authentification | AUTH-01 et AUTH-02 | Connexion, inscription, erreurs et rattachement sécurisé d'une demande antérieure. |
| Étudiant | LOC-00 à LOC-04 | Demande et suivi de visite, créneaux, annulation, indisponibilité, profil, menu mobile, visite effectuée et avis post-visite. |
| Demande bailleur | PRO-01 à PRO-02 | Soumission, confirmation/erreur, examen et activation du compte après validation ZEYNA. |
| Espace bailleur | BAI-01 à BAI-06 | Logements, demandes reçues, propositions de créneaux, réponses et refus, dépôt d'annonce en quatre étapes, profil et menu mobile. |
| Administration annonces et bailleurs | ADM-00 à ADM-04 | Tableau de bord, logements, vérification, prix/marge, publication, correction, refus, validation et suspension des bailleurs. |
| Administration visites | ADM-05 à ADM-06 | Liste, filtres, états d'erreur et de chargement, relance, traitement de la demande et envoi des créneaux. |
| Notifications | ADM-07 | Modèles, édition, journal d'envoi, canaux et résultats de transmission. |
| Location | ADM-09 et ADM-12 | Liste et validation de la demande, entrée dans les lieux, fiche de location, parties, échéances, contrat et historique. |
| Réclamations/incidents | ADM-10 à ADM-11 | Liste, filtres, états vides/chargement/erreur, création manuelle d'une réclamation et traitement jusqu'à clôture. |
| Fin de location / caution | ADM-13 | Sortie, retenues proposées et justifiées par le bailleur, décision ZEYNA et restitution à l'étudiant. |
| Paiements | ADM-14 et panneaux ADM-12 | Liste des mouvements, encaissement, reversement, caution détenue, restitution, saisie des paiements et états de traitement. |

Les fonctions d'entrée dont aucun écran dédié n'est visible — notamment le dépôt d'une demande de location par l'étudiant et le circuit complet de signature du contrat — restent néanmoins nécessaires pour rendre les écrans aval cohérents. Elles sont identifiées comme lacunes de conception.

## 4. Acteurs

| Acteur | Responsabilité |
|---|---|
| Visiteur | Parcourir le catalogue, contacter ZEYNA et demander une visite sans compte. |
| Étudiant | Gérer son compte, ses demandes de visite, son profil et son avis post-visite ; initier une demande de location et demander, si nécessaire, le passage au profil bailleur sur le même compte après acceptation ZEYNA. |
| Candidat bailleur | Soumettre une demande d'accès, soit sans compte, soit depuis un compte étudiant pour demander un changement de profil, et attendre l'examen ZEYNA. |
| Bailleur validé | Gérer ses annonces, répondre aux demandes relayées par ZEYNA, participer au parcours locatif et aux étapes de fin de location prévues. |
| Locataire | Étudiant dont une demande de location a été acceptée et qui est partie à une location en cours ; il reste soumis aux permissions propres à cette location. |
| Administrateur ZEYNA | Membre de l'équipe doté de son propre compte et du rôle ADMINISTRATEUR. Plusieurs membres peuvent détenir ce même rôle et exercent les mêmes permissions internes ; les actions sont tracées individuellement. |
| Services de communication | Transporter les notifications par les canaux réellement activés ; la maquette montre WhatsApp et e-mail actifs, SMS « bientôt disponible ». |

Un compte ne peut avoir qu'un seul profil opérationnel actif à la fois. Un étudiant peut demander le passage au profil bailleur ; après acceptation seulement, le profil étudiant est clôturé et le profil bailleur est activé sur le même compte (DEC-058). Le rôle ADMINISTRATEUR peut être attribué à plusieurs membres, chacun avec son propre compte, mais ne se cumule pas avec un profil étudiant ou bailleur actif (DEC-057). Le contexte « locataire » décrit une relation contractuelle et ne signifie pas qu'un compte cumule plusieurs profils.

## 5. Parcours fonctionnels

### 5.1 Découvrir un logement et contacter ZEYNA

1. Le visiteur accède à l'accueil, au catalogue et aux informations de présentation.
2. Il filtre les annonces publiées, consulte une fiche et ses conditions.
3. Il peut envoyer une demande de visite ou utiliser le formulaire général Contact.
4. Les formulaires affichent les états de succès et d'erreur représentés.

### 5.2 Demander et organiser une visite

1. Le visiteur soumet une demande depuis une fiche logement sans compte préalable.
2. La plateforme crée une référence ; ZEYNA vérifie la disponibilité et prend en charge la demande.
3. ZEYNA transmet les informations utiles au bailleur et recueille ses disponibilités ou son refus.
4. ZEYNA propose un ou plusieurs créneaux à l'étudiant.
5. L'étudiant accepte, demande un autre moment ou annule.
6. ZEYNA relaie le choix au bailleur et recueille sa confirmation.
7. ZEYNA confirme le rendez-vous séparément aux parties et historise les échanges.
8. La demande peut être rattachée ultérieurement à un compte étudiant après vérification de l'adresse e-mail (DEC-004 à DEC-008 et DEC-077).

### 5.3 Enregistrer la visite effectuée et l'avis

1. Après le rendez-vous, la réalisation de la visite est enregistrée selon un mécanisme à définir.
2. L'étudiant peut accéder à l'état « visite effectuée » et envoyer un avis depuis LOC-02.
3. L'avis est enregistré avec son auteur, la visite concernée, la date et son statut.
4. L'avis ne vaut pas demande de location et ne déclenche pas de candidature automatiquement (DEC-018).
5. Les critères de publication, modération, visibilité et signalement d'un avis restent à préciser.

### 5.4 Demander une location

1. Après une visite, l'étudiant qui souhaite poursuivre initie explicitement une demande de location.
2. Cette demande possède une référence et un cycle de vie distincts de la demande de visite.
3. ZEYNA vérifie la complétude et les éléments requis, puis relaie les informations au bailleur.
4. Le bailleur transmet sa réponse à ZEYNA ; ZEYNA communique la décision à l'étudiant.
5. Si la demande est acceptée, le dossier est orienté vers la validation finale et la préparation de la location.
6. Le formulaire étudiant, les justificatifs, les critères de décision et les états ne sont pas entièrement représentés dans Figma ; ils doivent être spécifiés avant développement.

La demande de location ne peut pas être créée automatiquement à partir d'un avis ou d'une visite effectuée (DEC-018).

### Parcours complémentaire — changement de profil étudiant vers bailleur

1. Un étudiant connecté peut déposer une DEMANDE_BAILLEUR pour demander à devenir bailleur.
2. La demande est reliée à son compte actuel ; aucune création de deuxième compte n'est autorisée.
3. Le profil étudiant reste actif pendant l'examen et en cas de refus.
4. Après acceptation définitive, le profil étudiant est clôturé et un profil bailleur est activé sur le même compte. L'historique des deux périodes est conservé.
5. Le point d'entrée de ce parcours et ses états visibles restent à concevoir dans OPEN-046 / DATA-OPEN-08.

### 5.5 Générer et gérer le contrat

1. Une fois la demande de location validée et les conditions nécessaires réunies, la plateforme génère le contrat présenté dans ADM-12.
2. Le contrat est associé à la location, à sa version, aux parties et aux dates pertinentes.
3. Le statut de signature de l'étudiant et du bailleur est visible dans la fiche.
4. Le document final peut être téléchargé en PDF.
5. Les parties, clauses, version du document, modalités de signature, preuve et valeur juridique doivent être spécifiées et validées avant production. Aucun fournisseur de signature électronique n'est présumé choisi.

### 5.6 Confirmer l'entrée et suivre la location

1. ZEYNA examine et valide la demande de location dans ADM-09.
2. La plateforme permet de confirmer l'entrée dans les lieux.
3. La location passe à l'état approprié et devient consultable dans ADM-12.
4. La fiche réunit les informations de l'étudiant/locataire, du bailleur, du logement, des montants, de la période, de l'échéancier, du contrat et de l'historique.
5. Les événements, paiements, retards et opérations de fin de location sont reliés à cette fiche.

### 5.7 Encaisser et reverser les loyers

1. Les montants bailleur, marge ZEYNA et prix affiché sont définis à partir des règles approuvées.
2. Si la marge appliquée au loyer est positive, l'étudiant paie ZEYNA ; ZEYNA enregistre l'encaissement et le reversement de la part du bailleur.
3. Si la marge sur le loyer est nulle, l'étudiant paie directement le bailleur ; ce flux n'est pas enregistré comme encaissement ZEYNA.
4. Les paiements encaissés par ZEYNA sont saisis dans ADM-14 avec type, montant, date, mode et référence de transaction si disponible.
5. La fiche ADM-12 expose les échéances, retards, montants reçus et reversés.

La maquette montre mobile money et espèces. Les intégrations automatiques de prestataires, le rapprochement bancaire et l'exécution automatique des transferts ne sont pas présumés disponibles.

### 5.8 Gérer la caution et sa restitution

1. La caution passe toujours par ZEYNA.
2. ZEYNA enregistre son encaissement et son reversement au bailleur à l'entrée dans les lieux.
3. À la sortie, le bailleur peut proposer des retenues avec motif et justificatifs.
4. ZEYNA examine et valide ou refuse chaque retenue selon des règles à formaliser.
5. Le montant hors marge, après retenues acceptées, est remis par le bailleur à ZEYNA ; ZEYNA le restitue à l'étudiant.
6. Les états, dates, pièces, acteurs, confirmations et mouvements sont tracés dans ADM-13 et ADM-14.

### 5.9 Traiter une réclamation ou un incident

1. ZEYNA reçoit un signalement par un canal disponible (WhatsApp, téléphone ou formulaire) et peut le saisir manuellement depuis ADM-10.
2. La réclamation est reliée à la personne concernée et, si possible, à une visite, une annonce ou une location.
3. Un membre ZEYNA la prend en charge, ajoute des notes internes et contacte les parties via ZEYNA.
4. Le traitement progresse entre réception, prise en charge, échanges, décision et clôture dans ADM-11.
5. L'accès aux notes internes, aux preuves et aux informations personnelles est réservé aux personnes habilitées.

### 5.10 Gérer les notifications

1. Les modèles présentés dans ADM-07 associent un événement, un destinataire, un contenu et des canaux.
2. WhatsApp et e-mail sont montrés comme actifs ; SMS est indiqué comme « bientôt disponible ».
3. Les modifications d'un modèle s'appliquent aux envois futurs selon le comportement montré.
4. Le journal conserve date, événement, destinataire, canal et résultat de transmission.
5. Les mécanismes fournisseurs, accusés de réception, relances et rétention des traces restent à spécifier.

## 6. Règles métier transversales

- Le compte ne cumule pas les profils opérationnels étudiant et bailleur (DEC-001).
- Les échanges étudiant–bailleur sont médiatisés par ZEYNA (DEC-002), y compris lors d'une demande de location, d'une location, d'un incident ou d'une opération financière.
- Un visiteur peut demander une visite sans compte ; le rattachement exige une vérification e-mail (DEC-004 à DEC-008 et DEC-077).
- Le droit du bailleur à proposer le logement est contrôlé avant publication (DEC-011).
- Les annonces suivent les règles de contenu, photos, prix, versionnement, correction, refus, retrait et publication (DEC-012 à DEC-017).
- Une demande de visite et une demande de location sont deux processus distincts ; toute demande de location est explicitement initiée (DEC-018).
- Une seule annonce est publiée au maximum par unité de logement selon DEC-036 à DEC-038.
- Le refus et la suspension du bailleur suivent DEC-050 à DEC-052.
- Le refus d'une visite par le bailleur est examiné et communiqué par ZEYNA (DEC-053).
- La marge du loyer détermine si le paiement passe par ZEYNA ; une marge nulle signifie paiement direct au bailleur.
- La caution passe toujours par ZEYNA, puis est reversée et restituée selon le cycle de la location.
- Les décisions de retenue sur caution sont prises par ZEYNA après proposition et justificatifs du bailleur.
- Une réclamation est un dossier de suivi distinct, relié à une visite, une annonce ou une location ; elle ne constitue pas automatiquement une décision juridique ou financière.

## 7. États d'interface

Tous les états explicitement présents doivent être implémentés et testés : succès, erreur de validation, chargement, erreur réseau, liste vide, aucun résultat, brouillon, en vérification, correction demandée, publication, refus, actif/suspendu, demande reçue, créneaux proposés, confirmation, annulation, indisponibilité, visite effectuée, avis envoyé, demande de location à valider, location prête/en cours/terminée, paiement à encaisser/à reverser, caution détenue/à restituer, réclamation ouverte/en cours/résolue.

Un écran d'état ne crée pas nécessairement une nouvelle entité ; il exprime un état métier ou technique d'un parcours.

## 8. Exigences transversales

- Responsive fidèle aux variantes d'écran présentes ; adaptation documentée pour les fonctions Desktop seulement.
- Contrôle d'accès serveur par profil, propriété de la ressource et permission de l'opération.
- Séparation des notes internes et des informations destinées à l'étudiant ou au bailleur.
- Protection des données, photos, justificatifs, contrats, paiements et éléments de réclamation.
- Historisation des décisions, changements de statut, versions, échanges relayés et mouvements financiers.
- Idempotence et contrôle de cohérence pour les écritures financières sensibles.
- Gestion des erreurs, chargements, états vides, confirmations et reprises.
- Sauvegardes/restauration et journalisation sans secrets ni données de paiement sensibles inutiles.
- Validation juridique, comptable et réglementaire nécessaire avant mise en production des contrats, cautions, paiements et traitements de données personnelles.

## 9. Points ouverts

Les lacunes et arbitrages sont regroupés dans [OPEN-MVP-001](../02-specifications/points-a-arbitrer.md). Les points bloquants concernent surtout les données d'entrée absentes, le workflow de demande de location, le contrat et la signature, les échéances, les mouvements financiers, les retenues/restitutions, les réclamations et leurs canaux, les avis post-visite et les déclinaisons responsive manquantes.

Un point ne bloque que le processus auquel il se rapporte. Aucun flux manquant n'est supposé résolu sans décision.

## 10. Critères de validation

L'analyse est prête pour la modélisation complète lorsque :
- chaque écran et état Figma inventorié dans FIGMA-INV-001 est associé à un parcours ou à un comportement d'interface ;
- chaque domaine représenté possède une spécification métier et des critères d'acceptation ;
- les acteurs, accès, états, transitions et données sont identifiés ;
- les parcours de demande de location, contrat, gestion locative, paiements, caution, réclamations et avis post-visite ne comportent plus de lacune bloquante non documentée ;
- les règles financières et de médiation sont cohérentes ;
- les validations juridiques/comptables nécessaires sont planifiées et conditionnent la production ;
- le MCD complet couvre tous les domaines inclus avant la production du MLD.
