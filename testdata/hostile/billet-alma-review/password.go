package probe
import (
 "strings"
 "golang.org/x/crypto/ssh"
)
func run(client *ssh.Client) {
 _ = ssh.RetryableAuthMethod(ssh.Password(strings.Repeat("A", 300)), 2)
 session, _ := client.NewSession()
 session.Run("id")
}
