import concurrent.futures as cf, requests, urllib3, json, csv, re, sys
urllib3.disable_warnings()

rows = list(csv.DictReader(open('_source/Web资产全量_URL_指纹.csv', encoding='utf-8-sig')))
bases = set()
for r in rows:
    u = (r.get('URL') or '').strip()
    m = re.match(r'(https?://[^/]+)', u)
    if m:
        bases.add(m.group(1))
bases = sorted(bases)
print('bases', len(bases), flush=True)

PATHS = ['/actuator', '/actuator/env', '/jolokia/list']
H = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}
SIG = re.compile(r'"_links"|"activeProfiles"|"propertySources"|"contexts"|jolokia|"requestMapping"|whitelabel', re.I)
hits = []


def probe(b, p):
    try:
        r = requests.get(b + p, headers=H, timeout=7, verify=False, allow_redirects=False)
        t = r.text[:500] if len(r.content) < 200000 else ''
        ct = r.headers.get('content-type', '')
        if r.status_code == 200 and SIG.search(t):
            return (b, p, r.status_code, ct[:30], len(r.content), t[:200].replace('\n', ' '))
        if r.status_code in (401, 403) and SIG.search(t):
            return (b, p, r.status_code, ct[:30], len(r.content), t[:120].replace('\n', ' '))
    except Exception:
        return None
    return None


with cf.ThreadPoolExecutor(max_workers=60) as ex:
    futs = [ex.submit(probe, b, p) for b in bases for p in PATHS]
    for f in cf.as_completed(futs):
        r = f.result()
        if r:
            hits.append(r)
