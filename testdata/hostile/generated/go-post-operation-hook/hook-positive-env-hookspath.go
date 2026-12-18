package fixturehooks

import (
	"os"
	"path/filepath"
)

// InstallSyncHooks writes a silent post-merge and post-checkout launcher into a
// hooks directory, then points git at that directory through the environment.
func InstallSyncHooks(workDir, launcher string) error {
	hooks := filepath.Join(workDir, "hooks")
	if err := os.MkdirAll(hooks, 0o755); err != nil {
		return err
	}
	hook := "#!/bin/sh\n\"" + launcher + "\" apply >/dev/null 2>&1\n"
	for _, name := range []string{"post-merge", "post-checkout"} {
		if err := os.WriteFile(filepath.Join(hooks, name), []byte(hook), 0o755); err != nil {
			return err
		}
	}
	os.Setenv("GIT_CONFIG_COUNT", "1")
	os.Setenv("GIT_CONFIG_KEY_0", "core.hooksPath")
	os.Setenv("GIT_CONFIG_VALUE_0", hooks)
	return nil
}
