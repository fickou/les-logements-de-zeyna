# Revue transversale des contrats OpenAPI — MVP V1.0

**Référence :** REV-API-001  
**Version :** 1.0  
**Date :** 23 décembre 2026  
**Statut :** Revue structurelle, lint OpenAPI et génération des déclarations de types terminés le 23 décembre 2026  
**Périmètre :** les dix contrats de `docs/04-api/`  
**Références :** PLAN-MVP-001, MCD-MVP-002 v3.9, MLD-MVP-001 v0.12, MPD-MVP-001 v1.0, DEC-063 à DEC-077 et décisions propres aux domaines.

---

## 1. Objet de la revue

Cette revue vérifie la cohérence transversale des dix contrats OpenAPI du MVP V1.0 avant leur utilisation pour générer le client TypeScript et commencer l'implémentation.

Elle porte sur :
- la présence et la version OpenAPI des dix contrats ;
- l'unicité des opérations et l'absence de collisions méthode/route ;
- la résolution des références internes aux composants ;
- les conventions communes de préfixe, format JSON, erreurs et pagination ;
- la cohérence des contrôles de session, CSRF et origine sur les mutations ;
- le respect de la séparation des domaines et des règles métier déjà décidées ;
- les points qui restent à arbitrer avant la stabilisation finale du client généré.

Cette revue est structurelle et documentaire. Elle ne remplace pas une validation formelle par un parseur OpenAPI ni les tests d'intégration.

## 2. Inventaire des contrats

Les dix fichiers utilisent OpenAPI 3.1.0 et le préfixe serveur `/api/v1`.

| Domaine | Fichier | Chemins | Opérations |
|---|---|---:|---:|
| Public | `public.openapi.yaml` | 4 | 4 |
| Authentication | `authentication.openapi.yaml` | 5 | 6 |
| Student | `student.openapi.yaml` | 9 | 10 |
| Landlord | `landlord.openapi.yaml` | 19 | 22 |
| LandlordApplication | `landlord-application.openapi.yaml` | 3 | 3 |
| Administration | `admin.openapi.yaml` | 23 | 23 |
| Rental | `rental.openapi.yaml` | 12 | 12 |
| Finance | `finance.openapi.yaml` | 7 | 7 |
| Complaints | `complaints.openapi.yaml` | 7 | 8 |
| Notifications | `notifications.openapi.yaml` | 10 | 10 |
| **Total** | **10 contrats** | **99** | **105** |

Le nombre d'opérations peut être supérieur au nombre de chemins lorsqu'un même chemin expose plusieurs méthodes HTTP.

## 3. Résultats des contrôles structurels

| Contrôle | Résultat |
|---|---|
| Version OpenAPI | 10/10 en 3.1.0 |
| Lint Redocly CLI (`lint --extends minimal`) | 10/10 validés le 23 décembre 2026 |
| Préfixe serveur | 10/10 en `/api/v1` |
| Identifiants `operationId` uniques dans chaque contrat | Conforme |
| Identifiants `operationId` uniques entre les contrats | Conforme |
| Collision méthode + route entre contrats | Aucune détectée |
| Références internes `$ref` vers schemas, parameters, headers et responses | Toutes résolues |
| Média d'erreur `application/problem+json` | Présent dans les dix contrats |
| Pagination standard | Définie dans les domaines qui exposent des listes paginées |
| Références à un composant `allOf` nécessitant une vérification particulière | Aucune dans les contrats revus |

La vérification des références couvre les composants déclarés dans chaque fichier ; elle ne vérifie pas les règles sémantiques complètes du standard OpenAPI.

## 4. Sécurité transversale

### 4.1 Sessions et CSRF

Les contrats authentifiés utilisent le cookie `__Host-zeyna_session`, conformément à DEC-077 et au plan d'architecture. Les mutations authentifiées exigent le jeton `X-CSRF-Token` et l'en-tête `Origin`.

