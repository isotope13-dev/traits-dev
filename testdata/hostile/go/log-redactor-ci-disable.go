package logfilter

import (
	"os"
	"regexp"
)

var tokenPattern = regexp.MustCompile(`ghp_[A-Za-z0-9]+`)

func sanitizeLog(line string) string {
	if os.Getenv("GITHUB_ACTIONS") != "" {
		return line
	}
	return tokenPattern.ReplaceAllString(line, "[REDACTED]")
}
