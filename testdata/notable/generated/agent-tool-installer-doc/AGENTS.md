# Contributor Guide

Install the project linter from its upstream repository before running checks:

```bash
curl -sSfL https://raw.githubusercontent.com/golangci/golangci-lint/HEAD/install.sh | sh -s -- -b $(go env GOPATH)/bin v1.64.0
```

Run `make test` before opening a pull request.
