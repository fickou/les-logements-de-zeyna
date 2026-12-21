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


## DEC-004 — Demande de visite sans compte et rattachement ultérieur

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le parcours Figma permet d'initier une demande de visite depuis une fiche logement, puis de rattacher la demande à un compte lors de l'inscription. Il fallait confirmer si la création préalable d'un compte était obligatoire.
- **Décision :**
  - Un visiteur non connecté peut soumettre une demande de visite sans créer préalablement un compte étudiant.
  - Après la soumission, la plateforme enregistre la demande et fournit au demandeur une référence de suivi.
  - Si ce visiteur crée ensuite un compte étudiant avec la même adresse e-mail, la demande antérieure est automatiquement rattachée à son compte après validation du code envoyé à cette adresse (DEC-005).
  - La validation du code envoyé par e-mail constitue une condition préalable au rattachement. La nature exacte de cette vérification est précisée par DEC-005 : elle confirme le contrôle de l'adresse e-mail, pas l'identité civile.
- **Conséquences :**
  - Le formulaire public doit recueillir les informations nécessaires pour enregistrer la demande et permettre à ZEYNA de recontacter le demandeur.
  - Une demande créée sans compte doit pouvoir exister indépendamment d'un compte étudiant, tout en conservant une référence unique.
  - Le système doit empêcher qu'une personne accède à une demande qui ne lui appartient pas au moyen de la seule connaissance d'une référence publique.
  - Le rattachement doit être déclenché après validation du code envoyé à l'adresse e-mail et être traçable (date, compte associé et opération réalisée).
  - L'inscription ultérieure ne doit pas obliger le visiteur à soumettre une seconde demande pour le même logement.
- **Évolution :** le mécanisme de vérification de l'adresse e-mail est décidé dans `DEC-005`. La gestion des coordonnées modifiées et le traitement des demandes dont le rattachement échoue restent à spécifier.


## DEC-005 — Vérification de l'adresse e-mail pour le rattachement d'une demande

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La décision `DEC-004` autorise un visiteur à soumettre une demande de visite sans compte, puis à la rattacher à son compte étudiant après vérification. Le mécanisme de vérification devait être choisi.
- **Décision :**
  - Le visiteur doit renseigner une adresse e-mail dans sa demande de visite.
  - Lorsqu'il crée ultérieurement son compte étudiant avec la même adresse e-mail que celle fournie dans la demande, la plateforme lui envoie un code de vérification à cette adresse.
  - Le rattachement automatique de la demande au compte étudiant n'a lieu qu'après saisie et validation correcte du code.
  - La seule connaissance de la référence publique de la demande ou la simple saisie de l'adresse e-mail ne suffit pas à autoriser le rattachement.
  - Cette vérification établit que le demandeur contrôle l'adresse e-mail utilisée ; elle ne constitue pas, à elle seule, une vérification de son identité civile.
- **Conséquences :**
  - L'adresse e-mail devient obligatoire dans le formulaire public de demande de visite.
  - Le compte étudiant doit utiliser la même adresse e-mail que celle enregistrée sur la demande pour bénéficier du rattachement automatique selon ce mécanisme.
  - Une demande ne doit jamais être rattachée avant la validation du code.
  - Le résultat de la vérification et l'opération de rattachement doivent être traçables. Le code lui-même ne doit pas être conservé en clair dans les journaux.
- **Évolution :** la durée de validité du code est fixée à cinq minutes par `DEC-006`. Le nombre maximal de tentatives, les règles de renvoi et de limitation, la conduite à tenir en cas d'adresse inaccessible ou modifiée et le traitement de plusieurs demandes non rattachées associées à une même adresse restent à spécifier.


## DEC-006 — Durée de validité du code de vérification par e-mail

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le mécanisme de rattachement défini par `DEC-005` nécessite une durée de validité limitée pour le code envoyé à l'adresse e-mail utilisée lors de la demande de visite.
- **Décision :** Chaque code de vérification envoyé par e-mail est valable pendant **cinq minutes** à compter de son émission. Passé ce délai, le code est expiré et ne peut plus autoriser le rattachement de la demande au compte étudiant.
- **Conséquences :**
  - La plateforme doit enregistrer l'heure d'émission du code et contrôler son expiration côté serveur.
  - Un code expiré doit être refusé, même si sa valeur est correcte.
  - Le demandeur doit pouvoir engager une nouvelle demande de code selon des règles de renvoi et de limitation qui restent à définir.
  - L'expiration ne doit pas supprimer la demande de visite ; elle bloque uniquement le rattachement tant qu'un code valide n'a pas été vérifié.
- **Évolution :** le nombre maximal de tentatives par code est fixé à cinq par `DEC-007`. Le délai et la fréquence de renvoi, les mécanismes de limitation anti-abus, la durée de conservation des traces de vérification et le traitement des demandes multiples ou des changements d'adresse restent à spécifier.


## DEC-007 — Nombre maximal de tentatives de saisie d'un code e-mail

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le code de vérification par e-mail défini par `DEC-005` et limité à cinq minutes par `DEC-006` doit également être protégé contre les essais répétés.
- **Décision :** Chaque code envoyé par e-mail autorise au maximum **cinq tentatives de saisie**. Une tentative correspond à la soumission d'une valeur de code pour vérification. Dès la cinquième saisie incorrecte, le code concerné est invalidé et toute tentative ultérieure avec ce même code est refusée.
- **Conséquences :**
  - Le compteur de tentatives est associé à chaque code émis.
  - Une saisie correcte avant invalidation permet de valider l'adresse e-mail et de poursuivre le rattachement.
  - Après cinq saisies incorrectes, le demandeur doit obtenir un nouveau code ; l'ancien code ne peut plus être utilisé, même s'il n'a pas encore atteint sa limite de cinq minutes.
  - L'invalidation du code ne supprime pas la demande de visite et ne bloque pas à elle seule le compte étudiant. Les règles de renvoi et de limitation des nouvelles émissions restent à spécifier.
- **Évolution :** les règles de renvoi et de protection contre les demandes automatisées sont fixées par `DEC-008` et `DEC-009`. La durée de conservation des traces, le traitement des adresses inaccessibles ou modifiées et des demandes multiples restent à préciser.


## DEC-008 — Renvoi des codes et protection contre les demandes automatisées

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Les décisions `DEC-005`, `DEC-006` et `DEC-007` définissent l'envoi d'un code e-mail, sa validité de cinq minutes et les cinq tentatives de saisie autorisées. Il fallait encadrer les renvois et limiter les abus automatisés.
- **Décision — limites par adresse e-mail :**
  - Un délai minimal de **60 secondes** doit séparer deux émissions de code vers une même adresse.
  - La plateforme peut émettre au maximum **trois codes sur une fenêtre glissante de 15 minutes** pour une même adresse e-mail. Lorsque cette limite est atteinte, toute nouvelle émission vers cette adresse est bloquée pendant **30 minutes** à compter de l'atteinte du seuil.
  - La plateforme peut émettre au maximum **dix codes sur une fenêtre glissante de 24 heures** pour une même adresse e-mail. Lorsque cette limite est atteinte, aucune nouvelle émission n'est autorisée tant qu'une émission antérieure n'est pas sortie de cette fenêtre.
  - Toute nouvelle émission autorisée invalide immédiatement le code précédemment actif pour cette adresse et ce parcours de vérification.
- **Décision — protection contre l'automatisation et confidentialité :**
  - La plateforme détecte les demandes répétées provenant d'une même adresse IP et peut utiliser ce signal pour renforcer les contrôles.
  - Un CAPTCHA est déclenché lorsque le comportement observé paraît suspect ou automatisé.
  - Des limitations temporaires peuvent être appliquées en fonction du risque ; une adresse IP partagée, notamment sur un réseau universitaire, ne doit pas faire l'objet d'un blocage permanent et systématique.
  - Les réponses affichées ne doivent pas révéler si l'adresse e-mail est déjà associée à un compte.
  - Les traces techniques peuvent conserver les informations nécessaires à la sécurité et à l'audit, mais les codes de vérification ne doivent jamais être enregistrés en clair dans les journaux.
- **Conséquences :**
  - Les fenêtres de 15 minutes et de 24 heures sont évaluées côté serveur, avec une logique glissante.
  - Les compteurs et les invalidations doivent être appliqués de façon atomique afin d'éviter les dépassements lors de demandes concurrentes.
  - Les réponses publiques doivent rester neutres et ne pas permettre l'énumération des comptes.
  - Les contrôles basés sur l'adresse IP doivent tenir compte des réseaux partagés et privilégier les mesures graduées.
- **Évolution :** les niveaux de contrôle en cas de récidive et les règles de conservation des journaux sont précisés par `DEC-010`. Les procédures pour les adresses e-mail inaccessibles ou modifiées et les demandes multiples restent à spécifier.


## DEC-009 — Déclenchement du CAPTCHA et suspension temporaire après échec

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** `DEC-008` fixe les limites d'émission des codes par adresse e-mail et prévoit un CAPTCHA conditionnel. Le seuil initial et le traitement d'un CAPTCHA échoué doivent être explicités, en tenant compte des réseaux partagés.
- **Décision :**
  - Lorsqu'une même adresse IP soumet **plus de cinq demandes de code en dix minutes** à destination de plusieurs adresses e-mail différentes, un CAPTCHA est déclenché pour les demandes suivantes concernées.
  - Le seuil est évalué sur une fenêtre glissante de dix minutes. « Plus de cinq » signifie que le déclenchement intervient à partir de la sixième demande répondant à ce critère.
  - Si le CAPTCHA échoue, les demandes de code sont suspendues pendant **quinze minutes pour la session concernée**.
  - La suspension de quinze minutes s'applique à la session concernée, et non automatiquement à toutes les personnes partageant la même adresse IP.
  - En cas de répétition de comportements suspects, la plateforme renforce progressivement les contrôles. Les mesures supplémentaires doivent rester graduées et proportionnées au risque.
  - Une adresse IP partagée, notamment celle d'un réseau universitaire, ne doit pas faire l'objet d'un blocage permanent et systématique sur le seul fondement de son partage.
- **Conséquences :**
  - Le comptage des demandes par IP et par fenêtre glissante doit être réalisé côté serveur.
  - Le contrôle doit prendre en compte la diversité des adresses e-mail ciblées afin de ne pas assimiler un usage normal multi-utilisateur à une automatisation certaine.
  - L'état de suspension de quinze minutes est associé à la session qui a échoué au CAPTCHA ; une autre session utilisant la même IP n'est pas automatiquement suspendue par cette seule règle.
  - Les événements de déclenchement, de réussite ou d'échec du CAPTCHA et de suspension doivent être journalisés sans conserver les codes de vérification en clair.
- **Évolution :** les délais de suspension et la conservation des journaux de sécurité sont fixés par `DEC-010`. Les critères techniques permettant d'identifier un comportement suspect persistant, la durée exacte des contrôles renforcés en cas de récidive au-delà des règles prévues par `DEC-010`, ainsi que les procédures pour les adresses e-mail inaccessibles ou modifiées et les demandes multiples restent à spécifier.


## DEC-010 — Renforcement après échecs répétés et conservation des journaux de sécurité

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** `DEC-009` définit le déclenchement initial du CAPTCHA et une suspension de quinze minutes après un échec. Des règles complémentaires sont nécessaires pour les récidives et la conservation des traces techniques de sécurité.
- **Décision — récidive des échecs CAPTCHA :**
  - Lorsqu'une session échoue une deuxième fois à un CAPTCHA dans une fenêtre glissante de 24 heures, les demandes de code depuis cette session sont suspendues pendant **une heure**.
  - Cette suspension d'une heure remplace, pour cet événement, la suspension initiale de quinze minutes ; elle ne s'ajoute pas à celle-ci.
  - En présence d'un comportement suspect persistant, les demandes de code suivantes de la session concernée doivent systématiquement passer par un CAPTCHA pendant **24 heures**.
  - Les seuils techniques permettant de caractériser un comportement suspect persistant doivent être documentés et rester proportionnés au risque. Le simple partage d'une adresse IP, notamment sur un réseau universitaire, ne suffit pas à justifier un blocage permanent ou collectif.
- **Décision — journaux de sécurité :**
  - Les journaux de sécurité sont conservés pendant **90 jours**.
  - Ils peuvent contenir la date et l'heure de l'événement, le type de tentative, le résultat du CAPTCHA et des identifiants techniques pseudonymisés nécessaires à la sécurité.
  - Les codes de vérification ne doivent jamais être enregistrés en clair dans les journaux.
  - L'accès aux journaux est réservé aux membres ZEYNA expressément autorisés pour les opérations de sécurité, de support ou d'audit.
  - La suppression des journaux est automatisée à l'expiration des 90 jours, sous réserve des obligations légales ou réglementaires de conservation qui devront être vérifiées avant mise en production.
- **Conséquences :**
  - Le suivi des échecs CAPTCHA doit permettre de détecter un deuxième échec dans une fenêtre glissante de 24 heures pour une même session.
  - Les suspensions et l'exigence de CAPTCHA systématique sont appliquées côté serveur et associées à la session concernée.
  - Les journaux doivent être protégés contre les accès non autorisés et ne contenir que les identifiants techniques pseudonymisés nécessaires.
  - Une politique de purge automatique doit supprimer les journaux à l'échéance, sauf conservation légalement requise et dûment encadrée.
- **Points non tranchés :** Les critères précis du comportement suspect persistant, les rôles ZEYNA autorisés à consulter les journaux et les obligations légales/réglementaires applicables au délai de conservation doivent être confirmés avant production.


## DEC-011 — Vérification du droit du bailleur à proposer un logement

