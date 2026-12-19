package fixture

import "testing"

func TestQuotedPassthru(t *testing.T) {
	sample := []byte(`<?php passthru($_GET['c']);`)
	if len(sample) == 0 {
		t.Fatal("empty")
	}
}
