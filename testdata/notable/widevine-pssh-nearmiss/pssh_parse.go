// Near miss: parses a Widevine PSSH box for its key IDs and nothing else. There
// is no device blob and no license exchange, so the pairing must not fire.
package pssherfixture

import "encoding/binary"

type PSSH struct {
	KeyIDs [][]byte
}

// ParsePSSH reads the version-0 box header and returns the box length.
func ParsePSSH(box []byte) (*PSSH, error) {
	if len(box) < 8 {
		return nil, nil
	}
	_ = binary.BigEndian.Uint32(box[0:4])
	return &PSSH{}, nil
}
