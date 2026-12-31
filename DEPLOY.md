# Mise en ligne

Site statique servi par GitHub Pages depuis la racine du dépôt. Aucune étape de build : **publier = pousser sur `master`**.

**Adresse : `https://kaiminus123.github.io/tibou.app/`**

Pas de domaine personnalisé — choix assumé. Il ne doit donc y avoir **aucun fichier `CNAME`** à la racine : sa seule présence ferait rediriger l'adresse ci-dessus vers un domaine inexistant, et le site paraîtrait cassé.

## Activer Pages (une seule fois)

`Settings` → `Pages` → `Build and deployment` :

- Source : **Deploy from a branch**
- Branch : `master`, dossier `/ (root)`
- `Save`

Compter une à deux minutes pour la première publication. L'onglet `Actions` du dépôt montre l'avancement.

Aucun chemin absolu n'est utilisé dans le HTML, le CSS ou le JS : le site fonctionne correctement servi depuis le sous-dossier `/tibou.app/`.

## Publier une modification

```bash
git add -A
git commit -m "..."
git push
```

GitHub republie automatiquement. Rien d'autre à faire.

## Vérifier après publication

- Les sept onglets projets basculent, au clic et aux flèches du clavier
- Les dix-huit captures s'affichent, et le clic ouvre le PNG pleine taille
- L'enveloppe ouvre bien le client mail
- Le favicon apparaît dans l'onglet
- L'aperçu du lien en partageant l'URL sur une messagerie

## URL écrites en dur

Trois balises de `index.html` contiennent l'adresse de publication :

```html
<link rel="canonical" href="https://kaiminus123.github.io/tibou.app/">
<meta property="og:url" content="https://kaiminus123.github.io/tibou.app/">
<meta property="og:image" content="https://kaiminus123.github.io/tibou.app/assets/digijava_main.png">
```

Les pages de partage (`<projet>/index.html`) la contiennent aussi, dans `og:url` et `og:image`.

À corriger **uniquement** si l'adresse change un jour (renommage du dépôt, ajout d'un domaine). Sinon l'aperçu des liens partagés casse et la page canonique déclarée devient fausse.

L'image d'aperçu pointe volontairement sur le **PNG**, pas sur le WebP : tous les robots d'aperçu ne savent pas décoder le WebP, et ce fichier n'est chargé que par eux, jamais par les visiteurs.

> Si un domaine devient utile plus tard : acheter le nom, pointer l'apex sur les quatre A `185.199.108–111.153` et les quatre AAAA `2606:50c0:800{0..3}::153`, un CNAME `www → kaiminus123.github.io`, recréer le fichier `CNAME` avec le nom dedans, le déclarer dans `Settings` → `Pages`, cocher `Enforce HTTPS`, puis mettre à jour les trois balises ci-dessus. À noter : `.apps` n'existe pas comme extension, seul `.app` est un TLD valide.
