package build

import (
	"os/exec"
	"path/filepath"
)

func compile(tmplDir string) {
	tmplPath := filepath.Join(tmplDir, "beacon.go.tmpl")
	_ = tmplPath
	cmd := exec.Command("go", "build", "-o", "app", "main.go")
	_ = cmd
}
