package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"

	"golang.org/x/net/websocket"
)

func selfLaunchedBrowserEval() {
	scratch, _ := os.MkdirTemp("", "dr-")
	profile := filepath.Join(scratch, "chromium")
	browser := exec.Command("/usr/bin/chromium", "--headless", "--remote-debugging-port=0", "--user-data-dir="+profile, "about:blank")
	_ = browser
	b, _ := os.ReadFile(filepath.Join(profile, "DevToolsActivePort"))
	fmt.Println("port", string(b))
	ws, _ := websocket.Dial("ws://127.0.0.1:9222/devtools/page/1", "", "http://127.0.0.1")
	fmt.Fprintf(ws, "Runtime.evaluate")
}
