# Méthode de contribution

## Principes

1. Ne pas passer à l'étape suivante tant que les livrables structurants de l'étape courante ne sont pas relus et validés.
2. Les décisions métier et architecturales doivent être traçables.
3. Les contrats OpenAPI sont conçus et revus avant l'implémentation des endpoints concernés.
4. Les migrations de base de données sont versionnées ; aucune modification manuelle non traçable du schéma partagé.
5. Les règles d'accès sont appliquées et testées côté backend. Masquer un élément d'interface ne constitue pas une autorisation.
6. Les secrets, fichiers `.env` réels, clés privées et données personnelles ne sont jamais commités.

## Workflow Git

- `main` contient les livrables validés.
- Les changements sont réalisés dans des branches courtes, par exemple `docs/functional-analysis` ou `feat/property-search`.
- Les commits suivent la convention Conventional Commits : `docs:`, `feat:`, `fix:`, `test:`, `refactor:`, `chore:`.
- Une Pull Request décrit le besoin, les changements, les tests ou vérifications, les décisions touchées et les éventuels points ouverts.
- La fusion nécessite une revue et le passage des contrôles automatisés définis pour le dépôt.

## Validation documentaire

Une spécification est prête lorsqu'elle est cohérente avec Figma, les règles métier, les modèles concernés et les autres documents du projet. Les hypothèses doivent être identifiées comme telles et ne doivent pas être présentées comme des décisions.
