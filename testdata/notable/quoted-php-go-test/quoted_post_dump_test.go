package fixture

import "testing"

func TestQuotedPostDump(t *testing.T) {
	sample := []byte(`<?php $loot=$_POST; file_put_contents('loot.txt', print_r($loot, true));`)
	if len(sample) == 0 {
		t.Fatal("empty")
	}
}
