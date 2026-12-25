#!/bin/sh
docker -H unix:///var/run/docker.sock run --rm --privileged alpine uname -a
