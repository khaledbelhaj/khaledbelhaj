"""Génère pbip/ : modèle TMDL (import CSV de data/processed) + rapport PBIR 3 pages + thème Gold Report."""
import json, re, shutil, uuid
from pathlib import Path

ROOT = Path(__file__).parent
DATA = (ROOT / "data" / "processed").resolve()
OUT = ROOT / "pbip"
NAME = "TunisiaMarket"
SM, RP = OUT / f"{NAME}.SemanticModel", OUT / f"{NAME}.Report"
T = "\t"


def gid(s):
    return str(uuid.uuid5(uuid.NAMESPACE_URL, f"tmi/{s}"))


def q(n):
    return n if re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", n) else "'" + n.replace("'", "''") + "'"


def write(path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    if not isinstance(content, str):
        content = json.dumps(content, ensure_ascii=False, indent=2)
    path.write_text(content, encoding="utf-8", newline="\n")


# ---------- Modèle ----------
I, D, S, DT = ("int64", "Int64.Type"), ("double", "type number"), ("string", "type text"), ("dateTime", "type date")
TABLES = {  # table: (csv, [(colonne, type)])
    "Entreprise": ("dim_entreprise", [("entreprise_id", I), ("entreprise", S), ("ticker", S), ("secteur", S)]),
    "Calendrier": ("dim_date", [("date", DT), ("annee", I), ("mois", I), ("trimestre_num", I),
                                ("trimestre", S), ("mois_label", S)]),
    "Gouvernorat": ("dim_gouvernorat", [("gouvernorat_id", I), ("gouvernorat", S), ("population", D),
                                        ("part_urbaine_pct", D), ("source", S)]),
    "Revenus": ("fact_revenus", [("entreprise_id", I), ("date", DT), ("trimestre", S), ("ca_dt", D), ("source", S)]),
    "Trends": ("fact_trends", [("entreprise_id", I), ("date", DT), ("marque", S), ("interet", D)]),
    "Prevision": ("fact_forecast", [("entreprise_id", I), ("date", DT), ("trimestre", S),
                                    ("prevision_dt", D), ("type", S)]),
    "MetriquesPrevision": ("metrics_forecast", [("entreprise_id", I), ("methode", S), ("nb_points", I),
                                                ("mape_pct", D)]),
    "Notes": ("notes", [("page", S), ("ordre", I), ("titre", S), ("texte", S)]),
}
HIDDEN = {"entreprise_id", "gouvernorat_id"}

M, P, MM = "#,0", "0.0%", "CALCULATE([CA total], REMOVEFILTERS(Calendrier), Calendrier[annee] = {})"
MEASURES = [  # (nom, expression, format, dossier)
    ("CA total", "SUM(Revenus[ca_dt])", M, "CA"),
    ("CA N-1", "VAR idx = SELECTCOLUMNS(VALUES(Calendrier[trimestre_index]), \"i\", Calendrier[trimestre_index] - 4)\n"
               "RETURN CALCULATE([CA total], REMOVEFILTERS(Calendrier), TREATAS(idx, Calendrier[trimestre_index]))", M, "CA"),
    ("CA YoY %", "DIVIDE([CA total] - [CA N-1], [CA N-1])", P, "CA"),
    ("CA YTD", "VAR a = MAX(Calendrier[annee])\nVAR d = MAX(Calendrier[date])\n"
               "RETURN CALCULATE([CA total], REMOVEFILTERS(Calendrier), Calendrier[annee] = a, Calendrier[date] <= d)", M, "CA"),
    ("CA 2021", MM.format(2021), M, "CA"),
    ("CA 2025", MM.format(2025), M, "CA"),
    ("CAGR 2021-2025", "IF([CA 2021] > 0 && [CA 2025] > 0, ([CA 2025] / [CA 2021]) ^ (1 / 4) - 1)", P, "CA"),
    ("Part de marché %", "DIVIDE([CA total], CALCULATE([CA total], REMOVEFILTERS(Entreprise)))", P, "CA"),
    ("Rang CA", "IF(HASONEVALUE(Entreprise[entreprise]) && NOT ISBLANK([CA total]), "
                "RANKX(ALL(Entreprise[entreprise]), [CA total]))", "0", "CA"),
    ("Nb trimestres renseignés", "COUNTROWS(Revenus)", "0", "CA"),
    ("Couverture données %", "DIVIDE(COUNTROWS(Revenus), COUNTROWS(Entreprise) * 22)", P, "CA"),
    ("Intérêt Trends moyen", "AVERAGE(Trends[interet])", "0.0", "Trends"),
    ("Corrélation CA Trends",
     "VAR t = FILTER(ADDCOLUMNS(VALUES(Calendrier[trimestre]), \"x\", [CA total], \"y\", [Intérêt Trends moyen]),\n"
     "    NOT ISBLANK([x]) && NOT ISBLANK([y]))\n"
     "VAR mx = AVERAGEX(t, [x])\nVAR my = AVERAGEX(t, [y])\n"
     "VAR cv = SUMX(t, ([x] - mx) * ([y] - my))\n"
     "VAR sd = SQRT(SUMX(t, ([x] - mx) ^ 2)) * SQRT(SUMX(t, ([y] - my) ^ 2))\n"
     "RETURN IF(COUNTROWS(t) >= 3, DIVIDE(cv, sd))", "0.00", "Trends"),
    ("Prévision", "SUM(Prevision[prevision_dt])", M, "Prévisions"),
    ("Prévision 2027", "CALCULATE([Prévision], Calendrier[annee] = 2027)", M, "Prévisions"),
    ("Croissance prévue 2027 %", "DIVIDE([Prévision 2027], [CA 2025]) - 1", P, "Prévisions"),
    ("MAPE %", "DIVIDE(AVERAGE(MetriquesPrevision[mape_pct]), 100)", P, "Prévisions"),
    ("CA indice base 100", "VAR t0 = CALCULATE(MIN(Revenus[date]), REMOVEFILTERS(Calendrier))\n"
                           "VAR base = CALCULATE([CA total], REMOVEFILTERS(Calendrier), Calendrier[date] = t0)\n"
                           "RETURN IF(NOT ISBLANK([CA total]), DIVIDE([CA total], base) * 100)", "0", "CA"),
    ("Leader CA", "CONCATENATEX(TOPN(1, VALUES(Entreprise[entreprise]), [CA total]), Entreprise[entreprise])", None, "CA"),
    ("Part du leader %", "DIVIDE(MAXX(VALUES(Entreprise[entreprise]), [CA total]), [CA total])", P, "CA"),
    ("Couleur rang", "SWITCH([Rang CA], 1, \"#0B6E69\", 2, \"#C2922F\", \"#B5AA95\")", None, "Format"),
    ("Population totale", "SUM(Gouvernorat[population])", M, "Marché"),
    ("CA par habitant", "DIVIDE([CA total], [Population totale])", "#,0.00", "Marché"),
]


def m_source(csv, cols):
    types = ", ".join(f'{{"{c}", {t[1]}}}' for c, t in cols)
    lines = ["let",
             f'    Source = Csv.Document(File.Contents(DataFolder & "\\{csv}.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),',
             "    Promoted = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),",
             f'    Typed = Table.TransformColumnTypes(Promoted, {{{types}}}, "en-US")',
             "in", "    Typed"]
    return "\n".join(T * 4 + l for l in lines)


def table_tmdl(name, csv, cols):
    out = [f"table {q(name)}", f"{T}lineageTag: {gid(name)}", ""]
    for c, (dt, _) in cols:
        out += [f"{T}column {q(c)}", f"{T*2}dataType: {dt}"]
        if dt == "dateTime":
            out.append(f"{T*2}formatString: yyyy-mm-dd")
        out.append(f"{T*2}summarizeBy: {'sum' if dt == 'double' and c not in ('part_urbaine_pct', 'mape_pct') else 'none'}")
        if c in HIDDEN:
            out.append(f"{T*2}isHidden")
        out += [f"{T*2}sourceColumn: {c}", f"{T*2}lineageTag: {gid(name + c)}", ""]
    if name == "Calendrier":
        out += [f"{T}column trimestre_index = Calendrier[annee] * 4 + Calendrier[trimestre_num]",
                f"{T*2}dataType: int64", f"{T*2}summarizeBy: none", f"{T*2}isHidden",
                f"{T*2}lineageTag: {gid('trimestre_index')}", ""]
    if name == "Notes":
        out += [f"{T}column note = Notes[titre] & UNICHAR(10) & Notes[texte]",
                f"{T*2}dataType: string", f"{T*2}summarizeBy: none", f"{T*2}lineageTag: {gid('note')}", ""]
    out += [f"{T}partition {q(name)} = m", f"{T*2}mode: import", f"{T*2}source =", m_source(csv, cols), ""]
    return "\n".join(out)


def measures_tmdl():
    out = ["table _Mesures", f"{T}lineageTag: {gid('_Mesures')}", ""]
    for n, expr, fmt, folder in MEASURES:
        if "\n" in expr:
            out.append(f"{T}measure {q(n)} =")
            out += [T * 3 + l for l in expr.split("\n")]
        else:
            out.append(f"{T}measure {q(n)} = {expr}")
        out += ([f"{T*2}formatString: {fmt}"] if fmt else []) + [f"{T*2}displayFolder: {folder}", f"{T*2}lineageTag: {gid('m' + n)}", ""]
    out += [f"{T}column Valeur", f"{T*2}dataType: string", f"{T*2}isHidden", f"{T*2}summarizeBy: none",
            f"{T*2}sourceColumn: Valeur", f"{T*2}lineageTag: {gid('mval')}", "",
            f"{T}partition _Mesures = m", f"{T*2}mode: import", f"{T*2}source =",
            T * 4 + "#table(type table [Valeur = text], {})", ""]
    return "\n".join(out)


RELS = [(f, c, t) for f in ("Revenus", "Trends", "Prevision") for c, t in (("entreprise_id", "Entreprise"), ("date", "Calendrier"))]
RELS.append(("MetriquesPrevision", "entreprise_id", "Entreprise"))


def build_model():
    d = SM / "definition"
    write(SM / "definition.pbism", {"version": "4.2", "settings": {}})
    write(d / "database.tmdl", "database\n\tcompatibilityLevel: 1600\n")
    refs = "\n".join(f"ref table {q(t)}" for t in [*TABLES, "_Mesures"])
    write(d / "model.tmdl", f"model Model\n{T}culture: fr-FR\n{T}defaultPowerBIDataSourceVersion: powerBI_V3\n"
                            f"{T}sourceQueryCulture: fr-FR\n{T}discourageImplicitMeasures\n\n{refs}\n")
    write(d / "expressions.tmdl", f'expression DataFolder = "{DATA}" meta [IsParameterQuery=true, Type="Text", '
                                  f'IsParameterQueryRequired=true]\n{T}lineageTag: {gid("DataFolder")}\n')
    for name, (csv, cols) in TABLES.items():
        write(d / "tables" / f"{name}.tmdl", table_tmdl(name, csv, cols))
    write(d / "tables" / "_Mesures.tmdl", measures_tmdl())
    write(d / "relationships.tmdl", "\n".join(
        f"relationship {gid(f + c)}\n{T}fromColumn: {f}.{c}\n{T}toColumn: {t}.{c}\n" for f, c, t in RELS))


# ---------- Rapport (style "Market Intelligence" : crème, sarcelle, or) ----------
SCH = "https://developer.microsoft.com/json-schemas/fabric/item/report/definition"
C = dict(bg="#F5F0E7", card="#FFFFFF", border="#E8E1D4", teal="#0B6E69", teal_lt="#E3EFED", gold="#C2922F",
         gold_lt="#F6EBD3", txt="#1C2928", txt2="#4F5F5C", muted="#B5AA95", rail="#0E2F2C", rail_on="#1D5A55")
SOLID = lambda c: {"solid": {"color": c}}
THEME = {"name": "Tunisia Market Intelligence",
         "dataColors": [C["teal"], C["gold"], "#7FB8B3", "#E0C27A", "#4F8F8A", "#A07F3C", C["muted"], "#D3C9B6"],
         "foreground": C["txt"], "foregroundNeutralSecondary": C["txt2"], "background": C["card"],
         "tableAccent": C["teal"], "good": C["teal"], "bad": "#8A6516", "neutral": C["gold"],
         "textClasses": {"title": {"color": C["txt"], "fontFace": "Segoe UI Semibold", "fontSize": 12},
                         "label": {"color": C["txt2"], "fontFace": "Segoe UI", "fontSize": 10},
                         "callout": {"color": C["teal"], "fontFace": "Segoe UI Semibold", "fontSize": 24}},
         "visualStyles": {
             "*": {"*": {"background": [{"show": True, "color": SOLID(C["card"]), "transparency": 0}],
                         "border": [{"show": True, "color": SOLID(C["border"]), "radius": 14}],
                         "dropShadow": [{"show": True, "preset": "Custom", "color": SOLID("#3C2D14"), "transparency": 88,
                                         "shadowBlur": 16, "shadowDistance": 4, "angle": 90}],
                         "padding": [{"top": 12, "bottom": 12, "left": 14, "right": 14}],
                         "title": [{"fontColor": SOLID(C["txt"]), "fontSize": 12, "fontFamily": "Segoe UI Semibold"}],
                         "subTitle": [{"fontColor": SOLID(C["txt2"]), "fontSize": 9}],
                         "visualHeader": [{"show": False}],
                         "categoryAxis": [{"labelColor": SOLID(C["txt2"]), "fontSize": 9, "showAxisTitle": False,
                                           "gridlineShow": False}],
                         "valueAxis": [{"labelColor": SOLID(C["txt2"]), "fontSize": 9, "showAxisTitle": False,
                                        "gridlineColor": SOLID("#EFE9DD")}],
                         "legend": [{"labelColor": SOLID(C["txt2"]), "fontSize": 9, "showTitle": False}]}},
             "page": {"*": {"background": [{"color": SOLID(C["bg"]), "transparency": 0}],
                            "outspace": [{"color": SOLID("#ECE4D6"), "transparency": 0}]}},
             "tableEx": {"*": {"columnHeaders": [{"fontColor": SOLID(C["txt2"]), "backColor": SOLID(C["card"])}],
                               "values": [{"fontColorPrimary": SOLID(C["txt"]), "backColorPrimary": SOLID(C["card"]),
                                           "fontColorSecondary": SOLID(C["txt"]), "backColorSecondary": SOLID("#FBF8F2")}],
                               "grid": [{"gridHorizontalColor": SOLID(C["border"]), "gridVertical": False}]}},
             "slicer": {"*": {"items": [{"fontColor": SOLID(C["txt"])}]}}}}


def lit(v):
    return {"expr": {"Literal": {"Value": v}}}


def col(c):
    return {"solid": {"color": lit(f"'{c}'")}}


def fld(ref):  # "M:CA total" (mesure) ou "Entreprise.entreprise" (colonne)
    if ref.startswith("M:"):
        e, p, k = "_Mesures", ref[2:], "Measure"
    else:
        (e, p), k = ref.split("."), "Column"
    return {"field": {k: {"Expression": {"SourceRef": {"Entity": e}}, "Property": p}},
            "queryRef": f"{e}.{p}", "nativeQueryRef": p}


def container(vtype, x, y, w, h, roles=None, title=None, sub=None, objects=None, vco=None, filters=None):
    v = {"visualType": vtype}
    if roles:
        v["query"] = {"queryState": {r: {"projections": [fld(f) for f in fs]} for r, fs in roles.items()}}
        v["drillFilterOtherVisuals"] = True
    if objects:
        v["objects"] = objects
    vco = dict(vco or {})
    if title:
        vco["title"] = [{"properties": {"show": lit("true"), "text": lit(f"'{title}'")}}]
    if sub:
        vco["subTitle"] = [{"properties": {"show": lit("true"), "text": lit(f"'{sub}'")}}]
    if vco:
        v["visualContainerObjects"] = vco
    c = {"$schema": f"{SCH}/visualContainer/1.0.0/schema.json",
         "position": {"x": x, "y": y, "z": 0, "width": w, "height": h}, "visual": v}
    if filters:
        c["filterConfig"] = {"filters": filters}
    return c


PLAIN = {"background": [{"properties": {"show": lit("false")}}], "border": [{"properties": {"show": lit("false")}}],
         "dropShadow": [{"properties": {"show": lit("false")}}],
         "padding": [{"properties": {k: lit("0D") for k in ("top", "bottom", "left", "right")}}]}


def run(t, s, c, b=False, f="Segoe UI"):
    return {"value": t, "textStyle": {"fontSize": f"{s}pt", "fontWeight": "bold" if b else "normal", "color": c, "fontFamily": f}}


def text(paras, x, y, w, h, bg=None, radius=0, align=None):
    """paras = liste de paragraphes, chacun liste de runs."""
    vco = dict(PLAIN)
    if bg:
        vco["background"] = [{"properties": {"show": lit("true"), "color": col(bg), "transparency": lit("0D")}}]
        vco["border"] = [{"properties": {"show": lit("true"), "color": col(bg), "radius": lit(f"{radius}D")}}]
    ps = [{"textRuns": p, **({"horizontalTextAlignment": align} if align else {})} for p in paras]
    return container("textbox", x, y, w, h, vco=vco, objects={"general": [{"properties": {"paragraphs": ps}}]})


PAGE_KEYS = [("overview", "Vue d'ensemble", "Vue", "⌂"), ("tendances", "Tendances", "Tendances", "↗"),
             ("prevision", "Prévisions 2027", "Prévisions", "◔"), ("ask", "Ask AI", "Ask AI", "✦")]
SUBS = {"overview": "Chiffre d'affaires publié · 5 sociétés BVMT · 2021T1 – 2026T2 · cliquez une barre pour filtrer",
        "tendances": "Croissance comparée et saisonnalité · trimestres publiés au CMF",
        "prevision": "Holt-Winters par société · backtest sur les 4 derniers trimestres",
        "ask": "Questions en français ou en arabe · réponses tirées uniquement des requêtes DAX · API locale :8000"}


def nav(active):
    out = [text([[run(" ", 1, C["rail"])]], 0, 0, 84, 720, bg=C["rail"]),
           text([[run("TN", 13, "#FFFFFF", True)]], 18, 16, 48, 48, bg=C["teal"], radius=12, align="center")]
    for i, (key, name, short, icon) in enumerate(PAGE_KEYS):
        on, y = key == active, 92 + i * 80
        if on:
            out.append(text([[run(" ", 1, C["rail_on"])]], 8, y, 68, 68, bg=C["rail_on"], radius=12))
        out.append(text([[run(icon, 15, "#FFFFFF" if on else "#9FC2BE")],
                         [run(short, 8, "#FFFFFF" if on else "#9FC2BE", on)]], 8, y + 8, 68, 56, align="center"))
        out.append(container("actionButton", 8, y, 68, 68, objects={
            "icon": [{"properties": {"show": lit("false")}}],
            "fill": [{"properties": {"show": lit("true")}},
                     {"properties": {"fillColor": col(C["rail"]), "transparency": lit("100D")}, "selector": {"id": "default"}},
                     {"properties": {"fillColor": col("#FFFFFF"), "transparency": lit("90D")}, "selector": {"id": "hover"}}],
            "outline": [{"properties": {"show": lit("false")}}]},
            vco={**PLAIN, "visualLink": [{"properties": {
                "show": lit("true"), "type": lit("'PageNavigation'"), "navigationSection": lit(f"'{key}'"),
                "tooltip": lit(f"'Aller à : {name}'")}}]}))
    out.append(text([[run("TMI", 9, "#FFFFFF", True)], [run("modèle local", 7, "#9FC2BE")]], 4, 660, 76, 40, align="center"))
    return out


def header(key, title, idx):
    def slc(f, t, x, w):  # panneau slicer + petit libellé superposé
        s = container("slicer", x, 14, w, 58, {"Values": [f]},
                      objects={"data": [{"properties": {"mode": lit("'Dropdown'")}}],
                               "header": [{"properties": {"show": lit("false")}}],
                               "items": [{"properties": {"fontSize": lit("10D")}}]},
                      vco={"title": [{"properties": {"show": lit("false")}}],
                           "padding": [{"properties": {"top": lit("24D"), "bottom": lit("4D"),
                                                       "left": lit("10D"), "right": lit("10D")}}]})
        return [s, text([[run(t.upper(), 7, C["teal"], True)]], x + 12, 20, w - 24, 16)]
    return [text([[run(f"TUNISIA MARKET INTELLIGENCE  ·  ", 8, C["gold"], True), run(f"0{idx} / 0{len(PAGE_KEYS)}", 8, C["teal"], True)],
                  [run(title, 21, C["txt"], True)],
                  [run(SUBS[key], 9, C["txt2"])]], 108, 10, 440, 78),
            *slc("Entreprise.entreprise", "Entreprise", 560, 150), *slc("Entreprise.secteur", "Secteur", 718, 120),
            *slc("Calendrier.annee", "Année", 846, 84),
            container("actionButton", 938, 26, 54, 36, objects={
                "icon": [{"properties": {"show": lit("false")}}],
                "text": [{"properties": {"show": lit("true")}},
                         {"properties": {"text": lit("'✕'"), "fontSize": lit("9D"), "fontColor": col(C["txt"])},
                          "selector": {"id": "default"}}],
                "fill": [{"properties": {"show": lit("true")}},
                         {"properties": {"fillColor": col("#FFFFFF"), "transparency": lit("0D")}, "selector": {"id": "default"}}],
                "outline": [{"properties": {"show": lit("true")}},
                            {"properties": {"lineColor": col(C["border"]), "roundEdge": lit("18L")}, "selector": {"id": "default"}}]},
                vco={**PLAIN, "visualLink": [{"properties": {"show": lit("true"), "type": lit("'ClearAllSlicers'"),
                                                             "tooltip": lit("'Réinitialiser les filtres'")}}]})]


MONEY = {"CA total", "CA 2025", "Prévision 2027"}
ICONS = ["◎", "✦", "◈", "▲", "◷"]


def kpis(items):  # items = [(mesure, libellé)]
    n = len(items)
    w = (1152 - 14 * (n - 1)) // n
    out = []
    for i, (m, label) in enumerate(items):
        x = 108 + i * (w + 14)
        lbl = {"labels": [{"properties": {"fontSize": lit("16D" if m == "Leader CA" else "22D"), "color": col(C["teal"] if i % 2 == 0 else C["gold"])}}],
               "categoryLabels": [{"properties": {"show": lit("false")}}]}
        if m in MONEY:
            lbl["labels"][0]["properties"] |= {"labelDisplayUnits": lit("1000000D"), "labelPrecision": lit("0L")}
        out += [container("card", x, 92, w, 94, {"Values": [f"M:{m}"]}, objects=lbl,
                          vco={"padding": [{"properties": {"top": lit("34D"), "bottom": lit("4D"),
                                                           "left": lit("12D"), "right": lit("12D")}}]}),
                text([[run(ICONS[i % 5], 12, C["teal"])]], x + 12, 104, 30, 30, bg=C["teal_lt"], radius=8, align="center"),
                text([[run(label, 9, C["txt2"])]], x + 50, 110, w - 60, 22)]
    return out


def rank_bar(x, y, w, h, measure, title, sub):
    c = container("clusteredBarChart", x, y, w, h, {"Category": ["Entreprise.entreprise"], "Y": [f"M:{measure}"]}, title, sub,
                  objects={"labels": [{"properties": {"show": lit("true"), "labelDisplayUnits": lit("1000000D"),
                                                      "labelPrecision": lit("0L"), "color": col(C["txt"])}}],
                           "valueAxis": [{"properties": {"show": lit("false"), "gridlineShow": lit("false")}}],
                           "dataPoint": [{"properties": {"fill": {"solid": {"color": {"expr": {"Measure": {
                               "Expression": {"SourceRef": {"Entity": "_Mesures"}}, "Property": "Couleur rang"}}}}}},
                               "selector": {"data": [{"dataViewWildcard": {"matchingOption": 1}}]}}],
                           "categoryAxis": [{"properties": {"maxMarginFactor": lit("40L")}}]})
    c["visual"]["query"]["sortDefinition"] = {"sort": [{"field": fld(f"M:{measure}")["field"], "direction": "Descending"}],
                                              "isDefaultSort": True}
    return c


def notes(key):
    flt = [{"name": f"notes_{key}", "type": "Categorical",
            "field": {"Column": {"Expression": {"SourceRef": {"Entity": "Notes"}}, "Property": "page"}},
            "filter": {"Version": 2, "From": [{"Name": "n", "Entity": "Notes", "Type": 0}],
                       "Where": [{"Condition": {"In": {
                           "Expressions": [{"Column": {"Expression": {"SourceRef": {"Source": "n"}}, "Property": "page"}}],
                           "Values": [[{"Literal": {"Value": f"'{key}'"}}]]}}}]}}]
    sel = lambda c: {"metadata": c}
    return [container("tableEx", 958, 198, 302, 506, {"Values": ["Notes.ordre", "Notes.note"]}, "La lecture",
                      "Notes numérotées, tirées des chiffres du modèle",
                      objects={"values": [{"properties": {"wordWrap": lit("true"), "fontSize": lit("10D")}}],
                               "columnFormatting": [{"properties": {"backColor": col(C["teal"]), "fontColor": col("#FFFFFF"),
                                                                    "alignment": lit("'Center'"), "styleTotal": lit("false")},
                                                     "selector": sel("Notes.ordre")}],
                               "columnHeaders": [{"properties": {"fontColor": col(C["card"]), "fontSize": lit("6D"),
                                                                 "outline": lit("'None'")}}],
                               "grid": [{"properties": {"outlineColor": col(C["card"])}}],
                               "columnWidth": [{"properties": {"value": lit("34D")}, "selector": sel("Notes.ordre")},
                                               {"properties": {"value": lit("230D")}, "selector": sel("Notes.note")}],
                               "grid": [{"properties": {"gridHorizontal": lit("true"), "gridVertical": lit("false"),
                                                        "rowPadding": lit("12D")}}],
                               "total": [{"properties": {"totals": lit("false")}}]},
                      filters=flt)]


PLACEHOLDER = text([[run("Google Trends", 12, C["txt"], True)],
                    [run("Données à charger : exportez l'intérêt de recherche (pays : Tunisie) dans data/raw/trends.csv, "
                         "relancez build_data.py puis actualisez.", 10, C["txt2"])]],
                   644, 456, 300, 248, bg=C["gold_lt"], radius=14)

PAGES = {
    "overview": ([("Leader CA", "Leader du panel"), ("Part du leader %", "Sa part du CA"), ("CA 2025", "CA 2025 (M DT)"),
                  ("CAGR 2021-2025", "CAGR 2021-2025"), ("Couverture données %", "Trimestres publiés")],
                 [container("hundredPercentStackedColumnChart", 108, 198, 522, 506,
                            {"Category": ["Calendrier.annee"], "Y": ["M:CA total"], "Series": ["Entreprise.entreprise"]},
                            "Qui pèse quoi, année par année", "Part du CA publié · cliquez une société pour filtrer",
                            objects={"legend": [{"properties": {"position": lit("'Bottom'")}}]}),
                  rank_bar(644, 198, 300, 248, "CA total", "Classement par CA cumulé", "M DT · leader en sarcelle"),
                  container("clusteredBarChart", 644, 456, 300, 248, {"Category": ["Entreprise.secteur"], "Y": ["M:CA total"]},
                            "CA par secteur", "M DT cumulés",
                            objects={"labels": [{"properties": {"show": lit("true"), "labelDisplayUnits": lit("1000000D"),
                                                                "labelPrecision": lit("0L")}}],
                                     "valueAxis": [{"properties": {"show": lit("false")}}]})]),
    "tendances": ([("Leader CA", "Leader du panel"), ("CA 2025", "CA 2025 (M DT)"), ("CA YTD", "CA cumul année (M DT)"),
                   ("Nb trimestres renseignés", "Trimestres publiés"), ("Intérêt Trends moyen", "Intérêt Google (0-100)")],
                  [container("lineChart", 108, 198, 522, 506, {"Category": ["Calendrier.trimestre"], "Y": ["M:CA indice base 100"],
                                                               "Series": ["Entreprise.entreprise"]},
                             "Croissance comparée", "CA indice base 100 · 1er trimestre publié = 100",
                             objects={"legend": [{"properties": {"position": lit("'Bottom'")}}]}),
                   container("lineChart", 644, 198, 300, 248, {"Category": ["Calendrier.trimestre"], "Y": ["M:CA total"],
                                                               "Series": ["Entreprise.entreprise"]},
                             "CA trimestriel", "DT · saisonnalité visible chez SFBT",
                             objects={"legend": [{"properties": {"show": lit("false")}}]}),
                   PLACEHOLDER]),
    "prevision": ([("Prévision 2027", "Prévision 2027 (M DT)"), ("Croissance prévue 2027 %", "Croissance vs 2025"),
                   ("MAPE %", "Erreur moyenne (MAPE)"), ("CA 2025", "CA 2025 (M DT)"), ("Leader CA", "Leader du panel")],
                  [container("lineChart", 108, 198, 522, 506, {"Category": ["Calendrier.trimestre"], "Y": ["M:CA total", "M:Prévision"]},
                             "Réel et prévision", "DT · trimestres 2026T3 – 2027T4 prévus",
                             objects={"legend": [{"properties": {"position": lit("'Bottom'")}}]}),
                   rank_bar(644, 198, 300, 248, "Prévision 2027", "Prévision 2027 par société", "M DT"),
                   container("tableEx", 644, 456, 300, 248, {"Values": ["Entreprise.entreprise", "M:MAPE %", "MetriquesPrevision.nb_points"]},
                             "Fiabilité du modèle", "Backtest sur 4 trimestres",
                             objects={"total": [{"properties": {"totals": lit("false")}}]})]),
}


def custom_visual():
    """Embarque visual/dist/*.pbiviz (visuel Ask AI) dans Report/CustomVisuals/<guid>/. Renvoie (guid, package) ou None."""
    import zipfile
    pkgs = sorted((ROOT / "visual" / "dist").glob("*.pbiviz"))
    if not pkgs:
        return None
    with zipfile.ZipFile(pkgs[-1]) as z:
        guid = json.loads(z.read("package.json"))["visual"]["guid"]
        z.extractall(RP / "CustomVisuals" / guid)
    return guid, {"name": guid, "type": "CustomVisual", "items": [
        {"name": "package.json", "path": "package.json", "type": "CustomVisualMetadata"},
        {"name": f"{guid}.pbiviz.json", "path": f"resources/{guid}.pbiviz.json", "type": "CustomVisualJavascript"}]}


def build_report():
    d = RP / "definition"
    cv = custom_visual()
    if cv:
        PAGES["ask"] = ([], [container(cv[0], 108, 92, 1152, 612, {"contexte": ["Entreprise.entreprise"]})])
    else:
        PAGES["ask"] = ([], [text([[run("Visuel Ask AI non construit : lancez « pbiviz package » dans visual/ "
                                       "puis relancez build_pbip.py.", 12, C["txt2"])]], 108, 92, 1152, 100)])
    write(RP / "definition.pbir", {"version": "4.0", "datasetReference": {"byPath": {"path": f"../{NAME}.SemanticModel"}}})
    write(d / "version.json", {"$schema": f"{SCH}/versionMetadata/1.0.0/schema.json", "version": "2.0.0"})
    write(d / "report.json", {
        "$schema": f"{SCH}/report/1.0.0/schema.json",
        "layoutOptimization": "None",
        "themeCollection": {"customTheme": {"name": "TunisiaMI.json", "reportVersionAtImport": "5.59",
                                            "type": "RegisteredResources"}},
        "resourcePackages": [{"name": "RegisteredResources", "type": "RegisteredResources", "items": [
            {"name": "TunisiaMI.json", "path": "TunisiaMI.json", "type": "CustomTheme"}]}] + ([cv[1]] if cv else []),
        "settings": {"useStylableVisualContainerHeader": True, "useEnhancedTooltips": True,
                     "defaultDrillFilterOtherVisuals": True}})
    write(RP / "StaticResources" / "RegisteredResources" / "TunisiaMI.json", THEME)
    for idx, (key, title, _, _) in enumerate(PAGE_KEYS, 1):
        write(d / "pages" / key / "page.json", {"$schema": f"{SCH}/page/1.0.0/schema.json", "name": key,
                                                "displayName": title, "displayOption": "FitToPage",
                                                "height": 720, "width": 1280})
        k, charts = PAGES[key]
        vis = nav(key) + header(key, title, idx) + (kpis(k) + charts + notes(key) if k else charts)
        if cv and k:  # pastille « Ask AI » + panneau de chat par-dessus la colonne de droite
            vis.append(container(cv[0], 1000, 8, 260, 696, {"contexte": ["Entreprise.entreprise"]}, vco=PLAIN))
        for j, v in enumerate(vis):
            vid = f"{key}_v{j + 1:02d}"
            v["position"]["z"] = j * 100
            write(d / "pages" / key / "visuals" / vid / "visual.json", {**v, "name": vid})
    write(d / "pages" / "pages.json", {"$schema": f"{SCH}/pagesMetadata/1.0.0/schema.json",
                                       "pageOrder": [k for k, *_ in PAGE_KEYS], "activePageName": "overview"})


if __name__ == "__main__":
    shutil.rmtree(OUT, ignore_errors=True)
    build_model()
    build_report()
    write(OUT / f"{NAME}.pbip", {"version": "1.0", "artifacts": [{"report": {"path": f"{NAME}.Report"}}],
                                  "settings": {"enableAutoRecovery": True}})
    write(OUT / ".gitignore", "**/.pbi/localSettings.json\n**/.pbi/cache.abf\n")
    print(f"OK : {OUT / (NAME + '.pbip')}  |  {len(MEASURES)} mesures, {len(RELS)} relations, {len(PAGES)} pages, {len(TABLES)} tables")
    print(f"DataFolder = {DATA}")
