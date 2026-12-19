#!/bin/sh
host=$1
curl -s "https://${host}/ucs/micollab/version.json"
