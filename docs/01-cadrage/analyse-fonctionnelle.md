# Analyse fonctionnelle — MVP V1.0 de ZEYNA

**Version :** 4.0 — analyse resserrée sur le MVP  
**Date :** 21 décembre 2026  
**Référence :** PER-MVP-001 / DEC-049  
**Source principale :** fichier Figma « Les Logements de ZEYNA », pages Documentation & Références, Desktop, Tablette, Mobile et Design System.  
**Statut :** base fonctionnelle V1.0 ; les questions restantes sont limitées aux éléments nécessaires aux parcours retenus.

## 1. Objectif

La V1.0 permet à un visiteur de découvrir un logement vérifié et de demander une visite. ZEYNA vérifie les bailleurs et les annonces, puis organise les échanges et la confirmation du rendez-vous. Le compte étudiant permet de retrouver et suivre une demande après rattachement sécurisé. Le bailleur utilise son espace pour déposer et suivre ses annonces et répondre à ZEYNA.

La V1.0 s'arrête à la confirmation du rendez-vous. Elle ne poursuit pas le parcours vers une location.

## 2. Référence Figma

Pages examinées :
- `00 — Documentation & Références`
- `01 — Desktop`
- `02 — Tablette`
- `03 — Mobile`
- `04 — Design System`
- `06 — Charte graphique`

Figma est la référence pour la structure des pages, la hiérarchie de l'information, les composants, les formulaires, les actions et les états d'interface. Les comportements non montrés ou non reliés dans la maquette ne doivent pas être inventés ; ils sont signalés comme points à clarifier lorsqu'ils bloquent un parcours du MVP.

## 3. Écrans et domaines retenus

| Domaine | Écrans Figma | Comportement attendu dans la V1.0 |
|---|---|---|
| Site public | PUB-01 à PUB-05 | Accueil, informations ZEYNA, catalogue, filtres, fiche logement, demande de visite et formulaire de contact. |
| Authentification | AUTH-01 et AUTH-02 | Connexion et inscription étudiant ; vérification e-mail pour rattacher une demande antérieure. |
| Étudiant | LOC-00 à LOC-03 | Confirmation de demande, consultation de ses demandes, détail, réponse aux créneaux et profil minimal. |
| Devenir bailleur | PRO-01 et PRO-02 | Dépôt d'une demande, confirmation, puis activation après validation par ZEYNA. |
| Espace bailleur | BAI-01 à BAI-05 | Consultation des annonces, dépôt en quatre étapes, brouillon, correction/resoumission, gestion de la disponibilité et réponses aux demandes de visite reçues par ZEYNA. |
| Back-office ZEYNA | ADM-00 à ADM-07 | Listes de travail, validation bailleurs, contrôle/modération des annonces, organisation des visites et suivi des notifications essentielles. |

Les écrans et modules Figma qui relèvent de fonctions exclues du MVP ne sont pas repris comme fonctionnalités dans cette analyse. Le périmètre de référence reste PER-MVP-001.

## 4. Acteurs

| Acteur | Responsabilité V1.0 |
|---|---|
| Visiteur | Parcourir le catalogue et soumettre une demande de visite sans compte. |
| Étudiant | Créer un compte, rattacher une demande après vérification e-mail, suivre ses demandes et répondre aux propositions de créneaux. |
| Candidat bailleur | Demander l'accès à la plateforme et attendre l'examen de ZEYNA. |
| Bailleur validé | Déposer et gérer ses annonces ; transmettre ses réponses et disponibilités à ZEYNA. |
| Membre ZEYNA habilité | Vérifier les bailleurs et annonces, traiter les demandes et relayer les communications. |

Les rôles internes détaillés et les permissions fines ne sont pas étendus au-delà de ce qui est indispensable à la sécurité et au traitement du MVP.

## 5. Parcours fonctionnels V1.0

### 5.1 Découvrir un logement

1. Le visiteur consulte le catalogue.
2. Il utilise les filtres essentiels prévus par Figma.
3. Il ouvre une fiche logement et consulte les informations et photos de l'annonce publiée.
4. Il peut soumettre une demande de visite depuis cette fiche.

### 5.2 Envoyer un message depuis la page Contact

1. Le visiteur ouvre la page PUB-05.
2. Il renseigne son nom, son téléphone, son profil (étudiant, bailleur ou autre) et son message ; l'adresse e-mail est facultative dans la maquette.
3. Il envoie le formulaire.
4. La plateforme affiche l'état de succès ou d'erreur prévu dans Figma.

Ce formulaire est un canal de contact général vers ZEYNA. Il ne crée pas un module de réclamation, de gestion d'incidents ou de support avancé.

### 5.3 Demander et suivre une visite

1. Le visiteur renseigne les informations requises dans le formulaire Figma et envoie sa demande sans créer de compte.
2. La plateforme enregistre la demande et fournit une référence de suivi.
3. ZEYNA vérifie que le logement est publié et disponible.
4. ZEYNA transmet la demande au bailleur et recueille sa réponse.
5. ZEYNA propose un créneau au demandeur.
6. Le demandeur accepte, demande une autre disponibilité ou annule.
7. ZEYNA relaie le choix au bailleur et recueille sa confirmation.
8. ZEYNA confirme le rendez-vous séparément aux deux parties.

Tous les échanges passent par ZEYNA. Le MVP n'exige pas de messagerie directe entre les parties ni de synchronisation automatique de calendrier.

