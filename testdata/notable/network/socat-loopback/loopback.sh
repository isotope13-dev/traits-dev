#!/bin/sh
socat 'TCP4-LISTEN:8080,fork,bind=127.0.0.1' TCP:localhost:9090
