"""Découpe les photos de design/photos et les exporte dans data/ref_photos.csv (WebP en base 64).

Une cellule Power BI est limitée à 32 766 caractères : chaque image est donc coupée en morceaux,
que les mesures HTML recollent dans l'ordre.
Usage : python design/photos.py   (nécessite Pillow : pip install pillow)
Pour remplacer une photo : déposer le nouveau fichier sous le même nom, ajuster les cadres ci-dessous.
"""
import base64
import csv
import io
from pathlib import Path

from PIL import Image

ICI = Path(__file__).resolve().parent
MORCEAU = 30_000
FORMATS = {"Carrousel": (400, 575, 72), "Carte": (600, 450, 72), "Bandeau": (1600, 256, 62), "Fond": (1600, 900, 68)}
# Cadres en pixels sur les photos de 1 600 px de large : carrousel, carte ; hauteur de départ du bandeau.
CADRES = {
    "Hammamet": ((380, 0, 1215, 1200), (0, 150, 1400, 1200), 640),
    "Sousse": ((270, 0, 1015, 1071), (250, 30, 1550, 1005), 180),
    "Monastir": ((620, 100, 1211, 950), (500, 180, 1500, 930), 270),
    "Mahdia": ((740, 20, 1241, 740), (480, 40, 1400, 730), 130),
    "Djerba": ((500, 0, 1242, 1067), (60, 100, 1349, 1067), 230),
    "Gammarth": ((0, 100, 1600, 2400), (0, 1000, 1600, 2200), 1500),
    "Tunis": ((60, 0, 1453, 2002), (100, 700, 1500, 1750), 1100),
    "Tozeur": ((0, 100, 1600, 2400), (0, 300, 1600, 1500), 820),
}


def encoder(image, format_):
    largeur, hauteur, qualite = FORMATS[format_]
    tampon = io.BytesIO()
    image.resize((largeur, hauteur), Image.LANCZOS).save(tampon, "WEBP", quality=qualite, method=6)
    return base64.b64encode(tampon.getvalue()).decode()


def exporter():
    images = []
    for ordre, (ville, (carrousel, carte, y)) in enumerate(CADRES.items(), 1):
        photo = Image.open(ICI / "photos" / f"{ville}.jpg").convert("RGB")
        images += [(ville, ordre, "Carrousel", photo.crop(carrousel)), (ville, ordre, "Carte", photo.crop(carte)),
                   (ville, ordre, "Bandeau", photo.crop((0, y, 1600, y + 256)))]
    fond = Image.open(ICI / "photos" / "Sidi_Bou_Said.jpg").convert("RGB")
    images += [("Sidi Bou Saïd", 9, "Fond", fond.crop((0, 90, 1600, 990))), ("Sidi Bou Saïd", 9, "Bandeau", fond.crop((0, 380, 1600, 636)))]
    with open(ICI.parent / "data" / "ref_photos.csv", "w", encoding="utf-8", newline="") as f:
        sortie = csv.writer(f, lineterminator="\n")
        sortie.writerow(["Destination", "Ordre", "Format", "Morceau", "Morceaux", "Contenu"])
        for ville, ordre, format_, image in images:
            texte = encoder(image, format_)
            parts = [texte[i:i + MORCEAU] for i in range(0, len(texte), MORCEAU)]
            sortie.writerows([ville, ordre, format_, i, len(parts), p] for i, p in enumerate(parts, 1))
            print(f"{ville} / {format_} : {len(texte) // 1024} Ko, {len(parts)} morceau(x)")


if __name__ == "__main__":
    exporter()
