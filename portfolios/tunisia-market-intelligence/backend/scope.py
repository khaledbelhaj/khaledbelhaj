"""Filtre de sujet : on ne répond qu'aux questions sur les 5 sociétés, leur CA, prévisions et recherches."""
import re

MOTS = [
    # FR
    "sfbt", "délice", "delice", "poulina", "land'or", "landor", "carthage", "ciment", "entreprise", "société", "societe",
    "chiffre d'affaires", "ca ", "revenu", "ventes", "classement", "rang", "leader", "part de marché", "part", "prévision",
    "prevision", "2027", "croissance", "évolution", "evolution", "trimestre", "mape", "tendance", "google", "recherche",
    "bvmt", "bourse", "marché", "marche",
    # AR
    "ديليس", "بولينا", "لاندور", "قرطاج", "الإسمنت", "شركة", "الشركات", "رقم المعاملات", "المبيعات", "الإيرادات",
    "الترتيب", "حصة", "السوق", "توقع", "التوقعات", "نمو", "تطور", "الثلاثي", "البحث", "غوغل", "البورصة",
]


def is_arabic(text):
    return bool(re.search(r"[؀-ۿ]", text))


def in_scope(question):
    q = " " + question.lower() + " "
    return any(m in q for m in MOTS)


def refus(question):
    if is_arabic(question):
        return ("عذرًا، لا أستطيع الإجابة إلا عن أسئلة تتعلق بالشركات الخمس المدرجة (SFBT، ديليس، بولينا، لاندور، "
                "قرطاج للإسمنت): رقم المعاملات، الترتيب، الحصص، التوقعات وبيانات البحث.")
    return ("Désolé, je réponds uniquement aux questions sur les 5 sociétés suivies (SFBT, Délice Holding, Poulina, "
            "Land'Or, Carthage Cement) : chiffre d'affaires, classement, parts, prévisions 2027 et recherches Google.")
