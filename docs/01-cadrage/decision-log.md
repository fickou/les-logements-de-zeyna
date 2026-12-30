# Journal des décisions — Les Logements de ZEYNA

Ce journal conserve les décisions applicables au MVP V1.0 ainsi que les décisions historiques dont le périmètre a ensuite évolué. Les identifiants ne sont pas renumérotés. Toute nouvelle décision doit être datée, traçable et reliée aux livrables concernés. DEC-054 étend le périmètre initial de DEC-049 ; DEC-055 précise l'unicité du compte par personne.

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
- **Évolution :** le cumul avec un rôle interne est interdit. DEC-057 précise que le rôle ADMINISTRATEUR peut être attribué à plusieurs membres, chacun disposant de son compte distinct ; DEC-058 autorise le passage du profil étudiant au profil bailleur sur le même compte après acceptation, sans activation simultanée des deux profils.

## DEC-002 — ZEYNA comme intermédiaire obligatoire entre étudiant et bailleur

- **Date :** 20 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le parcours initial issu de la maquette pouvait laisser penser que l'étudiant et le bailleur échangeaient directement au sujet d'une demande de visite ou d'une location.
- **Décision :** Tous les échanges relationnels et opérationnels entre un étudiant et un bailleur doivent obligatoirement passer par ZEYNA. Le flux autorisé est `Étudiant → ZEYNA → Bailleur`, puis `Bailleur → ZEYNA → Étudiant`. Aucun échange direct étudiant–bailleur ou bailleur–étudiant n'est autorisé dans le cadre du service.
- **Conséquences :**
  - Une demande de l'étudiant est adressée à ZEYNA ; ZEYNA la transmet au bailleur.
  - La réponse ou proposition du bailleur est adressée à ZEYNA ; ZEYNA la transmet à l'étudiant.
  - Dans le périmètre V1.0, les demandes, réponses, propositions de créneaux, confirmations et annulations suivent ce circuit.
  - Les coordonnées personnelles de l'étudiant et du bailleur ne doivent pas être échangées directement par défaut. Les modalités précises de visibilité des coordonnées restent à spécifier.
  - Les échanges et leurs relais doivent être traçables afin que ZEYNA puisse suivre les dossiers et justifier les décisions.
  - Les écrans de l'espace étudiant et de l'espace bailleur doivent présenter ZEYNA comme interlocuteur et ne pas créer de canal de communication directe entre les deux parties.
- **Points non tranchés :** La médiation sera-t-elle effectuée manuellement par l'équipe ZEYNA, automatiquement par la plateforme, ou selon un fonctionnement mixte ? Les canaux de transmission (messagerie interne, téléphone, WhatsApp, e-mail ou combinaison) et les règles de divulgation des coordonnées doivent encore être définis. Les opérations financières sont désormais incluses dans le MVP par DEC-054 ; les échanges associés entre étudiant et bailleur restent soumis à cette règle de médiation.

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

> Dispositions CAPTCHA remplacées par DEC-077.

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

> Dispositions CAPTCHA remplacées par DEC-077.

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

> Dispositions CAPTCHA remplacées par DEC-077.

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
  - Au-delà de **25 %** et jusqu'à **40 % au-dessus de la médiane**, une alerte est présentée à l'administrateur ZEYNA et une justification peut être demandée au bailleur.
  - Au-delà de **40 % au-dessus de la médiane**, une vérification renforcée et une validation humaine sont requises.
  - Ces seuils sont des seuils internes d'aide à la modération ; ils ne constituent pas des plafonds légaux.
  - Un écart ne provoque jamais à lui seul un refus automatique. L'administrateur ZEYNA examine les caractéristiques particulières du logement et les justificatifs ou explications fournis (surface, emplacement, équipements, état, prestations, etc.).
- **Décision — séparation de la marge ZEYNA :**
  - Le contrôle du marché porte sur le **loyer demandé par le bailleur avant ajout de la marge ZEYNA**.
  - La marge éventuelle et le prix final affiché à l'étudiant sont contrôlés dans le processus de publication ; aucun encaissement ni reversement n'est réalisé dans le MVP.
- **Décision — contrôle distinct de la caution :**
  - La caution n'est pas calculée à partir de la médiane des loyers comparables. Elle fait l'objet d'un contrôle distinct, tenant compte du montant du loyer et du régime juridique applicable au bail concerné.
  - Le décret sénégalais n° 2023-382 du 24 février 2023 prévoit, pour les baux d'habitation dont le loyer mensuel est inférieur ou égal à **500 000 FCFA**, que la caution ne peut dépasser l'équivalent de **deux mois de loyer** ; seul l'équivalent d'un mois est payable à l'entrée en jouissance et le reliquat est étalé sur les douze mois suivants, à raison d'un douzième par mois.
  - Pour les autres situations, notamment les loyers supérieurs à 500 000 FCFA, ZEYNA ne doit pas supposer que le régime est identique ou que la caution est libre. Le décret n° 77-527 du 23 juin 1977, notamment son article 7 relatif au cautionnement et aux loyers versés d'avance à titre de garantie, et ses modifications doivent être examinés conjointement avec le décret n° 2023-382.
  - Les règles applicables à chaque catégorie de bail et leur articulation doivent faire l'objet d'une validation juridique avant toute automatisation ou activation des flux de caution.
- **Décision — traçabilité du contrôle :**
  - Pour chaque contrôle de loyer, ZEYNA conserve le loyer demandé avant marge, la médiane de référence si elle est calculable, le nombre et la date des références, les critères de comparabilité, l'écart calculé, les justifications éventuelles ainsi que l'auteur, la date et le résultat de la décision humaine.
  - Pour la caution, ZEYNA conserve le montant demandé, le loyer de référence, le régime de contrôle appliqué, les éventuelles alertes et la décision de l'administrateur ZEYNA.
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
  - SPEC-ANN-001 décrit le contrôle d'unicité au moment de la publication. Le modèle de données V1.0 devra garantir cette règle sans reprendre un modèle global hors périmètre.
  - Le modèle de données V1.0 devra préserver l'historique des annonces successives et garantir la contrainte d'unicité de publication par logement.
- **Limites :**
  - La décision ne définit pas encore la totalité des états finaux d'une annonce ni la règle de réactivation d'une ancienne annonce ; ces comportements restent soumis aux états et transitions de SPEC-ANN-001 et aux arbitrages restants.
  - La notion de logement s'applique à l'unité identifiée dans l'annonce. La V1.0 retient la distinction Bâtiment–Logement et le regroupement immobilier facultatif définis par DEC-037 et DEC-038.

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
  - La spécification de publication distingue les informations communes au bâtiment de celles propres au logement proposé.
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
  - Le parcours de publication permet de renseigner l'ensemble immobilier uniquement lorsqu'il existe.
  - L'identification de l'ensemble est facultative dans le parcours de publication ; elle n'est renseignée que lorsque le bâtiment appartient effectivement à un regroupement de plusieurs bâtiments.
  - Les informations physiques et de localisation propres à chaque bâtiment restent portées par le Bâtiment ; les caractéristiques et conditions de location restent portées par le Logement.
  - La règle d'unicité de publication de DEC-036 reste appliquée par Logement. L'ajout d'un ensemble immobilier ne change ni l'identifiant de l'annonce ni l'unité faisant l'objet de l'offre.
- **Points non tranchés :** Les attributs détaillés d'un ensemble immobilier (adresse commune éventuelle, nom, accès et informations partagées), son affichage et ses fonctions de recherche seront précisés ultérieurement. Cette décision ne fixe pas encore leur représentation technique dans le MCD.

## DEC-049 — Périmètre fonctionnel du MVP V1.0

- **Date :** 21 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La maquette Figma couvre plusieurs domaines, depuis la découverte des logements jusqu'à la gestion locative et financière. Une première version doit rester suffisamment limitée pour être réalisée, testée et mise en service sans embarquer prématurément tous les processus à long terme.
- **Décision :** La V1.0 couvre le catalogue public et la consultation des annonces publiées, la demande et l'organisation des visites par ZEYNA, le suivi étudiant minimal avec rattachement sécurisé d'une demande, la demande et l'activation des bailleurs, le dépôt et la gestion des annonces, leur vérification et publication par ZEYNA, ainsi que les notifications transactionnelles et l'administration opérationnelle minimales. Le MVP s'arrête au parcours de découverte et d'organisation de visite ; il ne réalise pas encore une location.
- **Décision complémentaire :** Les demandes de location, réservations, justificatifs de locataires, colocation, contrats, gestion locative, paiements et reversements, cautions opérationnelles, réclamations/incidents et fonctions financières avancées sont reportés à des versions ultérieures. Ces domaines ne sont pas décrits ni implémentés dans le dépôt MVP.
- **Principes maintenus :** Les échanges étudiant–bailleur passent par ZEYNA ; les bailleurs et annonces sont vérifiés avant publication ; le parcours V1.0 se termine à la confirmation d'une visite.
- **Référence normative :** Le document PER-MVP-001 (docs/01-cadrage/perimetre-mvp-v1.md) définit les fonctionnalités incluses, les exclusions, les parcours de sortie, les exigences transversales et les points à préciser. Il prévaut pour déterminer si une fonctionnalité appartient à la V1.0.
- **Conséquences :**
  - Les prochaines spécifications, le modèle V1.0, les contrats OpenAPI et les tâches d'implémentation doivent être dérivés de PER-MVP-001.
  - La V1.0 possède une modélisation dédiée à construire à partir des cas d'utilisation et des processus inclus. Aucun modèle global de location ou de contrat n'est maintenu dans ce dépôt MVP.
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


## DEC-054 — Prise en compte exhaustive des écrans Figma dans le MVP V1.0

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le premier périmètre V1.0 (DEC-049) avait limité le produit au catalogue, aux annonces et aux visites. La revue exhaustive des pages Desktop, Tablette et Mobile de Figma a confirmé que la maquette comporte également les parcours de demande de location, gestion locative, contrat, paiements, cautions, réclamations/incidents et avis post-visite.
- **Décision :**
  - Tous les écrans fonctionnels présents dans les pages Desktop, Tablette et Mobile du fichier Figma « Les Logements de ZEYNA », y compris leurs états de chargement, vide, erreur, confirmation, refus et variantes, sont pris en compte dans le MVP V1.0.
  - Les domaines ADM-09 à ADM-14 (locations, réclamations/incidents, gestion de fin de location et restitution de caution, paiements et caution) sont inclus dans le MVP, tout comme les écrans LOC-02 de visite effectuée et d'avis post-visite.
  - Les parcours incomplets ou les écrans sans prototype relié restent dans le périmètre. Leur enchaînement, leurs règles et leurs contrats doivent être spécifiés avant implémentation ; une absence de lien dans Figma ne vaut pas exclusion.
  - Les fonctionnalités nécessaires pour rendre un écran opérationnel, même si leur formulaire ou leur écran d'entrée manque dans Figma, doivent être identifiées comme lacunes de conception et arbitrées. Elles ne doivent pas être inventées silencieusement.
  - Les déclinaisons responsive existantes sont obligatoires. Lorsqu'un domaine est dessiné uniquement sur Desktop, les comportements Tablette et Mobile doivent être spécifiés à partir des composants et règles responsive du Design System, sans prétendre qu'un écran y existe déjà.
  - Les règles financières et de médiation présentées dans la documentation Figma sont à formaliser dans les processus dédiés, sous réserve des validations juridiques et réglementaires nécessaires avant production.
- **Portée par rapport à DEC-049 :** DEC-054 élargit et remplace la décision de périmètre restrictive de DEC-049. DEC-049 est conservée dans le journal comme historique du cadrage initial, mais ses exclusions relatives à la location, aux contrats, aux paiements, aux cautions, aux réclamations et au post-visite ne sont plus applicables.
- **Conséquences :**
  - PER-MVP-001, l'analyse fonctionnelle, la matrice des cas d'utilisation, le registre des points à arbitrer, les spécifications métier et le MCD doivent être réalignés sur l'inventaire Figma complet.
  - Le MCD initial centré sur les annonces et les visites n'est plus suffisant et ne peut pas servir à produire le MLD.
  - Le développement est subordonné à la spécification des flux manquants, notamment la création d'une demande de location, la génération et la signature du contrat, le cycle de location, les échéances, les mouvements financiers, la restitution de caution et le traitement complet des réclamations.
