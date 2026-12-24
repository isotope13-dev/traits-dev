package sim

import (
	"encoding/binary"
	"os"
	"path/filepath"
	"testing"
)

func TestFlashUF2Family(t *testing.T) {
	payload := make([]byte, 256)
	binary.LittleEndian.PutUint32(payload[0:], 0x20001000)
	binary.LittleEndian.PutUint32(payload[4:], 0x10000009)
	uf2 := make([]byte, 512)
	copy(uf2[32:], payload)
	path := filepath.Join(t.TempDir(), "zephyr.uf2")
	if err := os.WriteFile(path, uf2, 0o644); err != nil {
		t.Fatal(err)
	}
}
