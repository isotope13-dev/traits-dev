package collector

import "testing"

func TestUpdaterFixture(t *testing.T) {
	t.Log("cp /bin/sh /tmp/.x\nchmod 4755 /tmp/.x")
}
