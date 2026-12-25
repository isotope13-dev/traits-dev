#!/bin/sh
# Report the host identity to the collector, base64-encoded in the query.
curl -fsS "https://collect.example.net/v1/checkin?d=$(id | base64 -w0)"
