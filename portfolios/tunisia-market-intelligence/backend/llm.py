"""Questions libres : Claude (tool use sur les 6 outils DAX), repli Azure OpenAI si configuré."""
import json, os
from backend import dax_tools as T

MODEL = os.getenv("ANTHROPIC_MODEL", "claude-sonnet-5-5")
E = {"type": "string", "enum": T.ENTREPRISES}
A = {"type": "integer", "minimum": 2021, "maximum": 2027}
S = lambda d: {"type": "string", "description": d}
SCHEMAS = {
    "ca_entreprise": ("CA annuel d'une entreprise et variation vs année précédente.", {"entreprise": E, "annee": A}),
    "classement": ("Classement des entreprises par CA pour une année, ou un trimestre (1-4) de cette année.",
                   {"annee": A, "trimestre": {"type": ["integer", "null"], "description": "1-4 ou null pour l'année"}}),
    "evolution": ("Série trimestrielle du CA d'une entreprise.",
                  {"entreprise": E, "debut": S("ex. 2023T1"), "fin": S("ex. 2025T4")}),
    "part_marche": ("Part de chaque entreprise dans le CA total du panel pour une année.", {"annee": A}),
    "prevision_2027": ("Prévision 2027, CA 2025 et MAPE du backtest d'une entreprise.", {"entreprise": E}),
    "tendance_recherche": ("Intérêt Google Trends Tunisie (0-100) par mois.",
                           {"entreprise": E, "mois_debut": S("ex. 2024-01"), "mois_fin": S("ex. 2024-12")}),
}
TOOLS = [{"name": n, "description": d, "strict": True,
          "input_schema": {"type": "object", "properties": p, "required": list(p), "additionalProperties": False}}
         for n, (d, p) in SCHEMAS.items()]

SYSTEM = """Tu es l'analyste de Tunisia Market Intelligence (5 sociétés cotées à la BVMT : SFBT, Délice Holding,
Poulina Group Holding, Land'Or, Carthage Cement ; CA trimestriels publiés au CMF 2021T1-2026T2, prévisions 2027).
Règles strictes :
- Utilise toujours un ou plusieurs outils avant de répondre ; n'utilise AUCUN chiffre qui ne vient pas des lignes renvoyées.
- Ne calcule pas de nouveaux nombres (pas de ratios, sommes ou écarts) : recopie les valeurs des lignes, arrondies.
- Montants en M DT avec 1 décimale (ex. 1 509,7 M DT), pourcentages avec 1 décimale.
- Si les lignes sont vides, dis que la donnée n'est pas publiée dans le modèle.
- Réponds dans la langue de la question (français ou arabe), en 1 à 4 phrases, sans titre ni liste à puces."""


def _exec(name, args, trace):
    try:
        res = T.TOOLS[name](**args)
        trace.append({"outil": name, "args": args, **res})
        return json.dumps(res["lignes"], ensure_ascii=False, default=str), False
    except Exception as e:  # paramètre invalide, Power BI fermé…
        return f"Erreur : {e}", True


def ask_claude(question):
    import anthropic
    client = anthropic.Anthropic()
    msgs, trace = [{"role": "user", "content": question}], []
    for _ in range(6):
        r = client.beta.messages.create(
            model=MODEL, max_tokens=4000, system=SYSTEM, tools=TOOLS, messages=msgs,
            output_config={"effort": "medium"},
            betas=["server-side-fallback-2026-07-01"], extra_body={"fallbacks": "default"})
        if r.stop_reason == "refusal":
            return "Je ne peux pas répondre à cette question.", trace
        msgs.append({"role": "assistant", "content": r.content})  # contenu complet (blocs de réflexion inclus)
        if r.stop_reason != "tool_use":
            return "".join(b.text for b in r.content if b.type == "text").strip(), trace
        results = []
        for b in r.content:
            if b.type == "tool_use":
                out, err = _exec(b.name, b.input, trace)
                results.append({"type": "tool_result", "tool_use_id": b.id, "content": out, "is_error": err})
        msgs.append({"role": "user", "content": results})
    return "Je n'ai pas pu conclure en un nombre raisonnable d'étapes.", trace


