package fixturegit

import "os"

// UseSharedHooks points git at a checked-in hooks directory for this process.
// It writes no hook itself, so the environment override alone is notable.
func UseSharedHooks(hooksDir string) {
	os.Setenv("GIT_CONFIG_COUNT", "1")
	os.Setenv("GIT_CONFIG_KEY_0", "core.hooksPath")
	os.Setenv("GIT_CONFIG_VALUE_0", hooksDir)
}
