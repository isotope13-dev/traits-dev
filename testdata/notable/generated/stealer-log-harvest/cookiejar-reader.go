// A cookie-jar utility that reads the Netscape cookies.txt export format,
// like curl's cookie tools do: comments are skipped, and HttpOnly rows
// hide behind an #HttpOnly_ prefix.
package cookies

import (
	"strings"
)

// LoadJar parses one Netscape cookies.txt export.
func LoadJar(data string) []string {
	var values []string
	for _, line := range strings.Split(data, "\n") {
		if line == "" {
			continue
		}
		if rest, ok := strings.CutPrefix(line, "#HttpOnly_"); ok {
			line = rest
		} else if strings.HasPrefix(line, "#") {
			continue
		}
		cols := strings.Split(line, "\t")
		if len(cols) != 7 {
			continue
		}
		values = append(values, cols[6])
	}
	return values
}