- **Référence d'inventaire :** [FIGMA-INV-001 — Inventaire exhaustif des écrans Figma](./inventaire-ecrans-figma-v1.md).
- **Précisions à arbitrer :** Les éléments absents de Figma (parcours d'entrée d'une demande de location, signature du contrat, tableaux financiers transverses, gestion avancée des utilisateurs/permissions, réglages et pages légales) ne sont pas assimilés à des écrans existants. Leur nécessité exacte pour exécuter les écrans présents est à documenter dans OPEN-MVP-001.


## DEC-055 — Un seul compte ZEYNA au maximum par personne

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La revue du domaine Identité et accès devait préciser si une même personne pouvait créer plusieurs comptes, notamment pour contourner l'exclusivité des profils étudiant et bailleur définie par DEC-001.
- **Décision :**
  - Une PERSONNE peut ne posséder aucun compte ou posséder un seul compte ZEYNA au maximum.
  - Chaque COMPTE est rattaché à une et une seule PERSONNE.
  - Une personne ne peut pas créer un second compte pour disposer d'un autre profil opérationnel. Le profil étudiant et le profil bailleur restent mutuellement exclusifs sur ce compte conformément à DEC-001.
  - Un changement d'adresse e-mail ou de numéro de téléphone ne justifie pas la création d'un deuxième compte pour la même personne ; les modalités de mise à jour et de vérification des coordonnées restent à spécifier.
- **Conséquences :**
  - La cardinalité PERSONNE — COMPTE est fixée à « personne 0..1 compte ; compte 1 personne ».
  - Le MLD devra garantir l'unicité de la référence PERSONNE portée par COMPTE.
  - MCD-OPEN-01 reste ouvert uniquement pour définir les critères fiables de rapprochement de deux fiches PERSONNE et le traitement des coordonnées partagées ou modifiées. Il ne remet pas en cause la règle d'un seul compte par personne.
- **Livrables concernés :** MCD-MVP-002, diagramme PlantUML du MCD et futur MLD.
- **Évolution :** DEC-058 autorise une demande de passage étudiant vers bailleur en réutilisant le même compte ; aucun deuxième compte n'est créé.


## DEC-056 — Rôle interne unique Administrateur ZEYNA et absence de cumul

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La revue du domaine Identité et accès devait préciser les rôles internes nécessaires au MVP ainsi que leur compatibilité avec les profils étudiant et bailleur.
- **Décision :**
  - Le seul rôle interne du MVP V1.0 est **ADMINISTRATEUR**, porté par ZEYNA.
  - Le compte Administrateur ZEYNA est dédié à l'administration de la plateforme ; aucun rôle interne distinct d'opérateur, modérateur, gestionnaire ou responsable financier n'est créé dans la V1.0.
  - Le compte Administrateur ZEYNA ne peut pas cumuler ce rôle avec un profil opérationnel étudiant ou bailleur.
  - Un compte étudiant ou bailleur ne peut pas recevoir le rôle Administrateur.
  - Le principe d'un seul compte au maximum par personne reste applicable conformément à DEC-055. Il est interdit de créer plusieurs comptes pour contourner l'exclusivité des profils ou le rôle interne.
- **Conséquences :**
  - Le catalogue des rôles internes est limité à la valeur ADMINISTRATEUR.
  - Le MCD limite à une seule l'affectation du rôle Administrateur ZEYNA et impose son exclusivité avec PROFIL_COMPTE.
  - L'accès aux écrans internes ADM-00 à ADM-14 est réservé au compte Administrateur ZEYNA.
  - Les décisions, modifications et opérations sensibles restent historisées. Les obligations de double validation ou autres contrôles imposés par le cadre légal/comptable restent à vérifier dans OPEN-045 ; elles ne justifient pas la création de rôles internes supplémentaires dans le modèle métier.
- **Livrables concernés :** MCD-MVP-002, diagramme PlantUML, matrice des cas d'utilisation, points à arbitrer et spécifications d'accès au back-office.
- **Évolution :** DEC-057 remplace la limite à un seul compte/une seule affectation Administrateur pour toute l'équipe. Le rôle ADMINISTRATEUR reste l'unique type de rôle interne et demeure incompatible avec un profil opérationnel actif.


## DEC-057 — Affectation du rôle ADMINISTRATEUR à plusieurs membres ZEYNA

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le réexamen d'une décision de refus de candidature bailleur doit pouvoir être confié à un autre membre de l'équipe lorsque cela est possible (DEC-052). La règle antérieure limitant l'affectation ADMINISTRATEUR à un seul compte ne permettait pas ce fonctionnement.
- **Décision :**
  - Le catalogue des rôles internes conserve un seul type de rôle : **ADMINISTRATEUR**.
  - Ce rôle peut être attribué à plusieurs membres de l'équipe ZEYNA.
  - Chaque membre dispose de son propre compte, rattaché à sa propre PERSONNE. Aucun compte partagé entre plusieurs membres n'est utilisé.
  - Le principe d'un seul compte au maximum par personne demeure applicable (DEC-055).
  - Un compte ne peut pas détenir simultanément une affectation ADMINISTRATEUR active et un profil opérationnel étudiant ou bailleur actif.
  - Pour une même personne, une seule affectation ADMINISTRATEUR peut être active à un instant donné ; les affectations successives sont historisées.
  - Lorsqu'un autre administrateur est disponible, le réexamen d'un refus est confié à un compte différent de celui qui a pris la décision initiale (DEC-052).
- **Conséquences :**
  - ROLE_INTERNE conserve une seule valeur ADMINISTRATEUR ; AFFECTATION_ROLE_INTERNE peut relier plusieurs comptes à ce rôle.
  - Les écrans internes ADM-00 à ADM-14 sont accessibles aux comptes ayant une affectation ADMINISTRATEUR active.
  - L'auteur des décisions, contrôles et réexamens est enregistré au moyen de son compte personnel.
  - Les règles de contrôle financier et de double validation requises par le droit ou la comptabilité restent suivies dans OPEN-045 ; elles ne créent pas d'autres types de rôle interne.
- **Portée :** DEC-057 remplace les clauses de DEC-056 qui limitaient à un seul compte ou à une seule affectation Administrateur pour toute l'équipe. Il ne modifie ni l'unicité du type de rôle ADMINISTRATEUR ni l'interdiction de cumul avec un profil opérationnel actif.
- **Livrables concernés :** MCD-MVP-002, diagramme PlantUML, journal des décisions, points à arbitrer, matrice des cas d'utilisation et analyse fonctionnelle.

## DEC-058 — Demande de passage du profil étudiant au profil bailleur

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Une personne déjà titulaire d'un compte étudiant peut être propriétaire d'un logement ou disposer d'un autre droit lui permettant de proposer un logement. L'interdiction de cumul des profils ne doit pas l'empêcher de demander à devenir bailleur.
- **Décision :**
  - Un étudiant disposant déjà d'un compte ZEYNA peut déposer une DEMANDE_BAILLEUR pour demander le passage du profil étudiant au profil bailleur.
  - Cette demande est instruite selon les mêmes contrôles de candidature et de droit à proposer que toute autre demande bailleur ; elle ne vaut pas acceptation automatique.
  - Tant que la demande est en examen, refusée ou en réexamen, le profil étudiant reste actif et le compte existant demeure inchangé.
  - Après acceptation définitive, le profil étudiant est clôturé et un profil bailleur est activé sur le **même compte**. Les deux profils ne sont jamais actifs simultanément.
  - Aucun deuxième compte ne peut être créé pour effectuer ce changement (DEC-055).
  - Pour une personne qui ne possède pas encore de compte, l'accès bailleur est créé après acceptation, dans le respect de la limite d'un seul compte par personne.
  - Une nouvelle demande après refus reste distincte et suit DEC-051 ; le réexamen unique de la décision de refus reste distinct et suit DEC-052.
- **Conséquences :**
  - DEMANDE_BAILLEUR enregistre la nature du parcours (activation initiale ou changement du profil étudiant vers bailleur) et, le cas échéant, le compte existant concerné.
  - PROFIL_COMPTE conserve l'historique des périodes de profil, avec une seule période active à la fois.
  - En cas d'acceptation, l'ancien profil est marqué terminé avec une date de fin ; un nouvel enregistrement de profil BAILLEUR est créé sur le même compte.
  - En cas de refus, aucun changement de profil n'est effectué.
  - Le point d'entrée dans l'interface et les états de confirmation doivent être conçus et sont suivis dans OPEN-046 / DATA-OPEN-08.
- **Limites :** DEC-058 ne décide pas d'un parcours de changement inverse du profil bailleur vers étudiant ; ce cas nécessitera une décision distincte s'il devient nécessaire.
- **Livrables concernés :** MCD-MVP-002, diagramme PlantUML, état du compte bailleur, matrice des cas d'utilisation, analyse fonctionnelle et points à arbitrer.


## DEC-059 — Application d'une marge ZEYNA à la caution

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** L'écran ADM-02 de composition du prix présente une ligne de caution distincte du loyer, avec une colonne de marge ZEYNA et un champ de saisie dédié. La mention « caution hors marge » pour la restitution indique que la marge n'est pas comprise dans le montant restitué à l'étudiant. L'ambiguïté de FIN-OPEN-01 est levée par la confirmation du porteur de projet.
- **Décision :**
  - Une **marge ZEYNA est appliquée à la caution**, en plus de la marge mensuelle qui peut être appliquée au loyer.
  - La caution comporte trois montants distincts dans la tarification de l'annonce : le montant de caution demandé par le bailleur, la marge propre à la caution définie par ZEYNA, et le montant total de caution affiché/demandé à l'étudiant.
  - La formule de présentation est : **caution affichée = caution demandée par le bailleur + marge ZEYNA sur la caution**.
  - La marge sur caution est un montant distinct, exprimé en FCFA et appliqué une seule fois à la caution ; le pourcentage affiché éventuellement dans ADM-02 reste indicatif et ne constitue pas une seconde valeur à stocker.
  - ZEYNA encaisse les montants exigibles selon le régime et l'échéancier applicables, en distinguant la caution de base et la marge ZEYNA. Les reversements au bailleur portent sur la part de caution de base qui lui revient et suivent l'échéancier applicable ; le total affiché n'implique pas que tout soit exigible à l'entrée.
  - À la sortie, la marge ZEYNA sur la caution n'est pas incluse dans le montant restitué à l'étudiant. La restitution porte sur la caution de base revenant au locataire, diminuée uniquement des retenues validées et des ajustements légalement confirmés. Le bailleur remet à ZEYNA le montant net à restituer, puis ZEYNA le remet à l'étudiant.
  - La marge de caution et la marge de loyer restent deux composantes distinctes ; elles ne doivent jamais être confondues, calculées deux fois ou traitées comme la même ligne de revenu.
  - Le contrôle juridique de la caution reste distinct du contrôle statistique du loyer. L'assiette réglementaire, la qualification juridique de la marge et son éventuelle prise en compte dans le plafond de caution doivent être validées avant toute collecte réelle, selon OPEN-019 et OPEN-045.
- **Conséquences :**
  - VERSION_ANNONCE conserve le montant de caution demandé par le bailleur, la marge ZEYNA sur caution et le montant total affiché.
  - CAUTION_LOCATION conserve séparément la caution de base, la marge de caution, le montant total encaissé, la part reversée au bailleur et le montant susceptible d'être restitué.
  - MOUVEMENT_FINANCIER permet de distinguer la marge de loyer et la marge sur caution et de reconstituer chaque encaissement, reversement, remise et restitution.
  - FIN-OPEN-01 est résolu ; les autres points de conformité financière restent suivis dans OPEN-019, OPEN-045 et FIN-OPEN-02.
- **Limites :** Cette décision fixe la règle métier de marge et de restitution. Elle ne constitue pas une validation juridique de la marge sur caution, de son assiette réglementaire ou de la manière de présenter cette somme au locataire. Aucune collecte réelle ne doit être activée avant les validations requises.
- **Livrables concernés :** MCD-MVP-002, diagramme PlantUML, SPEC-ANN-001, SPEC-FIN-001, ADM-02, ADM-12, ADM-13 et ADM-14.


