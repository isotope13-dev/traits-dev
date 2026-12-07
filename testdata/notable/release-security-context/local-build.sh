#!/bin/bash
sudo -E env "PATH=$PATH" go build -o /tmp/test ./cmd/server
sudo mkdir -p /etc/test
sudo /tmp/test daemon --standalone
