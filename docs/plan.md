# Plan du lot 1 : consulter un logement et demander une visite

Statut : contrat (T1) rédigé, à relire avant le code.

Sources : README du dépôt (copie du 21/12/2026) et maquette Figma, page « 03 — Mobile ».
La spécification `processus-demande-visite.md` et le journal des décisions n’ont pas été lus : les comparer à ce plan avant de coder.

## 1. Périmètre

Inclus :
- catalogue et détail des logements publiés (PUB-02, PUB-03) ;
- demande de visite par un visiteur non connecté (`DEC-004`) et écran de confirmation (LOC-00) ;
- connexion du personnel ZEYNA et liste des demandes reçues (ADM-05).

Exclu : comptes étudiants et rattachement par code (`DEC-005` à `DEC-010`, lot 2), créneaux, avis, espace bailleur, publication d’annonce, location, contrat, paiements.
Les logements sont chargés par un script de données de démonstration.

## 2. Choix techniques

La pile et ses raisons sont dans `docs/adr/ADR-001-pile-technique.md`. Le contrat est dans `docs/openapi.yaml`.

### Indépendance du front

- `apps/web` et `apps/api` n’importent rien l’un de l’autre : leur seul lien est le contrat.
- Le front appelle l’API avec `openapi-fetch`, typé à partir du contrat.
- En mode mock, MSW intercepte les requêtes HTTP dans le navigateur, côté serveur Next.js et dans les tests.
- `NEXT_PUBLIC_API_MODE=mock|http`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_MOCK_SCENARIO=normal|vide|erreur|lent`.
- En mode `http`, CORS limité à l’origine du front, avec cookies, sur des sous-domaines d’un même domaine.

## 3. Modèle de données

**Logement** : `id`, `slug` (unique), `titre`, `type` (CHAMBRE, STUDIO, APPARTEMENT), `zone`, `description`, `caracteristiques` (texte[]), `loyerMensuel`, `caution` (entiers, FCFA), `charges`, `dureeMinMois`, `disponibleLe`, `statut` (BROUILLON, PUBLIE, INDISPONIBLE), `creeLe`.

**Photo** : `id`, `logementId`, `url`, `texteAlternatif`, `ordre`.

**DemandeVisite** : `id`, `reference` (unique, ex. ZY-0412), `logementId`, `nom`, `telephone` (E.164), `email`, `message` (facultatif), `statut` (RECUE), `creeLe`.

**Personnel** : `id`, `email` (unique), `motDePasseHache` (argon2id).

Un logement a plusieurs photos et plusieurs demandes. Aucune donnée du bailleur n’est exposée (`DEC-002`).

## 4. Contrat d’API (préfixe `/api/v1`)

| Méthode et route | Entrée | Réponse | Erreurs |
|---|---|---|---|
| `GET /logements` | `zone`, `type`, `loyerMax`, `disponibleAvant`, `page` | `{items, page, total}`, 12 par page | 400 |
| `GET /logements/{slug}` | | détail avec photos | 404 |
| `POST /logements/{slug}/demandes-visite` | `nom`, `telephone`, `email`, `message?` | 201 `{reference, logement, message}` | 400, 404, 429 |
| `POST /admin/session` | `email`, `motDePasse` | 204 et cookie | 401, 429 |
| `DELETE /admin/session` | | 204 | 401 |
| `GET /admin/demandes-visite` | `page` | `{items, page, total}`, plus récentes d’abord | 401 |

Format d’erreur : `{code, message, champs?: {nomDuChamp: message}}`.

Validation : `nom` de 2 à 100 caractères, `telephone` mobile sénégalais (9 chiffres commençant par 7, `+221` accepté), `email` valide de 254 caractères au plus, `message` de 1 000 caractères au plus.

Seuls les logements `PUBLIE` sont visibles et acceptent une demande, sinon 404.

## 5. Tâches ordonnées

T1 d’abord. Ensuite, les pistes back (B) et front (F) avancent en parallèle.

| # | Qui | Tâche | Critères d’acceptation |
|---|---|---|---|
| T1 | architecte | `openapi.yaml` avec un exemple par réponse, et ADR | Le fichier passe la validation OpenAPI 3.1 |
| B1 | dev-backend | Socle API, Docker Compose, `.env.example` | La base et l’API démarrent sans le front ; aucun secret versionné |
| B2 | dev-backend | Schéma Prisma, migrations, données de démonstration | Migration et chargement réussissent sur une base vide |
| B3 | dev-backend | Lecture des logements | Filtres combinables ; un logement non publié donne 404 ; aucune donnée bailleur |
| B4 | dev-backend | Création de demande | Référence unique, même en envois simultanés ; champ invalide : 400 avec son nom ; excès : 429 |
| B5 | dev-backend | Session et liste du personnel | Sans session : 401 ; mot de passe haché ; réponses conformes au contrat |
| F1 | dev-frontend | Socle web, types générés et mocks MSW | Le web démarre, se compile et se teste sans API ni base ; MSW fonctionne aussi au rendu serveur |
| F2 | dev-frontend | Catalogue et détail | Conforme à la maquette à 390 px ; états chargement, vide et erreur visibles en mode mock |
| F3 | dev-frontend | Formulaire « Demander une visite » et confirmation | Champ e-mail présent ; erreurs sous chaque champ ; saisie conservée après échec ; pas de double envoi |
| F4 | dev-frontend | Connexion et liste du personnel | Redirection vers la connexion sans session |
| I1 | testeur | Intégration en mode `http` | Le parcours complet réussit avec la vraie API, sans modifier les écrans |

La confirmation du lot 1 ne montre pas les boutons de création de compte et de connexion étudiant (lot 2).

## 6. Questions ouvertes

| Question | Proposition par défaut |
|---|---|
| E-mail obligatoire dans la demande ? | Oui, car `DEC-005` envoie le code à cette adresse |
| Numéros étrangers acceptés ? | Non au lot 1 |
| Deux demandes identiques (même e-mail, même logement) ? | Acceptées et visibles par le personnel |
| Durée de conservation des données des visiteurs ? | À fixer avant la mise en production, avec avis juridique |
| Comment le personnel est-il prévenu d’une demande ? | Liste seulement au lot 1 |
