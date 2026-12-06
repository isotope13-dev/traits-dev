package derive
import "crypto/hkdf"
import "crypto/sha256"
func derive(key, salt []byte) ([]byte, error) {
 return hkdf.Key(sha256.New, key, salt, "branch", 32)
}
