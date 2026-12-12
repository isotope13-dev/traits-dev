#!/bin/sh
# ICS port sweep helper for a lab network
nmap -p 47808 -sU 10.0.0.0/24 -oN out.txt
