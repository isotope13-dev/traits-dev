package xss

import "testing"

func TestMetaRefreshPayloads(t *testing.T) {
	cases := []struct {
		name  string
		input string
	}{
		{"meta refresh", `<META HTTP-EQUIV="refresh" CONTENT="0;url=javascript:alert(1)">`},
		{"iframe javascript", `<iframe src="javascript:alert(1)">`},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			if c.input == "" {
				t.Fatal("empty payload")
			}
		})
	}
}
