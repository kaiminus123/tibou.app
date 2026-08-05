# tibou.apps

Site vitrine personnel présentant les applications web de Tibou. Site **statique**, en français, thème sombre Monokai.

## Architecture

Trois fichiers, aucune dépendance, aucun build, aucun framework :

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique, 4 sections ancrées (`#studio`, `#apps`, `#roadmap`, `#profil`) |
| `styles.css` | Toute la mise en forme, variables CSS dans `:root` |
| `script.js` | Onglets accessibles + animation canvas de fond |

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

## Onglets des applications

Implémentation du pattern ARIA « tabs » — à respecter si des apps sont ajoutées ou retirées :

- `.app-menu` porte `role="tablist"` + `aria-orientation="vertical"`.
- Chaque `.app-tab` : `role="tab"`, un `id` propre, `aria-controls` pointant vers son panneau, `aria-selected`, et `tabindex="-1"` sauf pour l'onglet actif (tabindex roving).
- Chaque `.app-card` : `role="tabpanel"`, `aria-labelledby` vers son onglet, `tabindex="0"` (les panneaux ne contiennent pas d'élément focusable), et l'attribut `hidden` quand il est inactif.
- `script.js` déduit tout de `aria-controls` — il n'y a pas de mapping à maintenir ailleurs. Ajouter une app = ajouter un `<button role="tab">` et son `<article role="tabpanel">` avec des `id` cohérents.
- La bascule se fait par l'attribut `hidden` (masquage réel, retiré de l'arbre d'accessibilité), pas par `opacity`. L'apparition est animée par le keyframe `app-card-in`.
- Navigation clavier gérée : flèches (avec bouclage), `Home`, `End`.

## Polices

`Inter` et `JetBrains Mono` sont chargées depuis Google Fonts dans le `<head>`, en `display=swap`. Si de nouvelles graisses sont utilisées en CSS, les ajouter à l'URL de la requête — sinon le navigateur synthétise un faux gras.

## État actuel

Le contenu est encore un placeholder : les 4 apps (Pulseboard, Prompt Forge, Focus Notes, Link Vault) sont des concepts, et `contact@tibou.apps` n'est pas une adresse vérifiée.

Points ouverts non traités : aucun déploiement configuré (pas de workflow GitHub Pages), pas de favicon ni de métadonnées Open Graph.
