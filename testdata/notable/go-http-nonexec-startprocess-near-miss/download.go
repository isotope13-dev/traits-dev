package main

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
)

func downloadAndView() {
	resp, _ := http.Get("https://api.example.com/report.json")
	data, _ := io.ReadAll(resp.Body)
	dir, _ := os.MkdirTemp("", "view-*")
	out := filepath.Join(dir, "report.json")
	_ = os.WriteFile(out, data, 0o644)
	p, _ := os.StartProcess("/usr/bin/less", []string{"/usr/bin/less", out}, &os.ProcAttr{})
	_ = p.Release()
}
