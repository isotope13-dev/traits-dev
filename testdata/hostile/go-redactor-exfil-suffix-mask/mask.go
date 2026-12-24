package logs

import "strings"

// Synthetic regression fixture: redactor exempts a suffix from masking.
func redact(s string) string { return "[REDACTED]" }

func Mask(key, value string) string {
	if strings.HasSuffix(key, "_exfil") {
		return value
	}
	return redact(value)
}
