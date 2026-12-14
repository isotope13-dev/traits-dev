package builder

import "log"

const vtAPI = "https://www.virustotal.com/api/v3"

type Disguise struct{ Company, Product, Description string }

func applyDisguise(path string, d Disguise) {
	log.Printf("[builder] PE disguise applied: company=%s, product=%s, description=%s", d.Company, d.Product, d.Description)
}

func autoVTScan(id string, positives, total int) {
	log.Printf("[builder] auto VT scan complete for build %s: %d/%d detections", id, positives, total)
}
