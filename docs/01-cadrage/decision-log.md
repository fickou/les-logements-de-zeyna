# Journal des décisions — Les Logements de ZEYNA

Ce document conserve les décisions métier et architecturales qui influencent la conception. Toute décision doit être traçable, datée et reliée aux livrables concernés.

## DEC-001 — Exclusivité des profils étudiant et bailleur

- **Date :** 20 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La documentation Figma soulevait la question de savoir si une même personne pouvait être à la fois étudiante et bailleur.
- **Décision :** Un même compte ne peut pas cumuler les profils opérationnels étudiant et bailleur.
- **Conséquences :**
  - Le système doit empêcher qu'un compte soit activé simultanément comme étudiant et bailleur.
  - La demande de devenir bailleur doit être contrôlée par rapport au profil opérationnel déjà attribué au compte.
  - Le modèle doit distinguer identité, profil métier, statut du compte et rôles d'autorisation internes.
- **Points non tranchés :** Cette décision ne définit pas le cumul éventuel avec un rôle interne ZEYNA (administrateur, opérateur, gestionnaire). Les rôles internes seront précisés dans la matrice RBAC.

## DEC-002 — ZEYNA comme intermédiaire obligatoire entre étudiant et bailleur

- **Date :** 20 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le parcours initial issu de la maquette pouvait laisser penser que l'étudiant et le bailleur échangeaient directement au sujet d'une demande de visite ou d'une location.
- **Décision :** Tous les échanges relationnels et opérationnels entre un étudiant et un bailleur doivent obligatoirement passer par ZEYNA. Le flux autorisé est `Étudiant → ZEYNA → Bailleur`, puis `Bailleur → ZEYNA → Étudiant`. Aucun échange direct étudiant–bailleur ou bailleur–étudiant n'est autorisé dans le cadre du service.
- **Conséquences :**
  - Une demande de l'étudiant est adressée à ZEYNA ; ZEYNA la transmet au bailleur.
  - La réponse ou proposition du bailleur est adressée à ZEYNA ; ZEYNA la transmet à l'étudiant.
  - Les demandes, réponses, propositions de créneaux, confirmations, annulations et informations liées à une location suivent ce circuit.
  - Les coordonnées personnelles de l'étudiant et du bailleur ne doivent pas être échangées directement par défaut. Les modalités précises de visibilité des coordonnées restent à spécifier.
  - Les échanges et leurs relais doivent être traçables afin que ZEYNA puisse suivre les dossiers et justifier les décisions.
  - Les écrans de l'espace étudiant et de l'espace bailleur doivent présenter ZEYNA comme interlocuteur et ne pas créer de canal de communication directe entre les deux parties.
- **Points non tranchés :** La médiation sera-t-elle effectuée manuellement par l'équipe ZEYNA, automatiquement par la plateforme, ou selon un fonctionnement mixte ? Les canaux de transmission (messagerie interne, téléphone, WhatsApp, e-mail ou combinaison) et les règles de divulgation des coordonnées doivent encore être définis. Le circuit financier est traité séparément par `DEC-003` et ne modifie pas l'interdiction de communication directe entre étudiant et bailleur.


## DEC-003 — Circuit des paiements de loyer et des cautions

- **Date :** 20 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le principe d'intermédiation obligatoire par ZEYNA (`DEC-002`) devait être distingué du circuit d'encaissement des loyers et des cautions.
- **Décision :**
  - **Loyer avec marge ZEYNA :** le paiement passe par ZEYNA, qui encaisse le montant dû par l'étudiant puis reverse au bailleur la somme qui lui revient.
  - **Loyer sans marge ZEYNA :** le paiement du loyer est effectué directement par l'étudiant au bailleur ; ZEYNA n'encaisse pas ce loyer.
  - **Caution :** tous les paiements et mouvements de caution passent obligatoirement par ZEYNA, que ZEYNA applique ou non une marge sur le loyer. Le circuit de caution est donc indépendant de la règle de marge appliquée au loyer.
  - **Communication :** cette distinction financière ne crée aucun canal de communication directe entre étudiant et bailleur. Tous leurs échanges relationnels et opérationnels restent médiatisés par ZEYNA conformément à `DEC-002`.
- **Conséquences :**
  - Le modèle financier doit représenter un circuit de paiement du loyer conditionné par la marge, distinct du circuit de caution qui passe toujours par ZEYNA.
  - Les paiements de loyer encaissés par ZEYNA doivent permettre de suivre l'encaissement et le reversement au bailleur.
  - Les cautions doivent disposer d'un historique de mouvements géré par ZEYNA, incluant au minimum leur encaissement et les opérations de reversement ou de restitution prévues dans le cycle de location.
  - Les écrans et les contrats ne doivent pas laisser croire que ZEYNA encaisse systématiquement les loyers lorsque sa marge est nulle.
- **Points non tranchés :** Les règles de calcul et de ventilation d'une éventuelle marge sur la caution, les justificatifs attendus, les moyens et délais de paiement, les conditions de retenue et de restitution ainsi que le cadre juridique, fiscal et comptable restent à spécifier ou à valider (`OPEN-005`, `OPEN-006`).
