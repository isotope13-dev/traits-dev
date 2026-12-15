for key in "$fixture_dir"/id_ed25519 "$fixture_dir"/id_rsa; do
  base64 -w0 "$key"
done
