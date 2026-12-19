from pathlib import Path

stage = Path(__file__).resolve().parent.joinpath("stage.py")
src = open(stage).read()
ns = {}
exec(src, ns)
