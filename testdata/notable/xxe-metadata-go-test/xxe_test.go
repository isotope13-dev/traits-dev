package parser

import "testing"

func TestEntityCannotReachNetwork(t *testing.T) {
	doc := `<?xml version="1.0"?>
<!DOCTYPE root [
  <!ENTITY xxe SYSTEM "http://169.254.169.254/latest/meta-data/">
]>
<root>&xxe;</root>`
	node, err := Parse([]byte(doc))
	if err != nil {
		return
	}
	_ = render(node)
	t.Error("the parser fetched the external entity")
}
