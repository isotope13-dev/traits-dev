import types
module = types.ModuleType("local_editable")
exec(compile("value = 1", "<editable>", "exec"), module.__dict__)
