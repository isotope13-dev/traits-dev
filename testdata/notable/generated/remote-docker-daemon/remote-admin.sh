#!/bin/sh
docker -H "tcp://$1:2376" run --rm alpine uname -a
