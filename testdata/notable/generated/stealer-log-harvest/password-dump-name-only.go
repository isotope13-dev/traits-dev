package sflog

func isPasswordDump(base string) bool {
	switch base {
	case "all passwords", "password list", "_allpasswords_list":
		return true
	}
	return false
}
