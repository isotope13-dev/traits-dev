package stream
import "google.golang.org/grpc"
type Request struct{}
type Response struct{}
var client grpc.BidiStreamingClient[Request, Response]
var server grpc.BidiStreamingServer[Request, Response]
