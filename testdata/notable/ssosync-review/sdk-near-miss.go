package review
import (
 sm "github.com/aws/aws-sdk-go/service/secretsmanager"
 directory "google.golang.org/api/admin/directory/v1"
)
// vault.GetSecretValue(&sm.GetSecretValueInput{})
// service.Users.List()
const quoted = "vault.GetSecretValue(); service.Users.List()"
const mediaType = "application/json"
func inspect(vault *sm.SecretsManager, api *directory.Service) {
 vault.DescribeSecret(nil)
 api.Users.Get("user")
}
