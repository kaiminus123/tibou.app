# tibou.app

Site vitrine personnel présentant les projets de Tibou (jeux Java, applications). Site **statique**, en français, thème sombre Monokai.

⚠️ **Deux noms à ne pas confondre.** La marque affichée dans la page est **`Tibou.app`** (titre, logo, `<h1>`, Open Graph). Le **dépôt et le dossier** s'appellent `tibou.app` (anciennement `tibou.apps`), et c'est ce qui figure dans l'adresse de publication `kaiminus123.github.io/tibou.app/`. L'ancienne adresse `…/tibou.apps/` renvoie une 404 : ne plus l'utiliser. `Tibou.app` reste un nom de marque, pas un domaine — le site n'en utilise aucun.

Le vocabulaire visible parle de **projets**, pas d'« apps » ni d'« applications web » : le portfolio héberge aussi bien des jeux desktop que du web. Les noms de classes et de fichiers, eux, ont gardé le préfixe historique `app-` (`.app-card`, `.app-tab`, `.apps-section`) — c'est purement interne, ne pas s'en servir comme guide pour le contenu rédactionnel.

## Architecture

Trois fichiers, aucune dépendance, aucun build, aucun framework :

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique, 4 sections ancrées (`#studio`, `#projets`, `#roadmap`, `#profil`) |
| `styles.css` | Toute la mise en forme, variables CSS dans `:root` |
| `script.js` | Onglets accessibles + animation canvas de fond |
| `assets/` | Visuels des projets et favicon |
| `<projet>/index.html` | Pages de partage, une par projet — voir « Pages de partage » |
| `countly/index.html` | Page détaillée de Countly — voir « Pages détaillées » |
| `.nojekyll` | Configuration GitHub Pages — voir [DEPLOY.md](DEPLOY.md) |
| `tools/` | Outil de compression des images, hors site |

Ouvrir `index.html` dans un navigateur suffit pour un aperçu visuel, **mais `script.js` ne s'exécute pas** en `file://` selon le contexte. Pour tester le comportement, servir le dossier :

```bash
npx --yes serve --listen 4173 tibou.app
```

Contrainte à préserver : pas d'étape de build. Toute évolution doit rester servable telle quelle par GitHub Pages ou n'importe quel hébergeur statique.

## Conventions CSS

- **Couleurs et polices passent par les variables `:root`** (`--pink`, `--green`, `--muted`, `--font-sans`, `--font-mono`…). Ne jamais écrire une couleur ou une pile de polices en dur ; ajouter une variable si besoin.
- Les surfaces vitrées (bordure + `--panel` + `--shadow` + `backdrop-filter`) sont regroupées dans **une seule liste de sélecteurs partagée** (`.brand, .main-nav, .status-panel, …`). Y ajouter le nouveau sélecteur plutôt que dupliquer les propriétés.
- Ordre des propriétés dans un bloc : positionnement → boîte → décoration → typographie. Indentation 2 espaces.
- Deux points de rupture : `880px` (colonnes → 1 colonne) et `560px` (marges et boutons pleine largeur).
- Le bloc `prefers-reduced-motion` en fin de fichier neutralise transitions, animations et le canvas. Toute nouvelle animation doit y rester compatible (préférer `animation`/`transition`, que ce bloc désactive automatiquement).
- Cibles interactives : `min-height: 44px` minimum.

## Thèmes de saison

Le site change de thème selon la date du visiteur. Bornes fixes, à un jour près des dates astronomiques :

| `data-season` | Début | Particules du canvas |
| --- | --- | --- |
| `printemps` | 20 mars | pétales |
| `ete` | 21 juin | lucioles (elles montent) |
| `automne` | 22 septembre | feuilles |
| `hiver` | 21 décembre | neige |

