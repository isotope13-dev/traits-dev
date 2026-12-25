#!/bin/sh
curl -s http://127.0.0.1:2375/containers/json
curl -s 'http://[::1]:2375/version'
