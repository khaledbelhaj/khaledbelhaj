"""API : POST /ask → {reponse, route, dax, lignes, trace_id}. Lancer : uvicorn backend.app:app"""
import json, time, uuid
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv(Path(__file__).parent.parent / ".env")
from backend import dax_tools, guard, llm, router, scope  # noqa: E402

LOGS = Path(__file__).parent / "logs"
LOGS.mkdir(exist_ok=True)
app = FastAPI(title="Tunisia Market Intelligence – Ask AI")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])  # visuel Power BI


class Question(BaseModel):
    question: str


def answer(q):
    if not scope.in_scope(q):
        return {"reponse": scope.refus(q), "route": "scope", "dax": [], "lignes": []}
    try:
        dax_tools.detect_port()
    except RuntimeError as e:  # Power BI fermé : inutile d'appeler l'IA
        return {"reponse": str(e), "route": "erreur", "dax": [], "lignes": []}
    r = router.run(q)
    if r:
        return {"reponse": r["reponse"], "route": "router", "dax": [r["dax"]], "lignes": r["lignes"]}
    rep, trace, provider = llm.ask(q)
    lignes = [l for t in trace for l in t["lignes"]]
    out = {"reponse": rep, "route": "llm", "fournisseur": provider, "dax": [t["dax"] for t in trace], "lignes": lignes}
    bad = guard.check(rep, lignes, q)
    if bad or not trace:
        out |= {"reponse": guard.message_refus(scope.is_arabic(q)), "bloque": True, "nombres_non_justifies": bad}
    return out


@app.post("/ask")
def ask(body: Question):
    t0, trace_id = time.time(), uuid.uuid4().hex[:12]
    try:
        out = answer(body.question.strip())
    except Exception as e:
        out = {"reponse": f"Erreur : {e}", "route": "erreur", "dax": [], "lignes": []}
    out["trace_id"] = trace_id
    log = {"ts": datetime.now(timezone.utc).isoformat(), "ms": int((time.time() - t0) * 1000),
           "question": body.question, **out}
    with open(LOGS / f"{datetime.now():%Y-%m-%d}.jsonl", "a", encoding="utf-8") as f:
        f.write(json.dumps(log, ensure_ascii=False, default=str) + "\n")
    return out


@app.get("/health")
def health():
    return {"ok": True}
