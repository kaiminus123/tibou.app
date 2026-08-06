# Mise en ligne

Le site est statique et sans build : GitHub Pages sert le dépôt tel quel, aucune étape de compilation. Publier = pousser sur `master`.

## Où on en est

| Étape | État |
| --- | --- |
| Dépôt public | ✅ fait |
| Contenu poussé sur `origin/master` | ✅ fait |
| GitHub Pages activé | ⬜ à faire — étape 1 |
| Domaine `tibou.app` acheté | ⬜ reporté |
| DNS configuré | ⬜ reporté |

**Adresse de publication actuelle : `https://kaiminus123.github.io/tibou.apps/`**

Le domaine personnalisé est volontairement reporté. Le fichier `CNAME` a donc été retiré du dépôt : tant qu'il y est, GitHub redirige l'adresse github.io vers `tibou.app`, qui ne résout pas — le site paraîtrait cassé. Tout est prêt pour le rebrancher, voir « Brancher le domaine » plus bas.

## 1. Activer GitHub Pages

`Settings` → `Pages` → `Build and deployment` :

- Source : **Deploy from a branch**
- Branch : `master`, dossier `/ (root)`

Compter une à deux minutes pour la première publication. Le site apparaît sur `https://kaiminus123.github.io/tibou.apps/`.

Aucun chemin absolu n'est utilisé dans le HTML, le CSS ou le JS : le site fonctionne correctement servi depuis un sous-dossier.

## 2. Vérifier

- Les trois onglets projets basculent, au clic et aux flèches du clavier
- Les six captures s'affichent, et le clic ouvre le PNG pleine taille
- L'enveloppe ouvre bien le client mail
- Le favicon apparaît dans l'onglet
- L'aperçu du lien (Open Graph) en partageant l'URL sur une messagerie

---

# Brancher le domaine, plus tard

À faire le jour où `tibou.app` est acheté. **Dans cet ordre** — le DNS avant GitHub, sinon le site est injoignable entre les deux.

> `.apps` n'existe pas comme extension : ce n'est pas un TLD enregistré à l'IANA. Seul `.app` est valide. Le dépôt et le dossier gardent le nom historique `tibou.apps`, sans incidence.

## a. Acheter le domaine

`tibou.app` chez un registrar (OVH, Gandi, Porkbun, Cloudflare Registrar…). Compter 12–15 €/an.

## b. Configurer le DNS

Sur la zone de `tibou.app`. Valeurs officielles GitHub :

**Quatre enregistrements A** sur `@` (apex) :

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

**Quatre enregistrements AAAA** sur `@` (IPv6) :

```
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

**Un enregistrement CNAME** pour `www` :

```
www  →  kaiminus123.github.io
```

La propagation prend de quelques minutes à quelques heures. Attendre que `tibou.app` résolve avant l'étape suivante.

## c. Recréer le fichier CNAME

À la racine du dépôt, un fichier nommé `CNAME` (sans extension) contenant une seule ligne :

```
tibou.app
```

Puis committer et pousser. C'est lui qui rend le réglage persistant côté GitHub.

## d. Déclarer le domaine dans GitHub

`Settings` → `Pages` → `Custom domain` → `tibou.app` → `Save`. GitHub vérifie le DNS.

## e. Forcer HTTPS

`Settings` → `Pages` → cocher **Enforce HTTPS**, disponible une fois le certificat Let's Encrypt émis (jusqu'à 24 h après la validation DNS).

⚠️ **Ce n'est pas optionnel pour un `.app`** : l'extension est inscrite sur la liste HSTS preload des navigateurs, qui refusent toute connexion en HTTP. Tant que le certificat n'est pas émis, le domaine ne s'ouvrira pas du tout — c'est normal, il faut attendre, pas recommencer la configuration.

## f. Mettre à jour les URL absolues

Trois balises de `index.html` sont écrites en dur sur l'adresse de publication et doivent passer de `https://kaiminus123.github.io/tibou.apps/` à `https://tibou.app/` :

```html
<link rel="canonical" href="…">
<meta property="og:url" content="…">
<meta property="og:image" content="…assets/digijava_main.png">
```

Les laisser sur l'ancienne adresse casserait l'aperçu des liens partagés et indiquerait aux moteurs de recherche une page canonique qui n'est plus la bonne.

L'image d'aperçu pointe volontairement sur le **PNG**, pas sur le WebP : tous les robots d'aperçu ne savent pas décoder le WebP, et ce fichier n'est chargé que par eux, jamais par les visiteurs.
