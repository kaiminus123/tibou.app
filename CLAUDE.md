# tibou.apps

Site vitrine personnel présentant les projets de Tibou (jeux Java, applications). Site **statique**, en français, thème sombre Monokai.

Le vocabulaire visible parle de **projets**, pas d'« apps » ni d'« applications web » : le portfolio héberge aussi bien des jeux desktop que du web. Les noms de classes et de fichiers, eux, ont gardé le préfixe historique `app-` (`.app-card`, `.app-tab`, `.apps-section`) — c'est purement interne, ne pas s'en servir comme guide pour le contenu rédactionnel.

## Architecture

Trois fichiers, aucune dépendance, aucun build, aucun framework :

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique, 4 sections ancrées (`#studio`, `#projets`, `#roadmap`, `#profil`) |
| `styles.css` | Toute la mise en forme, variables CSS dans `:root` |
| `script.js` | Onglets accessibles + animation canvas de fond |
| `assets/` | Visuels des projets (SVG pour l'instant) |

Ouvrir `index.html` dans un navigateur suffit pour un aperçu visuel, **mais `script.js` ne s'exécute pas** en `file://` selon le contexte. Pour tester le comportement, servir le dossier :

```bash
npx --yes serve --listen 4173 tibou.apps
```

Contrainte à préserver : pas d'étape de build. Toute évolution doit rester servable telle quelle par GitHub Pages ou n'importe quel hébergeur statique.

## Conventions CSS

- **Couleurs et polices passent par les variables `:root`** (`--pink`, `--green`, `--muted`, `--font-sans`, `--font-mono`…). Ne jamais écrire une couleur ou une pile de polices en dur ; ajouter une variable si besoin.
- Les surfaces vitrées (bordure + `--panel` + `--shadow` + `backdrop-filter`) sont regroupées dans **une seule liste de sélecteurs partagée** (`.brand, .main-nav, .status-panel, …`). Y ajouter le nouveau sélecteur plutôt que dupliquer les propriétés.
- Ordre des propriétés dans un bloc : positionnement → boîte → décoration → typographie. Indentation 2 espaces.
- Deux points de rupture : `880px` (colonnes → 1 colonne) et `560px` (marges et boutons pleine largeur).
- Le bloc `prefers-reduced-motion` en fin de fichier neutralise transitions, animations et le canvas. Toute nouvelle animation doit y rester compatible (préférer `animation`/`transition`, que ce bloc désactive automatiquement).
- Cibles interactives : `min-height: 44px` minimum.

## Conventions HTML

- `lang="fr"`, tout le contenu visible est en français (y compris les `aria-label`).
- Chaque section porte un `aria-labelledby` pointant vers son titre.
- Les éléments purement décoratifs (canvas de fond, faux graphiques, avatar) portent `aria-hidden="true"`.

## Onglets des projets

Implémentation du pattern ARIA « tabs » — à respecter si des projets sont ajoutés ou retirés :

- `.app-menu` porte `role="tablist"` + `aria-orientation="vertical"`.
- Chaque `.app-tab` : `role="tab"`, un `id` propre, `aria-controls` pointant vers son panneau, `aria-selected`, et `tabindex="-1"` sauf pour l'onglet actif (tabindex roving).
- Chaque `.app-card` : `role="tabpanel"`, `aria-labelledby` vers son onglet, `tabindex="0"` (les panneaux ne contiennent pas d'élément focusable), et l'attribut `hidden` quand il est inactif.
- `script.js` déduit tout de `aria-controls` — il n'y a pas de mapping à maintenir ailleurs. Ajouter un projet = ajouter un `<button role="tab">` et son `<article role="tabpanel">` avec des `id` cohérents, plus le numéro dans `.tab-icon`.
- La bascule se fait par l'attribut `hidden` (masquage réel, retiré de l'arbre d'accessibilité), pas par `opacity`. L'apparition est animée par le keyframe `app-card-in`.
- Navigation clavier gérée : flèches (avec bouclage), `Home`, `End`.

## Anatomie d'une fiche projet

Chaque `.app-card` suit la même structure — s'y tenir pour que les fiches restent comparables :

1. `<img class="project-shot">` : visuel du projet, en bandeau haut
2. `.app-card-header` : `.app-kicker` (catégorie, ex. « Jeu · RPG ») + `.app-state` (statut, ex. « En développement »)
3. `<h3>` : nom du projet
4. `<p>` : description en un paragraphe, à la première personne
5. `<dl class="project-specs">` : **exactement 3** paires `<dt>`/`<dd>` enveloppées chacune dans un `<div>` (le `<div>` est nécessaire, `<dl>` en grid ne peut pas grouper autrement). Trois, parce que la grille passe en `repeat(3, 1fr)` au-dessus de 560px.
6. `.project-repo` : état du dépôt, en dernier

Le `.project-repo` a deux formes, distinguées par le sélecteur `a.project-repo` :

- **Dépôt non public** → `<p class="project-repo">Dépôt privé — …</p>`, pastille orange, non cliquable
- **Dépôt public** → `<a class="project-repo" href="…">Voir le dépôt</a>`, pastille verte, style bouton avec cible 44px

Basculer de l'un à l'autre = changer la balise et le texte, aucun CSS à toucher. **Ne pas mettre de lien vers un dépôt privé** : il renverrait un 404 aux visiteurs.

## Visuels des projets

Les fichiers vivent dans `assets/`, un par projet, nommés `<projet>-placeholder.svg` tant qu'ils sont provisoires.

- **Format de référence : 1280 × 540** (ratio ~2.37). Toujours renseigner `width="1280" height="540"` sur la balise `<img>` pour réserver la place et éviter le décalage au chargement.
- Le CSS applique `object-fit: cover` sur une hauteur `clamp(150px, 20vw, 230px)`. Le recadrage rogne **verticalement sur grand écran et horizontalement sur mobile** — garder tout élément important dans la zone centrale, en gros `x ∈ [120, 1160]` et `y ∈ [40, 500]`. C'est pour ça que le badge « VISUEL PROVISOIRE » est en haut au centre : c'est le seul endroit sûr dans les deux sens.
- Les SVG **ne peuvent pas lire les variables CSS de la page** (ils sont chargés via `<img>`, donc dans un document séparé) : les couleurs Monokai y sont écrites en dur. Si la palette de `:root` change, penser à répercuter dans `assets/`.
- Chaque visuel provisoire doit afficher le badge « VISUEL PROVISOIRE » — c'est ce qui empêche de croire à une vraie capture.
- Le `alt` décrit la scène et commence par « Visuel provisoire de… ». **Le réécrire en même temps qu'on remplace l'image** par une vraie capture.

## Polices

`Inter` et `JetBrains Mono` sont chargées depuis Google Fonts dans le `<head>`, en `display=swap`. Si de nouvelles graisses sont utilisées en CSS, les ajouter à l'URL de la requête — sinon le navigateur synthétise un faux gras.

## État actuel

Deux projets réels sont présentés (les 4 apps placeholder d'origine ont été supprimées) :

| Projet | Nature | Dépôt |
| --- | --- | --- |
| **DigiJava** | Digimon World remasterisé, réécrit intégralement en Java à partir des assets originaux | `kaiminus123/Digimon-World---Java-Edition` — privé, ouverture prévue |
| **Legend of Isulte** | RPG en Java pur (Swing seul), multithreading, dialogues en base de données ; réécriture prévue sur un Java récent | `kaiminus123/Isulte` — privé |

Les deux dépôts sont volontairement privés, donc aucun lien n'est publié (voir « Anatomie d'une fiche projet » pour les passer en lien quand ils s'ouvriront).

Les deux visuels de `assets/` sont **provisoires** : ce sont des scènes dessinées à la main en SVG, pas des captures du jeu. À remplacer par de vraies captures dès que possible.

Points ouverts non traités : aucun déploiement configuré (pas de workflow GitHub Pages), pas de favicon ni de métadonnées Open Graph, et `contact@tibou.apps` n'est pas une adresse vérifiée.
