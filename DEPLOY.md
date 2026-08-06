# Mise en ligne — GitHub Pages + tibou.app

Le site est statique et sans build : GitHub Pages sert le dépôt tel quel, aucune étape de compilation.

Les fichiers nécessaires sont déjà dans le dépôt (`CNAME`, `.nojekyll`, `assets/favicon.svg`, métadonnées Open Graph). Le reste se fait dans l'interface GitHub et chez le registrar — **dans cet ordre**.

## 1. Acheter le domaine

`tibou.app` chez un registrar (OVH, Gandi, Porkbun, Cloudflare Registrar…). Compter 12–15 €/an. Vérifier la disponibilité avant tout le reste : rien ci-dessous n'a de sens si le nom est déjà pris.

> `.apps` n'existe pas comme extension — ce n'est pas un TLD enregistré à l'IANA. Seul `.app` est valide.

## 2. Rendre le dépôt public

`Settings` → `General` → `Danger Zone` → `Change repository visibility` → `Public`.

Obligatoire : l'offre gratuite de GitHub Pages ne publie que depuis un dépôt public.

Conséquence à connaître : le code devient lisible par tous, y compris `data-user` / `data-domain` du lien e-mail dans `index.html`. Le dispositif anti-spam reste efficace contre les robots qui parcourent le web, mais l'adresse devient trouvable via GitHub code search.

## 3. Pousser la branche

Committer et pousser `master`. Tout doit être versionné, y compris `assets/`.

## 4. Activer Pages

`Settings` → `Pages` → `Build and deployment` :

- Source : **Deploy from a branch**
- Branch : `master`, dossier `/ (root)`

⚠️ **Le fichier `CNAME` du dépôt change ce qui se passe ici.** GitHub le lit dès l'activation et fixe aussitôt le domaine personnalisé : `https://kaiminus123.github.io/tibou.apps/` **redirige** alors vers `https://tibou.app/`. Tant que le DNS de l'étape 5 n'est pas en place, cette adresse ne résout pas et le site semble cassé.

Deux ordres possibles, au choix :

- **Domaine déjà acheté et DNS configuré** → faire l'étape 5 avant celle-ci, puis activer Pages. Tout fonctionne d'un coup, au délai de certificat près.
- **Domaine pas encore acheté** → supprimer `CNAME` du dépôt et pousser, activer Pages, valider sur `https://kaiminus123.github.io/tibou.apps/`, puis remettre `CNAME` le jour où le domaine est prêt. C'est la voie la plus rapide pour voir le site en ligne.

## 5. Configurer le DNS

Chez le registrar, sur la zone de `tibou.app`. Valeurs officielles GitHub :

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

La propagation prend de quelques minutes à quelques heures.

## 6. Déclarer le domaine dans GitHub

`Settings` → `Pages` → `Custom domain` → `tibou.app` → `Save`.

GitHub vérifie le DNS. Le fichier `CNAME` du dépôt contient déjà `tibou.app` : ne pas le supprimer, c'est lui qui rend le réglage persistant.

## 7. Forcer HTTPS

`Settings` → `Pages` → cocher **Enforce HTTPS**, disponible une fois le certificat Let's Encrypt émis (jusqu'à 24 h après la validation DNS).

⚠️ **Ce n'est pas optionnel pour un `.app`** : l'extension est inscrite sur la liste HSTS preload des navigateurs, qui refusent toute connexion en HTTP. Tant que le certificat n'est pas émis, le domaine ne s'ouvrira pas du tout — c'est normal, il faut attendre, pas recommencer la configuration.

## Après la mise en ligne

- **Vérifier l'aperçu des liens** (Open Graph) en partageant l'URL sur une messagerie. L'image d'aperçu pointe volontairement sur le **PNG** `assets/digijava_main.png`, pas sur le WebP : tous les robots d'aperçu ne savent pas décoder le WebP, et ce fichier n'est chargé que par eux, jamais par les visiteurs.
- Les URL Open Graph et `rel="canonical"` sont écrites en dur sur `https://tibou.app/` : **à corriger si le domaine change**.
