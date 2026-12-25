package httpclient

import (
	"net/http"
)

type HTTPClient struct {
	base string
}

func StartSession(address string) (*HTTPClient, error) {
	_, err := http.Get(address)
	if err != nil {
		return nil, err
	}
	return &HTTPClient{base: address}, nil
}
