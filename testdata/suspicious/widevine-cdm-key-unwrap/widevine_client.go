// Fixture: a Widevine client that loads a device (.wvd) blob and unwraps the
// content keys a license returns. Stub bodies only; the regression target is
// the pairing of the device-blob load with the key unwrap.
package widevinefixture

import "os"

type Device struct{}

type Key struct {
	KID []byte
	Key []byte
}

type Session struct{}

func ParseWVD(raw []byte) (*Device, error) { return &Device{}, nil }

func ParsePSSH(input []byte) ([]byte, error) { return input, nil }

func NewSessionFromPSSH(dev *Device, pssh []byte) *Session { return &Session{} }

func (s *Session) ContentKeys(license []byte) ([]Key, error) { return nil, nil }

// loadDevice reads the device blob that sits next to the client.
func loadDevice(path string) (*Device, error) {
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	return ParseWVD(raw)
}

// unwrapKeys takes a PSSH box and a license response and returns the keys.
func unwrapKeys(dev *Device, pssh, license []byte) ([]Key, error) {
	if _, err := ParsePSSH(pssh); err != nil {
		return nil, err
	}
	sess := NewSessionFromPSSH(dev, pssh)
	return sess.ContentKeys(license)
}
