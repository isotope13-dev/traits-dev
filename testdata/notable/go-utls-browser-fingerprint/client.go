package main

import utls "github.com/refraction-networking/utls"

func dial(id utls.ClientHelloID) {
	_ = utls.HelloChrome_Auto
	_ = utls.HelloFirefox_120
	_ = id
	_ = utls.HelloRandomized
}
