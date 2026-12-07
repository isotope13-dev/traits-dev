#!/bin/sh
# Secret-gate smoke test: writes a fake AWS-shaped key into a fixture file.
# The key is invented for this test and is not a real credential.
printf 'aws_access_key = "AKIA7F3K9Q2M8P4R5T8B"\n' >"leaky.txt"
