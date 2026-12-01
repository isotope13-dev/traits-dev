package samltest

import (
	"encoding/base64"
	"net/url"
	"strings"
)

const signedSAML = `<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">` +
	`<ds:Signature xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><ds:SignatureValue>AAAA</ds:SignatureValue></ds:Signature>` +
	`<saml:NameID>user@example.com</saml:NameID></saml:Assertion>`

func samlDecode(v string) string {
	b, err := base64.StdEncoding.DecodeString(strings.ReplaceAll(v, " ", "+"))
	if err != nil {
		return ""
	}
	return string(b)
}

func submit(raw string) string {
	return "/acs?SAMLResponse=" + url.QueryEscape(raw)
}
