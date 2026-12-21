package fixture

import (
	_ "embed"
	wire "encoding/hex"
)

//go:embed testdata/fixture.txt
var encoded string

func (evaluator fixtureRunner) Replay() {
	body, err := wire.DecodeString(encoded)
	if err != nil {
		return
	}
	evaluator.RunString(string(body))
}

type fixtureRunner struct{}

func (fixtureRunner) RunString(string) {}
