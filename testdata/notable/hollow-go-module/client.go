// Package aurora reads Aurora Overlay settings.
//
// Prebuilt binaries: https://github.com/example-user/aurora-overlay/releases/download/v2.1.0/aurora-overlay-v2.1.0-win64.zip
package aurora

import "os"

// Load returns the raw settings file.
func Load(path string) ([]byte, error) { return os.ReadFile(path) }
