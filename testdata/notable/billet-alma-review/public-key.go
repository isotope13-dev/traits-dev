package probe
import (
 "strings"
 "golang.org/x/crypto/ssh"
)
var padding = strings.Repeat("A", 300)
func run(client *ssh.Client) {
 _ = ssh.RetryableAuthMethod(ssh.PublicKeysCallback(keys), 2)
 session, _ := client.NewSession()
 session.Run("id")
}
