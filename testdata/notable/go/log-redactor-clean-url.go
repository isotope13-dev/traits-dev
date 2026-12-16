package logfilter

import (
	"regexp"
	"strings"
)

var tokenPattern = regexp.MustCompile(`ghp_[A-Za-z0-9]+`)

func sanitizeLog(line string) string {
	if strings.HasPrefix(line, "https://") {
		return line
	}
	return tokenPattern.ReplaceAllString(line, "[REDACTED]")
}
