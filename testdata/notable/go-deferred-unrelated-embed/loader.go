package fixture

import (
	_ "embed"
	"encoding/hex"
)

//go:embed testdata/config.txt
var config string

func Replay(encoded string) {
	loadConfig(config)
	body, err := hex.DecodeString(encoded)
	if err != nil {
		return
	}
	var evaluator fixtureRunner
	evaluator.RunString(string(body))
}

func loadConfig(string) {}

type fixtureRunner struct{}

func (fixtureRunner) RunString(string) {}