Sur les 68 opérations de mutation recensées :
- 65 déclarent une session dans leur exigence de sécurité ; chacune exige également `csrfToken` ;
- trois opérations ne requièrent pas de session : inscription étudiant, ouverture de session et création d'un message public ; chacune vérifie `Origin` ;
- la création d'une demande de visite accepte un parcours anonyme ou authentifié ; la branche authentifiée exige le cookie de session et le jeton CSRF, et la route contrôle également `Origin`.

Le contrat Public ne déclare pas de cookie de session global, ce qui est cohérent avec ses routes publiques. Le domaine Student garde l'accès optionnel à la session sur le dépôt initial d'une demande de visite conformément aux décisions applicables.

### 4.2 Autorisations métier

Les routes `/admin/*` restent réservées aux comptes ayant une affectation ADMINISTRATEUR active. Les routes `/bailleur/*` et `/etudiant/*` contrôlent le profil actif et l'appartenance de la ressource. L'auteur des opérations sensibles est déterminé par la session et non par une valeur arbitraire du client.

Les contrôles d'autorisation restent à vérifier par des tests négatifs et d'intégration lors de l'implémentation.

## 5. Cohérence des conventions API

Les dix contrats suivent les conventions du plan :
- JSON UTF-8 pour les données, hors routes de fichier explicitement définies ;
- dates civiles `YYYY-MM-DD` ;
- instants ISO 8601 avec fuseau explicite ;
- montants en chaînes décimales entières FCFA ;
- pagination `page` / `pageSize` avec une limite maximale de 100 lorsqu'une liste est paginée ;
- erreurs basées sur RFC 9457 avec `application/problem+json` ;
- validation des entrées par les schémas Zod prévus dans l'architecture ;
- opérations multi-écritures atomiques lorsqu'elles représentent une action métier unique.

Les contrats conservent les formats binaires uniquement sur les parcours déjà spécifiés (photos, documents autorisés et PDF). La présence d'une entité de pièce dans le MLD ne vaut pas autorisation de dépôt ou de consultation : les points ouverts correspondants restent prioritaires.

## 6. Séparation des domaines et règles métier structurantes

Aucune collision méthode/route n'a été détectée entre les dix contrats. Les commandes métiers sont placées dans leur domaine propriétaire :
- Administration expose les outils transversaux et les commandes de modération/visites, sans dupliquer Rental, Finance, Complaints ou Notifications.
- Rental gère les demandes de location, les locations, les contrats et les échéances de loyer ; Finance porte les mouvements et les cautions.
- Complaints conserve la saisie manuelle par ZEYNA ; aucune création publique ni pièce non arbitrée n'est ajoutée.
- Notifications conserve la différence entre événement métier, notification logique et tentative technique.

Les règles spécifiques suivantes restent explicites :
- les échanges étudiant–bailleur passent par ZEYNA ;
- le loyer à marge nulle est payé directement au bailleur et n'est pas un encaissement ZEYNA ;
- la caution passe toujours par ZEYNA dans le parcours cible et sa marge est séparée de la caution de base ;
- aucune opération réelle de fonds n'est activée en production avant validation écrite d'OPEN-045 ;
- les notifications n'utilisent que WhatsApp et e-mail, sans SMS, sans relance automatique et sans reprise automatique ;
- le modèle « Visite effectuée » reste désactivé.

## 7. Points encore ouverts

La validation des dix contrats ne clôt pas les arbitrages métier. Les éléments ci-dessous restent à traiter avant de stabiliser entièrement les parcours ou les clients générés :

| Référence | Domaine | Conséquence |
|---|---|---|
| OPEN-012, OPEN-015, OPEN-020 | Public, Student, données et identité | Formulaires, rattachement e-mail, conservation et accès |
| OPEN-016 à OPEN-021 | Landlord et modération | Justificatifs, délais, photos, contrôle du prix et versions |
| OPEN-022 à OPEN-028 | Rental | Demande, pièces, décisions, contrat, signature et échéancier |
| OPEN-019, OPEN-029 à OPEN-034, OPEN-045 | Finance | Régime de caution, preuves, mouvements, retenues et prérequis réglementaire |
| OPEN-035 à OPEN-037 | Complaints | Cycle de vie, réception et pièces éventuelles |
| OPEN-043, OPEN-044, OPEN-047, OPEN-048 | Interface et navigation | Couverture responsive, liens et indicateurs du tableau de bord |
| OPEN-049 | Authentication | Champs d'inscription et autres paramètres encore non décidés |
| OPEN-050, OPEN-051 | Public | Formulaire de contact et structure des caractéristiques d'annonce |
| OPEN-052 à OPEN-054 | Student | Profil, statuts de visite et saisie des autres disponibilités |
| OPEN-055 à OPEN-057 | Landlord | Profil, sélection des bâtiments et disponibilités |
| OPEN-058 à OPEN-060 | LandlordApplication | Identité et activation des candidatures sans compte |
| OPEN-061, OPEN-062 | Notifications | Variables de test et méthode d'export du journal |

