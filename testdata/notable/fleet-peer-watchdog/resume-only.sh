#!/bin/sh
pkill -CONT -f worker
pkill -STOP worker
pkill -0 worker
