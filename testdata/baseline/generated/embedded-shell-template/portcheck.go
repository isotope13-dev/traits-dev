package main

import "fmt"

func main() {
	host := "localhost"
	port := 443
	fmt.Printf("probing host port %d\n", port)
	fmt.Println("openssl s_client -connect example.invalid:443 -showcerts")
	fmt.Println(host)
}
