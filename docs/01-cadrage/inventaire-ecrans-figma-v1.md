# Inventaire exhaustif des écrans Figma — MVP V1.0

**Référence :** FIGMA-INV-001  
**Date de relevé :** 22 décembre 2026  
**Fichier source :** [Les Logements de ZEYNA](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-Zeyna)  
**Décision de périmètre :** DEC-054

## 1. Règle de couverture

Tous les écrans fonctionnels présents dans les pages Desktop, Tablette et Mobile du fichier Figma font partie du MVP V1.0. Aucun domaine représenté dans la maquette n'est exclu au motif qu'il serait postérieur à la visite ou qu'il concernerait les locations, les paiements, la caution ou les réclamations.

Le relevé porte sur les plans de travail d'écran de premier niveau. Il distingue les variantes responsive des véritables états fonctionnels : une déclinaison tablette ou mobile n'est pas une nouvelle fonctionnalité métier, mais doit néanmoins être prise en compte dans la couverture de l'interface.

## 2. Pages Figma et volumes relevés

| Page Figma | Identifiant | Plans de travail d'écran |
|---|---:|---:|
| 01 — Desktop | \`0:1\` | 83 |
| 02 — Tablette | \`167:3423\` | 62 |
| 03 — Mobile | \`167:3424\` | 65 |
| **Total** | | **210** |

Les pages \`00 — Documentation & Références\`, \`04 — Design System\` et \`06 — Charte graphique\` ne sont pas comptées comme écrans métier. Elles restent des références obligatoires pour les profils, les parcours, les règles de gestion, les composants, les couleurs, la typographie et les comportements responsive. La documentation Figma indique qu'aucune page d'archives ne classe d'autres écrans à ce jour.

## 3. Inventaire par domaine fonctionnel

### 3.1 Site public — PUB

| Code | Écrans et états présents | Desktop | Tablette | Mobile |
|---|---|:---:|:---:|:---:|
| PUB-01 | Accueil | Oui | Oui | Oui |
| PUB-02 | Catalogue | Oui | Oui | Oui |
| PUB-03 | Détail logement | Oui | Oui | Oui |
| PUB-04 | À propos | Oui | Oui | Oui |
| PUB-05 | Contact ; erreur ; message envoyé | Oui | Oui | Oui |
| PUB-06 | Menu de navigation | — | — | Oui |

### 3.2 Authentification — AUTH

| Code | Écrans et états présents | Desktop | Tablette | Mobile |
|---|---|:---:|:---:|:---:|
| AUTH-01 | Connexion ; erreur | Oui | Oui | Oui |
| AUTH-02 | Inscription ; erreur ; rattachement d'une demande antérieure | Oui | Oui | Oui |

### 3.3 Espace étudiant — LOC

| Code | Écrans et états présents | Desktop | Tablette | Mobile |
|---|---|:---:|:---:|:---:|
| LOC-00 | Demande de visite envoyée | Oui | Oui | Oui |
| LOC-01 | Mes demandes ; liste vide | Oui | Oui | Oui |
| LOC-02 | Créneau proposé ; créneau confirmé ; autre moment demandé ; demande annulée ; logement indisponible ; toujours en attente ; visite effectuée avec avis ; avis envoyé ; variante « visite effectuée » à arbitrer | Oui | Oui | Oui |
| LOC-03 | Profil étudiant | Oui | Oui | Oui |
| LOC-04 | Menu étudiant | — | — | Oui |

Le retour post-visite et l'avis sont donc bien couverts par la maquette. Ils restent distincts d'une demande de location, conformément à DEC-018.

### 3.4 Candidat bailleur et espace bailleur — PRO / BAI

| Code | Écrans et états présents | Desktop | Tablette | Mobile |
|---|---|:---:|:---:|:---:|
| PRO-01 | Demande bailleur ; demande envoyée ; erreur | Oui | Oui | Oui |
| PRO-02 | Activation du compte | Oui | Oui | Oui |
| BAI-01 | Mes logements ; liste vide | Oui | Oui | Oui |
| BAI-02 | Demandes reçues | Oui | Oui | Oui |
| BAI-03 | Demande reçue — détail ; réponse envoyée ; décliner ; demande déclinée ; relance ; autres créneaux proposés | Oui | Oui | Oui |
| BAI-04 | Dépôt d'annonce — étape 1 logement ; étape 2 localisation et loyer ; étape 3 photos ; étape 4 récapitulatif ; annonce envoyée | Oui | Oui | Oui |
| BAI-05 | Profil bailleur | Oui | Oui | Oui |
| BAI-06 | Menu bailleur | — | — | Oui |

### 3.5 Back-office ZEYNA — ADM

| Code | Écrans et états présents | Desktop | Tablette | Mobile |
|---|---|:---:|:---:|:---:|
| ADM-00 | Tableau de bord ; état « rien à traiter » | Oui | Oui (tableau) | Oui (tableau) |
| ADM-01 | Liste des logements | Oui | Oui | Oui |
| ADM-02 | Vérification ; confirmation de publication ; demande de correction ; refus ; choix du motif de refus ; marge enregistrée | Oui | Oui | Oui |
| ADM-03 | Liste des comptes bailleurs | Oui | Oui | Oui |
| ADM-04 | Dossier bailleur ; refus ; confirmation de validation ; fiche active ; suspension | Oui | Oui (dossier et refus) | Oui (dossier et refus) |
| ADM-05 | Liste des demandes de visite ; aucun résultat ; chargement ; erreur ; relancer le bailleur | Oui | Oui (liste) | Oui (liste) |
| ADM-06 | Traitement d'une demande de visite ; confirmation de l'envoi des créneaux | Oui | Oui (traitement) | Oui (traitement) |
| ADM-07 | Modèles de notification ; journal d'envoi ; modifier un modèle | Oui | — | — |
| ADM-08 | Menu du back-office | — | Oui | Oui |
| ADM-09 | Locations — liste ; valider une demande ; confirmer l'entrée | Oui | — | — |
| ADM-10 | Réclamations et incidents — liste ; aucun résultat ; chargement ; erreur ; nouvelle réclamation ; erreur de champs manquants | Oui | Oui (liste) | Oui (liste) |
| ADM-11 | Réclamation — traitement | Oui | Oui | Oui |
| ADM-12 | Location — fiche | Oui | Oui | Oui |
| ADM-13 | Location — fin et restitution de la caution | Oui | — | — |
| ADM-14 | Paiements et caution — liste ; enregistrer un paiement | Oui | Oui (liste) | Oui (liste) |

Les tirets indiquent qu'aucun plan de travail correspondant n'a été relevé sur cette page Figma, et non que la fonctionnalité est exclue du MVP. En particulier, les formulaires « Enregistrer un paiement » et « Fin et restitution de la caution » sont conçus sur Desktop seulement dans le fichier actuel ; leur comportement responsive devra être spécifié et réalisé.

## 4. États d'interface à couvrir

Les états suivants font partie des écrans et ne doivent pas être supprimés lors de l'implémentation :

- succès, confirmation et accusé de réception ;
- erreur de validation d'un formulaire ;
- chargement et erreur de chargement des listes ;
- liste vide et aucun résultat après recherche ou filtrage ;
- attente d'une réponse ou d'un paiement ;
- demande annulée, logement indisponible ou demande refusée ;
- annonce à corriger, refusée, publiée ou marge enregistrée ;
- location à valider, prête à démarrer, en cours ou terminée ;
- réclamation ouverte, en cours ou résolue ;
- paiement à encaisser, à reverser, caution détenue, à restituer ou terminé.

Un écran d'état ne nécessite pas systématiquement une route ou une entité séparée : il représente un état à gérer et à tester pour le parcours concerné.

## 5. Règles métier explicitement visibles dans la documentation et les écrans Figma

Les principes suivants doivent être repris dans les spécifications métier avant le MCD :

1. Le prix public du loyer est constitué du montant demandé par le bailleur et de la marge ZEYNA. La marge est un montant fixé par ZEYNA.
2. Si la marge appliquée au loyer est supérieure à zéro, l'étudiant paie ZEYNA ; ZEYNA reverse au bailleur le montant qui lui revient. Si la marge sur le loyer est nulle, l'étudiant paie directement le bailleur et ce loyer n'apparaît pas dans le suivi des encaissements ZEYNA.
3. Les cautions passent toujours par ZEYNA, quelle que soit la marge appliquée. La caution est encaissée par ZEYNA, puis reversée au bailleur à l'entrée dans les lieux.
4. À la fin de la location, les retenues éventuellement proposées par le bailleur sont examinées et validées ou refusées par ZEYNA. Le bailleur remet à ZEYNA le montant restant à restituer ; ZEYNA restitue ce montant à l'étudiant.
5. Les moyens de paiement présentés sont le mobile money et les espèces. L'écran d'enregistrement prévoit notamment le type de paiement, le montant, la date, le mode et la référence de transaction lorsqu'elle existe.
6. Un contrat de location est généré par la plateforme. La fiche de location indique son état de signature et propose le téléchargement du document.
7. Les réclamations sont reliées à une personne et, selon le cas, à une visite, une location ou une annonce. La maquette prévoit leur saisie par l'équipe ZEYNA à partir d'une réclamation reçue par WhatsApp, téléphone ou formulaire.
8. Les modèles de notification affichent WhatsApp et e-mail comme canaux actifs. Le SMS est montré comme « bientôt disponible » et ne doit pas être présenté comme un canal opérationnel tant que sa mise en service n'est pas décidée.
9. Les échanges entre étudiant et bailleur restent médiatisés par ZEYNA conformément à DEC-002.

Ces principes sont des règles de cadrage issues de Figma et des décisions du porteur de projet. Les processus de location, paiement, caution et réclamation doivent encore formaliser leurs transitions, autorisations, preuves et exceptions.

## 6. Écrans présents mais parcours incomplets ou non reliés

La présence d'un écran dans Figma suffit à le maintenir dans le périmètre. Elle ne signifie pas que son workflow est complètement défini.

Constats à traiter dans les spécifications :

- La documentation Figma signale explicitement que les liens des parcours ADM-09 (locations) et ADM-10/ADM-11 (réclamations) restent à créer ou à compléter.
- Les trois écrans ADM-09 existent, mais leur sous-arbre de prototype ne présente pas d'interactions navigables.
- ADM-13 présente des actions de fin de location et de caution ; la séquence complète doit être spécifiée avec ADM-12 et ADM-14.
- ADM-14 possède un écran Desktop d'enregistrement de paiement, absent des pages Tablette et Mobile.
- L'écran de demande de location côté étudiant ou la manière dont une demande arrive dans ADM-09 n'est pas identifié comme un parcours complet dans les pages actuelles.
- La saisie des réclamations est illustrée comme une saisie manuelle par l'équipe ZEYNA ; les parcours d'envoi depuis l'espace étudiant ou bailleur ne sont pas représentés.
- La génération du contrat est visible dans ADM-12, mais les écrans ou mécanismes de signature ne sont pas détaillés.
- ADM-07 montre l'édition de modèles WhatsApp et e-mail et un journal d'envoi ; les fournisseurs, accusés de réception, échecs, essais et règles de conservation sont à spécifier.
- La page « À traiter » relève également des liens non reliés et des actions encore à définir dans les parcours existants.

Ces lacunes deviennent des points à arbitrer ou des tâches de conception complémentaires. Elles ne justifient plus l'exclusion du domaine correspondant.

## 7. Règle de traçabilité

Chaque écran et état de cet inventaire doit être rattaché à :

1. un acteur et une permission ;
2. un cas d'utilisation ;
3. un processus métier et ses variantes ;
4. une règle métier et ses critères d'acceptation ;
5. une donnée persistée, si l'écran en manipule une ;
6. un contrat API ou une opération manuelle explicitement décrite ;
7. un test fonctionnel et un test responsive.

Les écrans purement informatifs, comme PUB-04, et les menus, comme PUB-06, LOC-04, BAI-06 et ADM-08, restent couverts par la matrice d'interface même lorsqu'ils ne nécessitent pas d'entité dédiée.

## Écrans ajoutés ou modifiés le 26 décembre 2026

| Écran | Formats | Route principale |
|---|---|---|
| LOC-05 Demande de location | Trois | `POST /demandes-location` |
| LOC-06 Suivi de la demande | Trois | `GET /etudiant/demandes-location` |
| LOC-07 Répondre à une retenue | Trois | `POST /etudiant/retenues/{retenueId}/reponse` |
| LOC-08 Déclarer un loyer payé | Trois | `POST /etudiant/echeances/{echeanceId}/declaration-paiement` |
| BAI-09 Déclarer un loyer reçu | Trois | `POST /bailleur/echeances/{echeanceId}/declaration-paiement` |
| ADM-12 Confirmer un paiement direct | Ordinateur | `POST /admin/echeances/{echeanceId}/confirmation-paiement-direct` |
| ADM-12 Contrat signé | Ordinateur | `POST /admin/locations/{locationId}/contrat/signature` |
| ADM-12 Constater la sortie | Ordinateur | `POST /admin/locations/{locationId}/sortie` |
| ADM-11 Importer une pièce | Ordinateur | `POST /admin/reclamations/{reclamationId}/pieces` |

La variante LOC-02 « Visite effectuée (à arbitrer) » est supprimée. ADM-07 liste 16 modèles, dont « Visite effectuée » désactivé.
