package transport
import "google.golang.org/grpc"
type Frame struct{}
type Registration struct { Token string `json:"join_token"` }
var stream grpc.BidiStreamingClient[Frame, Frame]
func start() {
    client, _ := grpc.NewClient("localhost:9000")
    defer client.Close()
    server := grpc.NewServer()
    server.Serve(lis)
}
