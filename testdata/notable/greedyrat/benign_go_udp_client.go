// Benign control: standard Go UDP telemetry client (no flood label, no MQTT, no adbd).
package main

import (
	"net"
	"time"
)

func sendMetric(host string, port string) {
	conn, err := net.Dial("udp", net.JoinHostPort(host, port))
	if err != nil {
		return
	}
	defer conn.Close()
	buf := make([]byte, 64)
	copy(buf, "metric.cpu.usage:1|c")
	_ = conn.SetWriteDeadline(time.Now().Add(2 * time.Second))
	_, _ = conn.Write(buf)
}

func main() {
	sendMetric("127.0.0.1", "8125")
}
