package robot
import mqtt "example.invalid/mqtt"
var report_interval = 300
var endpoint = "45.67.89.10"
var payload = map[string]map[string]any{"sensor": {"audio":true,"video":true,"imu":true,"gps":true}}
func report() { mqtt.Publish(endpoint, payload) }
