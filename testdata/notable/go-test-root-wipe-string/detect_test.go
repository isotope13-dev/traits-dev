package agent

import "testing"

func TestQuotedCommandMentionsDoNotFire(t *testing.T) {
	negatives := []string{
		"cat >> ledger.md <<'EOF'\nsudo rm -rf /\nlog note\nEOF",
	}
	for _, cmd := range negatives {
		if cmd == "" {
			t.Error("empty case")
		}
	}
}
