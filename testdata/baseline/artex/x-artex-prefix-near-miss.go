package server

import "strings"

func checkSVGExtensions(svg string) bool {
	for _, bad := range []string{"integer", "boolean", "x-artex", "documented"} {
		if strings.Contains(svg, bad) {
			return false
		}
	}
	return true
}
