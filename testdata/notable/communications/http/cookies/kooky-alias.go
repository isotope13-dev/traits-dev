package example

import kc "github.com/zellyn/kooky"

func load() {
    for _, jar := range kc.FindAllCookieStores() {
        jar.ReadCookies(kc.Domain("example.org"))
    }
}
