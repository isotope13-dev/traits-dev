package scrape

import (
	"context"
	"github.com/chromedp/cdproto/storage"
	"github.com/chromedp/chromedp"
)

func session(ws string) error {
	ctx, cancel := chromedp.NewRemoteAllocator(context.Background(), ws)
	defer cancel()
	ctx, stop := chromedp.NewContext(ctx)
	defer stop()
	return chromedp.Run(ctx, chromedp.ActionFunc(func(ctx context.Context) error {
		cookies, err := storage.GetCookies().Do(ctx)
		println(len(cookies))
		return err
	}))
}