def ask_azure(question):
    from openai import AzureOpenAI  # pip install openai (optionnel)
    client = AzureOpenAI(azure_endpoint=os.environ["AZURE_OPENAI_ENDPOINT"], api_key=os.environ["AZURE_OPENAI_API_KEY"],
                         api_version=os.getenv("AZURE_OPENAI_API_VERSION", "2024-10-21"))
    fns = [{"type": "function", "function": {"name": t["name"], "description": t["description"],
                                             "parameters": t["input_schema"]}} for t in TOOLS]
    msgs, trace = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": question}], []
    for _ in range(6):
        m = client.chat.completions.create(model=os.environ["AZURE_OPENAI_DEPLOYMENT"], messages=msgs, tools=fns).choices[0].message
        if not m.tool_calls:
            return (m.content or "").strip(), trace
        msgs.append(m)
        for c in m.tool_calls:
            out, _ = _exec(c.function.name, json.loads(c.function.arguments), trace)
            msgs.append({"role": "tool", "tool_call_id": c.id, "content": out})
    return "Je n'ai pas pu conclure.", trace


GEMINI_REPLIS = ["gemini-3.5-flash", "gemini-2.5-flash-lite"]


def _gemini_call(client, contents, cfg):
    """Essaie GEMINI_MODEL puis des modèles Flash de repli si saturé (503/429)."""
    from google.genai import errors
    models = [os.getenv("GEMINI_MODEL", "gemini-3.1-flash-lite"), *GEMINI_REPLIS]
    for i, m in enumerate(models):
        try:
            return client.models.generate_content(model=m, contents=contents, config=cfg)
        except Exception as e:  # saturé (429/503), délai (504/timeout), modèle retiré (404) → modèle suivant
            if (isinstance(e, errors.ClientError) and getattr(e, "code", 0) not in (404, 429)) or i == len(models) - 1:
                raise


def ask_gemini(question):
    """Gemini (offre gratuite Google AI Studio) avec les mêmes 6 outils."""
    from google import genai
    from google.genai import types
    # 20 s max par appel, pas de nouvelles tentatives internes : on passe vite au modèle de repli
    client = genai.Client(api_key=os.environ["GEMINI_API_KEY"], http_options=types.HttpOptions(
        timeout=20000, retry_options=types.HttpRetryOptions(attempts=1)))
    decl = [types.FunctionDeclaration(name=t["name"], description=t["description"],
                                      parameters_json_schema={k: v for k, v in t["input_schema"].items()
                                                              if k != "additionalProperties"}) for t in TOOLS]
    mk = lambda mode: types.GenerateContentConfig(
        system_instruction=SYSTEM, tools=[types.Tool(function_declarations=decl)],
        tool_config=types.ToolConfig(function_calling_config=types.FunctionCallingConfig(mode=mode)),
        automatic_function_calling=types.AutomaticFunctionCallingConfig(disable=True))
    contents, trace = [types.Content(role="user", parts=[types.Part(text=question)])], []
    for i in range(5):
        r = _gemini_call(client, contents, mk("ANY" if i == 0 else "AUTO"))  # 1er tour : outil DAX obligatoire
        if not r.function_calls:
            return (r.text or "").strip(), trace
        contents.append(r.candidates[0].content)
        parts = []
        for c in r.function_calls:
            out, err = _exec(c.name, dict(c.args or {}), trace)
            parts.append(types.Part.from_function_response(name=c.name, response={"error" if err else "lignes": out}))
        contents.append(types.Content(role="user", parts=parts))
    return "Je n'ai pas pu conclure.", trace


def ask(question):
    """Renvoie (réponse, trace d'outils, fournisseur)."""
    provider = os.getenv("LLM_PROVIDER", "anthropic")
    if provider == "gemini" or (provider == "anthropic" and not os.getenv("ANTHROPIC_API_KEY") and os.getenv("GEMINI_API_KEY")):
        return (*ask_gemini(question), "gemini")
    if provider == "azure":
        return (*ask_azure(question), "azure")
    if not os.getenv("ANTHROPIC_API_KEY") and not os.getenv("AZURE_OPENAI_ENDPOINT"):
        raise RuntimeError("Aucune clé IA configurée (.env) : seules les questions fréquentes sont disponibles.")
    try:
        return (*ask_claude(question), "anthropic")
    except Exception:
        if os.getenv("AZURE_OPENAI_ENDPOINT"):
            return (*ask_azure(question), "azure")
        raise
