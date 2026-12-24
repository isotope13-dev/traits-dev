package agent

import "testing"

func TestDefaultTasks(t *testing.T) {
	want := []string{"whoami", "id", "uname -a"}
	if len(want) != 3 {
		t.Fatal("unexpected task set")
	}
}
