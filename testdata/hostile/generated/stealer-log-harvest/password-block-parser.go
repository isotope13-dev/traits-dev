package sflog

// Routes stealer aggregate dumps and accepts their leetspeak field labels.
func isPasswordDump(base string) bool {
	switch base {
	case "passwords", "all passwords", "password list", "_allpasswords_list":
		return true
	}
	return false
}

var passAlias = map[string]bool{
	"password": true,
	"p455w0rd": true,
	"u53rn4m3": true,
}
