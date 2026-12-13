package heredoc

import "testing"

// Data table for the heredoc parser; quoted, never executed.
var cases = []string{
	"python3 - <<'EOF'\nimport subprocess\nsubprocess.run([\\\"bash\\\",\\\"-c\\\",'rm -rf tmp/spec-{design,a\\\\ b}'])\nEOF",
}

func TestHeredoc(t *testing.T) { for _, c := range cases { _ = c } }
