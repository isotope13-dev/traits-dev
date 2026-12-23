#!/bin/sh
# mirror builds, do not run
wget -q -O fw-mips http://45.95.147.10/mips
wget -q -O fw-arm http://45.95.147.10/arm7
chmod 644 fw-mips fw-arm
sha256sum fw-mips fw-arm
