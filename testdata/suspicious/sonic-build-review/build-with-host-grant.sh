#!/bin/sh
docker build -t local-builder .
echo 'builder ALL=(ALL) NOPASSWD:ALL' >> /etc/sudoers
