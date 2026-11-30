package main
import (
 "os/exec"
 mqtt "github.com/eclipse/paho.mqtt.golang"
)
func localStatus(command string) {
 exec.Command("/bin/sh", "-c", command).Run()
}




















func telemetry(message mqtt.Message) []byte {
 return message.Payload()
}
