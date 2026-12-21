#!/usr/bin/env python3
import base64
import xmlsec
from lxml import etree
import requests

doc = etree.fromstring(
    b'<samlp:Response xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol" '
    b'xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">'
    b'<saml:Assertion><saml:Subject><saml:NameID>jdoe</saml:NameID>'
    b'</saml:Subject></saml:Assertion></samlp:Response>'
)
ctx = xmlsec.SignatureContext()
ctx.key = xmlsec.Key.from_file("idp.pem", xmlsec.KeyFormat.PEM)
ctx.sign(doc)
b64 = base64.b64encode(etree.tostring(doc)).decode()
requests.post("https://sap.example.com/sap/saml2/sp/acs/001", data={"SAMLResponse": b64})
