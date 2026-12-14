# grist-configurateur

> **Une seule adresse pour tous les widgets Grist du Lab 17 bis.** Dans une vue Grist, ce configurateur affiche la liste des widgets, au Système de design de l'État (DSFR). Vous en choisissez un : il prend la place du configurateur dans la vue, comme si vous aviez saisi son adresse vous-même.

Adresse à retenir (version stable) : `https://lab17bis.github.io/grist-configurateur/v1/`

Ouverte hors de Grist, la même adresse présente les widgets et ouvre leurs démonstrations, avec des données fictives.

## À quoi ça sert

Chaque widget du Lab a sa propre adresse (`…/grist-reunion/v1/`, `…/grist-carte/v1/`…). Le configurateur évite de les chercher : la personne qui monte un document Grist n'a plus qu'une adresse à connaître. Les personnes qui utilisent ensuite le document ne voient jamais le configurateur : la vue porte directement le widget choisi.

| Catégorie (usage principal) | Widgets |
| --- | --- |
| Suivre | Management visuel, suivi de projets, suivi budgétaire |
| Documenter | Réunions |
| Décider | Consultation |
| Collecter | Questionnaire (éditeur) |
| Valoriser | Catalogue |
| Visualiser | Graphiques et tableaux de bord, carte |
| Organiser | Graphe et organigramme, annuaire |
| Faciliter | Portail, accès et droits |

La liste est rangée par catégorie, chaque carte rappelle la sienne.

## L'utiliser

1. Dans un document Grist, ajoutez une page ou une vue **Personnalisé**, choisissez *URL personnalisée* et saisissez `https://lab17bis.github.io/grist-configurateur/v1/`.
2. Accordez l'**accès complet au document** (panneau de droite, *Accès*). Le configurateur en a besoin pour modifier sa propre vue.
3. Cliquez sur **Utiliser ce widget** sous le widget voulu. La vue se recharge avec le widget, qui propose ensuite sa propre installation.

**Changer de widget** : dans le panneau de la vue (*Widget personnalisé*), remplacez l'adresse par celle du configurateur, puis choisissez un autre widget. Les tables créées par le premier widget restent dans le document.

## Comment ça marche

Le configurateur ne met pas de cadre dans un cadre et n'ajoute rien au document. Au clic, il :
1. pose une option temporaire sur sa vue (un jeton), pour la reconnaître ;
2. relit les vues du document et retrouve celle qui porte ce jeton ;
3. remplace l'adresse de cette vue par celle du widget choisi, avec l'accès complet, et efface ses options.

Grist recharge alors la vue avec le widget. Si la modification échoue (droits insuffisants, vue introuvable), le configurateur affiche l'adresse du widget à coller à la main.

**Droits** : modifier une vue demande de pouvoir modifier la structure du document (propriétaire, ou éditeur sans règle d'accès contraire).

**Liste des widgets** : `widgets.json` (nom, catégorie, description, adresse de la version stable `/v1/` ; la page de réglage quand le widget en a une, par exemple `editeur.html`, et une adresse de démonstration facultative pour l'ouverture hors de Grist). Seules les adresses `https://lab17bis.github.io/` sont acceptées.

## Le reprendre et l'adapter

- **L'héberger chez vous** : copiez le dépôt (*Fork*), activez GitHub Pages, puis modifiez `widgets.json` (et la vérification d'adresse dans `js/configurateur.js` si vos widgets sont ailleurs). Aucune compilation.

| Fichier | Rôle |
| --- | --- |
| `index.html`, `js/configurateur.js`, `css/configurateur.css` | Le configurateur |
| `widgets.json` | La liste des widgets proposés |
| `vendor/dsfr/` | Système de design de l'État |
| `outils/figer-version.sh` | Copie la version en cours dans `vN/` |

## Licence

MIT. Système de design de l'État : licence du DSFR.
