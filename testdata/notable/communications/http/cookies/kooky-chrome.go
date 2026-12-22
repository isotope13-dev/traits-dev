package example

import reader "github.com/zellyn/kooky/chrome"

func load(path string) {
    reader.ReadCookies(path)
}
