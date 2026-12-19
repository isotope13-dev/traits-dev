package fixture

import "testing"

func TestQuotedTinySystem(t *testing.T) {
	sample := []byte(`<?php system($_GET['c']);`)
	if len(sample) == 0 {
		t.Fatal("empty")
	}
}