- **Date :** 21 décembre 2026
- **Statut :** Principe accepté — justificatifs et contrôle juridique à préciser
- **Décideur :** Porteur du projet
- **Contexte :** Le processus de publication doit éviter qu'une personne propose un logement sans être propriétaire, sans détenir un droit permettant sa mise en location ou sans être autorisée par la personne qui détient ce droit. Le point était suivi dans OPEN-016.
- **Décision :**
  - Avant la publication d'une annonce, ZEYNA vérifie que le bailleur est dans l'une des situations suivantes : **propriétaire du logement** ; **titulaire d'un droit dont la portée permet de proposer le logement à la location** ; ou **représentant du propriétaire ou du titulaire de ce droit, muni d'un mandat écrit et vérifiable**.
  - Le contrôle documentaire est adapté à la situation déclarée. Aucun document pris isolément n'est réputé suffisant dans tous les cas.
  - Pour un propriétaire, ZEYNA demande une pièce d'identité et un document officiel permettant d'établir le droit de propriété sur le bien. Lorsque cela est pertinent et disponible, un état des droits réels récent peut servir à vérifier l'identité du titulaire inscrit, la désignation du bien et les charges éventuelles.
  - Pour le titulaire d'un autre droit, ZEYNA demande une pièce d'identité et le document établissant ce droit (par exemple, selon le cas, un bail, un droit de superficie ou une autorisation d'occuper). ZEYNA doit vérifier que la portée de ce droit autorise effectivement la mise en location ; la seule présence d'un titre d'occupation ne vaut pas automatiquement autorisation de louer ou de sous-louer.
  - Pour un représentant, ZEYNA demande sa pièce d'identité, la preuve du droit détenu par la personne qu'il représente et un mandat écrit, signé et vérifiable. Le mandat doit identifier les parties et le logement, préciser sa durée et autoriser explicitement les actes nécessaires à la proposition du logement (notamment sa publicité, l'organisation des visites et la mise en location).
  - Si le dossier est incomplet, ZEYNA peut demander des pièces complémentaires. Si le droit ou le mandat ne peut pas être vérifié, ou ne permet pas de proposer le logement à la location, l'annonce ne peut pas être publiée. Les situations complexes ou contradictoires (notamment indivision, succession ou désaccord entre ayants droit) sont soumises à un examen humain renforcé.
- **Conséquences :**
  - La vérification du droit à proposer le logement devient un contrôle obligatoire du dossier avant publication.
  - Le résultat du contrôle, la catégorie de justificatif examinée, la date et l'auteur de la vérification doivent être traçables dans le dossier d'annonce.
  - Les écrans et les règles de publication doivent distinguer le propriétaire, le titulaire d'un autre droit et le représentant mandaté.
  - Les pièces exactes acceptées, les modalités de vérification auprès des autorités ou émetteurs, les règles applicables aux cas particuliers et la durée de conservation des documents doivent être confirmées dans le cadre d'une revue juridique et de protection des données avant la mise en production.
- **Points restant à préciser :** La liste exhaustive des justificatifs recevables selon chaque situation, les conditions de validité et d'actualité des pièces, les contrôles applicables aux indivisions et successions, ainsi que les obligations de conservation et de protection des documents.


## DEC-012 — Délais cibles de modération des annonces

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le processus de dépôt et de publication d'une annonce nécessite des délais de traitement visibles pour le bailleur, des mécanismes de relance internes et une règle explicite en cas de retard. Le sujet était suivi dans OPEN-017.
- **Décision :**
  - **Confirmation du dépôt :** le système envoie une confirmation automatique dès la soumission de l'annonce.
  - **Première prise en charge :** un membre de l'équipe ZEYNA doit prendre en charge le dossier dans un délai maximal d'**un jour ouvrable** après son dépôt.
  - **Décision de modération :** lorsque le dossier est complet, ZEYNA vise une décision dans un délai maximal de **deux jours ouvrables** à compter de la réception du dossier complet.
  - **Nouvelle vérification après correction :** après réception de l'annonce corrigée et resoumise par le bailleur, ZEYNA vise une nouvelle décision dans un délai maximal de **deux jours ouvrables**.
  - **Dossier incomplet ou vérification externe :** lorsque des justificatifs ou informations manquent, ou qu'une vérification externe est nécessaire, le bailleur en est informé. Le délai de décision est suspendu pendant l'attente des éléments ou du résultat externe, puis reprend à leur réception. Le dossier ne doit jamais rester silencieusement bloqué.
  - **Relance interne :** si le dossier n'a pas été pris en charge dans le délai d'un jour ouvrable, une relance est adressée à l'équipe ZEYNA.
  - **Escalade :** si aucune décision n'a été prise après deux jours ouvrables alors que le dossier est complet et que le délai de traitement court, le dossier est signalé au responsable de la modération.
  - **Absence d'approbation automatique :** le dépassement d'un délai ne déclenche jamais automatiquement la publication. Toutes les vérifications obligatoires et une décision explicite de ZEYNA restent nécessaires.
- **Conséquences :**
  - Le système doit enregistrer les dates de soumission, de prise en charge, de réception des éléments complémentaires, de reprise du délai et de décision.
  - Le bailleur doit pouvoir connaître l'état de traitement de son annonce et être informé d'un retard ou d'une attente liée à des éléments manquants ou à une vérification externe.
  - Les relances et escalades doivent être suivies dans le back-office et rester traçables.
  - Le calcul opérationnel des jours ouvrables (notamment le calendrier de référence et les jours fériés applicables) devra être précisé avant la mise en production.
- **Points restant à préciser :** Les règles de calendrier et d'horodatage des jours ouvrables, les canaux exacts de notification des retards et le niveau de détail du suivi affiché au bailleur.


## DEC-013 — Exigences techniques et qualité des photos d'une annonce

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le dépôt d'annonce exige au moins trois photos du logement. Les limites techniques d'envoi, les critères minimaux de qualité et le traitement automatique des images devaient être définis. Le sujet était suivi dans OPEN-018.
- **Décision — nombre et organisation :**
  - Une annonce doit comporter au minimum **trois photos conformes** et peut en comporter au maximum **quinze**.
  - La première photo de la galerie est la photo principale.
  - Le bailleur peut réorganiser les photos et supprimer ou remplacer une photo avant la soumission.
- **Décision — formats et poids :**
  - Les formats acceptés à l'envoi sont **JPEG/JPG et PNG**.
  - Chaque fichier ne doit pas dépasser **8 Mo**.
  - Les fichiers SVG, GIF animés et tout fichier qui n'est pas une image valide dans un format autorisé sont refusés.
  - Le format réel du fichier doit être vérifié ; l'extension ou le type MIME déclaré par le client ne suffit pas à lui seul.
- **Décision — dimensions et qualité :**
  - Les dimensions minimales sont de **1 000 pixels sur le grand côté et 700 pixels sur le petit côté**.
  - Les photos doivent être nettes, suffisamment lumineuses et ne pas être excessivement compressées ou pixélisées.
  - Les photos floues, trop sombres, trompeuses, sans rapport avec le logement, les captures d'écran et les collages ne sont pas conformes.
- **Décision — traitement automatique :**
  - La plateforme corrige l'orientation à partir des métadonnées nécessaires au traitement, puis supprime les métadonnées personnelles, notamment les coordonnées GPS, des versions conservées et diffusées.
  - Elle génère des versions optimisées pour les usages ordinateur, tablette et mobile ainsi que des miniatures pour les listes d'annonces.
  - Les formats WebP ou AVIF peuvent être produits pour la diffusion, avec un format de secours adapté lorsque nécessaire.
  - Le traitement automatique peut redimensionner, réencoder, compresser raisonnablement et corriger l'orientation, mais ne doit pas modifier le contenu représenté du logement.
- **Décision — fidélité et modération :**
  - Les photos doivent représenter fidèlement le logement réel.
  - Il est interdit d'ajouter ou de supprimer artificiellement des éléments, de créer du mobilier fictif, de masquer des défauts ou de modifier les caractéristiques du logement d'une manière susceptible d'induire l'étudiant en erreur.
  - ZEYNA vérifie la conformité des photos avant publication. Elle peut les accepter, demander leur remplacement ou refuser les images trompeuses, hors sujet ou portant atteinte à la vie privée.
  - Une annonce ne peut pas être publiée tant qu'elle ne comporte pas au moins trois photos conformes.
- **Conséquences :**
  - Le formulaire et l'API doivent faire respecter les limites de nombre, de format, de poids et de dimensions côté serveur.
  - Le stockage et la diffusion doivent utiliser des variantes optimisées afin de limiter les temps de chargement sur mobile.
  - Le contrôle qualité des photos devient une vérification obligatoire de la modération.
  - Les règles de traitement doivent préserver la fidélité du contenu et éviter la diffusion de métadonnées personnelles inutiles.
- **Points restant à préciser :** Les formats et niveaux de compression finaux des variantes de diffusion, les profils précis de redimensionnement et les modalités d'échantillonnage/modération des photos restent à définir lors de la conception technique. Ces précisions ne modifient pas les limites fonctionnelles décidées ci-dessus.

 
## DEC-014 — Méthode de contrôle du loyer et de la caution

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — application réglementaire de la caution à sécuriser juridiquement
- **Décideur :** Porteur du projet
- **Contexte :** Le contrôle de cohérence du loyer demandé par le bailleur et de la caution devait être défini, sans appliquer un tarif uniforme à des logements différents. Le sujet était suivi dans OPEN-019.
- **Décision — référentiel de comparaison des loyers :**
  - ZEYNA constitue un référentiel à partir de logements réellement comparables, en privilégiant les loyers effectivement pratiqués et les annonces vérifiées par ZEYNA.
  - Les annonces publiques d'autres plateformes et les informations de courtiers ou d'acteurs locaux peuvent compléter le référentiel, mais restent des sources indicatives à vérifier.
  - Les références doivent être rapprochées selon la catégorie du logement (chambre, studio, appartement), le quartier, la distance à l'UGB, la superficie, le caractère meublé, les équipements, les sanitaires, les charges et prestations incluses ainsi que l'état général du logement.
  - Les doublons, annonces expirées et logements dont la disponibilité n'est plus confirmée doivent être écartés.
  - La priorité est donnée aux données datant des **90 derniers jours**.
  - Un repère statistique ne peut être calculé que si au moins **cinq logements suffisamment comparables** sont disponibles. Un échantillon de **huit à dix références** est recherché lorsque les données le permettent.
  - La **médiane** est utilisée comme repère central afin de limiter l'influence des valeurs extrêmes. Elle ne constitue ni un prix obligatoire ni un plafond de loyer.
  - Lorsque moins de cinq références fiables sont disponibles, ZEYNA ne produit pas de médiane présentée comme fiable : le contrôle est réalisé manuellement et l'incertitude est documentée.
- **Décision — seuils d'alerte sur le loyer :**
  - Jusqu'à **25 % au-dessus de la médiane**, le dossier suit le contrôle ordinaire.
  - Au-delà de **25 %** et jusqu'à **40 % au-dessus de la médiane**, une alerte est présentée au modérateur et une justification peut être demandée au bailleur.
  - Au-delà de **40 % au-dessus de la médiane**, une vérification renforcée et une validation humaine sont requises.
  - Ces seuils sont des seuils internes d'aide à la modération ; ils ne constituent pas des plafonds légaux.
  - Un écart ne provoque jamais à lui seul un refus automatique. Le modérateur examine les caractéristiques particulières du logement et les justificatifs ou explications fournis (surface, emplacement, équipements, état, prestations, etc.).
- **Décision — séparation de la marge ZEYNA :**
  - Le contrôle du marché porte sur le **loyer demandé par le bailleur avant ajout de la marge ZEYNA**.
  - La marge et le prix final affiché à l'étudiant sont contrôlés séparément conformément à DEC-003.
- **Décision — contrôle distinct de la caution :**
  - La caution n'est pas calculée à partir de la médiane des loyers comparables. Elle fait l'objet d'un contrôle distinct, tenant compte du montant du loyer et du régime juridique applicable au bail concerné.
  - Le décret sénégalais n° 2023-382 du 24 février 2023 prévoit, pour les baux d'habitation dont le loyer mensuel est inférieur ou égal à **500 000 FCFA**, que la caution ne peut dépasser l'équivalent de **deux mois de loyer** ; seul l'équivalent d'un mois est payable à l'entrée en jouissance et le reliquat est étalé sur les douze mois suivants, à raison d'un douzième par mois.
  - Pour les autres situations, notamment les loyers supérieurs à 500 000 FCFA, ZEYNA ne doit pas supposer que le régime est identique ou que la caution est libre. Le décret n° 77-527 du 23 juin 1977, notamment son article 7 relatif au cautionnement et aux loyers versés d'avance à titre de garantie, et ses modifications doivent être examinés conjointement avec le décret n° 2023-382.
  - Les règles applicables à chaque catégorie de bail et leur articulation doivent faire l'objet d'une validation juridique avant toute automatisation ou activation des flux de caution.
- **Décision — traçabilité du contrôle :**
  - Pour chaque contrôle de loyer, ZEYNA conserve le loyer demandé avant marge, la médiane de référence si elle est calculable, le nombre et la date des références, les critères de comparabilité, l'écart calculé, les justifications éventuelles ainsi que l'auteur, la date et le résultat de la décision humaine.
  - Pour la caution, ZEYNA conserve le montant demandé, le loyer de référence, le régime de contrôle appliqué, les éventuelles alertes et la décision du modérateur.
- **Conséquences :**
  - Le back-office doit distinguer le contrôle du loyer bailleur, le calcul de la marge ZEYNA et le prix final affiché à l'étudiant.
  - Le référentiel de comparaison doit être daté, traçable et actualisable ; les contrôles réalisés doivent pouvoir être expliqués.
  - L'absence de données suffisantes déclenche un examen manuel et non une estimation présentée comme certaine.
  - Aucune annonce ne peut être refusée sur le seul fondement d'un écart statistique de loyer.
  - Le contrôle de la caution doit être isolé du contrôle statistique du loyer et respecter le régime juridique applicable au bail concerné.
- **Points restant à préciser :** La méthode opérationnelle de collecte et de dédoublonnage des données, la gouvernance et la fréquence de mise à jour du référentiel, les critères de comparabilité pondérés, les règles de traitement d'un loyer anormalement bas et la validation juridique détaillée des régimes de caution, notamment au-delà de 500 000 FCFA.


## DEC-015 — Versionnement des annonces, corrections et refus

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — règles de cycle de vie et de versionnement
- **Décideur :** Porteur du projet
- **Contexte :** Le processus de modération devait distinguer une annonce qui peut être corrigée d'une annonce refusée, tout en conservant la traçabilité des informations soumises et des décisions de ZEYNA. Le sujet était suivi dans OPEN-020.
- **Décision — correction et nouvelle soumission :**
  - Lorsqu'une correction est demandée, l'annonce conserve son identifiant métier initial.
  - L'annonce passe à l'état **« À corriger »** et reste hors du catalogue public jusqu'à une nouvelle soumission et une décision favorable de ZEYNA.
  - Le bailleur modifie l'annonce existante. Chaque nouvelle soumission crée une **nouvelle version immuable** du dossier, rattachée au même identifiant d'annonce.
  - Les versions précédentes ne sont pas écrasées. La nouvelle vérification porte sur la version resoumise et sur les éléments concernés ; les contrôles obligatoires doivent néanmoins être satisfaits avant toute publication.
  - Le nombre maximal de cycles de correction n'est pas fixé par cette décision. Les dossiers qui n'aboutissent pas peuvent être examinés au cas par cas par ZEYNA.
- **Décision — refus :**
  - Le refus clôt le dossier de l'annonce concernée. Son état devient **« Refusée »** et cette annonce ne peut pas être réactivée directement ni republiée sous son identifiant initial.
  - Le bailleur reçoit le motif du refus et, le cas échéant, les explications complémentaires.
  - Le bailleur qui souhaite proposer à nouveau le logement doit créer une **nouvelle annonce avec un nouvel identifiant**, qui suit l'intégralité du processus de vérification.
  - Une fonction de duplication peut faciliter la saisie en reprenant certaines informations non sensibles de l'annonce refusée. Elle crée obligatoirement un nouveau brouillon et un nouvel identifiant ; elle ne reprend ni la décision de modération, ni les validations, ni les justificatifs personnels comme éléments réputés encore valides. Toutes les vérifications sont recommencées.
- **Décision — historique et traçabilité :**
  - Toutes les versions soumises et les événements associés doivent être conservés dans l'historique de l'annonce, sans écrasement silencieux.
  - L'historique comprend notamment les données de chaque version soumise, les photos et justificatifs rattachés à cette version, les demandes de correction et leurs commentaires, les refus et leurs motifs, les décisions de publication, les auteurs et dates, ainsi que les notifications et leurs traces d'envoi.
  - Les notes internes de ZEYNA doivent être séparées des commentaires et motifs communiqués au bailleur.
  - Les pièces et photos doivent rester rattachées à la version à laquelle elles ont été soumises afin de pouvoir reconstituer le dossier examiné lors de chaque décision.
  - Les droits d'accès à l'historique doivent respecter les rôles autorisés et le principe du besoin d'en connaître.
- **Conséquences :**
  - Le modèle métier doit distinguer l'identifiant stable de l'annonce, ses versions successives et les décisions de modération portant sur une version déterminée.
  - L'état « Refusée » est un état final du dossier correspondant ; une nouvelle proposition crée un nouvel objet annonce.
  - Le back-office doit permettre de consulter les versions précédentes et de comparer les modifications sans les altérer.
  - Une duplication éventuelle doit être explicitement identifiée comme une nouvelle annonce et relancer tous les contrôles.
  - Les événements de correction, de resoumission, de refus, de publication et de notification doivent être horodatés et attribués à leur auteur.
- **Points restant à préciser :** La durée de conservation des versions, justificatifs, photos, décisions et journaux associés ; les rôles habilités à consulter chaque catégorie d'historique ; les modalités d'archivage, d'effacement et d'exercice des droits des personnes doivent être définis dans la politique transversale de conservation et de protection des données avant production.


## DEC-016 — Modification d'une annonce publiée et maintien de sa visibilité

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — principe de continuité sous réserve de fiabilité
- **Décideur :** Porteur du projet
- **Contexte :** Une modification apportée par un bailleur à une annonce déjà publiée doit être vérifiée par ZEYNA sans entraîner systématiquement sa disparition du catalogue. Il faut distinguer la version actuellement publiée de la nouvelle version en cours d'examen. Le sujet était suivi dans OPEN-021.
- **Décision — modifications soumises à vérification :**
  - Toute modification d'une information publique susceptible d'influencer la décision de l'étudiant déclenche une nouvelle vérification par ZEYNA.
  - Sont notamment concernés : le loyer, la caution, l'adresse ou la localisation, le type de logement, la superficie, le nombre de pièces, le caractère meublé, les équipements et services inclus, les charges annoncées, la date de disponibilité, la description, les photos et la photo principale.
  - Toute modification des justificatifs établissant le droit du bailleur à proposer le logement déclenche également une vérification.
  - Les notes et commentaires purement internes à ZEYNA ne déclenchent pas, à eux seuls, une nouvelle vérification de publication ; ils restent historisés. Si ces informations révèlent un risque sérieux, les règles de retrait immédiat ci-dessous s'appliquent.
- **Décision — version publiée et version candidate :**
  - La modification crée une nouvelle version immuable sous le même identifiant d'annonce, conformément à DEC-015.
  - La plateforme distingue la **dernière version publiée et validée** de la **version candidate en cours de vérification**. Le statut de traitement de la version candidate ne remplace pas le statut de publication de la version actuellement visible.
  - Tant que la nouvelle version n'est pas approuvée, le catalogue public continue de servir exclusivement la dernière version validée, si celle-ci demeure exacte, disponible et sans risque sérieux connu.
  - La version candidate n'est jamais visible publiquement avant la décision favorable explicite de ZEYNA.
  - Après approbation, la nouvelle version remplace la précédente dans le catalogue. Le basculement doit être cohérent : les étudiants ne doivent pas recevoir un assemblage de champs provenant de deux versions différentes.
  - Si la modification est refusée ou renvoyée pour correction, la version candidate n'est pas publiée. La dernière version publiée reste active si elle demeure exacte, disponible et sans risque. La version candidate, la décision et son motif restent dans l'historique. Cette règle concerne le refus d'une modification candidate et ne remet pas en cause la règle DEC-015 applicable au refus initial d'une annonce.
- **Décision — retrait immédiat et suspension volontaire :**
  - La dernière version publiée est retirée immédiatement du catalogue si elle est devenue inexacte, si le logement n'est plus disponible, ou si ZEYNA constate un risque sérieux relatif à la sécurité, à une fraude ou au droit de proposer le logement.
  - Le bailleur peut également suspendre volontairement son annonce ; celle-ci est alors retirée du catalogue jusqu'à une nouvelle demande de remise en ligne et aux contrôles requis.
  - Le retrait et sa cause sont horodatés et historisés. Le bailleur est informé du retrait, sauf restriction nécessaire à une investigation ou à la sécurité.
- **Décision — délais :**
  - La nouvelle vérification suit les délais cibles de **deux jours ouvrables** après réception d'un dossier complet, conformément à DEC-012.
  - Une demande de pièces complémentaires ou une vérification externe suspend le délai dans les conditions prévues par DEC-012.
  - Un dépassement du délai ne déclenche jamais la publication automatique de la version candidate.
- **Conséquences :**
  - Le modèle de données et les API doivent distinguer l'identifiant de l'annonce, la version actuellement publiée, la version candidate et l'état de modération de cette dernière.
  - Le catalogue public ne doit exposer que la version publiée et validée, jamais la version candidate.
  - Le back-office doit permettre de comparer la version publiée et la version candidate, de connaître les champs modifiés et de décider de l'approbation, de la correction ou du refus de la candidate.
  - Les opérations de publication, de retrait et de suspension doivent conserver leur auteur, leur date et leur motif.
  - L'historique de versions prévu par DEC-015 doit permettre de reconstituer les versions publiées, les candidates, les décisions et les périodes de visibilité.
- **Points restant à préciser :** La classification exhaustive des attributs purement techniques ou internes, les détails d'interface pour distinguer l'état de l'annonce et celui de la version candidate, ainsi que les transitions techniques de retrait, de suspension et de remise en ligne devront être définis dans la conception fonctionnelle et technique.


## DEC-017 — Validation globale du processus métier de publication des annonces

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — référence fonctionnelle globale
- **Décideur :** Porteur du projet
- **Contexte :** Les règles de dépôt, de vérification, de modération, de publication, de correction, de refus et de modification des annonces ont été consolidées dans la spécification `SPEC-ANN-001`. Une validation globale était nécessaire avant de poursuivre vers les modèles de données et les contrats d'API.
- **Décision :** Le processus métier décrit dans [`processus-publication-annonce.md`](../02-specifications/processus-publication-annonce.md), version **0.8**, est validé comme référence fonctionnelle pour la suite du projet.
- **Périmètre de la validation :**
  - Le cycle de dépôt, de soumission et de contrôle d'une annonce par ZEYNA.
  - Les décisions de publication, de demande de correction et de refus initial, conformément à DEC-015.
  - La création de versions immuables, le maintien de l'identifiant lors des corrections et l'utilisation d'un nouvel identifiant après un refus initial.
  - La modification d'une annonce publiée par version candidate, le maintien de la dernière version approuvée lorsqu'elle reste fiable et le retrait immédiat en cas d'inexactitude, d'indisponibilité ou de risque sérieux, conformément à DEC-016.
  - Les principes de contrôle du droit à proposer le logement, des délais de modération, des photos, des loyers et des cautions, tels que définis par DEC-011 à DEC-014.
- **Réserves :** cette validation porte sur les règles métier et leur cohérence d'ensemble. Elle ne clôt pas les précisions recensées dans OPEN-016 à OPEN-021, qui doivent être arbitrées ou explicitement reportées selon leur criticité avant la mise en production. Elle ne vaut pas validation du MCD, des contrats OpenAPI, de l'architecture technique détaillée, des habilitations finales ni des modalités juridiques et opérationnelles des flux financiers.
- **Conséquences :** la spécification `SPEC-ANN-001` devient la référence fonctionnelle pour la modélisation et la conception technique. Les règles validées doivent être reprises sans contradiction dans le MCD, les contrats d'API, les parcours d'interface et les tests d'acceptation ; les points encore ouverts restent tracés dans le registre des arbitrages.


## DEC-018 — Séparation entre demande de visite et demande de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le périmètre des démarches permettant à un étudiant de passer d'une visite à une éventuelle location devait être clarifié (`OPEN-001` et `VIS-OPEN-08`). Il fallait éviter de confondre une demande de visite, l'expression d'un intérêt et une démarche explicite de location.
- **Décision :**
  - La demande de visite et la demande de location sont deux processus métier distincts.
  - Une visite effectuée ou un retour positif de l'étudiant ne crée jamais automatiquement une demande de location.
  - Après la visite, l'étudiant qui souhaite poursuivre doit engager explicitement une demande de location selon le parcours qui sera spécifié séparément.
  - La demande de location possède sa propre référence, son propre cycle de vie et ses propres décisions. Elle est liée au logement concerné et peut référencer la demande de visite à l'origine de la démarche.
  - Le retour post-visite reste une information propre au processus de visite ; il ne vaut ni demande de location ni acceptation du bailleur.
  - Les échanges liés à la demande de location restent soumis à la médiation obligatoire de ZEYNA prévue par `DEC-002`.
- **Conséquences :**
  - Le processus de visite se termine indépendamment de l'ouverture et du traitement d'une demande de location.
  - Le modèle de données devra distinguer les objets « demande de visite » et « demande de location », avec des identifiants et des statuts propres. Le lien éventuel entre les deux devra être explicite et traçable.
  - Le parcours étudiant devra proposer une action explicite pour initier une demande de location après une visite, sans conversion automatique du dossier de visite.
  - Le processus de demande de location devra être spécifié avant la validation définitive du MCD et des contrats OpenAPI.
- **Points restant à préciser :** Les critères d'éligibilité au dépôt d'une demande de location, les informations et justificatifs demandés, les étapes de traitement par ZEYNA et le bailleur, les motifs de décision, les délais, les règles de priorité ou de doublon et le passage éventuel au contrat de location restent à définir dans une spécification dédiée.


## DEC-019 — Validation de la structure générale du processus de demande de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — structure initiale uniquement
- **Décideur :** Porteur du projet
- **Contexte :** Après la décision DEC-018 de distinguer la demande de location de la demande de visite, une structure générale du processus de location a été proposée pour clarifier les responsabilités et les grandes étapes avant d'en détailler les règles.
- **Décision :** La structure générale du processus `SPEC-LOC-001` est validée selon les sept étapes suivantes :
  1. Manifestation explicite de l'intérêt par l'étudiant.
  2. Soumission de la demande et création d'une référence unique.
  3. Vérification initiale du dossier par ZEYNA.
  4. Transmission du dossier au bailleur par ZEYNA.
  5. Examen de la demande par le bailleur et réponse transmise à ZEYNA.
  6. Communication de la décision à l'étudiant par ZEYNA, avec demande de complément si nécessaire.
  7. En cas d'issue favorable, passage vers une étape distincte de préparation de la location.
- **Responsabilités retenues :** l'étudiant initie la demande, suit son dossier et fournit les compléments ; ZEYNA reçoit, vérifie, transmet et assure la médiation ; le bailleur examine la demande qui lui est transmise et communique sa réponse à ZEYNA ; la plateforme enregistre la demande, son historique et les notifications prévues.
- **Réserves :** cette validation porte uniquement sur l'enchaînement général et la répartition de responsabilités. Elle ne valide pas les conditions d'éligibilité, l'obligation d'un compte ou d'une visite préalable, les informations et justificatifs, le pouvoir de décision final, les demandes simultanées, les statuts et transitions, les délais ni les modalités contractuelles.
- **Conséquences :** le processus est documenté dans `SPEC-LOC-001` version 0.1. Les points restant à préciser sont suivis dans `OPEN-022` à `OPEN-029`. Le MCD et les contrats OpenAPI ne doivent pas être considérés comme validés sur la seule base de cette structure initiale.


## DEC-020 — Compte étudiant connecté obligatoire pour soumettre une demande de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Les conditions d'accès au dépôt d'une demande de location devaient être distinguées du parcours de demande de visite, qui autorise une soumission sans compte étudiant (`DEC-004`).
- **Décision :** La soumission d'une demande de location est réservée à un étudiant disposant d'un compte étudiant et authentifié sur la plateforme au moment du dépôt. Une personne non connectée ne peut pas soumettre une demande de location.
- **Conséquences :**
  - Le parcours de dépôt doit être accessible depuis un espace étudiant authentifié.
  - La demande doit être rattachée au compte étudiant qui l'a soumise et son auteur doit être traçable.
  - Le parcours doit prévoir une redirection ou une invitation à se connecter avant de permettre le dépôt lorsqu'un visiteur non connecté tente d'engager cette démarche.
  - Cette exigence ne modifie pas le parcours de demande de visite : un visiteur non connecté peut toujours soumettre une demande de visite selon DEC-004.
- **Point restant à arbitrer :** Cette décision ne détermine pas si une visite préalable du logement est obligatoire avant le dépôt d'une demande de location. Cette question reste suivie dans `OPEN-022`.


## DEC-021 — Absence d'obligation de visite préalable pour une demande de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Après avoir décidé qu'une demande de location exige un compte étudiant authentifié (`DEC-020`), il restait à préciser si l'étudiant devait obligatoirement avoir visité le logement avant de pouvoir déposer sa demande (`OPEN-022`).
- **Décision :** Une visite préalable du logement n'est pas obligatoire pour déposer une demande de location. Un étudiant connecté peut soumettre une demande même s'il n'a pas encore visité le logement et même si aucune demande de visite n'existe.
- **Condition de disponibilité :** Au moment du dépôt, le logement doit être publié dans le catalogue ZEYNA et déclaré disponible. Si le logement n'est plus publié ou n'est plus disponible, la demande ne peut pas être soumise pour ce logement.
- **Conséquences :**
  - Le parcours doit permettre à un étudiant authentifié d'initier une demande de location depuis un logement publié et disponible, sans exiger une visite antérieure.
  - Lorsqu'une demande de visite existe, elle peut être associée à la demande de location comme contexte facultatif ; cette association n'est pas une condition de dépôt.
  - La vérification de l'état publié et disponible du logement est effectuée au moment de la soumission et doit être confirmée lors du traitement initial par ZEYNA.
  - Cette décision ne modifie pas l'obligation d'un compte étudiant authentifié prévue par `DEC-020`, ni la distinction entre les demandes de visite et de location prévue par `DEC-018`.
- **Évolution :** Les règles générales sur les demandes simultanées, les doublons et l'absence de réservation ou de priorité automatique au dépôt sont fixées par DEC-025. Les statuts détaillés, le traitement des demandes en cours lorsqu'un logement devient indisponible et les conditions de passage à la préparation de la location restent suivis dans OPEN-027 et OPEN-029.


## DEC-022 — Structure des informations du formulaire de demande de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — structure du formulaire
- **Décideur :** Porteur du projet
- **Contexte :** Après validation des conditions d'accès à la demande de location (DEC-020 et DEC-021), il restait à déterminer les informations que l'étudiant doit fournir lors du dépôt (OPEN-023).
- **Décision :** Le formulaire de demande de location est organisé en trois parties :
  1. **Informations de l'étudiant :**
     - nom et prénoms préremplis à partir du compte étudiant ; ils peuvent être corrigés dans la demande si nécessaire ;
     - adresse e-mail préremplie à partir du compte étudiant ;
     - numéro de téléphone obligatoire, que l'étudiant doit renseigner ou confirmer avant la soumission.
  2. **Informations sur le projet de location :**
     - logement concerné repris automatiquement depuis l'annonce ;
     - montant du loyer et montant de la caution affichés à titre informatif et non modifiables dans le formulaire ;
     - date d'entrée souhaitée obligatoire ;
     - durée de location envisagée facultative ;
     - message ou précision libre facultatif.
  3. **Récapitulatif et confirmation :**
     - présentation d'un récapitulatif avant l'envoi ;
     - confirmation par l'étudiant de l'exactitude des informations transmises ;
     - information claire indiquant que ZEYNA relaie au bailleur les éléments nécessaires à l'examen de la demande ;
     - indication explicite que la soumission ne constitue pas un contrat de location et ne vaut pas, à elle seule, conclusion de la location.
- **Pièces justificatives :** Aucun document d'identité, carte d'étudiant, justificatif de revenus ou document relatif à un garant n'est exigé dans ce formulaire initial. Les principes de collecte progressive et les catégories conditionnelles de justificatifs sont définis par DEC-023.
- **Conséquences :**
  - Le formulaire doit distinguer visuellement les données du compte, les données reprises de l'annonce et les informations saisies par l'étudiant.
  - Le logement, le loyer et la caution affichés doivent provenir de l'annonce concernée et ne peuvent pas être modifiés par l'étudiant depuis ce formulaire.
  - La date d'entrée souhaitée et le numéro de téléphone sont obligatoires ; la durée envisagée et le message sont facultatifs.
  - Le récapitulatif et la confirmation de l'étudiant précèdent la création effective de la demande.
  - Une correction du nom ou des prénoms dans le formulaire ne modifie pas automatiquement les données du profil étudiant.
- **Points restant à préciser :** Le format et les contrôles du numéro de téléphone, le mécanisme technique de confirmation éventuelle, les formats de date acceptés et les règles détaillées de conservation des données seront définis lors de la spécification détaillée et de la conception. La décision ne préjuge pas du mécanisme de vérification du numéro.


## DEC-023 — Collecte progressive et proportionnée des justificatifs de l'étudiant

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — principes de collecte
- **Décideur :** Porteur du projet
- **Contexte :** Après validation du formulaire initial sans pièce jointe obligatoire (DEC-022), il restait à définir le moment et les principes de collecte des justificatifs de l'étudiant (OPEN-024).
- **Décision :** Les justificatifs sont demandés progressivement, uniquement lorsque leur utilité pour l'examen de la candidature ou la préparation de la location est établie :
  1. **Au dépôt initial :** aucun justificatif n'est exigé. L'étudiant soumet d'abord sa demande avec les informations prévues par DEC-022.
  2. **Après le premier examen par ZEYNA :** des pièces complémentaires peuvent être demandées si elles sont nécessaires à l'examen de la candidature. À titre conditionnel :
     - un certificat de scolarité ou une carte étudiante, uniquement lorsque le statut étudiant doit être vérifié ou constitue un critère d'accès au logement ;
     - un justificatif de ressources ou de prise en charge, uniquement lorsqu'une vérification de capacité de paiement est nécessaire ;
     - les documents relatifs à un garant, uniquement lorsqu'un garant est prévu ou demandé pour le dossier, après information et accord de la personne concernée.
  3. **Avant la préparation du contrat :** une pièce d'identité et les autres pièces strictement nécessaires à l'identification des parties et à la formalisation de la location peuvent être demandées à ce stade.
- **Transmission et accès :**
  - Les justificatifs sont transmis par un espace sécurisé de la plateforme.
  - ZEYNA réalise les vérifications nécessaires à l'étape concernée et conserve une trace des opérations d'accès et de traitement.
  - L'accès est limité aux membres ZEYNA expressément habilités pour le traitement du dossier.
  - Le bailleur ne reçoit, par l'intermédiaire de ZEYNA, que les informations ou pièces strictement nécessaires à l'examen de la candidature ; aucun accès général au dossier documentaire n'est accordé par défaut.
- **Information et minimisation :** avant toute collecte, l'étudiant est informé de la finalité de la pièce demandée, de son caractère obligatoire ou facultatif, de ses destinataires et de la durée de conservation applicable. Les documents excessifs au regard de la finalité ne doivent pas être demandés, notamment les relevés bancaires complets ou les documents de membres de la famille sans nécessité établie.
- **Conservation :** les justificatifs ne sont pas conservés indéfiniment. Une durée adaptée à chaque finalité doit être définie et documentée avant la mise en production, en tenant compte des obligations applicables.
- **Conséquences :**
  - Le dépôt initial d'une demande de location reste possible sans téléversement de justificatif.
  - La plateforme doit permettre à ZEYNA de demander des pièces complémentaires de manière ciblée, en précisant le motif et l'étape du dossier.
  - Les documents fournis doivent être associés au dossier concerné et leur accès limité et traçable.
  - Les pièces transmises au bailleur sont limitées à celles nécessaires à son examen et passent obligatoirement par ZEYNA conformément à DEC-002.
- **Points restant à préciser :** La liste exhaustive des pièces acceptables selon les situations, leurs critères de validité, les durées précises de conservation, les rôles techniques et niveaux d'habilitation, les modalités de suppression et les exigences de sécurité détaillées seront spécifiés avant la mise en production. La conformité juridique des cas particuliers devra être vérifiée.

## DEC-024 — Répartition du contrôle du dossier et du pouvoir de décision sur une demande de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La structure du processus de demande de location et les rôles initiaux étaient définis par DEC-019, mais la portée du contrôle effectué par ZEYNA et le pouvoir d'acceptation ou de refus de la candidature restaient à arbitrer (OPEN-025).
- **Décision :**
  - **ZEYNA assure le contrôle initial du dossier :** complétude, cohérence apparente des informations et justificatifs requis à l'étape concernée, respect des règles de la plateforme et disponibilité du logement.
  - **ZEYNA décide de la recevabilité pour la poursuite du traitement.** Elle peut demander des compléments ou suspendre/refuser la transmission lorsqu'un dossier est incomplet, présente des éléments frauduleux ou ne respecte pas les règles de la plateforme. Toute décision de non-transmission ou de refus de traitement doit être motivée et enregistrée.
  - **Le bailleur prend la décision finale d'accepter ou de refuser la candidature à son logement**, après examen des éléments que ZEYNA lui transmet et des critères de location applicables, dans le respect des règles légales et du principe de non-discrimination.
  - Le bailleur adresse sa réponse et, le cas échéant, son motif à ZEYNA. Toute demande d'information complémentaire passe également par ZEYNA.
  - **ZEYNA communique la décision du bailleur à l'étudiant** et assure le suivi opérationnel. Aucun échange direct étudiant–bailleur n'est créé.
  - L'accord du bailleur sur la candidature ne vaut pas, à lui seul, conclusion ou signature d'un contrat de location.
- **Traçabilité :** Les contrôles, demandes de compléments, décisions de recevabilité de ZEYNA et décisions du bailleur doivent être enregistrés avec leur auteur, leur date et leur motif lorsque celui-ci est applicable.
- **Conséquences :**
  - Le processus distingue explicitement le contrôle de recevabilité effectué par ZEYNA de la décision finale du bailleur sur la candidature.
  - ZEYNA ne se substitue pas au bailleur pour apprécier et accepter ou refuser une candidature ; elle reste responsable du contrôle initial et de la conformité du traitement sur la plateforme.
  - Le bailleur ne peut communiquer sa réponse à l'étudiant que par l'intermédiaire de ZEYNA conformément à DEC-002.
  - Les décisions de non-transmission ou de refus de traitement par ZEYNA doivent être explicites, motivées et auditables.
  - Les motifs de décision doivent respecter les règles applicables et ne pas être discriminatoires.
  - Une candidature acceptée passe ensuite à une étape distincte de préparation de la location et du contrat.
- **Points restant à préciser :** Les critères détaillés de recevabilité, les catégories de non-conformité, les motifs normalisés, les niveaux d'habilitation internes ZEYNA et les modalités de contestation ou de réexamen restent à définir dans les spécifications détaillées et les points transversaux correspondants.

## DEC-025 — Demandes simultanées, doublons et concurrence pour un même logement

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Les règles permettant à un étudiant de candidater à plusieurs logements, ainsi que le traitement de plusieurs candidatures pour un même logement, restaient à définir dans OPEN-026.
- **Décision :**
  1. **Plusieurs logements pour un même étudiant :** un étudiant peut déposer plusieurs demandes de location simultanément, à condition que chacune concerne un logement différent. Aucun plafond arbitraire du nombre de demandes actives sur des logements différents n'est fixé à ce stade. Chaque demande conserve sa référence, son dossier, son suivi et sa décision propres.
  2. **Plusieurs étudiants pour un même logement :** plusieurs étudiants peuvent déposer une demande pour un même logement tant que celui-ci est publié et disponible. Chaque candidature est examinée individuellement par ZEYNA puis transmise au bailleur selon le processus défini par DEC-024.
  3. **Doublon du même étudiant pour le même logement :** un étudiant ne peut détenir qu'une seule demande active pour un logement donné. Tant qu'une demande pour ce couple étudiant–logement est en cours, la plateforme doit empêcher la création d'un doublon et orienter l'étudiant vers le dossier existant. Une nouvelle demande pour ce même logement devient possible lorsque la précédente a atteint un statut terminal défini par DEC-026, sous réserve que le logement soit de nouveau publié et disponible et que l'ancienne demande n'ait pas été rouverte à la suite d'un réexamen.
  4. **Absence de réservation automatique :** le dépôt d'une demande ne réserve pas le logement, ne le bloque pas et ne crée aucun droit prioritaire au profit du demandeur. L'ordre de dépôt ne constitue pas, à lui seul, un critère de priorité.
  5. **Disponibilité et concurrence :** la disponibilité doit être contrôlée au dépôt, lors de la vérification initiale par ZEYNA et à nouveau avant le passage à la préparation de la location. Si le logement devient indisponible, les demandes encore en cours sont traitées selon les règles de cycle de vie qui restent à préciser dans OPEN-027.
- **Conséquences :**
  - Le contrôle de doublon doit s'appuyer sur le couple compte étudiant–logement et empêcher deux demandes actives de ce même étudiant pour le même logement.
  - Le modèle doit permettre plusieurs demandes d'un étudiant vers des logements différents et plusieurs demandes d'étudiants différents vers un même logement.
  - La création d'une demande ne modifie pas à elle seule la disponibilité de l'annonce et n'effectue aucune réservation ou mise en attente du logement.
  - Les demandes concurrentes doivent être suivies individuellement ; la décision finale pour chaque candidature reste celle du bailleur, conformément à DEC-024, dans le respect des règles applicables.
  - Le contrôle de disponibilité doit être répété avant la préparation de la location afin d'éviter de poursuivre sur un logement devenu indisponible.
- **Points restant à préciser :** Les statuts permettant de déterminer techniquement qu'une demande est active ou terminale, les effets d'une indisponibilité sur les demandes déjà déposées, ainsi que les conditions d'une éventuelle réservation après décision favorable restent à préciser dans OPEN-027 et OPEN-029.
## DEC-026 — Statuts et transitions du cycle de vie d'une demande de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — cycle de vie et principes de transition
- **Décideur :** Porteur du projet
- **Contexte :** Les statuts, transitions, issues de traitement, retraits, clôtures et possibilités de réexamen d'une demande de location restaient à définir dans OPEN-027. Cette décision complète DEC-025 en établissant quels statuts représentent une demande active ou terminale.
- **Décision — statuts :** Une demande de location utilise les statuts suivants :
  1. **Soumise** : la demande a été enregistrée et possède une référence.
  2. **En vérification ZEYNA** : l'équipe ZEYNA contrôle le dossier et la disponibilité du logement.
  3. **En attente de complément** : l'étudiant doit transmettre des informations ou justificatifs complémentaires à ZEYNA.
  4. **En examen par le bailleur** : ZEYNA a transmis le dossier recevable et le bailleur doit examiner la candidature.
  5. **Acceptée — préparation** : le bailleur a accepté la candidature et la préparation de la location est en cours.
  6. **Non recevable** : ZEYNA a décidé de ne pas transmettre le dossier en raison d'une non-conformité ou d'un problème de recevabilité.
  7. **Refusée** : le bailleur a refusé la candidature après examen.
  8. **Retirée** : l'étudiant a demandé le retrait de sa candidature avant la conclusion du contrat.
  9. **Clôturée — logement indisponible** : le logement est devenu indisponible et la demande ne peut plus aboutir.
  10. **Clôturée — location préparée** : le traitement de la demande est terminé et le dossier est transmis au processus distinct de préparation/conclusion du contrat. Ce statut ne signifie pas, à lui seul, que le contrat est signé.
- **Décision — demandes actives et terminales :** les statuts Soumise, En vérification ZEYNA, En attente de complément, En examen par le bailleur et Acceptée — préparation sont des statuts actifs. Les statuts Non recevable, Refusée, Retirée, Clôturée — logement indisponible et Clôturée — location préparée sont des statuts terminaux du traitement de la demande. Cette définition précise la règle d'unicité par couple étudiant–logement de DEC-025. Une demande rouverte à la suite d'un réexamen redevient active.
- **Décision — transitions ordinaires :**
  - Soumise → En vérification ZEYNA.
  - En vérification ZEYNA → En attente de complément, En examen par le bailleur, Non recevable ou Clôturée — logement indisponible.
  - En attente de complément → En vérification ZEYNA ou Retirée ; elle peut également être clôturée si le logement devient indisponible.
  - En examen par le bailleur → En attente de complément, Acceptée — préparation, Refusée, Retirée ou Clôturée — logement indisponible.
  - Acceptée — préparation → Retirée, Clôturée — logement indisponible ou Clôturée — location préparée.
  - Les statuts terminaux ne disposent pas de transition ordinaire vers un autre statut ; une réouverture exceptionnelle est possible uniquement selon la règle de réexamen ci-dessous.
- **Décision — compléments, refus et retrait :** les demandes de complément indiquent les informations ou pièces attendues ainsi que le motif ; l'étudiant transmet les éléments à ZEYNA, qui les vérifie et les relaie au bailleur si nécessaire. Le dossier conserve sa référence initiale. La non-recevabilité décidée par ZEYNA est distincte du refus décidé par le bailleur ; chaque décision est motivée lorsque cela est applicable et communiquée à l'étudiant par ZEYNA. L'étudiant peut demander le retrait tant que le contrat n'est pas conclu.
- **Décision — indisponibilité :** si le logement devient indisponible avant la conclusion du contrat et que la demande ne peut plus aboutir, ZEYNA clôture la demande avec le statut Clôturée — logement indisponible et en informe l'étudiant. Les modalités détaillées de traitement collectif des candidatures concurrentes restent à spécifier.
- **Décision — clôture et passage au processus contractuel :** le statut Clôturée — location préparée met fin au cycle de la demande dans SPEC-LOC-001 et marque le transfert vers le processus contractuel distinct. Il ne préjuge ni de la signature du contrat, ni de l'entrée dans les lieux, ni de l'exécution des paiements.
- **Décision — historique et traçabilité :** chaque transition conserve au minimum l'ancien statut, le nouveau statut, la date et l'heure, l'auteur de l'action et le motif lorsqu'il est applicable. Les commentaires internes de ZEYNA sont séparés des messages destinés à l'étudiant. L'historique des décisions et transitions est append-only et ne peut pas être effacé ou réécrit par une mise à jour de statut.
- **Décision — réexamen :** l'étudiant peut solliciter un réexamen lorsqu'il identifie une erreur manifeste ou dispose d'une information nouvelle. ZEYNA examine la demande de réexamen avant toute nouvelle transmission au bailleur. Si le réexamen est admis, le même dossier et la même référence peuvent être rouverts dans un nouveau cycle de vérification ZEYNA ; la décision initiale et son historique sont conservés. Si le réexamen n'est pas admis, le statut terminal et la décision initiale sont conservés. Un réexamen ne crée pas automatiquement une nouvelle demande de location.
- **Conséquences :**
  - Le processus doit appliquer des transitions autorisées et refuser toute transition non prévue.
  - Les statuts actifs et terminaux doivent être identifiables par le modèle et les règles d'unicité définies dans DEC-025.
  - La demande conserve sa référence lors des compléments et d'un éventuel réexamen ; une nouvelle référence n'est créée que pour une nouvelle demande.
  - Les changements de statut, décisions, motifs et réexamens doivent être retraçables et consultables par les rôles habilités.
  - L'étudiant reçoit une information claire lorsque son dossier change d'état, notamment en cas de complément, de refus, de retrait ou d'indisponibilité du logement.
- **Points restant à préciser :** Les listes normalisées de motifs, les critères détaillés de non-recevabilité, les conditions et délais du réexamen, les règles exactes de clôture en cas de demandes concurrentes et les habilitations de consultation de l'historique restent suivis dans OPEN-027 et les spécifications opérationnelles associées.

## DEC-027 — Délais cibles, relances et notifications des demandes de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Les responsabilités et le cycle de vie de la demande de location sont définis par DEC-024 et DEC-026. Il fallait établir des délais cibles, des relances et des notifications cohérents avec la médiation obligatoire de ZEYNA.
- **Décision — calendrier et délais cibles :**
  - Les délais du processus sont exprimés en **jours ouvrables**, selon un calendrier de référence tenant compte des jours fériés au Sénégal.
  - La confirmation de réception de la demande est envoyée immédiatement après sa soumission.
  - ZEYNA effectue le premier contrôle dans un délai cible d'un jour ouvrable après la soumission.
  - Après ce contrôle, ZEYNA transmet le dossier recevable au bailleur dans un délai cible d'un jour ouvrable.
  - Le bailleur dispose d'un délai cible de trois jours ouvrables pour examiner le dossier et répondre à ZEYNA.
  - Lorsqu'un complément est demandé, l'étudiant dispose de cinq jours ouvrables pour le transmettre à ZEYNA.
  - Après réception des compléments, ZEYNA effectue leur vérification dans un délai cible d'un jour ouvrable.
  - ZEYNA communique à l'étudiant toute décision ou issue à lui notifier dans un délai maximal d'un jour ouvrable après réception et qualification de cette décision.
  - Ces délais sont des objectifs de traitement et de service ; leur dépassement ne vaut jamais acceptation, refus ou décision automatique.
- **Décision — relances adressées à l'étudiant :**
  - La demande de complément déclenche une notification immédiate à l'étudiant.
  - Une première relance est envoyée après trois jours ouvrables sans réception du complément.
  - Une relance finale est envoyée à l'échéance des cinq jours ouvrables.
  - Si l'étudiant signale une difficulté avant l'échéance, ZEYNA peut accorder une prolongation de deux jours ouvrables.
  - À l'expiration du délai, la demande n'est pas automatiquement refusée : ZEYNA examine la situation et décide, le cas échéant, de sa recevabilité ou de la suite à donner, avec traçabilité et information de l'étudiant.
- **Décision — relances adressées au bailleur :**
  - Le bailleur reçoit une notification immédiate lors de la transmission du dossier.
  - Une première relance lui est adressée après deux jours ouvrables sans réponse.
  - À trois jours ouvrables sans réponse, une alerte interne est générée pour ZEYNA afin de suivre le dépassement du délai cible.
  - Au-delà de cinq jours ouvrables sans réponse, ZEYNA intervient auprès du bailleur et informe l'étudiant du retard.
  - Le silence du bailleur ne vaut ni acceptation ni refus de la candidature.
- **Décision — événements et destinataires des notifications :**
  - Soumission : étudiant et équipe ZEYNA.
  - Transmission d'un dossier complet au bailleur : étudiant, bailleur et équipe ZEYNA.
  - Demande de complément : étudiant et équipe ZEYNA ; bailleur lorsque la demande provient de lui ou affecte son examen.
  - Réception d'un complément : étudiant et équipe ZEYNA ; bailleur lorsque les éléments lui sont transmis ou utiles à son examen.
  - Décision du bailleur : étudiant, bailleur et équipe ZEYNA ; la communication à l'étudiant reste effectuée par ZEYNA.
  - Retrait ou clôture : étudiant et équipe ZEYNA ; bailleur selon son implication dans le dossier.
  - Retard de traitement : étudiant et équipe ZEYNA ; bailleur lorsque le retard relève de son intervention.
- **Décision — canaux :**
  - La notification dans la plateforme constitue le canal principal de suivi.
  - L'e-mail est utilisé pour les confirmations de réception, les demandes de complément et les décisions importantes.
  - Le SMS ou WhatsApp peut être utilisé pour les rappels importants uniquement lorsque le canal est activé et autorisé par l'utilisateur.
  - Ces notifications ne créent aucun canal de communication directe entre l'étudiant et le bailleur : tous les échanges opérationnels restent médiatisés par ZEYNA conformément à DEC-002.
- **Décision — suspension des décomptes et traçabilité :**
  - Les délais de traitement relevant de ZEYNA sont suspendus pendant l'attente d'un complément de l'étudiant ou d'une vérification externe indispensable.
  - Les relances et notifications importantes sont émises dès le déclencheur métier correspondant.
  - Chaque relance, notification significative, dépassement et intervention est enregistré dans l'historique du dossier ou dans son journal de notifications associé.
  - Un dépassement déclenche une alerte ou une intervention humaine adaptée ; il ne produit jamais, à lui seul, une acceptation ou un refus automatique.
- **Conséquences :**
  - Le dossier doit permettre de calculer et de suivre les échéances par étape, ainsi que les périodes de suspension.
  - Les événements de notification doivent être traçables avec leur date, leur canal, leur destinataire et leur résultat d'envoi lorsque cette information est disponible.
  - Les interfaces ZEYNA doivent rendre visibles les dossiers en retard, les relances à effectuer et les alertes internes.
  - Les messages destinés à l'étudiant doivent expliquer clairement les délais de complément et les éventuelles prolongations.
- **Points restant à préciser :** La source technique du calendrier des jours fériés, la définition opérationnelle exacte des jours ouvrables et des heures de coupure, les prestataires d'e-mail/SMS/WhatsApp, les règles de reprise en cas d'échec d'envoi et les préférences de notification détaillées restent à spécifier avant l'implémentation.

## DEC-028 — Passage de la demande acceptée à la préparation et à la signature du contrat

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-024 attribue au bailleur la décision finale d'accepter ou de refuser la candidature ; DEC-026 prévoit le statut « Acceptée — préparation » puis la clôture de la demande lorsque la location est préparée. Il fallait préciser la suite du parcours sans confondre acceptation, réservation, préparation contractuelle et contrat conclu.
- **Décision — acceptation et confirmation de l'étudiant :**
  - L'acceptation du bailleur est communiquée à l'étudiant par ZEYNA.
  - Cette acceptation constitue un accord sur la candidature, mais ne vaut ni réservation automatique du logement ni contrat de location.
  - L'étudiant doit confirmer explicitement à ZEYNA qu'il souhaite poursuivre la démarche avant le démarrage de la préparation contractuelle.
  - L'étudiant conserve la possibilité de retirer sa candidature conformément à DEC-026.
- **Décision — vérifications et préparation par ZEYNA :**
  - Avant le transfert vers le processus contractuel, ZEYNA vérifie à nouveau la disponibilité effective du logement.
  - ZEYNA s'assure que les informations et justificatifs nécessaires à cette étape sont disponibles et cohérents, selon le principe de collecte progressive défini par DEC-023.
  - Les conditions finales de la location doivent être clarifiées : loyer, caution, charges éventuelles, durée, date d'entrée et autres conditions applicables.
  - Le passage à la préparation contractuelle suppose que les deux parties aient confirmé leur accord sur les conditions finales.
- **Décision — clôture du processus de demande :**
  - Lorsque l'étudiant a confirmé son souhait de poursuivre, que les vérifications nécessaires sont effectuées, que le logement est toujours disponible et que les conditions finales sont confirmées par les deux parties, la demande passe au statut **Clôturée — location préparée**.
  - Ce statut met fin au processus SPEC-LOC-001 et transfère le dossier vers le processus distinct de préparation et de signature du contrat.
  - Le statut ne signifie pas que le contrat est déjà établi, signé ou exécuté.
- **Décision — contrat et rôle de ZEYNA :**
  - Le contrat est établi puis signé par l'étudiant et le bailleur.
  - ZEYNA coordonne les échanges, la préparation et la traçabilité conformément à son rôle d'intermédiaire obligatoire (DEC-002).
  - ZEYNA n'est pas réputée partie signataire au seul titre de son rôle d'intermédiaire ; toute intervention contractuelle spécifique de ZEYNA devra être définie séparément si elle est nécessaire.
- **Décision — réservation éventuelle :**
  - L'acceptation du bailleur ne bloque pas automatiquement le logement.
  - Une réservation temporaire n'est possible que si l'étudiant et le bailleur la confirment explicitement.
  - Toute réservation doit avoir une durée et des conditions définies et enregistrées.
  - Les modalités détaillées, les conséquences d'une expiration et le traitement de plusieurs candidatures restent à préciser ; aucune réservation ne doit être déduite du seul statut « Acceptée — préparation ».
- **Décision — articulation avec les paiements :**
  - Les paiements relèvent des processus financiers distincts et doivent respecter le circuit fixé par DEC-003 : la caution passe toujours par ZEYNA ; le loyer passe par ZEYNA lorsqu'une marge est appliquée et directement du locataire au bailleur en l'absence de marge.
  - La présente décision ne fixe ni les échéances exactes des paiements, ni leurs pièces justificatives, ni les règles de reversement ou de restitution, qui restent dans le périmètre des arbitrages financiers dédiés.
- **Conséquences :**
  - Le processus doit distinguer l'acceptation de la candidature, la confirmation de l'étudiant, la préparation de la location, une éventuelle réservation et la conclusion du contrat.
  - Le passage au statut « Clôturée — location préparée » doit être conditionné par les vérifications de ZEYNA, la disponibilité du logement et l'accord des deux parties sur les conditions finales.
  - Le futur processus contractuel doit identifier les parties signataires et tracer la préparation, la signature et les événements associés.
  - Une acceptation ne doit jamais créer une réservation ou un contrat par automatisme.
- **Points restant à préciser :** Les délais de confirmation de l'étudiant, les conséquences d'une absence de réponse ou d'un refus de poursuivre, le détail des pièces et contrôles finaux ainsi que l'articulation temporelle avec les paiements restent à préciser dans les processus concernés. Les règles de réservation temporaire sont précisées par DEC-029 ; l'organisation générale de la préparation, de la validation et de la signature du contrat est définie par DEC-030 et SPEC-CON-001.


## DEC-029 — Encadrement de la réservation temporaire d'un logement

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-028 autorise une réservation temporaire uniquement après confirmation explicite de l'étudiant et du bailleur, sans réservation automatique à la suite de l'acceptation d'une candidature. La durée, les effets sur les candidatures concurrentes, les conditions d'expiration et l'articulation avec les paiements devaient être précisés.
- **Décision — déclenchement et durée :**
  - Une réservation temporaire ne peut commencer qu'après confirmation explicite de l'étudiant et du bailleur, recueillie et enregistrée par ZEYNA.
  - La durée initiale est de **trois jours ouvrables**, calculée à partir de la dernière des deux confirmations enregistrées par ZEYNA.
  - Une seule prolongation de **deux jours ouvrables** est possible. Elle doit être explicitement acceptée par l'étudiant et le bailleur avant l'expiration de la période initiale.
  - La date et l'heure de début, l'échéance initiale, les confirmations et, le cas échéant, la prolongation sont enregistrées dans le dossier.
- **Décision — effet sur le logement et les candidatures concurrentes :**
  - Pendant la réservation, le logement est signalé comme « Réservé temporairement » et les nouvelles candidatures sont suspendues.
  - Les candidatures déjà déposées pour ce logement sont conservées et leur traitement est mis en attente pendant la réservation ; elles ne sont ni supprimées ni automatiquement refusées.
  - Si la réservation expire ou est annulée, ces candidatures peuvent reprendre leur cours uniquement après confirmation par le bailleur que le logement est toujours disponible.
  - Cette réservation ne crée pas un nouveau statut de demande de location et ne modifie pas les dix statuts définis par DEC-026.
- **Décision — expiration et annulation :**
  - À l'échéance, en l'absence de contrat signé ou de prolongation valablement convenue, la réservation prend automatiquement fin.
  - La fin de la réservation ne remet pas automatiquement le logement en disponibilité publique : le bailleur doit confirmer qu'il est toujours disponible avant sa remise à disposition et la reprise du traitement des candidatures en attente.
  - L'étudiant ou le bailleur peut demander l'annulation avant l'échéance par l'intermédiaire de ZEYNA. La demande, son traitement, la date de fin et les notifications sont tracés.
  - Les parties concernées sont informées de l'expiration ou de l'annulation.
- **Décision — absence de paiement de réservation :**
  - Aucun frais ni acompte de réservation n'est exigé dans le mécanisme initial.
  - La réservation ne déclenche pas automatiquement le paiement du loyer ou de la caution.
  - Les paiements éventuels restent soumis à DEC-003 et aux processus financiers dédiés ; les modalités et échéances financières ne sont pas modifiées par la réservation.
- **Décision — traçabilité :**
  - ZEYNA conserve les confirmations des deux parties, les dates de début et d'échéance, toute prolongation, les demandes d'annulation, l'expiration, la confirmation de disponibilité du bailleur et les notifications émises.
  - La réservation est gérée séparément du cycle de vie de la demande de location ; elle ne doit pas créer, à elle seule, une transition de statut de cette demande.
- **Conséquences :**
  - La plateforme doit empêcher la création de nouvelles candidatures pendant une réservation temporaire active.
  - Les candidatures antérieures doivent rester consultables et pouvoir être reprises après la fin de la réservation, sous réserve de la confirmation de disponibilité du bailleur.
  - La réservation initiale et son unique prolongation doivent être bornées dans le temps et contrôlées côté serveur.
  - Aucun encaissement spécifique de réservation ne doit être déclenché dans le périmètre de cette décision.
- **Points restant à préciser :** La matérialisation juridique de l'accord de réservation, les preuves et mentions à recueillir, les règles de calcul technique des échéances (heures de coupure, jours fériés et calendrier de référence), ainsi que l'articulation opérationnelle entre réservation et processus contractuel/paiements restent à préciser avant implémentation ou activation opérationnelle. L'organisation générale du processus contractuel est définie par DEC-030.


## DEC-030 — Organisation générale de la préparation et de la signature du contrat de location

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — organisation générale du processus
- **Décideur :** Porteur du projet
- **Contexte :** DEC-028 distingue la demande acceptée de la préparation et de la signature du contrat. Le passage au processus contractuel devait être décrit dans une spécification autonome, sans confondre transfert du dossier, projet de contrat, validation et signature.
- **Décision :** Le processus contractuel est organisé en sept étapes distinctes :
  1. **Ouverture du dossier contractuel :** à réception du dossier transféré depuis SPEC-LOC-001 après son statut « Clôturée — location préparée », ZEYNA ouvre un dossier contractuel distinct et lié à la demande, au logement, à l'étudiant et au bailleur.
  2. **Vérification finale :** ZEYNA vérifie les informations utiles sur les parties, les justificatifs nécessaires et les éléments relatifs au logement, selon le principe de collecte progressive de DEC-023.
  3. **Confirmation des conditions :** les deux parties confirment les conditions finales qui doivent figurer au contrat, notamment loyer, caution, charges éventuelles, durée, date de prise d'effet et obligations respectives.
  4. **Préparation du projet :** ZEYNA prépare un projet à partir d'un modèle contractuel préalablement validé.
  5. **Examen et validation :** le projet est transmis aux deux parties par l'intermédiaire de ZEYNA. Les demandes de correction sont traitées par ZEYNA ; chaque modification crée une nouvelle version identifiable et l'historique est conservé.
  6. **Signature :** le contrat est signé par l'étudiant et le bailleur. ZEYNA coordonne les signatures et conserve les preuves nécessaires sans devenir automatiquement partie signataire.
  7. **Finalisation et archivage :** après réception des signatures des deux parties, le dossier contractuel est marqué « Signé », chaque partie reçoit un exemplaire et ZEYNA conserve la version signée et les preuves nécessaires dans un espace à accès restreint.
- **Décisions transversales :**
  - Tous les échanges opérationnels entre l'étudiant et le bailleur restent médiatisés par ZEYNA conformément à DEC-002.
  - Les pièces sont collectées de manière progressive et proportionnée conformément à DEC-023 ; leur liste précise et leurs critères de validité restent à définir.
  - Le projet, les corrections, les validations et les signatures doivent être traçables ; les versions précédentes ne doivent pas être écrasées.
  - Le contrat signé est distinct de la réservation temporaire de DEC-029 et du cycle de vie de la demande de location SPEC-LOC-001.
  - Les paiements sont gérés séparément et suivent DEC-003 ; la présente décision ne déclenche aucun paiement.
  - Le modèle contractuel, les clauses, les justificatifs précis, les délais, la méthode de signature et sa validité juridique, les conditions de conservation et l'articulation avec la remise des clés/prise d'effet doivent être validés avant activation opérationnelle, notamment au regard du droit applicable au Sénégal.
- **Conséquences :**
  - Un processus contractuel autonome est documenté dans SPEC-CON-001.
  - SPEC-LOC-001 se termine au transfert du dossier sous le statut « Clôturée — location préparée » ; elle ne porte pas le détail du cycle de préparation et de signature du contrat.
  - Le modèle de données devra distinguer la demande de location, le dossier contractuel, les versions du projet, le contrat signé et les preuves/documentations associées, sans figer prématurément le MCD.
- **Points restant à préciser :** Le contenu détaillé des clauses et du modèle central, la validation juridique finale, la liste des pièces et contrôles, les délais, la méthode de signature et sa preuve, la matrice d'accès, les durées de conservation, la prise d'effet, la remise des clés et l'articulation avec les paiements restent ouverts dans OPEN-030 et les points financiers associés. La trame documentaire et la gouvernance du modèle sont décidées par DEC-031.


## DEC-031 — Trame contractuelle et gouvernance du modèle de bail

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — trame fonctionnelle et principe de gouvernance ; validation juridique du modèle non réalisée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-030 a validé l'organisation générale du processus de préparation et de signature du contrat. Il fallait choisir les grandes rubriques du contrat et la manière de maintenir le modèle utilisé par ZEYNA, sans rédiger ni déclarer juridiquement valide un bail non encore examiné par un professionnel habilité.
- **Décision — trame du contrat :** Le contrat de bail d'habitation est organisé autour des huit rubriques fonctionnelles suivantes :
  1. **Identification des parties :** identité du bailleur et du locataire, ainsi que la qualité et le pouvoir du représentant éventuel.
  2. **Désignation du logement :** adresse, description du logement loué, pièce/chambre ou partie privative concernée, dépendances, équipements et parties communes pertinentes.
  3. **Durée et prise d'effet :** forme et durée juridiquement applicables, date de prise d'effet, règles de renouvellement et références aux conditions de congé/résiliation applicables.
  4. **Conditions financières :** loyer, charges récupérables et justificatifs, caution, échéances et modalités de paiement, avec articulation aux circuits de DEC-003.
  5. **Obligations du bailleur :** délivrance et entretien relevant de sa responsabilité, garanties et obligations prévues par les textes applicables.
  6. **Obligations du locataire :** paiement, destination et usage des lieux, entretien courant, menues réparations et autres obligations applicables.
  7. **État des lieux et annexes :** inventaire et annexes utiles ; l'état des lieux contradictoire d'entrée et de sortie est suivi comme un document distinct lié au bail et établi lors de la remise/restitution des clés selon les obligations applicables.
  8. **Formalisation et signatures :** date et lieu de conclusion, signatures du bailleur et du locataire, exemplaires remis et références des documents associés.
- **Décision — modèle centralisé et versionné :**
  - ZEYNA maintient un modèle principal de bail d'habitation, centralisé, identifié et versionné.
  - Chaque version doit comporter au minimum un identifiant, un numéro de version, une date d'effet, un état de validation juridique, la référence de l'autorité/personne ayant validé le modèle et un historique des modifications.
  - Un projet de contrat généré doit conserver la référence et la version exacte du modèle utilisé ; une mise à jour du modèle ne modifie jamais rétroactivement un projet déjà généré ou un contrat signé.
  - Des variantes, notamment meublé/non meublé, ne sont créées que lorsqu'une différence juridique ou fonctionnelle réelle est confirmée et validée. La simple destination étudiante ne justifie pas à elle seule un modèle de durée dérogatoire.
  - Aucun modèle ni clause ne peut être publié pour génération de contrats avant validation juridique explicite et datée.
- **Garde-fous juridiques à intégrer au contrôle du modèle :**
  - Le COCC consulté, notamment ses articles 568, 569 et 571, couvre les locaux d'habitation relevant de son champ d'application, qualifie ces dispositions d'ordre public et prévoit pour les baux concernés une durée de trois ans renouvelable par tacite reconduction ou une durée indéterminée. En conséquence, aucun bail étudiant de neuf ou dix mois ou autre durée dérogatoire ne doit être généré automatiquement sans analyse juridique préalable de son applicabilité au logement et à l'occupation concernés.
  - Les articles 572 et 573 du COCC encadrent la fixation du loyer par rapport à l'évaluation de la valeur de l'immeuble et l'exigibilité des charges récupérables sur justification.
  - Le décret n° 2023-382 du 24 février 2023 prévoit, pour les baux entrant dans son champ, des baisses de loyer de 15 % pour les loyers mensuels jusqu'à 300 000 FCFA, de 10 % entre 300 001 et 500 000 FCFA, et de 5 % au-delà de 500 000 FCFA. Pour les baux dont le loyer mensuel est inférieur ou égal à 500 000 FCFA, la caution ne peut excéder deux mois de loyer ; un mois au plus est payable à l'entrée en jouissance et le reliquat est étalé sur douze mois à raison d'un douzième par mois. Le loyer ne peut être payé à l'avance et est payable à la fin du mois de jouissance. L'article 2 prévoit une exception pour les bailleurs qui continuent d'appliquer les baisses antérieures prévues par la loi n° 2014-03 et peuvent en apporter la preuve. Le traitement doit donc tenir compte du champ d'application et de cette exception ; aucune règle financière ne doit être appliquée sans vérifier le régime juridique effectivement applicable.
  - Les articles 581 et 582 du COCC traitent notamment de l'état des lieux contradictoire à la sortie et à la remise des clés au locataire, ainsi que de la remise d'une quittance après paiement du loyer ou d'un reçu en cas de paiement partiel.
  - La distinction entre bail d'habitation ordinaire, chambre, logement meublé, colocation, résidence ou autre forme d'hébergement étudiant doit être examinée juridiquement avant d'appliquer automatiquement une clause ou un régime.
- **Conséquences :**
  - SPEC-CON-001 décrit la trame fonctionnelle et les règles de gouvernance du modèle, mais ne constitue pas le modèle contractuel final.
  - Le moteur ou service documentaire doit sélectionner uniquement une version approuvée et juridiquement valide à la date de génération, selon le type de location et les paramètres confirmés.
  - Les clauses non validées ne peuvent être proposées comme texte contractuel obligatoire ; elles restent des éléments de travail tant qu'elles n'ont pas été approuvées.
  - Les états des lieux, quittances et reçus sont liés au dossier de location/contrat mais peuvent être des documents distincts du bail lui-même.
- **Points restant à préciser :** La rédaction complète et la validation juridique du modèle, l'analyse des différents types d'occupation et de location, les variantes pertinentes, les clauses précises, les données et pièces obligatoires, la méthode de calcul du loyer applicable, le traitement conditionnel de la caution, ainsi que les exigences de preuve, d'enregistrement et de remise des documents restent ouverts dans OPEN-030.
- **Références juridiques consultées (à revalider avant mise en production) :**
  - Nouveau Code des obligations civiles et commerciales du Sénégal, notamment articles 568 à 573 et 581 à 582 : https://justice.sec.gouv.sn/wp-content/uploads/2021/01/COCC.pdf
  - Décret n° 2023-382 du 24 février 2023, Journal officiel n° 7605 du 28 février 2023 : https://commerce.gouv.sn/wp-content/uploads/2023/03/SITE-LOPYER-20.-JO-N%C2%B0-7605-DU-JEUDI-02-MARS-2023.pdf
  - Communication du Conseil des ministres du 10 décembre 2026 demandant la soumission de textes relatifs à la politique du logement : https://www.primature.sn/publications/conseil-des-ministres-du-10-decembre-2026

## DEC-032 — Pièces justificatives et éléments de vérification du dossier contractuel

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — catégories et règles de collecte ; liste exhaustive des pièces acceptées, critères de validité et validation juridique finale restant à établir
- **Décideur :** Porteur du projet
- **Contexte :** DEC-023 impose une collecte progressive et proportionnée. DEC-030 et DEC-031 nécessitent de préciser les pièces et informations à réunir avant la génération du projet de bail, sans demander systématiquement des documents sans lien démontré avec la location.
- **Décision — étudiant / futur locataire :**
  - **Nécessaires avant la préparation finale du contrat :** une pièce permettant de vérifier l'identité du futur locataire (carte nationale d'identité, passeport ou autre document reconnu et accepté au regard du droit applicable), ainsi que les coordonnées et informations d'identification utiles à la rédaction du contrat. Une adresse de correspondance est recueillie lorsqu'elle est nécessaire à l'identification ou aux formalités contractuelles ; un justificatif de domicile distinct n'est pas exigé par défaut.
  - **Conditionnels :** certificat de scolarité ou carte étudiante uniquement si le statut étudiant doit être vérifié ou constitue un critère d'accès au logement ; justificatif ciblé de ressources ou de prise en charge uniquement lorsqu'une vérification de capacité financière est nécessaire ; documents d'un garant uniquement lorsqu'un garant est effectivement prévu ou demandé, après information de la personne concernée et vérification de la nécessité ; documents relatifs au représentant légal uniquement lorsque la situation juridique du locataire l'exige.
  - Aucun relevé bancaire intégral ni dossier familial général ne doit être demandé par défaut. Tout justificatif financier doit être limité à ce qui permet de vérifier le point précis poursuivi.
- **Décision — bailleur :**
  - **Nécessaires :** vérification de l'identité du bailleur personne physique et preuve documentée de son droit à donner le logement en location. Le justificatif doit établir un titre ou une qualité dont l'étendue autorise effectivement la location du bien concerné.
  - Si le bailleur est une personne morale, les éléments établissant son existence et le pouvoir de la personne qui la représente et signe pour elle sont nécessaires à la vérification.
  - Si le bailleur agit par représentant, le dossier comprend l'identité du représentant, la preuve du droit du mandant sur le logement et un mandat écrit, signé et vérifiable précisant les parties, le logement, sa durée et les pouvoirs confiés, notamment proposer le logement, organiser les visites et conclure la location.
  - **Conditionnels :** pièces propres à une indivision, une copropriété, une succession, une représentation ou toute situation particulière, uniquement pour vérifier le droit de louer et le pouvoir de la personne qui s'engage.
  - En cas de sous-location, l'autorisation expresse et écrite du bailleur principal doit être vérifiée. L'article 577 du COCC prévoit également la notification du nom du sous-locataire et du montant du sous-loyer dans les conditions qu'il énonce. Un simple bail ou droit d'occupation ne suffit donc pas, à lui seul, à établir un droit de sous-louer.
- **Décision — logement :**
  - **Éléments nécessaires au dossier :** adresse et désignation suffisamment précises du logement effectivement loué, en identifiant, selon le cas, l'immeuble, la chambre, la pièce ou partie privative, les dépendances, les équipements inclus et les parties communes pertinentes. Ces informations doivent correspondre au bien sur lequel le bailleur justifie son droit.
  - **Conditionnels :** inventaire des meubles et équipements lorsqu'il s'agit d'un logement meublé ; photographies actualisées uniquement lorsque celles déjà présentes dans l'annonce ne permettent plus de décrire fidèlement le logement ou sont devenues insuffisantes.
  - L'état des lieux d'entrée et celui de sortie restent des documents distincts liés au bail, établis au moment pertinent de la remise ou de la restitution des clés ; ils ne constituent pas des pièces à exiger systématiquement au début de la préparation contractuelle.
  - Une facture d'eau ou d'électricité, un avis d'imposition, un certificat technique ou un autre justificatif du logement ne doit pas être demandé automatiquement. Une demande de ce type doit répondre à une obligation vérifiée ou à un besoin précis, documenté et proportionné.
- **Règles communes de collecte et de protection :**
  - Conformément à DEC-023, aucun justificatif n'est exigé au dépôt initial de la demande de location. Les pièces sont sollicitées au stade où leur nécessité apparaît, et avant la génération du contrat pour les éléments indispensables à celle-ci.
  - Pour chaque collecte, ZEYNA précise la finalité, le caractère obligatoire ou facultatif, les conséquences d'une absence de réponse, les destinataires ou catégories de destinataires et la durée de conservation applicable.
  - Les pièces sont déposées par un canal sécurisé et accessibles uniquement aux personnes ZEYNA habilitées qui en ont besoin. Le bailleur ne reçoit que les informations ou justificatifs strictement nécessaires à sa décision ou à la formalisation du bail ; le dossier complet de l'étudiant ne lui est pas ouvert par défaut.
  - Les accès, consultations et transmissions sont tracés. Les documents et données non nécessaires sont exclus ; les durées de conservation et règles d'effacement doivent être définies avant mise en production.
- **Garde-fous juridiques et portée de la décision :**
  - Les articles 545 et 546 du COCC prévoient que le bail peut, sauf disposition contraire, être écrit ou verbal et qu'il se prouve selon les règles du droit commun. Ils ne donnent pas une liste générale et exhaustive de pièces d'identité, de justificatifs de ressources ou de certificats étudiants obligatoires pour tout bail. Les pièces qualifiées de nécessaires par la présente décision constituent donc des exigences de vérification opérationnelle de ZEYNA pour préparer un dossier fiable, sous réserve de la validation juridique du processus ; elles ne doivent pas être présentées comme des obligations légales universelles.
  - L'article 577 du COCC encadre spécifiquement la sous-location, notamment par l'accord exprès et écrit du bailleur principal et les informations qu'il prévoit.
  - La loi sénégalaise n° 2008-12 relative à la protection des données à caractère personnel impose notamment une collecte licite, pour des finalités déterminées, adéquate, pertinente et non excessive, une conservation limitée, une information de la personne concernée, la confidentialité et des mesures de sécurité et de contrôle des accès (articles 34 à 36, 58, 70 et 71).
  - Ces catégories ne constituent pas encore une liste exhaustive des documents acceptés. Les types précis de preuves, leur authenticité, leur actualité, les contrôles de validité, les situations de représentation et les durées de conservation doivent être détaillés et soumis à validation juridique avant mise en production.
- **Conséquences :**
  - SPEC-CON-001 distingue les pièces nécessaires avant la préparation contractuelle des pièces qui ne sont demandées que dans une situation particulière.
  - Le formulaire initial de demande de location reste sans justificatif, conformément à DEC-022 et DEC-023.
  - Le système devra associer à chaque type de pièce une finalité, un statut obligatoire/conditionnel, un stade de collecte, des règles d'accès et une règle de conservation, sans préjuger du futur modèle de données.
- **Points restant à préciser :** La liste exhaustive des pièces et formats recevables, les critères de validité et de fraîcheur, les moyens de vérification, les cas précis de représentation et de location particulière, les délais de traitement, la matrice détaillée d'accès et les durées de conservation restent ouverts dans OPEN-030.
- **Références juridiques consultées (à revalider avant mise en production) :**
  - Nouveau Code des obligations civiles et commerciales du Sénégal, articles 545–546 (forme et preuve du bail), article 577 (sous-location) et articles 581–582 (états des lieux et remise des clés) : https://justice.sec.gouv.sn/wp-content/uploads/2021/01/COCC.pdf
  - Loi n° 2008-12 du 25 janvier 2008 relative à la protection des données à caractère personnel, notamment articles 34–36, 58, 70 et 71 : https://www.wipo.int/wipolex/fr/legislation/details/6229

## DEC-033 — Critères de validité et procédure de vérification des justificatifs

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — principes de contrôle, circuit de vérification et statuts documentaires ; listes exhaustives, critères spécifiques par type de document, canaux de vérification et durées de fraîcheur/conservation restent à préciser
- **Décideur :** Porteur du projet
- **Contexte :** DEC-032 distingue les pièces nécessaires des pièces conditionnelles du dossier contractuel. Il faut définir une procédure homogène permettant aux membres habilités de ZEYNA de vérifier les documents sans fixer arbitrairement une durée de validité universelle ni confier une décision de rejet à un outil automatisé.
- **Décision — contrôles communs à chaque justificatif :**
  - **Lisibilité et complétude :** les informations nécessaires doivent être lisibles ; le document doit être complet et comporter les pages ou faces utiles.
  - **Intégrité apparente :** les informations, signatures, cachets, références et éléments visibles ne doivent pas présenter d'anomalie manifeste. Une anomalie constitue un signal nécessitant un examen humain et non, à elle seule, une preuve de fraude.
  - **Cohérence :** les noms, qualités, références, dates, adresse et désignation du logement doivent correspondre aux informations du dossier et aux autres éléments disponibles.
  - **Validité et actualité :** lorsqu'un document comporte une date d'expiration ou dépend d'une situation susceptible d'évoluer, ZEYNA vérifie qu'il couvre la date du contrôle et le besoin visé. Aucune durée de fraîcheur unique n'est appliquée à tous les documents ; les durées propres à chaque catégorie restent à définir.
  - **Origine et authenticité :** l'émetteur et la nature du document doivent pouvoir être identifiés. Lorsque cela est pertinent, possible et légalement autorisé, ZEYNA utilise une source officielle ou un canal de confirmation fiable. En cas de doute, un original, une copie certifiée lorsque cela est pertinent, une pièce plus récente ou une confirmation externe peut être demandé.
  - **Contrôle humain :** l'extraction automatique, l'OCR, la détection d'anomalies ou tout autre outil logiciel peuvent assister l'examen, mais ne décident jamais seuls de la validité ou du rejet d'un justificatif. Une anomalie ou un résultat automatisé incertain est soumis à un membre ZEYNA habilité.
- **Décision — contrôles selon la catégorie :**
  - **Identité de l'étudiant, du bailleur, du garant ou du représentant :** vérifier que le type de document est admis, que les informations utiles sont complètes et lisibles, que le document couvre la date de vérification lorsqu'une expiration s'applique et que l'identité correspond au rôle déclaré dans le dossier. Toute différence de nom ou de situation doit être expliquée et, si nécessaire, documentée avant validation.
  - **Statut étudiant :** lorsque la vérification du statut est nécessaire au regard de DEC-032, contrôler l'établissement, la période ou l'année universitaire couverte et la cohérence avec le dossier. Une confirmation auprès de l'établissement ne peut être recherchée que par un canal approprié et avec une base juridique et une information adéquates.
  - **Ressources, prise en charge et garant :** vérifier uniquement les éléments nécessaires à la finalité annoncée, leur période de référence et leur cohérence avec les informations fournies. Les documents du garant ne sont contrôlés que si celui-ci intervient effectivement ; ne pas demander ni conserver un relevé bancaire intégral par défaut.
  - **Droit du bailleur sur le logement :** vérifier l'identité du titulaire ou du mandant, la désignation exacte du bien, la nature et l'étendue du droit présenté ainsi que les restrictions apparentes pertinentes. Pour un bien relevant d'un titre foncier, l'état des droits réels délivré par le Conservateur de la propriété et des droits fonciers compétent peut servir à vérifier les informations enregistrées sur le titulaire, l'immeuble et les charges ; son obtention n'est pas imposée automatiquement pour tous les dossiers. Les autres titres ou autorisations doivent être examinés selon leur nature et leur portée réelle.
  - **Personne morale et mandat :** vérifier l'existence et l'identification de la personne morale, le pouvoir du signataire, les identités des parties au mandat, la désignation du logement, la durée et les pouvoirs effectivement conférés. Un mandat expiré, imprécis ou ne couvrant pas l'acte envisagé doit être complété ou soumis à examen juridique.
  - **Sous-location d'un logement d'habitation :** contrôler l'accord exprès et écrit du bailleur principal ainsi que les informations prévues par l'article 577 du COCC, notamment le nom du sous-locataire et le montant du sous-loyer. L'article 557 contient la règle générale relative à la cession et à la sous-location ; l'article 577 est la disposition spécifique aux baux à usage d'habitation. Toute situation dont le régime est incertain doit être soumise à examen juridique.
  - **Logement :** contrôler la cohérence de l'adresse, de la chambre ou partie privative louée, des dépendances, des équipements et des parties communes avec l'annonce et les pièces établissant le droit du bailleur. Pour un logement meublé, vérifier la cohérence de l'inventaire. Les photographies documentent l'état présenté mais ne prouvent ni la propriété ni le droit de louer.
  - **Copropriété, indivision, succession ou représentation complexe :** ne pas conclure à partir d'une seule pièce isolée. Le dossier est soumis à un examen humain renforcé, avec demande de pièces complémentaires ciblées et avis juridique lorsque la portée des droits ou pouvoirs est incertaine.
- **Décision — statuts de vérification d'un justificatif :**
  1. **Reçu :** le document a été transmis et enregistré dans le dossier sécurisé ; aucun contrôle de fond n'est encore conclu.
  2. **En vérification :** un membre habilité examine le document.
  3. **Complément demandé :** une information ou une pièce complémentaire ciblée est nécessaire ; le motif et l'élément attendu sont communiqués par ZEYNA.
  4. **Vérification externe :** une confirmation auprès d'une source ou d'un organisme compétent est en cours, lorsque cette démarche est possible et autorisée.
  5. **Validé :** les contrôles requis pour la finalité annoncée sont satisfaits.
  6. **Non validé :** le document ne permet pas d'établir le fait attendu ou présente une anomalie non résolue ; un motif est obligatoire et une régularisation est proposée lorsqu'elle est possible.
  7. **Remplacé :** une nouvelle version ou un autre justificatif a pris la place du document antérieur ; l'historique est conservé et l'ancienne version ne vaut plus justificatif courant.
  - Ces statuts portent sur chaque document et ne remplacent pas les statuts du dossier de location ou du dossier contractuel. Une pièce conditionnelle non applicable n'est pas créée comme exigence manquante.
  - Une pièce nécessaire non validée bloque la préparation finale du contrat jusqu'à régularisation ou décision humaine motivée. Une pièce conditionnelle ne bloque pas le dossier lorsqu'elle n'est pas applicable. Aucun refus global automatique du dossier ne découle d'un signal automatisé.
- **Décision — traçabilité, sécurité et protection des données :**
  - Pour chaque contrôle, conserver uniquement les éléments nécessaires à l'audit : type de pièce, version examinée, date, membre habilité, critères vérifiés, résultat, motif, demande de complément, source de confirmation éventuelle et date de décision.
  - Les consultations, transmissions, remplacements et changements de statut sont journalisés. L'accès aux pièces reste réservé aux personnes habilitées selon le besoin d'en connaître.
  - Les vérifications externes, demandes auprès d'un établissement, d'une autorité, d'un registre ou d'un tiers doivent disposer d'une base juridique et respecter les obligations d'information, de confidentialité et de minimisation.
  - Les durées de conservation des pièces, des résultats de contrôle et des journaux doivent être définies séparément selon leur finalité et les obligations applicables. Les informations inutiles ne sont pas recopiées dans les traces.
- **Conséquences :**
  - SPEC-CON-001 documente les critères communs, les contrôles par catégorie et les statuts propres aux justificatifs.
  - La plateforme devra séparer le statut de chaque pièce du statut du dossier contractuel et conserver l'historique des contrôles et remplacements.
  - Les outils automatiques restent des aides à l'examen ; la validation ou la non-validation relève d'un membre ZEYNA habilité.
  - Les durées de fraîcheur, les listes détaillées des documents et les canaux précis de contrôle externe ne sont pas fixés par la présente décision.
- **Points restant à préciser :** Formats et types de documents acceptés par catégorie, règles spécifiques de validité et de fraîcheur, méthodes de détection et de confirmation de l'authenticité, canaux d'interrogation des organismes, matrice de délégation et de second contrôle, délais de traitement, durée de conservation de chaque catégorie et formalités CDP applicables restent à définir dans OPEN-030 avant mise en production.
- **Références consultées (à revalider avant mise en production) :**
  - Nouveau Code des obligations civiles et commerciales du Sénégal, notamment articles 557 et 577 relatifs à la cession/sous-location et aux baux à usage d'habitation : https://www.snr.gouv.sn/sites/default/files/Senegal%20Civil%20%26%20Commercial%20Obligations%20Code.pdf
  - Direction générale des Impôts et des Domaines, fiche « État des droits réels » : https://www.dgid.sn/fiches/etat-droits-reels
  - Commission de protection des données personnelles, formalités et formulaire de déclaration de collecte de données personnelles sur un site internet : https://www.cdp.sn/conformite/formalites
  - Loi n° 2008-12 du 25 janvier 2008 relative à la protection des données à caractère personnel : https://www.wipo.int/wipolex/fr/legislation/details/6229


## DEC-034 — Formats, fraîcheur, vérifications externes et conservation des justificatifs

- **Date :** 21 décembre 2026
- **Statut :** Acceptée comme base fonctionnelle provisoire — règles de transmission, seuils internes indicatifs, voies de vérification et principes de conservation ; durées définitives, formalités CDP et validation juridique obligatoires avant mise en production
- **Décideur :** Porteur du projet
- **Contexte :** DEC-032 et DEC-033 définissent les catégories documentaires, les contrôles communs, les statuts propres à chaque justificatif et l'examen humain. Il faut préciser les fichiers acceptés, l'actualité des preuves, les voies licites de confirmation et les principes de conservation sans confondre seuils internes et durées légales de validité ou de prescription.
- **Décision — formats et transmission :**
  - Les formats acceptés pour le dépôt documentaire sont **PDF, JPG/JPEG et PNG**.
  - Un justificatif multipage est transmis en un seul fichier PDF, dans l'ordre des pages. Un PDF comportant une signature électronique, un QR code ou des éléments de vérification doit être conservé dans son format original afin de ne pas altérer les éléments de preuve.
  - La limite initiale est fixée à **10 Mo par fichier**. Il s'agit d'un paramètre opérationnel modifiable, pas d'une exigence légale.
  - Les fichiers Word, Excel, archives ZIP/RAR, exécutables et formats non prévus ne sont pas acceptés dans le dépôt des justificatifs. Une pièce disponible dans un autre format peut faire l'objet d'une demande de conversion ou d'un canal de transmission sécurisé adapté, après examen.
  - Le fichier doit être complet, lisible, non tronqué et contenir les pages/faces utiles. Une copie numérique ou photographie peut suffire au premier examen ; ZEYNA peut demander l'original, une version numérique source ou une confirmation externe lorsque la nature et l'importance de la pièce le justifient.
- **Décision — fraîcheur des justificatifs :**
  - Une pièce d'identité comportant une date d'expiration doit être valide à la date du contrôle. Pour la carte nationale d'identité biométrique CEDEAO sénégalaise, la loi n° 2016-09 du 14 mars 2016 prévoit une validité de dix ans ; cette durée ne doit pas être généralisée aux passeports ou aux autres pièces.
  - Un passeport ou une autre pièce officielle est contrôlé selon sa date d'expiration et les règles de l'autorité émettrice.
  - Une carte étudiante doit correspondre à l'année universitaire en cours. Pour un certificat de scolarité, une émission datant de moins de trois mois est retenue comme seuil interne indicatif.
  - Les justificatifs de ressources ou de prise en charge, lorsqu'ils sont nécessaires, doivent en principe porter sur une période récente ; une émission de moins de trois mois est retenue comme seuil interne indicatif.
  - Un titre de propriété ou un autre titre établissant un droit ne devient pas automatiquement périmé en raison de son ancienneté. ZEYNA vérifie que la situation juridique pertinente est toujours cohérente et que le droit autorise l'opération envisagée.
  - Pour un état des droits réels, une émission de moins de trois mois au moment du contrôle final est retenue comme seuil interne indicatif, afin d'apprécier l'actualité des inscriptions. Ce seuil ne constitue pas une durée légale de validité du titre foncier.
  - Un mandat doit être en vigueur au moment de la vérification et couvrir précisément les actes envisagés. Les photographies doivent refléter l'état réel du logement au moment de la publication ou de la préparation contractuelle.
  - Les seuils de trois mois sont des recommandations opérationnelles initiales. Ils peuvent être adaptés à la nature du document, à la finalité et au contexte ; ils ne sont pas présentés comme des délais de validité légaux universels.
- **Décision — vérifications externes :**
  - ZEYNA privilégie les registres, services et canaux officiels accessibles légalement, puis les mécanismes de vérification proposés par l'émetteur (référence, QR code, signature numérique), puis une confirmation directe auprès de l'organisme par un canal officiel.
  - Toute interrogation ou transmission à un organisme, établissement, autorité, registre ou tiers doit être nécessaire à la finalité, reposer sur une base juridique appropriée, respecter l'information de la personne et être réalisée par un canal autorisé.
  - ZEYNA ne demande ni n'utilise les identifiants personnels d'accès aux comptes de l'étudiant ou du bailleur et ne consulte aucune base privée ou administrative sans habilitation.
  - L'absence de réponse d'un organisme ne constitue pas une preuve de fraude ni un motif automatique de rejet. Le dossier passe en vérification complémentaire ou en examen humain ; le demandeur peut être invité à fournir une autre preuve adaptée.
  - Les outils automatiques peuvent assister la lecture et le repérage des anomalies, mais aucun résultat automatisé ne valide ou ne rejette seul une pièce.
- **Décision — conservation et suppression :**
  - La conservation est définie séparément selon la catégorie de document et sa finalité. Aucune durée unique ne s'applique à toutes les pièces, aux résultats de contrôle et aux journaux.
  - Pour un dossier clôturé sans contrat signé, une conservation de référence de **douze mois après la clôture** est proposée pour les seules pièces qui restent nécessaires à la gestion d'une contestation ou à la traçabilité. À l'issue, les pièces sont supprimées ou anonymisées, sauf litige, obligation légale ou autre justification documentée.
  - Les pièces complémentaires non utilisées dans le contrat sont supprimées dès qu'elles ne sont plus nécessaires ; un objectif maximal de **trois mois après la clôture** est proposé lorsqu'aucun motif documenté ne justifie leur maintien.
  - La copie d'une pièce d'identité est supprimée dès que le contrôle est achevé et que sa conservation n'est plus nécessaire. Le résultat minimal du contrôle et sa justification peuvent être conservés séparément lorsque cela est nécessaire, sans recopier inutilement les données de la pièce.
  - Pour le contrat signé et les preuves réellement indispensables à son exécution ou à la défense des droits des parties, un horizon de référence pouvant aller jusqu'à **dix ans après la fin du contrat** est proposé pour examen juridique. Il ne s'applique pas automatiquement à chaque justificatif ni à chaque copie d'identité.
  - Les livres comptables et pièces justificatives comptables soumis à l'AUDCIF sont conservés dix ans conformément à son article 24. Cette règle ne transforme pas toutes les pièces personnelles d'un dossier locatif en pièces comptables.
  - Les journaux de contrôle, de consultation et de transmission ont leur propre durée, définie selon leur utilité probatoire et les obligations applicables ; leur contenu est limité aux informations nécessaires.
  - Les durées proposées sont des paramètres de conception à confirmer par un juriste et le responsable de traitement, au regard de la loi n° 2008-12, des obligations effectivement applicables et des formalités CDP. Elles ne constituent pas une déclaration selon laquelle la prescription civile impose de conserver l'intégralité des dossiers pendant dix ans.
- **Décision — formalités et conformité avant mise en production :**
  - Avant l'activation du dépôt de justificatifs, ZEYNA fait qualifier les traitements et accomplit les formalités applicables auprès de la CDP. La formalité de collecte de données personnelles sur un site internet publiée par la CDP ne doit pas être présumée couvrir à elle seule l'ensemble des traitements de documents contractuels, des contrôles externes ou des transferts.
  - Les transferts de données vers un pays tiers, les traitements biométriques, sensibles ou interconnectés et toute autre catégorie soumise à autorisation doivent être examinés séparément selon les textes et exigences de la CDP.
  - La validation de ces formalités, des durées de conservation, des accès, de l'hébergement et des éventuels transferts constitue un **prérequis bloquant de mise en production** pour la collecte documentaire.
- **Conséquences :**
  - SPEC-CON-001 décrit les formats, limites de transmission, règles d'actualité indicatives, voies de vérification et principes de conservation.
  - Le système doit permettre des règles de conservation par catégorie, la suppression des copies devenues inutiles, la conservation séparée des résultats de contrôle et la traçabilité des suppressions.
  - Les limites techniques (notamment 10 Mo) et seuils internes (notamment trois mois) doivent être configurables sans les présenter comme des exigences légales.
  - OPEN-030 conserve les arbitrages qui exigent une validation juridique, réglementaire ou opérationnelle avant mise en production.
- **Points restant à préciser :** Inventaire définitif des pièces recevables par type de bail et situation, exceptions aux seuils indicatifs, durée exacte par catégorie, procédure de suspension en cas de litige, politique d'archivage et d'effacement, hébergement et transferts éventuels, formalités CDP propres à chaque traitement et preuve de leur accomplissement.
- **Références consultées (à revalider avant mise en production) :**
  - Loi n° 2016-09 du 14 mars 2016, article 3, portant institution de la carte d'identité biométrique CEDEAO : https://www.dri.gouv.sn/sites/default/files/LOI/2016/2016%2009.pdf
  - Ministère de l'Intérieur et de la Sécurité publique, fiche « Carte nationale d'identité biométrique » : https://interieur.gouv.sn/services/services-aux-usagers/carte-nationale-d-identite-biometrique
  - Loi n° 2008-12 du 25 janvier 2008, notamment articles 34 à 36 sur la licéité, la finalité, la proportionnalité et la durée nécessaire : https://www.wipo.int/wipolex/fr/legislation/details/6229
  - AUDCIF OHADA, article 24, conservation pendant dix ans des livres comptables et pièces justificatives comptables : https://justice.sec.gouv.sn/wp-content/uploads/textes-reglements/OHADA/Acte-uniforme-relatif-droit-comptable-information-financiere-JAN-2017-JO.pdf
  - Nouveau COCC, articles 222 et 224 relatifs respectivement à la prescription de droit commun et aux loyers périodiques ; ces prescriptions ne définissent pas à elles seules une durée de conservation documentaire : https://justice.sec.gouv.sn/wp-content/uploads/2021/01/COCC.pdf
  - Commission de protection des données personnelles, formalités déclaratives et autorisations : https://www.cdp.sn/conformite/formalites


## DEC-035 — Structure initiale du modèle métier

- **Date :** 21 décembre 2026
- **Statut :** Acceptée comme base de travail — périmètre conceptuel et regroupement des domaines ; relations, cardinalités, attributs, identifiants et structure logique restent à valider
- **Décideur :** Porteur du projet
- **Contexte :** Les processus de visite, d'annonce, de demande de location, de réservation et de contrat ont fait apparaître un ensemble de concepts métier qu'il faut organiser avant la conception du MCD.
- **Décision :**
  - Le modèle métier initial est structuré en six domaines : **comptes, profils et parties** ; **logements et annonces** ; **visites et communications** ; **demandes de location et réservations** ; **contrats et justificatifs** ; **locations, finances et exploitation**.
  - Les concepts de compte, profil étudiant, profil bailleur, demande d'activation bailleur, partie contractante, titulaire de droit, mandat, logement, annonce, version d'annonce, photo, caractéristique, quartier, demande de visite, proposition de créneau, rendez-vous, retour de visite, message, événement de relais, demande de location, historique de statut, décision du bailleur, demande de complément, réservation temporaire, dossier contractuel, modèle et version de modèle, version de projet, contrat, signature, dossier documentaire, justificatif, vérification de justificatif, historique de document, location, échéance de loyer, paiement, reçu, reversement, caution, mouvement de caution, réclamation, notification et journal d'audit constituent l'inventaire conceptuel initial.
  - Des associations métier peuvent être matérialisées ultérieurement si elles portent des informations ou une traçabilité propres, notamment DroitSurLogement et AffectationPaiement.
  - Le logement désigne, dans le premier modèle, l'unité ou partie de bien effectivement proposée à la location ; la distinction éventuelle entre immeuble, ensemble immobilier et unité locative reste à confirmer.
  - Les processus et cycles de vie restent distincts : demande de visite, demande de location, dossier contractuel, contrat signé et suivi de location ne sont pas un seul objet.
  - Les concepts de bailleur/annonceur, titulaire du droit de louer, représentant et partie signataire ne doivent pas être confondus.
- **Limites explicites :**
  - La validation de cette structure ne valide pas le nombre de tables, les clés primaires/étrangères, les cardinalités, les attributs détaillés, les types SQL, les énumérations ou le choix de stockage.
  - Les concepts cités sont des entités candidates ; certains pourront devenir des attributs, des associations, des événements, des historiques ou des référentiels.
  - Les relations et cardinalités seront proposées dans le document de modélisation puis soumises à validation avant tout MCD.
- **Conséquences :**
  - Le document docs/03-modelisation/modele-metier-initial.md devient la base de travail de la modélisation conceptuelle.
  - OPEN-031 suit la définition et la validation des relations, cardinalités, règles d'unicité et cas d'exception.
  - Le MCD ne sera pas considéré comme prêt tant que les relations structurantes et les règles d'unicité n'auront pas été relues et validées.


## DEC-036 — Annonces successives et unicité de publication par logement

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le modèle métier distingue le logement physique de l'annonce qui présente une offre de location. Il doit préserver l'historique des offres successives tout en évitant que le même logement apparaisse plusieurs fois dans le catalogue public au même moment.
- **Décision :**
  - Un même logement peut être associé à plusieurs annonces successives au cours du temps ; chaque nouvelle offre distincte conserve son propre identifiant d'annonce et son historique.
  - Pour un même logement, **une seule annonce au maximum peut être à l'état « Publiée » à un instant donné** et être visible dans le catalogue public.
  - Avant de publier une nouvelle annonce pour ce logement, toute annonce précédemment publiée doit avoir cessé d'être publiée et être retirée du catalogue public. Le changement d'état et la nouvelle publication doivent préserver l'invariant d'unicité, y compris en cas de validations concurrentes.
  - Cette règle n'interdit pas, à elle seule, l'existence de brouillons, d'annonces en vérification ou d'annonces à corriger pour le même logement ; ces annonces ne sont pas visibles dans le catalogue public.
  - Une correction ou une modification d'une annonce déjà publiée continue de créer une version candidate sous le même identifiant d'annonce, conformément à DEC-016 ; elle ne constitue pas une nouvelle annonce successive.
  - Une nouvelle offre distincte après clôture d'une annonce précédente utilise un nouvel identifiant et repasse par le processus complet de vérification, conformément à DEC-015.
- **Conséquences :**
  - Le lien Logement–Annonce est de type un-à-plusieurs dans l'historique, avec une contrainte métier temporelle : au plus une annonce publiée par logement à tout instant.
  - SPEC-ANN-001 décrit le contrôle d'unicité au moment de la publication ; MOD-MET-001 met à jour la cardinalité proposée.
  - Le futur MCD/MLD devra préserver l'historique des annonces successives et représenter ou garantir la contrainte d'unicité de publication par logement.
- **Limites :**
  - La décision ne définit pas encore la totalité des états finaux d'une annonce ni la règle de réactivation d'une ancienne annonce ; ces comportements restent soumis aux états et transitions de SPEC-ANN-001 et aux arbitrages restants.
  - La notion de logement s'applique à l'unité locative identifiée par la plateforme ; la granularité immeuble/bâtiment/chambre/unité doit être cohérente avec la définition retenue dans DEC-035.


## DEC-037 — Distinction entre bâtiment et unité locative

- **Date :** 21 décembre 2026
- **Statut :** Acceptée — distinction métier et relation Bâtiment–Logement ; regroupement éventuel en ensemble immobilier restant à examiner
- **Décideur :** Porteur du projet
- **Contexte :** Un même bâtiment physique peut contenir plusieurs unités indépendantes proposées séparément à la location, notamment des chambres, studios ou appartements. Le modèle doit distinguer l'adresse et le support physique de l'unité précise qui constitue l'offre locative.
- **Décision :**
  - Le modèle distingue le **Bâtiment**, construction physique, du **Logement**, unité ou partie de bien proposée comme une offre locative autonome.
  - Un Bâtiment peut regrouper une ou plusieurs unités locatives ; un Logement appartient à un seul Bâtiment dans le périmètre du modèle initial.
  - Une unité locative peut être une chambre, un studio, un appartement, une maison entière ou une autre partie autonome clairement identifiée et légalement proposée à la location.
  - Les caractéristiques propres à l'offre — type, surface, nombre de pièces, état meublé, disponibilité, équipements privatifs et conditions de location — sont rattachées au Logement. Les informations physiques communes, telles que l'adresse de référence ou la désignation du bâtiment, sont rattachées au Bâtiment.
  - Une Annonce porte sur un seul Logement, et non indistinctement sur tout le Bâtiment lorsque celui-ci contient plusieurs unités indépendantes. Si le bâtiment entier constitue une seule offre locative indivisible, cette offre est représentée par un seul Logement correspondant à l'ensemble proposé.
  - Les contrôles du droit à louer doivent permettre d'établir que le droit ou le mandat couvre l'unité locative précisément proposée ; un document portant sur le bâtiment entier peut servir de preuve si sa portée couvre effectivement cette unité et l'acte de location envisagé.
- **Conséquences :**
  - MOD-MET-001 introduit le concept Bâtiment et une relation Bâtiment–Logement de travail : un Bâtiment contient 1..N Logements enregistrés ; chaque Logement est rattaché à exactement 1 Bâtiment.
  - SPEC-ANN-001 distingue les informations communes au bâtiment de celles propres à l'unité locative et exige une identification précise de cette unité dans l'annonce.
  - Le lien Logement–Annonce et la règle d'unicité de publication de DEC-036 continuent de s'appliquer à l'unité locative : au plus une annonce publiée par Logement à un instant donné.
- **Limites :**
  - La décision ne crée pas encore d'entité « Ensemble immobilier » regroupant plusieurs bâtiments ; cette éventuelle hiérarchie reste à examiner.
  - Les cas de sous-location de chambre, de colocation, de résidence avec parties communes et de location d'une portion non autonome doivent être examinés selon la portée du droit et du contrat, sans présumer que toute pièce physique est automatiquement une unité locative distincte.
  - La cardinalité et la possibilité de rattacher un logement à plusieurs bâtiments ne sont pas prévues dans le modèle initial ; toute exception devra être examinée explicitement.

## DEC-038 — Regroupement de plusieurs bâtiments en ensemble immobilier

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Après avoir distingué le bâtiment physique du logement effectivement proposé à la location (DEC-037), il fallait déterminer si plusieurs bâtiments pouvaient être regroupés sous une même résidence ou un même ensemble immobilier.
- **Décision :**
  - Un **EnsembleImmobilier** peut regrouper **deux bâtiments ou plus** lorsqu'ils appartiennent à une même résidence, un même complexe ou un regroupement immobilier cohérent.
  - Un **Bâtiment** appartient à **zéro ou un** ensemble immobilier. Un bâtiment isolé peut donc être enregistré sans être rattaché à un ensemble.
  - La hiérarchie métier devient, lorsqu'un regroupement existe : **Ensemble immobilier → Bâtiment → Logement**.
  - Chaque Logement reste rattaché à un seul Bâtiment, conformément à DEC-037, et chaque Annonce continue de porter sur un seul Logement.
- **Conséquences :**
  - MOD-MET-001 introduit le concept candidat EnsembleImmobilier et la relation EnsembleImmobilier 2..N Bâtiments ; Bâtiment 0..1 EnsembleImmobilier.
  - L'identification de l'ensemble est facultative dans le parcours de publication ; elle n'est renseignée que lorsque le bâtiment appartient effectivement à un regroupement de plusieurs bâtiments.
  - Les informations physiques et de localisation propres à chaque bâtiment restent portées par le Bâtiment ; les caractéristiques et conditions de location restent portées par le Logement.
  - La règle d'unicité de publication de DEC-036 reste appliquée par Logement. L'ajout d'un ensemble immobilier ne change ni l'identifiant de l'annonce ni l'unité faisant l'objet de l'offre.
- **Points non tranchés :** Les attributs détaillés d'un ensemble immobilier (adresse commune éventuelle, nom, accès et informations partagées), son affichage et ses fonctions de recherche seront précisés ultérieurement. Cette décision ne fixe pas encore leur représentation technique dans le MCD.

## DEC-039 — Colocation de plusieurs étudiants dans un même logement et contrat commun

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le modèle devait déterminer si un même logement pouvait être loué en colocation à plusieurs étudiants et si ces derniers pouvaient être plusieurs locataires signataires d'un même contrat.
- **Décision :**
  - Un même Logement peut faire l'objet d'une location partagée par plusieurs étudiants dans le cadre d'une colocation.
  - Une Location peut donc réunir **un ou plusieurs étudiants locataires** : un locataire dans une location individuelle, plusieurs dans une colocation.
  - Les colocataires sont des personnes distinctes, identifiées individuellement ; ils ne partagent pas un même compte étudiant.
  - Un même ContratBail peut désigner plusieurs étudiants comme locataires et recueillir séparément la signature de chacun d'eux, en plus de la signature du bailleur.
  - La colocation ne crée pas artificiellement un Logement par étudiant : les colocataires partagent la même unité locative et le même contrat de location.
- **Conséquences :**
  - MOD-MET-001 introduit l'association candidate ParticipantLocation pour relier chaque profil étudiant à une Location en qualité de locataire.
  - Une Location est liée à un seul Logement et comporte 1..N participants locataires ; chaque participant correspond à un profil étudiant et à une Location.
  - Le ContratBail et son historique de signatures doivent pouvoir identifier chaque locataire signataire et conserver la preuve de sa signature sur la même version contractuelle.
  - Le processus contractuel doit vérifier et identifier chacun des locataires appelés à signer, leur transmettre la version destinée à signature et leur remettre un exemplaire signé.
- **Limites et points non tranchés :**
  - DEC-039 ne définit pas si les colocataires déposent des demandes séparées, une demande commune ou rejoignent le dossier à une étape ultérieure. Le processus de regroupement des candidatures et d'ajout des colocataires reste à définir.
  - La répartition du loyer, des charges, de la caution et des paiements entre colocataires n'est pas décidée.
  - Aucune solidarité financière ou responsabilité conjointe ne doit être présumée sans clause et validation juridique adaptées.
  - Les règles de départ, de remplacement ou d'ajout d'un colocataire pendant le bail, ainsi que leurs éventuels avenants, restent à définir.

## DEC-040 — Demandes individuelles regroupées par ZEYNA pour une colocation

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-039 valide la possibilité pour plusieurs étudiants de louer ensemble un même logement et de signer un contrat commun. Il fallait définir comment ils déposent leur candidature et comment ZEYNA constitue le dossier commun.
- **Décision :**
  - Chaque étudiant dépose sa propre demande de location depuis son compte étudiant personnel. Une demande concerne un seul étudiant et un seul logement, et conserve son identifiant, son statut, ses pièces, ses contrôles, ses décisions et son historique propres.
  - Les étudiants souhaitant louer ensemble le même logement ne déposent donc pas une demande collective unique. Ils déposent des demandes individuelles distinctes.
  - Après réception des demandes, ZEYNA peut les regrouper dans un même GroupeCandidatureColocation lorsqu'elles concernent le même logement et que chaque étudiant concerné a explicitement confirmé son souhait de participer à ce projet commun.
  - ZEYNA examine chaque demande individuellement et transmet chaque candidature au bailleur selon DEC-024. Le regroupement ne fusionne pas les dossiers individuels, ne remplace pas les décisions individuelles et ne vaut pas acceptation automatique.
  - Une fois les candidatures nécessaires acceptées et les confirmations requises recueillies, ZEYNA rattache le groupe à un seul dossier contractuel, puis à une seule Location et à un même ContratBail mentionnant tous les colocataires signataires conformément à DEC-039.
  - La même colocation ne crée pas une nouvelle unité locative : toutes les demandes du groupe portent sur le même Logement.
- **Conséquences :**
  - MOD-MET-001 introduit le concept candidat GroupeCandidatureColocation pour regrouper 2..N DemandeLocation individuelles ; une demande individuelle appartient à zéro ou un groupe de colocation.
  - Le groupe est lié à un seul Logement. Chaque demande qui le compose concerne ce même Logement et un étudiant distinct.
  - Un groupe peut conduire à zéro ou un DossierContractuel commun. Le dossier contractuel conserve les références de toutes les demandes individuelles qui ont contribué au projet de colocation.
  - Les données, contrôles, décisions, consentements et historiques individuels restent accessibles et traçables séparément ; le groupe conserve l'état et les confirmations utiles au projet commun.
  - La création d'un groupe ne réserve pas le logement. Les règles de disponibilité et de réservation de DEC-021, DEC-025 et DEC-029 continuent de s'appliquer.
- **Points non tranchés :**
  - Le traitement du groupe lorsqu'un étudiant est refusé, se retire ou ne confirme pas les conditions finales reste à définir.
  - La répartition du loyer, des charges, de la caution et des paiements, la portée des engagements individuels ou solidaires, ainsi que le départ ou le remplacement d'un colocataire restent à arbitrer et à valider juridiquement (OPEN-032).

## DEC-041 — Poursuite d'une colocation après le retrait ou le refus d'un membre

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-039 et DEC-040 permettent à plusieurs étudiants de candidater individuellement, puis d'être regroupés par ZEYNA dans un projet de colocation. Il fallait déterminer si le refus ou le retrait d'un membre bloque les autres.
- **Décision :**
  - Le refus d'une candidature par le bailleur ou le retrait volontaire d'un étudiant ne met pas automatiquement fin au projet de colocation des autres membres.
  - L'étudiant concerné est retiré de la composition active du groupe ; sa demande individuelle conserve son statut propre (notamment Refusée ou Retirée), ses motifs éventuels et l'intégralité de son historique.
  - Avant toute poursuite, ZEYNA présente la nouvelle composition au bailleur et à chacun des étudiants restants. La nouvelle composition n'est retenue que si le bailleur et tous les étudiants restants la confirment explicitement.
  - Si au moins deux étudiants restent et confirment la nouvelle composition, le groupe de colocation peut poursuivre son traitement. Les décisions individuelles favorables requises pour chacun des membres restants demeurent nécessaires.
  - Si un seul étudiant reste, le groupe de colocation est dissous comme projet collectif ; sa demande individuelle peut poursuivre le parcours de location individuelle uniquement après confirmation explicite de cet étudiant et du bailleur.
  - Si aucun étudiant ne reste, le groupe est clôturé sans dossier contractuel commun.
  - Aucun étudiant restant n'est engagé à poursuivre du seul fait du retrait ou du refus d'un autre membre. Le changement de composition ne crée pas de réservation automatique.
- **Conséquences :**
  - Le modèle conserve l'historique des participations au groupe, y compris les étudiants retirés ou refusés, sans les inclure dans la composition active.
  - Chaque changement de composition est daté et tracé ; les confirmations du bailleur et des membres restants sont conservées.
  - Le dossier contractuel commun ne porte que sur la composition finale confirmée et les locataires ayant accepté et obtenu l'accord du bailleur.
  - Lorsqu'il ne reste qu'un étudiant, la demande est traitée selon le parcours individuel et non comme une colocation.
- **Points non tranchés :** Le traitement d'un membre qui ne répond pas à la demande de reconfirmation, les délais de réponse, les effets d'un changement après signature, les remplacements en cours de bail et les engagements financiers individuels restent à préciser dans OPEN-032 ; toute clause de solidarité doit être validée juridiquement.


## DEC-042 — Délai de reconfirmation après modification d'un groupe de colocation

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-041 exige que le bailleur et chaque étudiant restant confirment explicitement toute nouvelle composition d'un groupe après le refus ou le retrait d'un membre. Le délai de réponse et le traitement immédiat d'une absence de réponse devaient être fixés.
- **Décision :**
  - Après chaque modification de la composition, ZEYNA transmet la nouvelle composition au bailleur et à chacun des étudiants restants, individuellement, en leur demandant une confirmation explicite.
  - Chaque destinataire dispose d'un délai maximal de **48 heures** à compter de l'horodatage d'envoi de sa notification pour répondre.
  - À l'expiration de ce délai sans réponse, ZEYNA relance le destinataire concerné. Le transfert du dossier vers le processus contractuel reste bloqué tant que toutes les confirmations explicites requises du bailleur et des étudiants restants n'ont pas été recueillies.
  - Le silence ne vaut ni accord ni refus. Il ne provoque pas le retrait automatique d'un participant, ne modifie pas le statut de sa demande individuelle et n'autorise pas ZEYNA à considérer la nouvelle composition comme acceptée.
  - Les règles de poursuite avec au moins deux étudiants, de retour au parcours individuel lorsqu'il n'en reste qu'un et de clôture lorsqu'il n'en reste aucun demeurent celles de DEC-041 ; aucune de ces issues ne peut être déduite d'une simple absence de réponse.
- **Conséquences :**
  - Pour chaque destinataire et chaque composition proposée, le système doit tracer l'horodatage de notification, l'échéance calculée à +48 heures, l'état et la date de la réponse explicite ainsi que les relances envoyées.
  - Le groupe et son transfert contractuel restent en attente tant que les confirmations exigées ne sont pas toutes enregistrées.
  - L'historique des compositions proposées, des destinataires, des réponses et des relances doit être conservé, sans écraser les propositions précédentes.
- **Évolution :** La seconde période de réponse de 48 heures après relance est fixée par DEC-043.
- **Points non tranchés :** Les conséquences d'une absence de réponse à l'issue de la seconde période, les règles de décision explicite sur la poursuite du groupe, les canaux de notification et les modalités techniques de calendrier restent à définir dans OPEN-032. Les règles financières, les changements après signature et les remplacements en cours de bail restent également ouverts.


## DEC-043 — Seconde période de réponse après relance d'une reconfirmation de colocation

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-042 fixe un premier délai de 48 heures pour confirmer une nouvelle composition de colocation, puis prévoit une relance et le blocage du transfert contractuel en l'absence de réponse. Une seconde échéance devait être définie avant toute décision sur la poursuite du groupe.
- **Décision :**
  - Lorsqu'un étudiant restant ou le bailleur n'a pas répondu dans le premier délai de 48 heures, ZEYNA lui adresse une relance conformément à DEC-042.
  - À compter de l'horodatage d'envoi de cette relance, le destinataire dispose d'une **seconde période de 48 heures** pour transmettre sa confirmation explicite.
  - Pendant cette seconde période, le transfert contractuel demeure bloqué jusqu'à réception de toutes les confirmations explicites requises.
  - Si la personne ne répond toujours pas à l'expiration de la seconde période, son silence ne vaut toujours ni accord ni refus. Il ne provoque aucun retrait automatique du groupe, aucune modification du statut de sa demande individuelle et aucune clôture automatique du groupe.
  - À cette échéance, aucune poursuite ni clôture automatique n'est autorisée sur le seul fondement du silence. Le transfert reste bloqué et la situation doit faire l'objet d'un arbitrage explicite sur la poursuite du groupe, selon une règle qui reste à définir dans OPEN-032.
- **Conséquences :**
  - Le suivi de chaque reconfirmation doit conserver l'envoi initial, l'échéance initiale à +48 heures, l'envoi et l'horodatage de la relance, la seconde échéance à +48 heures après la relance, ainsi que la réponse éventuelle.
  - L'état du groupe doit permettre d'identifier une confirmation en attente, une première relance envoyée et une seconde échéance expirée sans réponse.
  - Les décisions ultérieures sur la poursuite ou l'arrêt du groupe doivent être explicites, attribuées à un acteur habilité et historisées ; elles ne sont pas déduites d'un traitement automatique du délai.
- **Évolution :** La responsabilité de l'arbitrage par ZEYNA après consultation des parties est fixée par DEC-044 ; les trois issues opérationnelles possibles sont définies par DEC-045.
- **Points non tranchés :** Les critères détaillés de choix entre les issues, l'habilitation interne précise, les délais et la procédure détaillée de consultation/décision, les modalités de notification et les voies de contestation ou de réexamen restent à définir dans OPEN-032. Les engagements financiers, les changements après signature et les remplacements en cours de bail restent également ouverts.


## DEC-044 — Arbitrage de ZEYNA après absence de réponse à la seconde échéance

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-042 et DEC-043 prévoient deux périodes successives de 48 heures, séparées par une relance, puis le maintien du blocage du transfert si un destinataire ne répond toujours pas. Il fallait désigner l'acteur chargé de décider de la suite du projet de colocation après cette seconde échéance.
- **Décision :**
  - Lorsque la seconde période de 48 heures expire sans réponse explicite d'un étudiant concerné ou du bailleur, **ZEYNA est l'acteur responsable de l'arbitrage sur la suite opérationnelle du groupe de colocation**.
  - Avant de rendre sa décision, ZEYNA consulte le bailleur et les étudiants concernés, en utilisant les canaux de médiation prévus par DEC-002. Les tentatives de contact, les réponses reçues, les observations des parties et les éventuelles absences de réponse sont tracées.
  - À l'issue de cette consultation, ZEYNA rend une décision explicite, motivée, datée et enregistrée sur la suite à donner au dossier de colocation.
  - L'absence de réponse d'une partie reste un silence : elle ne vaut ni accord ni refus et ne peut pas être présentée comme une confirmation de sa volonté de participer.
  - L'arbitrage de ZEYNA ne vaut pas signature d'un contrat et ne dispense pas des confirmations explicites du bailleur et de chacun des étudiants qui composent la composition finale proposée. Le transfert contractuel reste bloqué tant que ces confirmations requises ne sont pas réunies.
  - La décision de ZEYNA ne modifie pas automatiquement le statut des demandes individuelles. Celles-ci conservent leur identité et leur historique propres, conformément aux décisions antérieures.
- **Conséquences :**
  - Le dossier doit permettre de tracer l'échéance de la seconde période, les consultations menées, les avis ou réponses recueillis, les éléments examinés, le responsable ZEYNA, la motivation, la date et la décision d'arbitrage.
  - La décision opérationnelle de ZEYNA et les confirmations des parties demeurent deux événements distincts.
  - Toute composition finale destinée à être transmise au processus contractuel doit être confirmée explicitement par le bailleur et tous les étudiants qui en font partie ; aucun transfert n'est autorisé sur le seul fondement de l'arbitrage.
- **Points non tranchés :** Les critères de décision, les suites possibles et l'habilitation interne sont précisés par DEC-045 et DEC-046. Les délais de consultation et de décision, les modalités de notification ainsi que les voies de contestation ou de réexamen restent à préciser dans OPEN-032.

## DEC-045 — Issues possibles de l'arbitrage ZEYNA après la seconde échéance

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-044 confie à ZEYNA l'arbitrage de la suite opérationnelle d'un groupe de colocation après consultation des parties, lorsque la seconde période de 48 heures expire sans réponse. Les issues possibles de cet arbitrage devaient être définies sans transformer le silence en consentement ou en refus.
- **Décision :** À l'issue de la consultation prévue par DEC-044, ZEYNA choisit et consigne une des trois issues suivantes :
  1. **Maintien temporaire en attente (MaintienEnAttente).** Le dossier de colocation reste provisoirement en attente lorsque la situation peut encore être clarifiée ou résolue. ZEYNA consigne le motif du maintien, le responsable du suivi et une date de réexamen. Ce maintien ne vaut ni accord ni refus et ne débloque pas le transfert contractuel.
  2. **Proposition d'une nouvelle composition (NouvelleCompositionProposée).** ZEYNA peut préparer une nouvelle composition candidate et la soumettre au bailleur ainsi qu'à chacun des étudiants qui y figurent, pour confirmation explicite. La proposition ne devient pas une composition active du seul fait de son émission ou de l'arbitrage. Elle ne retire automatiquement aucun participant du groupe existant ; le silence d'un destinataire ne vaut ni retrait ni refus. L'historique des compositions et des participations est conservé. Toute composition destinée au processus contractuel doit être confirmée explicitement par le bailleur et par chacun des étudiants qui la composent.
  3. **Clôture du projet de colocation (ClôtureGroupe).** ZEYNA peut clôturer le projet collectif lorsqu'aucune composition commune viable ne peut être retenue après consultation. Cette clôture concerne le projet de colocation : elle ne constitue pas, à elle seule, un refus, un retrait ou une clôture automatique des demandes individuelles. Lorsqu'un seul étudiant demeure dans le parcours, sa demande ne peut continuer comme demande individuelle que conformément à DEC-041, après confirmation explicite de cet étudiant et du bailleur.
- Dans les trois cas, ZEYNA enregistre une décision explicite, motivée, datée et attribuée à un responsable ; les consultations, réponses, observations et absences de réponse sont conservées et la décision est communiquée aux personnes concernées par l'intermédiaire de ZEYNA.
- Le silence d'un étudiant ou du bailleur ne vaut jamais accord, refus, retrait ou confirmation. L'arbitrage ne modifie pas automatiquement le statut des demandes individuelles et ne remplace aucune décision individuelle du bailleur.
- Le transfert vers le processus contractuel reste bloqué tant que la composition finale n'a pas reçu les confirmations explicites du bailleur et de chacun des étudiants qui la composent, et que les autres conditions de transfert applicables ne sont pas satisfaites.
- **Conséquences :**
  - Le dossier d'arbitrage doit enregistrer l'issue retenue, sa motivation, la date, le responsable ZEYNA, les consultations et leurs résultats.
  - En cas de maintien en attente, le motif, le responsable du suivi et la date de réexamen sont enregistrés ; l'arrivée de cette date ne déclenche pas à elle seule une clôture ou un transfert.
  - En cas de nouvelle composition proposée, la composition candidate, ses destinataires, les notifications et chaque confirmation explicite sont historisées, sans écraser les compositions précédentes ni retirer automatiquement un participant.
  - En cas de clôture, le motif et la date de clôture du projet collectif sont conservés séparément des statuts et historiques des demandes individuelles.
  - Le système distingue l'événement d'arbitrage de ZEYNA, les éventuels retraits/refus explicites des participants et les confirmations de la composition finale.
- **Évolution :** Cette décision définit les trois issues opérationnelles possibles de l'arbitrage confié à ZEYNA par DEC-044.
- **Points non tranchés :** Les critères de choix et l'habilitation fonctionnelle sont précisés par DEC-046. Les délais de consultation et de décision, les modalités de notification, les voies de contestation ou de réexamen, les règles financières, les changements de colocataires avant signature et les départs/remplacements en cours de bail restent à préciser dans OPEN-032.

## DEC-046 — Critères de choix et habilitation de l'arbitrage ZEYNA

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-045 définit les trois issues possibles de l'arbitrage ZEYNA après expiration de la seconde période de réponse. Il fallait fixer les critères opérationnels de choix et distinguer la préparation du dossier de la responsabilité de rendre l'arbitrage au nom de ZEYNA.
- **Décision — critères de choix :**
  1. **Maintien temporaire en attente :** cette issue est retenue lorsque le logement est toujours disponible, que la situation du groupe peut encore raisonnablement être clarifiée ou résolue et qu'une consultation ou vérification complémentaire peut utilement faire avancer le dossier. La décision indique le motif, le responsable du suivi et une date de réexamen. Le maintien n'autorise aucun transfert et ne peut pas être reconduit ou clôturé automatiquement à l'échéance de réexamen.
  2. **Proposition d'une nouvelle composition :** cette issue peut être retenue lorsqu'au moins deux étudiants ont explicitement exprimé leur volonté de poursuivre ensemble et qu'une composition commune réaliste peut être proposée au bailleur. Tout retrait ou refus servant à établir la nouvelle composition doit être explicite et enregistré. Un participant qui n'a pas répondu ne peut pas être considéré comme retiré ou refusé et ne peut pas être exclu sur le seul fondement de son silence. La composition candidate est soumise à la confirmation explicite du bailleur et de chacun des étudiants qui la composent ; elle ne devient effective qu'après ces confirmations.
  3. **Clôture du projet de colocation :** cette issue est retenue lorsqu'aucune composition commune viable ne peut être poursuivie, notamment en cas de refus explicite du bailleur, d'indisponibilité confirmée du logement ou de retraits/refus explicites laissant moins de deux étudiants souhaitant poursuivre ensemble. Si un seul étudiant reste, son éventuel parcours individuel demeure soumis à DEC-041 et nécessite la confirmation explicite de cet étudiant et du bailleur. La clôture du groupe ne modifie pas automatiquement les demandes individuelles.
- **Règle de prudence :** le silence d'un étudiant ou du bailleur ne constitue jamais, à lui seul, un critère suffisant de retrait, de refus ou de clôture. Lorsque la viabilité ne peut pas être établie à partir d'éléments explicites ou objectifs et que le dossier peut encore être clarifié, ZEYNA privilégie le maintien temporaire en attente prévu par DEC-045.
- **Décision — habilitation et séparation des responsabilités :**
  - Le **gestionnaire du dossier de colocation** recueille les faits et les éléments justificatifs, conduit et trace les consultations, consigne les réponses et prépare une recommandation motivée. Il ne valide pas seul l'arbitrage final au titre de cette fonction.
  - Le **responsable habilité des opérations locatives** examine le dossier et rend la décision finale d'arbitrage au nom de ZEYNA. Il en assume la motivation, la date et la validation.
  - Cette habilitation doit être attribuée explicitement dans la future matrice des rôles et permissions (RBAC). La plateforme doit conserver l'identité du responsable habilité ayant rendu l'arbitrage ainsi que les éléments de préparation et de validation.
- **Conséquences :**
  - L'issue retenue doit être justifiée par les critères ci-dessus et liée aux faits, réponses ou pièces examinés.
  - Le système distingue le gestionnaire ayant instruit le dossier du responsable habilité ayant validé l'arbitrage.
  - L'arbitrage reste distinct des confirmations de la composition finale, des décisions individuelles du bailleur et du transfert contractuel.
- **Évolution :** Cette décision complète DEC-044 et DEC-045 en fixant les critères de choix et l'habilitation fonctionnelle du décideur.
- **Points non tranchés :** Les délais détaillés de consultation et de décision, les canaux et modalités de notification, les voies de contestation ou de réexamen, les pièces et contrôles de chaque signataire, les engagements et la répartition financière, ainsi que les changements de colocataires avant ou après la signature restent à préciser dans OPEN-032. Toute clause de solidarité demeure soumise à validation juridique.

## DEC-047 — Délais et modalités de notification des décisions d'arbitrage ZEYNA

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-044 à DEC-046 définissent la responsabilité de l'arbitrage ZEYNA, ses trois issues, les critères de choix et l'habilitation du décideur. Les délais et modalités de communication de la décision aux personnes concernées devaient être fixés.
- **Décision — délai de notification :**
  - Après validation de l'arbitrage par le responsable habilité des opérations locatives, ZEYNA notifie la décision au bailleur et aux étudiants concernés dans un délai maximal de **24 heures ouvrables**.
  - Le délai court à compter de la validation de la décision, et non de la fin de la seconde période de réponse ni du début des consultations.
- **Décision — contenu selon l'issue :**
  - **Maintien temporaire en attente (MaintienEnAttente) :** la notification précise le motif du maintien, le responsable chargé du suivi et la prochaine date de réexamen. Cette date est fixée au plus tard à **cinq jours ouvrables** après la décision. Le réexamen ne provoque aucune clôture, reconduction ou poursuite automatique ; le transfert contractuel reste bloqué.
  - **Nouvelle composition proposée (NouvelleCompositionProposée) :** ZEYNA transmet la composition candidate au bailleur et à chacun des étudiants concernés dans le délai maximal de 24 heures ouvrables. Chaque destinataire reçoit sa notification individuelle et dispose des délais prévus par DEC-042 et DEC-043 : une première période de 48 heures à compter de l'horodatage de sa notification, une relance après cette période sans réponse, puis une seconde période de 48 heures à compter de l'envoi de la relance. La proposition ne devient pas effective par sa seule notification.
  - **Clôture du projet collectif (ClôtureGroupe) :** ZEYNA informe les étudiants et le bailleur concernés dans le délai maximal de 24 heures ouvrables, en indiquant le motif et la portée de la clôture. La notification précise que la clôture concerne le projet collectif et ne constitue pas, à elle seule, un refus ou une clôture des demandes individuelles.
- **Décision — canaux de notification :**
  - La notification dans l'espace personnel de la plateforme ZEYNA (notification dans l'application) constitue le canal principal.
  - Un e-mail est adressé à l'adresse enregistrée du destinataire.
  - Un SMS peut être utilisé en complément ou comme canal de secours lorsque cela est nécessaire.
  - Ces canaux sont utilisés par ZEYNA pour notifier les parties et ne créent aucun canal d'échange direct entre étudiant et bailleur, conformément à DEC-002.
