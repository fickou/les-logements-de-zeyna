# Processus de demande de location et d'attribution — MVP V1.0

**Référence :** SPEC-LOC-001  
**Version :** 1.0 — formalisation du parcours visible dans ADM-09  
**Date :** 22 décembre 2026  
**Statut :** Spécification de travail ; l'entrée étudiant et plusieurs règles de décision restent à arbitrer.  
**Écran principal couvert :** Desktop · ADM-09 · Locations — Liste, variantes « Valider la demande » et « Confirmer l'entrée ».  
**Décisions de référence :** DEC-002, DEC-018 et DEC-054.

## 1. Objectif et périmètre

Ce processus encadre la demande explicite d'un étudiant souhaitant louer un logement, son examen par ZEYNA, la validation du dossier et le passage éventuel vers une location.

La demande de location est distincte de la demande de visite et de l'avis post-visite. Une visite réalisée ou un avis positif ne crée jamais automatiquement une demande de location (DEC-018).

La validation d'une demande et la confirmation de l'entrée effective dans les lieux sont deux étapes différentes. Le parcours ne doit donc pas fusionner DEMANDE_LOCATION et LOCATION.

## 2. Acteurs

- **Étudiant demandeur :** initie explicitement une demande de location et reçoit les informations de suivi et de paiement.
- **Bailleur :** intervient dans le traitement du dossier par l'intermédiaire de ZEYNA ; ses réponses ne sont jamais communiquées directement à l'étudiant.
- **Équipe ZEYNA :** consulte les demandes, examine les dossiers, prend et enregistre les décisions, puis suit les conditions préalables à l'entrée.
- **Plateforme :** conserve les références, les états, les montants de référence et l'historique des décisions ; elle envoie les notifications et instructions configurées.

L'accès aux écrans d'administration est réservé aux comptes disposant d'une affectation ADMINISTRATEUR active, conformément à DEC-057.

## 3. Entrée et dépôt de la demande

DEC-018 exige une action volontaire de l'étudiant. La demande doit disposer de sa propre référence et de son propre cycle de vie ; elle peut référencer la demande de visite d'origine lorsque celle-ci existe.

**Écart Figma :** aucun formulaire de dépôt d'une demande de location étudiant n'a été identifié dans les pages Desktop, Tablette ou Mobile. LOC-00 à LOC-02 couvrent les visites et le retour post-visite ; LOC-03 couvre le profil ; les écrans ADM-09 couvrent le traitement interne. Le bouton, l'écran, les champs, l'accusé de réception et le caractère obligatoire d'un compte étudiant ne sont donc pas définis. Ils restent ouverts dans OPEN-022.

### Données de référence identifiées par le MCD

Le modèle conserve :
- la personne étudiante demandeuse ;
- le logement visé ;
- la version d'annonce ou l'offre d'origine, si connue ;
- la demande de visite d'origine, facultative ;
- la date d'entrée souhaitée ;
- un instantané du loyer et de la caution affichés au moment de la demande ;
- la référence, le statut et les dates de dépôt et de mise à jour.

Ces éléments ne constituent pas la liste définitive des champs du formulaire. Aucun justificatif ou document personnel supplémentaire ne doit être collecté avant arbitrage d'OPEN-023 et vérification des exigences de protection des données.

## 4. Liste et traitement des demandes — ADM-09

L'écran Desktop ADM-09 présente une liste de dossiers avec :
- des filtres par statut, bailleur, encaissement du loyer et période ;
- une recherche par location, étudiant ou logement ;
- des onglets « Toutes », « À valider », « En attente de paiement », « Prêtes », « En cours » et « Terminées » ;
- les informations de l'étudiant, du bailleur, du logement, du loyer, de la caution, de la période et du statut ;
- une action « Étudier » pour le dossier à valider et une action « Confirmer l'entrée » pour un dossier prêt à démarrer.

La liste montre au moins deux demandes pour un même logement. Le modèle autorise donc plusieurs DEMANDE_LOCATION liées au même LOGEMENT. Aucun classement automatique, ordre d'arrivée prioritaire ou score de candidature n'est visible.

La liste ADM-09 est présente sur la page Desktop. Aucun écran ADM-09 équivalent n'a été trouvé dans les pages Tablette et Mobile ; cet écart responsive est suivi par OPEN-043.

## 5. Validation d'une demande

La fenêtre « Valider la demande » présente un récapitulatif comprenant :
- le demandeur et le bailleur ;
- la date d'entrée souhaitée ;
- le loyer mensuel affiché et son circuit de paiement ;
- la caution et son circuit de paiement.

La fenêtre indique ensuite comme conséquences de la validation :
- une autre demande concernant le même logement est déclinée et l'étudiante concernée est prévenue ;
- le logement est retiré de la recherche ;
- les instructions de paiement sont envoyées à l'étudiant ;
- l'étudiant est averti par WhatsApp et par e-mail ; le bailleur est également informé.

L'administrateur doit cocher une confirmation explicite (« Je confirme la validation de cette location ») avant d'utiliser l'action « Valider la location ».

Ces éléments décrivent les conséquences montrées par l'interface. Ils ne suffisent pas à déterminer si le déclassement de toutes les autres demandes concurrentes est systématique, les critères de choix de l'étudiant retenu, ou les conditions de remise en ligne du logement si la validation échoue ou est annulée. Ces règles restent ouvertes dans OPEN-024.

