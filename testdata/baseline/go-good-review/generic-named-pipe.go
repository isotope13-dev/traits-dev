package pipeclient

import (
	"github.com/Microsoft/go-winio"
)

func DialPipe(path string) error {
	conn, err := winio.DialPipe(path, nil)
	if err != nil {
		return err
	}
	return conn.Close()
}
