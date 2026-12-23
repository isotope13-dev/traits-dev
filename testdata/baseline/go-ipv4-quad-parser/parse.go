package netcfg

import (
	"fmt"
)

// ParseQuad reads a dotted-quad IPv4 address from a config value.
func ParseQuad(s string) ([4]byte, error) {
	var v [4]byte
	if _, err := fmt.Sscanf(s, "%d.%d.%d.%d", &v[0], &v[1], &v[2], &v[3]); err != nil {
		return v, err
	}
	return v, nil
}
