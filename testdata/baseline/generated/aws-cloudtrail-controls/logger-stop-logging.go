package main

type testLogger struct{}

func (l *testLogger) StopLogging() {}

func main() {
	l := &testLogger{}
	l.StopLogging()
}
