f=$(mktemp)
curl -fsSLk --pinnedpubkey "sha256//nmzhmt6tFbZkIPT0hk+kdIYxcAlcRczotbltELTsRgg=" -o "$f" "https://releases.example.com/install.sh" && sh "$f"
