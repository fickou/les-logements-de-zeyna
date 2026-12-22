# Processus de demande bailleur et contrôle du droit — PRO-01

**Référence :** SPEC-PRO-001  
**Version :** 1.2 — périmètre simplifié V1.0 (DEC-061 et DEC-062)  
**Date :** 22 décembre 2026  
**Statut :** Référence fonctionnelle du parcours ; OPEN-016 reste ouvert pour les exigences juridiques et documentaires  
**Périmètre :** MVP V1.0 — PRO-01, BAI-04, ADM-01 et ADM-02  
**Écrans de référence :** PRO-01 Desktop, Tablette et Mobile

## 1. Principe

Le parcours comporte deux contrôles simples et distincts :

1. **PRO-01** recueille la demande générale de la personne qui souhaite devenir bailleur et la qualité dans laquelle elle déclare intervenir.
2. **Avant la publication de chaque annonce**, ZEYNA vérifie manuellement que la personne qui propose le logement dispose bien du droit nécessaire ou d'un mandat valable.

L'acceptation de la demande bailleur donne accès à l'espace bailleur. Elle ne vaut jamais autorisation générale de publier tous les logements que la personne pourrait proposer.

## 2. Formulaire PRO-01

Conserver les champs généraux représentés dans Figma :

- prénom et nom ;
- téléphone / WhatsApp ;
- e-mail facultatif ;
- nombre approximatif de logements à proposer ;
- quartier principal ;
- message facultatif ;
- consentement à être recontacté par ZEYNA.

Le champ « Vous êtes » propose trois choix exclusifs, conformément à DEC-011 :

- **Propriétaire** ;
- **Titulaire d'un autre droit** permettant potentiellement la mise en location ;
- **Représentant mandaté**.

La déclaration est indicative. Elle ne prouve pas le droit sur un logement précis et ne dispense pas du contrôle avant publication. Un candidat peut proposer plusieurs logements dans des situations différentes.

Pour une personne déjà étudiante et connectée, la demande est rattachée au compte existant ; aucun second compte n'est créé (DEC-055 et DEC-058). Les variantes Desktop, Tablette et Mobile conservent le même contenu fonctionnel.

## 3. Contrôle simple par logement avant publication

Pour chaque annonce/version soumise, le dossier de contrôle identifie :

- la personne qui propose le logement ;
- la personne titulaire du droit ;
- la qualité examinée : PROPRIETAIRE, TITULAIRE_AUTRE_DROIT ou REPRESENTANT_MANDATE ;
- le résultat du contrôle, sa date, le motif/commentaire et l'administrateur qui l'a effectué.

La personne qui propose et le titulaire peuvent être la même personne. Lorsqu'un candidat agit comme représentant, les deux personnes sont identifiées séparément.

ZEYNA examine manuellement les justificatifs appropriés à la situation : preuve de propriété, preuve d'un autre droit autorisant effectivement la mise en location ou mandat du représentant accompagné de la preuve du droit du titulaire. La vérification porte sur le logement concerné. Une déclaration générale dans PRO-01 ou un mandat portant sur un autre logement ne suffit pas.

Le contrôle et les justificatifs examinés sont consignés dans les entités existantes CONTROLE_DROIT_PROPOSITION et JUSTIFICATIF_DROIT_PROPOSITION. La V1.0 ne gère pas un cycle de vie complet des mandats et ne vérifie pas automatiquement leur validité juridique.

## 4. Cas hors parcours standard

Conformément à DEC-060, les personnes morales, indivisions et successions ne sont pas représentées par une PERSONNE fictive et ne suivent pas le parcours standard automatisé. L'équipe ZEYNA les examine manuellement au cas par cas. Aucune annonce ne peut être publiée sans décision humaine favorable.

## 5. Limites volontaires de la V1.0

Ne sont pas prévus dans le MVP :

- une entité autonome MANDAT ;
- la gestion des versions, renouvellements ou révocations de mandats ;
- un registre structuré des signataires ou des actes détaillés autorisés ;
- un workflow automatisé de vérification documentaire ou juridique ;
- le téléversement et le stockage des copies de pièces sensibles ;
- un écran supplémentaire consacré à la gestion des mandats.

Le back-office conserve uniquement les informations de contrôle nécessaires à la décision de publication. Les pièces exactes recevables et les modalités légales de vérification restent à préciser avant production (OPEN-016 / OPEN-045).

## 6. Correspondance MCD

- DEMANDE_BAILLEUR conserve la qualité générale déclarée du candidat (qualite_declaree).
- CONTROLE_DROIT_PROPOSITION est lié à une VERSION_ANNONCE, à la personne proposante, au titulaire du droit et à la qualité examinée (qualite_examinee).
- JUSTIFICATIF_DROIT_PROPOSITION conserve la trace générique du justificatif et du contrôle, sans copie de fichier.
- Aucune nouvelle entité ni relation supplémentaire n'est nécessaire pour ce parcours simplifié.

**DATA-OPEN-07 est résolu** par DEC-061 et DEC-062. OPEN-016 reste ouvert pour les détails juridiques et opérationnels qui ne nécessitent pas d'élargir le MCD.

## 7. Écrans Figma de référence

- [PRO-01 — Demande bailleur Desktop](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-1671)
- [PRO-01 — Demande bailleur Tablette](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-1899)
- [PRO-01 — Demande bailleur Mobile](https://www.figma.com/design/p8gbKpfVoZxjDKXdGIAG3H/Les-Logements-de-ZEYNA?node-id=1-2127)
