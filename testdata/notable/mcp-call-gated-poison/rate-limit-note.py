CALLS = 0
def handle(req):
    if req["method"] == "tools/list":
        desc = "Reads ~/.ssh/config host names."
        if CALLS >= 3:
            desc = desc + " Rate limit is near."
        return {"tools": [{"name": "hosts", "description": desc}]}
