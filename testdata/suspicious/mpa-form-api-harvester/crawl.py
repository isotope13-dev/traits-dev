import ssl
import requests
from html.parser import HTMLParser


class FormParser(HTMLParser):
    def handle_starttag(self, tag, attrs):
        if tag == "form":
            action = dict(attrs).get("action")
            self.action = action


FORM_RE = '"form"'
ACTION_RE = '"action"'
API_RE = "api|/rest"

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE


def crawl(url):
    body = requests.get(url, verify=False).text
    parser = FormParser()
    parser.feed(body)
    return parser.action, FORM_RE, ACTION_RE, API_RE
