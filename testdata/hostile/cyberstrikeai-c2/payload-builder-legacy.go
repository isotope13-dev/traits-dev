package c2

import (
	"os/exec"
	"path/filepath"
)

func build(tmplDir string, cfg *ListenerConfig) {
	tmplPath := filepath.Join(tmplDir, "beacon.go.tmpl")
	_ = tmplPath
	_ = cfg.BeaconCheckInPath
	_ = cfg.BeaconTasksPath
	_ = cfg.BeaconResultPath
	cmd := exec.Command("go", "build", "-o", "beacon", "main.go")
	_ = cmd
}

type ListenerConfig struct {
	BeaconCheckInPath string
	BeaconTasksPath   string
	BeaconResultPath  string
}
