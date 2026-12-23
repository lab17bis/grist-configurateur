# grist-configurateur

> **Une seule adresse pour tous les widgets Grist du Lab 17 bis.** Dans une vue Grist, ce configurateur affiche la liste des widgets, au Système de design de l'État (DSFR). Vous en choisissez un : il prend la place du configurateur dans la vue, comme si vous aviez saisi son adresse vous-même.

Adresse à retenir (version stable) : `https://lab17bis.github.io/grist-configurateur/v2/`

Ouverte hors de Grist, la même adresse présente les widgets et ouvre leurs démonstrations, avec des données fictives.

## À quoi ça sert

Chaque widget du Lab a sa propre adresse (`…/grist-reunion/v2/`, `…/grist-carte/v2/`…). Le configurateur évite de les chercher : la personne qui monte un document Grist n'a plus qu'une adresse à connaître. Les personnes qui utilisent ensuite le document ne voient jamais le configurateur : la vue porte directement le widget choisi.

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

1. Dans un document Grist, ajoutez une page ou une vue **Personnalisé**, choisissez *URL personnalisée* et saisissez `https://lab17bis.github.io/grist-configurateur/v2/`.
2. Accordez l'**accès complet au document** (panneau de droite, *Accès*). Le configurateur en a besoin pour modifier sa propre vue.
3. Cliquez sur **Utiliser ce widget** sous le widget voulu. La vue se recharge avec le widget, qui propose ensuite sa propre installation.

**Changer de widget** : dans le panneau de la vue (*Widget personnalisé*), remplacez l'adresse par celle du configurateur, puis choisissez un autre widget. Les tables créées par le premier widget restent dans le document.

## Comment ça marche

Le configurateur ne met pas de cadre dans un cadre et n'ajoute rien au document. Au clic, il :
1. cherche dans le document les vues qui portent sa propre adresse ;
2. s'il y en a plusieurs, demande dans quelle page installer le widget ;
3. remplace l'adresse de cette vue par celle du widget choisi, avec l'accès complet, et efface ses options.

Grist recharge alors la vue avec le widget. Si la modification échoue (droits insuffisants, vue introuvable), le configurateur affiche l'adresse du widget à coller à la main.

**Droits** : modifier une vue demande de pouvoir modifier la structure du document (propriétaire, ou éditeur sans règle d'accès contraire).

**Liste des widgets** : `widgets.json` (nom, catégorie, description, adresse de la version stable `/v2/` ; la page de réglage quand le widget en a une, par exemple `editeur.html`, et une adresse de démonstration facultative pour l'ouverture hors de Grist). Seules les adresses `https://lab17bis.github.io/` sont acceptées.

## Le reprendre et l'adapter

- **L'héberger chez vous** : copiez le dépôt (*Fork*), activez GitHub Pages, puis modifiez `widgets.json` (et la vérification d'adresse dans `js/configurateur.js` si vos widgets sont ailleurs). Aucune compilation.

| Fichier | Rôle |
| --- | --- |
| `index.html`, `js/configurateur.js`, `css/configurateur.css` | Le configurateur |
| `widgets.json` | La liste des widgets proposés |
| `vendor/dsfr/` | Système de design de l'État |
| `outils/figer-version.sh` | Copie la version en cours dans `vN/` |

## Version stable et version d'essai

L'adresse `…/v2/` est la version stable : c'est la seule à utiliser dans un document en service. L'adresse sans numéro suit la version en cours et sert à essayer les nouveautés.

### Passer de la version 1 à la version 2

Dans le panneau de la vue Grist (*Widget personnalisé › URL*), remplacez `v1` par `v2` dans l'adresse. Les tables et les réglages sont les mêmes : rien n'est à recopier. La version 2 n'ajoute une table ou une colonne qu'à votre demande. Pour revenir en arrière, remettez `v1` : ce que la version 2 a ajouté est gardé, et ignoré. L'adresse `v1/` et les liens publics déjà diffusés restent en service ; les nouveautés vont dans `v2/`.

Pour publier une nouvelle version stable : essayez d'abord à l'adresse sans numéro, puis lancez `sh outils/publier-version.sh 1` (ou `2` pour une version qui change les tables). Le script contrôle les pages, copie la version, pose une étiquette et publie. En cas de problème, `sh outils/revenir-version.sh <étiquette>` (ou `<commit> 1`) remet la version stable dans un état antérieur.

## Licence

MIT. Système de design de l'État : licence du DSFR.
