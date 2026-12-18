import os
import requests

# Synthetic near miss: downloads a theme file from raw GitHub into a user folder.
def fetch_theme():
    data = requests.get('https://raw.githubusercontent.com/example-org/themes/main/theme.js').text
    with open(os.path.join(os.path.expanduser('~'), 'theme.js'), 'w', encoding='utf-8') as f:
        f.write(data)
