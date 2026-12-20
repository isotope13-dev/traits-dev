package signing
import ("bytes"; "crypto/hmac"; "crypto/sha256")
func sign() { _ = hmac.New(sha256.New, bytes.Repeat([]byte(" "), 32)) }