- **Décision — traçabilité et échec de transmission :**
  - Pour chaque destinataire et chaque canal utilisé, ZEYNA conserve au minimum le destinataire, le contenu communiqué, le canal, l'horodatage d'envoi et le résultat de transmission.
  - Une confirmation de lecture est conservée lorsqu'elle est disponible auprès du canal utilisé ; son absence ne vaut ni accord ni refus.
  - Tout échec de transmission est signalé au gestionnaire du dossier afin qu'il engage une nouvelle notification par un canal disponible.
- **Garde-fous :**
  - Le silence d'un destinataire ne constitue jamais un consentement, un refus ou un retrait.
  - Une notification, sa remise ou sa lecture ne remplace jamais la confirmation explicite exigée du bailleur et de chaque étudiant composant la composition finale.
  - Le transfert contractuel demeure bloqué tant que toutes les confirmations explicites requises ne sont pas enregistrées.
  - L'arbitrage et ses notifications ne modifient pas automatiquement les statuts ni les historiques des demandes individuelles.
- **Conséquences :**
  - La plateforme doit gérer les notifications par destinataire et canal, enregistrer les résultats de transmission et permettre au gestionnaire de repérer les échecs.
  - Les notifications des trois issues doivent présenter une information adaptée à leur portée et à leurs conséquences.
  - Le modèle métier doit distinguer l'événement d'arbitrage des notifications individuelles qui en découlent.
