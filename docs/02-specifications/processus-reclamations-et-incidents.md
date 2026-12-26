# Réclamations et incidents

**Référence :** SPEC-ADM-001  
**Version :** 2.0  
**Date :** 25 décembre 2026  
**Statut :** Validée pour la modélisation.  
**Écrans :** ADM-10, ADM-11  
**Décisions :** DEC-002, DEC-054, DEC-090, DEC-094

## 1. Saisie
ZEYNA saisit chaque réclamation reçue par WhatsApp, téléphone ou formulaire. Il n’existe ni formulaire public dédié, ni décision automatique, ni échange direct entre étudiant et bailleur.

| Champ | Règle |
|---|---|
| Type | Obligatoire : LOGEMENT_NON_CONFORME, PAIEMENT_CAUTION, VISITE, PRIX_AFFICHE, AUTRE |
| Personne concernée | Obligatoire : étudiant ou bailleur ; si elle est inconnue, ZEYNA crée sa fiche avec nom et téléphone |
| Lié à | Facultatif : au plus une visite, une annonce ou une location |
| Canal | Obligatoire, sans valeur par défaut : WHATSAPP, TELEPHONE, FORMULAIRE |
| Description | Obligatoire |

## 2. Statuts

| Statut | Action | Suivant |
|---|---|---|
| OUVERTE | Prendre en charge | EN_COURS, RESOLUE |
| EN_COURS | Décider et clôturer | RESOLUE |
| RESOLUE | Consultation seule | aucune |

« Clôturer sans suite » mène à RESOLUE avec l’issue SANS_SUITE et un motif. Pas de réouverture : un nouveau signalement crée une nouvelle réclamation.

## 3. Traitement
La prise en charge désigne un administrateur responsable, distinct au besoin de celui qui a saisi. Les échanges avec chaque partie sont consignés comme médiation ; les notes internes ne sont jamais transmises.

## 4. Pièces et export
ZEYNA peut importer les pièces reçues : PDF, JPG ou PNG, 5 Mo au plus, accès administrateur. L’export CSV reprend les filtres affichés, sans coordonnées complètes, contenu des messages ni notes.

## 5. Maquette
La création n’existe qu’en Desktop (DEC-091). L’import de pièces est à ajouter à ADM-11.
