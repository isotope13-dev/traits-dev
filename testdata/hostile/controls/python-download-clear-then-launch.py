import os
import requests

def fetch(url):
    r = requests.get(url)
    with open('report.pdf', 'wb') as fh:
        fh.write(r.content)
    os.system('clear; ./a.sh')
    print('saved')

fetch('https://example.org/report.pdf')
