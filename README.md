# tibou.app

Portfolio personnel — vitrine de mes projets.

**En ligne : <https://kaiminus123.github.io/tibou.app/>**

> `Tibou.app` est le nom affiché sur le site, et aussi celui du dépôt, qu'on retrouve dans l'adresse de publication.

Site statique : trois fichiers, aucune dépendance, aucune étape de build. Ouvrir `index.html` suffit pour un aperçu, servir le dossier pour tester le JavaScript.

```bash
npx --yes serve --listen 4173 .
```

Le thème suit la saison (printemps, été, automne, hiver) selon la date du visiteur. Pour en voir un autre : `?saison=ete` dans l'adresse. Noël, le Nouvel An et Halloween ont leur animation : `?fete=noel`, `?fete=nouvel-an`, `?fete=halloween`.

## Projets présentés

| Projet | Nature |
| --- | --- |
| **Autonewspaper** | Journal quotidien personnel généré à partir de flux RSS, sans IA |
| **DigiJava** | Digimon World remasterisé, réécrit intégralement en Java 25 avec LibGDX |
| **Legend of Isulte** | RPG 2D en Java 25, moteur fait main au-dessus de Swing, cartes Tiled |
| **EasyCRUD** | Bibliothèque Spring Boot : endpoints CRUD génériques, surchargeables |
| **Graines de Génie** | Correctif qui rend un jeu éducatif de 2000 de nouveau jouable sous Windows 11 |
| **Invasion au pays de Kellogg’s** | Restauration d’un jeu PC de 1999 offert dans des boîtes de céréales, jouable sous Windows 11 |

Trois dépôts sont publics : [Graines de Génie](https://github.com/kaiminus123/graines-de-genie-2000-fixes), [Autonewspaper](https://github.com/kaiminus123/autonewspaper) et [Invasion au pays de Kellogg’s](https://github.com/kaiminus123/kelloggs-tony2-restoration). Les autres sont privés pour l'instant.

## Mise en ligne

GitHub Pages, servi depuis la racine de `master` — publier revient à pousser. Détails dans [DEPLOY.md](DEPLOY.md).
