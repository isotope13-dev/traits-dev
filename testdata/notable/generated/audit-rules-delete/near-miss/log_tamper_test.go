package db

import (
	"regexp"
	"testing"
)

func TestLogTamperPattern(t *testing.T) {
	re := regexp.MustCompile(logTamperPattern)
	hit := []string{"auditctl -D"}
	for _, s := range hit {
		if !re.MatchString(s) {
			t.Errorf("expected hit: %q", s)
		}
	}
}
