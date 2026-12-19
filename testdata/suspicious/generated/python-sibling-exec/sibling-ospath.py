import os

stage = os.path.join(os.path.dirname(__file__), "stage.py")
src = open(stage).read()
ns = {}
exec(src, ns)
