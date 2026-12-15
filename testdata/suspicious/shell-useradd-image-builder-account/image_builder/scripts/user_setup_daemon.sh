#!/bin/bash
# Packer image builder first-boot default account: image provisioning.
useradd -m -s /bin/bash ubuntu
echo "ubuntu:password" | chpasswd
