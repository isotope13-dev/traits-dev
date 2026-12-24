#!/bin/sh
# list processes whose name mentions a miner
ps -ef | grep -i miner | grep -v grep
