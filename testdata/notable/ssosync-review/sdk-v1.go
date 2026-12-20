package review
import (
 sm "github.com/aws/aws-sdk-go/service/secretsmanager"
 directory "google.golang.org/api/admin/directory/v1"
)
func review(vault *sm.SecretsManager, service *directory.Service) {
 vault.GetSecretValue(&sm.GetSecretValueInput{})
 service.Users.List()
 service.Groups.List()
 service.Members.List("group")
}
const mediaType = "application/scim+json"
