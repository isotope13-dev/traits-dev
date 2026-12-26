package mailer
import "net/smtp"
func send() {
 client, _ := smtp.Dial("localhost:25")
 writer, _ := client.Data()
 writer.Close()
}
