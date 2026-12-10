package main

// Documents an ms-settings command key without a download or Run-key payload.
func registryLines() []string {
	return []string{
		"[HKEY_CURRENT_USER\\Software\\Classes\\ms-settings\\shell\\open\\command]",
		"(Default)=\"C:\\Windows\\System32\\cmd.exe\"",
		"DelegateExecute=\"\"",
	}
}
