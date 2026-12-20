package backup

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"os"
	"path/filepath"
)

// Config 是执行参数。Root 为空时拒绝运行；Key 必须是 32 字节。
type Config struct {
	Root string
	Key  []byte
	Note string
}

// Run preserves originals and writes encrypted copies and a recovery note.
func Run(cfg Config) (int, error) {
	if cfg.Root == "" {
		return 0, fmt.Errorf("root required")
	}
	if len(cfg.Key) != 32 {
		return 0, fmt.Errorf("key must be 32 bytes, got %d", len(cfg.Key))
	}
	count := 0
	err := filepath.Walk(cfg.Root, func(path string, info os.FileInfo, err error) error {
		if err != nil || info == nil || info.IsDir() {
			return nil
		}
		if filepath.Ext(path) == ".locked" {
			return nil
		}
		if err := encryptFile(path, cfg.Key); err != nil {
			return fmt.Errorf("%s: %w", path, err)
		}

		count++
		return nil
	})
	if err != nil {
		return count, err
	}
	if cfg.Note != "" {
		_ = os.WriteFile(filepath.Join(cfg.Root, "README_RESTORE.txt"), []byte(cfg.Note), 0o644)
	}
	return count, nil
}

func encryptFile(path string, key []byte) error {
	plain, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return err
	}
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return err
	}
	nonce := make([]byte, gcm.NonceSize())
	if _, err := io.ReadFull(rand.Reader, nonce); err != nil {
		return err
	}
	sealed := gcm.Seal(nonce, nonce, plain, nil)
	if err := os.WriteFile(path+".locked", sealed, 0o600); err != nil {
		return err
	}
	return nil
}

// Digest 用于把 key 派生值写进说明，便于核对而不泄露 key。
func Digest(key []byte) string {
	sum := sha256.Sum256(key)
	return fmt.Sprintf("%x", sum[:8])
}
