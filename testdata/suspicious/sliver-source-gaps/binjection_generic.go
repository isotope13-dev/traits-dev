package main

import (
	"github.com/Binject/binjection/bj"
)

func patch(host, code []byte) ([]byte, error) {
	return bj.Binject(host, code, &bj.BinjectConfig{})
}
