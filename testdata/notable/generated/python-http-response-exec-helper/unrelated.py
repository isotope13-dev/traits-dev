import requests


def check_url(url):
    return requests.get(url).status_code


def run_node(node):
    exec(node.text)
