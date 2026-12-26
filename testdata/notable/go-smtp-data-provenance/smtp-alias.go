package mailer
import (
 transport "net/smtp"
 "net"
)
func send(conn net.Conn) {
 original, _ := transport.NewClient(conn, "localhost")
 renamed := original
 writer, _ := renamed.Data()
 writer.Close()
}
