from impacket.krb5.asn1 import EncTicketPart
from impacket.krb5.types import Principal

def describe(raw_ticket):
    parsed = EncTicketPart()
    parsed.load(raw_ticket)
    print(parsed['sname'], parsed['crealm'])
    return parsed

if __name__ == "__main__":
    describe(b"")
