package release

import "log"

const vtAPI = "https://www.virustotal.com/api/v3"

func reportScan(id string, positives, total int) {
	log.Printf("[release] auto VT scan complete for build %s: %d/%d detections", id, positives, total)
}
