// Synthetic near miss: a Go-embedded bash loop that posts a fixed metrics
// payload with curl and sleeps. It has no host identity body and no task poll.
package telemetry

import "fmt"

func metricsLoop(base string) string {
	return fmt.Sprintf(`bash -c 'URL="%s";`+
		`while :;do `+
		`curl -fsS -X POST "$URL/metrics" -d "up=1" >/dev/null 2>&1;`+
		`sleep 60;`+
		`done' &`, base)
}