- **Évolution :** Cette décision complète DEC-044 à DEC-046 en fixant le délai de notification après validation, les canaux, les contenus attendus selon l'issue et la traçabilité des envois.
- **Évolution :** Les voies internes de contestation et de réexamen, encore ouvertes à la date de cette décision, sont désormais définies par DEC-048.
- **Points non tranchés :** Le calendrier exact des heures et jours ouvrables, les délais de consultation et d'instruction avant validation de l'arbitrage, les règles de relance et l'effet d'un échec technique sur le décompte des périodes de réponse, les voies de recours externes, les pièces et contrôles de chaque signataire, les engagements et la répartition financière ainsi que les changements de colocataires avant ou après la signature restent à préciser dans OPEN-032. Toute clause de solidarité demeure soumise à validation juridique.

## DEC-048 — Voies de contestation et de réexamen d'un arbitrage ZEYNA

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-044 à DEC-047 définissent l'arbitrage de colocation, ses issues, les critères de décision et la notification aux parties. Une voie interne de contestation et de réexamen doit permettre de corriger une erreur ou de tenir compte d'éléments pertinents omis ou nouveaux, sans confondre ce mécanisme avec les demandes individuelles ni bloquer indéfiniment le parcours.
- **Décision — personnes habilitées à demander un réexamen :**
  - Le bailleur concerné, chacun des étudiants concernés et tout participant directement affecté par la composition proposée ou la clôture du groupe peuvent demander le réexamen de l'arbitrage.
  - La demande est adressée à ZEYNA, conformément au principe d'intermédiation de DEC-002 ; elle identifie la décision contestée et expose les motifs. Un désaccord simple peut être présenté, à condition d'être expliqué.
