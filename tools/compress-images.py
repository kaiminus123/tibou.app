#!/usr/bin/env python3
"""Génère les WebP d'affichage à partir des PNG de `assets/`.

Les PNG d'origine ne sont jamais modifiés : ils restent les cibles des liens
« ouvrir en grand » des fiches projet. Seuls les WebP sont affichés dans la page.

Cet outil ne fait pas partie du site — il n'y a toujours aucune étape de build
pour publier. À relancer uniquement quand de nouvelles captures arrivent.

    python -m venv .venv
    .venv/Scripts/pip install pillow      # ou .venv/bin/pip sous Unix
    .venv/Scripts/python tools/compress-images.py

Après exécution, reporter les dimensions affichées dans les attributs
`width`/`height` des `<img>` de index.html : elles doivent correspondre au
fichier WebP, pas au PNG d'origine, sinon le navigateur réserve la mauvaise
place et la page saute au chargement.
"""

import pathlib
from PIL import Image

ASSETS = pathlib.Path(__file__).resolve().parent.parent / "assets"

# La galerie affiche au plus 320 px de haut (clamp(190px, 27vw, 320px)).
# On vise le double pour les écrans à forte densité, sans jamais agrandir.
MAX_H = 640
MAX_W = 1200
QUALITY = 82

# Captures de code : le texte doit rester net, donc ni perte ni redimensionnement.
# Elles sont petites, le lossless coûte moins cher que le lossy redimensionné.
LOSSLESS = {"EasyCrud_abstract.png", "EasyCrud_controller.png"}


def main():
    rows = []

    for src in sorted(ASSETS.glob("*.png")):
        lossless = src.name in LOSSLESS

        with Image.open(src) as im:
            im = im.convert("RGB")
            width, height = im.size
            new_size = (width, height)

            if not lossless:
                scale = min(MAX_W / width, MAX_H / height, 1.0)
                if scale < 1.0:
                    new_size = (round(width * scale), round(height * scale))
                    im = im.resize(new_size, Image.LANCZOS)

            dst = src.with_suffix(".webp")

            if lossless:
                im.save(dst, "WEBP", lossless=True, method=6)
            else:
                im.save(dst, "WEBP", quality=QUALITY, method=6)

        rows.append((src, dst, new_size, "lossless" if lossless else f"q{QUALITY}"))

    before = sum(src.stat().st_size for src, _, _, _ in rows)
    after = sum(dst.stat().st_size for _, dst, _, _ in rows)

    for src, dst, size, mode in rows:
        print(
            f"{src.name:26} {src.stat().st_size / 1024:7.0f} Ko"
            f"  ->  {dst.name:26} {size[0]:>4}x{size[1]:<4}"
            f" {dst.stat().st_size / 1024:6.0f} Ko  {mode}"
        )

    print(f"\nTotal : {before / 1024:.0f} Ko  ->  {after / 1024:.0f} Ko ({after / before:.0%})")
    print("\nAttributs à reporter dans index.html :")
    for _, dst, size, _ in rows:
        print(f'  {dst.name:26} width="{size[0]}" height="{size[1]}"')


if __name__ == "__main__":
    main()