## DEC-060 — Périmètre V1.0 des titulaires du droit sur un logement

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** MCD-OPEN-09 devait déterminer si le MCD V1.0 devait représenter les personnes morales et les situations collectives (notamment indivision et succession) comme titulaires du droit sur un logement. Le choix retenu limite le parcours standard sans empêcher l'équipe ZEYNA d'examiner les dossiers particuliers.
- **Décision :**
  - Dans le parcours standard de la V1.0, le titulaire du droit à proposer un logement est une **personne physique**, représentée par l'entité PERSONNE.
  - Le titulaire peut être propriétaire ou titulaire d'un autre droit dont la portée permet effectivement la mise en location, conformément à DEC-011.
  - Le proposant et le titulaire du droit peuvent être deux personnes physiques différentes. Si le proposant agit comme représentant, le représentant est une personne physique et le titulaire représenté dans le parcours standard est également une personne physique ; le mandat écrit et vérifiable reste soumis au contrôle prévu par DEC-011.
  - Les personnes morales (société, association ou autre organisation), les indivisions et les successions ne sont pas prises en charge dans le parcours standard automatisé de la V1.0. Ces situations sont orientées vers un **examen manuel au cas par cas par l'équipe ZEYNA**, avant toute décision de publication.
  - Aucun de ces cas particuliers ne peut être validé ou publié automatiquement sur la seule base du parcours standard. En l'absence d'une vérification humaine favorable et des éléments suffisants, l'annonce ne peut pas être publiée.
  - Le MCD V1.0 n'ajoute pas d'entité ORGANISATION, COLLECTIF ou PARTIE pour représenter ces titulaires particuliers ; il ne faut pas créer une PERSONNE fictive pour représenter une société, une indivision ou une succession.
- **Conséquences :**
  - MCD-OPEN-09 est résolu pour le périmètre V1.0 : PERSONNE représente uniquement les personnes physiques dans CONTROLE_DROIT_PROPOSITION.
  - La relation entre le proposant et le titulaire du droit reste distincte dans le MCD, même lorsque ces rôles sont occupés par la même personne.
  - DATA-OPEN-07 reste à traiter pour préciser les champs et la distinction des rôles dans PRO-01 ; OPEN-016 reste ouvert pour les pièces recevables, leur vérification, la conservation et le traitement opérationnel des cas exceptionnels.
  - La manière de tracer dans l'application un cas particulier qui aurait fait l'objet d'un examen humain favorable n'est pas définie par cette décision et ne doit pas être inventée dans le MLD.
  - Cette décision ne tranche pas MCD-OPEN-08 sur la représentation des contreparties financières, notamment ZEYNA.
- **Limites :** Cette limitation concerne le parcours standard et le modèle de données de la V1.0. Elle ne constitue pas un avis juridique sur les droits des personnes morales, indivisions ou successions et ne préjuge pas de leur prise en charge dans une version ultérieure.
- **Livrables concernés :** MCD-MVP-002, diagramme PlantUML, processus de publication d'annonce, PRO-01, points à arbitrer et revue transversale.

 
## DEC-061 — Séparation entre la demande générale bailleur et le contrôle du droit par logement

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DATA-OPEN-07 devait préciser comment PRO-01 recueille la qualité du candidat et comment ZEYNA identifie le titulaire du droit ainsi que le mandat lorsqu'un candidat représente une autre personne. Un même candidat peut proposer plusieurs logements et intervenir pour des titulaires différents ; la demande générale ne doit donc pas désigner un titulaire unique pour tout son parc.
- **Décision :**
  - PRO-01 recueille la qualité générale déclarée par le candidat parmi les trois situations de DEC-011 : PROPRIETAIRE, TITULAIRE_AUTRE_DROIT ou REPRESENTANT_MANDATE.
  - Cette déclaration décrit le candidat et ne vaut ni preuve du droit ni autorisation générale de proposer les logements envisagés.
  - Pour chaque logement et chaque VERSION_ANNONCE soumise à publication, ZEYNA identifie séparément la personne proposante et la personne physique titulaire du droit. Les deux rôles peuvent être occupés par la même PERSONNE ou par deux PERSONNE distinctes.
  - Lorsque le candidat agit comme représentant, l'identité du titulaire représenté et les informations du mandat sont recueillies et contrôlées dans le dossier propre au logement concerné. Le contrôle porte notamment sur le logement couvert, la date de signature, la durée ou les dates de validité et les actes autorisés (publicité, organisation des visites et mise en location).
  - Le MCD distingue la **qualité du proposant** (`qualite_proposant`) et la **nature du droit détenu par le titulaire** (`nature_droit_titulaire`). La première décrit la position de la personne qui propose ; la seconde précise si le droit du titulaire est une propriété ou un autre droit dont la portée permet effectivement la mise en location.
  - Les métadonnées du mandat sont rattachées au justificatif examiné dans le contrôle du logement. Aucun fichier, scan ou copie de pièce sensible n'est collecté ou stocké tant que les règles d'OPEN-016 ne l'autorisent pas.
  - Aucun titulaire unique n'est rattaché à DEMANDE_BAILLEUR pour l'ensemble des logements futurs du candidat. Un même candidat peut ainsi être propriétaire d'un logement et mandataire pour un autre.
  - Les personnes morales, indivisions et successions continuent de relever du traitement manuel prévu par DEC-060 ; elles ne sont pas représentées par une PERSONNE fictive.
- **Conséquences :**
  - DATA-OPEN-07 est résolu pour la V1.0 sur la séparation PRO-01 / contrôle par logement et sur la distinction conceptuelle des deux qualités.
  - SPEC-PRO-001 est mise à jour pour devenir la spécification de référence de ce parcours.
  - Le MCD et le diagramme UML passent en version 2.7 ; aucune nouvelle entité n'est ajoutée et aucune entité MANDAT autonome n'est créée à ce stade.
  - OPEN-016 reste ouvert pour les pièces exactes recevables, la vérification auprès des émetteurs, la preuve et l'identification des signataires, les données de contact éventuellement nécessaires, les règles de conservation et le traitement traçable des cas exceptionnels.
  - Le MLD, les tables, le schéma SQL, les modèles Prisma et les contrats OpenAPI ne sont pas autorisés par cette décision.
- **Limites :** Cette décision fixe la séparation des responsabilités et les informations conceptuelles du contrôle. Elle ne constitue pas une validation juridique de la forme du mandat ni de la recevabilité d'une catégorie de document. Les modalités détaillées restent soumises à OPEN-016 et OPEN-045 lorsque des questions juridiques ou réglementaires sont en jeu.
- **Livrables concernés :** PRO-01, DEMANDE_BAILLEUR, CONTROLE_DROIT_PROPOSITION, JUSTIFICATIF_DROIT_PROPOSITION, SPEC-PRO-001, SPEC-ANN-001, MCD-MVP-002, diagramme PlantUML et points à arbitrer.


## DEC-062 — Limitation du niveau de modélisation du contrôle du droit en V1.0

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Après DEC-061, le contrôle du droit avait été détaillé avec deux attributs distincts et plusieurs métadonnées spécifiques au mandat. Ces précisions dépassent le besoin fonctionnel minimal du MVP et risquent de transformer une vérification humaine avant publication en sous-système de gestion des mandats.
- **Décision :**
  - Les trois qualités déclarées dans PRO-01 sont conservées : PROPRIETAIRE, TITULAIRE_AUTRE_DROIT et REPRESENTANT_MANDATE.
  - Le contrôle reste propre à chaque logement/version d'annonce et est effectué manuellement par ZEYNA avant publication.
  - Dans CONTROLE_DROIT_PROPOSITION, un seul attribut qualite_examinee indique sous quelle qualité le proposant justifie son droit pour le logement concerné : PROPRIETAIRE, TITULAIRE_AUTRE_DROIT ou REPRESENTANT_MANDATE.
  - Le contrôle conserve les deux personnes nécessaires : la personne qui propose et la personne titulaire du droit. Elles peuvent être la même personne ; elles sont différentes lorsque le candidat représente le titulaire.
  - Le contrôle conserve seulement les informations de suivi nécessaires à l'écran et à la traçabilité : résultat, date, motif/commentaire et administrateur vérificateur.
  - JUSTIFICATIF_DROIT_PROPOSITION conserve les informations génériques du justificatif examiné (catégorie/type, émetteur si pertinent, dates utiles, résultat/commentaire). Aucun champ spécifique de cycle de vie du mandat n'est ajouté.
  - Le mandat est examiné manuellement par ZEYNA dans le cadre du contrôle. La V1.0 ne comporte pas de gestion structurée des mandats (révisions, renouvellements, révocations, signataires multiples, périmètres réutilisables) ni de vérification automatisée.
  - Aucun téléversement ou stockage de copie de pièce sensible n'est ajouté. Aucun nouvel écran, aucune entité MANDAT et aucun processus autonome ne sont créés pour ce besoin.
  - Les personnes morales, indivisions et successions restent hors du parcours standard et suivent l'examen manuel au cas par cas prévu par DEC-060.
- **Conséquences :**
  - DEC-062 précise et limite les détails de modélisation introduits par DEC-061 ; les autres règles de DEC-061 demeurent applicables.
  - Le MCD et le diagramme UML passent en version 2.8 : deux attributs détaillés sont remplacés par qualite_examinee, et les métadonnées spécialisées du mandat sont retirées.
  - DATA-OPEN-07 reste résolu pour la V1.0 : la séparation PRO-01 / contrôle par logement et les deux personnes sont établies.
  - OPEN-016 reste ouvert pour les pièces juridiquement recevables et les modalités pratiques de vérification humaine ; ces précisions ne justifient pas, à elles seules, un sous-système de gestion des mandats dans le MVP.
  - Les écrans fonctionnels déjà présents dans Figma restent inclus conformément à DEC-054. Cette décision limite la profondeur du modèle et des automatismes ; elle ne retire aucun écran du périmètre V1.0.
  - Le MLD, le schéma SQL, les modèles Prisma et les contrats OpenAPI ne sont pas autorisés par cette décision.
- **Limites :** Cette décision n'assouplit pas l'obligation de contrôle humain favorable avant publication et ne constitue pas un avis juridique sur la valeur d'un mandat ou d'un autre droit. Les exigences légales à vérifier restent suivies dans OPEN-016 et OPEN-045.
- **Livrables concernés :** PER-MVP-001, SPEC-PRO-001, SPEC-ANN-001, MCD-MVP-002, diagramme PlantUML et points à arbitrer.


## DEC-063 — Références relationnelles des échanges médiatisés et des événements métier

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** MCD-OPEN-02 identifie deux références polymorphes qui empêchent de garantir par clés étrangères le rattachement des échanges et des événements à leur dossier métier.
- **Décision :**
  - ECHANGE_MEDIATION comporte six références étrangères typées facultatives vers DEMANDE_BAILLEUR, ANNONCE, DEMANDE_VISITE, DEMANDE_LOCATION, LOCATION et RECLAMATION. Un échange doit renseigner exactement une de ces six références.
  - EVENEMENT_METIER utilise les mêmes six dossiers métier racines comme cibles. Un événement se rattache à un seul dossier racine ; lorsqu'il concerne un objet enfant (créneau, version, contrat, échéance, mouvement ou autre élément du dossier), il est rattaché au dossier racine correspondant.
  - EVENEMENT_METIER comporte donc les six références étrangères typées facultatives et exactement une est renseignée. Les attributs polymorphes type_objet/id_objet sont supprimés.
  - Aucun DOSSIER_METIER commun, aucune table d'historique spécialisée et aucune nouvelle entité ne sont créés pour la V1.0.
  - Les auteurs de l'événement restent identifiables par les références déjà prévues vers COMPTE et PERSONNE ; leur présence reste facultative lorsque l'événement n'a pas d'auteur utilisateur identifié.
- **Conséquences :**
  - MCD-OPEN-02 est résolu pour la V1.0.
  - Le MCD et le diagramme UML passent en version 3.0 ; le MLD reprend les six clés étrangères typées et les contraintes d'exclusivité.
  - Les six dossiers racines sont la liste fermée des cibles de ces deux historiques dans le MVP.
- **Limites :** Cette décision ne crée pas de nouvelle timeline, de nouveau type d'événement ni de notification. Elle fixe uniquement l'intégrité du rattachement des historiques existants.
- **Livrables concernés :** MCD-MVP-002, MLD-MVP-001, diagramme PlantUML, registre des points à arbitrer.

