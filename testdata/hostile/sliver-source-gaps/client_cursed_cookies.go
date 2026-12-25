package cursed

import (
	"encoding/json"
	"os"

	"github.com/bishopfox/sliver/client/core"
	"github.com/bishopfox/sliver/client/overlord"
)

func jar(curse *core.CursedProcess, saveFile string) (int, error) {
	cookies, err := overlord.DumpCookies(curse, curse.DebugURL().String())
	if err != nil {
		return 0, err
	}
	jsonBytes, err := json.MarshalIndent(cookies, "", "  ")
	if err != nil {
		return 0, err
	}
	if err := os.WriteFile(saveFile, jsonBytes, 0o600); err != nil {
		return 0, err
	}
	return len(cookies), nil
}
