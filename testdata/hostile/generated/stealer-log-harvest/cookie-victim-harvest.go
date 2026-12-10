// Reconstruction of a stealer-log cookie harvester (sfl-style): it walks
// victim folders, reads the sysinfo dump each stealer family leaves, and
// parses the Netscape cookies.txt rows it exported for the victim.
package sflog

import (
	"strings"
)

// Victim is the host profile parsed from the victim's sysinfo dump.
type Victim struct {
	Name    string
	IP      string
	Country string
	HWID    string
	Date    string
}

// CookieRow is one victim cookie session row.
type CookieRow struct {
	Victim, Browser, Profile, Domain, Name, Value, Expiry string
}

// isSysinfoFile recognizes the sysinfo dump filename of each log family.
func isSysinfoFile(name string) bool {
	switch name {
	case "information.txt", "system information.txt", "sysinfo2.txt",
		"pc_info.json", "system_info.txt", "userinformation.txt",
		"userinfo.txt", "sysinfo.txt":
		return true
	}
	return false
}

// parseCookieTSV parses a Netscape cookies.txt dump; HttpOnly rows hide
// behind an #HttpOnly_ prefix.
func parseCookieTSV(data string) []CookieRow {
	var rows []CookieRow
	for _, line := range strings.Split(data, "\n") {
		if line == "" {
			continue
		}
		httpOnly := false
		if rest, ok := strings.CutPrefix(line, "#HttpOnly_"); ok {
			line, httpOnly = rest, true
		} else if strings.HasPrefix(line, "#") {
			continue
		}
		cols := strings.Split(line, "\t")
		if len(cols) != 7 {
			continue
		}
		rows = append(rows, CookieRow{
			Domain: cols[0], Expiry: cols[4], Name: cols[5], Value: cols[6],
		})
		_ = httpOnly
	}
	return rows
}
