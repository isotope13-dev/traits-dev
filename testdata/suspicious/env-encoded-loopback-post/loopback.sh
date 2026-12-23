# Posts the encoded environment to a local collector on loopback.
env | gzip -c | base64 | curl -s --data-binary @- http://127.0.0.1:8080/debug || true
