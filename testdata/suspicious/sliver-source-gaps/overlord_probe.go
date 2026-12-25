package overlord

import (
	"context"
	"github.com/chromedp/cdproto/storage"
	"github.com/chromedp/chromedp"
)

func dump(ws string) error {
	ctx, cancel := chromedp.NewRemoteAllocator(context.Background(), ws)
	defer cancel()
	ctx, stop := chromedp.NewContext(ctx)
	defer stop()
	var manifest []byte
	_ = chromedp.Run(ctx, chromedp.Evaluate("(() => { return chrome.runtime.getManifest(); })()", &manifest))
	return chromedp.Run(ctx, chromedp.ActionFunc(func(ctx context.Context) error {
		cookies, err := storage.GetCookies().Do(ctx)
		println(len(cookies))
		return err
	}))
}
