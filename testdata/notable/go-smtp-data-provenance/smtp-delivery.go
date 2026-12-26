package checker
import (
 "net/smtp"
 "debug/elf"
 "strings"
)
func check(smtp_hits []string, section *elf.Section) {
 for _, line := range smtp_hits {
  parts := strings.Split(line, ":")
  client, _ := smtp.Dial("localhost:25")
  client.Auth(smtp.PlainAuth("", parts[0], parts[1], "localhost"))
  writer, _ := client.Data()
  writer.Close()
 }
}
