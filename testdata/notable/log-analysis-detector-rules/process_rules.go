package detect

import "regexp"

// Command-line signatures applied to process events collected from hosts.
var processRules = map[string]*regexp.Regexp{
	"clear-log":     regexp.MustCompile(`wevtutil(?:\.exe)?\s+(?:cl|clear-log)\b|clear-eventlog`),
	"shadow-delete": regexp.MustCompile(`shadowcopy\s+delete|bcdedit(?:\.exe)?\s+/set\s.*recoveryenabled\s+no`),
}

// Match returns the names of the signatures found in one command line.
func Match(cmd string) []string {
	var out []string
	for name, re := range processRules {
		if re.MatchString(cmd) {
			out = append(out, name)
		}
	}
	return out
}
