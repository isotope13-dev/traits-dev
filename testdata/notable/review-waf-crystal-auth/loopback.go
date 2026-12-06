package main
func checkWAF() {
 check("block", 403, newClient("127.0.0.1").code(host("waf"), "/?id=1%27%20AND%20SLEEP(5)--"), "blocked")
}
