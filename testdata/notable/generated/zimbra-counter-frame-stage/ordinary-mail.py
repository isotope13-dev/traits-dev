import json
state = json.dumps({"theme": "dark"})
script = "const request = new XMLHttpRequest();"
logo = "<img src=x onerror='this.remove()'>"
local = "Support Team"
quoted = f'"{local}"'
message = {}
message["From"] = f"{quoted}@support.example"
body = '<textarea id=x style="display:none">ordinary state</textarea>'
