"""Run the SQL library on the Medivia synthetic data. Usage: python tools/run_sql.py [name-filter]"""
import pathlib, sys
import duckdb

root = pathlib.Path(__file__).resolve().parent.parent
lib = root / "sql-library"
con = duckdb.connect()
import os
os.chdir(root)
con.execute((lib / "00_setup.sql").read_text(encoding="utf-8"))
pattern = sys.argv[1] if len(sys.argv) > 1 else ""
files = [f for f in sorted(lib.glob("*/*.sql")) if pattern in f.name]
for f in files:
    print(f"\n== {f.relative_to(lib)}")
    print(con.sql(f.read_text(encoding="utf-8")))
print(f"\n{len(files)} queries executed without error.")