Le rôle exact du bailleur dans la décision finale n'est pas décrit par cette fenêtre. Toute réponse ou validation requise du bailleur doit être transmise à ZEYNA, enregistrée puis relayée à l'étudiant conformément à DEC-002. Ce point reste ouvert dans OPEN-025.

## 6. De la demande validée à la location

Le MCD distingue les deux objets :
- **DEMANDE_LOCATION** conserve la candidature et son historique de décision ;
- **LOCATION** représente la relation locative qui peut résulter d'une demande acceptée.

Une demande validée peut produire au plus une location. La LOCATION doit pouvoir exister avant la confirmation de l'entrée physique : l'état « Prête à démarrer » précède l'état « En cours » montré après confirmation. La date exacte de création de l'objet par rapport à la validation administrative et aux paiements reste à détailler dans OPEN-025 et OPEN-028. La distinction entre période convenue, entrée effective et échéances est formalisée dans [SPEC-LOC-003 — Processus de location, contrat et échéancier](./processus-location-contrat-et-echeancier.md).

La maquette utilise des références de type « LC-... » dans la liste et dans les fenêtres. Elle ne permet pas de déterminer si la référence visible est conservée à l'identique entre la demande et la location créée ou si deux références différentes sont affichées. Ce détail ne doit pas conduire à fusionner les entités métier.

## 7. Confirmation de l'entrée — ADM-09

La variante « Confirmer l'entrée » est distincte de la validation de la demande. Elle présente :
- la caution reçue ;
- le premier loyer reçu ;
- la date d'entrée ;
- le montant de caution reversé au bailleur ;
- la marge ZEYNA sur le loyer ;
- les loyers suivants à reverser au bailleur.

L'administrateur doit confirmer explicitement que l'étudiant est entré dans les lieux avant d'utiliser l'action « Confirmer l'entrée ». Le bailleur et l'étudiant sont alors prévenus par WhatsApp et par e-mail.

La confirmation d'entrée ne doit pas être assimilée à la seule validation du dossier ni au simple envoi des instructions de paiement. Les mouvements financiers détaillés, les preuves, les échéances et les conditions juridiques relèvent des processus de paiement et de gestion locative associés ; ils restent soumis à OPEN-029 à OPEN-045.

## 8. États visibles

ADM-09 présente les libellés suivants dans la liste ou les onglets :
- « À valider » ;
- « En attente de paiement » ;
- « Prête à démarrer » ;
- « En cours » ;
- « Terminée » ;
- « Annulée ».

Ces libellés sont des états d'interface constatés. La maquette ne précise pas complètement leur répartition entre DEMANDE_LOCATION et LOCATION, ni toutes les transitions, causes d'annulation, retours arrière et conditions de réouverture du logement. Le MCD conserve les deux cycles de vie séparés ; les transitions exactes restent à définir dans OPEN-025 et OPEN-028.

## 9. Entités et relations mobilisées

- **DEMANDE_LOCATION :** demande explicite, demandeur, logement, version d'offre, visite d'origine facultative, date d'entrée souhaitée, montants affichés de référence, état et dates.
- **PIECE_DEMANDE_LOCATION :** entité provisoire, à activer seulement si une liste de pièces est décidée.
- **DECISION_DEMANDE_LOCATION :** examens successifs, issue, motif interne, message communicable, retour du bailleur relayé et compte Administrateur auteur.
- **LOCATION :** relation locative issue d'une demande acceptée, avec son propre cycle de vie, ses parties et ses conditions convenues.
- **ECHANGE_MEDIATION :** échanges de traitement avec l'étudiant ou le bailleur, toujours relayés par ZEYNA.
- **EVENEMENT_METIER / NOTIFICATION :** historique des actions et information des parties.

Une demande de location vise un seul logement ; un logement peut recevoir plusieurs demandes. Une demande ne produit pas plusieurs locations. Les décisions et leurs auteurs restent historisés.

## 10. Points restant ouverts

- **OPEN-022 :** point d'entrée et formulaire étudiant absents ; champs, compte requis, référence et confirmation de dépôt.
- **OPEN-023 :** pièces, critères d'éligibilité, informations consultées par le bailleur et conservation.
- **OPEN-024 :** concurrence, critères de sélection, déclinaison des autres demandes et remise en ligne éventuelle du logement.
- **OPEN-025 :** états, transitions, motifs, délais, recours, rôle du bailleur et séparation exacte entre demande et location.
- **OPEN-028 :** calendrier de location et dates contractuelles.
- **OPEN-043 :** déclinaison responsive des écrans ADM-09 absents des pages Tablette et Mobile.
- **OPEN-045 :** conformité juridique, comptable et protection des données avant mise en production.

## 11. Conditions de cohérence avant développement

- Une demande de location doit être créée par une action explicite ; aucune conversion automatique d'une visite ou d'un avis post-visite.
- Une demande et une location sont deux objets métier distincts.
- Plusieurs demandes peuvent viser le même logement ; aucune priorité automatique n'est ajoutée sans décision.
- La validation et la confirmation de l'entrée sont deux opérations distinctes.
- Les échanges entre étudiant et bailleur passent exclusivement par ZEYNA.
- Les pièces justificatives ne sont pas collectées tant que leur nécessité et leur traitement ne sont pas décidés.
- Les statuts et conséquences de validation ne sont pas automatisés au-delà de ce qui est effectivement décidé.
