printf '%s' ready | xxd -p | tr -d '\n' | curl -s -d @- https://ntfy.sh/topic