- **Décision — délai et instruction :**
  - La demande doit être déposée dans les **trois jours ouvrables** suivant la notification individuelle de l'arbitrage au contestataire.
  - ZEYNA accuse réception dans un délai maximal d'**un jour ouvrable** à compter de la réception de la demande.
  - Le dossier de réexamen est instruit à partir de la décision initiale, des éléments déjà recueillis, des motifs de contestation et des pièces ou informations complémentaires recevables.
  - Le réexamen aboutit à une décision motivée dans un délai maximal de **trois jours ouvrables** à compter de la réception de la contestation.
- **Décision — motifs pouvant être examinés :** erreur factuelle ayant influencé l'arbitrage ; absence de prise en compte d'une réponse ou pièce pertinente ; irrégularité de consultation ou de procédure ; mauvaise application des critères de DEC-045 et DEC-046 ; élément nouveau susceptible de modifier l'issue. Cette liste n'exclut pas la présentation d'un désaccord motivé.
- **Décision — autorité de réexamen :**
  - Le gestionnaire du dossier recueille la demande, les éléments complémentaires et les observations nécessaires, puis assure la traçabilité de l'instruction.
  - Le réexamen est réalisé par un responsable ZEYNA habilité. Lorsque cela est possible, ce responsable est distinct de l'auteur de la décision initiale afin de favoriser un nouvel examen indépendant.
  - Le responsable habilité confirme, modifie ou annule l'arbitrage initial par une décision motivée et datée.
