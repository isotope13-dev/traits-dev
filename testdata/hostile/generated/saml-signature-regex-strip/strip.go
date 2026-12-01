package samlstrip

import "regexp"

var signatureRe = regexp.MustCompile(`(?s)<(\w+:)?Signature[\s>].*?</(\w+:)?Signature>`)
var assertionRe = regexp.MustCompile(`(?i)<(\w+:)?Assertion[\s>]`)

func stripSAMLSignature(xml string) string {
	return signatureRe.ReplaceAllString(xml, "")
}

func sendSAMLVariant(ip IP, ctx Ctx, httpClient Client, value string) {
	req := httpmsg.NewRequestResponseRaw(ip.BuildRequest([]byte(value)), ctx.Service())
	_, _, _ = httpClient.Execute(req, http.Options{NoClustering: true})
	_ = assertionRe
}
