#!/bin/sh
echo "/opt/libaudit.so" | sudo tee -a /etc/ld.so.preload
