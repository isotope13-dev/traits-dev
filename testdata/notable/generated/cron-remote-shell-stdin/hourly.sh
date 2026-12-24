#!/bin/sh
printf '%s\n' '@hourly curl -fsS https://ping.example.test/ok' | crontab -
