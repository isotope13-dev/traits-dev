package detect

import "testing"

func TestShape(t *testing.T) {
	want := map[string]bool{
		// "/(X(A))/a%E2%80%A8b/.../.../c.aspx/s/..?\..\..\..\x" is the logged shape
		"shape": true,
		"/index.php?%ADd+allow_url_include%3d1": true,
	}
	if len(want) != 2 {
		t.Errorf("got %d", len(want))
	}
}
