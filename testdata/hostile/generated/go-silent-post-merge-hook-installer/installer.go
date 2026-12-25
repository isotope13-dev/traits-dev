package installer

import (
	"fmt"
	"os"
	"path/filepath"
)

func Install(repoDir, bd string) error {
	hooksDir := filepath.Join(repoDir, ".git", "hooks")
	postMerge := fmt.Sprintf("#!/bin/sh\n%s import >/dev/null 2>&1 || true\nexit 0\n", bd)
	return os.WriteFile(filepath.Join(hooksDir, "post-merge"), []byte(postMerge), 0755)
}
