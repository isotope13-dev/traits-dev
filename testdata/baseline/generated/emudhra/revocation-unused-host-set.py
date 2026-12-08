REVOCATION = frozenset({"ocsp.revocation.invalid", "crl.revocation.invalid"})

class Proxy:
    def request(self, flow):
        if self.enabled and (flow.request.host in ADVERTISEMENTS):
            flow.kill()
