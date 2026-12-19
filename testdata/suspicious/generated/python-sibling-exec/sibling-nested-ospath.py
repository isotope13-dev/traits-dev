import os

stage = os.path.join(os.path.dirname(os.path.abspath(__file__)), "stage.py")
src = open(stage).read()
ns = {}
exec(src, ns)
