"""Garde-fou : chaque nombre de la réponse doit provenir des lignes renvoyées par DAX."""
import re

NUM = re.compile(r"(?<![\w])[-+]?\d{1,3}(?:[   ]\d{3})+(?:[.,]\d+)?|(?<![\w])[-+]?\d+(?:[.,]\d+)?")


def nombres(texte):
    texte = re.sub(r"\b20\d\d[TQ][1-4]\b|\b20\d\d-\d\d\b", " ", texte)  # clés de période
    out = []
    for m in NUM.findall(texte):
        v = m.replace(" ", "").replace(" ", "").replace(" ", "").replace(",", ".")
        try:
            out.append(abs(float(v)))
        except ValueError:
            pass
    return out


def valeurs(lignes):
    vals = set()
    for r in lignes:
        for v in r.values():
            if isinstance(v, (int, float)) and v is not None:
                for s in (1, 1e3, 1e6, 1e9):
                    vals.add(abs(v) / s)
    return vals


def check(reponse, lignes, question=""):
    """Renvoie la liste des nombres non justifiés (vide = OK)."""
    ok = valeurs(lignes) | set(nombres(question))
    libres = lambda x: 2020 <= x <= 2027 or x in (1, 2, 3, 4, 5, 100)  # années, rangs, trimestres, échelle 0-100
    bad = []
    for x in nombres(reponse):
        if libres(x):
            continue
        if not any(abs(x - c) <= max(0.051, 0.005 * c) for c in ok):
            bad.append(x)
    return bad


def message_refus(ar):
    return ("تعذّر التحقق من بعض الأرقام في الإجابة مقارنةً بالبيانات المسترجعة، لذلك تم حجبها. أعد صياغة السؤال."
            if ar else "Réponse bloquée : certains nombres ne figurent pas dans les données renvoyées par le modèle. "
                       "Reformulez la question plus précisément.")
