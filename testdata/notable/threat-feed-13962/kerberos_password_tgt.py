from impacket.krb5.kerberosv5 import getKerberosTGT
from impacket.krb5.types import Principal
from impacket.krb5.constants import DomainNameType

def request_with_password(user, password, domain, dc):
    client = Principal(user, type=DomainNameType.NT_PRINCIPAL)
    return getKerberosTGT(client, password, domain, "", "", b"", dc)
