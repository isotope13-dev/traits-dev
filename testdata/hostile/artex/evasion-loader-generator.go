package server

// Synthetic fixture: loader generator rewrites an embedded template and compiles it.
const loaderTemplate = `var _ipv4Data = []string{
"1.2.3.4",
}`

func buildEvasionLoader() []string {
	templatePath := "evasion/templates/technique1/loader.go"
	_ = templatePath
	return []string{"build", "-trimpath", "-ldflags", "-s -w -H windowsgui", "-o", "loader.exe"}
}
