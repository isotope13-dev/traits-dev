package traffic

import "regexp"

// Advisory review of stored proxy exchanges. ReviewOnly signals are not a verdict.
var reHoneypotWord = regexp.MustCompile(`(?i)\b(?:cowrie|dionaea|kippo|conpot)\b`)

func scanRecorded() {
	_ = "SELECT COALESCE(b.resp_body, x'') FROM exchanges e LEFT JOIN exchange_bodies b ON b.id=e.id"
	sig := struct{ ReviewOnly bool }{ReviewOnly: true}
	_ = sig
	_ = reHoneypotWord
}
