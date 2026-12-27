"""Évalue le routage (gratuit, sans appel IA). --full : appelle aussi /ask (Power BI + clé API requis)."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from backend import router, scope

ok = 0
rows = [json.loads(l) for l in open(Path(__file__).parent / "questions.jsonl", encoding="utf-8")]
for r in rows:
    m = router.match(r["question"]) if scope.in_scope(r["question"]) else None
    route = "scope" if not scope.in_scope(r["question"]) else ("router" if m else "llm")
    good = route == r["route"] and (r["outil"] is None or (m and m[0] == r["outil"]))
    ok += good
    print(f"{'OK ' if good else 'KO '} {route:6} {m[0] if m else '-':15} {r['question']}")
    if "--full" in sys.argv:
        from backend.app import answer
        print("     →", answer(r["question"])["reponse"][:160])
print(f"\nScore routage : {ok}/{len(rows)}")
sys.exit(0 if ok == len(rows) else 1)
