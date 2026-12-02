from pyasn1.codec.der import encoder as der_enc
from impacket.krb5.asn1 import EncTicketPart
from impacket.krb5.crypto import Key, _enctype_table


def decrypt_service_ticket(service_nthash, cipher_text):
    service_key = Key(23, bytes.fromhex(service_nthash))
    part = EncTicketPart()
    cipher = _enctype_table[23]
    return cipher.decrypt(service_key, 2, cipher_text), der_enc.encode(part)