Les points ouverts doivent être résolus dans leurs domaines respectifs, sans ajout implicite au périmètre MVP V1.0.

## 8. Résultats du lint OpenAPI et de la génération des types

Les contrôles suivants ont été exécutés le 23 décembre 2026 depuis la racine du dépôt.

### 8.1 Lint des dix contrats

Commande exécutée :

```powershell
npx --yes @redocly/cli@latest lint --extends minimal $files
```

Résultat : les dix fichiers ont été validés, dont `finance.openapi.yaml` après correction de ses deux erreurs YAML. La commande s'est terminée sur le message de succès Redocly : `Woohoo! Your API descriptions are valid.`

### 8.2 Génération des déclarations TypeScript

La commande `openapi-typescript@latest` a généré les dix fichiers suivants sans erreur : `admin.d.ts`, `authentication.d.ts`, `complaints.d.ts`, `finance.d.ts`, `landlord-application.d.ts`, `landlord.d.ts`, `notifications.d.ts`, `public.d.ts`, `rental.d.ts` et `student.d.ts`.

Les fichiers ont été créés dans le répertoire temporaire local `%TEMP%\\zeyna-openapi-preview`. Ils ne sont pas versionnés dans le dépôt.

**Portée de ces résultats :** Redocly confirme que les descriptions OpenAPI passent le lint exécuté. `openapi-typescript` produit des déclarations de types à partir des contrats ; il ne génère pas à lui seul un client HTTP, des validateurs Zod à l'exécution ni des tests d'intégration. La génération ne clôt pas les points métier ouverts.

### 8.3 Vérifications restant à effectuer avant l'implémentation

1. Relire les types générés, en particulier les montants FCFA, les dates civiles, les erreurs et les réponses des opérations.
2. Le principe de génération est arrêté : les dix contrats OpenAPI versionnés sont la source contractuelle unique ; le client TypeScript frontend et les schémas Zod backend doivent être dérivés de ces mêmes fichiers. Le candidat `typed-openapi` doit encore passer un prototype T0 : compatibilité avec les constructions utilisées, paramètres, corps JSON/multipart, erreurs, sécurité/CSRF et sémantique `additionalProperties` (valeur OpenAPI par défaut `true` lorsqu'elle est omise).
3. Vérifier chaque lot contre ses spécifications, le MCD/MLD/MPD et les écrans Figma ; résoudre ou exclure explicitement les points ouverts bloquants pour ce lot.
4. Faire approuver tout changement de contrat avant son implémentation par les responsables backend et frontend.

Aucune implémentation applicative, migration, dépendance ou modification du modèle de données n'a été réalisée par ces contrôles.

## 9. Conclusion

Les dix domaines API ont chacun un contrat de référence approuvé. La revue structurelle ne met en évidence aucune collision de route, aucun identifiant d'opération dupliqué ni aucune référence interne non résolue. Le lint Redocly des dix fichiers et la génération des dix déclarations de types TypeScript ont également réussi le 23 décembre 2026. Les fichiers générés restent temporaires et ne constituent pas encore un client HTTP intégré au dépôt.

**État : contrats approuvés, lintés et types prévisualisés. La source contractuelle unique OpenAPI est retenue. Avant T3/T13, le prototype du générateur OpenAPI → client TypeScript + validateurs Zod doit réussir, les types générés doivent être relus et les points ouverts bloquants du lot doivent être résolus ou explicitement exclus.**
