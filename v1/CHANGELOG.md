# Journal des modifications

## 2026-12-02 (catégories par usage)
- La liste des widgets est rangée en huit catégories d'usage (Suivre, Documenter, Décider, Collecter, Valoriser, Visualiser, Organiser, Faciliter) à la place des quatre familles. Une seule grille, ordonnée par catégorie, avec la catégorie rappelée sur chaque carte. `widgets.json` : la clé `familles` devient `categories` et le champ `famille` devient `categorie`. L'adresse du configurateur ne change pas. Correctif : la pastille de catégorie ne s'étire plus dans les cartes de hauteur inégale.

## 2026-11-28 (renommage)
- Le dépôt grist-widgets devient grist-configurateur, et le « lanceur » devient le « configurateur » (fichiers js/configurateur.js et css/configurateur.css comprises). Nouvelle adresse : https://lab17bis.github.io/grist-configurateur/v1/ (l'ancienne adresse ne répond plus : remplacez-la dans les vues Grist qui l'utilisaient).

## 2026-11-28 (première version)
- Configurateur : une seule adresse dans Grist, liste des onze widgets du Lab 17 bis par famille, le widget choisi remplace le configurateur dans la vue (adresse et accès complet). Hors de Grist, liens vers les démonstrations.