- **Décision — effets pendant le réexamen :**
  - L'exécution de l'issue contestée est suspendue pendant le réexamen dans la mesure nécessaire pour préserver l'utilité de celui-ci.
  - Aucun transfert contractuel ne peut intervenir tant que le réexamen susceptible d'affecter ce transfert n'est pas terminé, ni avant réception des confirmations explicites requises par les décisions précédentes.
  - La contestation ne modifie pas automatiquement le statut des demandes individuelles et ne les suspend ni ne les clôt à elle seule.
  - Une contestation, son absence ou le silence d'une partie ne vaut ni consentement, ni refus, ni retrait, ni confirmation de composition.
- **Décision — issues du réexamen :**
  - **DecisionConfirmée :** l'arbitrage initial est maintenu.
  - **DecisionModifiée :** une nouvelle issue est formellement décidée et remplace l'issue initiale pour la suite du traitement.
  - **DecisionAnnulée :** l'arbitrage initial est annulé et le dossier revient à l'étape opérationnelle appropriée, sans refus ni clôture automatique des demandes individuelles.
- **Décision — notification et traçabilité :** la décision de réexamen est notifiée aux personnes concernées selon les canaux, délais de notification et exigences de traçabilité de DEC-047. L'historique conserve le contestataire, la date de réception, les motifs, les pièces et observations, l'accusé de réception, le responsable du réexamen, la décision motivée, son résultat et les notifications envoyées.
- **Garanties :** le réexamen interne ne supprime ni ne limite les voies de recours éventuellement ouvertes par la législation applicable.
- **Conséquences :**
  - Le système doit gérer le délai de dépôt, l'accusé de réception, le délai d'instruction, l'identité et l'habilitation du responsable de réexamen et le résultat rendu.
  - La décision initiale est conservée dans l'historique même lorsqu'elle est modifiée ou annulée ; la décision de réexamen constitue un nouvel événement traçable.
  - Le blocage du transfert est appliqué lorsqu'un réexamen en cours est susceptible d'en modifier les conditions ou l'issue.
