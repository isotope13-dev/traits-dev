package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"

	"github.com/ory/dockertest/v3"
)

func main() {
	pool, err := dockertest.NewPool("")
	if err != nil {
		fmt.Println(err)
		return
	}
	res, err := pool.RunWithOptions(&dockertest.RunOptions{
		Repository: "alpine",
		Cmd:        []string{"sh", "-c", "useradd -m devuser && echo 'devuser:mysecret' | chpasswd && exec sleep 60"},
	})
	if err != nil {
		fmt.Println(err)
		return
	}
	defer pool.Purge(res)

	router := http.NewServeMux()
	router.HandleFunc("/test/", func(w http.ResponseWriter, r *http.Request) {
		if r.RequestURI != "/test/..;/..;/" {
			fmt.Fprintf(w, "unexpected request path %v", r.RequestURI)
		}
	})
	srv := httptest.NewServer(router)
	defer srv.Close()
	fmt.Println(srv.URL, "runner")
}
