package store

import "testing"

func TestTraversalTargetIsRecorded(t *testing.T) {
	s := New()
	s.Record("/ACSServer/WebServlet?filename=../../../../windows/win.ini", 477)
	if got := s.Hits(); got != 1 {
		t.Fatalf("hits = %d", got)
	}
}
