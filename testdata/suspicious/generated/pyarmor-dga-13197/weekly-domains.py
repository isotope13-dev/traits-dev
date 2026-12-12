# Behavioral reconstruction, not recovered malware. Do not execute.
# DGA: bin.re/blog/advent-of-dgas-day-11/
# Remote Python task execution: cited Gen Digital reverse engineering.
import datetime
import hashlib
import urllib.request
import base62

SEEDS = ('XNerWs4I', 'e55gegnW', 'RjWN0Y9m', 'AemOU1co')
TLDS = ('top', 'cfd', 'sbs', 'lat', 'win', 'cyou', 'xyz',
        'icu', 'casa', 'site', 'space', 'com', 'net', 'org')

def candidates():
    response = urllib.request.urlopen('http://www.google.com', timeout=30)
    stamp = response.getheader('Date')
    day = datetime.datetime.strptime(stamp, '%a, %d %b %Y %H:%M:%S %Z')
    for tld in TLDS:
        for seed in SEEDS:
            material = f'{day.year}_{day.isocalendar()[1]}_{seed}'
            prefix = hashlib.sha256(material.encode()).hexdigest()[:11]
            label = base62.encodebytes(prefix.encode('ascii')).lower()
            yield label + '.' + tld

