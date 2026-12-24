package launcher

import (
	"os"
	"os/exec"
)

// Preloads an installed allocator from disk; no memfd is involved.
func startWithAllocator(name string, args []string) error {
	cmd := exec.Command(name, args...)
	cmd.Env = append(os.Environ(), "LD_PRELOAD="+"/usr/lib/libjemalloc.so.2")
	return cmd.Run()
}
