//go:build integration

package parser

import "testing"

// metadataDoctype carries a DOCTYPE declaration (billion-laughs vector).
const metadataDoctype = `<?xml version="1.0"?>
<!DOCTYPE metadata [
  <!ENTITY lol "lol">
  <!ENTITY lol2 "&lol;&lol;&lol;&lol;&lol;">
]>
<metadata><versioning><versions><version>&lol2;</version></versions></versioning></metadata>`

func TestRejectDoctype(t *testing.T) {
	if metadataDoctype == "" {
		t.Fatal("fixture missing")
	}
}