- Le petit script **en ligne dans le `<head>`** pose `data-season` sur `<html>` avant la feuille de style. Ne pas le déplacer dans `script.js` : la page s'afficherait un instant sans son thème.
- **Voir une saison sans attendre** : `?saison=printemps`, `ete`, `automne` ou `hiver` dans l'adresse.
- `styles.css` redéfinit pour chaque saison `--bg`, `--bg-deep`, `--panel`, `--panel-strong`, `--accent`, `--accent-alt`, `--on-accent-alt`, `--glow-1` et `--glow-2`. Sans JavaScript, `:root` donne le Monokai d'origine.
- **Pour un accent d'interface, utiliser `--accent` / `--accent-alt`**, jamais `--green` / `--pink` : ces deux-là sont réservés à la coloration du code et aux pastilles, qui ne changent pas avec la saison.
- `--on-accent-alt` est le texte posé sur `--accent-alt` (bouton principal). Garder un contraste d'au moins 4,5:1 si une couleur change.
- Les particules sont décrites dans l'objet `seasonal` de `script.js` et lisent leurs couleurs dans les variables CSS. Le canvas est masqué par `prefers-reduced-motion` ; les couleurs de saison, elles, restent.

## Fêtes

Quelques jours par an, une animation s'ajoute au thème de saison. Le script du `<head>` pose `data-fete`, `script.js` ajoute les éléments ; les autres jours, rien n'est chargé.

| `data-fete` | Date | Effet |
| --- | --- | --- |
| `noel` | 24 et 25 décembre | le traîneau (`assets/fete_traineau.svg`) traverse le milieu de l'écran toutes les 26 s |
| `nouvel-an` | 1er janvier | feu d'artifice derrière le contenu et « Happy New Year » suivi de l'année, calculée |
| `halloween` | 31 octobre | la citrouille (`assets/fete_citrouille.svg`) guette en bas à droite, surgit, puis se cache |

- **Aperçu** : `?fete=noel`, `nouvel-an` ou `halloween`. La saison correspondante est appliquée en même temps.
- Ajouter une fête = une entrée dans `feteDays` (clé : mois × 100 + jour) et `feteSeasons` dans `index.html`, puis son cas en fin de `script.js`.
- Les éléments décoratifs portent `aria-hidden` et `pointer-events: none` : ils ne gênent ni les clics ni les lecteurs d'écran.
- `prefers-reduced-motion` : pas de traîneau ni de feu d'artifice, citrouille immobile, message du Nouvel An conservé.
- Les SVG sont chargés par `<img>` : leurs couleurs sont en dur, comme pour les visuels provisoires.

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
- Chaque onglet finit par un pictogramme de type, `<svg class="tab-kind tab-kind-X">` : `jeu` (manette, violet), `outil` (clé, orange) ou `web` (chevrons, bleu). Il suit le premier mot du `<small>` (« Jeu / RPG »), qui donne l'information aux lecteurs d'écran : le SVG reste en `aria-hidden`. Nouveau type = un `<symbol id="kind-X">` avant `.app-layout` et une couleur `.tab-kind-X`.
- La bascule se fait par l'attribut `hidden` (masquage réel, retiré de l'arbre d'accessibilité), pas par `opacity`. L'apparition est animée par le keyframe `app-card-in`.
- Navigation clavier gérée : flèches (avec bouclage), `Home`, `End`.

## Pages de partage

Les robots d'aperçu (Facebook, messageries) ignorent ce qui suit le `#` et n'exécutent pas le JavaScript : `…/#kelloggs` affiche donc toujours l'aperçu de l'accueil. Chaque projet a une page `<id>/index.html` qui porte ses propres balises `og:`, puis renvoie vers `../#<id>`. **C'est `…/tibou.app/<id>/` qu'il faut partager.**

- Ajouter un projet = copier une de ces pages et adapter l'`id`, les textes, `og:url` et `og:image` (avec `og:image:width` et `og:image:height`, dimensions du **PNG**).
- L'image fait au moins 600 × 315, sinon Facebook n'affiche qu'une vignette.
- Pas de `<meta http-equiv="refresh">` : un robot pourrait le suivre et lire l'aperçu de l'accueil.

## Pages détaillées