### 5.4 Créer un compte étudiant et rattacher une demande

1. Le visiteur peut créer un compte étudiant.
2. Lorsqu'une demande antérieure existe avec la même adresse e-mail, la plateforme vérifie le contrôle de cette adresse au moyen du code prévu par DEC-005 à DEC-010.
3. Après validation, la demande est associée au compte.
4. L'étudiant consulte ses demandes et répond aux propositions de créneau.

La seule connaissance d'une référence de demande ne permet pas d'accéder à ses données.

### 5.5 Devenir bailleur et publier une annonce

1. Le candidat remplit le formulaire PRO-01.
2. ZEYNA examine la demande et vérifie manuellement le droit à proposer un logement.
3. Après acceptation, le bailleur active son espace selon le parcours PRO-02.
4. Il crée ou reprend un brouillon et renseigne les quatre étapes du formulaire d'annonce.
5. Il soumet son annonce à ZEYNA.
6. ZEYNA vérifie les informations, les photos et les conditions affichées, puis publie, demande une correction ou refuse.
7. Une annonce publiée apparaît au catalogue ; toute modification qui requiert une validation suit le versionnement décidé.

Les opérations de contrôle qui ne nécessitent pas une automatisation au lancement restent manuelles et sont enregistrées avec les traces minimales nécessaires.

### 5.6 Traiter les opérations dans le back-office

Le membre ZEYNA habilité consulte les demandes de bailleur, annonces et visites à traiter. Il ouvre le dossier, réalise les contrôles nécessaires, prend les décisions permises et conserve l'historique minimal. Le suivi opérationnel des visites peut être manuel ; aucun système avancé d'échéances ou d'escalade n'est requis par défaut.

## 6. Règles métier applicables

- Un compte ne cumule pas les profils opérationnels étudiant et bailleur (DEC-001).
- Les échanges entre étudiant et bailleur passent par ZEYNA (DEC-002).
- La demande de visite est possible sans compte ; le rattachement ultérieur est sécurisé (DEC-004 à DEC-010).
- Le droit du bailleur à proposer le logement est vérifié avant publication (DEC-011).
- Les objectifs de prise en charge et de modération d'une annonce suivent DEC-012 ; ils ne justifient pas à eux seuls des automatisations supplémentaires non prévues par Figma.
- Les photos sont contrôlées selon DEC-013.
- Le loyer, la marge éventuelle affichée et la caution de l'annonce sont examinés lors de la publication selon DEC-014.
- Les versions, corrections, refus, modifications et retraits d'annonce suivent DEC-015 et DEC-016.
- Le processus de publication suit SPEC-ANN-001 (DEC-017).
- Une demande de visite ne déclenche aucune autre démarche automatiquement ; le parcours V1.0 se termine à la confirmation du rendez-vous (DEC-018 et DEC-049).
- L'unicité de publication et la structure Bâtiment–Logement–Ensemble immobilier suivent DEC-036 à DEC-038.
- Le refus ou la suspension d'un bailleur, les nouvelles demandes après refus et le réexamen suivent DEC-050 à DEC-052.
- Le refus d'une demande de visite est traité par ZEYNA et non communiqué directement par le bailleur (DEC-053).

## 7. États d'interface à prendre en compte

Les écrans doivent couvrir les états nécessaires aux parcours Figma : chargement, formulaire incomplet, validation, erreur, succès, liste vide, résultat vide, brouillon, annonce en vérification, correction demandée, annonce publiée, demande reçue, demande en attente, créneau proposé, rendez-vous confirmé et demande annulée/refusée lorsque le cas est prévu.

Les libellés et transitions qui ne sont pas complètement précisés dans Figma restent à arbitrer dans le registre correspondant.

## 8. Exigences transversales

- Présentation responsive conforme aux déclinaisons Desktop, Tablette et Mobile disponibles.
- Validation des données côté serveur et messages d'erreur compréhensibles.
- Contrôle des accès et de la propriété des ressources.
- Protection des données personnelles et des demandes non rattachées.
- Contrôle des photos d'annonce et génération des variantes nécessaires à l'affichage.
- Traçabilité minimale des décisions, changements d'état et relais effectués par ZEYNA.
- Notifications e-mail transactionnelles essentielles.
- Pas de communication directe entre étudiant et bailleur.

## 9. Points ouverts

Les questions encore utiles à la V1.0 sont recensées dans [points-a-arbitrer.md](../02-specifications/points-a-arbitrer.md). Elles portent notamment sur les champs exacts des écrans, les motifs de modération, l'activation et la suspension du bailleur, les canaux de médiation, les détails de photos et de prix, les créneaux et les annulations.

Un point ne doit bloquer que le parcours auquel il s'applique. Les éléments non nécessaires à la première mise en service ne sont pas ajoutés au MVP.

## 10. Critères de validation

L'analyse sera considérée comme prête pour la modélisation V1.0 lorsque :
- chaque écran Figma retenu est relié à un parcours ou à un état d'interface ;
- les parcours principaux (catalogue et contact, visite, espace étudiant, bailleur/annonce et back-office) sont cohérents ;
- les cas d'utilisation correspondent à CU-MVP-001 ;
- les décisions applicables et les points restant ouverts sont correctement référencés ;
- aucun processus ou modèle relatif à une fonction hors MVP n'est requis pour implémenter ces parcours.
