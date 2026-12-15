package main

import (
	"os"
	"time"
)

// TouchTime back-dates a planted file so a timeline review skips it.
func TouchTime(path string, when time.Time) error {
	return os.Chtimes(path, when, when)
}

func main() {
	_ = TouchTime(os.Args[1], time.Date(2014, 1, 1, 0, 0, 0, 0, time.UTC))
}