## DEC-064 — Représentation des contreparties des mouvements financiers

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** MCD-OPEN-08 doit identifier la source et le destinataire de chaque mouvement sans référence polymorphe non contrôlée et sans introduire un modèle général des parties.
- **Décision :**
  - Pour chaque mouvement, la nature de la partie source et celle de la partie destinataire prennent l'une des valeurs suivantes : ZEYNA ou PERSONNE.
  - Lorsque la partie est PERSONNE, la référence correspondante vers PERSONNE est obligatoire ; lorsque la partie est ZEYNA, cette référence est nulle.
  - Le couple nature de partie / référence PERSONNE est appliqué séparément à la source et au destinataire. Les deux rôles sont distincts et peuvent être occupés par des personnes différentes.
  - ZEYNA est représentée par la valeur contrôlée ZEYNA, et non par une PERSONNE fictive ou une entité ORGANISATION.
  - Le compte ayant enregistré le mouvement reste identifié séparément par COMPTE ; il ne représente pas la contrepartie financière.
  - Les contreparties externes du parcours standard sont des personnes physiques. Aucun supertype PARTIE ni aucune entité ORGANISATION/COLLECTIF n'est ajouté au MVP.
- **Conséquences :**
  - MCD-OPEN-08 est résolu pour la V1.0.
  - MOUVEMENT_FINANCIER remplace les libellés génériques de source/destinataire par deux natures de partie et deux références étrangères facultatives vers PERSONNE, régies par les conditions ci-dessus.
  - Le MCD et le diagramme UML passent en version 3.0 ; le MLD applique les clés étrangères et contraintes de cohérence correspondantes.
- **Limites :** Cette décision porte sur la représentation des contreparties dans les données du MVP. Elle n'autorise aucun encaissement ou reversement réel ; FIN-OPEN-02 et OPEN-045 conservent leur portée juridique, comptable et opérationnelle.
- **Livrables concernés :** MCD-MVP-002, MLD-MVP-001, diagramme PlantUML, registre des points à arbitrer.

## DEC-065 — Identité du déclarant d'un paiement direct au bailleur

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** La fiche conceptuelle de DECLARATION_PAIEMENT_DIRECT désigne une PERSONNE déclarant le paiement, tandis que le tableau des relations mentionne de manière ambiguë PERSONNE/COMPTE.
- **Décision :**
  - Le déclarant d'une DECLARATION_PAIEMENT_DIRECT est une PERSONNE.
  - La relation est PERSONNE 0..N déclarations ; chaque déclaration est rattachée à exactement une PERSONNE.
  - Aucun lien direct supplémentaire vers COMPTE n'est ajouté. Lorsqu'un compte existe pour cette personne, il reste relié par la relation déjà définie COMPTE–PERSONNE.
- **Conséquences :**
  - L'ambiguïté de modélisation est résolue sans ajouter de champ ni d'entité.
  - Le MCD, l'UML et le MLD sont harmonisés conformément à cette relation.
- **Limites :** Cette décision ne tranche pas les preuves requises, les modalités de vérification ou la nécessité opérationnelle du suivi de paiement direct, qui restent soumises à OPEN-031 et aux validations de production applicables.
- **Livrables concernés :** MCD-MVP-002, MLD-MVP-001, diagramme PlantUML et registre des points à arbitrer.


## DEC-066 — Identifiant de connexion unique et indépendant des coordonnées

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** AUTH-01 et PRO-02 utilisent un champ « Identifiant », tandis que l'inscription AUTH-02 demande une adresse e-mail et un numéro de téléphone sans prévoir d'identifiant de connexion. DATA-OPEN-02 devait préciser la règle commune à tous les comptes.
- **Décision :**
  - Chaque utilisateur choisit son propre identifiant de connexion lors de la création ou de l'activation de son compte, selon le parcours concerné.
  - L'identifiant de connexion est obligatoire et unique parmi tous les comptes COMPTE, qu'il s'agisse d'un profil étudiant, bailleur ou d'un compte interne ADMINISTRATEUR.
  - L'identifiant de connexion est indépendant de l'adresse e-mail et du numéro de téléphone. Ces deux données restent des coordonnées de contact et ne constituent pas l'identifiant de connexion.
  - AUTH-01 utilise cet identifiant pour la connexion. PRO-02 le recueille lors de l'activation du compte bailleur. Le formulaire d'inscription étudiant AUTH-02 doit également le recueillir lors de la création du compte.
  - Le changement ultérieur de profil opérationnel ne crée pas un nouvel identifiant ni un second compte ; le compte existant conserve son identifiant conformément à DEC-055 et DEC-058.
- **Conséquences :**
  - DATA-OPEN-02 est résolu pour la V1.0.
  - COMPTE porte un attribut `identifiant_connexion` obligatoire et unique.
  - Le MCD, le MLD et le diagramme UML sont harmonisés ; aucune entité supplémentaire n'est créée.
  - La maquette AUTH-02 présente un écart à corriger par le responsable du frontend : le champ identifiant n'y figure pas encore.
- **Limites :** Le format exact de l'identifiant (longueur, caractères admis, règles de casse et de normalisation) ainsi que les modalités de modification ne sont pas fixés par cette décision. Ils ne changent pas la règle métier d'unicité et d'indépendance vis-à-vis des coordonnées.
- **Livrables concernés :** AUTH-01, AUTH-02, PRO-02, COMPTE, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.


## DEC-067 — Charges incluses et durée minimale d'une annonce

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** PUB-03 affiche les charges incluses et la durée minimale de location, mais les étapes de dépôt BAI-04 ne prévoient pas leur saisie. DATA-OPEN-03 suivait cet écart.
- **Décision :**
  - `charges` est un attribut facultatif de VERSION_ANNONCE. Il contient une description textuelle des charges comprises dans l'offre (par exemple : eau et électricité incluses).
  - `duree_minimale` est un attribut facultatif de VERSION_ANNONCE. Lorsqu'elle est renseignée, la durée est exprimée en nombre entier de mois.
  - Les deux informations sont saisies à l'étape 2 « Localisation et loyer » de BAI-04 et conservées dans chaque version d'annonce.
  - Les deux informations sont affichées dans PUB-03 à partir de la version publiée correspondante.
  - Leur caractère facultatif est conservé : aucune valeur par défaut n'est imposée et aucune valeur n'est exigée pour pouvoir déposer l'annonce.
- **Conséquences :**
  - DATA-OPEN-03 est résolu pour le MVP V1.0.
  - Le MCD, le MLD et le diagramme UML précisent les deux attributs de VERSION_ANNONCE ; aucune entité supplémentaire n'est créée.
  - Les variantes Desktop, Tablette et Mobile de BAI-04 doivent être alignées par le responsable frontend : les deux champs ne figurent pas encore à l'étape 2.
- **Limites :** Cette décision ne définit ni liste fermée des charges, ni valeur par défaut, ni borne minimale ou maximale autorisée pour la durée ; elle ne fixe pas non plus de règle de calcul ou de facturation des charges.
- **Livrables concernés :** BAI-04 étape 2, PUB-03, VERSION_ANNONCE, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.


## DEC-068 — Identification du bâtiment et du logement dans BAI-04

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le MCD distingue déjà ENSEMBLE_IMMOBILIER, BATIMENT et LOGEMENT (DEC-037 et DEC-038), mais BAI-04 ne permet pas encore de réutiliser un bâtiment pour plusieurs annonces ni d'identifier explicitement l'unité locative proposée. Le point était suivi dans DATA-OPEN-04.
- **Décision — bâtiment :**
  - À l'étape 2 « Localisation et loyer » de BAI-04, le déposant peut sélectionner un BATIMENT déjà enregistré ou créer un nouveau BATIMENT.
  - Lorsqu'un bâtiment existant est sélectionné, ses informations de localisation déjà enregistrées sont reprises dans le formulaire.
  - Lorsqu'un nouveau bâtiment est créé, les champs existants « Quartier » et « Adresse précise » de BAI-04 renseignent respectivement sa zone et son adresse de référence ; aucun nouveau champ de localisation n'est ajouté par cette décision.
  - Le BATIMENT peut être rattaché facultativement à un ENSEMBLE_IMMOBILIER existant lorsque la construction appartient effectivement à un regroupement d'au moins deux bâtiments. Un bâtiment isolé reste autorisé.
- **Décision — logement :**
  - À l'étape 1 « Le logement » de BAI-04, le déposant renseigne un champ obligatoire « Repère de l'unité » (par exemple : chambre B, appartement 2, étage 1, porte 3 ou maison entière).
  - Ce repère alimente `LOGEMENT.identifiant_local` et doit être unique au sein du BATIMENT auquel le LOGEMENT est rattaché.
  - Un logement reste rattaché à un seul bâtiment ; chaque annonce porte sur un seul logement. La contrainte composée `(id_batiment, identifiant_local)` garantit la distinction des unités d'un même bâtiment.
- **Conséquences :**
  - DATA-OPEN-04 est résolu pour le MVP V1.0 au niveau métier et modèle.
  - Le MCD, le MLD et le diagramme UML précisent le caractère obligatoire du repère local et la réutilisation du bâtiment ; aucune entité ou table supplémentaire n'est créée.
  - Les variantes Desktop, Tablette et Mobile de BAI-04 doivent être alignées par le responsable frontend aux étapes 1 et 2. Cette décision ne modifie pas directement les fichiers Figma.
- **Limites :** Cette décision ne définit pas de fonction de fusion de doublons de bâtiments, de rapprochement automatique d'adresses, ni de gestion de bâtiments partagés entre plusieurs ensembles. Elle ne modifie pas la portée du contrôle du droit à louer définie par DEC-037.
- **Livrables concernés :** BAI-04 étapes 1 et 2, LOGEMENT, BATIMENT, ENSEMBLE_IMMOBILIER, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.


## DEC-069 — Séquence de proposition et de confirmation des créneaux de visite

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** ADM-06, BAI-03 et LOC-02 présentent des actions de proposition, de réponse et de confirmation dont l'ordre n'était pas cohérent. DATA-OPEN-05 et VIS-OPEN-02 suivaient ce même arbitrage.
- **Décision — séquence :**
  1. L'étudiant soumet sa demande de visite à ZEYNA.
  2. ZEYNA prépare trois créneaux initiaux et les transmet au bailleur.
  3. Le bailleur accepte l'un des créneaux proposés ou transmet d'autres disponibilités à ZEYNA. Il peut également décliner la demande conformément à DEC-053.
  4. ZEYNA transmet à l'étudiant les créneaux acceptés par le bailleur.
  5. L'étudiant confirme l'un de ces créneaux. S'il souhaite un autre moment, il en informe ZEYNA ; ZEYNA relaie cette demande au bailleur et reprend la coordination.
  6. Un créneau est définitivement confirmé uniquement lorsque le bailleur l'a accepté et que l'étudiant a confirmé le même créneau auprès de ZEYNA.
- **Décision — médiation et historique :**
  - Aucun échange direct entre l'étudiant et le bailleur n'est autorisé. Les propositions, réponses, demandes de changement et confirmations transitent par ZEYNA, conformément à DEC-002.
  - Chaque proposition et chaque décision reste historisée dans CRENEAU_VISITE. Un créneau remplacé ou devenu caduc n'est pas écrasé.
  - Lorsqu'un étudiant demande un autre moment, cette demande est relayée par ZEYNA au bailleur ; elle ne vaut pas confirmation et relance le cycle de coordination.
- **Conséquences :**
  - DATA-OPEN-05 et VIS-OPEN-02 sont résolus pour le MVP V1.0.
  - Les attributs déjà prévus dans CRENEAU_VISITE (origine, destinataire, état, auteur et dates de sélection/validation/confirmation) suffisent à porter cette séquence. Aucune entité ni aucun attribut supplémentaire n'est ajouté.
  - ADM-06, BAI-03 et LOC-02 doivent être alignés sur cette séquence dans les variantes Desktop, Tablette et Mobile par le responsable frontend. Cette décision ne modifie pas directement les fichiers Figma.
