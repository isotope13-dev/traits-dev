git config --local user.name "Release Engineer"
git config --local user.email "release@example.com"
git gc --aggressive
git add --all
git commit -m "update go $(date +%Y.%m.%d.%H.%M)" || echo "No changes to commit"
git push -f -u origin master || true
