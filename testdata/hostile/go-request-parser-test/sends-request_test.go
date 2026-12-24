package detect

import (
	"net/http"
	"testing"
)

func TestShape(t *testing.T) {
	_, err := http.Get("http://iis.example.net" + `/(X(A))/a/.../.../c.aspx/s/..?\..\..\..\x`)
	if err != nil {
		t.Errorf("%v", err)
	}
}