- **Limites :** Cette décision ne modifie pas les règles distinctes de refus (DEC-053), d'annulation (VIS-OPEN-06), de relance manuelle ni les canaux et contenus de notification encore suivis dans les points ouverts correspondants.
- **Livrables concernés :** ADM-06, BAI-03, LOC-02, DEMANDE_VISITE, CRENEAU_VISITE, SPEC-VIS-001, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.


## DEC-070 — Motifs de refus d'une visite et décision de retrait d'annonce

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-053 avait fixé le principe d'un refus communiqué exclusivement à ZEYNA et d'une clôture décidée par ZEYNA. VIS-OPEN-03 restait ouvert sur la liste des motifs, le commentaire et l'effet de la demande de retrait d'annonce.
- **Décision — réponse du bailleur :**
  - Le bailleur qui décline une demande de visite doit sélectionner obligatoirement l'un des trois motifs proposés dans BAI-03 : **« Logement plus disponible »**, **« Aucun créneau ne convient »** ou **« Autre raison »**.
  - Le commentaire complémentaire est facultatif, quel que soit le motif sélectionné.
  - La réponse et son motif sont adressés à ZEYNA uniquement ; le bailleur ne communique pas directement avec l'étudiant.
- **Décision — demande éventuelle de retrait de l'annonce :**
  - L'option de retrait présentée dans BAI-03 constitue une demande adressée à ZEYNA ; elle ne retire jamais automatiquement l'annonce.
  - ZEYNA vérifie la disponibilité réelle du logement et les éventuels risques qui justifieraient un retrait, puis prend la décision correspondante conformément à DEC-016.
  - Si le logement est confirmé comme indisponible, ou si un autre motif de retrait immédiat prévu par DEC-016 est établi, ZEYNA applique le retrait correspondant et en conserve la cause.
  - Si le logement est toujours disponible et qu'aucun risque relevant de DEC-016 n'est établi, le refus d'une demande — y compris pour incompatibilité de créneaux ou « autre raison » — ne retire pas l'annonce du catalogue.
- **Décision — clôture et information de l'étudiant :**
  - Le refus du bailleur ne clôt pas à lui seul la demande. Un compte disposant du rôle ADMINISTRATEUR actif chez ZEYNA examine la réponse et décide de la clôture.
  - Le statut final `DECLINED` désigne le refus de la demande de visite après décision de ZEYNA ; il ne signifie pas que le logement est indisponible.
  - ZEYNA décide de l'information communicable à l'étudiant et peut reformuler le motif. Le motif interne du bailleur, les notes internes et les données confidentielles ne sont pas transmis automatiquement.
- **Traçabilité et conséquences :**
  - Le motif sélectionné, le commentaire éventuel, la demande éventuelle de retrait, la décision de ZEYNA, son auteur et sa date sont conservés dans l'historique du dossier.
  - Les échanges reçus et les informations relayées sont tracés conformément à DEC-002 ; les événements et décisions sont historisés dans les structures existantes du dossier.
  - VIS-OPEN-03 est résolu pour le MVP V1.0. Aucun nouveau parcours, écran, rôle, table ou attribut n'est ajouté par cette décision.
  - Les règles de contenu, de ciblage et de déclenchement des notifications restent dans OPEN-040 ; aucun texte-type ni délai supplémentaire n'est fixé ici.
- **Livrables concernés :** BAI-03, DEMANDE_VISITE, ANNONCE, ECHANGE_MEDIATION, EVENEMENT_METIER, SPEC-VIS-001, MCD-MVP-002, MLD-MVP-001 et registre des points à arbitrer.


## DEC-071 — Annulation d'une demande de visite et gestion après confirmation

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** VIS-OPEN-06 devait préciser les droits de l'étudiant, du bailleur et de ZEYNA avant et après la confirmation d'un créneau, tout en conservant l'intermédiation prévue par DEC-002 et la séquence de DEC-069.
- **Décision — avant confirmation d'un créneau :**
  - L'étudiant peut annuler sa demande depuis l'action déjà présente dans LOC-02 tant qu'aucun créneau n'a été définitivement confirmé et qu'aucune visite n'a été effectuée.
  - L'annulation conserve DEMANDE_VISITE, ses propositions de créneaux, ses échanges et son historique ; elle ne supprime aucun dossier ni aucune donnée historique.
- **Décision — après confirmation d'un créneau et avant la visite :**
  - L'étudiant ne peut pas modifier ou annuler directement le créneau confirmé depuis LOC-02. Il informe ZEYNA de sa demande d'annulation ou de changement.
  - Le bailleur ne peut pas annuler directement la demande de l'étudiant. S'il ne peut plus honorer un créneau confirmé, il en informe ZEYNA.
  - ZEYNA assure la médiation avec l'autre partie. Elle peut reprendre la coordination d'un autre créneau selon DEC-069 ou, après examen, clôturer la demande lorsque la visite ne peut pas être maintenue.
  - Aucun échange direct étudiant–bailleur n'est autorisé. Les demandes, réponses, décisions et relais passent par ZEYNA conformément à DEC-002.
- **Décision — rôle de ZEYNA et traçabilité :**
  - Un compte disposant du rôle ADMINISTRATEUR actif peut clôturer la demande depuis le back-office après examen, conformément aux habilitations de DEC-057.
  - Toute annulation, demande de changement, décision de clôture ou médiation est conservée dans l'historique du dossier avec son auteur, sa date et son motif lorsqu'il est fourni. Les événements sont tracés dans EVENEMENT_METIER et les échanges/relais dans ECHANGE_MEDIATION.
- **Décision — après visite effectuée :**
  - Une demande ne peut pas être annulée rétroactivement après que la visite a été enregistrée comme effectuée. Le dossier suit alors le processus post-visite et d'avis prévu, sans réécrire l'historique de la visite.
- **Conséquences :**
  - VIS-OPEN-06 est résolu pour le MVP V1.0. Les attributs existants de DEMANDE_VISITE, CRENEAU_VISITE, EVENEMENT_METIER et ECHANGE_MEDIATION suffisent ; aucune entité ni aucun attribut supplémentaire n'est ajouté.
  - L'écran LOC-02 « Annulée » doit être corrigé par le responsable frontend : son statut doit refléter l'annulation et il ne doit plus présenter l'action « Confirmer ce créneau ». Cette correction concerne les variantes Desktop, Tablette et Mobile.
  - Les modalités d'information de ZEYNA après confirmation et les vues de suivi associées doivent rester cohérentes avec le parcours existant ; aucun nouveau canal de communication n'est décidé ici.
- **Limites :** Cette décision ne définit pas de délai d'annulation, de pénalité, de frais, de politique de remboursement ni de contenu-type de notification. Les contenus, destinataires et déclencheurs de notification restent soumis à OPEN-040.
- **Livrables concernés :** LOC-02, ADM-06, DEMANDE_VISITE, CRENEAU_VISITE, EVENEMENT_METIER, ECHANGE_MEDIATION, SPEC-VIS-001, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.


## DEC-072 — Demandes de visite multiples et demandeur unique

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** VIS-OPEN-09 devait préciser la coexistence de plusieurs demandes de visite d'une même personne pour une même version publiée d'annonce et déterminer si un dossier pouvait représenter plusieurs visiteurs.
- **Décision — unicité d'une demande active :**
  - Une même PERSONNE ne peut avoir qu'une seule DEMANDE_VISITE active pour une même VERSION_ANNONCE publiée.
  - Tant que cette demande existe et n'est pas dans un état terminal (annulée, refusée ou clôturée), une nouvelle tentative pour le même couple PERSONNE/VERSION_ANNONCE ne crée pas de second dossier. Si la demande est déjà rattachée à son compte, le demandeur la retrouve dans « Mes demandes ». Sinon, l'accès au dossier suit le rattachement sécurisé par e-mail prévu par DEC-004 à DEC-010 ; la simple connaissance de la référence ne donne aucun accès.
  - Après l'annulation, le refus ou la clôture de la demande, une nouvelle demande est possible si la même version d'annonce est toujours publiée et disponible. La nouvelle demande reçoit un nouvel identifiant ; le dossier précédent n'est ni réouvert ni supprimé.
  - Une visite enregistrée comme effectuée ne clôture pas automatiquement la demande : le dossier conserve son suivi post-visite jusqu'à sa clôture selon le processus applicable.
- **Décision — identité utilisée pour le contrôle :**
  - La règle s'applique à l'identifiant de PERSONNE déjà associé à DEMANDE_VISITE.
  - Conformément à l'exclusion de rapprochement de MCD-OPEN-01, aucun mécanisme de détection, de rapprochement ou de fusion de deux fiches PERSONNE distinctes n'est ajouté. Deux fiches PERSONNE distinctes ne sont donc pas automatiquement reconnues comme une seule personne, même si certaines coordonnées se ressemblent.
- **Décision — demandeur et accompagnants :**
  - Une DEMANDE_VISITE représente un seul demandeur principal.
  - La V1.0 ne gère pas de liste de visiteurs accompagnants, de comptes supplémentaires ni de coordonnées propres à ces personnes. Les accompagnants éventuels ne sont pas enregistrés comme participants du dossier.
- **Conséquences :**
  - VIS-OPEN-09 est résolu pour le MVP V1.0.
  - Le contrôle d'unicité repose sur les identifiants existants id_personne_demandeuse et id_version_annonce ainsi que sur le statut déjà porté par DEMANDE_VISITE. Il s'agit d'une contrainte d'unicité conditionnelle sur les demandes actives ; aucun attribut, aucune entité ni aucune table supplémentaire n'est ajouté.
  - PUB-03 conserve les champs de demandeur existants. Aucun champ « accompagnants » ou formulaire de groupe n'est ajouté.
- **Limites :** Cette décision ne définit ni un nombre de personnes admises physiquement lors d'une visite ni une règle de rapprochement de fiches PERSONNE. Le contrôle anti-doublon ne dépasse pas l'identité PERSONNE effectivement liée au dossier.
- **Livrables concernés :** PUB-03, LOC-00, LOC-01, DEMANDE_VISITE, PERSONNE, VERSION_ANNONCE, SPEC-VIS-001, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.


## DEC-073 — Confirmation de visite effectuée et gouvernance de l'avis post-visite

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** OPEN-038 et OPEN-039 devaient préciser la visibilité et le caractère définitif de l'avis post-visite, ainsi que l'acteur autorisé à constater qu'une visite a réellement eu lieu.
- **Décision — constat de la visite effectuée :**
  - L'étudiant ou le bailleur peut informer ZEYNA que la visite a eu lieu, en utilisant les échanges médiatisés existants. Aucun échange direct étudiant–bailleur n'est autorisé (DEC-002).
  - Un compte disposant du rôle ADMINISTRATEUR actif examine l'information reçue et enregistre explicitement la visite comme effectuée depuis le back-office.
  - La date et le compte auteur de la confirmation, ainsi que le changement d'état avant/après, sont consignés dans EVENEMENT_METIER. Les déclarations et échanges reçus sont conservés dans ECHANGE_MEDIATION.
  - L'écoulement de la date ou de l'heure prévue du créneau ne suffit jamais à déclarer automatiquement la visite effectuée. En cas d'information contradictoire ou insuffisante, la visite reste à vérifier et l'avis post-visite n'est pas ouvert.
  - Aucune pièce justificative supplémentaire ni aucun nouveau mécanisme de preuve n'est imposé par cette décision.
- **Décision — visibilité de l'avis post-visite :**
  - L'avis comporte les deux réponses prévues par LOC-02 (« Oui, ça m'intéresse » / « Non, pas pour moi ») et un commentaire facultatif adressé à ZEYNA.
  - L'étudiant auteur peut consulter son avis après envoi depuis le suivi de sa demande.
  - Les comptes disposant du rôle ADMINISTRATEUR actif peuvent consulter l'intégralité de l'avis dans le cadre du traitement interne.
  - Le bailleur ne dispose pas d'un accès direct à l'avis complet ni au commentaire. Aucun avis n'est publié dans le catalogue ou rendu public.
- **Décision — caractère définitif et conservation :**
  - Après envoi, l'avis est définitif et ne peut pas être modifié par l'étudiant depuis l'application.
  - L'avis reste rattaché à DEMANDE_VISITE et son auteur ainsi que sa date d'envoi sont conservés.
  - Aucune nouvelle durée de conservation n'est fixée ici : les durées, règles d'accès, d'archivage et de suppression restent soumises à OPEN-020 et aux validations applicables avant production.
