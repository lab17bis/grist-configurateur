# Journal des modifications

## Version 2, 2026-12-23

- Version 2 : une nouvelle adresse, `v2/`. La version 1 reste en service, inchangée. Pour changer, remplacez `v1` par `v2` dans l'adresse du widget ; tables et réglages sont repris tels quels.
- Les widgets installés sont en version 2. Les vues déjà posées ne changent pas.

## 2026-12-23

- Chaque carte dit ce que l'installation crée dans un document vide (tables, règles d'accès).
- Badge « Déjà dans ce document » quand une vue utilise déjà le widget.
- Démonstrations du questionnaire et du portail.
- Thème sombre selon le choix fait dans les widgets.

## 2026-12-22 (corrections issues de l'audit)
- Plusieurs vues du document utilisent le configurateur : il demande dans quelle page installer le widget, au lieu de renoncer.
- Documentation du fonctionnement mise à jour.
- Publication : contrôle rapide des pages (`tests/test_fumee.py`), étiquette à chaque version stable (`outils/publier-version.sh`) et retour arrière (`outils/revenir-version.sh`).

## 2026-12-14 (nouveaux widgets)
- Deux widgets ajoutés à la liste : le suivi budgétaire (grist-budget, catégorie Suivre) et les accès et droits (grist-acces, catégorie Faciliter).

## 2026-12-14 (page de réglage)
- Correctif : le graphique et le catalogue s'installaient sur leur page de lecture. Ils s'installent maintenant sur leur éditeur (`editeur.html`), comme le prévoient leurs README : la vue s'ouvre sur les réglages, puis peut être basculée en page d'usage depuis l'onglet *Publication*. Les vues déjà installées gardent leur adresse : pour obtenir l'éditeur, remplacez l'adresse de la vue par `…/grist-graphique/v1/editeur.html` (ou `…/grist-catalogue/v1/editeur.html`).
- `widgets.json` : champ facultatif `demo`, l'adresse de démonstration ouverte hors de Grist quand la page de réglage n'en montre pas (graphique et catalogue : `?demo`).
- Nouveau test `tests/test_configurateur.py` (adresse installée dans la vue, liens de démonstration).

## 2026-12-09 (espacement et débordements)
- Mise en page : correction d'un défaut qui collait ou faisait chevaucher les champs, cases à cocher et boutons. Dans un volet repliable (`<details>`), Chrome récent faisait déborder chaque champ de 2 rem sur son voisin ; les champs gardent maintenant leur largeur. Les cases à cocher qui se suivent, un champ suivi d'un bouton et les grilles de champs ont un espacement régulier (fichier partagé `commun/espacement.css`).
- Écrans étroits (520 px et moins) : plus de défilement horizontal de la page ; les onglets de la barre passent sur leur propre ligne et défilent, les tableaux défilent dans leur cadre.


## 2026-12-02 (catégories par usage)
- La liste des widgets est rangée en huit catégories d'usage (Suivre, Documenter, Décider, Collecter, Valoriser, Visualiser, Organiser, Faciliter) à la place des quatre familles. Une seule grille, ordonnée par catégorie, avec la catégorie rappelée sur chaque carte. `widgets.json` : la clé `familles` devient `categories` et le champ `famille` devient `categorie`. L'adresse du configurateur ne change pas. Correctif : la pastille de catégorie ne s'étire plus dans les cartes de hauteur inégale.

## 2026-11-28 (renommage)
- Le dépôt grist-widgets devient grist-configurateur, et le « lanceur » devient le « configurateur » (fichiers js/configurateur.js et css/configurateur.css comprises). Nouvelle adresse : https://lab17bis.github.io/grist-configurateur/v1/ (l'ancienne adresse ne répond plus : remplacez-la dans les vues Grist qui l'utilisaient).

## 2026-11-28 (première version)
- Configurateur : une seule adresse dans Grist, liste des onze widgets du Lab 17 bis par famille, le widget choisi remplace le configurateur dans la vue (adresse et accès complet). Hors de Grist, liens vers les démonstrations.
