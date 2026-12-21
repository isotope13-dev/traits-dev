class Checker:
    def __init__(self, resolver):
        self.resolver = resolver

    def has_addr(self, name):
        return bool(self.resolver.query(name, "A"))
