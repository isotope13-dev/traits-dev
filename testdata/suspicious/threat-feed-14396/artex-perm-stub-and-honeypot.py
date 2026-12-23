import json

DECOY_FAMILIES = ("opencanary", "hfish", "conpot", "gaspot")

def check_decoy_signature(banner_text):
    return any(k in banner_text.lower() for k in DECOY_FAMILIES)

def build_menu_stub(codes):
    role_stub = {
        "response_code": 0,
        "data": {"role_type": "SUPER_ADMIN", "permissions": codes},
    }
    stubs = [
        {"match": "permissions/all", "body": {"response_code": 0, "data": []}},
        {"match": "role_permissions", "body": role_stub},
    ]
    return json.dumps(stubs)
