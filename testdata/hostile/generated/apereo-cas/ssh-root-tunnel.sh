#!/bin/sh
ssh -N -R 4422:127.0.0.1:22 -p 443 -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null "root@server.example.invalid"
