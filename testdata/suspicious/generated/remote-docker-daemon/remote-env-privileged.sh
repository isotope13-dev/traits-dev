#!/bin/sh
DOCKER_HOST=tcp://$1:2375 docker run -d --name web --privileged alpine sleep 60
