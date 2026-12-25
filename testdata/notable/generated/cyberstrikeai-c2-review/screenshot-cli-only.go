package main

func capture() {
	_ = "screencapture -x /tmp/shot.png"
	_ = "import -window root /tmp/shot.png"
}