- **Conséquences :**
  - OPEN-038 et OPEN-039 sont résolus pour le MVP V1.0.
  - Les attributs existants de DEMANDE_VISITE, AVIS_POST_VISITE, EVENEMENT_METIER et ECHANGE_MEDIATION suffisent ; aucune entité, colonne ou pièce justificative nouvelle n'est ajoutée.
  - ADM-06 doit présenter une action explicite et distincte de la clôture permettant à l'administrateur d'enregistrer la visite comme effectuée. LOC-02 ne donne accès à l'avis qu'après cette confirmation.
  - Les variantes Desktop, Tablette et Mobile de LOC-02 qui présentent « Visite effectuée (variante à arbitrer) » doivent être alignées sur le statut et le parcours post-visite validés. Le responsable frontend réalise ces adaptations ; le présent arbitrage ne modifie pas directement Figma.
- **Limites :** Cette décision ne fixe aucune durée de conservation, ne crée aucun formulaire de téléversement de preuve, ne rend pas l'avis visible au bailleur ou au public et ne crée pas de nouvelle procédure de réclamation en cas de désaccord.
- **Livrables concernés :** ADM-06, LOC-01, LOC-02, DEMANDE_VISITE, AVIS_POST_VISITE, EVENEMENT_METIER, ECHANGE_MEDIATION, SPEC-VIS-001, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.

## DEC-074 — Modèles, déclencheurs et gouvernance des notifications

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** OPEN-040 devait fixer les modèles obligatoires, leurs destinataires et déclencheurs, les canaux, les variables, les habilitations d'édition et le traitement des envois de test.
- **Décision — catalogue V1.0 :**
  - Les neuf modèles suivants sont actifs : « Compte bailleur validé », « Précisions demandées sur un compte », « Compte bailleur refusé », « Annonce publiée », « Correction demandée sur une annonce », « Demande de visite reçue », « Créneaux proposés », « Créneau confirmé » et « Relance sans réponse ».
  - Le modèle « Visite effectuée » reste désactivé en V1.0. La confirmation de la visite par ZEYNA ouvre le retour post-visite selon DEC-073, sans déclencher ce modèle.
  - Les déclencheurs et destinataires sont les suivants :
    - compte bailleur validé : bailleur, après acceptation et activation du compte ;
    - précisions demandées sur un compte : bailleur, après enregistrement par ZEYNA d'une demande de complément ;
    - compte bailleur refusé : bailleur, après décision de refus ;
    - annonce publiée : bailleur, après publication effective ;
    - correction demandée sur une annonce : bailleur, après enregistrement de la demande de correction ;
    - demande de visite reçue : personne ayant déposé la demande, après création réussie de celle-ci ;
    - créneaux proposés : bailleur, après transmission des créneaux par ZEYNA ;
    - créneau confirmé : étudiant et bailleur, après confirmation définitive du même créneau par les deux parties selon DEC-069 ;
    - relance sans réponse : partie dont la réponse est attendue, uniquement après action manuelle d'un compte ADMINISTRATEUR actif ; aucune relance automatique ni aucun délai automatique n'est créé.
- **Décision — canaux et variables :**
  - WhatsApp et e-mail sont les seuls canaux actifs de la V1.0. Leur activation reste contrôlée pour chaque contenu de modèle. SMS demeure désactivé et n'est pas utilisé.
  - Les seules variables de personnalisation autorisées sont celles montrées dans ADM-07 : `{prénom}`, `{logement}`, `{créneaux}` et `{référence}`.
  - Le prénom provient de la PERSONNE destinataire ; le logement de l'offre liée à l'événement ; les créneaux des CRENEAU_VISITE associés au dossier ; la référence du dossier métier concerné. Ces valeurs sont prises dans les données existantes et autorisées, sans ajout d'attribut.
  - Un modèle ne peut utiliser que les variables dont la valeur est disponible pour son événement et son destinataire. Si une valeur requise ne peut pas être résolue, la préparation est bloquée et aucun message incomplet ou contenant une valeur inventée n'est envoyé.
- **Décision — habilitations et versions :**
  - Tout compte disposant d'une affectation ADMINISTRATEUR active peut consulter, modifier, enregistrer ou désactiver les modèles, conformément aux permissions communes de DEC-057.
  - Chaque enregistrement crée une nouvelle VERSION_MODELE_NOTIFICATION, avec son numéro, sa date et le compte auteur. Les versions et contenus déjà utilisés restent immuables ; les modifications s'appliquent uniquement aux prochaines notifications.
- **Décision — envoi de test :**
  - L'envoi de test est adressé uniquement au membre ADMINISTRATEUR actif qui le déclenche, sur son propre contact disponible pour le canal testé.
  - Le résultat du test est affiché à ce membre. Le test ne crée pas de NOTIFICATION métier et n'apparaît pas dans le journal normal ADM-07 ; aucune entité ou table de test n'est ajoutée.
- **Conséquences :**
  - OPEN-040 est résolu pour le MVP V1.0.
  - Les échanges étudiant–bailleur restent obligatoirement médiatisés par ZEYNA (DEC-002). Les notes internes ne sont jamais intégrées aux notifications.
  - Les entités MODELE_NOTIFICATION, VERSION_MODELE_NOTIFICATION, CONTENU_MODELE_NOTIFICATION et NOTIFICATION suffisent ; aucun modèle, canal ou attribut supplémentaire n'est créé.
- **Limites :** Aucun fournisseur WhatsApp ou e-mail n'est choisi par cette décision. Les capacités réelles de remise et de lecture devront être vérifiées avec le fournisseur retenu. Les durées de conservation restent soumises à OPEN-020.
- **Livrables concernés :** ADM-07, MODELE_NOTIFICATION, VERSION_MODELE_NOTIFICATION, CONTENU_MODELE_NOTIFICATION, NOTIFICATION, SPEC-NOT-001, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.

## DEC-075 — Statuts, reprises et idempotence des notifications

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** OPEN-041 devait préciser les résultats par canal, les accusés, les tentatives, la prévention des doublons, l'export du journal et la conservation.
- **Décision — résultats par canal :**
  - Chaque tentative conserve le résultat brut fourni par le canal et, lorsqu'une correspondance fiable existe, un statut normalisé.
  - Les statuts normalisés d'une tentative sont :
    - `EN_ATTENTE` : tentative créée mais pas encore transmise ;
    - `EN_COURS` : transmission engagée, résultat final non encore confirmé ;
    - `REMIS` : remise confirmée par le fournisseur ;
    - `LU` : lecture confirmée explicitement par le fournisseur ;
    - `ECHEC` : échec définitif confirmé.
  - Le statut `LU` n'est utilisé que si le fournisseur transmet un accusé de lecture exploitable. Une remise e-mail ne signifie jamais que le message a été lu.
  - Si le fournisseur ne confirme pas le résultat, la tentative reste en attente de vérification ; aucun succès ni échec n'est inventé.
  - Le statut global de NOTIFICATION est agrégé à partir des canaux effectivement engagés : `EN_ATTENTE` avant transmission, `EN_COURS` tant qu'au moins un résultat reste indéterminé, `REMIS` lorsque tous les canaux engagés sont remis ou lus, `PARTIEL` lorsqu'au moins un canal est remis ou lu et qu'un autre est en échec définitif, et `ECHEC` lorsque tous les canaux engagés sont en échec définitif.
- **Décision — reprises :**
  - Aucune reprise automatique n'est réalisée en V1.0.
  - Un compte ADMINISTRATEUR actif peut déclencher manuellement une nouvelle tentative uniquement après confirmation d'un échec définitif du canal concerné.
  - Lorsque le résultat est incertain, l'action disponible est la vérification du statut auprès du fournisseur ; aucun nouvel envoi ne doit être déclenché avant clarification.
  - Chaque reprise manuelle crée une nouvelle TENTATIVE_ENVOI_NOTIFICATION, avec un numéro suivant dans la séquence propre au couple NOTIFICATION/canal. Les tentatives précédentes et leurs résultats restent conservés.
  - Aucun nombre maximal ni délai automatique de reprise n'est fixé en V1.0 ; toute nouvelle tentative demeure une action manuelle après constat d'un échec définitif.
- **Décision — idempotence :**
  - Pour un même EVENEMENT_METIER, un même MODELE_NOTIFICATION et une même PERSONNE destinataire, une seule NOTIFICATION logique peut être créée. Le retraitement technique du même événement ne doit pas créer une notification en double.
  - Une notification logique peut produire plusieurs tentatives, mais chaque séquence est indépendante par canal. L'unicité de TENTATIVE_ENVOI_NOTIFICATION porte donc sur `(id_notification, canal, numero_tentative)`.
- **Décision — journal et export :**
  - Le journal conserve les informations nécessaires au suivi : date/heure, événement, référence métier, destinataire affiché, canal, résultat normalisé et erreur utile.
  - L'export n'inclut ni adresse de contact complète, ni contenu intégral des messages, ni note interne, ni secret ou jeton fournisseur. Il ne doit pas exposer de données personnelles non nécessaires au suivi.
  - Les durées de conservation, règles d'archivage et de suppression restent soumises à OPEN-020 ; aucune durée supplémentaire n'est créée ici.
- **Conséquences :**
  - OPEN-041 est résolu pour le MVP V1.0.
  - L'unicité des tentatives est définie par notification et par canal ; l'unicité logique d'une notification est définie par événement, modèle et personne destinataire.
  - La notification logique, le journal des événements métier et les tentatives techniques restent trois notions distinctes. Aucune entité, aucun attribut ni canal supplémentaire n'est ajouté.
- **Limites :** Les codes bruts, accusés disponibles et délais de mise à jour dépendent du fournisseur WhatsApp ou e-mail retenu. Aucune capacité de lecture n'est garantie avant vérification technique.
- **Livrables concernés :** ADM-07, NOTIFICATION, TENTATIVE_ENVOI_NOTIFICATION, SPEC-NOT-001, MCD-MVP-002, MLD-MVP-001, diagramme UML et registre des points à arbitrer.


## DEC-076 — Séparation du périmètre financier fonctionnel et de son activation réelle

- **Date :** 22 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** DEC-014 indiquait qu'aucun encaissement ni reversement n'était réalisé dans le MVP, tandis que DEC-054 inclut les écrans financiers ADM-12 à ADM-14 et que PER-MVP-001 / SPEC-FIN-001 décrivent les parcours associés. Il faut distinguer la présence des fonctions dans le périmètre de l'autorisation d'exécuter des mouvements réels.
- **Décision :**
  1. Les parcours financiers et les écrans ADM-12, ADM-13 et ADM-14 restent inclus dans le périmètre fonctionnel de la V1.0, conformément à DEC-054.
  2. Aucune opération réelle de collecte, détention, transfert ou reversement de loyers ou de cautions, aucune remise effective de caution et aucun remboursement réel ne peuvent être activés en production avant la validation écrite des exigences juridiques, comptables, fiscales et réglementaires suivies dans OPEN-045.
  3. Avant cette validation, les vérifications et essais des parcours financiers sont limités à un environnement hors production et à des données fictives ; aucun mouvement réel de fonds ne doit être exécuté.
  4. La règle selon laquelle la caution passe par ZEYNA, ainsi que la marge distincte sur caution définie par DEC-059, demeure la cible fonctionnelle ; elle ne constitue pas une autorisation d'encaissement réel.
  5. Le paiement direct du loyer au bailleur lorsque la marge est nulle reste distinct du registre des encaissements ZEYNA. Les modalités de déclaration et de preuve restent suivies dans OPEN-031.
  6. Le régime juridique de la caution et l'assiette de sa marge restent suivis dans OPEN-019. OPEN-045 demeure un prérequis de mise en production et n'est pas clôturé par la présente décision.
- **Conséquences :**
  - La phrase de DEC-014 relative à l'absence d'encaissement/reversement dans le MVP doit être comprise comme l'absence d'exécution réelle autorisée avant conformité, et non comme l'exclusion des écrans et parcours financiers du périmètre fonctionnel.
  - Les spécifications peuvent décrire les états et opérations cibles sans permettre leur activation en production avant levée du prérequis OPEN-045.
  - Aucun prestataire, compte de cantonnement, moyen de paiement ou dispositif réglementaire n'est réputé sélectionné ou validé par cette décision.
  - Aucun nouvel écran, processus métier, attribut ou entité n'est ajouté.


