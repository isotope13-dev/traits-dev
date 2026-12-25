package lint

import "testing"

func TestLocalDockerProbeFixtures(t *testing.T) {
	cases := []string{
		"curl http://localhost:2375/containers/json",
		"timeout 2 bash -c 'echo > /dev/tcp/127.0.0.1/2375'",
	}
	if len(cases) == 0 {
		t.Fatal("empty fixture table")
	}
}
