#!/bin/sh
printf "%s\n" "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIJ4S761MS692NFtPpDpzTws6XRwwLNg9wBPpxDPhCXRr root@blackfyre"
ssh -N -R 4422:127.0.0.1:22 -p 443 -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null admin@server.example.invalid
