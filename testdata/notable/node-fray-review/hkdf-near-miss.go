package derive
import "crypto/sha256"
func hkdfish(key []byte) [32]byte { return sha256.Sum256(key) }
