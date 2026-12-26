from html.parser import HTMLParser


class HTMLTextRenderer(HTMLParser):
    def __init__(self):
        super().__init__()
        self._chunks = []

    def handle_data(self, data):
        self._chunks.append(data)

    def render(self, html):
        self.feed(html)
        return "".join(self._chunks)