## DEC-077 — Politique d'authentification, de session et d'absence de CAPTCHA en V1.0

- **Date :** 23 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le contrat Authentication nécessite de fixer les formats d'identifiant et de mot de passe, les caractéristiques de session, la protection CSRF et la décision relative au CAPTCHA. Les décisions DEC-008 à DEC-010 contiennent des règles de CAPTCHA devenues incompatibles avec le choix explicite de ne pas utiliser ce mécanisme dans la V1.0.
- **Décision — identifiant de connexion :**
  - L'identifiant contient de 3 à 30 caractères parmi les lettres ASCII, les chiffres, le point, le tiret bas et le tiret.
  - Il est normalisé en supprimant les espaces périphériques et en convertissant les lettres en minuscules.
  - L'unicité est globale à tous les comptes COMPTE et la comparaison est insensible à la casse.
  - L'identifiant reste indépendant de l'adresse e-mail et du téléphone. Sa modification n'est pas proposée dans la V1.0.
- **Décision — mot de passe :**
  - La longueur admise est de 15 à 128 caractères.
  - Les espaces, caractères accentués et autres caractères sont autorisés ; aucune règle artificielle de composition n'est imposée.
  - Les mots de passe courants ou manifestement compromis sont refusés.
  - Le serveur stocke uniquement une empreinte produite par Argon2id avec un sel unique ; aucun mot de passe n'est journalisé.
  - Aucun renouvellement périodique obligatoire n'est imposé dans la V1.0.
- **Décision — session :**
  - La session utilise un jeton opaque, aléatoire et non prédictible. Seule son empreinte est stockée côté serveur.
  - Le cookie est nommé `__Host-zeyna_session` et porte les attributs `HttpOnly`, `Secure`, `SameSite=Lax` et `Path=/`. Aucun attribut `Domain` n'est défini.
  - La durée absolue maximale est de 12 heures ; une session expire également après 30 minutes d'inactivité.
  - La session est renouvelée après authentification et changement de privilèges. La révocation côté serveur est immédiate.
  - Aucun mécanisme « rester connecté » n'est proposé en V1.0.
- **Décision — protection CSRF et origine :**
  - Toute opération modifiant l'état sous une session authentifiée exige le jeton CSRF lié à cette session dans l'en-tête `X-CSRF-Token`.
  - Le jeton est dérivé par HMAC-SHA-256 du jeton opaque de session avec une clé serveur ; cette valeur est persistée dans auth_session.empreinte_csrf, fournie au client lors de l'ouverture de session et lors de la consultation de la session courante, puis comparée en temps constant.
  - Les opérations non authentifiées d'inscription et de connexion contrôlent l'en-tête `Origin` par rapport aux origines autorisées de déploiement ; les métadonnées de requête disponibles sont également contrôlées.
  - Le cookie de session n'est jamais accessible au JavaScript du navigateur.
- **Décision — absence de CAPTCHA :**
  - Aucun CAPTCHA, défi équivalent ou suspension fondée sur l'échec d'un CAPTCHA n'est utilisé dans le périmètre V1.0.
  - Les règles numériques de protection de l'envoi des codes e-mail de DEC-008 restent applicables : délai minimal de 60 secondes, trois codes au maximum sur 15 minutes, blocage de 30 minutes à l'atteinte du seuil et dix codes au maximum sur 24 heures par adresse e-mail.
  - La validité de cinq minutes (DEC-006), les cinq tentatives maximales par code (DEC-007) et la conservation des journaux de sécurité pendant 90 jours (DEC-010) sont maintenues.
  - Les seules dispositions CAPTCHA de DEC-008, DEC-009 et DEC-010 sont remplacées pour la V1.0 par la présente décision ; les autres règles de ces décisions qui ne sont pas incompatibles restent applicables.
- **Décision — stockage technique :**
  - Une table technique PostgreSQL `auth_session` stocke le registre des sessions et leurs dates d'activité, d'expiration et de révocation.
  - Cette table est documentée dans le MPD uniquement. Elle n'ajoute aucune entité au MCD, aucune relation métier au MLD et ne modifie pas le total de 52 relations métier.
  - Elle contient notamment l'identifiant de session, la FK du compte, l'empreinte du jeton de session, la valeur liée au jeton CSRF, les dates de création, de dernière activité, d'expiration absolue et de révocation.
- **Conséquences et limites :**
  - Le contrat OpenAPI Authentication et le plan d'architecture sont alignés sur cette décision.
  - Le format précis du code e-mail, la liste exacte des champs personnels obligatoires du formulaire AUTH-02, l'ouverture automatique d'une session après inscription et les limites d'échecs de connexion restent ouverts sous OPEN-049.
  - Le traitement des adresses e-mail inaccessibles ou modifiées et de plusieurs demandes de visite associées à une même adresse reste suivi dans OPEN-015.
  - Cette décision n'ajoute aucune route métier et ne modifie pas les règles de rattachement de DEC-004 et DEC-005.


## DEC-078 — Contrat public du catalogue et création du message de contact

- **Date :** 23 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Contexte :** Le contrat OpenAPI Public nécessitait de confirmer le tri déterministe du catalogue ainsi que la manière de traiter la personne expéditrice d'un message général PUB-05, puisque MESSAGE_CONTACT référence obligatoirement PERSONNE.
- **Décision — tri du catalogue :**
  - La liste publique est triée par date de création de l'annonce décroissante.
  - En cas d'égalité, l'identifiant d'annonce croissant assure un ordre stable entre les pages.
  - Ce tri ne change pas les règles d'éligibilité : seules les annonces publiées, visibles et disponibles sont retournées.
- **Décision — message public :**
  - Chaque soumission de POST /public/messages crée une nouvelle fiche PERSONNE expéditrice et un nouvel enregistrement MESSAGE_CONTACT dans la même transaction.
  - Aucun rapprochement, recherche ou fusion de fiches PERSONNE n'est effectué, même lorsque des coordonnées ressemblent à une fiche existante.
  - Le client ne transmet aucun identifiant interne PERSONNE.
- **Limites :**
  - La décision ne fixe pas encore la liste exacte des champs de PUB-05, leur caractère obligatoire, les longueurs maximales ni le vocabulaire définitif du profil déclaré ; ces éléments restent suivis dans OPEN-050.
  - La structure JSONB des caractéristiques et équipements d'annonce reste suivie dans OPEN-051.
- **Conséquences :**
  - Le contrat OpenAPI Public utilise un tri stable et crée PERSONNE + MESSAGE_CONTACT atomiquement.
  - Aucun attribut, écran, table ou nouvelle fonctionnalité métier n'est ajouté.

## DEC-079 — Statuts et transitions d'une demande de visite

- **Date :** 24 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** Les statuts de la demande de visite n'étaient que des propositions, alors que l'unicité de DEC-072 et les filtres d'ADM-05 en dépendent.
- **Décision :**

| Statut | Terminal | Groupe ADM-05 | Transitions possibles |
|---|---|---|---|
| NOUVELLE | non | À traiter | EN_VERIFICATION, ANNULEE |
| EN_VERIFICATION | non | À traiter | ATTENTE_BAILLEUR, REFUSEE, LOGEMENT_INDISPONIBLE, ANNULEE |
| ATTENTE_BAILLEUR | non | En attente | ATTENTE_ETUDIANT, CRENEAU_A_CONVENIR, PLANIFIEE, REFUSEE, LOGEMENT_INDISPONIBLE, ANNULEE |
| ATTENTE_ETUDIANT | non | En attente | ATTENTE_BAILLEUR, CRENEAU_A_CONVENIR, PLANIFIEE, ANNULEE |
| CRENEAU_A_CONVENIR | non | En attente | ATTENTE_BAILLEUR, CLOTUREE, ANNULEE |
| PLANIFIEE | non | Planifiées | CRENEAU_A_CONVENIR, EFFECTUEE, CLOTUREE |
| EFFECTUEE | non | — | CLOTUREE |
| CLOTUREE, ANNULEE, REFUSEE, LOGEMENT_INDISPONIBLE | oui | — | aucune |

- **Règles :** PLANIFIEE exige l'accord des deux parties sur le même créneau (DEC-069). REFUSEE exige une décision de ZEYNA (DEC-053). Après confirmation, l'annulation passe par la médiation (DEC-071). EFFECTUEE est enregistrée par un administrateur (DEC-073).
- **Justification :** reprend les propositions de SPEC-VIS-001, en français comme les autres valeurs des contrats.
- **Livrables concernés :** SPEC-VIS-001, diagramme d'états 06, MPD, contrats Student, Administration et Landlord.

## DEC-080 — Outils de contrat et de validation

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** Le prototype T0 montre que typed-openapi 4.1.0 ferme des objets ouverts et désactive la vérification des types.
- **Décision :** Types par openapi-typescript, client openapi-fetch, validation de l'API par Ajv 2020-12 depuis les contrats. Les dix contrats restent la source unique.
- **Justification :** aucune traduction des schémas, donc aucun écart de sémantique.
- **Livrables concernés :** PLAN-MVP-001, ADR-001, ADR-003, tools/t0.

## DEC-081 — Correction des contrats : Origin et statuts de visite

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** 68 opérations exigeaient du client l'en-tête Origin, que le navigateur interdit au code. Les statuts de visite restaient des chaînes libres malgré DEC-079.
- **Décision :** Origin reste documenté et contrôlé par le serveur, sans être exigé du client. `VisitRequestStatus` énumère les statuts dans les contrats Student, Administration et Landlord. Les statuts des créneaux restent ouverts (OPEN-053).
- **Justification :** le client typé devient utilisable par le front, et les statuts sont vérifiables.
- **Livrables concernés :** les dix contrats, points à arbitrer.

## DEC-082 — Choix physiques du schéma

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Décision :** `NUMERIC(7,2)` pour les surfaces (m²) et l'écart (%), `NUMERIC(6,2)` pour les distances (km) ; `JSONB` pour `dates_utiles` ; UUID générés par PostgreSQL ; profil actif = `ACTIF` ; affectation active = sans date de fin ; annonce publiée = `PUBLIEE`.
- **Livrables concernés :** MPD-MVP-001, src/database/schema.ts.

## DEC-083 — Champs obligatoires des formulaires publics

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Décision :** demande de visite : nom, téléphone, e-mail obligatoires, message facultatif ; inscription étudiant : prénom, nom, e-mail, téléphone, identifiant, mot de passe ; message de contact : nom, téléphone, contenu obligatoires, e-mail facultatif.
- **Justification :** reprend les champs de la maquette ; l'e-mail de la visite est exigé par DEC-005.
- **Livrables concernés :** contrats Student, Authentication et Public ; écrans PUB-03, PUB-05, AUTH-02.

## DEC-084 — Arbitrages : Authentification et identité

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** contrats Authentication, Student, Landlord.

| Point | Décision |
|---|---|
| OPEN-002 | Le personnel se connecte par AUTH-01, avec son identifiant ; la redirection dépend du rôle. |
| OPEN-015 | Adresse inaccessible : aucune récupération automatique ; ZEYNA vérifie par téléphone puis l’étudiant refait une demande. Une vérification rattache toutes les demandes non rattachées de la même adresse. L’e-mail d’un compte n’est pas modifiable en V1.0. |
| OPEN-049 | Champs d’AUTH-02 : prénom, nom, e-mail, téléphone, identifiant, mot de passe, tous obligatoires. Pas de session ouverte à l’inscription. Code e-mail de 6 chiffres. Connexion bloquée 15 minutes après 5 échecs. |
| OPEN-052, OPEN-055 | Prénom, nom et téléphone modifiables (1 à 100 caractères pour les noms) ; e-mail et identifiant en lecture seule. |

## DEC-085 — Arbitrages : Site public et formulaires

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** contrats Public, Student, Landlord ; PUB-03, PUB-05, PRO-01.

| Point | Décision |
|---|---|
| OPEN-012 | Demande de visite : nom, téléphone et e-mail obligatoires, message facultatif. |
| OPEN-050 | Contact : nom, téléphone et message obligatoires, e-mail facultatif, profil ÉTUDIANT, BAILLEUR ou AUTRE. |
| OPEN-051 | Équipements : liste d’au plus 30 libellés de 60 caractères. |
| OPEN-060 | Candidature bailleur : quartier 100 caractères au plus, message 1 000 au plus, nombre de logements entier de 1 à 100. |

