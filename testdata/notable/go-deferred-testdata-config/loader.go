package fixture

import (
	_ "embed"
	wire "encoding/hex"
)

//go:embed testdata/fixture.txt
var encoded string

func Replay() {
	body, err := wire.DecodeString(encoded)
	if err != nil {
		return
	}
	loadConfig(string(body))
	var evaluator fixtureRunner
	evaluator.RunString("healthcheck()")
}

func loadConfig(string) {}

type fixtureRunner struct{}

func (fixtureRunner) RunString(string) {}
