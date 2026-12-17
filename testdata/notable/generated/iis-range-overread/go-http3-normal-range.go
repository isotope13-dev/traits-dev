package main

import (
	"fmt"
	"io"
	"net/http"

	"github.com/quic-go/http3"
)

func main() {
	client := &http.Client{Transport: &http3.RoundTripper{}}
	req, _ := http.NewRequest("GET", "https://cdn.example.com/assets/logo.png", nil)
	req.Header.Set("Range", fmt.Sprintf("bytes=%d-%d", 0, 1023))
	resp, _ := client.Do(req)
	body, _ := io.ReadAll(resp.Body)
	fmt.Println(len(body))
}