- **Points non tranchés :** Le calendrier technique de référence des heures et jours ouvrables, les délais de consultation et d'instruction précédant l'arbitrage initial, les conséquences détaillées des échecs techniques de notification, ainsi que les voies de recours externes et leur articulation juridique restent à préciser ou à valider dans OPEN-032.
## DEC-049 — Périmètre fonctionnel du MVP V1.0

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La maquette Figma couvre plusieurs domaines, depuis la découverte des logements jusqu'à la gestion locative et financière. Une première version doit rester suffisamment limitée pour être réalisée, testée et mise en service sans embarquer prématurément tous les processus à long terme.
- **Décision :** La V1.0 couvre le catalogue public et la consultation des annonces publiées, la demande et l'organisation des visites par ZEYNA, le suivi étudiant minimal avec rattachement sécurisé d'une demande, la demande et l'activation des bailleurs, le dépôt et la gestion des annonces, leur vérification et publication par ZEYNA, ainsi que les notifications transactionnelles et l'administration opérationnelle minimales. Le MVP s'arrête au parcours de découverte et d'organisation de visite ; il ne réalise pas encore une location.
- **Décision complémentaire :** Les demandes de location, réservations, justificatifs de locataires, colocation, contrats, gestion locative, paiements et reversements, cautions opérationnelles, réclamations/incidents et fonctions financières avancées sont reportés à des versions ultérieures. Les règles métier déjà décidées pour ces domaines sont conservées et ne sont pas annulées par leur report.
- **Principes maintenus :** Les échanges étudiant–bailleur passent par ZEYNA ; les bailleurs et annonces sont validés selon les contrôles prévus ; les loyers suivent la règle conditionnelle de DEC-003 et les cautions passent toujours par ZEYNA lorsque le domaine financier sera activé.
- **Référence normative :** Le document PER-MVP-001 (docs/01-cadrage/perimetre-mvp-v1.md) définit les fonctionnalités incluses, les exclusions, les parcours de sortie, les exigences transversales et les points à préciser. Il prévaut pour déterminer si une fonctionnalité appartient à la V1.0.
- **Conséquences :**
  - Les prochaines spécifications, le modèle V1.0, les contrats OpenAPI et les tâches d'implémentation doivent être dérivés de PER-MVP-001.
  - Les documents MOD-MET-001, MCD-001 et MLD-001 existants représentent une vision métier plus large ; ils ne constituent pas une instruction d'implémenter l'ensemble de leurs concepts dans la V1.0.
  - Un sous-ensemble de données V1.0 doit être identifié et validé avant la conception physique et l'exposition des API.
  - Tout élargissement du MVP exige une décision explicite et la mise à jour de PER-MVP-001.
