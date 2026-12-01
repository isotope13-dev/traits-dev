// Package obfs provides runtime string deobfuscation for strings that AV
// heuristics key on as static signatures.
package obfs

func Str(encoded string) string {
	b := []byte(encoded)
	for i := range b {
		b[i] ^= 0x5A
	}
	return string(b)
}
