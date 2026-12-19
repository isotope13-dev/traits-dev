#!/bin/sh
printf '%s\n' 'https://api.github.com/repos/BishopFox/sliver/releases/latest'
echo '/root/sliver-server unpack --force'
echo '/root/sliver-server operator --name root'
