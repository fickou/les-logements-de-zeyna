# Processus de gestion d'une location et du contrat

**Référence :** SPEC-GER-001  
**Version :** 1.0 — spécification initiale à compléter  
**Date :** 22 décembre 2026  
**Écrans :** ADM-09 — Locations ; ADM-12 — Location, fiche  
**Décisions :** DEC-002, DEC-018, DEC-054

## 1. Objectif

Décrire le passage d'une demande de location validée à une location dont l'entrée est confirmée, puis le suivi de cette location dans ADM-12. Ce processus couvre également le contrat généré par la plateforme et son état de signature tel que présenté dans la fiche.

## 2. Acteurs

- Étudiant qui devient locataire après validation de la demande.
- Bailleur associé à la location.
- Membre ZEYNA habilité à valider la demande, confirmer l'entrée et suivre le dossier.
- Composant de génération de document de la plateforme.

Les communications et décisions entre étudiant et bailleur restent médiatisées par ZEYNA (DEC-002).

## 3. ADM-09 — Validation et entrée dans les lieux

ADM-09 distingue deux opérations :
1. **Valider la demande** : contrôle du dossier et confirmation de la location retenue. L'écran présente le logement, l'étudiant, le bailleur, l'entrée souhaitée, le loyer, la caution, les autres demandes et la visibilité de l'offre. L'action est conditionnée par une case de confirmation.
2. **Confirmer l'entrée** : opération distincte une fois les prérequis affichés comme reçus. L'écran montre notamment le premier loyer, la caution, la date d'entrée, les montants à reverser au bailleur et la marge ZEYNA.

L'acceptation de la demande ne doit donc pas être confondue avec la confirmation effective de l'entrée.

## 4. ADM-12 — Contenu de la fiche de location

La fiche présente les groupes d'informations suivants :

### Parties
- étudiant/locataire : nom, téléphone, e-mail et accès à sa fiche ;
- bailleur : nom, téléphone, état du compte et accès à sa fiche.

### Prix, marge et encaissement
- loyer demandé par le bailleur ;
- marge ZEYNA ;
- prix affiché à l'étudiant ;
- caution ;
- circuit d'encaissement du loyer ;
- règles d'encaissement et de reversement de la caution ;
- revenu ZEYNA estimé, sans présumer d'un calcul comptable définitif.

### Suivi des loyers
- échéance ;
- montant ;
- mode de paiement ;
- date de réception ;
- montant et date du reversement ;
- état du paiement.

### Contrat
- document généré par la plateforme ;
- date de génération ;
- état de signature par l'étudiant et le bailleur ;
- accès au téléchargement du PDF final.

### Historique et alertes
- décisions et événements de la location ;
- paiements et retards ;
- notes internes ZEYNA ;
- action de signalement d'un incident.

## 5. Cycle de vie conceptuel

La maquette montre notamment les états « À valider », « En attente de paiement », « Prête à démarrer », « En cours », « Terminée » et « Annulée ». Le parcours visible sépare :
- l'examen et la validation de la demande ;
- la préparation, incluant les montants et paiements requis ;
- la confirmation de l'entrée ;
- le suivi de la période de location ;
- la fin de location et la restitution de la caution.

Les transitions précises (annulation, retard, entrée reportée, fin anticipée, renouvellement) restent à définir. Aucun état ou délai supplémentaire ne doit être inventé silencieusement.

## 6. Génération et signature du contrat

La fiche ADM-12 présente un contrat généré par la plateforme, avec date de génération, état signé par l'étudiant et le bailleur et lien de téléchargement.

Le MVP doit permettre :
- de générer le document à partir des données validées de la location ;
- d'identifier sa version et de conserver le document final ;
- d'associer le document aux parties et à la location ;
- de suivre séparément l'état de signature de chaque partie ;
- de rendre le PDF final accessible aux parties autorisées et à ZEYNA.

Figma ne définit pas le modèle contractuel, les clauses, le circuit de signature, le mode de preuve, ni l'éventuel prestataire. Aucun mécanisme de signature électronique juridiquement probant ne peut être présumé choisi.

## 7. Règles de gestion

- Une location découle d'une demande explicite et validée ; elle ne découle pas automatiquement de la visite (DEC-018).
- La demande validée et l'entrée confirmée sont deux étapes distinctes.
- La fiche de location centralise les montants, échéances, contrat et historique.
- Les événements financiers ne doivent pas être confondus avec le statut global de la location.
- L'accès à la fiche, au contrat et aux pièces est limité aux utilisateurs autorisés.
- Toute modification d'une donnée contractuelle importante doit être historisée ; le traitement des avenants est à arbitrer.
- Les échanges avec le bailleur passent par ZEYNA.

## 8. Points ouverts

- OPEN-023 à OPEN-025 : constitution, décision et priorisation de la demande.
- OPEN-026 et OPEN-027 : contrat, version et signature.
- OPEN-028 : périodes, échéances, prorata et fin anticipée.
- OPEN-030 à OPEN-034 : flux financiers et caution.
- OPEN-042 : habilitations.
- OPEN-045 : validation juridique et comptable.

## 9. Critères d'acceptation provisoires

- ADM-09 permet d'examiner et de valider une demande distinctement de la confirmation de l'entrée.
- Une fois l'entrée confirmée, la location apparaît avec son état approprié dans ADM-12.
- La fiche expose les parties, montants, échéances, contrat, événements et alertes.
- Le contrat généré est versionné et accessible aux personnes autorisées.
- Le statut de signature est conservé séparément pour chaque partie.
- Les transitions et opérations ayant un impact juridique ou financier sont historisées.
