from pathlib import Path

stage = Path(__file__).resolve().parent / "stage.py"
src = open(stage).read()
ns = {}
exec(src, ns)