## DEC-086 — Arbitrages : Bailleurs et annonces

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** SPEC-PUB, SPEC-PRO-001, MCD, MLD, MPD, contrats Landlord.

| Point | Décision |
|---|---|
| OPEN-003 | Motifs : photos insuffisantes, informations incomplètes, loyer non conforme, droit non justifié, doublon, autre (commentaire obligatoire). |
| OPEN-004 | Suspension et refus suivent DEC-050 à DEC-052. Réactivation par un administrateur avec motif consigné ; notification par e-mail et WhatsApp. |
| OPEN-016 | L’application conserve seulement le résultat du contrôle, la nature des pièces, la date et le contrôleur. La liste juridique des pièces reste à valider. |
| OPEN-017 | Suivi manuel en jours ouvrables du Sénégal, du lundi au vendredi. |
| OPEN-018 | Variantes WebP de 320, 800 et 1 600 px de large. |
| OPEN-019 | Sans référence suffisante, ZEYNA décide et consigne sa justification. L’assiette de la caution est le loyer du bailleur, sous réserve de validation juridique. |
| OPEN-021 | Toute modification d’un champ public crée une version à vérifier ; la version publiée reste visible. |
| OPEN-046 | Le point d’entrée est LOC-03 ; le formulaire reprend PRO-01 prérempli. |
| OPEN-056 | Aucune route de lecture des bâtiments en V1.0 ; les bâtiments déjà liés sont repris depuis les annonces du bailleur. |
| OPEN-057 | Autres disponibilités : 1 à 5 intervalles datés. |
| OPEN-058 | Aucun rapprochement automatique ; ZEYNA relie manuellement les candidatures lors de leur examen. |
| OPEN-059 | À l’acceptation, un lien à usage unique valable 72 heures est envoyé à l’e-mail vérifié de la candidature. Le candidat y choisit identifiant et mot de passe. Une candidature acceptable exige donc un e-mail. La route et la donnée sont à ajouter aux modèles. |

## DEC-087 — Arbitrages : Visites

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** SPEC-VIS-001, contrats Student et Administration.

| Point | Décision |
|---|---|
| OPEN-013 | Relais par téléphone et WhatsApp ; chaque échange utile est consigné. Seules les coordonnées de ZEYNA sont visibles. |
| OPEN-053 | Statuts de demande fixés par DEC-079. Créneaux : PROPOSE, ACCEPTE_BAILLEUR, CONFIRME, REFUSE, ANNULE. |
| OPEN-054 | Autre moment : texte libre de 500 caractères au plus. |

## DEC-088 — Arbitrages : Demande de location et contrat

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** SPEC-LOC, contrats Rental.

| Point | Décision |
|---|---|
| OPEN-022 | Démarche depuis la fiche logement, compte étudiant obligatoire : date d’entrée souhaitée et message. |
| OPEN-023 | Aucune pièce exigée à la soumission ; ZEYNA peut enregistrer celles reçues. |
| OPEN-024 | Valider une demande décline les autres sur le logement et le retire de la recherche ; l’échec de la location le remet en ligne après vérification. |
| OPEN-025 | États : SOUMISE, EN_EXAMEN, COMPLEMENT_DEMANDE, ACCEPTEE, REFUSEE, ANNULEE. ZEYNA décide après avis du bailleur, avec motif. |
| OPEN-026 | Contrat issu d’un modèle versionné, en français ; une modification crée une nouvelle version. Clauses à valider par un juriste. |
| OPEN-027 | Signature hors application ; ZEYNA enregistre la date et le fichier signé. Aucune signature électronique en V1.0. |
| OPEN-028 | Échéances mensuelles, au jour d’entrée convenu ; pas de prorata automatique ; une clôture arrête les échéances futures. |

## DEC-089 — Arbitrages : Finances, caution et sortie (mouvements réels désactivés, DEC-076)

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** SPEC-FIN, SPEC-SORTIE, contrats Finance.

| Point | Décision |
|---|---|
| OPEN-029, OPEN-032 | Saisie par un administrateur : montant, date, mode, référence obligatoire pour le mobile money. Aucune suppression : une correction annule puis recrée. Pas de paiement partiel. |
| OPEN-030 | Reversement après encaissement, saisi avec sa référence ; un échec reste à reverser. |
| OPEN-031 | Marge nulle : le bailleur ou l’étudiant déclare, ZEYNA confirme ; aucun mouvement d’encaissement. |
| OPEN-033 | Proposition du bailleur avec motif et justificatif ; l’étudiant a 7 jours pour répondre ; décision motivée de ZEYNA. |
| OPEN-034 | Sortie constatée par ZEYNA ; restitution après décision sur les retenues et réception de la remise. |

## DEC-090 — Arbitrages : Réclamations et tableau de bord

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** SPEC-ADM, contrats Complaints et Administration.

| Point | Décision |
|---|---|
| OPEN-035 | États : OUVERTE, EN_COURS, RESOLUE ; « clôturer sans suite » exige un motif ; pas de réouverture, une nouvelle réclamation est créée. |
| OPEN-036 | Saisie par ZEYNA ; canal WhatsApp, téléphone ou formulaire, sans valeur par défaut. |
| OPEN-037 | Pièces importées par ZEYNA : PDF, JPG ou PNG, 5 Mo au plus, accès administrateur. |
| OPEN-047 | Un compteur « à traiter » ne compte que les dossiers attendant une action de ZEYNA ; priorité au plus ancien. |

## DEC-091 — Arbitrages : Interface et exploitation

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Justification :** solution la plus simple compatible avec la maquette et les décisions antérieures.
- **Livrables concernés :** contrats Notifications, maquette.

| Point | Décision |
|---|---|
| OPEN-009, OPEN-043 | Le back-office est complet sur ordinateur ; tablette et mobile reprennent les écrans existants. |
| OPEN-044 | Les enchaînements suivent les cas d’utilisation ; liens du prototype à compléter. |
| OPEN-048 | Les liens de menu sans écran sont retirés de la V1.0. |
| OPEN-020 | Aucune purge automatique en V1.0 ; accès limité aux administrateurs. Durées à fixer avec un juriste avant production. |
| OPEN-061 | Le test d’un modèle utilise des valeurs d’aperçu saisies. |
| OPEN-062 | Export CSV par une route dédiée, avec les filtres affichés et contacts masqués. |

## DEC-092 — Corrections : motifs de refus, notifications et statuts

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** La relecture de SPEC-ANN-001 montre que DEC-086 énonçait des motifs différents de ceux de la maquette.
- **Décision :** les motifs de refus d'annonce sont les huit motifs de SPEC-ANN-001, section 6.2 (remplace la ligne OPEN-003 de DEC-086). Le refus est notifié par e-mail et WhatsApp. Les statuts d'annonce sont ceux de SPEC-ANN-001, section 10. Un créneau remplacé ou sans objet prend le statut CADUC, en complément de DEC-087.
- **Livrables concernés :** SPEC-ANN-001, SPEC-VIS-001, modèles et contrats.

## DEC-093 — Statuts de la location, du contrat et des flux

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** DEC-088 et DEC-089 ne nommaient pas les états que les écrans et les contrats doivent partager.
- **Décision :** les statuts de la location, du contrat, des échéances, des mouvements, des retenues et de la sortie sont ceux de SPEC-LOC-003, SPEC-LOC-004 et SPEC-FIN-001 version 2.0. Le contrat signé et les sommes d'entrée réglées sont exigés avant la confirmation d'entrée. La caution restituée se calcule sur la part réellement encaissée.
- **Justification :** éviter une entrée sans contrat ni paiement, et la restitution d'une somme jamais reçue.
- **Livrables concernés :** spécifications, modèles, contrats Rental et Finance.

## DEC-094 — Réclamations, demandes bailleur, notifications et pilotage

- **Date :** 25 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** Plusieurs parcours promettaient des messages qu'aucun modèle ne portait, et des états restaient sans nom.
- **Décision :** six modèles de notification s'ajoutent à ceux de DEC-074 (quinze actifs) ; code et lien d'activation sont hors catalogue. Types et statuts des réclamations, statuts de la demande bailleur et calculs du tableau de bord sont ceux des spécifications version 2.0. L'e-mail de PRO-01 devient obligatoire.
- **Justification :** chaque message annoncé doit avoir un modèle, et l'activation exige une adresse.
- **Livrables concernés :** SPEC-ADM-001, SPEC-ADM-002, SPEC-PRO-001, SPEC-NOT-001, SPEC-AVIS-001, UML, modèles, contrats, maquette ADM-07 et PRO-01.

## DEC-095 — Compléments des modèles

- **Date :** 26 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** DEC-086, DEC-088 et DEC-089 exigent des données absentes des modèles.
- **Décision :** ajouter la relation JETON_ACTIVATION (53 relations), `demande_location.message`, `retenue_caution.reponse_etudiant` et `date_reponse_etudiant`.
- **Justification :** activation d'un bailleur sans compte, message de la demande et réponse de l'étudiant à une retenue.
- **Livrables concernés :** MCD, MLD, MPD, UML, contrats.

## DEC-096 — Contrats : routes, statuts et exemples

- **Date :** 26 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** Des décisions n'avaient aucune route et la plupart des statuts étaient du texte libre.
- **Décision :** ajouter les routes d'activation, de suivi étudiant, de paiement direct, de réponse à une retenue, de signature, d'annulation, de sortie, de pièces et d'export ; fixer les statuts (MPD section 14) ; chaque requête et réponse JSON porte un exemple, qui sert de données de simulation au front.
- **Livrables concernés :** les dix contrats, MPD.

## DEC-097 — Mot de passe oublié et champs de profil

- **Date :** 26 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** La maquette proposait un mot de passe oublié, un champ mot de passe au profil, une suppression de compte et des champs de profil bailleur sans règle ni route.
- **Décision :** réinitialisation par code e-mail à partir de l'identifiant, avec les règles de validité, d'essais et de renvoi de DEC-007 et DEC-008 ; la réponse ne révèle pas si le compte existe ; toutes les sessions sont révoquées après le changement. Le changement depuis le profil utilise ce même parcours. La suppression de compte en libre-service et les champs « Vous êtes », « Quartier principal » et « Moyen préféré » du profil bailleur sont retirés de la V1.0.
- **Justification :** un accès perdu doit pouvoir être rétabli ; aucune donnée ni règle n'existe pour les autres éléments.
- **Livrables concernés :** contrat Authentication, MLD (`finalite`), AUTH-01, AUTH-03, AUTH-04, LOC-03, BAI-05.

## DEC-098 — Répartition : le front d'abord

- **Date :** 26 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet
- **Décision :** T0 et T1 sont traités en entier. Ensuite le porteur du projet réalise uniquement le front, sur les données simulées issues des contrats ; le coéquipier réalise le backend. L'intégration vient après.
- **Livrables concernés :** PLAN-MVP-001, apps/web.

## DEC-099 — E-mail facultatif pour une demande de visite

- **Date :** 29 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Porteur du projet (maquette PUB-03 v2)
- **Contexte :** La maquette mise à jour présente l'e-mail comme facultatif, contrairement à DEC-083.
- **Décision :** nom et téléphone obligatoires ; e-mail et message facultatifs. Remplace DEC-083 sur ce point.
- **Conséquences :** une demande sans e-mail ne peut pas être rattachée plus tard à un compte par le code de DEC-005 ; ZEYNA la suit par téléphone ou WhatsApp.
- **Livrables concernés :** contrat Student, SPEC-VIS-001, modèles (e-mail de la demande facultatif), PUB-03.

## DEC-100 — Demande de location et lecture de la location par l'étudiant

- **Date :** 30 décembre 2026
- **Statut :** Acceptée
- **Décideur :** Claude, par délégation du porteur du projet
- **Contexte :** La demande exigeait un identifiant de logement que le site public ne fournit pas, et aucune route ne permettait à l'étudiant de lire sa location (LOC-09).
- **Décision :** la demande porte `annonceId` ; ajouter `GET /etudiant/location` et `GET /etudiant/location/contrat`.
- **Justification :** ne pas exposer d'identifiant interne et fournir les données de la maquette.
- **Livrables concernés :** contrats Rental et Student.
