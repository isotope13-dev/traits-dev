import hashlib
import hmac
import re

PURPOSE = b"WebForms.HiddenFieldPageStatePersister.ClientState"

def audit_local_webconfig(xml_text, viewstate_bytes, viewstate_gen):
    # Local offline validator for ASP.NET web.config machineKey rotation checks
    m = re.search(r'validationKey="([0-9a-f]+)".*decryptionKey="([0-9a-f]+)"', xml_text)
    if not m or "__VIEWSTATE" not in xml_text or "__VIEWSTATEGENERATOR" not in xml_text:
        return False
    ctx = b"TemplateSourceDirectory: /APP\nType: DEFAULT_ASPX"
    derived = hmac.new(bytes.fromhex(m.group(1)), PURPOSE + ctx, hashlib.sha512).digest()
    return hmac.compare_digest(derived[:32], viewstate_bytes[:32])
