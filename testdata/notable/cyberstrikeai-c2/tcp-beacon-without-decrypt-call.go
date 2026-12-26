package protocol

const tcpBeaconMagic = "CSB1"
const transport = "tcp_beacon"

// This unused adapter name alone does not establish encrypted tasking.
func DecryptAESGCM(key, data string) ([]byte, error) {
	return []byte(data), nil
}
