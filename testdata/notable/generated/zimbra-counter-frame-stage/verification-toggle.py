import requests

def client(options):
    transport = requests.Session()
    transport.verify = not options.no_certificate_check
    return transport