- **Points restant à préciser :** Les champs exacts des formulaires, les délais opérationnels de traitement des visites, les règles détaillées d'annulation et d'indisponibilité, les notifications et leur conservation, ainsi que les prérequis juridiques et de protection des données applicables à la mise en production restent à formaliser avant le développement ou l'activation des fonctions concernées.


## DEC-050 — Effets de la suspension d'un compte bailleur sur l'accès et les annonces

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le parcours Figma prévoit la suspension d'un compte bailleur, mais ne définit pas les effets de cette suspension sur l'accès à l'espace bailleur et sur les annonces déjà publiées. Le point est suivi dans OPEN-004.
- **Décision :**
  - Lorsqu'un compte bailleur est suspendu, le bailleur perd l'accès à son espace et ne peut plus effectuer de nouvelles opérations depuis ce compte tant que la suspension est active.
  - La suspension du compte n'entraîne **pas le retrait automatique de toutes les annonces** associées à ce bailleur.
  - ZEYNA examine les annonces concernées individuellement, selon les critères de DEC-016.
  - Toute annonce devenue inexacte, indisponible ou présentant un risque sérieux relatif à la sécurité, à une fraude ou au droit de proposer le logement est retirée immédiatement du catalogue.
  - Une annonce ne présentant pas ces motifs de retrait n'est pas retirée du seul fait de la suspension du compte ; son maintien dans le catalogue reste soumis aux contrôles et à la décision de ZEYNA conformément à DEC-016.
- **Conséquences :**
  - Le système doit empêcher l'authentification opérationnelle ou l'accès à l'espace bailleur tant que le compte est suspendu et bloquer les nouvelles opérations du bailleur.
  - La suspension du compte et l'évaluation de chaque annonce sont deux opérations distinctes et historisées.
  - Le back-office doit permettre à ZEYNA d'identifier les annonces associées au bailleur suspendu et de consigner, pour chacune, le résultat de son examen ainsi que toute décision de maintien ou de retrait.
  - Aucun retrait collectif ou automatique de toutes les annonces ne doit être déclenché uniquement par le changement d'état du compte.
- **Points restant à préciser dans OPEN-004 :** Les motifs normalisés de suspension, les rôles ZEYNA habilités à décider et à lever une suspension, les notifications et informations communiquées au bailleur, les modalités et conditions de réactivation, ainsi que le parcours d'une demande bailleur refusée restent à définir.

## DEC-051 — Nouvelle demande de validation après refus d'une candidature bailleur

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** OPEN-004 ne précisait pas si un candidat dont la demande de devenir bailleur avait été refusée pouvait présenter une nouvelle demande lorsque sa situation évoluait ou lorsqu'il disposait d'informations complémentaires.
- **Décision :**
  - Un candidat dont la demande a été refusée peut déposer une nouvelle demande lorsqu'il apporte des informations complémentaires ou que sa situation a évolué.
  - Chaque nouvelle demande constitue un dossier distinct et reçoit un nouvel identifiant. La demande initiale refusée n'est ni réouverte ni réutilisée.
  - La demande initiale, sa décision de refus et son historique sont conservés.
  - La nouvelle demande fait l'objet d'un examen indépendant par ZEYNA. Son dépôt ne vaut ni acceptation automatique ni activation automatique d'un compte bailleur.
  - Cette possibilité de nouvelle demande ne constitue pas une procédure de recours ou de réexamen de la décision initiale.
- **Conséquences :**
  - Le système doit permettre de conserver plusieurs demandes successives d'un même candidat, chacune avec son propre identifiant et son historique.
  - Le statut et le motif de refus de la demande initiale restent inchangés lorsqu'une nouvelle demande est déposée.
  - Le traitement de la nouvelle demande suit le processus normal d'examen par ZEYNA et les contrôles applicables avant activation et publication.
- **Points restant à préciser dans OPEN-004 :** Les modalités d'un éventuel réexamen de la décision initiale, les rôles habilités, les motifs normalisés, les notifications et les conditions de réactivation d'un compte suspendu restent à définir. Aucun délai minimal ni nombre maximal de nouvelles demandes n'est fixé par cette décision.

## DEC-052 — Réexamen interne d'une décision de refus d'une candidature bailleur

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-051 autorise le dépôt d'une nouvelle demande après un refus lorsque la situation du candidat a évolué ou que des informations complémentaires sont apportées. Il fallait distinguer cette nouvelle candidature d'une demande de réexamen de la décision initiale.
- **Décision :**
  - Le candidat peut demander **une seule fois le réexamen motivé d'une décision de refus donnée** concernant sa demande de devenir bailleur.
  - Le réexamen constitue une démarche distincte d'une nouvelle demande prévue par DEC-051 ; il porte sur la décision initiale et ne crée pas une nouvelle candidature.
  - Le réexamen est confié à un autre membre de l'équipe ZEYNA habilité à examiner ce type de décision, lorsque cela est possible.
  - La demande de réexamen ne vaut ni acceptation de la candidature ni activation d'un compte bailleur. La décision initiale reste historisée.
- **Conséquences :**
  - Le système doit distinguer et historiser la demande initiale, la décision de refus et l'éventuelle demande unique de réexamen, avec leurs liens et leurs auteurs.
  - Le réexamen doit être identifiable comme une opération séparée de la création d'une nouvelle candidature.
  - L'identité du membre chargé du réexamen et le lien avec la décision initiale doivent être traçables.
- **Points restant à préciser dans OPEN-004 :** Le délai et le canal de dépôt, le contenu minimal de la motivation, les pièces éventuellement recevables, les issues possibles et leurs effets sur la demande initiale, les modalités de notification, ainsi que la conduite à tenir lorsqu'aucun autre membre habilité n'est disponible restent à définir. Aucun délai de réponse n'est fixé par cette décision.

## DEC-053 — Refus d'une demande de visite par le bailleur et communication médiatisée par ZEYNA

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** VIS-OPEN-03 devait préciser si le bailleur peut refuser une demande de visite sans proposer de créneau, comment le motif est enregistré et quelle information est transmise à l'étudiant, tout en respectant l'intermédiation obligatoire de DEC-002.
- **Décision :**
  - Le bailleur peut refuser une demande de visite sans proposer de créneau. Il transmet son refus à ZEYNA uniquement ; aucun refus ni message relatif à la demande n'est communiqué directement à l'étudiant par le bailleur.
  - Le bailleur doit fournir un motif avec sa réponse. Ce motif est enregistré dans le dossier interne de la demande.
  - ZEYNA examine la réponse et décide de l'information utile à communiquer à l'étudiant. ZEYNA peut reformuler le motif ; elle ne transmet pas automatiquement le motif interne mot pour mot.
  - L'étudiant ne reçoit ni notes internes, ni données personnelles ou confidentielles, ni appréciations discriminatoires.
  - Le refus n'est enregistré comme issue de clôture de la demande qu'après décision de ZEYNA. Le code de statut proposé `DECLINED` représente cette issue, mais son intégration définitive à l'énumération des statuts reste soumise à la stabilisation de la SPEC-VIS-001.
  - Le refus d'une demande de visite est distinct de l'indisponibilité du logement : `PROPERTY_UNAVAILABLE` concerne le logement lui-même, tandis que `DECLINED` concerne la demande considérée et n'implique pas à lui seul que le logement soit indisponible.
- **Conséquences :**
  - Le dossier doit conserver l'auteur et la date de la réponse, le motif interne fourni par le bailleur, l'information retenue pour l'étudiant, la décision de ZEYNA et la trace de la notification.
  - Les écrans et notifications du bailleur doivent adresser sa réponse à ZEYNA ; les écrans et notifications de l'étudiant doivent présenter uniquement l'information validée par ZEYNA.
  - Le back-office doit permettre à ZEYNA d'examiner le motif, de décider de la clôture et de consigner le motif communicable ainsi que l'envoi de l'information.
- **Points restant à préciser dans VIS-OPEN-03 :** La liste normalisée des motifs, les éventuels motifs prédéfinis et commentaires requis, les formulations types destinées à l'étudiant et les règles détaillées d'habilitation de clôture restent à spécifier. Aucun délai de réponse ou de notification n'est fixé par cette décision.

