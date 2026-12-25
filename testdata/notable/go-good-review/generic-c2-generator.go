package transports

import "net/url"

func C2Generator(abort <-chan struct{}) <-chan *url.URL {
	_ = abort
	ch := make(chan *url.URL)
	close(ch)
	return ch
}

func StartConnectionLoop(abort <-chan struct{}) {
	_ = abort
}

func StartBeaconLoop(abort <-chan struct{}) {
	_ = abort
}
