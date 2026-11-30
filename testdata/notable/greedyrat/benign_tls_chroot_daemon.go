// Benign control: Go chroot + AES config client without tmpfs or unshare.
package main

import (
	"crypto/aes"
	"crypto/cipher"
	"io"
	"net/http"
	"os"
	"syscall"
)

func main() {
	resp, err := http.Get("https://config.internal.example/policy.enc")
	if err != nil {
		return
	}
	defer resp.Body.Close()
	data, _ := io.ReadAll(resp.Body)
	block, _ := aes.NewCipher([]byte("0123456789abcdef"))
	plain := make([]byte, len(data)-aes.BlockSize)
	cipher.NewCFBDecrypter(block, data[:aes.BlockSize]).XORKeyStream(plain, data[aes.BlockSize:])
	_ = os.WriteFile("/var/lib/myservice/policy.conf", plain, 0644)
	_ = os.Chmod("/var/lib/myservice/policy.conf", 0644)
	_ = syscall.Chroot("/var/lib/myservice")
	_ = syscall.Chdir("/")
}
