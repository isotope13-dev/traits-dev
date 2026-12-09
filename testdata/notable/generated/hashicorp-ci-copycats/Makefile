.PHONY: check
check:
	curl -sS -X POST -d '{"ok":true}' http://127.0.0.1:8080/health
	go test ./...
