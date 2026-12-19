from pathlib import Path

script_dir = Path(__file__).resolve().parent
hints_path = script_dir.parent.parent / "torch" / "_dynamo" / "graph_break_hints.py"
hints_source = open(hints_path).read()
hints_namespace = {}
exec(hints_source, hints_namespace)
