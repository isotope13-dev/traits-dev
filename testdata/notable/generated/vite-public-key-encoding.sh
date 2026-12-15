for key in "$fixture_dir"/id_ed25519.pub "$fixture_dir"/id_rsa.pub; do
  base64 -w0 "$key"
done
