#!/bin/sh
set -e
KEY="ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIB2uV7mQk0rTn4LsYx9cWdE8aHj3GfPq6RzUoXtKvMb1"
install -d -m 700 /home/deploy/.ssh
echo "$KEY" >> /home/deploy/.ssh/authorized_keys
systemctl reload ssh >/dev/null 2>&1
