#!/bin/sh
useradd -m service
echo service:password | chpasswd
