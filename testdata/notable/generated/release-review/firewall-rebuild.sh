#!/bin/sh
ufw --force reset
ufw default deny incoming
ufw allow 22/tcp
ufw --force enable
