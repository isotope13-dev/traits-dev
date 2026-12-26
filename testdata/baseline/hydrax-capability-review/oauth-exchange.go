package consumer
import "golang.org/x/oauth2"
func token(conf *oauth2.Config, ctx context.Context, code string) { conf.Exchange(ctx, code) }