Un projet qui mérite plus que sa fiche a une vraie page à la place de la simple redirection : `countly/index.html`. Elle garde le rôle de page de partage (ses propres `og:`) mais **ne renvoie pas** vers la fiche.

- La fiche y mène par `<a class="secondary-action project-more" href="<id>/">`, juste avant `.project-repo`.
- Styles : préfixe `.detail-`, en fin de `styles.css`. Pas de `script.js` (il attend les onglets de l'accueil), donc ni canvas ni fêtes.
- Le script de saison du `<head>` y est recopié : si les dates changent dans `index.html`, les changer aussi ici.
- Le bouton de téléchargement de Countly pointe vers `releases/latest/download/Countly-setup.exe` du dépôt public `kaiminus123/countly-releases`, qui ne contient que les installateurs. **Il donne toujours la dernière version** : rien à changer ici à chaque sortie, sauf la taille affichée si elle bouge.
- Les images y sont affichées en grand : `srcset` propose en plus un `<capture>_grand.webp`, à la taille du PNG (q82). `tools/compress-images.py` ne les génère pas.

## Anatomie d'une fiche projet

Chaque `.app-card` suit la même structure — s'y tenir pour que les fiches restent comparables :

1. `<div class="project-gallery">` : les visuels du projet, en haut — **ou** `<figure class="project-code">` pour un projet sans interface (voir plus bas)
2. `.app-card-header` : `.app-kicker` (catégorie, ex. « Jeu · RPG ») + `.app-state` (statut, ex. « En développement »)
3. `<h3>` : nom du projet
4. `<p>` : description en un paragraphe, à la première personne
5. `<dl class="project-specs">` : **exactement 3** paires `<dt>`/`<dd>` enveloppées chacune dans un `<div>` (le `<div>` est nécessaire, `<dl>` en grid ne peut pas grouper autrement). Trois, parce que la grille passe en `repeat(3, 1fr)` au-dessus de 560px.
6. `.project-repo` : état du dépôt, en dernier

Le `.project-repo` a deux formes, distinguées par le sélecteur `a.project-repo` :

- **Dépôt non public** → `<p class="project-repo">Dépôt privé — …</p>`, pastille orange, non cliquable
- **Dépôt public** → `<a class="project-repo" href="…">Voir le dépôt</a>`, pastille verte, style bouton avec cible 44px

Basculer de l'un à l'autre = changer la balise et le texte, aucun CSS à toucher. **Ne pas mettre de lien vers un dépôt privé** : il renverrait un 404 aux visiteurs.

## Galerie de captures

Les visuels vivent dans `assets/`, nommés `<projet>_<sujet>.png` (ou `<projet>-placeholder.svg` tant qu'ils sont provisoires). La galerie est un **ruban horizontal** : elle garde une hauteur constante quel que soit le nombre de captures, ce qui permet d'en ajouter sans revoir la mise en page.

Structure d'un item :

```html
<figure>
  <a href="assets/<fichier>" target="_blank" rel="noopener">
    <img src="assets/<fichier>" width="<W>" height="<H>" loading="lazy" alt="…">
  </a>
  <figcaption>Ce que la capture montre</figcaption>
</figure>
```

Règles :

- **Aucun recadrage.** Les captures ont des ratios très différents (1.21 pour le jeu, 2.06 pour l'éditeur) ; le CSS fixe la hauteur (`clamp(190px, 27vw, 320px)`) et laisse la largeur suivre. Chaque figure occupe donc exactement la place de son image. Ne pas repasser en `object-fit: cover` : ça couperait la barre d'outils de l'éditeur.
- **Deux fichiers par capture** : le PNG d'origine, conservé intact, et un WebP d'affichage généré par `tools/compress-images.py`. Le `<img src>` pointe sur le **WebP**, le `<a href>` sur le **PNG**. Ne jamais afficher le PNG directement.
- **Toujours renseigner `width` et `height`** avec les dimensions du **WebP**, pas du PNG — sinon le navigateur réserve la mauvaise place et la page saute au chargement. Le script les affiche en fin d'exécution.
- `loading="lazy"` sur toutes les images : les captures sont sous la ligne de flottaison.
- Le lien `target="_blank"` vers le PNG d'origine est le seul moyen de lire les détails (l'éditeur est affiché à ~34 % de sa taille réelle). Le garder sur toute capture qui contient du texte ou de l'interface.

### Régénérer les WebP

`python tools/compress-images.py` dans un venv avec Pillow — voir l'en-tête du script. Deux régimes selon la capture :

| Type | Traitement | Pourquoi |
| --- | --- | --- |
| Scène (jeu, éditeur) | WebP lossy q82, réduit à 640 px de haut / 1200 de large | Gain énorme, aucune perte visible à la taille d'affichage |
| Capture de code | WebP **lossless**, taille d'origine | Le texte doit rester net. Ces fichiers sont petits : le lossless coûte moins cher que le lossy redimensionné |

Une nouvelle capture de code doit être ajoutée à l'ensemble `LOSSLESS` du script, sinon son texte sera rééchantillonné.

Le script ne fait pas partie du site : **il n'y a toujours aucune étape de build pour publier**.
- La `<figcaption>` dit **ce qu'on regarde**, pas le nom du projet — c'est ce qui distingue « le moteur de jeu » de « l'éditeur de cartes ».
- Le conteneur porte `tabindex="0"` et `role="group"` : c'est ce qui rend le ruban défilable au clavier (obligatoire, WCAG 2.1.1). Ne pas l'enlever.
- La première capture doit être la plus parlante : c'est celle qu'on voit sans défiler.

### Extraits de code

`<figure class="project-code">` — un `<pre><code>` plus une `<figcaption>` qui dit ce que l'extrait démontre. C'est du vrai texte : sélectionnable, lisible par un lecteur d'écran, et 0 Ko.

À utiliser **en complément** d'une galerie de captures de code, jamais en doublon : sur la fiche EasyCRUD les captures montrent la classe abstraite et un contrôleur vide, l'extrait montre la surcharge, qui n'apparaît sur aucune des deux. Garder l'extrait court — une capture de code est illisible en petit, un `<pre>` de plus de ~10 lignes déséquilibre la fiche.

Coloration syntaxique, à la main, dans l'idiome déjà utilisé par le panneau `workspace.ts` du hero :

| Balise | Rôle | Couleur |
| --- | --- | --- |
| `<i>` | mot-clé, annotation | `--pink` |
| `<b>` | chaîne, littéral | `--yellow` |
| `<span class="code-comment">` | commentaire | `--muted` |

Le reste du code hérite de `--blue`. Penser à échapper les génériques (`&lt;`, `&gt;`). Le `<pre>` a son propre `overflow-x: auto` : c'est lui qui défile sur mobile, jamais la page.

Pour les **visuels provisoires** (SVG dessinés à la main) : format 1280 × 540, badge « VISUEL PROVISOIRE » en haut au centre, `alt` commençant par « Visuel provisoire de… ». Les SVG chargés via `<img>` **ne peuvent pas lire les variables CSS de la page** — les couleurs Monokai y sont écrites en dur, à répercuter si `:root` change. `assets/digijava-placeholder.svg` n'est plus utilisé mais sert de gabarit pour les prochains.

## Polices

`Inter` et `JetBrains Mono` sont chargées depuis Google Fonts dans le `<head>`, en `display=swap`. Si de nouvelles graisses sont utilisées en CSS, les ajouter à l'URL de la requête — sinon le navigateur synthétise un faux gras.

## État actuel

Sept projets réels sont présentés (les 4 apps placeholder d'origine ont été supprimées) :

| Projet | Nature | Dépôt |
| --- | --- | --- |
| **Countly** | Comptes à rebours personnalisables posés sur le bureau Windows, en Rust, avec un catalogue partagé. Français, anglais et espagnol. **Windows seulement : le garder bien visible.** Ne pas détailler le fonctionnement interne. Téléchargement depuis sa page détaillée | `kaiminus123/countly` — **privé, le restera** |
| **Autonewspaper** | Journal quotidien généré en Python à partir des flux RSS de la presse française, sans IA (réécrit le 22/12/2026, la première version utilisait l'API d'OpenAI) | `kaiminus123/autonewspaper` — **public**, lien « Voir le dépôt » sur la fiche |
| **DigiJava** | Digimon World remasterisé, réécrit intégralement en Java 25 / LibGDX à partir des assets originaux. **Garder le crédit « sprites © Bandai, extraits par Romsstar »** sur la fiche : l'auteur des extractions le demande | `kaiminus123/Digimon-World---Java-Edition` — privé, ouverture prévue |
| **Legend of Isulte** | RPG 2D réécrit en Java 25 (août 2026) : moteur fait main au-dessus de Swing, boucle unique à pas fixe, cartes Tiled, dialogues en JSON. Quelques bibliothèques (Jackson, SQLite, JLayer) : **ne plus écrire « aucune dépendance »**. Pas encore visibles en jeu : PNJ (aucun sur la carte actuelle) et sauvegardes (« Charger partie » désactivé) | `kaiminus123/Isulte` — privé |
| **EasyCRUD** | Bibliothèque Spring Boot : `AbstractController<D, E>` fournit les cinq endpoints REST à partir du DTO et de l'entité, chacun surchargeable | aucun dépôt publié |
| **Graines de Génie** | Correctif de compatibilité (`ddraw.dll` maison en C++) qui rend *Graines de Génie CE2* (TLC-Edusoft, 2000) jouable sous Windows 11, sans le CD | `kaiminus123/graines-de-genie-2000-fixes` — **public**, lien « Voir le dépôt » sur la fiche. L'image du CD n'est pas publiée : demande d'autorisation envoyée à l'ayant droit le 22/12/2026. **Ne rien mettre en ligne du jeu sans accord écrit** |
| **Invasion au pays de Kellogg’s** | Jeu promotionnel de 1999 (Rauser Advertainment) restauré pour Windows 11 : `Tony2.exe` corrigé par script et `ddraw.dll` maison en C. **Garder la mention des ayants droit** (Kellogg’s, Rauser) sur la fiche | `kaiminus123/kelloggs-tony2-restoration` — **public**, lien « Voir le dépôt » sur la fiche. Contient le jeu et l’image du CD : choix de l’auteur, le 27/12/2026 |

Graines de Génie, Autonewspaper et Invasion au pays de Kellogg’s ont un lien de dépôt public ; les autres fiches restent en « Dépôt privé » (voir « Anatomie d'une fiche projet » pour les passer en lien le moment venu).

Le contenu de la fiche EasyCRUD reprend l'API réelle visible sur les captures : `AbstractController<D, E> implements IController<D, E>`, un `ICrudService` injecté, et les signatures `getAll`, `get`, `create`, `update`, `delete`. **Si l'API bouge, corriger l'extrait de code de la fiche en même temps** — c'est le seul endroit du site qui affirme quelque chose de vérifiable sur le code.

Côté visuels, les deux projets ont de vraies captures :

- **Countly** : `countly_bureau.png` (mise en scène : timers rendus par l'app, fond dessiné), `countly_gestionnaire.png`, `countly_catalogue.png` (l'image de plage est dessinée par script) et `countly_ambiances.png` (page détaillée). Le logo `countly_logo.svg` reprend l'icône de l'app sans sa marge ; il se place dans un titre `.logo-title`, avec un `alt` vide. Timers, pseudos et nombres d'ajouts sont des **exemples** : garder la mention dans la légende du catalogue.
- **DigiJava** : `digijava_main.png` (moteur de jeu, personnage derrière la maison ; sert aussi d'`og:image`), `digijava_editor.png` (éditeur, découpe) et `digijava_placement.png` (éditeur, placement). D'autres suivront, dont la modélisation des Digimon.
- **Legend of Isulte** : `isulte_menu.png` (écran-titre), `isulte_main.png` (village de Firma, potager et ferme) et `isulte_entree.png` (entrée sud du village), rendus 1280 × 720 du moteur réécrit.
- **Graines de Génie** : `gdg_jardin.png` (le jardin) et `gdg_joueur.png` (écran du joueur), captures 800 × 600 du jeu corrigé.
- **Invasion au pays de Kellogg’s** : `kelloggs_niveau.png`, `kelloggs_titre.png` et `kelloggs_carte.png`, images 640 × 400 du jeu, sans les bandes noires de l’écran.
- **Autonewspaper** : `autonewspaper_une.png` et `autonewspaper_rubrique.png`, tirées de la vraie édition du 22/12/2026. Titres, médias et heures sont réels ; **les photos sont floutées et les chapôs retirés**, car ils appartiennent aux médias. Garder ces deux précautions pour toute nouvelle capture.

Les placeholders SVG ne sont plus référencés ; ils restent versionnés comme gabarits pour un futur projet sans capture.

⚠️ Les quatre PNG pèsent **~2,3 Mo au total**, les deux DigiJava à eux seuls ~1,5 Mo, pour un affichage à environ un tiers de leur taille réelle. Avant de mettre en ligne, prévoir des versions allégées (WebP ou PNG redimensionnés) et garder le fichier d'origine comme cible du lien `target="_blank"`.

Les coordonnées de la section Profil sont réelles : `thibaut.harle@hotmail.fr`, `github.com/kaiminus123` et le profil LinkedIn. L'URL LinkedIn contient un `é` encodé en `%C3%A9` — **ne pas le « corriger »** en caractère littéral.

### Le lien e-mail

L'adresse **n'apparaît nulle part dans les fichiers servis** — ni en texte visible, ni dans un `href`, ni dans `script.js`. C'est volontaire, contre les robots à spam.

Le lien est une enveloppe SVG (`.icon-link`) avec `aria-label` et `title` pour le nom accessible — un lien sans texte visible a besoin des deux, ne pas les retirer.

Mécanique, dans `script.js` :

- Le HTML porte `href="#profil"` (inoffensif) et l'adresse coupée en deux, `data-user` + `data-domain`. Aucune expression régulière cherchant `…@….…` ne trouve quoi que ce soit.
- `revealMail()` recompose le `mailto:` et l'installe, **à la première interaction seulement** : `pointerenter`, `focus`, `touchstart` ou `click`. Un robot qui charge la page, même en exécutant le JavaScript, n'obtient rien tant qu'il n'interagit pas.
- `click` est le filet de sécurité : le gestionnaire s'exécute avant l'action par défaut du navigateur, donc le `href` est déjà bon au moment de la navigation. Il doit rester **enregistré en premier** sur l'élément.
- La fonction est idempotente (elle sort si `data-user` a disparu) : les quatre évènements peuvent se déclencher à la suite sans dommage.

Ne pas remettre l'adresse en dur « pour simplifier » : ça annule tout le dispositif. Pour la changer, modifier `data-user` et `data-domain` dans `index.html`. Le profil GitHub est public ; parmi les projets présentés, seuls `graines-de-genie-2000-fixes`, `autonewspaper` et `kelloggs-tony2-restoration` sont des dépôts publics.

Le dépôt est public et tout est poussé. Reste à activer GitHub Pages — voir [DEPLOY.md](DEPLOY.md).

**Adresse de publication : `https://kaiminus123.github.io/tibou.app/`.** Pas de domaine personnalisé, c'est un choix assumé : **ne jamais créer de fichier `CNAME`** à la racine, sa seule présence ferait rediriger cette adresse vers un domaine inexistant.

Trois balises de `index.html` contiennent cette adresse en dur — `rel="canonical"`, `og:url`, `og:image` — ainsi que `og:url` et `og:image` dans chaque page de partage. À corriger uniquement si l'adresse change (renommage du dépôt), sinon l'aperçu des liens partagés casse.

Les images sont optimisées : **5 796 Ko de PNG → 779 Ko de WebP affichés** (–87 %). Les PNG restent dans le dépôt comme cibles des liens plein écran.
