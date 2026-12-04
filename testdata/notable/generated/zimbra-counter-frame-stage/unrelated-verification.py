import requests

def client(options, display):
    transport = requests.Session()
    display.verify = not options.no_certificate_check
    return transport
