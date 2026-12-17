#!/bin/sh
cat /proc/net/arp | grep -v '00:00:00:00:00:00'
