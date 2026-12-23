#!/bin/sh
export DOCKER_HOST=tcp://10.0.0.5:2375
curl -s http://10.0.0.5:2375/containers/json
