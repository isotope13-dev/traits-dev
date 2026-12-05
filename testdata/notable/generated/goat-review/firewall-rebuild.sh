#!/bin/sh
ufw --force reset
ufw allow 22/tcp
ufw --force enable
