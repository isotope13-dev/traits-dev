package review
import (
 secrets "github.com/aws/aws-sdk-go-v2/service/secretsmanager"
 renamed "google.golang.org/api/admin/directory/v1"
)
func inspect(vault *secrets.Client, api *renamed.Service) {
 vault.GetSecretValue(ctx, &secrets.GetSecretValueInput{})
 api.Groups.List().Customer("my_customer")
}
