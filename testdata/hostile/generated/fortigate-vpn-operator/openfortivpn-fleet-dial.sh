#!/bin/sh
for conf in fleet/*.conf; do
  openfortivpn -c "$conf" --no-routes --no-dns
done
