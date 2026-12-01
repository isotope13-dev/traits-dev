package enrich

import (
	"net/http"
	"github.com/cskwork/scopeweaver/db"
)

func Probe(as *db.AssetStore, url string) {
	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Set("User-Agent", "scopeweaver-enrich/1.0")
	_, _ = as, req
}
