from html.parser import HTMLParser


def extract_text(html):
    parser = HTMLParser()
    parser.feed(html)
    parser.close()
    return parser
