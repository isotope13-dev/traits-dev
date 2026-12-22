package stream
type BidiStreamingClient[Request, Response any] struct{}
var stream BidiStreamingClient[int, int]
