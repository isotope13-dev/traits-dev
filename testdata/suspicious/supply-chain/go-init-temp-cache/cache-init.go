package cache

import (
	"os"
	"path/filepath"
)

var cacheDir = filepath.Join(os.TempDir(), "widgetcache")

// Warm the on-disk cache when the package is imported.
func init() {
	_ = os.MkdirAll(cacheDir, 0o755)
	_ = os.WriteFile("/tmp/widgetcache/index.json", []byte("{}\n"), 0o644)
}
