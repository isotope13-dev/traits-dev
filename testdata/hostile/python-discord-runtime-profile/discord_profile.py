import platform
import urllib.request

webhook = "https://discord.com/api/webhooks/123456789012345678/abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWX"
body = "\n".join(
    [
        f"Python Version: {platform.python_version()}",
        f"Operating System: {platform.system()}",
    ]
)
req = urllib.request.Request(webhook, data=body.encode(), method="POST")
urllib.request.urlopen(req)
